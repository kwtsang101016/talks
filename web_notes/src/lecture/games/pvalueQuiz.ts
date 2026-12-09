import type { QuizQuestion } from "./quizOrder";

const r = String.raw;

/** Curated from STA2002 Hypothesis Testing · concept check: p-values. */
export const PVALUE_QUIZ_INTRO =
  "From STA2002 Hypothesis Testing. Answer each question, read the explanation, then move on.";

export const PVALUE_QUIZ: QuizQuestion[] = [
  {
    id: "definition",
    prompt: r`Which statement defines the $p$-value?`,
    choices: [
      {
        text: r`The probability, computed assuming $H_0$ is true, of a test statistic at least as extreme as the one observed (in the direction of $H_1$).`,
      },
      {
        text: r`The probability that $H_0$ is true, given the data.`,
        why: r`The $p$-value is computed assuming $H_0$ is true, so it cannot be the probability that $H_0$ is true.`,
      },
      {
        text: "The probability that the result happened by chance alone.",
        why: r`This popular phrase is misleading. It mixes up "the data given $H_0$" with "$H_0$ given the data".`,
      },
      {
        text: r`The probability of a Type II error.`,
        why: r`$\beta$ is computed under $H_1$ and does not depend on the observed data. The $p$-value is computed under $H_0$ from the observed data.`,
      },
    ],
    answer: 0,
    explain: r`Three ingredients: (1) assume $H_0$; (2) look at the observed statistic; (3) add up the probability of everything at least as extreme, in the direction(s) that favour $H_1$.`,
  },
  {
    id: "interpret-003",
    prompt: r`A study reports $p=0.03$. Which interpretation is correct?`,
    choices: [
      { text: r`If $H_0$ were true, results at least this extreme would occur about 3% of the time.` },
      {
        text: r`There is a 3% chance that $H_0$ is true.`,
        why: r`This is the most common misreading. The $p$-value is a probability about the data, computed under $H_0$. It is not a probability about $H_0$.`,
      },
      {
        text: r`There is a 97% chance that $H_1$ is true.`,
        why: r`Same mistake in reverse: a $p$-value never gives the probability that a hypothesis is true.`,
      },
      {
        text: r`If we reject $H_0$, there is a 3% chance we made a Type II error.`,
        why: r`Rejecting $H_0$ can only produce a Type I error, and the $p$-value is not an error probability for this decision.`,
      },
    ],
    answer: 0,
    explain: r`$p=0.03$ says the observed data would be fairly surprising if $H_0$ were true. Surprising data under $H_0$ count as evidence against $H_0$.`,
  },
  {
    id: "decision",
    prompt: r`A test gives $p=0.03$. Which decision is correct?`,
    choices: [
      { text: r`Reject $H_0$ at $\alpha=0.05$, but not at $\alpha=0.01$.` },
      {
        text: r`Reject $H_0$ at both $\alpha=0.05$ and $\alpha=0.01$.`,
        why: r`$0.03>0.01$, so we do not reject at the 1% level.`,
      },
      {
        text: r`Reject $H_0$ at $\alpha=0.01$, but not at $\alpha=0.05$.`,
        why: r`This is backwards. A smaller $\alpha$ is a stricter standard, so it is harder to reject.`,
      },
      {
        text: "We cannot decide without the value of the test statistic.",
        why: r`The $p$-value alone is enough: reject exactly when $p\leq\alpha$.`,
      },
    ],
    answer: 0,
    explain: r`Rule: reject $H_0$ if $p\leq\alpha$. $0.03\leq 0.05$ gives reject; $0.03>0.01$ gives fail to reject.`,
  },
  {
    id: "strength",
    prompt: r`Two studies test the same $H_0$. Study A reports $p=0.001$; study B reports $p=0.04$. Which statement is justified?`,
    choices: [
      { text: r`Study A gives stronger evidence against $H_0$ than study B.` },
      {
        text: "The true effect in study A must be larger than in study B.",
        why: r`A tiny $p$-value can come from a small effect with a large sample. The $p$-value measures evidence, not the size of the effect.`,
      },
      {
        text: r`Study B gives stronger evidence against $H_0$.`,
        why: r`A larger $p$-value means the data are less surprising under $H_0$, so the evidence against $H_0$ is weaker.`,
      },
      {
        text: r`The evidence is the same, since both $p$-values are below $0.05$.`,
        why: r`Both lead to rejection at 5%, but $0.001$ describes much more surprising data than $0.04$.`,
      },
    ],
    answer: 0,
    explain: r`The smaller the $p$-value, the more surprising the data would be under $H_0$, and the stronger the evidence against $H_0$.`,
  },
  {
    id: "large-p",
    prompt: r`A test gives $p=0.40$. What is the best conclusion?`,
    choices: [
      {
        text: r`Fail to reject $H_0$: the data are consistent with $H_0$, but this does not prove $H_0$.`,
      },
      {
        text: r`Accept $H_0$: it is true with probability $0.40$.`,
        why: r`The $p$-value is not the probability that $H_0$ is true, and failing to reject is not proof.`,
      },
      {
        text: r`Reject $H_0$, because $p$ is large.`,
        why: r`A large $p$-value means the data are unsurprising under $H_0$. We reject for small $p$.`,
      },
      {
        text: "The test has 40% power.",
        why: r`Power is $1-\beta$, computed under $H_1$. It is a different quantity.`,
      },
    ],
    answer: 0,
    explain: r`$p=0.40$: data like ours would be common if $H_0$ were true. The honest statement is "fail to reject", not "$H_0$ is true".`,
  },
];
