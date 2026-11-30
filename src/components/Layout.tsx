import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { COPY, MENU } from '../data/copy';
import { href } from '../router';

export function Layout(props: { current: string; children: ComponentChildren }) {
  const [open, setOpen] = useState(false);
  return (
    <div class="shell">
      <header class="topbar">
        <a class="brand" href={href('home')}>
          {COPY.productName}
        </a>
        <button
          type="button"
          class="btn btn-ghost menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
      </header>
      <nav id="main-nav" class={`nav${open ? ' open' : ''}`} aria-label="Principal">
        <ul>
          {MENU.map((m) => (
            <li key={m.route}>
              <a
                href={href(m.route)}
                aria-current={props.current === m.route ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {m.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <main class="content">{props.children}</main>
    </div>
  );
}
