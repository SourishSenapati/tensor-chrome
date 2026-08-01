# Chapter 14: Advanced Process Safety Management (PSM) at Berger Paints Rishra

## 14.1 The Philosophical Foundation of Process Safety

There is a critical distinction that every plant engineer must internalise before working with hazardous chemicals: the difference between **occupational safety** and **process safety**.

![Figure 14.2: Xylene Flammability Triangle](./assets/psm_flammability_triangle_v2.png)
## 14.2 Regulatory and Standards Framework

### 14.2.1 OSHA 29 CFR 1910.119  -  The 14-Element Framework

The US Occupational Safety and Health Administration's Process Safety Management standard (29 CFR 1910.119) applies to processes involving threshold quantities of highly hazardous chemicals.

| Element | Description | Application at Rishra |
|---|---|---|
| 1. Process Safety Information | Documented chemical data, technology, equipment | SDS files, P&IDs, PFDs maintained in SHE documentation system |
| 2. Process Hazard Analysis | Systematic evaluation of process hazards | HAZOP studies conducted on all process units |
| 3. Operating Procedures | Written, step-by-step instructions | SOPs for every reactor operation, available at workstation |
| 4. Training | Initial and refresher training | SHE induction, annual HAZOP awareness, emergency drills |
| 5. Contractors | Contractor safety management | Contractor safety orientation mandatory before entry |
| 6. Pre-Startup Safety Review | Verification before commissioning changes | PSSR checklist for any new equipment or modification |
| 7. Mechanical Integrity | Equipment inspection and maintenance | Thickness measurements on reactor shells annually |
| 8. Hot Work Permits | Controls for ignition sources | Hot Work Permit required in all flammable areas |
| 9. Management of Change | Documented control of any process change | MOC system requires SHE sign-off for all changes |
| 10. Incident Investigation | Root cause analysis of incidents | Incident investigation within 24 hours using Bowtie method |
| 11. Emergency Planning | Pre-planned response to emergencies | On-site Emergency Plan + mock drills |
| 12. Compliance Audits | Periodic PSM system audit | Annual internal audit + third-party every 3 years |
| 13. Trade Secrets | Confidential process information | Not applicable at decorative paint level |
| 14. Employee Participation | Worker involvement in PSM | Safety committee includes shop-floor representatives |
### 14.2.2 CCPS 20-Element Risk-Based PSM Model

The Centre for Chemical Process Safety (CCPS), a division of the American Institute of Chemical Engineers (AIChE), extends the OSHA framework to 20 elements organised around four themes.

- **Risk-based process safety culture** (making PSM a cultural value, not a compliance checkbox)
- **Stakeholder outreach** (engaging local communities and emergency services)
- **Process knowledge management** (systematic management of the technical knowledge base)
- **Operational readiness** (verifying process readiness before startup following shutdown)
- **Asset integrity and reliability** (systematic mechanical integrity programme)
- **Measurement and metrics** (both leading and lagging indicators tracked)
### 14.2.3 OISD-GDN-206  -  Indian Standards Context

The Oil Industry Safety Directorate (OISD) guideline GDN-206 provides a PSM framework adapted for Indian regulatory conditions.

- **Factories Act, 1948:** Governs general factory safety
- **MSIHC Rules, 2000 (Manufacture, Storage and Import of Hazardous Chemicals):** Governs Schedule I chemicals; requires HAZOP studies and on-site emergency plans for MAH (Major Accident Hazard) installations
- **Environment Protection Act, 1986:** Governs environmental releases
- **PESO regulations:** Petroleum and explosive storage safety
## 14.3 Hazard Identification Techniques  -  From Checklists to HAZOP

### 14.3.1 Process Hazard Analysis (PHA) Overview

A **Process Hazard Analysis (PHA)** is a systematic, organised evaluation of the potential hazards associated with a process and the consequences that could result from a loss of control.

**PHA technique selection guide:**
| Technique | Complexity | Stage | Typical Use at Rishra |
|---|---|---|---|
| Checklist | Low | Any | Initial screening, pre-commissioning |
| What-If Analysis | Low–Medium | Conceptual, operational | Evaluating process changes |
| Failure Mode and Effects Analysis (FMEA) | Medium | Equipment design | Evaluating reactor control systems |
| HAZOP | High | Detailed design, operational | Full systematic review of resin and emulsion reactors |
| Fault Tree Analysis (FTA) | High | Any | Root cause analysis following incidents |
| Event Tree Analysis (ETA) | High | Post-HAZOP | Consequence modelling after identified initiating events |
| LOPA | High | Post-HAZOP | Verifying adequacy of protection layers |
![Figure 14.1: LOPA Onion Ring Model](./assets/psm_lopa_onion_v2.png)
| QRA | Very High | Complex or high-consequence | Not routine at Rishra; periodic external study |
### 14.3.2 HAZOP  -  Hazard and Operability Study

The HAZOP study is the industry-standard technique for detailed process hazard identification in existing and designed processes.

**HAZOP methodology:**
1. Node 1: Raw material feeding from FFT-1 to Reactor-1
2. Node 2: Reactor-1 heating (Thermopac connection, jacket temperature control)
3. Node 3: Reactor-1 reaction phase (stirring, temperature, condenser operation)
4. Node 4: Reactor-1 discharge to Blender-1
5. Node 5: Blender-1 let-down and additive addition
6. Node 6: Transfer from Blender-1 to storage
| Guideword | Meaning | Example Deviation (Node 3) |
|---|---|---|
| **No / None** | Complete absence of parameter | No flow of thermic fluid to jacket (pump failure) |
| **More** | Quantitative increase | More heating  -  temperature exceeds design limit |
| **Less** | Quantitative decrease | Less cooling  -  reactor temperature rises uncontrolled |
| **As Well As** | Additional component | Feed contains water as well as intended reactants |
| **Part Of** | Incomplete parameter | Only part of the intended batch charged |
| **Reverse** | Opposite direction | Reverse flow from reactor back to FFT (valve failure) |
| **Other Than** | Substitution | Wrong solvent charged (butanol instead of xylene) |
| **Early / Late** | Timing deviation | Initiator added before temperature reached |
| **Before / After** | Sequence deviation | Additive added before reaction complete |
1. **Cause(s)**  -  What could cause this deviation?
2. **Consequence(s)**  -  What would happen if it occurred?
3. **Safeguards**  -  What controls are currently in place?
4. **Risk Ranking**  -  Likelihood × Severity using a risk matrix
5. **Recommendations**  -  Additional controls if the safeguards are insufficient
**HAZOP team composition for a Rishra resin reactor study:**
- **Facilitator:** Independent HAZOP-trained engineer (not from operations)
- **Process Engineer:** Understands the chemistry and intended design
- **Instrumentation Engineer:** Understands control systems and alarms
- **Maintenance Engineer:** Understands equipment failure modes
- **Operator Representative:** Has practical knowledge of actual operating behaviour
- **SHE Manager:** Records findings, applies regulatory knowledge
- **R&D Representative:** Understands chemistry hazards in depth
### 14.3.3 LOPA  -  Layers of Protection Analysis

After HAZOP identifies hazardous scenarios, **LOPA** is used to determine whether the existing safeguards provide sufficient risk reduction, or whether additional protection layers are required.

**The nine layers of protection at Berger Rishra emulsion plant:**
**Layer 1: Process Design  -  Inherently Safer Design (ISD)**
*Why this and not adding all monomer at start?* Adding all monomer at the start of a free-radical polymerisation creates the maximum inventory of reactive material at the moment of maximum uncertainty (startup, before the system is thermally stable). A cooling failure at this point could cause runaway. Semi-continuous addition removes this uncertainty by limiting the reactive inventory at any time.
**Layer 2: Basic Process Control System (BPCS / PID Control)**
- **TIC-202:** Reactor temperature controller  -  manipulates thermic fluid valve (heating) and cooling water valve (cooling)
- **pHIC-203:** pH controller  -  manipulates ammonia addition for pH maintenance at 8.5–9.0
- **FIC-204:** Monomer feed rate controller  -  maintains the semi-continuous addition rate
*Why PID and not PI or PD?*
- **P alone:** Large steady-state offset, no integral correction
- **PI:** Eliminates offset, but slow response to rapid changes
- **PD:** Fast response, but permanent steady-state error
- **PID:** Fast response, eliminates steady-state error  -  the only complete solution
**Layer 3: Operator Alarms and Intervention**
- Alarm audibility: ≥ 10 dB above background noise at the operator workstation
- Alarm rationalisation: Each alarm must have a documented action (operator knows what to do when it sounds)
- Maximum alarm rate: < 1 alarm per 10 minutes during steady operation (too many alarms = operators ignore them  -  a phenomenon called **alarm flood**)
**Layer 4: Safety Instrumented System (SIS / ESD)**
- Shuts the monomer feed valve (stops adding fuel to the runaway)
- Fully opens the cooling water valve (maximises cooling)
- Sounds the Emergency Shutdown (ESD) alarm
- Records the event in the SIS event log (for investigation)
**Layer 5: Relief Devices  -  Pressure Safety Valve (PSV) and Rupture Disc**
![Figure 14.3: Pressure Relief Valve PFD](./assets/ch14_04_relief_valve_pfd.png)
- The rupture disc prevents corrosive or polymerising materials from contacting the PSV seat  -  a PSV whose seat is fouled by solidified polymer will not open at the correct set pressure
- The rupture disc also prevents small pressure excursions from causing repeated PSV opening and closing (PSV "chattering"), which mechanically damages the PSV
**Layer 6: Physical Containment  -  Dyke Walls and Bund**
**Layer 7: Fire and Gas Detection System**
**Layer 8: Plant Emergency Response**
- Communication chain (who calls whom)
- Assembly points
- Fire suppression procedures
- Chemical spill containment
- Medical response and evacuation
**Layer 9: Community Emergency Response**
**Why 9 layers and not 3 or 5?**
$$PFD_{total} = \prod_{i=1}^{n} PFD_i$$.
- BPCS: PFD = 0.1 (fails 1 in 10 demands)
- Operator response: PFD = 0.1 (fails 1 in 10 demands)
- SIS (SIL-2): PFD = 0.01 (fails 1 in 100 demands)
- PSV: PFD = 0.01
- Physical containment: PFD = 0.01
$$PFD_{layers 2-6} = 0.1 \times 0.1 \times 0.01 \times 0.01 \times 0.01 = 10^{-8}$$.
$$\text{Residual Risk} = 0.1 \times 10^{-8} = 10^{-9} \text{ per year}$$.
## 14.4 Fire, Explosion, and Toxicity  -  Consequence Modelling at Rishra

### 14.4.1 Xylene Vapour Cloud  -  Flammability and Explosive Limits

Xylene has a Lower Explosive Limit (LEL) of 1.0 vol% in air and an Upper Explosive Limit (UEL) of 7.0 vol%.

**Vapour Pressure of Xylene at Working Temperatures:**
$$\ln P_{sat} = A - \frac{B}{T + C}$$.
### 14.4.2 Overpressure Damage Criteria

For a fire/explosion risk assessment, the potential consequences of an unconfined vapour cloud explosion (UVCE) or a deflagration inside a structure are quantified using damage criteria:.

| Overpressure (bar) | Probable Damage |
|---|---|
| 0.01 | Crack in glass |
| 0.07 | Shattering of glass |
| 0.10 | Repairable damage to plant equipment and structure |
| 0.20 | Minor damage to steel frames |
| 0.30 | Major damage to plant equipment and structure |
| 1.70 | Bursting of the human lung |
### 14.4.3 Quantitative Risk Analysis (QRA)  -  Individual and Societal Risk

**Individual Risk (IR):** The frequency at which an individual at a specific location is predicted to die due to a Loss of Containment (LOC) event. Expressed as deaths per year at a given location. Represented as contour lines on the plant layout.
$$IR = \sum_{events} F_{event} \times P_{death|event,location}$$.
**Societal Risk (FN Curve):** The relationship between the number of deaths (N) and the frequency of events causing at least N deaths (F). Plotted as a log-log curve. A steep FN curve indicates many high-consequence events; a flat curve indicates consequence is bounded.
**Probit Functions:** The probability of a specific effect (death, serious injury) from a given exposure intensity is calculated using Probit functions:
$$Pr = a + b \ln(V)$$.
Where V is the "dose"  -  for thermal radiation: $V = I^{4/3} \cdot t_e$ (intensity × time); for overpressure: $V = P$ (peak overpressure); for toxic gas: $V = C^n \cdot t$ (concentration × time).

### 14.4.4 Toxic Release Consequence  -  Phthalic Anhydride Dust

Phthalic anhydride (PA) arrives at Rishra as a solid material in drums.

- **TLV-TWA:** 1 mg/m³ (ACGIH)
- **IDLH:** Not established, but > 100 mg/m³ causes severe respiratory irritation
- **Explosive concentration range in air:** 20–80 g/m³ (dust explosion hazard, Kst = 60 bar·m/s, classified St-1)
- **Sublimation temperature:** 131°C  -  PA sublimates rather than melts on heating, creating vapour in the headspace of the hot reactor
**Controls for PA dust at Rishra:**
1. PA is charged through a sealed charging port with local exhaust ventilation (LEV) immediately activated before opening the drum
2. Operators wear full-face respirator + disposable coverall during PA charging
3. Reactor interior is maintained at slight negative pressure (by the condenser system exhaust) during charging
4. Drum opening is done with non-sparking tools (beryllium copper or plastic) to prevent ignition of the dust cloud
## 14.5 Management of Change (MOC)  -  The Silent Killer

**Normalization of Deviation (NOD)** is the gradual, subtle acceptance of unsafe practices as normal because initial deviations did not cause immediate harm. Bhopal is a textbook case: the MIC tank refrigeration system was turned off 6 months before the accident because it was "unnecessary" (the MIC was stored at -5°C). Nobody was harmed for 6 months. The refrigeration system was no longer seen as safety-critical. On the night of December 2-3, 1984, the temperature difference was everything.
At Rishra, the **Management of Change (MOC) system** requires that any proposed change to:.

- A process chemical
- An operating parameter or range
- Equipment specification
- Alarm setpoint
- Procedure
1. Written description of the proposed change
2. Reason for the change
3. Safety assessment (conducted by the SHE team using a mini-HAZOP or What-If checklist)
4. Review of relevant PHA documentation
5. Identification of required procedure updates
6. Identification of required training
7. Approval signatures: Area Manager, SHE Manager, Maintenance Manager
8. Time limit for the temporary change (if applicable)
9. Close-out after implementation to verify the change had the intended effect without unintended consequences
**Why is MOC critical?** The Texas City refinery explosion (2005) occurred during a process startup. The operator followed the written procedure  -  but the procedure had been informally modified (levels were not being verified against the original design intent). There was no MOC for the informal procedural change. Fifteen people died.
## 14.6 Incident Investigation  -  The Bowtie Model

When an incident occurs at Rishra (whether an actual event or a near-miss), the investigation uses the **Bowtie model**:.

- **Threats:** What caused the loss of containment (initiating causes)
- **Prevention barriers:** What should have prevented the threat from causing the top event
- **Barrier failures:** Why the prevention barriers failed (the root causes)
- **Recovery barriers:** What should have limited the consequence after the top event
- **Consequence:** The actual impact
**Near-miss reporting culture:**
## 14.7 Process Safety Diagrams

*01 Psm Indicators*
*02 Mechanical Integrity*
*03 Moc Bottleneck*
*04 Relief Valve Pfd*
*Oxygen Flammability*
## HAZOP Worksheet: Styrene Storage and Handling

| Node | Guideword | Deviation | Causes | Consequences | Safeguards | Action Required |
|---|---|---|---|---|---|---|
| Styrene Tank | MORE | High Pressure | Blanketing valve fail open; external fire | Tank rupture, toxic release | Pressure Relief Valve (PRV); cooling water deluge | Install redundant PT with high alarm to DCS |
| Styrene Tank | LESS | Low Level | Pump running dry; leak in transfer line | Cavitation, seal failure, fire risk | Low level switch interlocked to pump trip | Monthly test of LS; inspect mechanical seals |
| Styrene Tank | HIGH | High Temp | Loss of cooling water; polymerization | Runaway reaction, explosion | Chilled water circulation; Temp alarm | Add inhibitor dosing interlock on high temp |
| Transfer Line | REVERSE | Reverse Flow | Check valve failure; wrong pump routing | Contamination of bulk storage | Non-return valve; double block and bleed | Annual NRV inspection |