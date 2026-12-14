import type { ComponentType } from "react";
import { CoverScene, FreeToolsScene } from "./contentScenes";
import { LinearRegressionScene, PValueQuizScene, WantToPlayScene } from "./demoScenes";
import {
  GithubSetupScene,
  IdeWorkModeScene,
  RenderIntroScene,
  RenderSetupScene,
  SheetSetupScene,
  SkillCreateScene,
  SkillSaveScene,
  SkillUseScene,
  UsageLogScene,
} from "./setupScenes";

export type SceneMeta = {
  id: string;
  chapter: string;
  label: string;
  Scene: ComponentType;
};

export const SCENES: SceneMeta[] = [
  { id: "cover", chapter: "Welcome", label: "Cover", Scene: CoverScene },
  { id: "free-tools", chapter: "Stack", label: "Three FREE tools", Scene: FreeToolsScene },
  { id: "linreg-demo", chapter: "GitHub", label: "Linear regression sim", Scene: LinearRegressionScene },
  { id: "quiz-pvalue", chapter: "GitHub", label: "MC: p-values", Scene: PValueQuizScene },
  { id: "dote-jigsaw", chapter: "GitHub", label: "I Want to Play a Game", Scene: WantToPlayScene },
  { id: "render-intro", chapter: "Render", label: "Realtime responses", Scene: RenderIntroScene },
  { id: "usage-log", chapter: "Sheet", label: "Usage log columns", Scene: UsageLogScene },
  { id: "ide-work", chapter: "Setup", label: "IDE / Work mode", Scene: IdeWorkModeScene },
  { id: "github-setup", chapter: "Setup", label: "GitHub account", Scene: GithubSetupScene },
  { id: "render-setup", chapter: "Setup", label: "Render account", Scene: RenderSetupScene },
  { id: "sheet-setup", chapter: "Setup", label: "Google Sheet logs", Scene: SheetSetupScene },
  { id: "skill-save", chapter: "Reuse", label: "Save the framework", Scene: SkillSaveScene },
  { id: "skill-create", chapter: "Reuse", label: "Create SKILL.md", Scene: SkillCreateScene },
  { id: "skill-use", chapter: "Reuse", label: "Use Skill next course", Scene: SkillUseScene },
];
