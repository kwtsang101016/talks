import { ConceptQuiz } from "../games/ConceptQuiz";
import { PVALUE_QUIZ, PVALUE_QUIZ_INTRO } from "../games/pvalueQuiz";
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
      intro={PVALUE_QUIZ_INTRO}
      questions={PVALUE_QUIZ}
      kicker="GitHub demo · MC game"
    />
  );
}

export function WantToPlayScene() {
  return (
    <SceneFrame kicker="GitHub demo · In-class exercise" title="I Want to Play a Game">
      <p style={{ margin: "12px 0 16px", maxWidth: 860, lineHeight: 1.5 }}>
        From DOTE2011: a Halloween confidence-interval exercise with an AI-generated speaking character — still just
        static files on GitHub Pages.
      </p>
      <WantToPlayGame />
    </SceneFrame>
  );
}
