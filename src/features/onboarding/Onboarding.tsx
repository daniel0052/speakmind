import { useState } from 'preact/hooks';
import { Button } from '../../components/ui';
import { COPY } from '../../data/copy';
import type { Level } from '../../data/levels';
import { PLACEMENT_QUESTIONS } from '../../data/placement';
import { getState, setState, today } from '../../store/state';
import { Placement } from '../placement/Placement';
import { finishPlacement, NAME_MAX, startFromZero, validateName } from './onboarding.logic';

type Start = 'placement' | 'zero';

/** US-01.AC-1: primeiro acesso — nome + nivelamento ou A1. */
export function Onboarding() {
  const [name, setName] = useState('');
  const [start, setStart] = useState<Start>('placement');
  const [error, setError] = useState<string | null>(null);
  const [placementFor, setPlacementFor] = useState<string | null>(null);

  const goZero = (n: string) => setState(startFromZero(getState(), n, today()));

  if (placementFor !== null) {
    return (
      <main class="content">
        <Placement
          questions={PLACEMENT_QUESTIONS}
          onFinish={(level: Level) => setState(finishPlacement(getState(), placementFor, level, today()))}
          onSkip={() => goZero(placementFor)}
        />
      </main>
    );
  }

  const submit = (e: Event) => {
    e.preventDefault();
    const r = validateName(name);
    if (!r.ok) return setError(r.error);
    setError(null);
    if (start === 'zero') goZero(r.value);
    else setPlacementFor(r.value);
  };

  return (
    <main class="content">
      <form class="stack" onSubmit={submit} noValidate>
        <div>
          <h1>{COPY.productName}</h1>
          <p class="muted">{COPY.tagline}</p>
        </div>
        <p>{COPY.firstAccess}</p>
        <div class="field">
          <label for="name">Seu nome</label>
          <input
            id="name"
            name="name"
            autocomplete="given-name"
            maxLength={NAME_MAX + 10}
            value={name}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'name-error' : undefined}
            onInput={(e) => setName((e.target as HTMLInputElement).value)}
          />
          {error && (
            <p id="name-error" class="field-error">
              {error}
            </p>
          )}
        </div>
        <fieldset class="stack" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend class="sr-only">Como quer começar?</legend>
          <button type="button" class="choice" aria-pressed={start === 'placement'} onClick={() => setStart('placement')}>
            <strong>Fazer o teste de nivelamento</strong>
            <span class="muted">20 questões para descobrir seu nível CEFR</span>
          </button>
          <button type="button" class="choice" aria-pressed={start === 'zero'} onClick={() => setStart('zero')}>
            <strong>Começar do zero (A1)</strong>
            <span class="muted">Iniciar a trilha desde o primeiro tópico</span>
          </button>
        </fieldset>
        <Button type="submit" block>
          Começar
        </Button>
      </form>
    </main>
  );
}
