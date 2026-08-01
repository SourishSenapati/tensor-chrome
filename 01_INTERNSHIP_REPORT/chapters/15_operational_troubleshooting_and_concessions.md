# Chapter 15: Operational Troubleshooting, Concessions, and Continuous Improvement

## 15.1 The Engineering of Failure  -  Why Troubleshooting Must Be Systematic

In a paint manufacturing plant producing hundreds of batches per month across dozens of formulations, batch deviations are not anomalies  -  they are inevitable consequences of the variability inherent in raw materials, equipment, and the physical process of chemistry.

![Figure 15.2: Statistical Downgrade Economics](./assets/fig_15_2_economics.png)
## 15.2 The 8D Troubleshooting Framework

The **8D (Eight Disciplines) Problem Solving** methodology, originally developed by Ford Motor Company, is the standard structured problem-solving approach at Rishra for batch deviations:.

| Discipline | Activity | Output |
|---|---|---|
| D1: Form a Team | Assemble people with knowledge and authority | Named team with roles |
| D2: Describe the Problem | What exactly is wrong, when, where, how many | Problem Statement |
| D3: Contain the Problem | Prevent the defect from reaching the customer | Containment action, batch hold |
| D4: Find Root Cause | Identify all potential causes; verify the true root cause | Verified root cause |
| D5: Develop Corrective Actions | Actions that address the root cause, not the symptom | Corrective Action Plan |
| D6: Implement Corrective Actions | Execute and verify effectiveness | Verified implementation |
| D7: Prevent Recurrence | Update procedures, specifications, training | Updated documentation |
| D8: Congratulate the Team | Recognise the effort | Closed 8D report |
**Why 8D and not simply a 5-Why analysis?**
## 15.3 Resin Plant Troubleshooting  -  Common Deviations and Root Causes

### 15.3.1 High Acid Value at End of Reaction

**Observation:** Batch tested at the expected reaction endpoint (typically 6–8 hours after reaching 230°C) shows acid value of 18 mg KOH/g versus specification of < 10 mg KOH/g.
**Possible causes (Ishikawa / Fishbone analysis):**
![Figure 15.1: Cause-and-Effect Defect Resolution Tree](./assets/fig_15_1_ishikawa.png)
*Materials:*
- Drying oil with higher-than-specified free fatty acid content (impure oil → more acid groups to neutralise)
- Phthalic anhydride particle size too large (slow dissolution rate in the melt → incomplete reaction)
- Excess water carried into the reactor in one of the raw materials (hydrolysis of ester linkages → reversal of esterification)
*Method:*
- Temperature did not reach the required 230°C (thermic fluid temperature controller setpoint error, or fouled heat transfer surface reducing jacket effectiveness)
- Xylene azeotrope water removal was insufficient (condenser capacity reduced by fouling, or insufficient xylene reflux ratio)
- Incorrect batch size was charged (more polyol than recipe → excess hydroxyl groups competing for carboxyl groups, but paradoxically leading to slow equilibrium because of changed stoichiometry)
*Machine:*
- Agitator running at reduced speed (mechanical issue in gearbox, or VFD fault) → inadequate mixing → temperature gradient in vessel → local hot spots and cool zones
- Condenser fouled by polymerised resin accumulation → reduced condensing capacity → water not removed efficiently
*Measurement:*
- Sampling error (sample taken from stratified zone near the reactor outlet rather than homogeneous zone)
- Titration error in AV test (incorrect KOH standardisation, expired KOH solution, endpoint judgement error in potentiometric titration)
**Verification and correction:**
Before taking any production action, retake the sample from the correct location (mid-depth, away from baffles and the agitator) and retest by two analysts independently.

**Prevention:**
### 15.3.2 Colour Exceeding Specification (Gardner > 7)

**Observation:** Base resin at the end of synthesis has Gardner colour > 7 (specified ≤ 7 for decorative clear white paints).
**Immediate consequence:** The resin cannot be used in white or light-coloured paints. It can potentially be used in medium or dark-tinted paints where the amber base colour is masked.
**Root cause analysis:**
*Most common cause: Temperature excursion.* The thermic fluid system can occasionally deliver fluid at temperatures higher than the setpoint if the temperature sensor in the reactor is incorrectly positioned (measures a cool zone rather than the bulk temperature), resulting in the actual bulk temperature exceeding 240°C undetected. Above 250°C, caramelisation of glycerol and diethylene glycol produces brown colour bodies.
*Second most common cause: Prolonged batch time.* If the reaction is held at temperature longer than necessary (e.g., because the acid value readings were missed due to instrument malfunction), the resin develops colour from extended thermal exposure.
*Third cause: Iron contamination.* If the reactor's passivation layer has been disrupted by previous acid cleaning, iron ions can catalyse oxidation of double bonds in fatty acid chains, producing coloured products.
**Prevention:**
- Calibrate reactor temperature sensors quarterly against an independent reference thermometer
- Implement a maximum batch time limit: if the reaction has not reached the AV endpoint within 10% of the expected time, escalate to the shift supervisor for investigation
- Perform reactor inner surface inspection (boroscope or entry) after any acid cleaning and before resuming production
## 15.4 Emulsion Plant Troubleshooting

### 15.4.1 Viscosity Build in Reactor  -  Latex Coagulation

**Observation:** During emulsion polymerisation, the agitator power draw increases sharply (visible on the motor current indicator), and the batch develops visible lumps (coagulum) in the reactor.
**What is happening physically:**
Latex coagulation is the collapse of colloidal stability  -  the electrostatic repulsion between particles is overcome, causing them to aggregate into larger clusters and eventually into a continuous polymer mass.

**Root cause analysis:**
*High electrolyte concentration:* If the initiator (ammonium persulphate) concentration is too high, the ionic strength of the aqueous phase screens the electrostatic repulsion between particle surfaces, causing coagulation. Check initiator batch weight and add sequence.
*Temperature excursion beyond design:* Above approximately 90°C, many surfactant systems lose their effectiveness (non-ionic ethoxylates undergo cloud point dehydration). If the cooling system was temporarily inadequate, the temperature may have spiked.
*pH below 6.5:* At low pH, the carboxylate groups on acrylic acid-containing particles become protonated (–COO⁻ + H⁺ → –COOH), losing their charge and thus their electrostatic stabilisation. Check the NH₃ addition controller  -  a clogged NH₃ dosing valve or empty NH₃ tank could cause pH drop.
*Monomer addition rate too high:* If the semi-continuous monomer feed rate was increased manually (or if the FIC feed rate controller failed to its high output), the rate of monomer swelling of the particles can exceed the rate of polymerisation, causing particles to become too large and approach each other more closely (reduced inter-particle distance), increasing the rate of coagulation.
**Immediate action:**
- Stop monomer feed
- Reduce temperature (open cooling water valve)
- Do NOT increase agitation (faster mixing will break the forming coagulum into smaller lumps that are harder to remove but spreads the coagulum throughout the batch)
- Sample and assess coagulum content by filtering the batch through a 75 µm screen and weighing the retained solids
### 15.4.2 Residual Monomer Above Specification

**Observation:** Finished latex tests show residual vinyl acetate content of 1,800 ppm versus specification < 1,000 ppm.
**Health and regulatory significance:** Vinyl acetate is classified as a possible human carcinogen (IARC Group 2B). Residual monomer in a water-based paint will slowly off-gas during and after application, contributing to indoor air quality deterioration. For Green Pro certification and CARB compliance, residual monomer limits are regulatory, not just product quality.
**Root cause:**
*Initiator depleted before completion:* If the reaction temperature was maintained below 65°C for part of the batch time (thermic fluid controller fault), the persulphate initiator may have been consumed too slowly and depleted before all monomer was converted. The solution is a **post-polymerisation "chaser" initiator addition**  -  a small additional dose of APS at the end of the main polymerisation, with continued heating for 30 minutes.
*Oxygen inhibition:* If air entered the reactor (agitator shaft seal failure, inadequate N₂ blanket), oxygen acts as a radical scavenger, inhibiting polymerisation. Residual oxygen consumes radicals that would otherwise initiate monomer chains, leaving unreacted monomer.
*Monomer addition rate too fast:* If the full monomer charge was added before the reactor had adequate radical flux to initiate all of it (e.g., if the initiation stage was incomplete due to below-setpoint temperature), the excess monomer remains as bulk phase and is difficult to convert in the absence of micelles (which are consumed during nucleation).
**Correction for the current batch:**
Add a chaser dose of APS (typically 10–20% of the original initiator amount) dissolved in the minimum amount of warm DM water, and hold at 80°C for 30 minutes.

## 15.5 Solvent-Based Plant Troubleshooting

### 15.5.1 Poor Gloss  -  Causes and Remediation

**Observation:** Finished batch of gloss alkyd enamel achieves 58 GU at 60° versus specification ≥ 75 GU.
**Possible causes:**
*Particle size too coarse (Hegman < 6):* Return to bead mill for additional grinding pass. This is the most common cause of poor gloss and the easiest to correct. Every 1-unit improvement in Hegman from 5 to 7 corresponds approximately to a 5–8 GU improvement in gloss for a typical alkyd system.
*PVC above CPVC (Critical Pigment Volume Concentration):* If the extender or pigment concentration exceeds the CPVC, binder is insufficient to fill all inter-particle voids. The surface is rough at the microscopic level, causing diffuse light scattering and reduced gloss. Check the batch formulation  -  if the pigment loading is correct, check if the resin NVC was below specification (less binder than intended).
*Flooding or floating of pigment:* During the drying phase, different pigments can separate by density or surface energy, causing one pigment to concentrate at the surface (floating) or the surface to show a mottled colour pattern (flooding). Test by drawing a finger over the wet film  -  if different colours appear, flooding is occurring. Solution: add a compatible anti-flooding additive (e.g., Byk-163) to the formulation.
*Solvent balance incorrect  -  too high evaporation rate at high humidity:* In high-humidity conditions (monsoon season), a fast-evaporating solvent can cause water vapour from the atmosphere to condense on the film surface as the solvent cools the surface through evaporation. This creates surface cloudiness (blushing) and reduces gloss. Solution: replace part of the fast solvent (xylene) with a slower solvent (butyl acetate, which retains surface wettability long enough to prevent water condensation).
### 15.5.2 Sagging on Vertical Surface

**Observation:** The enamel, when applied to a vertical surface, sags (runs) before it has set, leaving irregular streaks.
**Root cause:**
*Viscosity too low:* If the batch was thinned slightly more than specified, the yield stress of the paint at low shear rates is insufficient to support the film weight on a vertical surface. The gravitational force (which is always there) is now stronger than the yield stress of the paint, causing flow.
*Solvents too slow-evaporating:* If the formulation uses predominantly slow-evaporating solvents (butyl alcohol, high-boiling MTO), the film remains fluid for too long, giving more time for sagging to develop before the film sets.
*Drier level incorrect:* If the drier package (cobalt/manganese/zirconium octoate) was below specification (e.g., due to a weighing error), the film takes longer to set to touch, extending the window during which sagging can occur.
**Correction:** For the current batch, add a small amount of anti-sag additive (organoclay or fumed silica) in the let-down stage, or add anti-sag resin (e.g., ricinoleic acid polyester). For prevention, verify the balance calibration on the drier addition station quarterly.
## 15.6 The Concession Process  -  Using Non-Ideal Material

### 15.6.1 Material Review Board (MRB)  -  Decision Framework

When a raw material or in-process intermediate does not fully meet specification but may be usable with modifications, the **Material Review Board (MRB)** process is invoked.

- **QC Manager** (Chairman): Technical authority on specifications and test validity
- **Production Manager:** Operational authority on process feasibility
- **R&D Representative:** Technical authority on formulation implications
- **Supply Chain/Procurement Manager:** Commercial perspective
1. **What exactly is OOS:** The specific parameter, its measured value, and the specification limit
2. **Why it is OOS:** Raw material variability, measurement error, supplier process change
3. **What is the risk of using it:** Will the finished paint meet its specifications if this material is used?
4. **What modifications would make it acceptable:** Changed addition rate, changed processing temperature, changed batch size, restricted to specific products only
5. **Decision:** Use as-is, use with restriction, rework, or reject
**Decision matrix for raw material concessions:**
| Parameter OOS | Severity | Typical Decision |
|---|---|---|
| TiO₂ tinting strength 90% of spec | Minor | Concession  -  increase addition rate by 10% to compensate |
| TiO₂ oil absorption +40% of spec | Major | Reject  -  formulation changes too significant |
| Xylene colour index ASTM 10 vs spec ASTM 5 | Minor | Concession  -  restrict to dark-tinted products |
| Xylene moisture > 0.1% | Major | Reject  -  water contamination will cause resin problems |
| Iron oxide moisture 3% vs spec < 1% | Medium | Conditional  -  can be dried in oven at 105°C/2h, then retest |
| Emulsifier cloud point -5°C vs spec > 0°C | Minor | Concession  -  no winter impact in Kolkata climate; note for cold storage |
| Alkyd resin AV 12 vs spec < 10 | Medium | Concession  -  increase drier level by 15% to compensate slow drying |
### 15.6.2 Rework Calculation  -  Adding Correction Material to a Failing Batch

When a finished batch has a parameter OOS, the rework calculation determines how much correction material to add:.

**Viscosity too low  -  example calculation:**
- Batch volume: 5,000 L
- Current viscosity: 85 KU
- Specification: 95–110 KU
- Target viscosity: 100 KU (centre of spec)
- Thickener solution concentration: 10% HASE in water, at 500 KU equivalent
$$\log KU_{blend} = \frac{V_1 \log KU_1 + V_2 \log KU_2}{V_1 + V_2}$$.
$$\log 100 = \frac{5000 \times \log 85 + V_2 \times \log 500}{5000 + V_2}$$.
$$2.000 = \frac{5000 \times 1.929 + V_2 \times 2.699}{5000 + V_2}$$.
$10000 - 9645 = V_2(2.699 - 2.000) = V_2 \times 0.699$.
$V_2 = 355/0.699 = 508 \text{ L of thickener solution}$.
**Colour correction  -  example:**
- Batch: 5,000 L of Light Blue emulsion
- Current a* = −2.8 (too green), specification: a* = −2.0 ± 0.5 (i.e., −2.5 to −1.5)
- Need to increase a* (shift toward red) by +0.8 units
- Quinacridone Red colorant: 1 mL/L shifts a* by approximately +0.15 units in this base
## 15.7 Continuous Improvement  -  From Individual Batches to System Change

### 15.7.1 Statistical Trend Analysis  -  Seeing the System

Individual batch deviations are events; systematic trends are system problems.

**Process Capability (Cpk) tracking:**
**Pareto Analysis of Rework and Rejection:**
### 15.7.2 Kaizen Events  -  Rapid Process Improvement

Berger Rishra conducts periodic **Kaizen events** (from the Japanese: "change for the better")  -  focused, time-bounded improvement workshops lasting 3–5 days, where a cross-functional team addresses a specific, scoped problem.

**Example Kaizen scope:** "Reduce the standard deviation of Hegman fineness values in the decorative enamel production by 30% within 60 days"
**Kaizen process:**
1. Day 1: Problem scoping, data gathering, current state mapping
2. Day 2: Root cause analysis, solution brainstorming
3. Day 3: Solution selection and implementation (rapid changes to procedure, equipment setup)
4. Day 4: Validation  -  does the change produce the expected improvement?
5. Day 5: Standardisation  -  update SOPs, train operators, hand over to production
*01 Yield Stress*
*02 Hec Hydration*
*03 Color Correction*
*04 Tsd Current*