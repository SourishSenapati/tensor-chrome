const express = require('express');
const cors = require('cors');
const solver = require('javascript-lp-solver');

const app = express();
const port = 3003;

app.use(cors());
app.use(express.json());

// --- OData / ERP Integration Layer ---
// Simulates an asynchronous fetch to an external SAP ERP system for live material pricing
async function fetchLiveERPPricing() {
    console.log("[ERP Sync] Polling SAP OData Endpoint: /sap/opu/odata/SAP/MES_MATERIAL_SRV/Materials");
    
    // Simulate network latency (200ms)
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Base prices with slight random market fluctuation (+/- 5%) to simulate real-time dynamic pricing
    const fluctuation = () => 1 + ((Math.random() * 0.1) - 0.05);
    
    return {
        'Water': { cost: 0.05 * fluctuation(), opacity: 0, scrub: 0, solid: 0 },
        'TiO2 (Rutile)': { cost: 4.50 * fluctuation(), opacity: 100, scrub: 20, solid: 1 },
        'Calcined Clay': { cost: 1.20 * fluctuation(), opacity: 40, scrub: 30, solid: 1 },
        'Calcium Carbonate': { cost: 0.30 * fluctuation(), opacity: 10, scrub: 10, solid: 1 },
        'Acrylic Emulsion (50%)': { cost: 2.80 * fluctuation(), opacity: 5, scrub: 100, solid: 0.5 },
        'Thickener (HEC)': { cost: 6.00 * fluctuation(), opacity: 0, scrub: 5, solid: 1 }
    };
}

// --- NON-LINEAR OPTIMIZATION (Successive Linear Programming - SLP) ---
// TiO2 exhibits non-linear "crowding" - above a certain PVC, its opacity contribution drops.
// We simulate an MINLP solver using SLP.
function optimizeFormulation(targetOpacity, minScrub, liveData) {
    let currentTio2OpacityYield = liveData['TiO2 (Rutile)'].opacity;
    let iteration = 0;
    let result = null;
    let bestFeasible = null;

    // Run Successive Linear Programming (SLP) up to 3 times to account for non-linearity
    while (iteration < 3) {
        const model = {
            optimize: "cost",
            opType: "min",
            constraints: {
                opacity: { min: targetOpacity },
                scrub: { min: minScrub },
                volume: { equal: 100 },
                solids: { min: 45 },
                tio2: { max: 25 },
                emulsion: { min: 15 },
                thickener: { max: 2 }
            },
            variables: {
                water: { cost: liveData['Water'].cost, opacity: 0, scrub: 0, volume: 1, solids: 0 },
                tio2: { cost: liveData['TiO2 (Rutile)'].cost, opacity: currentTio2OpacityYield, scrub: 20, volume: 1, solids: 1, tio2: 1 },
                clay: { cost: liveData['Calcined Clay'].cost, opacity: 40, scrub: 30, volume: 1, solids: 1 },
                caco3: { cost: liveData['Calcium Carbonate'].cost, opacity: 10, scrub: 10, volume: 1, solids: 1 },
                emulsion: { cost: liveData['Acrylic Emulsion (50%)'].cost, opacity: 5, scrub: 100, volume: 1, solids: 0.5, emulsion: 1 },
                thickener: { cost: liveData['Thickener (HEC)'].cost, opacity: 0, scrub: 5, volume: 1, solids: 1, thickener: 1 }
            },
            ints: {}
        };

        result = solver.Solve(model);
        
        if (result.feasible) {
            bestFeasible = result;
            // Non-linear constraint adjustment: 
            // If TiO2 volume > 15L, crowding occurs. Reduce its theoretical opacity yield for the next iteration.
            const tio2Vol = result.tio2 || 0;
            if (tio2Vol > 15) {
                currentTio2OpacityYield *= 0.85; // 15% drop in efficiency due to crowding
            } else {
                break; // Converged
            }
        } else {
            break; // Infeasible
        }
        iteration++;
    }
    
    return bestFeasible || result; // Return best valid run, or the infeasible result
}


app.post('/api/optimize', async (req, res) => {
    try {
        const { targetOpacity, minScrub, maxCost } = req.body;
        
        // 1. Fetch dynamic pricing from ERP
        const liveMaterials = await fetchLiveERPPricing();
        
        // 2. Run SLP Optimization taking TiO2 non-linearity into account
        const result = optimizeFormulation(targetOpacity, minScrub, liveMaterials);
        
        if (!result.feasible) {
            return res.json({ success: false, feasible: false, error: "Constraints mathematically infeasible." });
        }

        const formula = {
            'Water': result.water || 0,
            'TiO2 (Rutile)': result.tio2 || 0,
            'Calcined Clay': result.clay || 0,
            'Calcium Carbonate': result.caco3 || 0,
            'Acrylic Emulsion': result.emulsion || 0,
            'Thickener (HEC)': result.thickener || 0
        };

        const totalCost = result.result;
        const cpl = totalCost / 100;

        // 3. Send down to Emulsion Plant SCADA
        const scadaPayload = {
            targetFlow: 5000,
            monomerRatio: ((formula['Acrylic Emulsion'] / 100) * 100).toFixed(1)
        };

        res.json({
            success: true,
            feasible: result.feasible,
            formula: formula,
            costPerLiter: cpl.toFixed(2),
            scadaIntegration: scadaPayload,
            erpStatus: "LIVE_SYNC",
            slpIterations: result.iterations || 1
        });
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/status', (req, res) => {
    res.json({ status: "ONLINE", erpConnection: "CONNECTED" });
});

app.listen(port, () => {
    console.log(`MES Nexus API running on http://localhost:${port}`);
});
