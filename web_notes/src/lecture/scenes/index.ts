import type { ComponentType } from "react";
import { CoverScene, FreeToolsScene } from "./contentScenes";

export type SceneMeta = {
  id: string;
  chapter: string;
  label: string;
  Scene: ComponentType;
};

export const SCENES: SceneMeta[] = [
  { id: "cover", chapter: "Welcome", label: "Cover", Scene: CoverScene },
  { id: "free-tools", chapter: "Stack", label: "Three FREE tools", Scene: FreeToolsScene },
];
