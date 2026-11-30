import { Alert, Button } from '../../components/ui';
import { resetProgress } from '../../store/state';

/** US-02.AC-4 (fundação T-05): dados salvos corrompidos não quebram o app. */
export function Recovery() {
  return (
    <main class="content stack">
      <h1>Não foi possível ler seu progresso</h1>
      <Alert kind="error" title="Dados salvos inválidos">
        <p>Os dados deste navegador estão corrompidos ou foram alterados.</p>
      </Alert>
      <Button
        block
        onClick={() => {
          if (confirm('Isso apaga o progresso salvo neste navegador. Continuar?')) resetProgress();
        }}
      >
        Reiniciar progresso
      </Button>
    </main>
  );
}
