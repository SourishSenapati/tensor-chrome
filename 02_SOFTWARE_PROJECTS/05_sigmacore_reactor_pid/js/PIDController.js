/**
 * Discrete-time PID Controller
 * Math-only, DOM-independent.
 */
class PIDController {
    constructor(kp, ki, kd, outputMin = 0, outputMax = 100, equilibrium = 50) {
        this.kp = kp;
        this.ki = ki;
        this.kd = kd;
        this.outputMin = outputMin;
        this.outputMax = outputMax;
        this.equilibrium = equilibrium;

        this.errSum = 0;
        this.lastErr = 0;
        this.integralLimit = 20; // Anti-windup clamping
    }

    compute(setpoint, processValue) {
        const error = setpoint - processValue;
        
        // Proportional
        const P = this.kp * error;
        
        // Integral with anti-windup
        this.errSum += error;
        if (this.errSum > this.integralLimit) this.errSum = this.integralLimit;
        if (this.errSum < -this.integralLimit) this.errSum = -this.integralLimit;
        const I = this.ki * this.errSum;
        
        // Derivative
        const dErr = error - this.lastErr;
        const D = this.kd * dErr;
        this.lastErr = error;
        
        // Compute output
        let output = this.equilibrium + P + I + D;
        
        // Clamp output
        if (output > this.outputMax) output = this.outputMax;
        if (output < this.outputMin) output = this.outputMin;
        
        return output;
    }

    reset() {
        this.errSum = 0;
        this.lastErr = 0;
    }
}

export default PIDController;
