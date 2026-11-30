import { Layout } from './components/Layout';
import { Home } from './features/home/Home';
import { Onboarding } from './features/onboarding/Onboarding';
import { isPlaceholderRoute, Placeholder } from './features/placeholder/Placeholder';
import { Recovery } from './features/recovery/Recovery';
import { useRoute } from './router';
import { isCorrupt, useAppState } from './store/state';

export function App() {
  const state = useAppState();
  const route = useRoute();

  if (isCorrupt()) return <Recovery />;
  if (!state.profile) return <Onboarding />;

  const page = isPlaceholderRoute(route.name) ? <Placeholder route={route.name} /> : <Home state={state} />;
  return <Layout current={isPlaceholderRoute(route.name) ? route.name : 'home'}>{page}</Layout>;
}
