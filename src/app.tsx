import { Layout } from './components/Layout';
import { Exercises } from './features/exercises/Exercises';
import { Mistakes } from './features/mistakes/Mistakes';
import { Home } from './features/home/Home';
import { Onboarding } from './features/onboarding/Onboarding';
import { isPlaceholderRoute, Placeholder } from './features/placeholder/Placeholder';
import { Profile } from './features/profile/Profile';
import { Recovery } from './features/recovery/Recovery';
import { useRoute } from './router';
import { isCorrupt, useAppState } from './store/state';

export function App() {
  const state = useAppState();
  const route = useRoute();

  if (isCorrupt()) return <Recovery />;
  if (!state.profile) return <Onboarding />;

  const pages: Record<string, () => preact.JSX.Element> = {
    perfil: () => <Profile state={state} />,
    erros: () => <Mistakes state={state} practice={route.params[0] === 'praticar'} />,
    exercicios: () => <Exercises state={state} topicId={route.params[0]} exerciseId={route.params[1]} />,
  };
  const current = route.name in pages || isPlaceholderRoute(route.name) ? route.name : 'home';
  const page = pages[current]?.() ?? (isPlaceholderRoute(current) ? <Placeholder route={current} /> : <Home state={state} />);
  return <Layout current={current}>{page}</Layout>;
}
