import { LinkButton } from '../../components/ui';
import { href } from '../../router';
import type { AppState } from '../../store/types';
import { levelProgress, nextTopic, welcomeParts } from './home.logic';

/** US-01.AC-2: nível, pontuação e "Continuar". */
export function Home({ state }: { state: AppState }) {
  const profile = state.profile!;
  const topic = nextTopic(profile.level, state.topicProgress);
  const pct = levelProgress(profile.level, state.topicProgress);
  const [greeting, body] = welcomeParts(profile.name, profile.level);

  return (
    <div class="stack">
      <div class="row" style={{ justifyContent: 'space-between' }}>
        <span class="level-badge" data-testid="level">
          {profile.level}
        </span>
        <span class="xp" data-testid="score">
          ★ {state.stats.score.toLocaleString('pt-BR')} pts
        </span>
      </div>
      <div>
        <h1>{greeting}</h1>
        <p class="muted" data-testid="welcome">{body}</p>
      </div>
      <section class="card stack" aria-labelledby="next-title">
        <h2 id="next-title">{topic ? 'Próximo tópico' : `Nível ${profile.level} concluído`}</h2>
        {topic ? (
          <>
            <div>
              <h3>{topic.title}</h3>
              <p class="muted">{topic.goal}</p>
            </div>
            <div
              class="progress"
              role="progressbar"
              aria-label={`Progresso no nível ${profile.level}`}
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${pct}%` }} />
            </div>
            <LinkButton href={href('exercicios', topic.id)}>Continuar</LinkButton>
          </>
        ) : (
          <>
            <p>Faça a Prova de Nível para subir.</p>
            <LinkButton href={href('prova')}>Ir para a prova</LinkButton>
          </>
        )}
      </section>
      <div class="stats">
        <div class="stat">
          <b>{state.stats.correct}</b>
          <span class="muted">acertos</span>
        </div>
        <div class="stat">
          <b>{state.stats.wrong}</b>
          <span class="muted">erros</span>
        </div>
      </div>
    </div>
  );
}
