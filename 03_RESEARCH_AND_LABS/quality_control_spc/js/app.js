// --- PREMIUM SPECTRACHROMATIX QC ENGINE ---
// Advanced Canvas Rendering and Physics Simulation

// ---------------------------------------------------------
// 1. ADVANCED HEGMAN GAUGE SIMULATOR (Fluid Dynamics & Rendering)
// ---------------------------------------------------------
const millTime = document.getElementById('millTime');
const dispersant = document.getElementById('dispersant');
const hardness = document.getElementById('hardness');
const hegmanCanvas = document.getElementById('hegman-canvas');
const hctx = hegmanCanvas.getContext('2d', { alpha: false });
const btnScrape = document.getElementById('btnScrape');

function calcHegman() {
    const t = parseFloat(millTime.value);
    const d = parseFloat(dispersant.value);
    const h = parseFloat(hardness.value);
    
    // Advanced Communiton Kinetics (Rosin-Rammler modified)
    const initialSize = 100; // um
    // Hardness provides exponential resistance, dispersant acts as a catalyst multiplier
    const comminutionRate = (0.3 + (d * d) * 0.15) / Math.pow(h, 1.2);
    const d50 = initialSize * Math.exp(-comminutionRate * t);
    
    // PC score: 100um = 0, 0um = 8
    let pc = 8 - (d50 / 12.5);
    pc = Math.max(0, Math.min(8, pc));
    
    document.getElementById('valMillTime').innerText = t.toFixed(1) + ' h';
    document.getElementById('valDispersant').innerText = d.toFixed(1) + ' %';
    document.getElementById('valHardness').innerText = h.toFixed(1);
    
    document.getElementById('d50-result').innerText = d50.toFixed(2) + ' \u03BCm';
    document.getElementById('hegman-result').innerText = pc.toFixed(2) + ' PC';
    
    return { d50, pc };
}

[millTime, dispersant, hardness].forEach(el => el.addEventListener('input', () => {
    calcHegman();
    drawHegman(0); 
}));

function resizeHegman() {
    // High DPI Support for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    const rect = hegmanCanvas.parentElement.getBoundingClientRect();
    hegmanCanvas.width = rect.width * dpr;
    hegmanCanvas.height = 300 * dpr;
    hctx.scale(dpr, dpr);
    hegmanCanvas.style.width = `${rect.width}px`;
    hegmanCanvas.style.height = `300px`;
    drawHegman(scrapeProgress);
}
window.addEventListener('resize', resizeHegman);

let scrapeProgress = 0;
let scrapeAnim = null;
let particlesData = [];

function generateParticles(d50, w, h) {
    particlesData = [];
    const numParticles = Math.min(800, Math.floor(10000 / d50)); // More particles if they are smaller
    
    for(let i=0; i<numParticles; i++) {
        // Log-normal distribution of particle sizes
        const u1 = Math.random();
        const u2 = Math.random();
        const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
        // spread based on dispersant (better dispersion = tighter bell curve)
        const spread = Math.max(0.2, 1.0 - parseFloat(dispersant.value) * 0.15);
        let size = d50 * Math.exp(spread * z0);
        
        if (size > 100) size = 100;
        if (size < 2) continue;
        
        const stuckX = 30 + (w-60) * (1 - size/100);
        const y = 30 + Math.random() * (h-60);
        
        // Scratch tail length depends on size and random drag
        const tailLength = Math.random() * 50 + size * 1.5;
        
        particlesData.push({ x: stuckX, y, size, tailLength, drawnAt: 0 });
    }
    // Sort by x so we process them correctly as the blade moves
    particlesData.sort((a,b) => a.x - b.x);
}

function drawHegman(progress) {
    const w = hegmanCanvas.width / (window.devicePixelRatio || 1);
    const h = hegmanCanvas.height / (window.devicePixelRatio || 1);
    
    // Draw Brushed Steel Block
    const grad = hctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#2a2a2a');
    grad.addColorStop(0.5, '#3a3a3a');
    grad.addColorStop(1, '#222222');
    hctx.fillStyle = grad;
    hctx.fillRect(0,0,w,h);
    
    // Subtle noise for steel texture
    hctx.fillStyle = 'rgba(255,255,255,0.015)';
    for(let i=0; i<w; i+=4) hctx.fillRect(i, 0, 1, h);

    // Draw Machined Channel
    hctx.fillStyle = '#111';
    hctx.shadowColor = 'rgba(0,0,0,0.8)';
    hctx.shadowBlur = 10;
    hctx.shadowOffsetY = 2;
    hctx.fillRect(30, 30, w-60, h-60);
    hctx.shadowBlur = 0;
    hctx.shadowOffsetY = 0;
    
    // Draw Depth Marks
    hctx.fillStyle = '#666';
    hctx.font = '10px monospace';
    hctx.textAlign = 'center';
    for(let i=0; i<=8; i+=2) {
        const mx = 30 + (i/8)*(w-60);
        hctx.fillRect(mx, 25, 2, 5);
        hctx.fillText(`${i} PC`, mx, 20);
    }
    
    const scraperX = 30 + progress * (w-60);
    
    if (progress > 0) {
        // Draw fluid pool being pushed
        const poolGrad = hctx.createLinearGradient(scraperX, 0, scraperX + 40, 0);
        poolGrad.addColorStop(0, 'rgba(240,240,240,0.9)');
        poolGrad.addColorStop(1, 'rgba(240,240,240,0.0)');
        hctx.fillStyle = poolGrad;
        hctx.fillRect(scraperX, 30, 40, h-60);
        
        // Draw main paint film
        hctx.fillStyle = 'rgba(230, 230, 230, 0.85)';
        hctx.fillRect(30, 30, progress * (w-60), h-60);
        
        // Draw particle scratches
        hctx.lineCap = 'round';
        particlesData.forEach(p => {
            if (scraperX > p.x) {
                // Determine how much of the tail has been drawn
                const currentTail = Math.min(p.tailLength, scraperX - p.x);
                
                // Draw deep gouge track
                hctx.strokeStyle = `rgba(10, 10, 10, ${Math.min(0.4, p.size/100)})`;
                hctx.lineWidth = Math.max(1, p.size / 15);
                hctx.beginPath();
                hctx.moveTo(p.x, p.y);
                hctx.lineTo(p.x + currentTail, p.y);
                hctx.stroke();
                
                // Draw the particle itself acting as a wedge (specular highlight)
                hctx.fillStyle = 'rgba(255,255,255,0.9)';
                hctx.shadowColor = 'rgba(0,0,0,0.5)';
                hctx.shadowBlur = 4;
                hctx.beginPath();
                hctx.arc(p.x, p.y, Math.max(1.5, p.size / 20), 0, Math.PI*2);
                hctx.fill();
                hctx.shadowBlur = 0;
            }
        });
    }
    
    // Draw Scraper Blade (Chrome finish)
    const bladeGrad = hctx.createLinearGradient(scraperX - 6, 0, scraperX + 2, 0);
    bladeGrad.addColorStop(0, '#555');
    bladeGrad.addColorStop(0.5, '#eee');
    bladeGrad.addColorStop(1, '#333');
    hctx.fillStyle = bladeGrad;
    hctx.shadowColor = 'rgba(0,0,0,0.5)';
    hctx.shadowBlur = 5;
    hctx.shadowOffsetX = 3;
    hctx.fillRect(scraperX - 6, 20, 8, h-40);
    hctx.shadowBlur = 0;
    hctx.shadowOffsetX = 0;
}

btnScrape.addEventListener('click', () => {
    cancelAnimationFrame(scrapeAnim);
    scrapeProgress = 0;
    
    const { d50, pc } = calcHegman();
    const w = hegmanCanvas.width / (window.devicePixelRatio || 1);
    const h = hegmanCanvas.height / (window.devicePixelRatio || 1);
    generateParticles(d50, w, h);
    
    // Easing function for realistic manual pull
    const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
    let time = 0;
    
    function animateScrape() {
        time += 0.015;
        scrapeProgress = easeOutCubic(time);
        
        if (scrapeProgress > 1) scrapeProgress = 1;
        drawHegman(scrapeProgress);
        
        if (scrapeProgress < 1) {
            scrapeAnim = requestAnimationFrame(animateScrape);
        }
    }
    animateScrape();
});
setTimeout(resizeHegman, 100); // init


// ---------------------------------------------------------
// 2. ADVANCED KREBS STORMER VISCOMETER (Fluid Dynamics)
// ---------------------------------------------------------
const baseVisc = document.getElementById('baseVisc');
const thixo = document.getElementById('thixo');
const temp = document.getElementById('temp');
const krebsCanvas = document.getElementById('krebs-canvas');
const kctx = krebsCanvas.getContext('2d');

let paddleAngle = 0;
let vortices = [];

function calcKrebs() {
    const v0 = parseFloat(baseVisc.value); 
    const tx = parseFloat(thixo.value); 
    const t = parseFloat(temp.value); 
    
    document.getElementById('valBaseVisc').innerText = v0 + ' cP';
    document.getElementById('valThixo').innerText = tx.toFixed(1) + ' %';
    document.getElementById('valTemp').innerText = t + ' \u03B0C';
    
    // Rigorous Arrhenius and Shear Thinning
    const tempFactor = Math.exp( -0.04 * (t - 25) );
    const shearFactor = Math.exp(-0.3 * tx);
    const currentCp = v0 * tempFactor * shearFactor;
    
    // KU exact approximation
    let ku = 1.11 * Math.log(currentCp) * 10;
    if (ku < 40) ku = 40; 
    if (ku > 150) ku = 150;
    
    document.getElementById('ku-readout').innerText = ku.toFixed(1) + ' KU';
    document.getElementById('cp-readout').innerText = `Apparent Viscosity: ${Math.round(currentCp)} cP`;
    
    return currentCp;
}

function resizeKrebs() {
    const dpr = window.devicePixelRatio || 1;
    const rect = krebsCanvas.parentElement.getBoundingClientRect();
    krebsCanvas.width = rect.width * dpr;
    krebsCanvas.height = 250 * dpr;
    kctx.scale(dpr, dpr);
    krebsCanvas.style.width = `${rect.width}px`;
    krebsCanvas.style.height = `250px`;
    
    // Initialize fluid particles
    vortices = [];
    for(let i=0; i<150; i++) {
        vortices.push({
            r: Math.random() * 70,
            angle: Math.random() * Math.PI * 2,
            speedOffset: Math.random() * 0.5 + 0.5,
            size: Math.random() * 3 + 1
        });
    }
}
window.addEventListener('resize', resizeKrebs);
setTimeout(resizeKrebs, 100);

function animateKrebs() {
    const cp = calcKrebs();
    const w = krebsCanvas.width / (window.devicePixelRatio || 1);
    const h = krebsCanvas.height / (window.devicePixelRatio || 1);
    
    kctx.clearRect(0,0, w, h);
    
    const cx = w/2;
    const cy = h/2;
    
    // Draw Beaker Outer Glass
    kctx.strokeStyle = 'rgba(255,255,255,0.4)';
    kctx.lineWidth = 6;
    kctx.beginPath();
    kctx.arc(cx, cy, 90, 0, Math.PI*2);
    kctx.stroke();
    // Inner glass reflection
    kctx.strokeStyle = 'rgba(255,255,255,0.1)';
    kctx.lineWidth = 15;
    kctx.beginPath();
    kctx.arc(cx, cy, 80, Math.PI, Math.PI * 1.5);
    kctx.stroke();
    
    // Paint Fluid Base
    const fluidGrad = kctx.createRadialGradient(cx, cy, 10, cx, cy, 90);
    fluidGrad.addColorStop(0, '#1d4ed8'); // Deep blue paint
    fluidGrad.addColorStop(1, '#1e3a8a');
    kctx.fillStyle = fluidGrad;
    kctx.beginPath();
    kctx.arc(cx, cy, 87, 0, Math.PI*2);
    kctx.fill();
    
    // Rotational Speed Calculation (Inverse to Viscosity)
    const rpm = 200 * (1000 / (cp + 100)); // normalized speed mapping
    const angularVelocity = (rpm * Math.PI / 180) * 0.05; 
    paddleAngle += angularVelocity;
    
    // Draw Vortex Particles
    kctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    vortices.forEach(v => {
        // Particles closer to center spin faster
        const layerSpeed = angularVelocity * (1 - v.r/100) * v.speedOffset;
        v.angle += layerSpeed;
        
        // Add inward pull (vortex effect) based on speed
        v.r -= layerSpeed * 0.5; 
        if (v.r < 10) v.r = 85; // recycle to edge
        
        const px = cx + Math.cos(v.angle) * v.r;
        const py = cy + Math.sin(v.angle) * v.r;
        
        kctx.beginPath();
        kctx.arc(px, py, v.size, 0, Math.PI*2);
        kctx.fill();
    });
    
    // Draw Krebs Offset Paddle
    kctx.save();
    kctx.translate(cx, cy);
    kctx.rotate(paddleAngle);
    
    // Steel paddle styling
    kctx.fillStyle = '#cbd5e1';
    kctx.shadowColor = 'rgba(0,0,0,0.8)';
    kctx.shadowBlur = 10;
    
    // The main shaft
    kctx.fillRect(-6, -6, 12, 12);
    
    // The offset forks (Krebs standard)
    kctx.fillRect(-35, -4, 70, 8); // crossbar
    kctx.fillRect(-35, 4, 10, 40); // left tine down
    kctx.fillRect(25, -44, 10, 40); // right tine up
    
    kctx.restore();
    
    requestAnimationFrame(animateKrebs);
}
requestAnimationFrame(animateKrebs);


// ---------------------------------------------------------
// 3. ADVANCED OPACITY SIMULATOR (Kubelka-Munk & Textures)
// ---------------------------------------------------------
const wft = document.getElementById('wft');
const tio2 = document.getElementById('tio2');
const opacityFilm = document.getElementById('opacity-film');
const ofctx = opacityFilm.getContext('2d');

function calcOpacity() {
    const h = parseFloat(wft.value);
    const v = parseFloat(tio2.value);
    
    document.getElementById('valWFT').innerText = h + ' \u03BCm';
    document.getElementById('valTio2').innerText = v + ' %';
    
    // Kubelka-Munk rigorous model with TiO2 crowding effect
    let S = v * 0.55; 
    if (v > 18) {
        // Critical crowding penalty
        S = (18 * 0.55) - ((v - 18) * 0.2);
    }
    const Sx = S * (h / 25); // Normalize thickness
    
    let cr = 1 - Math.exp(-Sx);
    cr = Math.max(0, Math.min(0.999, cr));
    
    document.getElementById('cr-result').innerText = (cr * 100).toFixed(1) + ' %';
    return cr;
}

function resizeOpacity() {
    const dpr = window.devicePixelRatio || 1;
    const rect = opacityFilm.parentElement.getBoundingClientRect();
    opacityFilm.width = rect.width * dpr;
    opacityFilm.height = rect.height * dpr;
    ofctx.scale(dpr, dpr);
    opacityFilm.style.width = `${rect.width}px`;
    opacityFilm.style.height = `${rect.height}px`;
    drawOpacity();
}
window.addEventListener('resize', resizeOpacity);
setTimeout(resizeOpacity, 200);

function drawOpacity() {
    const cr = calcOpacity();
    const w = opacityFilm.width / (window.devicePixelRatio || 1);
    const h = opacityFilm.height / (window.devicePixelRatio || 1);
    
    ofctx.clearRect(0,0,w,h);
    
    // Simulate thick wet film application via a bezier curve drop-off
    // Drawdown bar applies a film centered
    const filmWidth = w * 0.8;
    const filmX = (w - filmWidth) / 2;
    
    // Base paint color (Titanium White)
    const paintAlpha = cr; // Visual representation
    
    // We draw the paint layer
    ofctx.fillStyle = `rgba(248, 250, 252, ${paintAlpha})`;
    ofctx.shadowColor = 'rgba(0,0,0,0.3)';
    ofctx.shadowBlur = 15;
    ofctx.shadowOffsetX = 2;
    
    // Draw film with slightly uneven wet edges
    ofctx.beginPath();
    ofctx.moveTo(filmX, 0);
    ofctx.lineTo(filmX + filmWidth, 0);
    ofctx.lineTo(filmX + filmWidth - 5, h);
    ofctx.lineTo(filmX + 5, h);
    ofctx.closePath();
    ofctx.fill();
    
    // Add realistic lighting glare on the wet film
    ofctx.shadowBlur = 0;
    ofctx.shadowOffsetX = 0;
    const glare = ofctx.createLinearGradient(filmX, 0, filmX + filmWidth, 0);
    glare.addColorStop(0, 'rgba(255,255,255,0.0)');
    glare.addColorStop(0.1, 'rgba(255,255,255,0.6)');
    glare.addColorStop(0.2, 'rgba(255,255,255,0.0)');
    ofctx.fillStyle = glare;
    ofctx.fillRect(filmX, 0, filmWidth, h);
    
    // Surface tension edge ridge (meniscus)
    ofctx.strokeStyle = `rgba(255,255,255,${paintAlpha * 0.8})`;
    ofctx.lineWidth = 2;
    ofctx.beginPath();
    ofctx.moveTo(filmX + 2, 0);
    ofctx.lineTo(filmX + 7, h);
    ofctx.stroke();
}

[wft, tio2].forEach(el => el.addEventListener('input', () => requestAnimationFrame(drawOpacity)));
