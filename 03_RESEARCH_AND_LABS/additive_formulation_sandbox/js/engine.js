export default class AdditiveEngine {
    constructor() {
        this.reset(120); // default thickness
    }

    /**
     * Resets the simulation state
     */
    reset(thicknessMicrons) {
        this.progress = 0.0; // 0 to 100 %
        this.isDry = false;
        this.sagDistance = 0.0; // mm
        this.amplitude = 15.0; // Initial brush mark wave amplitude in pixels
        this.initialAmplitude = 15.0;
        
        // Dynamic stats
        this.viscosity = 0.05; // Pa·s
        this.pinholes = 0;
        
        this.bubbles = [];
        this.craters = [];
        
        // Generate initial trapped bubbles
        // Scaled film thickness in pixels (1 micron = 2 pixels, e.g. 120um = 240px)
        const thicknessPixels = thicknessMicrons * 2.0;
        
        // Distribute bubbles in the wet film
        const numBubbles = 25;
        for (let i = 0; i < numBubbles; i++) {
            // Random x between substrate boundary (80px) and air-interface (80 + thicknessPixels)
            const x = 80 + 10 + Math.random() * (thicknessPixels - 25);
            // Random y between top and bottom of canvas (canvas height is 560px)
            const y = 30 + Math.random() * 500;
            // Bubble radius between 2 and 6 pixels
            const radius = 2.0 + Math.random() * 4.0;
            // Small offset for independent movement
            const driftX = -0.2 + Math.random() * 0.4;

            this.bubbles.push({
                x,
                y,
                radius,
                driftX,
                popped: false,
                popAnimTime: 0, // for pop animation
                trapped: false  // trapped as void in dry film
            });
        }
    }

    /**
     * Ticks the physics simulation forward by dt (seconds)
     */
    tick(dt, defoamer, rheology, thickness) {
        if (this.isDry) {
            return this.getState();
        }

        // 1. Curing Progress
        // Cures in exactly 30 seconds
        this.progress += (100.0 / 30.0) * dt;
        if (this.progress >= 100.0) {
            this.progress = 100.0;
            this.isDry = true;
        }

        const dryingFactor = this.progress / 100.0;

        // 2. Dynamic Viscosity Calculation (Pa·s)
        // Base viscosity is 0.05 Pa·s. Rheology modifier increases it non-linearly.
        // Viscosity increases dramatically as solvent evaporates (dryingFactor increases).
        const baseViscosity = 0.05 + 2.0 * Math.pow(rheology, 1.8);
        this.viscosity = baseViscosity * (1.0 + 100.0 * Math.pow(dryingFactor, 3));

        // Freeze physical motion if paint is too dry (viscosity > 50 Pa·s or progress > 85%)
        const physicalMotionActive = this.viscosity < 50.0 && this.progress < 85.0;

        if (physicalMotionActive) {
            // 3. Sagging Physics
            // Vertical film flow due to gravity. Yield stress opposes flow.
            // Net shear stress is proportional to wet film thickness.
            // Yield stress is proportional to rheology modifier concentration.
            const yieldStressThreshold = rheology * 90.0; // threshold thickness it can support
            const netStress = thickness - yieldStressThreshold;
            
            if (netStress > 0) {
                // Flow velocity is proportional to net stress squared and inversely proportional to viscosity
                const sagRate = (netStress * netStress) / (this.viscosity * 8000.0); // mm per second
                this.sagDistance += sagRate * dt;
            }

            // 4. Levelling Physics (decay of brush marks)
            // Driven by surface tension, opposed by viscosity.
            // dA/dt = - (surfaceTension / viscosity) * A
            const levellingRate = 0.25 / this.viscosity;
            this.amplitude -= (levellingRate * this.amplitude) * dt;
            if (this.amplitude < 0.1) this.amplitude = 0.0;

            // 5. Crater (Fish-eye) Formation Physics
            // Excess defoamer causes local surface tension gradients (Marangoni effect), causing film rupture.
            // Crater formation rate increases with defoamer above 1.5%.
            if (defoamer > 1.5) {
                const craterRate = (defoamer - 1.5) * 0.3; // craters/sec
                if (Math.random() < craterRate * dt) {
                    // Spawn a crater at a random vertical coordinate
                    this.craters.push({
                        y: 40 + Math.random() * 480,
                        targetRadius: 10 + Math.random() * 20,
                        currentRadius: 0,
                        opacity: 0
                    });
                }
            }

            // 6. Bubble Migration & Popping (Stokes' Law)
            // Terminal velocity: v = (2 * r^2 * g * delta_rho) / (9 * viscosity)
            // Buoyancy drives them upwards (y decreases), solvent convection drifts them outwards (x increases).
            const thicknessPixels = thickness * 2.0;
            const interfaceX = 80 + thicknessPixels;

            this.bubbles.forEach(bubble => {
                if (bubble.popped || bubble.trapped) return;

                // Stokes' speed scaling
                const buoyancySpeed = (15.0 * bubble.radius * bubble.radius) / this.viscosity; // pixels/sec
                const outwardSpeed = (2.5 * bubble.radius) / this.viscosity; // pixels/sec

                bubble.y -= buoyancySpeed * dt;
                bubble.x += (outwardSpeed + bubble.driftX) * dt;

                // Constrain bubble within film boundaries
                if (bubble.x < 85) bubble.x = 85;

                // Check if bubble reached the air interface
                if (bubble.x >= interfaceX - 5) {
                    // Bubble is at the interface!
                    // Defoamer destabilizes the surfactant film.
                    // If defoamer is sufficient (>= 0.5%), the bubble pops.
                    // If defoamer is insufficient (< 0.5%), bubble stays trapped at surface as a pinhole.
                    if (defoamer >= 0.5) {
                        bubble.popped = true;
                        bubble.popAnimTime = 0.3; // 0.3s animation
                    } else {
                        bubble.trapped = true; // trapped on surface
                    }
                }

                // If bubble rises out of the top of the canvas, it escapes/pops
                if (bubble.y < 10) {
                    bubble.popped = true;
                }
            });

        } else {
            // Curing freeze: any unpopped, untrapped bubbles become permanently trapped voids in the dry film
            this.bubbles.forEach(bubble => {
                if (!bubble.popped && !bubble.trapped) {
                    bubble.trapped = true;
                }
            });
        }

        // Animate crater expansion and popping bubbles
        this.craters.forEach(crater => {
            if (crater.currentRadius < crater.targetRadius) {
                crater.currentRadius += (crater.targetRadius / 2.0) * dt; // reaches size in 2s
                crater.opacity = Math.min(1.0, crater.currentRadius / crater.targetRadius);
            }
        });

        this.bubbles.forEach(bubble => {
            if (bubble.popped && bubble.popAnimTime > 0) {
                bubble.popAnimTime -= dt;
                if (bubble.popAnimTime < 0) bubble.popAnimTime = 0;
            }
        });

        // Update counts
        this.pinholes = this.bubbles.filter(b => b.trapped && b.x >= (80 + thickness * 2.0) - 10).length;

        return this.getState();
    }

    /**
     * Calculates the levelling rating from 1 to 10
     */
    getLevellingRating() {
        // Base rating is 10.
        // Brush mark waviness reduces rating.
        const wavinessDeduction = (this.amplitude / this.initialAmplitude) * 5.0;
        // Craters severely impact rating.
        const craterDeduction = this.craters.length * 1.5;
        
        let rating = 10.0 - wavinessDeduction - craterDeduction;
        if (rating < 1.0) rating = 1.0;
        return rating;
    }

    /**
     * Returns the complete serializable state of the engine
     */
    getState() {
        const trappedVoids = this.bubbles.filter(b => b.trapped && b.x < (80 + this.viscosity * 2.0) - 10).length;
        
        return {
            progress: this.progress,
            isDry: this.isDry,
            sagDistance: this.sagDistance,
            amplitude: this.amplitude,
            viscosity: this.viscosity,
            pinholes: this.pinholes,
            cratersCount: this.craters.length,
            trappedVoids,
            levellingRating: this.getLevellingRating(),
            bubbles: this.bubbles.map(b => ({
                x: b.x,
                y: b.y,
                radius: b.radius,
                popped: b.popped,
                popAnimTime: b.popAnimTime,
                trapped: b.trapped
            })),
            craters: this.craters.map(c => ({
                y: c.y,
                currentRadius: c.currentRadius,
                opacity: c.opacity
            }))
        };
    }
}
