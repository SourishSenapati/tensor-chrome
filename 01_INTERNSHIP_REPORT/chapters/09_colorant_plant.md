# Chapter 9: Colorant Plant — Colour Science, Tinting Machines, and Industrial Colour Matching

## 9.1 Introduction — Why Colour Is an Engineering Problem

The human eye can distinguish approximately 10 million distinct colours. A commercial paint company offering a "2,000-shade palette" is providing the consumer with a selection from this vast perceptual space. Behind each of those 2,000 shades lies a precise engineering problem: how to consistently, reproducibly, and economically produce a specific perceptual experience in paint form, while satisfying requirements for durability, opacity, sheen, and chemical stability.

At Berger Paints, the colorant plant is the facility that produces the concentrated colorant dispersions — the "inks" — that are blended at point-of-sale into white base paints by the tinting machine to produce any of the available shades. Understanding this system requires simultaneous knowledge of colorimetry (the science of colour measurement), physical chemistry (pigment dispersion), and industrial control systems (the tinting machine).

---

## 9.2 The Physics of Colour — Why Paint Has Colour at All

### 9.2.1 Reflection, Absorption, and the CIE Colour System

An object appears coloured because it selectively absorbs some wavelengths of light and reflects others. When white light (containing all visible wavelengths, 380–700 nm) strikes a paint surface, the pigment absorbs specific wavelengths; the remaining reflected wavelengths are integrated by the three types of cone receptors in the human eye (L, M, S cones, responding to red, green, and blue respectively) into a perceived colour.

The **CIE 1931 Standard Observer** (Commission Internationale de l'Éclairage) defines the mathematical relationship between the spectral reflectance curve of a surface and the perceived colour. Three **tristimulus values (X, Y, Z)** are calculated by integrating the reflectance spectrum against the CIE colour matching functions:

$$X = \int_{380}^{700} R(\lambda) \cdot I(\lambda) \cdot \bar{x}(\lambda) \, d\lambda$$
$$Y = \int_{380}^{700} R(\lambda) \cdot I(\lambda) \cdot \bar{y}(\lambda) \, d\lambda$$
$$Z = \int_{380}^{700} R(\lambda) \cdot I(\lambda) \cdot \bar{z}(\lambda) \, d\lambda$$

Where $R(\lambda)$ is the reflectance at wavelength λ, $I(\lambda)$ is the illuminant spectral power, and $\bar{x}$, $\bar{y}$, $\bar{z}$ are the CIE colour matching functions.

These are then converted to the **CIELAB colour space**:

$$L^* = 116\left(\frac{Y}{Y_n}\right)^{1/3} - 16 \quad \text{(for } Y/Y_n > 0.008856\text{)}$$
$$a^* = 500\left[\left(\frac{X}{X_n}\right)^{1/3} - \left(\frac{Y}{Y_n}\right)^{1/3}\right]$$
$$b^* = 200\left[\left(\frac{Y}{Y_n}\right)^{1/3} - \left(\frac{Z}{Z_n}\right)^{1/3}\right]$$

Where ($X_n$, $Y_n$, $Z_n$) are the tristimulus values of the reference white (D65 illuminant standard daylight, 6500K colour temperature).

**Why D65 and not actual sunlight or fluorescent light?**

Perceived colour changes with the illuminant — a paint that looks identical under one light source may look different under another (a phenomenon called **metamerism**). D65 was chosen by CIE as a standard reference because it approximates average northern daylight in Europe, the most common interior lighting condition for which decorative paints are designed. However, paint specifications in India often also require evaluation under **illuminant A** (tungsten filament, 2856K) and **TL84** (cool fluorescent) to ensure the colour is acceptable under Indian interior lighting conditions which are frequently fluorescent or LED.

### 9.2.2 Metamerism — The Engineering Nightmare of Colour Matching

Metamerism occurs when two paint samples match under one illuminant but differ under another. This happens when the samples have different spectral reflectance curves (different pigment combinations) that happen to produce the same tristimulus values under the reference illuminant but different values under other illuminants.

**Metamerism Index (MI):**
The metamerism index quantifies how different two samples appear under a test illuminant compared to a reference illuminant. For the Rishra colorant plant, the maximum acceptable MI is:

$$MI_{A vs D65} = \Delta E^*_{ab,\text{IllumA}} \leq 1.5$$

A higher MI indicates that the matching pigment combination being used in the batch production does not match the pigment combination in the standard (which may have used different raw material lots or even different pigment types).

**Practical consequence:** A customer buys a colour for a living room under fluorescent shop lighting. At home under incandescent light, the colour looks different. This is metamerism, and it is a leading cause of customer complaints. The Berger tinting system database is calibrated using spectral data, not just tristimulus values, to minimise metamerism across illuminants.

### 9.2.3 Tinting Strength — The Colorimetric Power of a Pigment

**Tinting strength** (also called **tint strength**) is a measure of how intensely a colorant affects the colour of a white base paint when blended into it. A high-tinting-strength colorant means less volume is needed to achieve the target shade, which is directly relevant to the economics of the tinting machine.

The Kubelka-Munk theory gives the relationship between concentration and colour:

$$\frac{K}{S} = \frac{(1 - R)^2}{2R}$$

For a mixture of pigments in white base:

$$\frac{K_{mix}}{S_{mix}} = \sum_{i} c_i \cdot \frac{K_i}{S_i}$$

Where $c_i$ is the concentration of each component and $(K_i/S_i)$ is its Kubelka-Munk ratio at the wavelength of interest.

**Tinting strength (TS)** is measured as the **reflectance at the wavelength of maximum absorption** of the colorant when blended at a standard concentration into white base:

$$TS = \frac{(K/S)_{sample}}{(K/S)_{standard}} \times 100$$

A TS of 95 means the lot being tested has 95% of the colour-generating power of the reference standard. Batches with TS < 90 require more colorant volume to achieve the target shade, which causes the tinting machine recipe to be invalid.

**Specific tinting strengths of key colorants used at Rishra:**

| Colorant | Type | Relative Tinting Strength | Key Wavelength (nm) |
|---|---|---|---|
| Phthalocyanine Blue (PB15:3) | Organic | 500–700 | 620–680 |
| Phthalocyanine Green (PG7) | Organic | 400–600 | 520–580 |
| Dioxazine Violet (PV23) | Organic | 700–900 | 550–600 |
| Carbon Black (PBk7) | Inorganic | 200–400 (per % wt) | All wavelengths |
| Iron Oxide Yellow (PY42) | Inorganic | 100 (reference) | 400–430 |
| Iron Oxide Red (PR101) | Inorganic | 120–180 | 450–500 |
| Iron Oxide Black (PBk11) | Inorganic | 150–200 | All wavelengths |
| Quinacridone Magenta (PR122) | Organic | 600–800 | 520–560 |

Note that organic pigments (phthalocyanines, dioxazines) have much higher tinting strength than inorganic iron oxides — a 0.5% addition of Phthalocyanine Blue produces the same colour change as 3–4% iron oxide yellow. This is why organic colorants are used at very low dose (< 2% of total colorant volume) and inorganic colorants at higher doses.

---

## 9.3 Colorant Dispersion Manufacturing — What the Colorant Plant Produces

The colorant plant at Rishra produces **concentrated colorant dispersions** — stable, fluid suspensions of pigment in a liquid carrier, at pigment concentrations of 40–70% by weight (compared to finished paint at 10–25% by weight). These dispersions must be:

1. **Stable:** No settling, gelling, or phase separation over 12 months of storage
2. **Fluid:** Pumpable and dispensable through the small-bore tubing of the tinting machine (viscosity < 500 cP at high shear)
3. **Compatible:** Miscible with both water-based and solvent-based base paints without flocculation or compatibility issues
4. **Reproducible:** Lot-to-lot tinting strength variation < 5%

### 9.3.1 Universal Colorants — Why Not Separate Water-Based and Solvent-Based

Berger's retail tinting system uses **universal colorants** — formulations that are compatible with both water-based (acrylic) and solvent-based (alkyd) base paints in the same dispenser. This is a significant formulation challenge because a water-based colorant (using surfactant-dispersed pigment in water) would separate from an alkyd base paint (a hydrocarbon system), while a solvent-based colorant would not be stable in a water-based base.

**The universal colorant solution:**

Universal colorants use a **non-ionic surfactant system** (typically ethoxylated fatty alcohols or polyethylene glycol-based dispersants) combined with a combination of water and a polar organic co-solvent (such as propylene glycol or glycerol). This creates a formulation that is:

- Miscible with water-based systems (because of the water and non-ionic surfactants)
- Miscible with alkyd systems (because of the polar organic co-solvent, which partitions into the binder phase)
- Stable on its own (because the non-ionic surfactant stabilises the pigment against flocculation)

**Why not simply use two sets of colorants (one water-based, one solvent-based)?**

A retail tinting machine with 16 colorant positions would need to stock 32 colorants (16 water-based + 16 solvent-based) and would require the store operator to select the correct set depending on the base paint being tinted. Human error in this selection would cause compatibility failures (the paint would flocculate or separate immediately after dispensing). Universal colorants eliminate this source of error at the cost of more complex formulation. The economics are strongly in favour of universal colorants for retail applications.

### 9.3.2 Pigment Dispersion — HSD Pre-Mix and Bead Mill Finishing

The manufacturing process for colorant dispersions follows the same two-stage principle as paint manufacturing, but with much more stringent fineness requirements (Hegman ≥ 7.0, corresponding to particles < 12 µm) because colorants are used in small volumes in low-viscosity base paints where coarse particles are visible as specks.

**Pre-mix with HSD:**

The pre-mix stage wets the dry pigment powder with the liquid carrier (surfactant solution) using a high-speed disperser at 1,400 RPM. The objective is complete wetting — every pigment surface must be coated with a surfactant monolayer before the bead mill processes the material. Unwetted pigment entering the bead mill causes **dry grinding** — the beads break agglomerates but the fragments re-agglomerate immediately because there is no dispersant stabilising the new surface.

Pre-mix is typically run for 20–30 minutes (monitored by the viscosity drop — as wetting progresses, the paste becomes less resistant to flow).

**Bead mill finishing:**

After pre-mix, the paste is processed in a **horizontal bead mill** loaded with zirconia grinding media (0.6–0.8 mm diameter beads for fine organic pigments; 1.0–1.2 mm for coarse inorganic iron oxides).

**Why zirconia beads and not glass or steel?**

| Bead Material | Density (g/cm³) | Hardness | Suitability for Colorants |
|---|---|---|---|
| Glass (soda-lime) | 2.5 | Mohs 5–6 | Poor — contamination from glass ion leaching into high-pH colorants |
| Steel | 7.8 | Mohs 5–6 | Poor — iron contamination causes colour shift in blue/green pigments |
| Yttria-stabilised Zirconia | 6.0 | Mohs 8.5 | Excellent — inert, high density, low wear |
| Alumina | 3.7 | Mohs 8.5 | Good — lighter than zirconia, lower impact energy |

The high density of zirconia (6.0 g/cm³) means each bead carries more momentum at the same linear velocity, delivering more energy per impact event. For difficult-to-disperse organic pigments (phthalocyanine pigments have a tenacious crystal structure), the higher bead density translates directly to shorter mill residence times and thus higher throughput.

**Bead wear and contamination control:** Zirconia beads wear at approximately 0.05% per hour of operation. The wear particles (ZrO₂) are white and add no colour to most pigment systems, but they do increase the D50 of the dispersion over time as fresh beads are worn to smaller sizes. The bead charge is screened monthly and beads below the minimum acceptable size (50% of initial diameter) are replaced.

### 9.3.3 Residence Time Distribution and Fineness Target

The target particle size for colorant dispersions is D90 < 5 µm (measured by laser diffraction), or Hegman ≥ 7.5. The pass number through the bead mill is determined by measuring the Hegman at 15-minute intervals after the first pass:

**Decision rule:**
- Hegman ≥ 7.5 after Pass 1: Product is finished; transfer to holding tank
- Hegman 6.5–7.5 after Pass 1: One additional pass through the mill
- Hegman < 6.5 after Pass 1: Check pre-mix quality; likely wetting failure; return to HSD for 15 minutes

**Why not just run every batch through the mill for 3 passes regardless?**

Over-milling can cause **viscosity build** — as particle size decreases below 200 nm, the surface area increases dramatically, requiring more dispersant to stabilise the new surface. If dispersant is exhausted, the colorant begins to flocculate (thicken). Additionally, each pass through the mill increases the energy input and costs electricity. The minimum number of passes needed to achieve the target Hegman is the correct operating approach.

---

## 9.4 The Tinting Machine — Industrial Colour Mixing at Point of Sale

### 9.4.1 Machine Architecture — Corob / Fluid Management Systems

Berger's authorized tinting machines at dealer outlets use either **Corob** (a Finnish company) or **Fluid Management** (USA) dispensing systems. Both use the same fundamental principle: positive displacement pumps dispense precise volumes of each colorant into the can, controlled by a computer that reads the formula database.

**Key components:**

1. **Colorant Canisters (16 positions):** Each canister holds 3–5 litres of colorant dispersion. The colorant is drawn through tubing to the dispensing valve.

2. **Positive Displacement Pump:** A gear pump or piston pump that delivers precise volumes, typically ±0.1 mL per dispense at the minimum dose. This precision is critical because small-dose colorants (phthalocyanine blue, carbon black) are dispensed in quantities as small as 0.5–2 mL per litre of base paint.

3. **Nozzle / Dosing Head:** The dispensing nozzle can be cleaned between base paint changes. Anti-drip valves prevent colorant from dripping between dispenses (a single drop of phthalocyanine blue in a white base would cause a visible colour shift).

4. **Base Paint Module:** The base paint (white or medium base) is placed under the dosing head on a weigh scale or in a holding bracket.

5. **Control Computer / Touchscreen:** The software contains the complete tinting formulation database (all shades in all base types). The dealer selects: brand, shade, product name (emulsion/enamel/etc.), volume (1L/4L/10L/20L). The system calculates the required colorant volumes and commands the dispensers.

6. **In-can Spectrophotometer (premium models):** After dispensing, the can is placed under a built-in spectrophotometer that measures the reflectance of the mixed paint before the lid is sealed. If the colour is outside ΔE 1.0 from the standard, the system flags the discrepancy and asks the operator to confirm.

**Why 16 colorant positions and not 8 or 32?**

8 colorants cannot reproduce the full gamut of commercially demanded shades — in particular, strong saturated colours (deep blues, vivid greens, intense reds) require mixtures of 3 or more colorants that individually can produce strong chromatic contributions. 32 colorants would increase machine size, cost, and colorant lot tracking complexity without meaningfully expanding the gamut beyond what 16 can achieve, because most additional colorants would be redundant with existing ones (a slight shift in hue that can be achieved by adjusting ratios of existing colorants).

The 16-position standard uses:
- 1 Carbon Black (for deep shades and grey tones)
- 1 White (TiO₂ dispersion, for de-saturating without reducing depth)
- 2 Iron Oxide Yellow + Red (warm earth tones)
- 1 Iron Oxide Brown / Raw Sienna
- 2–3 Iron Oxide Red varieties (different hue angles)
- 1 Phthalocyanine Blue (PB15:3)
- 1 Phthalocyanine Green (PG7)
- 1 Dioxazine Violet (PV23)
- 1 Quinacridone Red/Magenta (PR122)
- 1 Organic Yellow (PY74 or PY83)
- Remaining positions: Fast Blue, Chromium Oxide Green, specialty organic

### 9.4.2 Colour Formula Development — From Sample to Recipe

When a customer brings a colour sample (a swatch, a chip, or even a painted wall photograph) and asks Berger to match it, the process involves:

**Step 1: Spectrophotometric measurement**

The sample is measured on a **spectrophotometer with integrating sphere** (such as the X-Rite Ci7600). The integrating sphere captures diffuse (scattered) reflectance by coating the sphere interior with a Lambertian reflector (barium sulphate) and illuminating the sample from multiple directions. This gives the spectral reflectance curve R(λ) across 31 bands (at 10 nm intervals from 400 to 700 nm).

**Why an integrating sphere and not directional illumination?**

Directional illumination would measure the reflectance only in the specular direction, which includes a gloss component that varies with surface texture. The integrating sphere (in d/8° geometry: diffuse illumination, 8° detection angle) measures the diffuse reflectance that is characteristic of the pigment content alone, independent of surface texture and gloss. This is essential for matching paint samples that may have different glosses than the target.

**Step 2: Kubelka-Munk calculation**

The spectral matching software (Berger uses **Datacolor MATCH PIGMENT** or equivalent) converts the measured R(λ) to K/S values at each wavelength using the Kubelka-Munk equation. It then solves a system of equations to find the concentrations of each colorant from the available set that will produce the target K/S values across all 31 wavelength bands simultaneously.

This is an optimisation problem: minimise the weighted sum of squared differences between target and predicted K/S values, subject to the constraint that all colorant concentrations are non-negative:

$$\min \sum_{\lambda=400}^{700} w(\lambda) \left[\frac{K_{target}(\lambda)}{S_{target}(\lambda)} - \sum_i c_i \frac{K_i(\lambda)}{S_i(\lambda)}\right]^2$$

The weighting function $w(\lambda)$ is typically set to give higher weight to wavelengths near the visual peak sensitivity (550 nm) and lower weight at the extremes of the visible spectrum where the eye is less sensitive.

**Step 3: Formulation trial and adjustment**

The software outputs a starting recipe. A small laboratory trial is made (typically 100 mL) using the colorant dispenser, mixed into the base paint. The resulting paint is drawn down on an opacity chart and measured on the spectrophotometer. The software compares the measured result to the target and recalculates an adjusted recipe to correct any residual colour difference. Typically 2–3 iterations are required to achieve ΔE < 1.0.

**Step 4: Metamerism evaluation**

The accepted formulation is evaluated under multiple illuminants (D65, A, TL84) to verify that the metamerism index is acceptable (MI < 1.5 under all standard illuminants). If the metamerism is high, the software is asked to find an alternative formulation using different pigment combinations that produce a better spectral match (and therefore lower metamerism) at the cost of potentially needing more colorants or a slightly higher total colorant loading.

---

## 9.5 The Complete Berger Shade Library — Structure and Engineering

Berger's ColourNext palette (current generation) contains 2,014 shades organised into 18 colour families (Deep Reds, Warm Yellows, Neutral Whites, etc.). Each shade is defined by:

1. **Spectral reflectance data** (31-point curve) for each base paint system (interior emulsion, exterior emulsion, enamel, wood finish)
2. **Formulation recipe** for each base type and container size (1L, 4L, 10L, 20L)
3. **Tolerance limits** (acceptable ΔE range for production matching — typically ΔE < 1.5 for premium shades, ΔE < 2.5 for economy shades)
4. **Metamerism flag** (shades with known metameric behaviour are flagged in the database for careful monitoring)

**Why 2,014 shades and not, say, 5,000?**

Perceptual uniformity in CIELAB means that shades separated by less than ΔE = 1.0 are imperceptible to most consumers. The 2,014-shade palette is spaced at approximately ΔE 2–4 intervals across the colour space, ensuring adjacent shades are visually distinguishable while the total inventory of colorant formulations remains manageable. A 5,000-shade palette would have many shades that consumers could not reliably tell apart and would significantly increase the cost and complexity of formula maintenance.

---

## 9.6 TSD vs HSD in Colorant Manufacturing — The Specific Case

In the colorant plant, the choice between a **Triple Shaft Disperser (TSD)** and a **High-Speed Dissolver (HSD)** is made differently than in the main paint plant.

**For carbon black and iron oxide colorants (high pigment concentration, 50–70% wt):**

A TSD is preferred because:
- The paste at 50–70% pigment loading is extremely viscous (> 50,000 cP). The single shaft of an HSD cannot generate adequate flow at this viscosity — the impeller stalls or the shaft deflects.
- The TSD's central high-speed disperser, surrounding anchor agitator, and optional scrapers working simultaneously keep the high-viscosity paste in motion throughout the vessel, preventing dead zones.

**Starting at 600 RPM and not 1,400 RPM from the beginning:**

When the colorant paste is at high viscosity and low temperature (initial charging), the power demand at 1,400 RPM would be:

$$P = N_P \times \rho \times N^3 \times D^5$$

Where $N_P$ (Power number) for a Cowles impeller in high-viscosity paste is approximately 3.0–5.0. For a 500 mm blade at 1,400 RPM (23.3 rev/s), $\rho$ = 1600 kg/m³:

$$P \approx 4.0 \times 1600 \times 23.3^3 \times 0.5^5 \approx 4.0 \times 1600 \times 12,649 \times 0.03125 \approx 2.5 \text{ MW}$$

This is approximately 40× the motor rated power of a typical TSD (typically 55–75 kW for a 5,000 L vessel). Starting at full speed would immediately trip the motor overload protection, damage the mechanical seal, and potentially snap the shaft.

At 600 RPM:
$$P \approx 4.0 \times 1600 \times 10^3 \times 0.03125 \approx 2,000 \text{ W} = 2 \text{ kW}$$

This is comfortably within motor capacity. As the paste viscosity drops during wetting and dispersion (a 10–30× viscosity reduction is typical over 20–30 minutes), the speed can be progressively ramped up, always keeping the power draw within the motor's rated output.

---

*Associated Diagrams: Figure 9.1 (CIE L*a*b* colour space 3D rendering), Figure 9.2 (Metamerism — spectral reflectance curves under different illuminants), Figure 9.3 (Tinting machine schematic — all components), Figure 9.4 (Dispenser calibration curve — delivered volume vs. recipe volume)*
