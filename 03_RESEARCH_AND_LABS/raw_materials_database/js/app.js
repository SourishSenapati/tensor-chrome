const rawMaterials = [
    // --- RESINS ---
    { cat: 'Resin', name: 'Long Oil Alkyd (70% in WS)', density: 0.95, ri: 1.48, oa: null, solids: 70, hsp: {d: 17.5, p: 3.5, h: 4.5}, r0: 8.0, desc: 'Air-drying architectural binder.' },
    { cat: 'Resin', name: 'Short Oil Alkyd (60% in Xylene)', density: 1.02, ri: 1.52, oa: null, solids: 60, hsp: {d: 18.0, p: 5.0, h: 6.0}, r0: 9.5, desc: 'Fast-drying industrial enamel binder.' },
    { cat: 'Resin', name: 'Bisphenol-A Epoxy (Solid)', density: 1.16, ri: 1.57, oa: null, solids: 100, hsp: {d: 20.4, p: 8.4, h: 9.2}, r0: 12.0, desc: 'High chemical resistance.' },
    { cat: 'Resin', name: 'Acrylic Emulsion (Waterborne)', density: 1.05, ri: 1.49, oa: null, solids: 50, hsp: {d: 19.5, p: 7.0, h: 8.5}, r0: 10.0, desc: 'Exterior emulsion base.' },
    
    // --- PIGMENTS ---
    { cat: 'Pigment', name: 'Titanium Dioxide (Rutile)', density: 4.23, ri: 2.73, oa: 18, solids: 100, hsp: null, r0: null, desc: 'Primary opacifying pigment.' },
    { cat: 'Pigment', name: 'Calcium Carbonate (Calcite)', density: 2.71, ri: 1.59, oa: 15, solids: 100, hsp: null, r0: null, desc: 'Extender pigment (low cost).' },
    { cat: 'Pigment', name: 'Calcined Clay', density: 2.63, ri: 1.62, oa: 45, solids: 100, hsp: null, r0: null, desc: 'High-opacity extender.' },
    { cat: 'Pigment', name: 'Carbon Black', density: 1.80, ri: 2.00, oa: 120, solids: 100, hsp: null, r0: null, desc: 'High tint-strength black.' },
    
    // --- SOLVENTS ---
    { cat: 'Solvent', name: 'Water', density: 1.00, ri: 1.33, oa: null, solids: 0, hsp: {d: 15.6, p: 16.0, h: 42.3}, r0: null, desc: 'Universal polar solvent.' },
    { cat: 'Solvent', name: 'Xylene', density: 0.86, ri: 1.50, oa: null, solids: 0, hsp: {d: 17.6, p: 1.0, h: 3.1}, r0: null, desc: 'Aromatic hydrocarbon.' },
    { cat: 'Solvent', name: 'White Spirit (Mineral Spirits)', density: 0.78, ri: 1.43, oa: null, solids: 0, hsp: {d: 16.0, p: 0.0, h: 0.0}, r0: null, desc: 'Aliphatic hydrocarbon.' },
    { cat: 'Solvent', name: 'Butyl Acetate', density: 0.88, ri: 1.39, oa: null, solids: 0, hsp: {d: 15.8, p: 3.7, h: 6.3}, r0: null, desc: 'Medium-evaporating ester.' },
    { cat: 'Solvent', name: 'Acetone', density: 0.79, ri: 1.36, oa: null, solids: 0, hsp: {d: 15.5, p: 10.4, h: 7.0}, r0: null, desc: 'Fast-evaporating ketone.' },
    { cat: 'Solvent', name: 'N-Methyl-2-pyrrolidone (NMP)', density: 1.03, ri: 1.47, oa: null, solids: 0, hsp: {d: 18.0, p: 12.3, h: 7.2}, r0: null, desc: 'Strong polar aprotic solvent.' },
    
    // --- ADDITIVES ---
    { cat: 'Additive', name: 'Bentonite Clay (Organoclay)', density: 1.70, ri: 1.55, oa: null, solids: 100, hsp: null, r0: null, desc: 'Thixotropic rheology modifier.' },
    { cat: 'Additive', name: 'HEUR Thickener', density: 1.04, ri: 1.45, oa: null, solids: 20, hsp: null, r0: null, desc: 'Associative thickener (pseudoplastic).' },
    { cat: 'Additive', name: 'Cobalt Octoate (12%)', density: 1.01, ri: 1.48, oa: null, solids: 12, hsp: null, r0: null, desc: 'Surface drier (oxidation catalyst).' },
    { cat: 'Additive', name: 'Silicone Defoamer', density: 0.98, ri: 1.41, oa: null, solids: 100, hsp: null, r0: null, desc: 'Foam destabilizer.' }
];

const tbody = document.getElementById('materialsTableBody');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const hspResinSelect = document.getElementById('hspResinSelect');

function renderTable() {
    const search = searchInput.value.toLowerCase();
    const cat = categoryFilter.value;
    
    tbody.innerHTML = '';
    
    rawMaterials.forEach(mat => {
        if (cat !== 'All' && mat.cat !== cat) return;
        if (search && !mat.name.toLowerCase().includes(search)) return;
        
        let hspStr = mat.hsp ? `[${mat.hsp.d.toFixed(1)}, ${mat.hsp.p.toFixed(1)}, ${mat.hsp.h.toFixed(1)}]` : 'N/A';
        let varStr = '';
        if (mat.cat === 'Pigment') varStr = `RI: ${mat.ri.toFixed(2)} | OA: ${mat.oa}`;
        else if (mat.cat === 'Solvent') varStr = `RI: ${mat.ri.toFixed(2)}`;
        else varStr = `Solids: ${mat.solids}%`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="type-badge bg-${mat.cat.toLowerCase()}">${mat.cat}</span></td>
            <td style="font-weight: 600;">${mat.name}</td>
            <td>${mat.density.toFixed(2)}</td>
            <td>${varStr}</td>
            <td style="font-family: monospace;">${hspStr}</td>
            <td>${mat.desc}</td>
        `;
        tbody.appendChild(row);
    });
}

function initHspSelect() {
    const resins = rawMaterials.filter(m => m.cat === 'Resin' && m.hsp);
    hspResinSelect.innerHTML = '<option value="">-- Select Resin --</option>';
    resins.forEach((r, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = r.name;
        hspResinSelect.appendChild(opt);
    });
    
    hspResinSelect.addEventListener('change', drawHspCanvas);
}

searchInput.addEventListener('input', renderTable);
categoryFilter.addEventListener('change', renderTable);

renderTable();
initHspSelect();

// --- 3D HSP CANVAS ---
const canvas = document.getElementById('hsp-canvas');
const ctx = canvas.getContext('2d');
const info = document.getElementById('hspResult');

let angleY = 0;
let targetResin = null;

function renderHSP() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (!targetResin) {
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.textAlign = 'center';
        ctx.font = '14px sans-serif';
        ctx.fillText('Awaiting Resin Selection...', canvas.width/2, canvas.height/2);
        return;
    }
    
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const scale = 8;
    
    // Draw pseudo-3D axes
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 100); ctx.stroke(); // p
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 100, cy + 40); ctx.stroke(); // d
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 100, cy + 40); ctx.stroke(); // h
    
    // Project function
    function project(d, p, h) {
        const relD = d - targetResin.hsp.d;
        const relP = p - targetResin.hsp.p;
        const relH = h - targetResin.hsp.h;
        
        // simple rotation around Y
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const rD = relD * cosY - relH * sinY;
        const rH = relD * sinY + relH * cosY;
        
        // isometric projection
        const x = cx + (rD - rH) * scale * 0.866;
        const y = cy + (rD + rH) * scale * 0.5 - relP * scale;
        return {x, y};
    }
    
    // Draw Resin Sphere (Interaction radius R0)
    const r0_px = targetResin.r0 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, r0_px, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(100, 200, 255, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(100, 200, 255, 0.5)';
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw Resin center
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI*2);
    ctx.fillStyle = '#60a5fa';
    ctx.fill();
    
    let solubleCount = 0;
    
    // Draw Solvents
    const solvents = rawMaterials.filter(m => m.cat === 'Solvent' && m.hsp);
    solvents.forEach(sol => {
        const pt = project(sol.hsp.d, sol.hsp.p, sol.hsp.h);
        
        // Calculate Ra (Hansen Distance)
        // Ra^2 = 4(d2 - d1)^2 + (p2 - p1)^2 + (h2 - h1)^2
        const dd = sol.hsp.d - targetResin.hsp.d;
        const dp = sol.hsp.p - targetResin.hsp.p;
        const dh = sol.hsp.h - targetResin.hsp.h;
        const Ra = Math.sqrt(4*dd*dd + dp*dp + dh*dh);
        
        const RED = Ra / targetResin.r0; // Relative Energy Difference
        const isSoluble = RED <= 1.0;
        if (isSoluble) solubleCount++;
        
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI*2);
        ctx.fillStyle = isSoluble ? '#4ade80' : '#f87171';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Label
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '10px sans-serif';
        ctx.fillText(sol.name, pt.x + 8, pt.y + 3);
    });
    
    info.innerHTML = `<strong>${targetResin.name}</strong> Sphere of Solubility (R<sub>0</sub> = ${targetResin.r0}).<br><span style="color:#4ade80;">${solubleCount} Solvents compatible (RED &le; 1)</span> | <span style="color:#f87171;">${solvents.length - solubleCount} Incompatible (RED > 1)</span>`;
    
    angleY += 0.005;
    requestAnimationFrame(renderHSP);
}

function drawHspCanvas() {
    const val = hspResinSelect.value;
    if (val === "") {
        targetResin = null;
        return;
    }
    const resins = rawMaterials.filter(m => m.cat === 'Resin' && m.hsp);
    targetResin = resins[parseInt(val)];
}

function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    // renderHSP is running in loop, so it will pick up size
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
renderHSP();
