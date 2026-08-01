/**
 * ReactorModel — Physically Grounded Thermal Model
 *
 * All parameters now have physical units and are variable.
 *
 * Energy balance: dT/dt = (Q_heat - Q_cool + Q_rxn) / (m * Cp)
 *
 * References:
 *   Walas, S.M., "Reaction Kinetics for Chemical Engineers" (1959)
 *   Perry's Chemical Engineers' Handbook, 9th Ed., Section 8
 */
class ReactorModel {
    /**
     * @param {object} config - Variable reactor parameters
     * @param {number} config.initialTemp - Initial reactor temperature (°C), default 225
     * @param {number} config.mass        - Reactor contents mass (kg), default 5000
     * @param {number} config.cp          - Specific heat capacity (J/kg·K), default 1900 (alkyd resin mix)
     * @param {number} config.jacketUA    - Overall jacket heat transfer coefficient × area (W/K), default 8000
     * @param {number} config.jacketTempCool - Coolant inlet temperature (°C), default 20
     * @param {number} config.jacketTempHeat - Heating media inlet temperature (°C), default 280 (thermic fluid)
     * @param {number} config.heatDisturbance - Reaction enthalpy disturbance (W), default -2000 (endothermic baseline)
     */
    constructor(config = {}) {
        this.temperature    = config.initialTemp    ?? 225.0;
        this.mass           = config.mass           ?? 5000;   // kg
        this.cp             = config.cp             ?? 1900;   // J/(kg·K) — typical alkyd/polyester
        this.jacketUA       = config.jacketUA       ?? 8000;   // W/K
        this.jacketTempCool = config.jacketTempCool ?? 20;     // °C chilled water
        this.jacketTempHeat = config.jacketTempHeat ?? 280;    // °C thermic fluid
        this.heatDisturbance = config.heatDisturbance ?? -2000; // W (small endothermic baseline)

        // Gaussian noise: models thermocouple measurement noise (sigma = 0.05°C typical)
        this.noiseSigma = 0.05;
    }

    setDisturbance(watts) {
        this.heatDisturbance = watts;
    }

    /** Box-Muller Gaussian noise for sensor simulation */
    _gaussianNoise() {
        const u1 = Math.random(), u2 = Math.random();
        return this.noiseSigma * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    }

    /**
     * Advance simulation by one fixed 100ms tick.
     *
     * @param {number} op - PID output, 0–100 (50 = equilibrium, no net valve flow)
     * @returns {number} New temperature in °C
     */
    tick(op) {
        const dt = 0.1; // 100ms fixed timestep

        // Jacket temperature: PID OP maps linearly between full cool and full heat
        // OP=0 → full cooling (jacketTempCool), OP=100 → full heating (jacketTempHeat)
        const jacketTemp = this.jacketTempCool + (op / 100) * (this.jacketTempHeat - this.jacketTempCool);

        // Heat exchange with jacket: Q = UA * (T_jacket - T_reactor)  [W]
        const Q_jacket = this.jacketUA * (jacketTemp - this.temperature);

        // Net power [W] = jacket exchange + reaction disturbance
        const Q_net = Q_jacket + this.heatDisturbance;

        // Euler step: dT = Q * dt / (m * Cp)
        const dT = (Q_net * dt) / (this.mass * this.cp);

        this.temperature += dT + this._gaussianNoise();

        return this.temperature;
    }

    /** Update model parameters dynamically without restarting the worker */
    reconfigure(config) {
        if (config.mass        !== undefined) this.mass           = config.mass;
        if (config.cp          !== undefined) this.cp             = config.cp;
        if (config.jacketUA    !== undefined) this.jacketUA       = config.jacketUA;
        if (config.jacketTempCool !== undefined) this.jacketTempCool = config.jacketTempCool;
        if (config.jacketTempHeat !== undefined) this.jacketTempHeat = config.jacketTempHeat;
    }
}

export default ReactorModel;
