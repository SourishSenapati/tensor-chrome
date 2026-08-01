import PIDController from './PIDController.js';
import ReactorModel from './ReactorModel.js';

let pid;
let reactor;
let timer;
let isRunning = false;

// Default configuration — all values reconfigurable at runtime via SET_CONFIG message
let config = {
    sp: 225.0,
    mass: 5000,
    cp: 1900,
    jacketUA: 8000,
    jacketTempCool: 20,
    jacketTempHeat: 280,
};

self.onmessage = function(e) {
    const { type, payload } = e.data;

    switch(type) {
        case 'INIT':
            pid     = new PIDController(15.0, 0.5, 5.0);
            reactor = new ReactorModel({
                initialTemp:    config.sp,
                mass:           config.mass,
                cp:             config.cp,
                jacketUA:       config.jacketUA,
                jacketTempCool: config.jacketTempCool,
                jacketTempHeat: config.jacketTempHeat,
            });
            break;

        case 'START':
            if (!isRunning) {
                isRunning = true;
                timer = setInterval(simulateTick, 100);
            }
            break;

        case 'STOP':
            isRunning = false;
            clearInterval(timer);
            break;

        case 'SET_PHASE':
            // Disturbance now in Watts (physical units)
            reactor.setDisturbance(payload.disturbance);
            break;

        case 'SET_SP':
            config.sp = payload.sp;
            break;

        case 'SET_PID':
            // Live PID tuning
            if (pid) {
                pid.Kp = payload.kp ?? pid.Kp;
                pid.Ki = payload.ki ?? pid.Ki;
                pid.Kd = payload.kd ?? pid.Kd;
            }
            break;

        case 'SET_CONFIG':
            // Update reactor physical parameters at runtime
            config = { ...config, ...payload };
            if (reactor) reactor.reconfigure(payload);
            break;
    }
};

function simulateTick() {
    if (!pid || !reactor) return;

    const currentTemp = reactor.temperature;
    const op          = pid.compute(config.sp, currentTemp);
    const newTemp     = reactor.tick(op);

    self.postMessage({
        type: 'STATE_UPDATE',
        payload: {
            pv: newTemp,
            op: op,
            sp: config.sp,
            heatDisturbance_W: reactor.heatDisturbance,
        }
    });
}
