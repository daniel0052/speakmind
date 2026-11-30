import type { ComponentChildren } from 'preact';

type BtnProps = {
  variant?: 'primary' | 'secondary' | 'ghost';
  block?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  children: ComponentChildren;
};

export function Button({ variant = 'primary', block, type = 'button', ...rest }: BtnProps) {
  return <button type={type} class={`btn btn-${variant}${block ? ' btn-block' : ''}`} {...rest} />;
}

export function LinkButton(props: { href: string; variant?: 'primary' | 'secondary'; children: ComponentChildren }) {
  return (
    <a class={`btn btn-${props.variant ?? 'primary'}`} href={props.href}>
      {props.children}
    </a>
  );
}

export function Alert(props: { kind: 'warning' | 'error' | 'success'; title: string; children?: ComponentChildren }) {
  return (
    <div class={`alert alert-${props.kind}`} role={props.kind === 'error' ? 'alert' : 'status'}>
      <strong>{props.title}</strong>
      {props.children}
    </div>
  );
}

/** Aviso visível de conteúdo ainda não escrito em docs/content.md (regra "Conteúdo faltando bloqueia"). */
export function PendingContent(props: { section: string }) {
  return (
    <Alert kind="warning" title="Conteúdo pendente">
      <span>
        <code>docs/content.md</code> › {props.section}
      </span>
    </Alert>
  );
}
