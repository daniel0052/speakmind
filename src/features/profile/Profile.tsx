import { useState } from 'preact/hooks';
import { Alert, Button } from '../../components/ui';
import { TROPHIES } from '../../data/trophies';
import { getState, setState, today } from '../../store/state';
import type { AppState } from '../../store/types';
import { NAME_MAX } from '../onboarding/onboarding.logic';
import { CopyFallback } from '../../components/CopyFallback';
import { EXERCISES } from '../../data/exercises';
import { href } from '../../router';
import { buildReportsPrompt, copyText, unreportExercise } from '../exercises/report';
import { backupFileName, exportBackup, MAX_BACKUP_BYTES, parseBackup, renameProfile } from './profile.logic';

type Msg = { kind: 'success' | 'error'; text: string } | null;

const formatDate = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/');

/** US-02: Perfil e progresso. */
export function Profile({ state }: { state: AppState }) {
  const profile = state.profile!;
  const [name, setName] = useState(profile.name);
  const [nameMsg, setNameMsg] = useState<Msg>(null);
  const [backupMsg, setBackupMsg] = useState<Msg>(null);
  const [reportMsg, setReportMsg] = useState<{ copied: boolean; text: string } | null>(null);
  const unlocked = new Map(state.trophies.map((t) => [t.id, t.unlockedAt]));

  // US-02.AC-2 / AC-3
  const saveName = (e: Event) => {
    e.preventDefault();
    const r = renameProfile(getState(), name);
    if (!r.ok) return setNameMsg({ kind: 'error', text: r.error });
    setState(r.state);
    setName(r.state.profile!.name);
    setNameMsg({ kind: 'success', text: 'Nome atualizado.' });
  };

  // US-02.AC-7
  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([exportBackup(getState())], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = backupFileName(today());
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setBackupMsg({ kind: 'success', text: 'Backup baixado. Guarde o arquivo em local seguro.' });
  };

  // US-02.AC-7 / AC-8
  const importFile = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      return setBackupMsg({ kind: 'error', text: 'Arquivo grande demais para ser um backup do SpeakMind.' });
    }
    const r = parseBackup(await file.text());
    if (!r.ok) return setBackupMsg({ kind: 'error', text: r.error });
    if (!confirm('Importar substitui todo o progresso atual deste navegador. Continuar?')) return;
    setState(r.state);
    setName(r.state.profile!.name);
    setBackupMsg({ kind: 'success', text: 'Progresso restaurado.' });
  };

  return (
    <div class="stack">
      <h1>Perfil</h1>

      {/* US-02.AC-1 */}
      <section class="stats" aria-label="Seu progresso">
        <div class="stat">
          <b data-testid="profile-level">{profile.level}</b>
          <span class="muted">nível</span>
        </div>
        <div class="stat">
          <b data-testid="profile-score">{state.stats.score.toLocaleString('pt-BR')}</b>
          <span class="muted">pontos</span>
        </div>
        <div class="stat">
          <b data-testid="profile-correct">{state.stats.correct}</b>
          <span class="muted">acertos</span>
        </div>
        <div class="stat">
          <b data-testid="profile-wrong">{state.stats.wrong}</b>
          <span class="muted">erros</span>
        </div>
      </section>

      <section class="card stack" aria-labelledby="trophies-title">
        <h2 id="trophies-title">
          Troféus <span class="muted">({unlocked.size}/{TROPHIES.length})</span>
        </h2>
        <ul class="trophies">
          {TROPHIES.map((t) => {
            const at = unlocked.get(t.id);
            return (
              <li key={t.id} class={at ? 'trophy unlocked' : 'trophy'} data-testid={`trophy-${t.id}`}>
                <span class="trophy-icon" aria-hidden="true">
                  {at ? '🏆' : '🔒'}
                </span>
                <div>
                  <strong>{t.name}</strong>
                  <span class="muted">{t.condition}</span>
                  <span class="trophy-status">{at ? `Conquistado em ${formatDate(at)}` : 'Bloqueado'}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <form class="card stack" onSubmit={saveName} noValidate aria-labelledby="name-title">
        <h2 id="name-title">Seu nome</h2>
        <div class="field">
          <label for="profile-name">Nome</label>
          <input
            id="profile-name"
            autocomplete="given-name"
            maxLength={NAME_MAX + 10}
            value={name}
            aria-invalid={nameMsg?.kind === 'error' ? 'true' : undefined}
            onInput={(e) => setName((e.target as HTMLInputElement).value)}
          />
        </div>
        {nameMsg && <Alert kind={nameMsg.kind} title={nameMsg.text} />}
        <Button type="submit">Salvar nome</Button>
      </form>

      {state.reported.length > 0 && (
        <section class="card stack" aria-labelledby="reported-title">
          <h2 id="reported-title">
            Exercícios reportados <span class="muted">({state.reported.length})</span>
          </h2>
          <p class="muted">Ficam fora do sorteio. Copie e cole na conversa com o Claude; depois da correção, remova da lista.</p>
          <Button
            onClick={async () => {
              const text = buildReportsPrompt(getState().reported);
              setReportMsg({ copied: await copyText(text), text });
            }}
          >
            Copiar todos
          </Button>
          {reportMsg &&
            (reportMsg.copied ? <Alert kind="success" title="Prompt com todos os reportados copiado!" /> : <CopyFallback text={reportMsg.text} />)}
          <ul class="reported-list">
            {state.reported.map((r) => {
              const ex = EXERCISES.find((e) => e.id === r.exerciseId);
              return (
                <li key={r.exerciseId} data-testid="reported-item">
                  <span>{ex ? ex.prompt : 'Exercício não existe mais no app'}</span>
                  <code class="muted">{r.exerciseId}</code>
                  <div class="row">
                    {ex && (
                      <a class="btn btn-secondary" href={href('exercicios', ex.topicId, ex.id)}>
                        Testar de novo
                      </a>
                    )}
                    <Button variant="ghost" onClick={() => setState(unreportExercise(getState(), r.exerciseId))}>
                      Remover (já corrigido)
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section class="card stack" aria-labelledby="backup-title">
        <h2 id="backup-title">Backup do progresso</h2>
        <p class="muted">
          Seu progresso fica só neste navegador. Exporte um arquivo para não perder nada ao limpar o navegador ou trocar de
          aparelho.
        </p>
        <div class="row">
          <Button variant="secondary" onClick={exportFile}>
            Exportar progresso
          </Button>
          <label class="btn btn-secondary file-btn">
            Importar progresso
            <input type="file" accept="application/json,.json" class="sr-only" onChange={importFile} />
          </label>
        </div>
        {backupMsg && <Alert kind={backupMsg.kind} title={backupMsg.text} />}
      </section>
    </div>
  );
}
