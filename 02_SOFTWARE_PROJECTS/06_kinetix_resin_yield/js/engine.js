/**
 * Resin Diagnostic Engine — Stoichiometric & Polymer Science Model
 *
 * Computes full alkyd/polyester polycondensation diagnostics from component weights.
 *
 * References:
 *   Carothers, W.H. (1936) — Degree of polymerization equation
 *   Asbeck & Van Loo (1952) — Critical PVC equation
 *   ASTM D1639 — Acid Value titration method
 *   Wicks, Jones, Pappas (2007) "Organic Coatings", 3rd Ed.
 */

/** Molecular weights of common alkyd raw materials (g/mol) */
const MW = {
    phthalic_anhydride: 148.12,
    isophthalic_acid:   166.13,
    maleic_anhydride:   98.06,
    adipic_acid:        146.14,
    npg:                134.17,    // Neopentyl Glycol
    tmp:                134.17,    // Trimethylolpropane
    pentaerythritol:    136.15,
    glycerol:           92.09,
    benzoic_acid:       122.12,
    linseed_oil_fa:     278.43,    // avg. fatty acid MW for linseed
    soya_fa:            280.45,
    tall_oil_fa:        282.46,
    KOH:                56.11,
};

class DiagnosticEngine {

    /**
     * Full alkyd formulation analysis.
     *
     * @param {object} p - Formulation parameters
     * @param {number} p.polyolMass       - Polyol(s) total mass (kg), e.g. NPG or glycerol
     * @param {number} p.polyolFunctionality - Average hydroxyl functionality of polyol (e.g. 2 for NPG, 3 for glycerol)
     * @param {number} p.acidMass         - Acid/Anhydride total mass (kg), e.g. phthalic anhydride
     * @param {number} p.acidFunctionality - Carboxyl functionality (2 for dibasic acids)
     * @param {number} p.fattyAcidMass    - Fatty acid mass (kg) — monobasic, non-reacting with network
     * @param {number} p.polyolMW         - MW of polyol (g/mol)
     * @param {number} p.acidMW           - MW of acid/anhydride (g/mol)
     * @param {number} p.actualYield      - Actual measured resin yield (kg)
     * @returns {object} Full diagnostic result
     */
    static calculate(p) {
        const {
            polyolMass, polyolFunctionality,
            acidMass, acidFunctionality,
            fattyAcidMass, polyolMW, acidMW,
            actualYield
        } = p;

        // --- MOLAR QUANTITIES ---
        const mol_polyol = (polyolMass * 1000) / polyolMW; // mol
        const mol_acid   = (acidMass   * 1000) / acidMW;   // mol

        // --- FUNCTIONALITY GROUPS ---
        const N_OH  = mol_polyol * polyolFunctionality;  // total hydroxyl groups
        const N_COOH = mol_acid  * acidFunctionality;    // total carboxyl groups
        const totalGroups = N_OH + N_COOH;

        // --- WATER OF CONDENSATION ---
        // Each ester bond releases 1 mol H2O (MW = 18.015)
        // Theoretical ester bonds at full conversion = min(N_OH, N_COOH)
        const esterBondsMax = Math.min(N_OH, N_COOH);
        const theoreticalWater_kg = (esterBondsMax * 18.015) / 1000;

        // --- TOTAL CHARGE & THEORETICAL YIELD ---
        const totalCharge = polyolMass + acidMass + fattyAcidMass;
        const theoreticalYield = totalCharge - theoreticalWater_kg;
        const loss = theoreticalYield - actualYield;

        // --- CAROTHERS EQUATION: Degree of Polymerization ---
        // r = N_COOH / N_OH (reactant ratio, <= 1 by convention if OH excess)
        const r = Math.min(N_OH, N_COOH) / Math.max(N_OH, N_COOH);
        // f_avg = average functionality = 2 * totalGroups / (mol_polyol + mol_acid)
        const f_avg = 2 * Math.min(N_OH, N_COOH) / (mol_polyol + mol_acid);

        // At gel point: p_gel = 2 / (r * f_avg) per Carothers
        // Current p estimated from actual yield (water removed vs theoretical)
        const actualWaterRemoved_kg = totalCharge - actualYield;
        const p_conversion = Math.min(0.999, actualWaterRemoved_kg / theoreticalWater_kg);
        const Xn = 1 / (1 - p_conversion);
        const p_gel = (f_avg > 2) ? (2 / f_avg) : 0.99; // gel only if branched

        // --- OIL LENGTH ---
        // OL = (mass of fatty acid / total resin yield) × 100   [%]
        const oilLength = (fattyAcidMass / theoreticalYield) * 100;
        const oilType = oilLength < 40 ? 'Short' : oilLength < 60 ? 'Medium' : 'Long';

        // --- ACID VALUE (mg KOH / g resin) ---
        // Residual COOH groups = |N_OH - N_COOH| mol (excess side)
        // AV = (residual_COOH * MW_KOH * 1000) / (theoreticalYield * 1000)
        const residualCOOH = Math.max(0, N_COOH - N_OH) + 0.01 * N_COOH; // assume 1% unreacted for kinetics
        const acidValue = (residualCOOH * 56.11) / theoreticalYield;

        // --- SEVERITY CLASSIFICATION ---
        let severity = 'OPTIMIZED';
        if (loss > 0 && loss <= 0.01 * theoreticalYield)   severity = 'MINOR';
        else if (loss > 0.01 * theoreticalYield)           severity = 'CRITICAL';

        return {
            theoreticalYield: Math.round(theoreticalYield * 10) / 10,
            theoreticalWater_kg: Math.round(theoreticalWater_kg * 10) / 10,
            loss: Math.round(loss * 10) / 10,
            severity,
            p_conversion: (p_conversion * 100).toFixed(1),
            Xn: Xn.toFixed(1),
            p_gel: (p_gel * 100).toFixed(1),
            oilLength: oilLength.toFixed(1),
            oilType,
            acidValue: acidValue.toFixed(1),
        };
    }
}

export { MW };
export default DiagnosticEngine;
