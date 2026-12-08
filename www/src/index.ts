// Import shared CSS
import "chimpanzee-ui/css";

import {
  initSimulator,
  getSimulator,
  setPowerOnPose,
  reset_simulator,
} from "./sim";
import { initProjectFiles, defaultProject } from "./files";
import {
  createSerialMonitorPanel,
  setupResize,
  updateUIforMode,
  createMotionButton,
  setupEditor,
  openFile,
  inoFileName,
  setupExplorerToggle,
  setupDownload,
  setupCompile,
  compileServiceFor,
  setupResetButton,
  setupModeToggleButton,
  setupProjectDialog,
  setupUpload,
  isPhoneUA,
} from "chimpanzee-ui";
import default_ino_bin_buffer from "./assets/sesame.ino.bin";
import default_symbols from "./assets/symbols.txt";

if (isPhoneUA()) {
  document.getElementById("explorer")?.classList.add("hidden");
  document.getElementById("editorContainer")!.style.flex = `0 0 10px`;
}

updateUIforMode();
setupResize();

initSimulator();
const panel = createSerialMonitorPanel({ getSimulator });

initProjectFiles();
setupEditor();
openFile(inoFileName());
setupExplorerToggle();
setupUpload();
setupDownload("sesame_project.zip");
setupProjectDialog({
  defaultProject,
  defaultProjectEntryFile: "sesame.ino",
  // .h extension so arduino-cli treats it as a sketch source when compiling
  newFileName: "untitled.h",
});

// Sesame builds against arduino-esp32 3.x, so not on the v2.0.12 service
// Bittle and Quaddle use: localhost uses the local container on :8081
// (esp32-compiler/arduino-esp32), anything else its production service
setupCompile({
  apiBaseUrl:
    compileServiceFor({ localhost: "http://localhost:8081" }) ??
    "https://esp32-compile-api-452188812531.us-central1.run.app",
  onCompiled: reset_simulator,
});

// Reset goes back to the power-on pose and the built-in demo firmware
const default_ino_bin = new Uint8Array(default_ino_bin_buffer);
setupResetButton({ getSimulator }, (hybrid) => {
  setPowerOnPose(hybrid);
  hybrid.reboot_esp32_controller?.(0, default_ino_bin, default_symbols);
});
setupModeToggleButton();

const motions = [
  { payload: "rn wf", label: "Walk" },
  { payload: "rn wb", label: "Backward" },
  { payload: "rn tl", label: "Turn Left" },
  { payload: "rn tr", label: "Turn Right" },
  { payload: "rn rs", label: "Rest" },
  { payload: "rn st", label: "Stand" },
  { payload: "rn wv", label: "Wave" },
  { payload: "rn dn", label: "Dance" },
  { payload: "rn sw", label: "Swim" },
  { payload: "rn pt", label: "Point" },
  { payload: "rn pu", label: "Pushup" },
  { payload: "rn bw", label: "Bow" },
  { payload: "rn ct", label: "Cute" },
  { payload: "rn fk", label: "Freaky" },
  { payload: "rn wm", label: "Worm" },
  { payload: "rn sk", label: "Shake" },
  { payload: "rn sg", label: "Shrug" },
  { payload: "rn dd", label: "Dead" },
  { payload: "rn cb", label: "Crab" },
];
for (const { payload, label } of motions) {
  createMotionButton({ getSimulator }, payload, label);
}
