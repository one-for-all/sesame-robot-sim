import { initFiles, FileEntry } from "chimpanzee-ui";
import readme from "./assets/README.md";
import demo_ino from "./assets/sesame.ino";
import movement_sequences from "./assets/movement-sequences.h";

// The demo sketch: the project the page opens with, and the one the
// "New Project" button brings back
export const defaultProject: Record<string, FileEntry> = {
  "sesame.ino": { content: demo_ino, language: "cpp" },
  "movement-sequences.h": { content: movement_sequences, language: "cpp" },
  "README.md": { content: readme, language: "markdown" },
};

export function initProjectFiles() {
  initFiles(defaultProject);
}
