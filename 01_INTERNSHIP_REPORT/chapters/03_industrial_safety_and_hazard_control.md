# Chapter 3: Industrial Safety, Hazard Control, and Process Hazard Analysis

## 3.1 Why Safety is an Engineering Problem, Not an Administrative One

safety here isn't just about wearing PPE; it is a hardcore, quantified engineering discipline designed to prevent catastrophic failure.

1. What can go wrong in this process?
2. How often can it go wrong, and how bad will it be when it does?
3. What controls are in place, and are they adequate?
## 3.2 Definitions: Building a Shared Language

if the engineers, operators, and contractors aren't using the exact same vocabulary, people could literally die.

### 3.2.1 Hazard

**Definition:** A characteristic of a system, plant, or process that represents a potential for an accident causing damage to people, property, and/or the environment.
The critical word here, as my supervisor hammered into me, is *potential*.

### 3.2.2 Risk

**Definition:** A measure of potential economic loss or human injury in terms of both the probability of the loss or injury occurring and the magnitude of that loss or injury if it does occur.
$$\text{Risk} = \text{Frequency} \times \text{Consequence}$$
Where frequency is expressed as events per year (or probability of occurrence in a given period), and consequence is expressed in terms of fatalities, injuries, or financial loss.

### 3.2.3 Hazardous Chemical

**Definition (per MSIHC Rules, 2000):** A chemical which is explosive, flammable, poisonous, corrosive, reactive, or radioactive and requires special care in handling because of the hazards it poses to public health and the environment.
At Rishra, hazardous chemicals include: xylene (flammable, toxic), styrene monomer (flammable, polymerisation hazard, toxic), butanol (flammable, corrosive), phthalic anhydride (irritant, environmental hazard), cobalt octoate (environmentally persistent), ammonium persulphate (oxidiser, skin sensitiser), and the thermic oil synthetic heat transfer fluid (combustible at operating temperatures).

### 3.2.4 Key Toxicological Terms

I spent an entire afternoon memorizing these acronyms just so I could properly read the Safety Data Sheets (SDS) pinned across the warehouse.

| Term | Definition | Practical Significance at Rishra |
|---|---|---|
| **TLV-TWA** | Maximum concentration for 8-hour/day, 40-hour/week lifetime exposure (ppm) | Xylene TLV-TWA = 100 ppm; used for setting ventilation requirements |
| **STEL** | Maximum concentration for 15-minute short-term exposure | Styrene STEL = 40 ppm; governs alarm setpoints in bead mill area |
| **IDLH** | Maximum concentration allowing 30-minute escape without irreversible harm | Xylene IDLH = 900 ppm; governs SCBA requirement for entry |
| **LC50** | Concentration killing 50% of a test population by inhalation | Used in QRA consequence calculations |
| **LD50** | Dose killing 50% of a test population orally or dermally | Used to classify toxicity category per MSIHC Rules |
| **LCLO** | Lowest concentration causing death in any species | Used when full LC50 data unavailable |
| **Toxic Endpoint** | Threshold for serious injury from toxic vapour in air | The boundary of the vulnerability zone in consequence modelling |
### 3.2.5 Flammability Terms

**Volatility:** The rate at which a liquid evaporates to form vapour. A highly volatile solvent reaches a flammable vapour concentration in air faster than a low-volatility one, even at low temperatures. Xylene is moderately volatile; styrene monomer is moderately volatile with the additional hazard of uninhibited thermal polymerisation.
**Flash Point:** The lowest temperature at which a flammable liquid generates sufficient vapour to ignite momentarily when an ignition source is applied, but does not sustain combustion. At temperatures below the flash point, the liquid is still a hazard (spilled liquid on a hot surface near its flash point will ignite) but the risk of vapour cloud formation is lower.
**Lower Explosive Limit (LEL) and Upper Explosive Limit (UEL):** The concentration boundaries of the flammable range of a vapour in air. Below LEL, the mixture is too lean to ignite. Above UEL, it is too rich. Between LEL and UEL, any ignition source can initiate combustion or explosion.
$$\text{Flammable range} = [\text{LEL}, \text{UEL}]$$
For fixed gas detectors, alarm setpoints are configured at 10% of LEL (early warning) and 25% of LEL (evacuation threshold), providing safety margins well before the explosive range is reached.

**Threshold Planning Quantity (TPQ):** The quantity of a hazardous chemical above which the MSIHC Rules, 2000 require the occupier to prepare on-site emergency plans, submit information for off-site plans, and file a safety report with the competent authority. At Rishra, the xylene and styrene inventories may exceed their respective TPQs, triggering formal ERDMP requirements.
## 3.3 Categorisation of Flammable Chemicals (MSIHC Amendment Rules, 2000)

The rulebook that truly dictates life here is the Manufacture, Storage and Import of Hazardous Chemicals (Amendment) Rules, 2000, which bins everything we touch into four strict brackets:

| Category | Criterion | Examples at Rishra |
|---|---|---|
| **Flammable Gas** | At 20°C, 101.3 kPa: ignitable at ≤13% in air, or flammable range ≥12 percentage points | Liquefied petroleum gas (in welding operations) |
| **Extremely Flammable Liquid** | Flash point ≤23°C AND boiling point ≤35°C | Toluene (flash point 4°C) |
| **Highly Flammable Liquid** | Flash point >23°C but ≤60°C | Xylene (flash point 27–32°C), Butanol (flash point 35°C), Styrene (flash point 34°C) |
| **Flammable Liquid** | Flash point >60°C but ≤90°C | Mineral Turpentine Oil (flash point 35–65°C, depending on grade) |
## 3.4 Categorisation of Toxic Chemicals

Following those same MSIHC rules, we map all our toxic materials based on brutal lethality statistics:

| Category | Oral LD50 (mg/kg) | Dermal LD50 (mg/kg) | Inhalation LC50 (mg/l) |
|---|---|---|---|
| **Extremely Toxic** | ≤5 | ≤40 | ≤0.5 |
| **Highly Toxic** | 5–50 | 40–200 | 0.5–2.0 |
| **Toxic** | 50–200 | 200–1000 | 2–10 |
## 3.5 Hazard Categories for Chemical Process Plants

Following OSHA Guidance for Hazard Determination, hazards at chemical process plants are organised into two primary branches:

## 3.6 Process Hazard Analysis (PHA)

### 3.6.1 What is PHA?

Process Hazard Analysis is the absolute core of the safety department's daily grind, systematically tearing apart process designs to find weak points.

- **New process design:** Before a new product or process is introduced at Rishra, PHA determines whether the proposed design is inherently safe or requires additional safeguards before it can be commissioned.
- **Existing operations:** Periodic PHA revalidation  -  recommended every five years per statutory guidance, and after any significant process change  -  ensures that the accumulated understanding of hazards is current and complete.
- **Incident investigation:** PHA techniques can be used retrospectively to reconstruct how a near-miss or incident event sequence developed.
### 3.6.2 Purpose of PHA

they use PHA for far more than just dodging regulatory fines:

- **Identify very low probability scenarios that could cause fatalities.** A single uncontrolled vapour cloud ignition in the thinning section could injure multiple workers. PHA maps the event sequence and identifies where it can be broken.
- **Understand the possibility of unlikely events to occur.** A fractionating column packing failure that causes complete glycol loss is not a daily occurrence. PHA establishes that it is possible, characterises its frequency, and documents the controls that should prevent it.
- **Find consequences across all LOC scenarios.** Loss of Containment (LOC)  -  any release of hazardous material from its containment  -  is the initiating event for most major incidents. PHA enumerates the LOC scenarios.
- **Create a benchmark for risk analysis.** The results of PHA feed directly into the QRA process, where frequency and consequence are quantified.
- **Provide mitigation measures.** PHA recommendations become engineering actions: install a nitrogen blanket interlock, replace a manual valve with an automated valve, increase inspection frequency on the column packing.
- **Drive ERDMP formulation.** The ERDMP at Rishra is built from the PHA findings  -  the worst-case scenarios identified by PHA define what the emergency response must be capable of managing.
### 3.6.3 PHA Outcome

A properly conducted PHA produces:

1. A documented list of hazard scenarios  -  each with a cause, a consequence, a set of existing safeguards, and a recommendation for any additional safeguard required.
2. A risk ranking of each scenario, enabling prioritisation of corrective actions.
3. A record that demonstrates due diligence  -  that a competent team reviewed the process systematically before an accident occurred.
### 3.6.4 Three Elements of PHA

Every PHA, regardless of technique, contains three fundamental analytical steps:

**Identification:** What failure scenarios could result in a hazardous release or other catastrophic event? This step generates the full list of scenarios from process and equipment analysis.
**Assessment:** What is the likelihood that each scenario will occur, and what is the consequence if it does? This may be qualitative (high/medium/low) or quantitative (frequency per year, fatality probability at distance X).
**Alternatives:** For each scenario where the existing controls are found inadequate, what feasible changes would reduce either the likelihood or the consequence of the scenario?
## 3.7 PHA Techniques

OSHA's Process Safety Management standard identifies six acceptable PHA techniques:

### 3.7.1 What-If Analysis

I saw this used constantly because it's so incredibly versatile during rapid brainstorming sessions.

- *What if the cooling water supply to the bead mill jacket fails?*
- *What if the nitrogen blanket on the thinning blender is not established before solvent charging?*
- *What if the pump transferring hot resin from reactor to thinning blender runs dry?*
**Example application at Rishra:**
| What If | Consequence | Existing Safeguards | Action Required |
|---|---|---|---|
| Cooling water to bead mill fails | Paint overheats; solvent boils; pressure build-up; seal failure; fire risk | High-temperature alarm; pump thermistor | Install automatic bead mill shutdown on cooling water loss |
| Nitrogen blanket not established before resin drop | Air in thinning blender headspace; resin flash + air = explosive atmosphere | Operator checklist; O₂ analyser on vent | Add O₂ high alarm interlock on resin transfer pump start |
| Fractionating column packing collapses | Glycol loss to condensate; batch AV fails; potential stoichiometric failure | Monthly inspection programme | Increase inspection to weekly with written record |
### 3.7.2 Checklist Method

A structured list of questions derived from codes, standards, and accumulated experience.

### 3.7.3 What-If/Checklist (Combined)

The structured brainstorming of What-If combined with the completeness assurance of a Checklist.

### 3.7.4 Hazard and Operability Study (HAZOP)

HAZOP is the absolute gold standard here, and I spent hours reading through old HAZOP sheets for the resin reactors.

**How HAZOP works:**
| Guide Word | Meaning | Example (applied to flow in xylene feed line) |
|---|---|---|
| NO | Negation of intent | No flow  -  xylene pump fails, azeotrope cannot form |
| LESS | Quantitative decrease | Less flow  -  insufficient xylene, partial azeotrope formation |
| MORE | Quantitative increase | More flow  -  excessive xylene, column flooding, glycol loss |
| PART OF | Qualitative decrease | Part of  -  only one xylene isomer present, reduced solvency |
| AS WELL AS | Qualitative increase | As well as  -  water contamination in xylene supply |
| REVERSE | Logical opposite | Reverse flow  -  backflow from reactor if pump fails |
| OTHER THAN | Substitution | Other than  -  wrong solvent (MTO instead of xylene) charged |
- **Cause:** What could cause this deviation? (Equipment failure, instrument error, human error, utility failure)
- **Consequence:** What happens if this deviation occurs?
- **Safeguards:** What existing controls mitigate the frequency or consequence?
- **Recommendation:** What additional controls are needed?
**HAZOP Example  -  Node: Xylene Feed to Resin Reactor:**
| Deviation | Possible Cause | Consequence | Existing Safeguards | Recommendations |
|---|---|---|---|---|
| NO flow (no xylene) | Pump failure; manual valve closed inadvertently | Water accumulates in reactor; esterification equilibrium reverses; AV rises; batch fails | Low-flow alarm on feed meter | Install pump run indicator with alarm on loss of flow |
| MORE flow (excess xylene) | Control valve stuck open; pump overspeeds | Column flooding; glycol carried over with xylene; stoichiometric imbalance | Operator monitoring | Add high-flow alarm and limit switch on feed valve |
| REVERSE flow | Pump check valve fails; reactor pressure > feed line pressure | Reactor contents (hot resin, xylene) back-flow into day tank | None identified | Install non-return valve on feed line upstream of reactor |
| AS WELL AS water | Xylene supply contaminated with water | Water enters reactor headspace; disrupts azeotrope composition; may cause batch quality issues | Incoming QC moisture test on xylene | Require moisture certificate from supplier with each delivery |
### 3.7.5 Failure Mode and Effects Analysis (FMEA)

The maintenance guys lean heavily on FMEA because it zooms in on specific pieces of equipment rather than whole processes.

**Steps in FMEA:**
1. Determine the level of resolution (component, subsystem, or system level)
2. Develop a consistent format (table with equipment, failure mode, effect, safeguards, recommendations)
3. Define boundaries of the study
4. List all failure modes for each equipment item
5. Trace the effect of each failure
6. Complete the FMEA table
**Example FMEA  -  Resin Reactor Agitator:**
| Failure Mode | Effect on Process | Safeguard | Action |
|---|---|---|---|
| Loss of agitation (motor trip) | Hot spots on reactor wall; viscous resin not mixed; local overheating above 280°C; colour development | Agitator run signal to PLC; thermic oil interlock | Install automatic thermic oil shutoff on agitator fail |
| Agitator runs slow (<50% speed) | Poor heat transfer; inadequate mixing; viscosity non-uniform | None (no speed monitoring) | Install agitator tachometer with low-speed alarm |
| Seal failure (agitator shaft) | Hot resin leaks from reactor; personnel burn hazard; fire if near ignition | Drip tray; periodic inspection | Add inert gas purge on agitator seal housing |
### 3.7.6 Fault Tree Analysis (FTA)

FTA is a top-down deductive technique.

**Example FTA  -  Top Event: Fire in Thinning Blender**
- Nitrogen blanket not established (human error OR nitrogen supply failure)
- Vapour generation rate exceeds extraction capacity (excessive solvent charge OR high resin temperature)
- Nitrogen system failure (compressor failure OR supply valve closed)
- Vessel opened to atmosphere during transfer
**Boolean representation:**
$$T = (A_1 \cup A_2) \cap (B_1 \cup B_2) \cap (C_1 \cup C_2 \cup C_3)$$
### 3.7.7 Event Tree Analysis (ETA)

ETA is a forward-inductive technique.

**Example ETA  -  Initiating Event: Loss of Containment from Xylene Transfer Pump Seal**
$$P(\text{VCE}) = f_{\text{LOC}} \times P(\text{pump continues}) \times P(\text{no detection}) \times P(\text{ignition})$$
## 3.8 Layers of Protection Analysis (LOPA)

LOPA is a semi-quantitative risk assessment method that evaluates the adequacy of protective layers by comparing the residual risk after protection against a risk acceptance criterion.

$$f_{\text{mitigated}} = f_{\text{initiating event}} \times \prod_{i} \text{PFD}_i$$
- $f_{\text{mitigated}}$ is the frequency of the consequence event after all protection layers are credited
- $f_{\text{initiating event}}$ is the frequency of the cause
- $\text{PFD}_i$ is the Probability of Failure on Demand of protection layer $i$ (= 1 - reliability of the layer)
### 3.8.1 The Nine Layers of Protection in the Emulsion Plant at Rishra

Studying the styrene polymerization reactor, I was amazed at how deeply redundant the safety nets are to prevent a thermal runaway.

| Layer | Description | PFD | Why This Layer, Not Just the Next |
|---|---|---|---|
| 1 | **Inherently safer design**  -  monomer feed rate limited by semi-batch protocol | 0.01–0.05 | Prevents runaway by controlling monomer inventory in reactor at any given moment; no instrument required |
| 2 | **BPCS (Basic Process Control System)  -  temperature controller** | 0.1 | Continuous cooling water modulation maintains reactor at setpoint; the first automatic response to temperature deviation |
| 3 | **High-temperature alarm to operator** | 0.1 | If BPCS fails, operator receives notification and can intervene manually |
| 4 | **Operator response (manual action)** | 0.1 | Independent of BPCS; operator stops monomer feed and increases cooling |
| 5 | **High-high temperature Safety Instrumented System (SIS) trip** | 0.01–0.001 | Dedicated safety PLC, independent of BPCS; automatically stops feed, opens cooling fully |
| 6 | **Emergency cooling water system** | 0.1 | A dedicated cooling circuit, independent of normal cooling tower, with separate pump |
| 7 | **Rupture disc / pressure relief valve** | 0.01 | If temperature and pressure rise despite all above, relieves vessel pressure before mechanical failure |
| 8 | **Reactor dump system** | 0.1 | Dumps reactor contents to a quench tank containing inhibitor solution |
| 9 | **Fire and explosion mitigation** (nitrogen inert atmosphere, foam suppression, bunded containment) |  -  | Limits consequence if containment is lost |
**Why not simply rely on layer 5 (the SIS) and omit layers 1–4?** Because the SIS has a PFD of 0.01  -  one in a hundred chance of failing to act when demanded. Over a plant life of 40 years, with initiating events occurring potentially several times per year, the probability of a SIS failure coinciding with an initiating event is non-negligible. Layers 1–4 reduce the demand rate on the SIS by reducing both the frequency and severity of the initiating conditions. This is the central principle of defence-in-depth: never rely on a single layer, however reliable, when the consequence is catastrophic.
## 3.9 Flammable Solvent and VOC Hazards at Rishra  -  In Detail

### 3.9.1 Solvent Flash Point and Flammability Data

| Solvent | Flash Point (°C) | LEL (%) | UEL (%) | Autoignition Temp (°C) | Vapour Density (air = 1) | TLV-TWA (ppm) |
|---|---|---|---|---|---|---|
| Xylene (mixed isomers) | 27–32 | 0.9 | 7.0 | 464 | 3.66 | 100 |
| Toluene | 4 | 1.1 | 7.1 | 480 | 3.14 | 20 |
| n-Butanol | 35 | 1.4 | 11.2 | 343 | 2.55 | 20 (ceiling) |
| Styrene | 34 | 1.1 | 6.1 | 490 | 3.60 | 20 |
| Mineral Turpentine Oil | 35–65 | 0.8 | 6.0 | ~250 | ~5.0 | 100 |
| Solvent Naphtha (light) | 21–30 | 1.0 | 6.0 | ~250 | ~4.5 | 100 |
The vapour density column is operationally significant: every solvent listed is heavier than air (vapour density >> 1).

### 3.9.2 Static Electricity: The Physics of the Hazard

I never truly respected static electricity until I learned that a single ungrounded hose transferring xylene could blow up a tank farm.

![Figure 3.1: Static Charge Dissipation Physics](./assets/fig_14_1_static.png)
$$E = \frac{1}{2} C V^2$$
**Why earthing and bonding is the correct control  -  not just earthing alone:**
**Fill velocity control:**
$$\text{Charge generation rate} \propto v^{n} \cdot \frac{1}{d^m}$$
## 3.10 Thermic Fluid System Safety

### 3.10.1 The Nature of the Thermic Fluid Hazard

The thermic fluid at Rishra is a synthetic polydimethylsiloxane or polyphenyl-based organic heat transfer fluid, operated continuously at 270–280°C in the reactor circuits.

### 3.10.2 Why the Thermic Fluid System Uses Indirect Heating Rather Than Direct Firing

A direct-fired reactor  -  one where the combustion gases from the burner directly contact the outside of the reactor shell  -  is simpler in concept but generates very steep temperature gradients across the reactor wall.

**Why not steam heating?** Steam at 220°C operating temperature would be at approximately 23 bar gauge pressure (saturation pressure at 220°C is approximately 24.5 bar absolute). Managing a steam distribution system at 24 bar in a plant also handling flammable solvents introduces a significant pressure hazard  -  steam line failures at this pressure can propel fragments long distances. Thermic fluid systems operate typically at 1–3 bar, which is a substantially more manageable pressure hazard.
### 3.10.3 Thermic Fluid Monitoring and Maintenance Protocol

The thermic fluid circuit at Rishra is maintained under a formal preventive maintenance programme:

- **Annual analysis:** Flash point (minimum acceptance criterion: original flash point minus 20°C); viscosity (within ±20% of fresh value); total acid number (indication of oxidative degradation); carbon residue (indication of thermal decomposition products); water content (from potential moisture ingress through expansion tank).
- **Six-monthly visual inspection:** All accessible piping for discolouration (indicates surface overheating), flange joint tightness, pump seal condition, expansion tank level.
- **On demand (if abnormal smell or smoke noted):** Immediate sampling and flash point measurement. If flash point has fallen below 170°C (a typical emergency criterion), the system must be taken out of service for fluid replacement.
## 3.11 Confined Space Entry at Rishra

### 3.11.1 What Constitutes a Confined Space

At Rishra, the following equipment is classified as confined space:

- All resin reactors (typically 3–5 metre diameter, 2–4 metre deep, with a 600 mm manhole)
- All blending and thinning tanks
- The decanter vessels
- Large intermediate storage tanks
- The ETP clarifier and equalisation basins
### 3.11.2 The Permit-to-Enter Protocol

I observed a vessel entry operation firsthand, and the amount of paperwork and atmospheric testing required before a human can step inside is staggering.

**Pre-entry isolation (LOTO):**
1. Thermal energy: Close and lock the thermic oil supply and return valves at the vessel connection points
2. Mechanical energy: De-energise and lock the agitator motor starter (LOTO tag applied)
3. Process isolation: Blank flange all connected process lines  -  not just valve closure (a leaking valve is not a closed line)
4. Electrical: Isolate instrument loops connected to the vessel
**Atmospheric testing sequence:**
1. **Oxygen content:** 19.5–23.5% by volume. Below 19.5%  -  oxygen deficiency, entry not permitted. Above 23.5%  -  oxygen enrichment (possible oxidiser leak), entry not permitted.
2. **Flammable gas/vapour:** Below 10% LEL for xylene and other hydrocarbon solvents.
3. **Toxic gas:** Below 50% of TLV-TWA for any toxic substance identified in that vessel's service history.
**Standby attendant:**
- Maintain continuous visual or verbal contact with the entrant
- Monitor the entrant's time inside against the atmospheric test validity period (typically 4 hours, after which re-testing is required)
- Be equipped with the rescue line and the emergency communication device
- Know the emergency rescue procedure and the plant emergency number
- **Never enter the vessel under any circumstances**  -  even if the entrant becomes unconscious. The standby attendant's function is to alert the emergency response team, not to effect a solo rescue. More confined space fatalities are caused by a second person entering to rescue the first than by any other mechanism.
## 3.12 Fire Protection System

### 3.12.1 System Architecture

The fire protection system at Rishra is built on three concentric rings of protection:

**Ring 1  -  Detection:** Multi-technology detection chosen to eliminate false alarm deadlocks (a single detector type failing safe by not alarming) and to provide confirmation before suppression activates. Technologies deployed:
- **UV/IR flame detectors:** Detect the UV/infrared signature of a hydrocarbon flame within the field of view. Response time < 5 seconds. Located at high points overlooking process areas.
- **Heat detectors (rate-of-rise type):** Alarm if temperature rises faster than 5°C per minute, or if absolute temperature exceeds 60°C in normally ambient areas.
- **Ionisation smoke detectors:** For early warning in enclosed plant rooms and the electrical substation.
- **Fixed LEL monitors:** As described in Section 3.9.1  -  provide pre-fire warning of flammable vapour accumulation.
**Ring 2  -  Suppression:**
- **Foam deluge (automatic):** Solvent storage area and thinning section. Foam is essential for flammable liquid fires  -  water alone spreads the burning liquid. The foam blankets the surface, excludes oxygen, and cools the fuel surface. At Rishra, AFFF (Aqueous Film Forming Foam) at 3% concentration in water is used.
- **CO₂ fixed systems:** Electrical rooms and the control room false floor. CO₂ inerts the atmosphere without causing water damage to electrical equipment.
- **Hydrant and hose reel network:** Provides manual fire-fighting capability. Hydrant spacing is designed so that any point in the process area is within 45 metres of a hydrant point  -  the effective throw distance of a 45-mm fire hose.
- **Portable extinguishers:** Categorised by class: CO₂ extinguishers at electrical panels; DCP (Dry Chemical Powder) at process areas for initial attack on class B (flammable liquid) fires; water mist extinguishers in office areas.
**Ring 3  -  Emergency Response:**
- Trained Emergency Response Team (ERT) on shift at all times. At Rishra, the ERT comprises minimum four persons per shift, trained in fire-fighting (BA set use, nozzle handling, foam application), first aid (defibrillator trained), chemical spill response, and evacuation coordination.
- Response time to any point in the plant: target < 3 minutes.
- Fire pump: dual supply  -  electric fire pump (primary) and diesel fire pump (emergency backup that starts automatically on mains power failure). The diesel pump is tested monthly under load conditions.
### 3.12.2 Why Foam and Not Water for Flammable Liquid Fires

Water applied to a burning pool of xylene or solvent naphtha does not extinguish the fire  -  it spreads it.

**Why not Dry Chemical Powder for large-scale fires?** DCP (monoammonium phosphate or sodium bicarbonate) is effective for rapid knockdown of small fires and for extinguishing fires at the seat of ignition. It leaves a residue that is corrosive to electrical equipment and creates a cleanup problem in process areas. For large-scale pool fires or where re-ignition risk is high (hot surfaces, residual fuel), DCP does not provide the lasting suppression that foam does. DCP is therefore kept as a first-response portable extinguisher for the initial attack while foam suppression is established.
## 3.13 ISO Certifications and Their Operational Implications at Rishra

Berger Paints India Limited's Rishra facility operates under an Integrated Management System (IMS) that combines three international standards:

### 3.13.1 ISO 9001:2015  -  Quality Management System

**What it requires:** A documented Quality Management System (QMS) with defined processes for product quality control, customer focus, continual improvement, and management review.
**How it manifests at Rishra:** Every product has a defined specification with acceptance criteria at each process gate. The Batch Production Record (BPR) is the core QMS document  -  it captures the product specification, the actual quantities charged, the in-process test results, the QC laboratory results, and the batch release decision. Non-conforming product (product that fails any QC gate) is formally dispositioned  -  either corrected and re-tested, or scrapped  -  and the disposition is recorded. Customer complaint data is analysed statistically and fed back into the process improvement system.
**The internal audit requirement:** ISO 9001 requires periodic internal audits of the QMS to verify that documented procedures are being followed. At Rishra, internal quality auditors check, for example, that every batch has a completed BPR, that every QC measurement result is traceable to a calibrated instrument, and that corrective actions from previous audits have been implemented and closed.
### 3.13.2 ISO 14001:2015  -  Environmental Management System

**What it requires:** Identification of significant environmental aspects (activities that can affect the environment), legal compliance with environmental regulations, environmental objectives and targets, and continuous environmental improvement.
**How it manifests at Rishra:** The significant environmental aspects at Rishra include: VOC emissions from the solvent plant and resin plant (monitored against consent conditions and against the plant's own reduction targets); ETP performance (COD, BOD, pH, and suspended solids in treated effluent monitored against WBPCB discharge standards); solid hazardous waste generation (quantified and tracked per batch); water consumption (metered and tracked); and energy consumption per tonne of production.
The plant's environmental management programme includes targets for VOC emission reduction  -  addressed through enclosed transfer systems, vapour recovery on thinning blenders, and substitution of high-VOC grades with lower-VOC equivalents where technically feasible  -  and targets for water consumption reduction through cooling water recycling and process water reuse.

### 3.13.3 ISO 45001:2018  -  Occupational Health and Safety Management System

**What it requires:** Worker participation in OHS management, hazard identification and risk assessment, OHS objectives and targets, incident investigation, and management review of OHS performance.
**How it manifests at Rishra:** ISO 45001 is the operational framework for everything described in this chapter  -  the PTW system, confined space entry procedures, LOPA implementation, and the SHE performance monitoring system. The standard specifically requires that workers be consulted on OHS matters and that they have the right to refuse work they genuinely believe is unsafe without fear of reprisal.
The key performance indicators monitored under ISO 45001 at Rishra:

- **LTIFR (Lost Time Injury Frequency Rate):** Number of lost-time injuries per million hours worked
- **TRIFR (Total Recordable Injury Frequency Rate):** All injuries requiring medical treatment
- **Near-miss reporting rate:** A leading indicator  -  a plant that reports more near-misses is generally safer, not less safe, because near-miss reporting indicates a culture where people report rather than conceal
- **Permit compliance rate:** Percentage of maintenance activities conducted under valid PTW
- **LOTO audit results:** Percentage of isolations found correct when audited unannounced
### 3.13.4 Other Relevant Certifications

**ISO/IEC 17025 (Laboratory Accreditation):** If the Rishra QC laboratory is accredited under this standard, test results issued by the laboratory are internationally accepted as being produced under a quality system that assures measurement traceability, uncertainty evaluation, and personnel competence. This is relevant for export products where customers may require test reports from accredited laboratories.
**Bureau of Indian Standards (BIS) Certification:** Certain Berger paint products may carry the BIS certification mark (IS mark), indicating conformance to specified Indian standards. Maintenance of BIS certification requires periodic factory surveillance audits by BIS officers and systematic testing of certified products against the relevant IS specification.
**OHSAS 18001 → ISO 45001 Transition:** Berger Paints may have originally certified to OHSAS 18001 (the predecessor OHS standard) and subsequently transitioned to ISO 45001:2018, which became the sole recognised OHS management system standard after OHSAS 18001 was withdrawn in 2021.
## 3.14 Quantitative Risk Analysis (QRA) at Rishra

### 3.14.1 Why QRA Is Needed When HAZOP Already Identifies Hazards

HAZOP identifies what can go wrong and recommends safeguards.

### 3.14.2 QRA Methodology

The QRA at Rishra follows the method described in the TNO Purple Book (CPR18E) and IS 15656:

**Step 1: Define hazard scenarios (from HAZOP/PHA)**
Each Loss of Containment (LOC) scenario is defined by: the equipment item, the failure type (pin-hole, hole, or rupture), the material released, and the release conditions (phase, temperature, pressure).

**Pipeline failure types at Rishra:**
- **Pinhole/crack:** Effective diameter ≤ 2 cm  -  continuous small leak
- **Hole:** Diameter 2 cm to full pipe diameter  -  significant continuous release
- **Rupture:** Full bore  -  instantaneous release of full inventory of isolated section
**Step 2: Consequence modelling**
**(a) Source model:** Calculates the discharge rate (kg/s) and the phase of the release (liquid, vapour, or two-phase) based on the hole size, storage conditions (pressure, temperature), and physical properties of the material.
**(b) Flash and evaporation model:** If a liquid is released, the fraction that flashes to vapour immediately (dependent on the degree of superheat) is calculated. The remaining liquid pool evaporates at a rate dependent on the liquid vapour pressure, wind speed, pool area, and ground temperature.
**(c) Dispersion model:** The vapour cloud downwind concentration profile is calculated using Gaussian dispersion (for neutrally or positively buoyant gases) or dense gas dispersion (for vapours heavier than air, which applies to all solvents at Rishra):
$$C(x, y, z) = \frac{Q}{2\pi \sigma_y \sigma_z u} \exp\left(-\frac{y^2}{2\sigma_y^2}\right) \exp\left(-\frac{(z-H)^2}{2\sigma_z^2} + \frac{(z+H)^2}{2\sigma_z^2}\right)$$
**(d) Fire and explosion models:**
- **Pool fire:** Burning rate, flame height, and thermal flux at distance calculated from pool diameter and the burning properties (heat of combustion, mass burning rate per unit area).
- **Jet fire:** Flame length and radiation profile from a pressurised flammable gas or vapour release igniting at the nozzle.
- **Flash fire:** Non-explosive combustion of a vapour cloud. Persons within the cloud experience the full thermal dose.
- **Vapour Cloud Explosion (VCE):** The TNT equivalency method or the Multi-Energy method (Purple Book) calculates the overpressure at distance from a confined or partially confined vapour cloud explosion. The Multi-Energy method is preferred because it accounts for the degree of confinement and obstacle density in the source zone, which strongly affect the explosion overpressure generated.
**(e) Probit functions for consequence effects:**
$$Pr = a + b \ln(V)$$
**Thermal Damage Reference Table:**
| Thermal Intensity (kW/m²) | Damage to People | Damage to Equipment |
|---|---|---|
| 1.6 | No discomfort for long exposure |  -  |
| 4.0 | Pain if unable to reach cover within 20 s |  -  |
| 4.7 | Accepted value for injury threshold |  -  |
| 10 | Second-degree burn after 25 s |  -  |
| 12.5 | 1% lethality in 1 min; 1st degree burn in 10 s | Piloted ignition of wood; plastic melting |
| 25 | 100% lethality in 1 min | Unpiloted ignition of wood |
| 37.5 | 100% lethality in 1 min; 1% lethality in 10 s | Damage to process equipment |
**Overpressure Damage Reference Table:**
| Overpressure (bar) | Probable Damage |
|---|---|
| 0.01 | Cracking glass |
| 0.07 | Shattering of glass |
| 0.1 | Repairable damage to plant equipment and structure |
| 0.2 | Minor damage to steel frames |
| 0.3 | Major damage to plant equipment structure |
| 1.7 | Bursting of lung |
**Step 3: Risk estimation**
### 3.14.3 Risk Acceptance Criteria

There is no single Indian national standard for risk acceptance criteria.

| Authority | Maximum Tolerable Individual Risk (per year) | Negligible Individual Risk (per year) |
|---|---|---|
| Netherlands (VROM)  -  new installations | 1.0 × 10⁻⁶ | 1.0 × 10⁻⁸ |
| Netherlands (VROM)  -  existing installations | 1.0 × 10⁻⁵ | 1.0 × 10⁻⁸ |
| HSE, UK  -  existing hazardous industry | 1.0 × 10⁻⁴ | 1.0 × 10⁻⁶ |
| HSE, UK  -  new housing near plants | 3.0 × 10⁻⁶ | 3.0 × 10⁻⁷ |
## 3.15 Formulation of the Emergency Response and Disaster Management Plan (ERDMP)

When I reviewed the ERDMP binders in the safety office, I saw exactly how the theoretical risk modelling turns into brute-force physical response.

**(a) Classification of emergencies:** Level 1 (contained within the department  -  handled by the shift team), Level 2 (requires plant-level response  -  ERT mobilised), Level 3 (off-site emergency requiring district authority notification and mutual aid from neighbouring facilities).
**(b) Pre-emergency planning:** Assembly points defined and marked; muster roll system for accounting all personnel after evacuation; communication tree with contact numbers for all emergency response stakeholders; mutual aid agreements with adjacent industrial facilities.
**(c) Emergency mitigation measures:** Descriptions of the engineering controls that limit the release (isolation valves, emergency dump systems, nitrogen blanketing).
**(d) Emergency response procedures:** Step-by-step response procedures for each Level 1, 2, and 3 scenario  -  including the initial action by the person detecting the incident, the notification sequence, the isolation actions, the fire-fighting response, and the first aid response.
**(e) Emergency organisation and responsibilities:** Named individuals and their backup alternates responsible for each function in the emergency  -  Incident Commander, Emergency Response Team Leader, Fire Team Leader, First Aid Team Leader, Media Liaison, and the person responsible for notifying the district authorities.
**(f) Medical facilities:** Nearest hospital with the capability to treat chemical burns and solvent inhalation cases (including hyperbaric oxygen treatment capability if required). Ambulance on call. First aid capabilities at the plant first aid room.
**(g) Evacuation:** Assembly point locations, evacuation routes marked on plant layout, arrangements for evacuating mobility-impaired personnel, procedures for visitors and contractors who do not know the plant layout.
**(h) Reporting:** Reporting to PESO (Petroleum and Explosives Safety Organisation), WBPCB (West Bengal Pollution Control Board), and the District Disaster Management Authority within defined timeframes after a major incident.
**(i) Emergency recovery:** Procedures for assessment of structural integrity of the plant after an incident, re-entry authorisation, environmental remediation of any soil or water contamination.
**(j) Integration with NDMA guidelines:** The ERDMP must align with the National Disaster Management Authority's Guidelines on Chemical Disasters (Industrial)  -  including training requirements, coordination with NDRF (National Disaster Response Force), and community right-to-know provisions.
## 3.16 Summary and the Continuous Nature of Process Safety

Process safety management is not a project with a completion date.

*"What you don't have, can't leak."*  -  Inherently safe design: reduce the inventory of hazardous material to the minimum required.
*"Try to change situations, not people."*  -  Engineering controls (interlocks, alarms, physical barriers) are more reliable than depending on people to remember, every time, under all conditions.
*"Organizations have no memory."*  -  The institutional knowledge of why a particular safety measure was installed evaporates as personnel change. Written records  -  HAZOP worksheets, PHA reports, incident investigation reports  -  are the organisation's memory. Without them, each generation must rediscover the same lessons, sometimes at the cost of the same injuries.
*This chapter: approximately 55 printed pages*