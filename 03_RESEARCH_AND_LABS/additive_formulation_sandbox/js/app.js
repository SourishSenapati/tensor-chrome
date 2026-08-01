import AdditiveEngine from './engine.js';

class App {
    constructor() {
        this.engine = new AdditiveEngine();
        this.cacheDOM();
        this.bindEvents();
        this.lastTime = performance.now();
        this.running = false;
        
        // Initial setup
        this.loadState();
        this.resetSimulation();
        
        // Start render loop
        requestAnimationFrame((t) => this.loop(t));
    }

    cacheDOM() {
        this.defoamerSlider = document.getElementById('defoamer-slider');
        this.defoamerVal = document.getElementById('defoamer-val');
        
        this.rheologySlider = document.getElementById('rheology-slider');
        this.rheologyVal = document.getElementById('rheology-val');
        
        this.thicknessSlider = document.getElementById('thickness-slider');
        this.thicknessVal = document.getElementById('thickness-val');
        
        this.applyBtn = document.getElementById('apply-btn');
        this.resetBtn = document.getElementById('reset-btn');
        
        this.canvas = document.getElementById('paint-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Telemetry
        this.progressText = document.getElementById('progress-text');
        this.progressBarFill = document.getElementById('progress-bar-fill');
        
        this.viscosityText = document.getElementById('viscosity-text');
        this.viscosityBarFill = document.getElementById('viscosity-bar-fill');
        
        this.sagText = document.getElementById('sag-text');
        this.sagBarFill = document.getElementById('sag-bar-fill');
        
        this.levellingText = document.getElementById('levelling-text');
        this.levellingBarFill = document.getElementById('levelling-bar-fill');
        
        this.diagBox = document.getElementById('diagnostic-box');
        this.diagTitle = document.getElementById('diag-title');
        this.diagContent = document.getElementById('diag-content');
        
        // Export Button
        this.exportBtn = document.createElement('button');
        this.exportBtn.id = 'export-btn';
        this.exportBtn.className = 'btn btn-glass';
        this.exportBtn.style.marginTop = 'var(--space-4)';
        this.exportBtn.style.width = '100%';
        this.exportBtn.textContent = 'Export Telemetry to CSV';
        this.diagBox.parentNode.appendChild(this.exportBtn);
    }

    bindEvents() {
        this.defoamerSlider.addEventListener('input', (e) => {
            this.defoamerVal.textContent = `${parseFloat(e.target.value).toFixed(2)}%`;
            this.saveState();
        });
        
        this.rheologySlider.addEventListener('input', (e) => {
            this.rheologyVal.textContent = `${parseFloat(e.target.value).toFixed(2)}%`;
            this.saveState();
        });
        
        this.thicknessSlider.addEventListener('input', (e) => {
            this.thicknessVal.textContent = `${e.target.value} \u00bcm`;
            this.saveState();
        });

        this.applyBtn.addEventListener('click', () => this.startSimulation());
        this.resetBtn.addEventListener('click', () => this.resetSimulation());
        this.exportBtn.addEventListener('click', () => this.exportCSV());
    }

    loadState() {
        const saved = localStorage.getItem('spectrachromatix_additive_state');
        if (saved) {
            const state = JSON.parse(saved);
            if (state.defoamer !== undefined) {
                this.defoamerSlider.value = state.defoamer;
                this.defoamerVal.textContent = `${parseFloat(state.defoamer).toFixed(2)}%`;
            }
            if (state.rheology !== undefined) {
                this.rheologySlider.value = state.rheology;
                this.rheologyVal.textContent = `${parseFloat(state.rheology).toFixed(2)}%`;
            }
            if (state.thickness !== undefined) {
                this.thicknessSlider.value = state.thickness;
                this.thicknessVal.textContent = `${state.thickness} \u00bcm`;
            }
        }
    }

    saveState() {
        localStorage.setItem('spectrachromatix_additive_state', JSON.stringify({
            defoamer: this.defoamerSlider.value,
            rheology: this.rheologySlider.value,
            thickness: this.thicknessSlider.value
        }));
    }

    startSimulation() {
        const thickness = parseInt(this.thicknessSlider.value, 10);
        this.engine.reset(thickness);
        this.running = true;
        this.lastTime = performance.now();
        
        // Disable sliders during run
        this.defoamerSlider.disabled = true;
        this.rheologySlider.disabled = true;
        this.thicknessSlider.disabled = true;
        this.applyBtn.disabled = true;
    }

    resetSimulation() {
        this.running = false;
        const thickness = parseInt(this.thicknessSlider.value, 10);
        this.engine.reset(thickness);
        this.lastState = this.engine.getState();
        
        // Enable sliders
        this.defoamerSlider.disabled = false;
        this.rheologySlider.disabled = false;
        this.thicknessSlider.disabled = false;
        this.applyBtn.disabled = false;
        
        this.updateDOM(this.lastState);
        this.draw();
    }

    loop(timestamp) {
        const dt = (timestamp - this.lastTime) / 1000.0;
        this.lastTime = timestamp;

        if (this.running) {
            const clampedDt = Math.min(dt, 0.1);
            const defoamer = parseFloat(this.defoamerSlider.value);
            const rheology = parseFloat(this.rheologySlider.value);
            const thickness = parseInt(this.thicknessSlider.value, 10);

            const state = this.engine.tick(clampedDt, defoamer, rheology, thickness);
            this.lastState = state;

            this.updateDOM(state);
            this.draw();

            if (state.isDry) {
                this.running = false;
                // Re-enable controls
                this.defoamerSlider.disabled = false;
                this.rheologySlider.disabled = false;
                this.thicknessSlider.disabled = false;
                this.applyBtn.disabled = false;
            }
        } else {
            // Draw static state (keeps animations for popped bubbles going if any, though not strictly needed)
            this.draw();
        }

        requestAnimationFrame((t) => this.loop(t));
    }

    updateDOM(state) {
        // 1. Progress
        this.progressText.textContent = `${Math.round(state.progress)}%`;
        this.progressBarFill.style.width = `${state.progress}%`;

        // 2. Viscosity
        this.viscosityText.textContent = `${state.viscosity.toFixed(2)} Pa\u00b7s`;
        // Scale bar from 0 to 10 Pa·s (can overflow visually but capped at 100% width)
        const viscosityPct = Math.min(100, (state.viscosity / 10.0) * 100);
        this.viscosityBarFill.style.width = `${viscosityPct}%`;

        // 3. Sagging
        this.sagText.textContent = `${state.sagDistance.toFixed(2)} mm`;
        const sagPct = Math.min(100, (state.sagDistance / 5.0) * 100);
        this.sagBarFill.style.width = `${sagPct}%`;
        if (state.sagDistance > 0.1) {
            this.sagBarFill.style.background = '#ff4444';
            this.sagText.style.color = '#ff4444';
        } else {
            this.sagBarFill.style.background = '#ffffff';
            this.sagText.style.color = '#ffffff';
        }

        // 4. Levelling
        this.levellingText.textContent = `${state.levellingRating.toFixed(1)} / 10`;
        this.levellingBarFill.style.width = `${state.levellingRating * 10}%`;
        if (state.levellingRating < 7.0) {
            this.levellingBarFill.style.background = '#ff4444';
            this.levellingText.style.color = '#ff4444';
        } else {
            this.levellingBarFill.style.background = '#ffffff';
            this.levellingText.style.color = '#ffffff';
        }

        // 5. Diagnostics
        if (state.isDry) {
            this.diagBox.style.display = 'block';
            if (state.sagDistance > 0.1 && state.pinholes > 0 && state.cratersCount > 0) {
                this.diagBox.className = 'alert alert-danger';
                this.diagTitle.textContent = 'CRITICAL FORMULATION FAILURE';
                this.diagContent.textContent = 'Severe sagging, surface pinholes, and wetting craters detected. Additive ratio is completely unbalanced.';
            } else if (state.sagDistance > 0.1) {
                this.diagBox.className = 'alert alert-danger';
                this.diagTitle.textContent = 'COATING DEFECT: SEVERE SAGGING';
                this.diagContent.textContent = `Paint film flowed down the vertical substrate by ${state.sagDistance.toFixed(2)} mm (max limit 0.10 mm). Increase Rheology Modifier to build yield stress.`;
            } else if (state.pinholes > 0) {
                this.diagBox.className = 'alert alert-danger';
                this.diagTitle.textContent = 'COATING DEFECT: SURFACE PINHOLES';
                this.diagContent.textContent = `${state.pinholes} unpopped bubbles dried at the paint-air interface, creating microscopic pathways for substrate corrosion. Increase Defoamer concentration.`;
            } else if (state.cratersCount > 0) {
                this.diagBox.className = 'alert alert-danger';
                this.diagTitle.textContent = 'COATING DEFECT: SURFACE CRATERS';
                this.diagContent.textContent = `${state.cratersCount} Marangoni-driven wetting craters (fish-eyes) formed due to local surface tension depressions from excess defoamer. Reduce Defoamer concentration.`;
            } else if (state.trappedVoids > 4) {
                this.diagBox.className = 'alert alert-danger';
                this.diagTitle.textContent = 'COATING DEFECT: TRAPPED VOIDS';
                this.diagContent.textContent = `${state.trappedVoids} bubbles were trapped in the bulk film because viscosity rose too fast. Reduce Rheology Modifier, reduce film thickness, or extend dry time.`;
            } else if (state.levellingRating < 8.0) {
                this.diagBox.className = 'alert';
                this.diagTitle.textContent = 'COATING DEFECT: POOR LEVELLING';
                this.diagTitle.style.color = '#ff4444';
                this.diagContent.textContent = `Viscosity was too high during drying, preventing surface tension from smoothing out brush marks. Remaining texture: ${state.amplitude.toFixed(1)} px. Reduce Rheology Modifier.`;
            } else {
                this.diagBox.className = 'alert';
                this.diagBox.style.border = '1px solid var(--glass-border)';
                this.diagTitle.textContent = 'OPTIMAL COATING CURED';
                this.diagTitle.style.color = '#ffffff';
                this.diagContent.textContent = `Coating dried to a flawless, sag-resistant, defect-free finish. Levelling rating: ${state.levellingRating.toFixed(1)}/10. Ready for specification.`;
            }
        } else if (this.running) {
            this.diagBox.style.display = 'block';
            this.diagBox.className = 'alert';
            this.diagBox.style.border = '1px solid var(--glass-border)';
            this.diagTitle.textContent = 'FILM CURING IN PROGRESS';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.textContent = 'Solvent evaporating. Monitoring thixotropic sagging rates, bubble migration, and interfacial tension changes in real-time.';
        } else {
            this.diagBox.style.display = 'block';
            this.diagBox.className = 'alert';
            this.diagBox.style.border = '1px solid var(--glass-border)';
            this.diagTitle.textContent = 'SYSTEM READY';
            this.diagTitle.style.color = 'var(--text-primary)';
            this.diagContent.textContent = 'Adjust the additive concentrations and wet thickness, then click "Apply & Cure" to execute the simulation.';
        }
    }

    draw() {
        if (!this.lastState) return;

        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const thickness = parseInt(this.thicknessSlider.value, 10);
        const thicknessPixels = thickness * 2.0;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // 1. Draw Substrate (vertical wall on the left)
        ctx.fillStyle = '#1e1e1f'; // Apple's dark surface grey
        ctx.fillRect(0, 0, 80, height);
        
        // Draw grid patterns on substrate to make it look technical
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        for (let y = 0; y < height; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(80, y);
            ctx.stroke();
        }

        // Substrate Text
        ctx.save();
        ctx.translate(35, height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = '600 12px "SF Pro Text", "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SUBSTRATE (STEEL)', 0, 0);
        ctx.restore();

        // 2. Draw Paint Film Layer
        // We will build the path for the paint film.
        // It spans from x=80 to the right-side interface.
        // The interface has waviness (amplitude) and sagging bulging at the bottom.
        const amplitude = this.lastState.amplitude;
        const sagDistance = this.lastState.sagDistance;
        
        // Slide the waviness downwards as sagging occurs
        const verticalShift = sagDistance * 12.0;

        ctx.beginPath();
        ctx.moveTo(80, 0);

        // Right-side paint-air interface path
        for (let y = 0; y <= height; y += 5) {
            // Sag bulge increases towards the bottom (y=height)
            const sagBulge = (y / height) * Math.min(120.0, sagDistance * 16.0);
            const wave = Math.sin(y * 0.04 + verticalShift) * amplitude;
            const x = 80 + thicknessPixels + sagBulge + wave;
            ctx.lineTo(x, y);
        }

        // Complete the polygon
        ctx.lineTo(80, height);
        ctx.closePath();

        // Fill paint film (Liquid Glass Look)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fill();

        // Stroke the paint-air interface
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let y = 0; y <= height; y += 5) {
            const sagBulge = (y / height) * Math.min(120.0, sagDistance * 16.0);
            const wave = Math.sin(y * 0.04 + verticalShift) * amplitude;
            const x = 80 + thicknessPixels + sagBulge + wave;
            if (y === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // 3. Composite Craters (fish-eyes) using destination-out to bite into the film
        if (this.lastState.craters.length > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0, 0, 0, 1.0)';

            this.lastState.craters.forEach(crater => {
                const sagBulge = (crater.y / height) * Math.min(120.0, sagDistance * 16.0);
                const wave = Math.sin(crater.y * 0.04 + verticalShift) * amplitude;
                const interfaceX = 80 + thicknessPixels + sagBulge + wave;

                ctx.beginPath();
                // Draw a circle centered on the interface boundary
                ctx.arc(interfaceX, crater.y, crater.currentRadius, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.restore();

            // Draw crater rim outlines for realistic depth
            this.lastState.craters.forEach(crater => {
                const sagBulge = (crater.y / height) * Math.min(120.0, sagDistance * 16.0);
                const wave = Math.sin(crater.y * 0.04 + verticalShift) * amplitude;
                const interfaceX = 80 + thicknessPixels + sagBulge + wave;

                ctx.strokeStyle = `rgba(255, 255, 255, ${crater.opacity * 0.4})`;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(interfaceX, crater.y, crater.currentRadius, -Math.PI/2, Math.PI/2);
                ctx.stroke();
            });
        }

        // 4. Draw Bubbles & Voids
        this.lastState.bubbles.forEach(bubble => {
            if (bubble.popped) {
                // Popping animation
                if (bubble.popAnimTime > 0) {
                    const progress = 1.0 - (bubble.popAnimTime / 0.3);
                    const radius = bubble.radius + progress * 12.0;
                    ctx.strokeStyle = `rgba(255, 255, 255, ${1.0 - progress})`;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.arc(bubble.x, bubble.y, radius, 0, Math.PI * 2);
                    ctx.stroke();
                }
            } else if (bubble.trapped) {
                // Trapped bubbles
                const isSurfacePinhole = bubble.x >= (80 + thicknessPixels) - 12;
                if (isSurfacePinhole) {
                    // Pinhole on the boundary: Solid bright dot
                    ctx.fillStyle = '#ffffff';
                    ctx.shadowColor = '#ffffff';
                    ctx.shadowBlur = 4;
                    ctx.beginPath();
                    ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
                    ctx.fill();
                    // Reset shadow
                    ctx.shadowColor = 'transparent';
                    ctx.shadowBlur = 0;
                } else {
                    // Internal void in bulk: faint hollow circle
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
                    ctx.lineWidth = 1.0;
                    ctx.beginPath();
                    ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
                    ctx.stroke();
                }
            } else {
                // Active rising bubbles
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
                ctx.lineWidth = 1.0;
                ctx.beginPath();
                ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
                ctx.stroke();
                
                // Tiny reflection highlights inside bubbles
                ctx.fillStyle = 'rgba(255,255,255,0.7)';
                ctx.beginPath();
                ctx.arc(bubble.x - bubble.radius * 0.3, bubble.y - bubble.radius * 0.3, bubble.radius * 0.2, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // 5. Draw interface labels and scale lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(80, 0);
        ctx.lineTo(80, height);
        ctx.stroke();
    }

    exportCSV() {
        if (!this.lastState) return;
        const defoamer = parseFloat(this.defoamerSlider.value);
        const rheology = parseFloat(this.rheologySlider.value);
        const thickness = parseInt(this.thicknessSlider.value, 10);

        let statusStr = "OPTIMAL";
        if (this.lastState.sagDistance > 0.1) statusStr = "SAGGING DEFECT";
        else if (this.lastState.pinholes > 0) statusStr = "PINHOLES DEFECT";
        else if (this.lastState.cratersCount > 0) statusStr = "CRATERS DEFECT";
        else if (this.lastState.trappedVoids > 4) statusStr = "TRAPPED VOIDS";
        else if (this.lastState.levellingRating < 8.0) statusStr = "POOR LEVELLING";

        const csv = `Timestamp,Defoamer (%),Rheology Modifier (%),Wet Film Thickness (um),Dynamic Viscosity (Pa.s),Sag Distance (mm),Levelling Rating,Pinholes,Craters,Trapped Voids,Status\n${new Date().toISOString()},${defoamer.toFixed(2)},${rheology.toFixed(2)},${thickness},${this.lastState.viscosity.toFixed(2)},${this.lastState.sagDistance.toFixed(2)},${this.lastState.levellingRating.toFixed(1)},${this.lastState.pinholes},${this.lastState.cratersCount},${this.lastState.trappedVoids},${statusStr}`;
        
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `additive_formulation_${Date.now()}.csv`;
        a.click();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
