# Appendix D: Technical Specifications and Thermodynamic Derivations for Alkyd Resin Synthesis

### 1. Reactor Kinetic Modeling Parameters
The esterification reaction of phthalic anhydride and glycerol/pentaerythritol is modeled as a second-order reversible reaction. 
The rate equation is given by:
$$ -\frac{d[COOH]}{dt} = k [COOH][OH] - k' [Ester][H_2O] $$

In the presence of the xylene azeotrope, the water of reaction is continuously removed, driving the equilibrium to the right:
$$ -\frac{d[COOH]}{dt} \approx k [COOH][OH] $$

**Arrhenius Parameters for Typical Alkyd Synthesis:**
- Pre-exponential factor ($A$): $4.5 \times 10^8 \text{ L mol}^{-1} \text{ s}^{-1}$
- Activation Energy ($E_a$): $85.4 \text{ kJ mol}^{-1}$
- Operating Temperature ($T$): 220-240 °C (493.15-513.15 K)
- Universal Gas Constant ($R$): $8.314 \text{ J mol}^{-1} \text{ K}^{-1}$

The reaction rate constant $k$ at 230 °C is calculated as:
$$ k = A \exp\left(\frac{-E_a}{RT}\right) = 4.5 \times 10^8 \exp\left(\frac{-85400}{8.314 \times 503.15}\right) \approx 6.2 \times 10^{-1} \text{ L mol}^{-1} \text{ s}^{-1} $$

### 2. Heat Transfer in Limpet Coil Reactors
The 20 kL reactor utilizes half-pipe limpet coils for heating via thermic fluid (Dowtherm A). 

**Overall Heat Transfer Coefficient ($U$):**
$$ \frac{1}{U} = \frac{1}{h_i} + \frac{x_w}{k_w} + R_{fi} + R_{fo} + \frac{1}{h_o} $$

Where:
- $h_i$ (Inside film coefficient, agitated vessel): $850 \text{ W m}^{-2} \text{ K}^{-1}$
- $h_o$ (Outside film coefficient, thermic fluid in coil): $1200 \text{ W m}^{-2} \text{ K}^{-1}$
- $x_w$ (Wall thickness, 316L SS): $0.012 \text{ m}$
- $k_w$ (Thermal conductivity, 316L SS): $16.2 \text{ W m}^{-1} \text{ K}^{-1}$
- $R_{fi}$ (Inside fouling factor, resin): $0.0005 \text{ m}^2 \text{ K W}^{-1}$
- $R_{fo}$ (Outside fouling factor, thermic fluid): $0.0002 \text{ m}^2 \text{ K W}^{-1}$

Calculating $U$:
$$ \frac{1}{U} = \frac{1}{850} + \frac{0.012}{16.2} + 0.0005 + 0.0002 + \frac{1}{1200} = 0.001176 + 0.00074 + 0.0005 + 0.0002 + 0.000833 = 0.003449 $$
$$ U = 289.9 \text{ W m}^{-2} \text{ K}^{-1} $$

### 3. Vapor-Liquid Equilibrium (VLE) of Xylene-Water Azeotrope
The removal of water relies on the xylene-water azeotrope. Xylene and water are practically immiscible in the liquid phase.
The total pressure is the sum of the vapor pressures of the pure components:
$$ P_{total} = P_{xylene}^{sat}(T) + P_{water}^{sat}(T) $$
Using Antoine's Equation:
$$ \log_{10}(P^{sat}) = A - \frac{B}{T + C} $$
For Water (T in °C, P in mmHg): $A=8.07131, B=1730.63, C=233.426$
For o-Xylene: $A=6.99891, B=1474.679, C=213.686$

At the azeotropic boiling point (approx 94.5 °C):
$P_{water}^{sat}(94.5) \approx 627 \text{ mmHg}$
$P_{xylene}^{sat}(94.5) \approx 133 \text{ mmHg}$
$P_{total} = 760 \text{ mmHg}$ (1 atm).

The molar ratio of water to xylene in the vapor phase is:
$$ \frac{y_{water}}{y_{xylene}} = \frac{627}{133} = 4.71 $$
Mass ratio = $(4.71 \times 18) / (1 \times 106) = 0.8$.
For every 1 kg of xylene refluxed, 0.8 kg of water is removed.

### 4. Standard Operating Procedure (SOP) for Alkyd Synthesis
1. Purge reactor with $N_2$ to oxygen concentration < 2%.
2. Charge fatty acids/oils and heat to 150 °C under agitation (60 RPM).
3. Add Pentaerythritol and catalyst (Lithium Hydroxide).
4. Raise temperature to 230 °C. Maintain for 2 hours for alcoholysis.
5. Cool to 180 °C. Charge Phthalic Anhydride and Xylene (reflux solvent).
6. Raise temperature to 220 °C. Begin azeotropic distillation.
7. Monitor Acid Value (AV) every 30 minutes. 
8. When AV < 10 mg KOH/g, commence cooling to 140 °C.
9. Drop batch into let-down tank containing chilled Mineral Turpentine Oil (MTO) under high-speed agitation.
