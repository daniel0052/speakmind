import { Button, LinkButton } from '../../components/ui';
import { COPY } from '../../data/copy';
import { href } from '../../router';
import { listMistakes, MASTERY_STREAK, practicePool, removeMistake } from '../../store/mistakes';
import { getState, setState } from '../../store/state';
import type { AppState } from '../../store/types';
import { pickSession, SESSION_SIZE } from '../exercises/exercises.logic';
import { Session } from '../exercises/Exercises';

const formatDate = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/');

/** US-07: #/erros (lista) e #/erros/praticar (sessão com os itens errados). */
export function Mistakes({ state, practice }: { state: AppState; practice: boolean }) {
  if (practice) {
    return (
      <Session
        key="mistakes"
        title='Praticar "O que eu errei"'
        mode="mistakes"
        draw={() => pickSession(practicePool(getState()), SESSION_SIZE)}
      />
    );
  }

  const items = listMistakes(state);
  const practicable = practicePool(state).length;

  return (
    <div class="stack">
      <h1>O que eu errei</h1>
      {items.length === 0 ? (
        <p data-testid="mistakes-empty">{COPY.mistakesEmpty}</p>
      ) : (
        <>
          <p class="muted">
            {items.length} {items.length === 1 ? 'item' : 'itens'}. Acerte {MASTERY_STREAK} vezes seguidas na prática para
            dominar e tirar da lista.
          </p>
          {practicable > 0 && (
            <LinkButton href={href('erros', 'praticar')}>
              Praticar meus erros ({Math.min(practicable, SESSION_SIZE)})
            </LinkButton>
          )}
          <ul class="mistake-list">
            {items.map((m) => (
              <li key={m.itemId} class="card stack" data-testid="mistake-item">
                <div class="row" style={{ justifyContent: 'space-between' }}>
                  <span class="tag">{m.sourceLabel}</span>
                  <span class="muted small">errado em {formatDate(m.createdAt)}</span>
                </div>
                {m.missing ? (
                  <>
                    <p class="muted">Este item não existe mais no app ({m.itemId}).</p>
                    <Button variant="ghost" onClick={() => setState(removeMistake(getState(), m.itemId))}>
                      Remover da lista
                    </Button>
                  </>
                ) : (
                  <>
                    <p class="mistake-prompt">{m.prompt}</p>
                    <p>
                      Resposta certa: <strong>{m.correct}</strong>
                    </p>
                    <details>
                      <summary>Ver explicação</summary>
                      <p>{m.explanation}</p>
                    </details>
                    <p class="muted small" data-testid="mistake-progress">
                      Acertos seguidos: {m.consecutiveCorrect}/{MASTERY_STREAK}
                    </p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {state.stats.mistakesMastered > 0 && (
        <p class="muted" data-testid="mastered-total">
          Itens já dominados: {state.stats.mistakesMastered}
        </p>
      )}
    </div>
  );
}
