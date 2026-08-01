# Chapter 7: Solvent-Based Plant  -  High-Shear Dispersion, Grinding, and Let-Down

## 7.1 What the Solvent-Based Plant Must Accomplish

The alkyd resin arriving at the solvent-based paint plant from the resin plant is a clear or pale amber viscous liquid  -  a functional polymer at the correct molecular weight and acid value, dissolved in xylene at approximately 55–65% non-volatile content.

![Figure 7.3: Solvent-Based Plant Process Flow Diagram](./assets/pfd_solvent_plant.png)
1. **Pre-mix and High-Shear Dispersion (HSD or TSD):** Wetting and initial deagglomeration of dry pigment particles
![Figure 7.1: HSD Shear Stress Distribution](./assets/final_hsd_shear.png)
2. **Fine grinding (bead mill):** Reducing the dispersed particle size to sub-10 µm
![Figure 7.2: Grind Fineness vs. Mill Pass Duration](./assets/fig_7_4_grind.png)
3. **Let-down:** Blending the ground paste with the remaining resin fractions, additives, and solvent to produce the finished paint
## 7.2 The Disperser  -  HSD vs TSD: Why One and Not the Other

### 7.2.1 What Needs to Be Achieved

Dry pigment powder arrives at the plant as an agglomerate structure  -  a loose, three-dimensional cluster of primary particles held together by van der Waals forces and surface moisture.

### 7.2.2 The High-Speed Dissolver (HSD)

The HSD is the most common disperser in the paint industry worldwide.

**Cowles blade geometry  -  why this shape and not another:**
**Cowles blade diameter selection:**
**Tip speed  -  the master variable:**
$$v_{tip} = \pi \times D_{blade} \times N / 60$$.
**Why 18–25 m/s and not 10 m/s or 30 m/s?**
### 7.2.3 The Twin Shaft Disperser (TSD)  -  and Why It Is Used at Rishra for Certain Products

A Twin Shaft Disperser (TSD) combines two concentric shafts in the same vessel, each rotating at different speeds and driving different impellers:.

| Shaft | Impeller Type | Typical Speed | Function |
|---|---|---|---|
| Central (high-speed) | Cowles blade / toothed disc | 600–1500 RPM | Deagglomeration (high shear) |
| Intermediate (medium-speed) | Helical ribbon or anchor | 15–60 RPM | Bulk circulation, heat transfer |
| Outer (slow-speed) | Planetary scraper | 3–15 RPM | Wall cleaning, homogenisation |
**Why use a TSD and not a standard single-shaft HSD?**
- **Putty:** A very high-viscosity, extremely high-pigment-loading product with solids content often exceeding 75–80% by weight
- **High-viscosity industrial enamels**
- **Speciality primers** with high zinc loading
 -  the standard HSD cannot generate adequate bulk flow because the viscosity is too high for the toroidal pattern to establish itself. The material in the vessel becomes a poorly-mixed, stratified mass where only the material immediately around the blade tip is being worked.
**Why start the TSD central shaft at 600 RPM and not immediately at 1400 RPM?**
$$\text{Re} = \frac{\rho N D^2}{\mu}$$.
1. **Severe mechanical stress on the gearbox and shaft.** The torque required to accelerate a viscous mass at high speed is proportional to μ × N², and for a highly viscous, non-homogeneous system, the torque spike on startup can damage the shaft seal or the gearbox coupling.
2. **Air entrainment.** Even in viscous material, operating at high speed before the mass is wet and homogeneous introduces air pockets that are then mechanically trapped  -  trapped air in the matrix resists deagglomeration and creates voids in the final paint film.
**In summary: 600 RPM at start is not conservatism or habit. It is the correct engineering response to the laminar-flow, non-homogeneous initial condition of the batch.**
### 7.2.4 Power Input to the HSD/TSD  -  Energy Dissipation in the Shear Zone

The power input to the HSD (P, watts) dissipated in the fluid:.

$$P = N_p \times \rho \times N^3 \times D^5$$.
$$P = 0.5 \times 1050 \times (25)^3 \times (0.3)^5 = 0.5 \times 1050 \times 15625 \times 0.00243 \approx 20 \text{ kW}$$.
$$Q = 20 \text{ kW} \times 20 \times 60 \text{ s} = 24 \text{ MJ}$$.
$$\Delta T = \frac{24000}{1050 \times 1.7} \approx 13.5\text{°C}$$.
## 7.3 The Bead Mill  -  Sub-10 µm Grinding

### 7.3.1 Why a Separate Bead Mill and Not Just a Longer HSD Run

The HSD operates by shear stress applied to the fluid surrounding the blade.

$$\tau = \mu \times \dot{\gamma}$$.
$$F_{vdW} = \frac{A \cdot r}{12 \cdot d^2}$$.
$$F_{vdW} \approx \frac{10^{-20} \times 250 \times 10^{-9}}{12 \times (0.4 \times 10^{-9})^2} \approx 1.3 \times 10^{-9} \text{ N} = 1.3 \text{ nN}$$.
$$\tau_{required} = \frac{F_{vdW}}{A_{contact}} \approx \frac{1.3 \times 10^{-9}}{\pi \times (25 \times 10^{-9})^2} \approx 660 \text{ kPa}$$.
$$\tau_{HSD} = 1 \times 10,000 = 10 \text{ kPa}$$.
### 7.3.2 Bead Mill Operating Principle

In the horizontal bead mill at Rishra, YTZ (Yttrium-Stabilised Zirconia) beads of 0.5–1.5 mm diameter occupy 80–85% of the mill volume.

$$E_k = \frac{1}{2} m_{bead} v^2 = \frac{1}{2} \times \rho_{bead} \times \frac{4\pi r_{bead}^3}{3} \times v^2$$.
$$E_k = \frac{1}{2} \times 5950 \times \frac{4\pi (0.5 \times 10^{-3})^3}{3} \times (12)^2 \approx 0.134 \text{ µJ}$$.
$$P_{impact} \approx \frac{E_k}{A_{contact} \times d_{particle}}$$.
### 7.3.3 Why YTZ Media and Not Alternatives

**Glass beads (soda-lime glass, density ~2.5 g/cm³):** Cheaper than YTZ. However, the impact energy scales with bead mass (E_k ∝ mass ∝ density). A glass bead of the same diameter has density 2.5/5.95 = 42% of the density of YTZ  -  it delivers less than half the impact energy per bead collision. To achieve the same grinding efficiency, either larger beads (which reduces bead number density and efficiency for small particles) or longer residence time (which reduces throughput) is required. Glass beads also fracture readily at the bead-impeller contact points, producing glass fragments that contaminate the product and require frequent media replacement.
**Steel beads (density ~7.8 g/cm³):** Higher density than YTZ  -  more impact energy per bead. But steel is rapidly corroded in the pH conditions and chemical environment of paint, producing iron contamination that discolours light-coloured paints (iron is a visible contaminant at the parts-per-million level in white and pastel enamels). Steel beads are appropriate for the dispersion of coarse carbon black or iron oxide pigments where contamination is not visible, but unacceptable for TiO₂-rich formulations.
**Alumina beads (density ~3.9 g/cm³):** Intermediate option. Lower density than YTZ, so lower impact energy per bead. Aluminium oxide is harder than glass and more chemically resistant, but still significantly inferior to YTZ in terms of wear resistance. Alumina bead wear produces Al₂O₃ contamination, which is relatively inert but can affect gloss.
**YTZ (Yttrium-Stabilised Zirconia, density ~5.95 g/cm³):** The optimal combination of density (high impact energy), hardness (Vickers hardness HV 1200, exceptional wear resistance), chemical inertness (zirconia is stable in acidic, alkaline, and organic media), and fracture toughness (the yttria stabilisation prevents the monoclinic-to-tetragonal phase transformation that causes ordinary zirconia to crack on thermal cycling). The higher cost of YTZ compared to all alternatives is justified by: lower contamination rate, longer bead life (typically 5,000–10,000 hours of operation vs 500–1000 hours for glass), and consistent grinding performance over the bead life.
**What happens when YTZ media degrades?**
As documented in the process audit material for the Rishra plant, fractured or undersized YTZ beads produce a specific pattern of grinding failure: the Hegman grind gauge reads normal (because the gauge detects the largest particles, and fractured beads produce sharp shards that cut the Hegman drawdown, giving falsely optimistic readings) but the gloss of the final film falls below specification (because the particle size distribution tail  -  the fraction of particles above 3–5 µm  -  has increased, producing light scattering at the film surface that reduces specular gloss).

### 7.3.4 Bead Loading and Mill Parameters

| Parameter | Typical Specification | Why Not Different |
|---|---|---|
| Bead fill level | 80–85% of mill volume | <75%: insufficient bead-bead collisions; >90%: mill overloads, rotor torque excessive |
| Bead size | 0.5–1.5 mm diameter | <0.3 mm: too light, insufficient impact energy; >2 mm: reduces grinding fineness for small particles |
| Residence time | 3–10 min (continuous) | Set by target fineness  -  longer time for finer grind |
| Mill temperature | 35–50°C at outlet | Maintained by cooling jacket; >60°C risks solvent evaporation and bead mill seal damage |
| Rotor tip speed | 10–15 m/s | Below 8 m/s: grinding efficiency drops; above 18 m/s: excessive heat generation and bead wear |
| Pigment paste viscosity (inlet) | 1–10 Pa·s | Too low: beads settle; too high: bead mill stalls |
### 7.3.5 In-Process Grind Monitoring  -  Hegman Gauge in Detail

The Hegman gauge is a stainless steel block with a wedge-shaped groove machined into its surface.

- Hegman 0 = 100 µm maximum particle size
- Hegman 4 = 50 µm
- Hegman 6 = 25 µm
- Hegman 7 = 12.5 µm
- Hegman 8 = 0 µm (theoretical)
**Limitation of the Hegman gauge:** It detects the largest particles in the sample and gives no information about the shape of the particle size distribution. A paint with Hegman 7 may still have a significant tail of 5–10 µm particles that do not show in the gauge but affect gloss. Laser diffraction particle size analysis (available in the R&D laboratory) provides a full distribution and is used for premium product qualification.
## 7.4 What Happens When QC Fails at Each Stage

### 7.4.1 Hegman Gauge Fails (Grind Too Coarse) after Bead Mill

**Action sequence:**
1. The batch is quarantined in the receiving let-down tank  -  no further ingredients are added.
2. The QC laboratory result is communicated to the production shift supervisor within 15 minutes.
3. The production engineer evaluates the cause: Was the bead charge recently inspected? Was the mill residence time within specification? Was the paste viscosity correct for the mill?
4. If the cause is reversible (e.g., insufficient mill residence time), the batch is recycled through the bead mill for an additional pass. The Hegman gauge reading typically improves by 1–1.5 points per additional pass.
5. If the cause is degraded bead media (confirmed by bead sieve analysis showing > 20% undersized or fractured beads), the mill must be emptied, the bead charge replaced, and the batch re-ground. This requires a mill downtime of 3–4 hours for media replacement  -  a significant production impact that is why proactive bead media inspection is preferable to reactive replacement.
6. If re-grinding cannot achieve specification (indicating a fundamental formulation issue  -  e.g., incorrect dispersant type for this pigment), a formal non-conformance report is raised and the batch is held pending the technical team's decision on disposition (rework or scrap).
### 7.4.2 Gloss Fails after Film Application

**Action sequence:**
1. The QC film is drawn down on a glass panel and conditioned for 24 hours at 23°C / 50% RH before gloss measurement. A result below the lower specification limit (typically 85 GU for premium gloss enamel at 60°) triggers batch quarantine.
2. The production engineer distinguishes between dispersion-related gloss failure (check Hegman  -  if Hegman passes but gloss fails, the grind distribution tail is the likely cause) and formulation-related gloss failure (resin incompatibility, incorrect extender selection, or resin contamination).
3. For dispersion-related failure, additional bead milling of the ground paste component (not the full let-down batch, which now contains the full additive loading) may recover the gloss.
4. For formulation-related failure, the root cause is investigated. If incorrect resin was used (wrong grade, or a resin lot that failed its own incoming QC but was inadvertently released), the entire batch is scrapped.
5. A corrective action is raised: if the resin incoming QC gate failed to catch a sub-specification lot, the QC procedure for that parameter is reviewed for adequacy.
### 7.4.3 Dry Time Fails (Prolonged Tack)

As documented in the process audit (cobalt drier underdose  -  0.018% actual vs 0.05% specified):.

1. The batch is placed in a 24-hour hold tank (all batches are held for a 24-hour dry time check before release, exactly because this failure mode is not immediately visible).
2. The QC technician tests a 75-µm wet film draw-down on a glass panel. If the film is still tacky at 24 hours (specified: hard dry in 16 hours), the test is failed.
3. The production engineer calculates the cobalt deficit: if 0.018% cobalt is present and 0.05% is required, for a batch weight of 5000 kg, the deficit is (0.05 - 0.018)/100 × 5000 = 1.6 kg of cobalt octoate solution (at 6% cobalt metal content, that is approximately 26.7 kg of cobalt octoate solution).
4. The calculated quantity is added to the batch in the let-down tank and the batch is blended. The dry time is re-tested.
5. The weighing record for the original addition is reviewed to find the source of the error  -  most likely a calibration failure on the minor additive scale, or an operator transcription error.
6. The formal corrective action addresses the weighing system for minor additives: independent double-check by supervisor for all additions below 5 kg, and recalibration of the micro-balance.
### 7.4.4 Viscosity Out of Specification

**High viscosity (batch too thick):** Add calculated quantity of appropriate solvent (xylene for fast-dry grades, MTO for standard grades). Sample again for viscosity and, importantly, re-check the gloss (solvent addition can affect gloss by altering resin concentration).
**Low viscosity (batch too thin):** More complex. If the batch is thin because too much solvent was added in the let-down, recovery requires addition of more resin  -  but this changes the pigment-to-binder ratio, potentially pushing PVC above the formulation specification. In practice, a slightly thin batch is often tolerable within a defined acceptable range. If the PVC is unacceptably high after the calculation, the batch must be blended with a thin batch of neat resin, then re-tested. If not recoverable, the batch is scrapped and the weighing error that caused it is formally investigated.
## 7.5 Manufacturing of Putty  -  Water-Based Wall Putty at the Rishra Plant

Putty occupies a unique product position: it is neither a paint (it does not form a decorative or protective film by itself) nor a conventional filler (it is not applied with a putty knife for small defects only).

### 7.5.1 Composition of White Cement-Based Putty

The formulation of wall putty is fundamentally different from emulsion paint:.

**White Cement (OPC White, approximately 40–55% of formulation):** Provides the setting chemistry. White Portland cement hydrates on contact with water, forming calcium silicate hydrate (CSH) gel and calcium hydroxide (Ca(OH)₂). The CSH gel binds the pigment and filler matrix into a hard, durable film. The setting time and the final hardness are determined by the cement content and the water-to-cement ratio.
**Titanium Dioxide (5–15%):** Opacity and whiteness. In putty, TiO₂ functions primarily as a colour body (producing white appearance) rather than as an opacity agent in the optical sense, because the putty film is opaque by virtue of its thickness and the high solid content.
**Calcium Carbonate (20–35%):** The primary extender. CaCO₃ provides the bulk of the film, contributes to the smooth, sandable finish, and is compatible with the alkaline cement matrix (CaCO₃ is stable in alkaline conditions where many other extenders would dissolve or react).
**White Kaolin (5–10%):** Provides plasticity during application  -  the platelet-shaped kaolin particles orient parallel to the substrate and create a smooth, burnishable surface.
**Cellulose Ether (HPMC  -  Hydroxypropyl Methylcellulose, 0.2–0.6%):** Controls the open time (the period during which the putty remains workable after mixing with water) and the sag resistance when applied to vertical surfaces. The HPMC creates a temporary gel structure that maintains the putty on the wall. Without HPMC, water-based putty would be difficult to apply to walls  -  it would slump before it could set.
**Redispersible Polymer Powder (RDP, 2–6%):** A spray-dried polymer emulsion (typically vinyl acetate-ethylene copolymer). When the putty is mixed with water and applied, the RDP redisperses into its constituent polymer particles and then coalesces as the water evaporates and the cement begins to set. This polymer phase provides:
- Improved adhesion to the substrate (cement alone tends to crack and debond on low-porosity substrates)
- Improved flexibility in the set film (cement is brittle; polymer toughens it)
- Reduced crack sensitivity during drying
**Defoamer (0.05–0.1%):** Controls air bubbles introduced during mixing. Putty is mixed with water at the job site (or, in factory-production of ready-mix putty, in the plant). Air entrainment during mixing creates pinholes in the applied film.
### 7.5.2 The Twin Shaft Disperser in Putty Production  -  Why Essential

The production of white cement-based putty involves mixing ingredients of radically different rheological character:.

![Figure 7.4: Putty Manufacturing Process Flow Diagram](./assets/pfd_putty_plant.png)
- White cement powder (free-flowing, density 3.1 g/cm³)
- CaCO₃ powder (free-flowing, density 2.7 g/cm³)
- HPMC (fibrous polymer, extremely difficult to wet  -  forms lumps if not carefully incorporated)
- RDP (light, powdery, disperses readily)
- TiO₂ (dense, hard agglomerates)
- The high-speed central shaft (Cowles blade) operating at 400–600 RPM to provide deagglomeration of the dense TiO₂ and CaCO₃ agglomerates
- The helical ribbon at 20–40 RPM providing bulk circulation of the thick paste
- The planetary scraper at 5–10 RPM continuously sweeping material from the vessel wall back into the mixing zone
**Why start the central Cowles blade at 600 RPM and not 1400 RPM for putty:**
1. Create a shear plane directly around the blade, within which the powder is moving, while the outer zones of the vessel remain stationary  -  a phenomenon called **shear banding**. In shear banding, the apparent mixing is happening but material is not being exchanged between the central shear zone and the outer dead zone.
2. Generate very high instantaneous torque on the gearbox. In a 2000-litre TSD with a 37-kW motor, starting torque at full blade speed into a dense powder bed can exceed the motor's continuous rated torque by a factor of 3–5, tripping the motor overload protection.
3. Cause severe dust generation  -  the high-speed blade in a partially-loaded powder system creates a vortex that can lift dry powder up and out of the vessel.
### 7.5.3 Production Process for Putty (Factory-Mixed Grade)

Some Berger putty products are supplied as factory-mixed, water-ready paste rather than dry powder.

1. **Liquid phase preparation:** Water, defoamer, HPMC solution (pre-hydrated in a separate vessel at 25:1 water-to-HPMC by weight for 30 minutes to ensure complete dissolution), and RDP dispersion are combined in a pre-mix vessel.
2. **Cement and filler charging:** White cement, CaCO₃, and kaolin are charged progressively into the TSD vessel containing the liquid phase. The TSD is run at the progressive speed ramp described above.
## 7.6 Production Quality Flow (Python Process Diagram)

![Figure 7.6: Production Quality Control & Feedback Loop Architecture](./assets/fig_7_6_quality_flow.png)
