/**
 * Viscosity Engine — ASTM D341 (Walther Equation) Implementation
 *
 * The ASTM D341 method (Walther, 1931) is the industry standard for predicting
 * kinematic viscosity as a function of temperature and for blending.
 *
 * The Walther equation:
 *   log10(log10(v + 0.7)) = A - B * log10(T_K)
 *
 * Blend viscosity (ASTM D7152):
 *   log10(log10(v_blend + 0.7)) = sum( x_i * log10(log10(v_i + 0.7)) )
 *
 * References:
 *   ASTM D341-20: Standard Practice for Viscosity-Temperature Charts for Liquid Petroleum Products
 *   ASTM D7152: Standard Practice for Calculating Viscosity of a Blend of Petroleum Products
 *   Perry's Chemical Engineers' Handbook, 9th Ed., Section 2
 */

export default class ViscosityEngine {

    /**
     * Walther transform: viscosity → ASTM W(v) value.
     * @param {number} v - Kinematic viscosity in cSt
     * @returns {number} W = log10(log10(v + 0.7))
     */
    static W(v) {
        if (v <= 0) return -Infinity;
        return Math.log10(Math.log10(v + 0.7));
    }

    /**
     * Inverse Walther transform: W → viscosity in cSt.
     * @param {number} w - ASTM W value
     * @returns {number} Kinematic viscosity in cSt
     */
    static inverseW(w) {
        return Math.pow(10, Math.pow(10, w)) - 0.7;
    }

    /**
     * Compute ASTM D341 Walther constants (A, B) from two reference viscosity-temperature points.
     * Requires viscosity at two temperatures to fit the log-log line.
     *
     * @param {number} v1 - Kinematic viscosity at T1 (cSt)
     * @param {number} T1_K - Reference temperature 1 (Kelvin)
     * @param {number} v2 - Kinematic viscosity at T2 (cSt)
     * @param {number} T2_K - Reference temperature 2 (Kelvin)
     * @returns {{ A: number, B: number }}
     */
    static fitWaltherConstants(v1, T1_K, v2, T2_K) {
        const W1 = this.W(v1);
        const W2 = this.W(v2);
        const logT1 = Math.log10(T1_K);
        const logT2 = Math.log10(T2_K);
        const B = (W1 - W2) / (logT2 - logT1);
        const A = W1 + B * logT1;
        return { A, B };
    }

    /**
     * Predict kinematic viscosity at a given temperature using fitted Walther constants.
     *
     * @param {{ A: number, B: number }} constants
     * @param {number} T_K - Temperature in Kelvin
     * @returns {number} Kinematic viscosity (cSt)
     */
    static predictAtTemp(constants, T_K) {
        const W = constants.A - constants.B * Math.log10(T_K);
        return this.inverseW(W);
    }

    /**
     * ASTM D7152 Blend Viscosity at a given temperature.
     * Uses the Walther blending equation.
     *
     * @param {number} v1   - Viscosity of component A at blend temperature (cSt)
     * @param {number} x1   - Volume (or mass) fraction of component A (0–1)
     * @param {number} v2   - Viscosity of component B at blend temperature (cSt)
     * @param {number} x2   - Volume (or mass) fraction of component B (0–1)
     * @returns {number} Blend kinematic viscosity (cSt)
     */
    static calculateBlend(v1, x1, v2, x2) {
        if (v1 <= 0 || v2 <= 0) return 0;
        const W_blend = x1 * this.W(v1) + x2 * this.W(v2);
        return this.inverseW(W_blend);
    }

    /**
     * Dynamic viscosity (Pa·s) from kinematic viscosity and density.
     *
     * @param {number} nu_cSt  - Kinematic viscosity in cSt
     * @param {number} rho     - Density in kg/m³
     * @returns {number} Dynamic viscosity in Pa·s (mPa·s × 1e-3)
     */
    static dynamicViscosity(nu_cSt, rho) {
        return (nu_cSt * 1e-6) * rho; // nu [m²/s] × rho [kg/m³] = mu [Pa·s]
    }

    /**
     * Reynolds number for pipe flow.
     * Re = (rho * v * D) / mu
     *
     * @param {number} rho      - Fluid density (kg/m³)
     * @param {number} u        - Mean velocity (m/s)
     * @param {number} D        - Pipe inner diameter (m)
     * @param {number} mu       - Dynamic viscosity (Pa·s)
     * @returns {number} Reynolds number (dimensionless)
     */
    static reynoldsNumber(rho, u, D, mu) {
        if (mu <= 0 || D <= 0) return 0;
        return (rho * u * D) / mu;
    }

    /**
     * Darcy-Weisbach pressure drop for a pipe section.
     * ΔP = f * (L/D) * (rho * u²) / 2
     *
     * Uses Churchill (1977) friction factor — accurate across all Re.
     *
     * @param {number} rho    - Density (kg/m³)
     * @param {number} u      - Velocity (m/s)
     * @param {number} D      - Pipe diameter (m)
     * @param {number} L      - Pipe length (m)
     * @param {number} Re     - Reynolds number
     * @param {number} eps    - Pipe roughness (m), default 0.000046 (commercial steel)
     * @returns {number} Pressure drop (Pa)
     */
    static pressureDrop(rho, u, D, L, Re, eps = 0.000046) {
        if (Re <= 0) return 0;
        // Laminar
        if (Re < 2300) {
            const f = 64 / Re;
            return f * (L / D) * (rho * u * u) / 2;
        }
        // Turbulent — Colebrook-White via Churchill (1977) approximation
        const relRough = eps / D;
        const A = Math.pow(2.457 * Math.log(1 / (Math.pow(7 / Re, 0.9) + 0.27 * relRough)), 16);
        const B = Math.pow(37530 / Re, 16);
        const f = 8 * Math.pow(8 / Re * 8 + 1 / Math.pow(A + B, 1.5), 1/12);
        return f * (L / D) * (rho * u * u) / 2;
    }

    /**
     * Flow regime classification.
     * @param {number} Re
     * @returns {string}
     */
    static flowRegime(Re) {
        if (Re < 2300) return 'Laminar';
        if (Re < 4000) return 'Transitional';
        return 'Turbulent';
    }
}
