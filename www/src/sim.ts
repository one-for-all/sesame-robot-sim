import { createSesame } from "sesame";
import { Simulator } from "gorilla-physics-ui";
import type { SimulatorHybrid } from "chimpanzee-ui";

let _simulator: Simulator | null = null;
let setReady!: (sim: Simulator) => void;
const simulatorReady = new Promise<Simulator>((resolve) => (setReady = resolve));

export function initSimulator() {
  let interfaceSimulator = null;
  let simulator = new Simulator(interfaceSimulator);

  createSesame().then((state) => {
    simulator.addHybrid(state);
    simulator.updateHybrid();

    let cameraPosition = {
      eye: { x: -0.5, y: 0.0, z: 0.1 },
      target: { x: 0.0, y: 0, z: 0 },
    };
    simulator.graphics.lookAt(cameraPosition);

    simulator.run(70, 0); // 10

    setSimulator(simulator);

    setInterval(() => {
      const realtimeRatio = document.getElementById("realtimeRatio");
      realtimeRatio.innerHTML =
        "realtime rate: " + simulator.realtimeRatio.toFixed(2);
    }, 500);

    const loadingUI = document.getElementById("loading");
    if (loadingUI) {
      loadingUI.remove();
    }
  });
}

function setSimulator(sim: Simulator) {
  _simulator = sim;
  setReady(sim);
}

export function getSimulator(): Simulator | null {
  return _simulator;
}

// The pose the robot powers on in
export function setPowerOnPose(hybrid: SimulatorHybrid) {
  const targets = [135, 45, 45, 135, 0, 180, 0, 180];
  for (let i = 0; i < targets.length; i++) {
    hybrid.set_joint_q?.(i + 1, targets[i] * (Math.PI / 180)); // skip first floating joint
  }
}

/// Reset the simulator and run a freshly compiled sketch, once the simulator
/// has loaded: a compile can finish before it has
export async function reset_simulator(ino_bin: Uint8Array, symbols: string) {
  const simulator = await simulatorReady;
  simulator.hybrid.reset();
  setPowerOnPose(simulator.hybrid);
  simulator.hybrid.reboot_esp32_controller(0, ino_bin, symbols);
}
