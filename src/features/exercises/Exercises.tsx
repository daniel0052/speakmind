import { useEffect, useRef, useState } from 'preact/hooks';
import { Alert, Button, LinkButton, PendingContent } from '../../components/ui';
import { LEVELS } from '../../data/levels';
import { TOPICS } from '../../data/topics';
import { href } from '../../router';
import { getState, setState, today } from '../../store/state';
import type { AppState } from '../../store/types';
import type { Exercise } from '../../data/exercises';
import { recordMistakeResult } from '../../store/mistakes';
import type { TypedResult } from './typed-answer';
import { activePool, buildReportPrompt, copyText, reportExercise } from './report';
import { CopyFallback } from '../../components/CopyFallback';
import { answerExercise, completeTopic, exercisesOf, pickSession, SESSION_SIZE, topicsWithCount } from './exercises.logic';

const LETTERS = 'ABCDEFGH';

/** US-04: #/exercicios (lista), #/exercicios/<topicId> (sessão sorteada) e #/exercicios/<topicId>/<exerciseId> (um exercício). */
export function Exercises({ state, topicId, exerciseId }: { state: AppState; topicId?: string; exerciseId?: string }) {
  if (topicId) {
    const topic = TOPICS.find((t) => t.id === topicId);
    if (topic) {
      const single = exerciseId !== undefined;
      const draw = () => {
        const pool = exercisesOf(topicId);
        return single ? pool.filter((e) => e.id === exerciseId) : pickSession(activePool(pool, getState()), SESSION_SIZE);
      };
      return <Session key={`${topicId}/${exerciseId ?? ''}`} title={topic.title} draw={draw} mode={single ? 'single' : 'topic'} topicId={topicId} />;
    }
  }
  return <TopicList state={state} />;
}

function TopicList({ state }: { state: AppState }) {
  const current = state.profile!.level;
  const all = topicsWithCount();
  const ordered = [current, ...LEVELS.filter((l) => l !== current)];
  return (
    <div class="stack">
      <h1>Exercícios</h1>
      {ordered.map((level) => {
        const items = all.filter((t) => t.topic.level === level);
        if (items.length === 0) return null;
        return (
          <section key={level} class="stack" aria-labelledby={`lvl-${level}`}>
            <h2 id={`lvl-${level}`}>
              {level} {level === current && <span class="muted">· seu nível</span>}
            </h2>
            <ul class="topic-list">
              {items.map(({ topic, count }) => (
                <li key={topic.id}>
                  <a class="topic-link" href={href('exercicios', topic.id)}>
                    <strong>{topic.title}</strong>
                    <span class="muted">
                      {count > 0 ? `${count.toLocaleString('pt-BR')} ${count === 1 ? 'exercício' : 'exercícios'}` : 'Conteúdo pendente'}
                      {state.topicProgress[topic.id]?.completed && ' · ✓ concluído'}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export type SessionMode = 'topic' | 'single' | 'mistakes';
type SessionProps = { title: string; draw: () => Exercise[]; mode: SessionMode; topicId?: string };

/**
 * Sessão de exercícios reutilizável (US-04 tópico/avulso, US-07 praticar erros).
 * Em `mistakes`, cada resultado alimenta a sequência de "O que eu errei" (US-07.AC-3).
 */
export function Session({ title, draw, mode, topicId }: SessionProps) {
  const single = mode === 'single';
  const [exercises, setExercises] = useState(draw);
  const [masteredCount, setMasteredCount] = useState(0);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [result, setResult] = useState<{ correct: boolean; typed?: TypedResult; mastered?: boolean } | null>(null);
  const [tally, setTally] = useState({ correct: 0, wrong: 0 });
  const [startScore, setStartScore] = useState(() => getState().stats.score);
  const [done, setDone] = useState(false);
  const [report, setReport] = useState<{ copied: boolean; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const current = exercises[index];
  useEffect(() => {
    if (current?.kind === 'typed') inputRef.current?.focus();
  }, [current]);

  const restart = () => {
    setExercises(draw());
    setIndex(0);
    setChosen(null);
    setTypedInput('');
    setResult(null);
    setTally({ correct: 0, wrong: 0 });
    setMasteredCount(0);
    setReport(null);
    setStartScore(getState().stats.score);
    setDone(false);
  };

  if (exercises.length === 0) {
    return (
      <div class="stack">
        <h1>{title}</h1>
        <PendingContent section="Exercícios (C-EX-2)" />
        <LinkButton href={href('exercicios')} variant="secondary">
          Ver outros tópicos
        </LinkButton>
      </div>
    );
  }

  if (done) {
    const delta = getState().stats.score - startScore;
    return (
      <div class="stack">
        <h1>{single ? 'Exercício concluído' : mode === 'mistakes' ? 'Prática concluída' : 'Sessão concluída'}</h1>
        <p>{title}</p>
        <div class="stats">
          <div class="stat">
            <b data-testid="session-correct">{tally.correct}</b>
            <span class="muted">acertos</span>
          </div>
          <div class="stat">
            <b data-testid="session-wrong">{tally.wrong}</b>
            <span class="muted">erros</span>
          </div>
        </div>
        <p>
          Pontos nesta sessão: <strong data-testid="session-points">{delta >= 0 ? `+${delta}` : delta}</strong>
        </p>
        {mode === 'mistakes' ? (
          <p data-testid="mastered-count">
            {masteredCount === 0
              ? 'Nenhum item dominado nesta prática. Acerte 2 vezes seguidas para tirar da lista.'
              : `${masteredCount} ${masteredCount === 1 ? 'item dominado saiu' : 'itens dominados saíram'} de "O que eu errei".`}
          </p>
        ) : (
          tally.wrong > 0 && <p class="muted">Os itens errados foram para "O que eu errei".</p>
        )}
        <div class="row">
          <LinkButton href={href('home')}>Voltar ao início</LinkButton>
          {!single && (
            <Button variant="secondary" onClick={restart}>
              Nova sessão
            </Button>
          )}
          {mode === 'mistakes' ? (
            <LinkButton href={href('erros')} variant="secondary">
              Ver "O que eu errei"
            </LinkButton>
          ) : (
            <LinkButton href={href('exercicios')} variant="secondary">
              Outros tópicos
            </LinkButton>
          )}
        </div>
      </div>
    );
  }

  const ex = exercises[index]!;
  const last = index === exercises.length - 1;
  const answered = result !== null;
  const canCheck = ex.kind === 'choice' ? chosen !== null : typedInput.trim() !== '';

  const check = (e?: Event) => {
    e?.preventDefault();
    if (answered) return next(); // Enter depois de verificar = próximo
    if (!canCheck) return;
    const r = answerExercise(getState(), ex, ex.kind === 'choice' ? chosen! : typedInput, today());
    let updated = r.state;
    let mastered = false;
    if (mode === 'mistakes') {
      const m = recordMistakeResult(updated, ex.id, r.correct);
      updated = m.state;
      mastered = m.mastered;
      if (mastered) setMasteredCount((n) => n + 1);
    }
    setState(updated);
    setResult({ correct: r.correct, typed: r.typed, mastered });
    setTally((t) => (r.correct ? { ...t, correct: t.correct + 1 } : { ...t, wrong: t.wrong + 1 }));
  };

  const next = () => {
    if (last) {
      if (mode === 'topic' && topicId) setState(completeTopic(getState(), topicId));
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setChosen(null);
    setTypedInput('');
    setResult(null);
    setReport(null);
  };

  const attemptText = () => {
    if (result === null) return undefined;
    const answer = ex.kind === 'choice' ? (chosen !== null ? `${LETTERS[chosen]}) ${ex.options[chosen]}` : '') : typedInput.trim();
    return { answer, verdict: result.correct ? ('certo' as const) : ('errado' as const) };
  };

  const doReport = async () => {
    const attempt = attemptText();
    const text = buildReportPrompt(ex, attempt);
    setState(reportExercise(getState(), ex.id, today(), attempt?.answer));
    setReport({ copied: await copyText(text), text });
  };

  const optionClass = (i: number) => {
    if (!answered || ex.kind !== 'choice') return 'choice';
    if (i === ex.answer) return 'choice correct';
    if (i === chosen) return 'choice wrong';
    return 'choice';
  };

  const correctText = ex.kind === 'choice' ? `${LETTERS[ex.answer]}) ${ex.options[ex.answer]}` : result?.typed?.expected;

  return (
    <form class="stack" onSubmit={check} noValidate>
      <div>
        <p class="muted">
          {mode === 'mistakes' ? `${title} · ${TOPICS.find((t) => t.id === ex.topicId)?.title ?? ''}` : title} · Exercício {index + 1} de{' '}
          {exercises.length}
        </p>
        <h1 class="question">{ex.prompt}</h1>
      </div>

      {ex.kind === 'choice' ? (
        <div class="stack" role="group" aria-label="Opções">
          {ex.options.map((opt, i) => (
            <button
              type="button"
              key={i}
              class={optionClass(i)}
              aria-pressed={chosen === i}
              disabled={answered}
              onClick={() => setChosen(i)}
            >
              {LETTERS[i]}) {opt}
              {answered && i === ex.answer && <span class="sr-only"> (resposta correta)</span>}
            </button>
          ))}
        </div>
      ) : (
        <div class="field">
          <label for="typed-answer">Digite sua resposta</label>
          <input
            id="typed-answer"
            key={ex.id}
            ref={inputRef}
            value={typedInput}
            readOnly={answered}
            autocomplete="off"
            autocapitalize="off"
            spellcheck={false}
            enterKeyHint="done"
            class={answered ? (result!.correct ? 'typed correct' : 'typed wrong') : 'typed'}
            onInput={(e) => setTypedInput((e.target as HTMLInputElement).value)}
          />
          <p class="muted hint">
            {ex.strict
              ? 'Maiúsculas, acentos e pontuação no fim não contam. Aqui o apóstrofo conta!'
              : 'Maiúsculas, acentos, apóstrofos e pontuação no fim não contam.'}
          </p>
        </div>
      )}

      {answered && (
        <Alert
          kind={result!.correct ? 'success' : 'error'}
          title={result!.correct ? 'Correto! +15 pts' : 'Resposta errada · −5 pts'}
        >
          {result!.mastered && <p data-testid="mastered">Dominado! Este item saiu de "O que eu errei".</p>}
          {result!.correct && result!.typed && !result!.typed.exact && (
            <p>
              Forma exata: <strong>{result!.typed.expected}</strong>
            </p>
          )}
          {!result!.correct && (
            <p>
              Resposta certa: <strong>{correctText}</strong>. Este item foi para "O que eu errei".
            </p>
          )}
          <p class="explanation">{ex.explanation}</p>
        </Alert>
      )}

      {report ? (
        report.copied ? (
          <Alert kind="success" title="Prompt copiado!">
            <p>Cole na conversa com o Claude. Este exercício saiu do sorteio até você removê-lo da lista no Perfil.</p>
          </Alert>
        ) : (
          <CopyFallback text={report.text} />
        )
      ) : null}

      {!answered ? (
        <Button type="submit" block disabled={!canCheck}>
          Verificar
        </Button>
      ) : (
        <Button block onClick={next}>
          {last ? (single ? 'Concluir' : 'Concluir sessão') : 'Próximo'}
        </Button>
      )}

      <button type="button" class="btn btn-ghost report-btn" onClick={doReport}>
        ⚑ {report ? 'Copiar o prompt de novo' : 'Reportar problema neste exercício'}
      </button>
    </form>
  );
}
