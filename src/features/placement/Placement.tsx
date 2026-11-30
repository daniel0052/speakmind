import { useState } from 'preact/hooks';
import { Alert, Button, PendingContent } from '../../components/ui';
import type { Level } from '../../data/levels';
import { levelFromPlacement, type PlacementQuestion } from './placement.logic';

type Props = { questions: readonly PlacementQuestion[]; onFinish: (level: Level) => void; onSkip: () => void };

/** US-01.AC-1 / AC-4: teste de nivelamento. */
export function Placement({ questions, onFinish, onSkip }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Level | null>(null);

  if (questions.length === 0) {
    return (
      <section class="stack">
        <h1>Teste de nivelamento</h1>
        <PendingContent section="Pendente › C-PLACE-1 (questões do nivelamento)" />
        <p>Enquanto as questões não existem, você pode começar pelo A1.</p>
        <Button block onClick={onSkip}>
          Começar do A1
        </Button>
      </section>
    );
  }

  if (result) {
    return (
      <section class="stack">
        <h1>Seu nível: {result}</h1>
        <Alert kind="success" title="Troféu desbloqueado: Primeiros Passos" />
        <Button block onClick={() => onFinish(result)}>
          Ir para o início
        </Button>
      </section>
    );
  }

  const q = questions[index]!;
  const chosen = answers[q.id];
  const last = index === questions.length - 1;
  const next = () => (last ? setResult(levelFromPlacement(questions, answers)) : setIndex(index + 1));

  return (
    <section class="stack">
      <p class="muted">
        Questão {index + 1} de {questions.length}
      </p>
      <h2>{q.prompt}</h2>
      <div class="stack" role="group" aria-label="Opções">
        {q.options.map((opt, i) => (
          <button
            type="button"
            key={i}
            class="choice"
            aria-pressed={chosen === i}
            onClick={() => setAnswers({ ...answers, [q.id]: i })}
          >
            {opt}
          </button>
        ))}
      </div>
      <Button block disabled={chosen === undefined} onClick={next}>
        {last ? 'Ver resultado' : 'Próxima'}
      </Button>
    </section>
  );
}
