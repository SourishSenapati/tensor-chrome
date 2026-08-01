# Chapter 5: Effluent Treatment Plant (ETP)  -  Design, Operation, and Environmental Compliance

## 5.1 Why an ETP Is Not Optional  -  Legal and Ethical Framework

The Berger Paints Rishra facility discharges process wastewater originating from equipment washing, reactor rinsing, spill containment drainage, laboratory sink effluent, and utility cooling tower blowdown.

![Figure 5.1: Aerobic Digestion Degradation Kinetics](./assets/final_etp_kinetics.png)
- **Environment Protection Act (EPA), 1986**  -  Section 7 prohibits discharge of pollutants exceeding prescribed standards
- **The Environment (Protection) Rules, 1986**  -  Schedule VI specifies effluent discharge standards
- **West Bengal Pollution Control Board (WBPCB) Consent to Operate**  -  plant-specific effluent standards typically more stringent than national defaults
- **ISO 14001:2015**  -  requires documented environmental objectives and monitoring of environmental performance
## 5.2 Sources and Characterisation of Plant Effluent

Understanding where the wastewater comes from is essential for designing the treatment process.

| Effluent Source | Typical COD (mg/L) | pH | Key Contaminants | Volume (m³/day) |
|---|---|---|---|---|
| Equipment washing (water-based plant) | 1,500–3,000 | 8–10 | Acrylic latex, pigment slurry, surfactants | 8–15 |
| Equipment washing (resin plant) | 3,000–8,000 | 6–7 | Alkyd resin in xylene, phthalates | 2–4 |
| Laboratory sink | 500–2,000 | Variable | Solvents, acid titration residues, pigments | 0.5–1 |
| ETP sludge centrate | 2,000–5,000 | 7–8 | Concentrated pigment, flocculated polymer | 0.5–1 |
| Utility cooling tower blowdown | 100–300 | 7–8 | Dissolved solids, algaecide | 2–3 |
| Rainwater / surface drainage | 50–200 | 6–8 | Dust, incidental spills | Variable |
## 5.3 ETP Process Architecture  -  Why Each Stage Exists

The Rishra ETP is a **multi-stage sequential treatment system** that reduces COD from approximately 3,000 mg/L average to < 250 mg/L in the final effluent.

### 5.3.1 Stage 1: Bar Screen and Equalization Tank

**Bar Screen:**
Raw effluent from all plant areas enters the ETP through a **bar screen**  -  a steel grating with clear openings of 20–25 mm. The screen removes solid debris (rags, lumps of dried paint, paper) that would clog pumps and block downstream equipment.

**Why a bar screen first?** Without physical screening, the first pump in the system would be damaged by solid debris within days. The bar screen is cheap insurance for expensive equipment.
**Equalization Tank:**
The equalization tank is typically sized for **6–12 hours of hydraulic retention time** at the design flow rate.

- High-concentration pulses during washing periods (overwhelming the bacterial population)
- Very low flows between washes (causing the activated sludge to become anoxic or enter endogenous decay)
**pH Monitoring in Equalization:**
### 5.3.2 Stage 2: Coagulation and Flocculation Tank

Coagulation and flocculation remove **colloidal and suspended solids**  -  pigment particles, latex particles, and emulsified oil droplets  -  that are too small to settle by gravity alone (< 10 µm) but are not dissolved in the water phase.

**Coagulation mechanism:**
$$\text{FeCl}_3 + 3\text{H}_2\text{O} \rightarrow \text{Fe(OH)}_3\downarrow + 3\text{HCl}$$.
**Why ferric chloride and not alum?**
**Dose:** Typically 100–200 mg/L FeCl₃ as Fe³⁺. Excessive doses (> 300 mg/L) cause **restabilisation**  -  the particles become positively charged and repel each other again, a condition that is counterintuitive and costly.
**Flocculation mechanism:**
**Why slow mixing (15–30 RPM paddle) for flocculation and fast mixing (100–150 RPM) for coagulation?**
### 5.3.3 Stage 3: Primary Clarifier (Plate Settler / Circular Clarifier)

The primary clarifier is a **settling tank** where the flocculated sludge settles to the bottom by gravity and is continuously removed by a rotating scraper mechanism.

**Plate/Lamella Settler Geometry:**
**Why plates and not a conventional clarifier?**
**Sludge removal:**
### 5.3.4 Stage 4: Biological Aeration (Activated Sludge Process)

The effluent after primary clarification still contains 800–1,500 mg/L COD  -  mostly dissolved organic compounds (surfactants, residual monomers, low-molecular-weight polymer fragments, glycerol) that cannot be removed by physical or chemical means.

**How ASP works:**
$$\text{Organic C (COD)} + \text{O}_2 \xrightarrow{\text{bacteria}} \text{CO}_2 + \text{H}_2\text{O} + \text{Biomass}$$.
$$\text{BOD}_5 \approx 0.68 \times \text{COD}_{biodegradable}$$.
**Key operating parameters at Rishra ASP:**
| Parameter | Target Value | Why This Value |
|---|---|---|
| Dissolved Oxygen (DO) | 2–4 mg/L | < 1 mg/L causes filamentous bacteria proliferation and sludge bulking; > 4 mg/L is energy waste |
| Mixed Liquor Suspended Solids (MLSS) | 3,000–4,000 mg/L | Insufficient biomass below 2,000 mg/L; diffuser clogging risk above 5,000 mg/L |
| Hydraulic Retention Time (HRT) | 8–12 hours | Sufficient time for biodegradation of slow-degrading surfactants |
| Sludge Retention Time (SRT) | 15–20 days | Necessary to maintain nitrifying bacteria for ammonia removal |
| F/M Ratio (Food:Microorganism) | 0.1–0.3 kg BOD/kg MLSS/day | Below 0.1: starvation/endogenous decay; above 0.3: dispersed growth |
| pH | 6.5–8.5 | Outside this range, bacterial enzymatic activity drops significantly |
| Temperature | 25–35°C | Optimal range for heterotrophic bacteria; above 40°C, most species are inhibited |
**Why aeration and not anaerobic digestion?**
1. **Inhibition by xenobiotics:** Many paint additives (preservatives, biocides, some surfactants) are specifically designed to kill microorganisms. Anaerobic microorganisms are substantially more sensitive to these inhibitors than aerobic organisms.
2. **Startup time:** Establishing an active anaerobic culture takes 60–90 days; aerobic culture can be established in 7–14 days.
3. **Sulphate reduction:** Paint effluent typically contains sulphate (from sulphonate surfactants and some pigments). Sulphate-reducing bacteria (SRB) in an anaerobic reactor produce H₂S, which is toxic, corrosive, and odorous.
4. **COD concentration:** Anaerobic treatment is cost-effective only at COD > 2,000 mg/L. After primary treatment, the Rishra effluent COD is typically 800–1,500 mg/L  -  below the economic threshold for anaerobic technology.
**Aeration System  -  Fine Bubble Diffusers:**
### 5.3.5 Stage 5: Secondary Clarifier

After biological treatment, the activated sludge (mixed liquor) is separated in the secondary clarifier.

**RAS ratio:** Typically 0.5–1.0 × the influent flow rate. If the RAS ratio is too low, the MLSS in the aeration tank drops and treatment efficiency falls. If too high, the clarifier is hydraulically overloaded and sludge escapes over the weir.
### 5.3.6 Stage 6: Tertiary Treatment  -  Sand Filter and Activated Carbon

The secondary effluent (COD typically 150–300 mg/L after biological treatment) passes through a **pressure sand filter** (dual media: anthracite over silica sand, 600 mm bed depth) to remove residual suspended solids and biological floc that escaped the secondary clarifier.

**GAC adsorption capacity** is measured by the Iodine Number (mg/g of iodine adsorbed)  -  typically 900–1100 for the grade used at Rishra. When the breakthrough of colour or COD is detected in the GAC effluent, the spent carbon is regenerated thermally (at 850°C) or replaced.
### 5.3.7 Stage 7: Reverse Osmosis (RO)  -  Final Polishing and Water Recycling

The tertiary-treated effluent (COD < 100 mg/L, TDS typically 800–1,500 ppm) passes through a **two-stage RO system**.

**Why RO and not conventional ion exchange?**
**Water recovery:** Typically 70–75% recovery (for every 100 L of feed, 70–75 L of permeate is produced; 25–30 L is rejected concentrate that must be separately managed).
## 5.4 Sludge Management  -  Closing the Loop

The ETP generates two main sludge streams:.

1. **Primary sludge:** Dense, pigment-rich, high inorganic content (Fe(OH)₃, pigment particles)
2. **Secondary (biological) sludge:** Lighter, cellular biomass from the activated sludge
**Belt filter press operation:**
1. Sludge is conditioned with cationic polymer (PAM) to flocculate the fine particles
2. Sludge passes between two porous belts under progressively increasing pressure through rollers
3. Water is expressed through the belts; the dewatered cake (30–40% solids) is discharged
**Sludge classification and disposal:**
1. **Cement kiln co-processing (primary):** The sludge is co-processed in a cement kiln at > 1450°C. Heavy metals are immobilised in the clinker matrix; organic content provides partial energy substitution for fossil fuel. This is the preferred route as it achieves complete destruction of organics with no secondary waste.
2. **TSDF (Treatment, Storage, and Disposal Facility):** An authorised secure landfill facility where the sludge is encapsulated to prevent leaching.
## 5.5 Real-Time Monitoring and CPCB Compliance

The Rishra ETP is connected to the **Central Pollution Control Board (CPCB) Continuous Effluent Monitoring System (CEMS)**.

- pH (every 1 minute)
- COD (every 15 minutes, UV-Vis spectrophotometric method)
- BOD (estimated from COD with a site-specific factor)
- TSS (turbidity-based, correlated to gravimetric TSS)
- Flow rate (electromagnetic flowmeter)
## 5.6 ETP Troubleshooting  -  When Treatment Performance Degrades

### 5.6.1 High Effluent COD Despite Biological Treatment

**Observation:** Treated effluent COD is consistently 350–400 mg/L over 3 days, against a specification of < 250 mg/L and a target of < 150 mg/L.
**Systematic diagnostic approach:**
**Step 1: Check influent COD and loading.** Take hourly influent samples for 24 hours and measure COD. If the influent COD has increased (e.g., from 3,000 to 6,000 mg/L due to a process spill or uncontrolled equipment wash), the biological reactor is overloaded  -  the food-to-microorganism ratio exceeds the capacity of the existing biomass. Solution: reduce loading rate (defer equipment cleaning, store washings), or increase MLSS by reducing waste sludge rate.
**Step 2: Check activated sludge health.** Perform the 30-minute Sludge Volume Index (SVI) test: settle 1 litre of mixed liquor for 30 minutes in a graduated cylinder; record the volume occupied by settled sludge.
$$SVI = \frac{\text{Settled sludge volume (mL/L)} \times 1000}{\text{MLSS (mg/L)}}$$.
Normal SVI: 80–150 mL/g.

**Step 3: Check DO profile.** If DO in the aeration tank is < 1 mg/L, the system is oxygen-limited. Aerobic COD removal is proportional to DO above a half-saturation constant (Ks ≈ 0.2 mg/L). At DO = 0.5 mg/L: $\mu = \mu_{max} \times 0.5/(0.5+0.2) = 0.71\mu_{max}$  -  29% of maximum rate. Increase aeration by raising compressor output or reducing aerator spacing.
**Step 4: Check for toxic inhibition.** If a batch of industrial solvent (e.g., butanol residue, or a batch of spent isothiazolinone biocide from the emulsion plant) was discharged to the ETP without adequate dilution, the activated sludge microorganisms may be partially inhibited. Signs: DO is high (bacteria not consuming oxygen), COD removal is poor. Solution: reduce loading, add fresh sludge seed from an external source, and allow recovery over 5–7 days.
### 5.6.2 High Sludge Generation  -  Economics of Coagulant Dose

The coagulant dose (FeCl₃) in the primary clarifier is the primary determinant of primary sludge generation.

$$\text{FeCl}_3 \text{ dose} = 150 \text{ mg/L} \times 20,000 \text{ L/day} = 3,000 \text{ g/day} = 3 \text{ kg/day}$$.
### 5.6.3 RO Membrane Fouling  -  Detection and Remediation

RO membrane performance is monitored by the **Normalised Permeate Flow (NPF)**  -  the measured permeate flow corrected for temperature and pressure variations:.

$$NPF = \frac{Q_{permeate,measured} \times \eta_T^{ref} \times P_{feed}^{ref}}{P_{feed,actual} \times \eta_{T,actual}}$$.
| Fouling Type | Indicator | Cleaning Chemical |
|---|---|---|
| Biological (biofilm) | NPF decline, pressure drop increase | Chloramine at 5 ppm (then sodium bisulphite to neutralise before use) |
| Organic (humic, surfactant) | High SDI, NPF decline | 0.1% NaOH at pH 12, 35°C for 2 hours |
| Scaling (CaCO₃, CaSO₄) | Concentrate conductivity rise, NPF decline | 0.2% HCl or citric acid, pH 4 |
| Colloidal (silica, TiO₂ fine) | SDI > 5 | Increase sand filter backwash frequency, add antiscalant |
## 5.7 Energy Efficiency of the ETP  -  Why Aeration Is the Largest Cost

The ETP's electricity consumption is dominated by the **aeration blowers** (approximately 60–70% of total ETP electrical energy).

$$E_{aeration} = 30 \text{ kW} \times 24 \text{ h} = 720 \text{ kWh/day}$$.
**DO control for energy optimisation:**
**Oxygen Transfer Efficiency (OTE)  -  fine bubble vs. coarse bubble:**
| Aerator Type | Bubble Size | OTE (% O₂ transferred from air) | Energy consumption (kWh/kg O₂) |
|---|---|---|---|
| Coarse bubble diffuser | 5–20 mm | 6–12% | 1.5–2.5 kWh/kg O₂ |
| Fine bubble membrane diffuser | 1–3 mm | 20–35% | 0.7–1.2 kWh/kg O₂ |
| Surface aerator (splash type) | N/A | 8–18% | 1.2–2.0 kWh/kg O₂ |
## 5.8 Chemical Oxygen Demand Removal  -  Mass Balance Across the ETP

A complete mass balance across the ETP quantifies the removal at each stage and identifies where treatment is most effective (and where additional investment would have the greatest impact):.

**Example mass balance (24-hour average, typical production day):**
| Stage | Influent COD (mg/L) | Effluent COD (mg/L) | Removal (%) | Primary Mechanism |
|---|---|---|---|---|
| Bar Screen / Equalisation | 3,200 | 3,100 | 3% | Settleable solids removal |
| Coagulation / Flocculation | 3,100 | 1,800 | 42% | Colloidal/suspended organic removal |
| Primary Clarifier | 1,800 | 1,400 | 22% | Residual floc settlement |
| Biological Aeration (ASP) | 1,400 | 350 | 75% | Biodegradable organic oxidation |
| Secondary Clarifier | 350 | 280 | 20% | Biological sludge removal |
| Sand Filter / GAC | 280 | 120 | 57% | Residual suspended + persistent organics |
| RO (permeate) | 120 | 15 | 88% | All dissolved compounds |
**Overall COD removal:** 3,200 → 15 mg/L (permeate) = 99.5% overall
**For sewer discharge (without RO):** 3,200 → 120 mg/L = 96.3%, within the < 250 mg/L limit
## 5.9 ISO 14001 Integration  -  ETP as an Environmental Management Tool

The ETP is the primary mechanism through which the Rishra facility meets its **ISO 14001:2015** obligation under Clause 8.1 (Operational Planning and Control) for the "significant environmental aspect" of wastewater discharge.

**The ETP's role in the Environmental Management Programme:**
- COD at ETP outlet: < 200 mg/L (more stringent than the legal limit of 250 mg/L)
- Water recycling rate (RO permeate to process): > 15% of total water consumption
- Sludge hazardous waste reduction: < 2.0 MT per 1,000 kL of paint produced (normalised to production)
**Why set internal targets more stringent than legal limits?**
## 5.7 Process Diagrams

*01 Cod Bod Reduction*
*01 Reactor Kinetics*
*01 Vibration Trending*
*02 Ph Neutralization*
*02 Thermopac Cycle*
*03 Sludge Generation*
*04 Tds Ro Plant*
![Figure 5.2: Effluent Treatment Plant Process Flow Diagram](./assets/etp_pfd_v2.png)