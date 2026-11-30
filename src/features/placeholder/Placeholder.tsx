import { LinkButton } from '../../components/ui';
import { MENU } from '../../data/copy';
import { href } from '../../router';

// Telas ainda não implementadas; cada uma chega com sua história (docs/tasks.md).
const STORY: Record<string, string> = {
  perfil: 'US-02',
  cards: 'US-03',
  exercicios: 'US-04',
  prova: 'US-05',
  leitura: 'US-06',
  erros: 'US-07',
  revisao: 'US-08',
  jogos: 'US-09',
  musica: 'US-10',
  assistente: 'US-11',
};

export function Placeholder({ route }: { route: string }) {
  const label = MENU.find((m) => m.route === route)?.label ?? route;
  return (
    <div class="stack">
      <h1>{label}</h1>
      <p class="muted">Em construção: esta tela chega com a história {STORY[route] ?? '—'}.</p>
      <LinkButton href={href('home')} variant="secondary">
        Voltar ao início
      </LinkButton>
    </div>
  );
}

export const isPlaceholderRoute = (r: string) => r in STORY;
