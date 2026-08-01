/**
 * Pigment Dispersion Engine — Rittinger's Law + Energy Balance
 *
 * References:
 *   Rittinger, P.R. (1867) — Size reduction energy law
 *   Schubert, H. (1987) — Dispersant efficiency models
 *   Winfield, A.G., Birkby, I. (2018) — "Particle Technology in Paint Manufacturing"
 *   ISO 1524 — Hegman fineness gauge standard
 *
 * Hegman scale mapping (ISO 1524):
 *   0 = coarsest (coarse agglomerates, d ≈ 100 µm)
 *   8 = finest   (d ≈ 0 µm, i.e. sub-micron)
 *   d_µm ≈ 100 * (1 - H/8)   →   H = 8 * (1 - d_µm/100)
 */

export default class DispersionEngine {
    /**
     * @param {object} cfg - Simulation configuration (all variable, exposed to UI)
     * @param {number} cfg.d1_um      - Initial median particle diameter (µm), default 80
     * @param {number} cfg.ambientTemp - Ambient temperature (°C), default 25
     * @param {number} cfg.rho_kg_m3  - Pigment bulk density (kg/m³), default 4200 for TiO2
     * @param {number} cfg.mass_kg    - Pigment mass in batch (kg), default 500
     */
    constructor(cfg = {}) {
        this.d1_um      = cfg.d1_um      ?? 80;    // Initial particle size (µm)
        this.ambientTemp = cfg.ambientTemp ?? 25;
        this.rho_kg_m3  = cfg.rho_kg_m3  ?? 4200; // TiO2 density
        this.mass_kg    = cfg.mass_kg    ?? 500;

        this.d_um   = this.d1_um;       // Current median particle size (µm)
        this.temp   = this.ambientTemp;
        this.energyConsumed_kWh = 0;    // Cumulative specific energy (kWh/t)
    }

    /**
     * Hegman fineness from particle diameter.
     * ISO 1524: Hegman 0–8, where 8 ≈ 0 µm and 0 ≈ 100 µm.
     */
    get hegman() {
        const h = 8 * (1 - Math.max(0, this.d_um) / 100);
        return Math.max(0, Math.min(8, h));
    }

    /**
     * Rittinger specific energy (kWh/t) for size reduction from d_current → d_target.
     *   E = k_R * (1/d_target - 1/d_current)    [kWh/t]
     *
     * k_R for TiO2 ≈ 5 kWh·µm/t  (fitted from industrial bead mill data)
     *
     * @param {number} d_current_um
     * @param {number} d_target_um
     * @returns {number} Specific energy (kWh/t)
     */
    _rittingerEnergy(d_current_um, d_target_um) {
        if (d_target_um >= d_current_um || d_target_um <= 0) return 0;
        const k_R = 5.0; // kWh·µm/t — empirical constant for TiO2 in bead mill
        return k_R * (1 / d_target_um - 1 / d_current_um);
    }

    /**
     * Dispersant efficiency factor (0–1).
     *
     * Models the BYK-220S steric stabilization curve:
     * - Below 0.8 %: agglomeration dominates (low efficiency)
     * - Optimal range 1.2–2.0 %: full steric stabilization
     * - Above 2.5 %: plasticisation reduces inter-particle repulsion
     *
     * @param {number} dispersant_pct - Dispersant addition level (% by pigment weight)
     */
    _dispersantEfficiency(dispersant_pct) {
        if (dispersant_pct < 0.8) return dispersant_pct / 0.8 * 0.6; // ramp 0→0.6
        if (dispersant_pct <= 2.0) return 0.6 + (dispersant_pct - 0.8) / 1.2 * 0.4; // ramp 0.6→1.0
        return Math.max(0.3, 1.0 - (dispersant_pct - 2.0) * 0.35); // overdose penalty
    }

    /**
     * Advance simulation by dt seconds.
     *
     * @param {number} dt             - Timestep (s)
     * @param {number} rpm            - HSD/Bead mill speed (RPM)
     * @param {number} dispersant_pct - Dispersant addition (%)
     * @param {boolean} coolingActive - Chilled water jacket active
     * @returns {{ hegman, d_um, temp, energyConsumed_kWh, powerKW }}
     */
    tick(dt, rpm, dispersant_pct, coolingActive) {

        // --- MOTOR POWER (kW) ---
        // Simplified: P ∝ RPM³ for centrifugal-type disperser (affinity laws)
        // At 3000 RPM a 22 kW motor is typical; scale accordingly.
        const rpmMax = 3000;
        const ratedPower_kW = 22;
        const powerKW = ratedPower_kW * Math.pow(Math.max(0, rpm) / rpmMax, 3);

        // --- ENERGY BALANCE (Temperature) ---
        // All motor power ultimately becomes heat in the batch.
        // Heat input rate [W] = powerKW * 1000 (motor efficiency ≈ 1 for simplicity)
        const heatInput_W = powerKW * 1000;

        // Thermal mass of pigment slurry (50% pigment in solvent)
        // Cp_mix ≈ 1200 J/(kg·K) (weighted average pigment + solvent)
        const batchMass_kg = this.mass_kg * 2; // pigment + solvent (50% loading)
        const Cp_mix = 1200;

        // Natural convection cooling
        let coolingRate_W = (this.temp - this.ambientTemp) * 15; // W/K × deltaT
        if (coolingActive) {
            // Chilled water jacket at 10°C; UA ≈ 2000 W/K for typical vessel
            coolingRate_W += Math.max(0, this.temp - 10) * 2000;
        }

        const dT = ((heatInput_W - coolingRate_W) / (batchMass_kg * Cp_mix)) * dt;
        this.temp = Math.max(this.ambientTemp, this.temp + dT);

        // --- GRINDING RATE (Rittinger-based) ---
        const dispEff = this._dispersantEfficiency(dispersant_pct);

        // Shear stress threshold: effective grinding starts when Re_tip > 1000
        // Tip speed = pi * D_disc * RPM/60; D_disc ≈ 0.15 m typical
        const tipSpeed_ms = Math.PI * 0.15 * (rpm / 60);
        const shearActive = tipSpeed_ms > 5; // effective grinding above 5 m/s tip speed

        if (shearActive && this.d_um > 1.0) {
            // Target particle size for this tick — limited by available power per unit mass
            const specificPower_kWh_t = (powerKW / (batchMass_kg / 1000)) * (dt / 3600);
            // How much size reduction is achievable with this energy?
            // From Rittinger: dE = k_R * Δ(1/d)  → Δ(1/d) = dE / k_R
            const k_R = 5.0;
            const delta_inv_d = specificPower_kWh_t * dispEff / k_R;
            const new_inv_d = (1 / this.d_um) + delta_inv_d;
            this.d_um = Math.max(0.5, 1 / new_inv_d); // floor at 0.5 µm (near-nano)
            this.energyConsumed_kWh += specificPower_kWh_t;
        }

        // Agglomeration: if dispersant under-dosed and grinding stopped, particles re-agglomerate
        if (dispersant_pct < 0.8 && this.d_um < this.d1_um) {
            this.d_um = Math.min(this.d1_um, this.d_um + 0.05 * dt);
        }

        return {
            hegman: this.hegman,
            d_um: this.d_um,
            temp: this.temp,
            energyConsumed_kWh: this.energyConsumed_kWh,
            powerKW
        };
    }

    reset(d1_um) {
        this.d_um = d1_um ?? this.d1_um;
        this.temp = this.ambientTemp;
        this.energyConsumed_kWh = 0;
    }
}
