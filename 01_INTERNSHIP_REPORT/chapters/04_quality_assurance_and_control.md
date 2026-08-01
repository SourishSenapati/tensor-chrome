# Chapter 4: Quality Assurance, Quality Control, and Laboratory Testing at Berger Paints Rishra

## 4.1 The Philosophy of Quality at a Paint Manufacturing Facility

Quality at Berger Paints Rishra is not a department  -  it is a manufacturing philosophy embedded into every step of production, from raw material receipt to finished product despatch.

- **ISO 9001:2015**  -  Quality Management System: Defines the framework for consistent product quality, customer focus, and continuous improvement through the Plan-Do-Check-Act (PDCA) cycle. At Rishra, this governs specification control, incoming material inspection, in-process checks, and finished goods release.
- **ISO 14001:2015**  -  Environmental Management System: Governs the plant's environmental footprint, including waste management, ETP performance, and reduction targets for VOC emissions. The Rishra facility maintains documented reduction trajectories for xylene and MTO solvent losses.
## 4.2 Raw Material Quality Control  -  The First Gate

Every raw material entering the Rishra facility passes through an incoming quality check before it can be released to production.

### 4.2.1 The Three-Gate Incoming Inspection Protocol

The incoming inspection process at Rishra follows a structured three-gate protocol derived from the plant's Quality Plan:.

**Gate 1: Certificate of Analysis (COA) Review**
**Gate 2: Physical Sampling and Laboratory Testing**
| Lot Size (containers) | Sample Size | Acceptance Number |
|---|---|---|
| 2–8 | 2 | 0 |
| 9–15 | 3 | 0 |
| 16–25 | 5 | 0 |
| 26–50 | 8 | 0 |
| 51–90 | 13 | 1 |
| 91–150 | 20 | 1 |
| 151–280 | 32 | 2 |
| 281–500 | 50 | 3 |
**Gate 3: Supplier Qualification and Exemption**
### 4.2.2 What Happens When a Raw Material Fails Testing

This is one of the most practically important questions in the operation of any paint plant, and the answer is more detailed than simple rejection.

**Category A Failure  -  Critical Parameter OOS (Automatic Rejection):**
**Category B Failure  -  Non-Critical Parameter OOS (Concession Pathway):**
1. The QC Manager raises a **Material Review Board (MRB)** request, documenting the exact OOS parameter and its measured value.
2. The Production Manager and R&D representative assess whether the deviation will impact finished product quality. For the xylene colour example: since xylene is a solvent that evaporates completely during film formation, a higher colour index does not affect the dried film. The only risk is that the batch in-process colour will appear more yellow, which could confuse operators checking interim colour development. The concession is approved with a production note.
3. The material is re-tagged with a yellow "USE WITH RESTRICTION" label and can enter production only for specified paint types (e.g., tinted paints where the batch colour is masked, not white or pale tinted paints).
4. The concession is documented, and the supplier receives a **Supplier Corrective Action Request (SCAR)** requiring root cause analysis within 14 days.
**Category C Failure  -  Borderline / Measurement Uncertainty:**
## 4.3 In-Process Quality Control  -  Monitoring the Transformation

In-process QC at Rishra is not a checkpoint at the end of each stage; it is an ongoing monitoring system that tracks the transformation of raw materials into product in real time, using both instrument measurements and simple operator-performed tests.

### 4.3.1 Resin Plant In-Process Tests

The resin plant provides the critical intermediate  -  alkyd resin  -  to both the solvent-based and water-based plants.

**Acid Value (AV)  -  The Primary Quality Indicator**
$$\text{Acid Value} = \frac{V_{KOH} \times N_{KOH} \times 56.1}{W_{sample}}$$.
- $V_{KOH}$ = volume of KOH solution consumed (mL)
- $N_{KOH}$ = normality of KOH solution (typically 0.1N or 0.5N)
- $56.1$ = molar mass of KOH (g/mol)
- $W_{sample}$ = weight of resin sample (g)
**Why is acid value the primary indicator and not conversion or yield?**
**Viscosity  -  The Second In-Process Parameter**
**Non-Volatile Content (NVC)  -  Confirming Solvent Loading**
$$\text{NVC} \% = \frac{W_{after}}{W_{before}} \times 100$$.
**Colour  -  Gardner Scale**
1. Caramelisation of glycerol-based compounds at excessive temperatures
2. Iron contamination from corrosion of unprotected equipment (requires 316L SS or glass-lined reactors)
3. Oxidation of double bonds in drying oil chains at excessive holding temperatures
## 4.4 Finished Paint Quality Tests  -  The Full Test Suite

The quality tests performed on finished paint batches are more numerous and more diverse than in-process tests, because they must confirm not just the chemical composition of the paint but its performance in application  -  how it will behave when a painter opens the can and applies it to a surface.

### 4.4.1 Hegman Gauge (Fineness of Grind)  -  The Particle Size Test

The Hegman gauge is a precision-machined steel block with a wedge-shaped channel machined into its surface.

![Figure 4.1: Hegman Gauge Calibration Correlation](./assets/fig_3_1_hegman.png)
**Procedure:**
1. Place approximately 1 mL of paint at the deep end of the channel.
2. Draw the steel scraper blade at a uniform rate along the channel, perpendicular to the depth gradient.
3. Immediately inspect the surface under 45° lighting.
4. Record the Hegman value at which scratch marks or aggregates first appear in the film.
**Physical interpretation:** The scratch marks appear at the point in the channel where the gap depth equals the largest particle in the paint. The Hegman value at that point directly indicates the maximum particle size present.
| Hegman Value | Channel Depth | Equivalent Particle Size | Typical Paint Application |
|---|---|---|---|
| 0–2 | 50–100 µm | > 50 µm | Primers, rough textured coatings |
| 3–4 | 25–50 µm | 25–50 µm | House paints, flat emulsions |
| 5–6 | 10–25 µm | 10–25 µm | Semi-gloss paints, decorative enamels |
| 7–7.5 | 0–12 µm | < 12 µm | High-gloss paints, industrial finishes |
| 8 | 0 µm | < 3 µm | Automotive OEM, aerospace |
**Why Hegman and not laser diffraction?** Laser diffraction provides a complete particle size distribution (D10, D50, D90) with statistical rigour. But a laser diffractometer costs ₹15–20 lakh, requires specialised operation, and takes 10–15 minutes per sample. The Hegman gauge costs ₹5,000, requires no training, and gives a result in 60 seconds. For production QC, where a batch may need to go back to the bead mill for another pass, the Hegman gauge gives the operator the answer they need immediately. Laser diffraction is reserved for R&D formulation development.
### 4.4.2 Viscosity  -  Krebs-Stormer and Brookfield Methods

**Krebs-Stormer (KU  -  Krebs Units):**
The Krebs-Stormer viscometer measures the torque required to rotate a standard paddle at 200 RPM in the paint sample.

$$\text{Viscosity (KU)} \approx f(\text{Torque at 200 RPM, standard geometry})$$.
- Emulsion paints (decorative): 100–120 KU
- High-build emulsions: 110–130 KU
- Solvent-based alkyd paints: 70–90 KU
- Primers: 85–100 KU
**Why 200 RPM and not another speed?** The Krebs-Stormer was designed in the 1930s to simulate the shear rate experienced during brush application (approximately 1000–5000 s⁻¹), and 200 RPM with the specific paddle geometry produces a shear rate in that range. It is also high enough to be in the near-Newtonian region for most paint systems, giving reproducible results even for paints that exhibit yield stress at low shear.
**Brookfield Viscometer (cP  -  Centipoise):**
1. **Stormer behaviour at low shear** (settling resistance in the can)
2. **Application behaviour at medium shear** (levelling after application)
3. **Anti-sag behaviour at high shear** (resistance to running on vertical surfaces immediately after application)
### 4.4.3 Opacity / Hiding Power (Contrast Ratio Method)

Opacity is measured using the **contrast ratio** method, which evaluates how effectively a paint film conceals the background beneath it.

**Procedure (Leneta Chart Method):**
1. Apply a uniform film of paint (typically 100 µm wet film thickness using a draw-down bar) over a Leneta opacity chart  -  a card with alternating black and white sections.
2. Allow to dry completely (typically 4 hours at 25°C / 50% RH for emulsions; 16 hours for alkyd).
3. Measure the reflectance over the black area ($R_B$) and over the white area ($R_W$) using a spectrophotometer set to the Y (luminous reflectance) value.
4. Calculate: $CR = R_B / R_W$
| Paint Type | Minimum CR |
|---|---|
| Premium exterior emulsion | 0.98 |
| Economy interior emulsion | 0.93 |
| High gloss enamel | 0.96 |
| Primer undercoat | 0.85 |
| Putty | Not applicable (opacity by film thickness) |
**Why is TiO₂ used as the hiding agent, and why not other white pigments?**
| Pigment | Refractive Index | Hiding Power (relative to TiO₂ = 100) |
|---|---|---|
| Rutile TiO₂ | 2.73 | 100 |
| Anatase TiO₂ | 2.55 | 80 |
| Zinc oxide | 2.01 | 33 |
| Lithopone | 1.84 | 25 |
| Calcium carbonate | 1.58 | Near 0 (extender, not pigment) |
### 4.4.4 Gloss  -  60° Specular Reflectance

Gloss is measured using a **glossmeter** set to 60° geometry (the angle of incidence and reflection from the film surface is each 60° from vertical).

**Why is gloss affected by particle size, and why does the same formulation give different gloss depending on grind?**
1. **Binder-pigment interface roughness:** Pigment particles protrude above the binder surface as the film shrinks during curing. Particles smaller than approximately 1 µm are below the roughness scale and do not affect gloss. Particles above 5 µm create measurable gloss reduction.
2. **Cratering from CO₂ or solvent vapour escaping:** Controlled by the drying rate of the formulation.
3. **CPVC effects:** Above CPVC, binder is insufficient to fill all inter-particle voids; the surface becomes rough and matte even with fine particles.
### 4.4.5 Drying Time  -  Set-to-Touch, Tack-Free, Hard Dry

Three drying stages are defined for film formation:.

**Set-to-Touch:** The stage at which the paint film can be lightly touched without transfer to the finger. Measured by the **thumb twist test**  -  press the thumb to the film and twist; if no film tears, it has set to touch. Typically 30–60 minutes for alkyd enamels at 25°C.
**Tack-Free:** The stage at which the film is no longer sticky. Measured by placing a cotton ball on the film and inverting  -  if the cotton ball falls free without sticking, the film is tack-free. Typically 2–4 hours for alkyd enamels.
**Hard Dry (Through Dry):** The stage at which the film has developed sufficient mechanical strength for handling and overcoating. Measured by pressing a specific weight (500g) on a piece of tissue paper placed on the film  -  if no paper embossment remains, the film is hard dry. Typically 6–12 hours for alkyd enamels.
**Why does an alkyd enamel take 12 hours when a water-based paint takes 4 hours?**
### 4.4.6 Colour  -  CIE L*a*b* and Berger's Tintometric System

**The CIE L*a*b* Colour Space:**
All colour measurements at Rishra are expressed in the **CIE L\*a\*b\*** (CIELAB) colour space, which was designed to be perceptually uniform  -  equal numerical differences anywhere in the space should correspond to equal perceptual differences.

![Figure 4.2: CIELAB Colour Space Tolerance Envelope](./assets/fig_3_3_cielab.png)
- **L\*** (Lightness): 0 = perfect black, 100 = perfect white
- **a\*** (Red-Green axis): Positive = red, Negative = green
- **b\*** (Yellow-Blue axis): Positive = yellow, Negative = blue
**Colour difference (ΔE):**
$$\Delta E^*_{ab} = \sqrt{(\Delta L^*)^2 + (\Delta a^*)^2 + (\Delta b^*)^2}$$.
**The Berger Tintometric Colour Machine (TCM):**
1. A customer selects a colour from the digital shade card (Berger ColourNext or NXT range  -  over 2,000 shades available).
2. The shade card software translates the chosen shade to a **recipe**  -  the volumes of each colorant to be dispensed (e.g., 45 mL raw umber + 12 mL black + 3 mL violet, into 1 litre of white base).
3. The **colorant dispenser** (Corob or Fluid Management technology) delivers exact volumes using positive displacement pumps.
4. The can is shaken on a gyrorotary shaker (typically 60 seconds at 450 RPM) to homogenise the colorants into the base.
5. The resulting paint is measured on a spectrophotometer built into the machine to verify the colour before the customer leaves.
**Why use a spectrophotometer at the retail dispenser rather than just trusting the recipe?**
**Kubelka-Munk Theory  -  The Mathematics of Hiding Power**
$$\frac{K}{S} = \frac{(1 - R_\infty)^2}{2R_\infty}$$.
- K = absorption coefficient (related to pigment type and concentration)
- S = scattering coefficient (related to particle size and refractive index)
- R∞ = reflectance of an infinitely thick film (measured limit)
## 4.5 Putty Testing  -  The Specific Case of Surface Fill Materials

Wall putty (both cement-based and polymer-based) has different performance requirements from paint, and its QC suite differs accordingly.

### 4.5.1 Dry Film Thickness and Spreading Rate

Putty is applied at thicknesses of 0.5–2.0 mm, far thicker than paint films (75–150 µm).

$$\text{Spreading Rate} = \frac{10^6 \text{ mm}^2/\text{m}^2}{\text{WFT (mm)} \times 10^3 \text{ mm}^3/\text{L} \times \rho \text{ (g/L)}}$$.
### 4.5.2 Adhesion  -  Cross-Hatch and Pull-Off Tests

**Cross-hatch adhesion (ASTM D3359):** A lattice pattern of cuts (6×6 = 36 squares, 2 mm spacing) is made through the dried putty film to the substrate. A pressure-sensitive tape is applied over the cuts and removed at 180°. The percentage of squares remaining intact determines the adhesion class (0B to 5B, where 5B is no detachment).
**Pull-off adhesion (ASTM D4541):** A 20mm diameter dolly is bonded to the dried film surface. A hydraulic pull tester applies normal force until failure. The force at failure (in MPa) determines adhesion strength. Minimum specification for Berger Wall Putty: ≥ 0.3 MPa.
### 4.5.3 Crack Resistance  -  Flexibility Under Substrate Movement

Buildings flex due to thermal expansion and settlement.

## 4.6 What Happens When a Finished Batch Fails QC

A failed finished batch does not automatically mean disposal.

**Step 1: Root Cause Analysis**
- Raw material variation (incoming material was borderline but passed incoming inspection)
- Process deviation (temperature excursion, incorrect timing, wrong addition sequence)
- Equipment malfunction (clogged filter, worn bead mill beads causing oversize particles)
- Sampling / testing error (re-test before any other action)
**Step 2: Rework Assessment**
| Failure Type | Rework Option |
|---|---|
| Hegman too coarse (high particle size) | Return to bead mill for additional grinding pass |
| Viscosity too low | Reduce solvent in subsequent let-down calculation |
| Viscosity too high | Add measured quantity of solvent, re-test |
| Colour off-shade (ΔE < 3) | Add small measured quantity of tinting colorant, re-test |
| Colour off-shade (ΔE > 3) | Assess whether masstone or complete reformulation required |
| Opacity below spec | Increase TiO₂ loading in blending calculation for next batch |
| Drying time too slow (oxidative driers) | Add measured quantity of drier package, re-test |
**Step 3: Concession  -  Use in Downgraded Product**
- A formal concession document signed by the QC Manager and Production Manager
- A revised batch record reflecting the actual product produced
- Relabelling before despatch
**Step 4: Disposal**
## 4.7 Statistical Process Control (SPC)  -  Moving from Inspection to Prevention

The most sophisticated element of the Rishra quality system is the use of Statistical Process Control (SPC) charts to monitor key process parameters in real time and detect trends before they lead to out-of-specification results.

![Figure 4.3: X-Bar Control Chart for Alkyd Acid Value](./assets/fig_3_4_xbar.png)
### 4.7.1 X-bar/R Control Charts

For continuous numerical measurements (acid value, viscosity, NVC), the QC laboratory maintains **X-bar/R charts**  -  plots of the sample mean (X-bar) and sample range (R) over time.

1. Any single point outside the 3σ control limits → investigate immediately
2. Two consecutive points outside 2σ → early warning
3. Nine consecutive points on the same side of the centre line → process shift, re-qualify
**Why SPC and not simply specification limits?**
$$C_{pk} = \min\left(\frac{USL - \bar{X}}{3\sigma}, \frac{\bar{X} - LSL}{3\sigma}\right)$$.
*01 Hegman Grind*
*01 Inventory Levels*
*02 Viscosity Temp*
*03 Delta E Tracking*
*04 Opacity Loading*