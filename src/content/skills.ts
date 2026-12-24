import type { SkillGroup } from "./types";

const yes = (name: string) => ({ name, confirmed: true });
/** Not shown on the site. Switch to yes(...) once you can discuss it in an interview. */
const notYet = (name: string) => ({ name, confirmed: false });

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    skills: [
      yes("C#"),
      yes("Object-Oriented Programming"),
      yes("Data Structures and Algorithms"),
      yes("SOLID Principles"),
      yes("Design Patterns"),
    ],
  },
  {
    title: "Unity development",
    skills: [
      yes("Gameplay Programming"),
      yes("Unity UI"),
      yes("ScriptableObject"),
      yes("Animation"),
      yes("Physics"),
      yes("Coroutine"),
      notYet("Input System"),
    ],
  },
  {
    title: "Game engineering",
    skills: [
      yes("System Architecture"),
      yes("Data-Driven Design"),
      yes("Object Pooling"),
      yes("Editor Scripting"),
      yes("Persistence"),
      notYet("Performance Profiling"),
    ],
  },
  {
    title: "Development tools",
    skills: [
      yes("Git"),
      yes("GitHub"),
      yes("SourceTree"),
      yes("AI-Assisted Development"),
      notYet("Unity Profiler"),
      notYet("Frame Debugger"),
    ],
  },
];
