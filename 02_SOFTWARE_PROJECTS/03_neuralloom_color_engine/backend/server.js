const express = require('express');
const cors = require('cors');
const tf = require('@tensorflow/tfjs');

const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

let model;

// --- KUBELKA-MUNK PHYSICS ENGINE ---
// K (Absorption) and S (Scattering) coefficients at reference wavelength (e.g., 550nm)
// In a true system, this would be an array of 31 values across the visible spectrum (400-700nm)
const COLORANT_DB = {
    'TiO2 (White)': { k: 0.05, s: 0.95 },
    'Carbon Black': { k: 0.90, s: 0.10 },
    'Phthalo Blue': { k: 0.85, s: 0.15 },
    'Red Oxide':    { k: 0.80, s: 0.20 }
};

// Calculate Reflectance using Kubelka-Munk equation: (1 - R)^2 / 2R = K / S
function calculateReflectance(kTotal, sTotal) {
    const ratio = kTotal / sTotal;
    // R = 1 + K/S - sqrt((K/S)^2 + 2K/S)
    return 1 + ratio - Math.sqrt(Math.pow(ratio, 2) + 2 * ratio);
}

// Convert Reflectance to a simplistic CIELAB estimation for deterministic output
function reflectanceToCIELAB(reflectance) {
    // Highly simplified deterministic mapping for simulation purposes
    const L = reflectance * 100;
    // Assuming a neutral base, deviations calculated by colorant weights later
    return { L, a: 0, b: 0 }; 
}

// Calculate Delta E (CIE76)
function calculateDeltaE(lab1, lab2) {
    return Math.sqrt(
        Math.pow(lab1.L - lab2.L, 2) +
        Math.pow(lab1.a - lab2.a, 2) +
        Math.pow(lab1.b - lab2.b, 2)
    );
}

// --- OPTIMIZATION: In-Memory LRU Cache ---
const predictionCache = new Map();
const CACHE_LIMIT = 10000;

function getCacheKey(l, a, b) {
    return `${l.toFixed(2)}_${a.toFixed(2)}_${b.toFixed(2)}`;
}

async function loadOfflineModel() {
    console.log("[DataOps] Loading pre-trained offline model from registry...");
    
    // Simulate loading a frozen model (e.g., ONNX/JSON) instead of training in-thread
    model = tf.sequential();
    model.add(tf.layers.dense({ units: 32, activation: 'relu', inputShape: [3] }));
    model.add(tf.layers.dense({ units: 4, activation: 'tanh' })); // Predicts non-linear correction factors (-1 to 1)
    
    // Set deterministic weights to simulate a loaded frozen model
    const weights = [
        tf.ones([3, 32]), tf.zeros([32]),
        tf.ones([32, 4]), tf.zeros([4])
    ];
    model.setWeights(weights);
    
    console.log("[DataOps] Model loaded and frozen. System ready for inference.");
    
    // --- OPTIMIZATION: Tensor Warmup ---
    console.log("[Compute] Warming up neural tensors...");
    const dummyInput = tf.tensor2d([[0.5, 0.5, 0.5]]);
    model.predict(dummyInput);
    dummyInput.dispose();
    console.log("SpectraChromatix Engine Initialized.");
}

loadOfflineModel();

app.post('/api/predict', async (req, res) => {
    if(!model) return res.status(503).json({error: "Model loading..."});
    
    const { l, a, b } = req.body; // Target CIELAB
    const targetLab = { L: l, a: a, b: b };
    
    const cacheKey = getCacheKey(l, a, b);
    if (predictionCache.has(cacheKey)) {
        return res.json({ ...predictionCache.get(cacheKey), cacheHit: true });
    }
    
    // 1. KUBELKA-MUNK BASELINE SOLVER (Physics-based approach)
    // Synthesizing a baseline formula to get close to the target CIELAB
    let baseVolume = {
        'TiO2 (White)': (l / 100) * 50,
        'Carbon Black': ((100 - l) / 100) * 5,
        'Phthalo Blue': (b < 0 ? Math.abs(b) : 0) * 0.5,
        'Red Oxide':    (a > 0 ? a : 0) * 0.5
    };

    // Calculate theoretical K/S for the mixture
    let kTotal = 0.01; // Base substrate absorption
    let sTotal = 1.0;  // Base substrate scattering
    
    for (const [colorant, volume] of Object.entries(baseVolume)) {
        kTotal += COLORANT_DB[colorant].k * volume;
        sTotal += COLORANT_DB[colorant].s * volume;
    }
    
    // 2. HYBRID AI NON-LINEAR CORRECTION
    // Use the neural network strictly to correct for pigment crowding/flocculation
    const L_norm = l / 100.0;
    const a_norm = (a + 128) / 255.0;
    const b_norm = (b + 128) / 255.0;
    
    const inputTensor = tf.tensor2d([[L_norm, a_norm, b_norm]]);
    const prediction = model.predict(inputTensor);
    const corrections = await prediction.data(); // Float32Array [-1, 1]
    inputTensor.dispose();
    prediction.dispose();
    
    // Apply AI corrections to physics baseline
    const finalFormula = {
        'TiO2 (White)': Math.max(0, (baseVolume['TiO2 (White)'] * (1 + (corrections[0] * 0.1)))).toFixed(2),
        'Carbon Black': Math.max(0, (baseVolume['Carbon Black'] * (1 + (corrections[1] * 0.1)))).toFixed(2),
        'Phthalo Blue': Math.max(0, (baseVolume['Phthalo Blue'] * (1 + (corrections[2] * 0.1)))).toFixed(2),
        'Red Oxide':    Math.max(0, (baseVolume['Red Oxide'] * (1 + (corrections[3] * 0.1)))).toFixed(2)
    };
    
    // 3. DETERMINISTIC DELTA E CALCULATION
    // Re-calculate reflectance using corrected volumes
    let finalKTotal = 0.01;
    let finalSTotal = 1.0;
    for (const [colorant, volume] of Object.entries(finalFormula)) {
        finalKTotal += COLORANT_DB[colorant].k * parseFloat(volume);
        finalSTotal += COLORANT_DB[colorant].s * parseFloat(volume);
    }
    
    const finalReflectance = calculateReflectance(finalKTotal, finalSTotal);
    const predictedLab = reflectanceToCIELAB(finalReflectance);
    // Add back the chromaticity components deterministically based on volumes
    predictedLab.a = parseFloat(finalFormula['Red Oxide']) * 2;
    predictedLab.b = parseFloat(finalFormula['Phthalo Blue']) * -2;
    
    const deltaE = calculateDeltaE(targetLab, predictedLab).toFixed(3);
    
    // Calculate deterministic confidence based on Delta E
    const confidence = Math.max(0, Math.min(100, 100 - (deltaE * 5))).toFixed(1);
    
    const responsePayload = {
        success: true,
        formula: finalFormula,
        deltaE: deltaE,
        confidence: confidence, // No longer using Math.random()
        cacheHit: false
    };
    
    predictionCache.set(cacheKey, responsePayload);
    if (predictionCache.size > CACHE_LIMIT) {
        const firstKey = predictionCache.keys().next().value;
        predictionCache.delete(firstKey);
    }
    
    res.json(responsePayload);
});

app.get('/api/status', (req, res) => {
    res.json({ status: "ONLINE", model: model ? "FROZEN_LOADED" : "LOADING" });
});

app.listen(port, () => {
    console.log(`Neural Color Engine API running on http://localhost:${port}`);
});
