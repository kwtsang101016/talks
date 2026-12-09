import { ConceptQuiz } from "../games/ConceptQuiz";
import { PVALUE_QUIZ } from "../games/pvalueQuiz";
import { LinearRegressionDemo } from "../interactives/LinearRegressionDemo";
import { WantToPlayGame } from "../interactives/WantToPlayGame";
import { SceneFrame } from "./shared";

export function LinearRegressionScene() {
  return (
    <SceneFrame kicker="GitHub demo · Interaction" title="Simulate a simple linear model">
      <LinearRegressionDemo />
    </SceneFrame>
  );
}

export function PValueQuizScene() {
  return (
    <ConceptQuiz
      quizId="pvalue"
      title="Concept check: p-values"
      questions={PVALUE_QUIZ}
      kicker="GitHub demo · MC game"
    />
  );
}

export function WantToPlayScene() {
  return <WantToPlayGame />;
}
