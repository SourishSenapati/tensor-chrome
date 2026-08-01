# Chapter 8: Water-Based Paints  -  Emulsion Polymerisation, Film Formation, and Putty

## 8.1 Fundamental Differences from Solvent-Based Technology

The transition from alkyd-based, solvent-borne coatings to water-based emulsion systems is not simply a matter of substituting water for xylene as the carrier fluid.

![Figure 8.3: Emulsion Plant Process Flow Diagram](./assets/pfd_emulsion_plant.png)
| Property | Solvent-Based (Alkyd) | Water-Based (Emulsion) |
|---|---|---|
| Polymer type | Polycondensate (polyester with fatty acid modification) | Addition polymer (vinyl / acrylic copolymer) |
| Solvent / carrier | Organic solvents (xylene, MTO) | Water |
| Polymer in medium | Dissolved (true solution) | Dispersed (colloidal dispersion of solid polymer particles) |
| Film formation | Solvent evaporation + oxidative cross-linking | Water evaporation + particle coalescence |
| Cure mechanism | Chemical (oxygen from air) | Physical (coalescence above MFFT) |
![Figure 8.1: MFFT vs Coalescent Optimization](./assets/final_mfft_curve.png)
| Viscosity control | Solvent dilution | Rheology modifier (HASE, HEC, ASE) |
| Fire hazard in production | High (VOC-rich carrier) | Low (aqueous carrier) |
| VOC in applied film | High (200–400 g/L wet) | Low (typically < 50 g/L wet for interior emulsions) |
| Yellowing in dark areas | Significant (alkyd oxidation side-reaction) | Minimal |
| Washing resistance | Excellent (cross-linked film) | Good (polymer-dependent; increases with scrub-resistant binder) |
## 8.2 The Science of Emulsion Polymerisation

### 8.2.1 What Is an Emulsion and Why Are Polymer Particles Not Dissolved

The binder for an emulsion paint is not a solution  -  it is a **polymer latex**: a stable colloidal dispersion of solid polymer spheres (particle diameter typically 80–500 nm) in water.

**Why emulsify rather than dissolve?** A high-molecular-weight acrylic or vinyl acetate polymer of the type used in latex paints would, if dissolved in water, produce a solution of extremely high viscosity  -  far too high to be applied by brush or roller, even at very low polymer concentration. The colloidal dispersion approach allows very high polymer contents (45–60% total polymer solids by weight) at moderate viscosity, because viscosity in a dispersion is governed by the hydrodynamic volume of the particles rather than by the molecular weight of the polymer chains.
### 8.2.2 Emulsion Polymerisation Mechanism  -  The Smith-Ewart Theory

The mechanism of emulsion polymerisation, as described by Smith and Ewart (1948) and extended by subsequent work, operates in three distinct intervals:.

**Interval I  -  Nucleation:** The monomer (e.g., vinyl acetate, n-butyl acrylate, styrene) is present in three locations in the initial system: (a) dissolved in the aqueous phase at its aqueous solubility; (b) absorbed in surfactant micelles (typically 3–5 nm diameter, above the critical micelle concentration); (c) as bulk monomer droplets (typically 1–10 µm diameter). The initiator (ammonium persulphate, APS) is water-soluble and generates sulphate radical anions on thermal decomposition:
$$\text{S}_2\text{O}_8^{2-} \xrightarrow{T > 60°C} 2 \text{SO}_4^{\bullet-}$$.
**Interval II  -  Particle growth (constant number of particles):** Monomer diffuses from the bulk droplets, through the aqueous phase, and into the growing polymer particles. The rate of polymerisation is relatively constant during this interval because the monomer concentration in the particles remains approximately constant (controlled by partitioning equilibrium) and the number of particles is fixed. This is the main interval for polymer mass build-up.
**Interval III  -  Monomer exhaustion:** Bulk monomer droplets are consumed. The monomer concentration in the polymer particles begins to fall. The rate of polymerisation decreases. Residual monomer must be either converted (by continued heating with initiator) or stripped (by steam or vacuum) to reduce the residual monomer content in the latex below acceptable limits (typically <1000 ppm residual vinyl acetate, <500 ppm residual styrene).
### 8.2.3 The Role of Each Component

**Monomers:**
*Vinyl Acetate (VAc):* The most widely used monomer for interior emulsion paints. It produces polymers with good adhesion, acceptable weathering in protected conditions, and low cost. Its major limitation is hydrolysis  -  the ester group in the repeat unit can be cleaved by alkali (present in fresh cement or plaster substrates) to produce polyvinyl alcohol and acetic acid. This is why VAc homopolymers are not suitable for exterior use or for painting fresh concrete.
*n-Butyl Acrylate (BA):* The primary soft monomer in copolymer systems. Tg of poly-BA is approximately –54°C  -  far below the MFFT range needed for ambient-temperature film formation. BA is the "flexibility contributor" in copolymer formulations.
*Methyl Methacrylate (MMA):* A hard monomer. Tg of poly-MMA is approximately +105°C. MMA contributes hardness, block resistance (resistance of the paint surface to sticking to adjacent surfaces under pressure), and water resistance.
*Acrylic Acid (AA):* Added in small amounts (0.5–3%) as a stabilising monomer. The carboxylate groups (-COOH, ionised to -COO⁻ at pH 7–9) provide electrostatic stabilisation to the latex  -  the negative surface charges on adjacent particles repel each other, preventing coagulation. AA also contributes to adhesion to polar substrates.
![Figure 8.2: Freeze-Thaw Coagulation Dynamics](./assets/ch19_freeze_thaw.png)
*Styrene:* Used in VAc/VeoVa/styrene and pure styrene-acrylic copolymers. Styrene contributes hardness, water resistance, and gloss at lower cost than MMA. However, styrene homopolymer has a high Tg (+100°C) and is brittle. It is used as a copolymer component, not a homopolymer. **Why pure styrene is rarely used alone:** Poly(styrene) has poor chalking resistance  -  it degrades photo-oxidatively in outdoor UV exposure, producing a white surface powder (chalking)  -  which makes it unsuitable for exterior paints without modification. Additionally, styrene monomer has a STEL of 40 ppm and is classified as a possible human carcinogen (IARC Group 2B), making its handling at scale more regulated than that of acrylate monomers.
*VeoVa (Vinyl Ester of Versatic Acid):* A branched-chain vinyl ester (Shell Neodecanoic acid vinyl ester). The branched, sterically hindered side chain protects the ester linkage from hydrolysis  -  this is the solution to the alkali-hydrolysis problem of vinyl acetate. VAc/VeoVa copolymers are used for exterior emulsion systems where alkali resistance is required.
**Surfactants:**
Two surfactant types are used together:.

*Anionic surfactant (e.g., sodium dodecyl benzene sulphonate, SDBS):* Provides electrostatic stabilisation. The sulphonate group carries a permanent negative charge that repels adjacent particles. The SDBS tail is hydrophobic and absorbs on the particle surface; the sulphonate head faces the aqueous phase.
*Non-ionic surfactant (e.g., nonylphenol ethoxylate or polyethylene glycol alkyl ether):* Provides steric stabilisation. The long PEG chain extends into the aqueous phase and creates an entropic barrier to approach  -  two particles covered with PEG chains resist close approach because compression of the chains reduces their configurational entropy. Steric stabilisation is less sensitive to electrolyte concentration than electrostatic stabilisation  -  important because the latex will be formulated with pigments, extenders, and dispersants that add electrolyte to the water phase.
**Initiator  -  Ammonium Persulphate (APS) and Why Not Benzoyl Peroxide (BPO):**
$$(\text{NH}_4)_2\text{S}_2\text{O}_8 \to 2\text{NH}_4^+ + 2\text{SO}_4^{\bullet-}$$.
## 8.3 The Semi-Batch Process  -  Why Not Batch or Continuous

### 8.3.1 The Batch Process and Its Problems

In a fully batch process, all monomer, water, surfactant, and initiator are charged to the reactor simultaneously at the start.

**Problem 1  -  Runaway risk:** The heat of polymerisation of vinyl acetate is approximately 88 kJ/mol. For a 5000-litre batch with 45% monomer loading, the total heat released:
$$Q_{total} = \frac{45\% \times 5000 \text{ L} \times 1.1 \text{ kg/L} \times 88 \text{ kJ/mol}}{86 \text{ g/mol (VAc MW)}} \approx 25,000 \text{ MJ}$$.
**Problem 2  -  Monomer composition drift:** Copolymer systems (e.g., VAc/BA) have different reactivity ratios for each monomer. If all monomer is charged simultaneously, the monomer with the higher reactivity ratio is preferentially consumed first, leading to a polymer composition that changes continuously through the batch  -  early chains are rich in the more reactive monomer; late chains are rich in the less reactive monomer. This produces a broad compositional distribution in the latex, affecting film formation, Tg, and mechanical properties.
### 8.3.2 The Semi-Batch Process

The semi-batch (or semi-continuous) process addresses both problems by feeding the monomer (and often the initiator) continuously and slowly into the reactor over 3–5 hours, while the reactor contains a partial initial charge (the "seed" latex).

**Advantage 1  -  Reduced monomer hold-up (and therefore reduced runaway risk):** At any given time, only the monomer fed in the last few minutes is present as unreacted monomer in the reactor. The maximum adiabatic temperature rise:
$$\Delta T_{adiabatic} = \frac{n_{monomer,holdUp} \times \Delta H_p}{m_{batch} \times C_p}$$.
**Advantage 2  -  Controlled copolymer composition:** By using a monomer feed of constant composition (pre-mixed in the feed tank), the monomer ratio in the reactor is held approximately constant throughout the reaction. All polymer chains are grown from the same monomer pool composition, producing a narrow compositional distribution.
**The feed rate optimization:** The monomer feed rate must be below the rate at which the reactor can polymerise it (controlled by initiator concentration and temperature). If the feed rate exceeds the polymerisation rate, monomer accumulates in the reactor  -  increasing hold-up and increasing runaway risk. If the feed rate is far below the polymerisation rate, production efficiency falls. The target condition is **monomer-starved operation**: the reactor operates at near-zero free monomer concentration in the aqueous phase, with essentially all added monomer immediately incorporated into polymer.
## 8.4 Styrene Monomer Safety at Rishra

### 8.4.1 Specific Hazards Beyond Routine Flammability

Styrene monomer (vinylbenzene, PhCH=CH₂) is a highly flammable liquid (flash point 34°C).

**Uninhibited polymerisation:** Styrene readily undergoes radical polymerisation without an initiator, driven by trace peroxide formation from atmospheric oxygen, heat, or UV light. To prevent this during storage and transport, styrene is inhibited with 10–15 ppm 4-tert-butylcatechol (TBC) and requires oxygen to be present in the storage tank headspace (the TBC inhibition mechanism requires oxygen to regenerate the inhibitor radical). If styrene is stored for extended periods under nitrogen blanket (without oxygen), the TBC is consumed and uninhibited polymerisation can begin  -  potentially leading to a reactor exotherm. This makes styrene storage management fundamentally different from other monomers: the tank must be blanketed with air-nitrogen mixture, not pure nitrogen.
**Vapour density:** Styrene vapour density is 3.6 (air = 1). It settles in low-lying areas and travels to distant ignition sources.
**Chronic health effects:** Styrene is classified by IARC as Group 2B (possibly carcinogenic to humans) based on evidence of lymphohaematopoietic cancer in occupationally exposed workers. The TLV-TWA of 20 ppm (ACGIH 2023) is considerably below the odour threshold of 0.2 ppm  -  however, the human olfactory system shows adaptation (loss of sensitivity on repeated exposure), meaning that a worker who has been exposed for several hours may no longer smell styrene at concentrations well above 20 ppm. Continuous air monitoring rather than reliance on odour is essential.
**Hazard summary table for styrene at Rishra:**
| Property | Value | Significance |
|---|---|---|
| Flash point | 34°C | Classified Highly Flammable Liquid under MSIHC Rules |
| LEL / UEL | 1.1% / 6.1% | 5-percentage-point flammable range |
| IDLH | 700 ppm | Emergency escape threshold |
| TLV-TWA | 20 ppm | Normal 8-hour exposure limit |
| STEL | 40 ppm | 15-minute short-term limit |
| Vapour density | 3.6 | Sinks; drain detection required |
| Inhibitor | TBC, 10–15 ppm | Requires O₂ in headspace; depletes over time |
| IARC classification | Group 2B | Air monitoring, not odour reliance, required |
| TPQ (MSIHC Rules) | 500 kg | Triggers ERDMP requirement |
### 8.4.2 Control Measures

1. **Area classification:** The styrene receiving area, storage tanks, and the monomer feed system in the emulsion plant are classified as Hazardous Zone 1 (Zone 2 for areas with less frequent vapour release). All electrical equipment in these zones is of Increased Safety (Ex e) or Flameproof (Ex d) construction, certified per IS 5572 / IEC 60079-10.
2. **Continuous LEL monitoring:** Fixed catalytic sensor at the lowest points in the monomer feed area.
3. **Biological monitoring:** Urinary mandelic acid and phenylglyoxylic acid (metabolites of styrene) are measured quarterly for all workers routinely exposed to styrene. Results above the biological exposure index (BEI) of 400 mg mandelic acid/g creatinine trigger investigation and review of exposure controls.
4. **Inhibitor monitoring:** Each incoming styrene delivery is tested for TBC content. The tank level is monitored so that rotation of stock ensures the oldest material is consumed first.
## 8.5 Film Formation in Emulsion Paints  -  The MFFT Concept

### 8.5.1 What Happens When Emulsion Paint Dries

When an emulsion paint is applied to a substrate and water evaporates, the following sequence occurs:.

1. **Water evaporation, particle approach:** As water evaporates, the polymer particles are crowded closer together. At approximately 64% volume fraction (random close packing), particles are touching. The remaining water is now in the narrow channels between closely packed spheres.
2. **Capillary pressure-driven deformation:** As water continues to evaporate from the curved menisci in the inter-particle channels, the Laplace pressure:
$$\Delta P = \frac{2\gamma}{r}$$.
$$\Delta P = \frac{2 \times 0.072}{30 \times 10^{-9}} = 4.8 \times 10^6 \text{ Pa} \approx 48 \text{ bar}$$.
3. **Chain interdiffusion:** The deformed polymer particles are in intimate contact. Polymer chains near the particle-particle interface begin to diffuse across the interface  -  driven by the gradient of chain chemical potential across the interface. This interdiffusion welds the particles together into a continuous, mechanically strong film.
4. **Film maturation:** Chain interdiffusion continues for days after initial film formation. During this period, the film progressively hardens and its mechanical properties improve.
### 8.5.2 Why the Film Cannot Form Below the MFFT

The MFFT is the minimum temperature at which a continuous, clear film (without cracks or powdering) can form.

**Implication for formulation:** The MFFT of the latex must be at or below the minimum expected application temperature. For interior paints applied in Indian conditions, application temperatures of 5–8°C occur in North Indian winters. For exterior paints, 2–5°C is possible. A latex with MFFT of 15°C would fail to form a proper film in these conditions.
**The Fox equation for copolymer Tg:**
$$\frac{1}{T_g} = \sum_{i} \frac{w_i}{T_{g,i}}$$.
**Example for VAc (60%) / BA (40%) copolymer:**
- Tg of poly(VAc) = 30°C = 303 K
- Tg of poly(BA) = –54°C = 219 K
$$\frac{1}{T_g} = \frac{0.60}{303} + \frac{0.40}{219} = 0.00198 + 0.00183 = 0.00381$$.
$$T_g = 262 \text{ K} = -11°C$$.
**The trade-off:** A lower Tg (lower MFFT) means softer polymer at ambient temperature. A film with Tg of –10°C is relatively soft at 30°C (30°C is 40°C above Tg  -  well into the rubbery region). This translates to poor block resistance (surfaces painted with soft polymer tend to stick together when pressed under weight, e.g., door to door frame) and poor scrub resistance. The Tg must be optimised: low enough for film formation at winter temperatures, but high enough for adequate mechanical performance at summer temperatures.
**Coalescing agents as the solution to low-temperature film formation without sacrificing mechanical performance:**
**Why TEXANOL and not glycol plasticisers (ethylene glycol, propylene glycol)?** Glycols are water-miscible  -  they dissolve in the water phase of the emulsion rather than selectively partitioning into the polymer particles. Their plasticising efficiency in the polymer is therefore much lower than that of TEXANOL, which is largely water-insoluble and preferentially absorbed into the hydrophobic polymer phase.
## 8.6 The Emulsion Plant Process  -  Equipment and Operation

### 8.6.1 Equipment Configuration at Rishra

The emulsion plant is configured as a semi-batch system with the following equipment:.

**Main reactor vessel:** Stainless steel, jacketed, typically 5000–10,000 litre working volume. The jacket is a full-cover dimple plate jacket (not limpet coils as in the resin reactor)  -  the higher surface-area-to-volume ratio of the dimple plate jacket provides the rapid heat removal needed during the exothermic polymerisation. Cooling water is supplied at 28–32°C; during peak polymerisation, the cooling water exit temperature may reach 35–38°C, indicating high heat removal duty.
**Agitator:** A pitched-blade turbine (45° pitch) or hydrofoil impeller, operating at 50–100 RPM. Why not an anchor (as in the resin reactor)? The latex during polymerisation has low to moderate viscosity (< 5000 mPa·s for most emulsion systems before rheology modifier addition)  -  the anchor's high wall-clearance function is not needed. The turbine or hydrofoil provides better bulk mixing and better heat transfer (the higher axial-to-radial flow ratio of these impellers recirculates the liquid through the cooling jacket zone more efficiently than an anchor would).
**Monomer feed system:** Typically a monomer emulsion (monomer pre-emulsified with surfactant in water) is prepared in a separate vessel and metered to the reactor via a metering pump. The metering pump is a positive displacement peristaltic or gear pump with a flow controller  -  accuracy of ±0.5% of the target feed rate is required.
**Initiator feed system:** APS solution is typically prepared fresh before each batch (APS decomposes slowly in water at ambient temperature  -  a freshly prepared solution at 5% concentration loses approximately 3–5% of its activity per day at 25°C). The initiator is metered by a separate peristaltic pump at a controlled rate.
**Monomer storage:** Styrene is stored in a dedicated, classified tank with a nitrogen-oxygen mixed blanket (20% oxygen / 80% nitrogen  -  enough oxygen to maintain TBC inhibitor function, insufficient oxygen to support a flammable vapour cloud above the LEL).
### 8.6.2 Process Sequence  -  Step by Step

**Step 1  -  Vessel preparation:** The reactor is checked for completeness of cleaning from the previous batch. Residual latex from the previous batch, if present, acts as a seed and can alter the particle size distribution of the new batch. The reactor is rinsed with deionised water (not tap water  -  tap water contains calcium and magnesium ions that destabilise the latex by screening the electrostatic repulsion). The agitator seals are checked for leakage; the thermocouples and pressure transmitter are verified as calibrated.
**Step 2  -  Seed charge:** An initial charge of water, surfactant, and a small amount of monomer is placed in the reactor. The initiator is added and the temperature is raised to the reaction temperature (80–85°C for APS-initiated vinyl acetate). This generates the seed latex  -  the initial population of polymer particles that will grow during the main feed stage. **Why use a seed charge and not start the feed immediately?** Without a seed, the early feed monomer must form new particles by micelle nucleation, which depends sensitively on the surfactant concentration and the initiator concentration. Small variations in these concentrations lead to different numbers of nucleated particles, which leads to different final particle sizes. A seed charge of defined particle size decouples the nucleation and growth stages  -  during the main feed, new particle nucleation is suppressed (because surfactant concentration is below the CMC in the presence of existing particles that adsorb the surfactant), and growth occurs exclusively on the existing seed particles. This gives better batch-to-batch consistency in particle size.
**Step 3  -  Main monomer and initiator feed (semi-batch):** The monomer emulsion is fed at the design rate (typically over 3–5 hours). The APS initiator is fed simultaneously. The reactor temperature is maintained at the design reaction temperature (80–85°C) by the cooling system. The feed is monitored by: temperature (a sharp drop in reactor temperature during the feed indicates that the polymerisation rate has fallen, possibly because the initiator concentration is depleted or the temperature has fallen); conversion (on-line monitoring of residual monomer is possible with near-infrared spectroscopy; alternatively, samples are taken for off-line GC analysis of residual monomer).
**Step 4  -  Hold / cook period:** After the main feed is complete, the reactor is held at reaction temperature for 30–60 minutes to consume residual monomer. An additional initiator dose (chaser initiator) may be added to drive the conversion above 99%.
**Step 5  -  Cooling and pH adjustment:** The reactor contents are cooled to 40–50°C. Ammonia solution (or NaOH) is added to raise the pH to 7.5–9.0  -  the carboxylate groups from acrylic acid monomer are ionised at alkaline pH, increasing the electrostatic stability of the latex. **Why ammonia rather than NaOH?** Ammonia is a volatile base  -  it evaporates from the dried film, leaving no alkali residue. NaOH is non-volatile; the sodium cations left in the dried film are hygroscopic, and the alkali residue increases the sensitivity of the film to water (blushing  -  white haze appearing in wet conditions).
**Step 6  -  Additive addition:** Biocide, defoamer, and any additional preservatives are added under gentle agitation.
**Step 7  -  Transfer to let-down tank:** The latex is pumped to the paint-making let-down tank, where it is combined with pigment dispersion, extender, rheology modifier, and other additives.
## 8.7 Paint Formulation  -  Water-Based Interior Emulsion (Worked Example)

The following is a representative formulation for a standard interior white emulsion paint, as might be produced at Rishra:.

### 8.7.1 Formulation Table

| Phase | Ingredient | % w/w | Function |
|---|---|---|---|
| **A  -  Grind** | Deionised water | 12.0 | Dispersion medium |
| | Sodium hexametaphosphate | 0.3 | Dispersant (inorganic) |
| | Sodium polyacrylate (DISPERBYK-190) | 0.5 | Polymeric dispersant |
| | Defoamer (silicone-based) | 0.2 | Controls foam during HSD dispersion |
| | TiO₂ (Kronos 2310) | 18.0 | Hiding power, whiteness |
| | Calcium carbonate (Omyacarb 5) | 10.0 | Extender, bulk, opacity contribution |
| | Kaolin (Polwhite E) | 5.0 | Opacity, anti-sag |
| | Talc | 3.0 | Scrub resistance, anti-settling |
| **B  -  Let-down** | Latex (VAc/BA 60/40, Tg –10°C) | 38.0 | Binder |
| | HASE rheology modifier | 1.5 | Viscosity, thixotropy |
| | Propylene glycol | 2.5 | Open time, freeze-thaw stability |
| | Coalescing agent (TEXANOL) | 2.0 | Film formation aid (MFFT reduction) |
| | Ammonia (25%) | 0.5 | pH adjustment |
| | Biocide (IPBC + BIT blend) | 0.1 | In-can preservation |
| | Defoamer (mineral oil type) | 0.15 | Let-down foam control |
| | Deionised water | 6.25 | Viscosity adjustment |
| **Total** | | **100.0** | |
**Target properties:**
- Non-Volatile Content (NVC): 52 ± 2%
- KU viscosity: 100–110 Krebs Units
- pH: 8.0–9.0
- MFFT: ≤ 5°C
- Gloss (60°): 5–10 GU (flat finish)
- Scrub resistance: ≥ 500 cycles (ASTM D2486)
- Hiding power: ≥ 98% contrast ratio at 0.1 mm WFT
**PVC Calculation:**
$$PVC = \frac{V_{pigment} + V_{extender}}{V_{pigment} + V_{extender} + V_{binder}} \times 100\%$$.
For the above formulation:.

- TiO₂ density: 4.1 g/cm³; 18 g / 4.1 = 4.39 cm³
- CaCO₃ density: 2.7 g/cm³; 10 g / 2.7 = 3.70 cm³
- Kaolin density: 2.6 g/cm³; 5 g / 2.6 = 1.92 cm³
- Talc density: 2.8 g/cm³; 3 g / 2.8 = 1.07 cm³
- Latex solids density: 1.25 g/cm³; 38 g × 0.50 (solids fraction) = 19 g / 1.25 = 15.2 cm³
$$PVC = \frac{4.39 + 3.70 + 1.92 + 1.07}{4.39 + 3.70 + 1.92 + 1.07 + 15.2} \times 100 = \frac{11.08}{26.28} \times 100 \approx 42\%$$.
## 8.8 Rheology Control  -  Why HASE and Not HEC

Both Hydroxyethyl Cellulose (HEC) and Hydrophobically-modified Alkali-Swellable Emulsion (HASE) are used as thickeners in water-based paints.

**HEC (non-ionic, cellulose derivative):**
- Mechanism: Physical entanglement of polymer chains in the aqueous phase
- Rheological profile: Pseudo-plastic (shear-thinning) but relatively Newtonian at low shear rates
- pH independence: Functions across a broad pH range (4–12)
- Electrolyte sensitivity: Moderate  -  high salt concentrations reduce thickening efficiency
- Effect on open time: HEC extends open time (brush mark healing) because it slows water evaporation from the film surface
- Drawback: Susceptible to microbial degradation if biocide protection is inadequate
**HASE (anionic, acrylic-based, pH-activated):**
- Mechanism: Alkali-swelling of the carboxylic acid groups ionises them (-COOH → -COO⁻ at pH > 7), creating charged, expanded polymer chains. Additionally, the hydrophobic segments associate with latex particle surfaces and other hydrophobic surfaces, creating a transient network.
- Rheological profile: Strong pseudo-plasticity at low shear rates combined with a pronounced thixotropic yield value  -  the paint resists flow under gravity (sag resistance on vertical surfaces) but flows easily under the brush or roller
- pH dependence: Only effective above pH 7.5  -  below this, the carboxylate groups are protonated and the polymer collapses, losing thickening efficiency
- Compatibility with latex: The hydrophobic associative mechanism integrates the thickener network with the latex particle network, which provides better application properties (less roller spatter) than HEC-thickened systems
**Why HASE for premium emulsion paints?** The transient network formed by HASE creates a rheological profile with a high viscosity at low shear rates (excellent sag resistance on walls) combined with a rapid viscosity recovery after application (the paint "sets" quickly after the roller is removed, maintaining the applied texture). HEC-thickened paints have better flow and levelling but poorer sag resistance at equivalent KU viscosity, because HEC does not create the same yield-stress characteristics as HASE.
**Why HEC is still used:** HEC is pH-independent  -  it can be used in formulations where the pH cannot be maintained above 7.5 (e.g., certain industrial latex systems, or formulations with acidic components). HEC is also less sensitive to the ionic environment created by some inorganic pigments and extenders.
## 8.9 QC Test Protocol for Emulsion Paints

### 8.9.1 In-Process Tests

| Test | Stage | Method | Acceptance Criterion | Action on Fail |
|---|---|---|---|---|
| pH | After pH adjustment | Calibrated pH meter | 8.0–9.0 | Add ammonia (if low) or citric acid (if high, rare) |
| Non-Volatile Content (NVC) | After polymerisation | Oven gravimetric (1g, 110°C, 3h) | 48–52% | Adjust with water if too high; cannot add solids at this stage |
| Particle size / Grind | After pigment dispersion | Hegman gauge or laser diffraction | ≥ 5 (< 40 µm) | Recirculate through HSD |
| Viscosity (KU) | After let-down | Stormer viscometer | 100–115 KU | Add water (too high) or thickener solution (too low) |
| Residual monomer (styrene if applicable) | After cook period | GC headspace analysis | < 500 ppm | Extend cook time or vacuum strip |
### 8.9.2 Final Release Tests

| Test | Method | Specification | What Fail Means |
|---|---|---|---|
| Contrast ratio | Draw-down at 0.10 mm WFT; spectrophotometer Y-values over black and white | ≥ 98% for premium flat; ≥ 95% for standard | TiO₂ loading too low or dispersed particle size too large |
| Scrub resistance | ASTM D2486; 500 g sponge on film | ≥ 500 cycles without failure | Binder Tg too low; PVC above CPVC; insufficient binder |
| Washability | ISO 11998; wet abrasion with defined rubbing medium | Defined by product class | As scrub resistance |
| Dry time: hard dry | ASTM D1640; physical touch test | 1 hour maximum (interior flat) | Temperature too low; MFFT issue; film too thick |
| Accelerated storage (55°C, 2 weeks) | Check for gelling, phase separation, pH drop, viscosity change | Pass all | Stability issue; biocide failure; surfactant incompatibility |
### 8.9.3 What Happens When the Scrub Resistance Test Fails

The scrub resistance test is destructive  -  it abrades the painted film with a weighted sponge until the film fails.

1. **Identify which stage failed:** If the failure count is very low (< 100 cycles), the failure is catastrophic  -  suspect a wrong binder (wrong latex type charged), gross PVC error, or incorrect NVC (film too thin).
2. **Check PVC calculation against the batch weigh records.** If pigment or extender were over-charged, the PVC may be above CPVC  -  in this state, the film has insufficient binder to fill all inter-particle voids and forms a porous, weak film.
3. **If PVC is correct but scrub resistance is marginal (350–480 cycles against specification of ≥ 500):** Review the latex type and check if the correct lot was charged. If the latex is correct, evaluate whether a binder-enriching batch (high-latex, low-pigment formulation) can be blended with the failed batch to increase the effective binder content.
4. **If PVC is above CPVC:** The batch is unsalvageable for the current product specification. It may be redirected (if specification is above the actual scrub resistance of the failed batch) to a lower-scrub-resistance product  -  or scrapped.
5. **Formal NCR:** In either case, a Non-Conformance Report is raised documenting the failure cause. The weigh records are reviewed for the specific mistake. The corrective action is specific to the root cause: if a metering pump calibration drift caused over-addition of CaCO₃, recalibration is the action; if an operator charged the wrong latex lot, the lot identification and checking procedure is reviewed.
## 8.10 Putty Manufacturing  -  Detailed Description (continued from Chapter 7)

### 8.10.1 Berger Exterior Putty  -  Formulation and Process

Unlike cement-based putty (covered in Chapter 7, Section 7.5 in the context of the TSD), Berger's polymer-based exterior wall putty is a different product:.

**Composition:**
- Acrylic latex (same type as exterior emulsion binder): 25–35%  -  provides weather resistance and flexibility
- TiO₂: 8–12%  -  whiteness and UV blocking
- CaCO₃ (fine grade, d50 < 5 µm): 35–45%  -  bulk, smoothness
- Silica (fine crystalline): 5–8%  -  hardness, scrub resistance
- HPMC: 0.3–0.5%  -  thixotropy, sag resistance
- Ammonia / NaOH: as required for pH 9–10
- Water: balance
**Process:** Identical to the water-based paint let-down process  -  the pigment/extender grind is prepared in the HSD (not the TSD, because this formulation is water-based and not as high viscosity as cement putty), then let-down with latex and additives.
### 8.10.2 Application and Curing of Cement-Based Putty vs Polymer Putty

The cement-based putty (Chapter 7) cures by hydration  -  a chemical reaction that is irreversible.

## 8.11 Process Flow Diagram (Python)
