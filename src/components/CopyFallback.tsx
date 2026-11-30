import { useEffect, useRef } from 'preact/hooks';

/** Quando o navegador bloqueia a área de transferência: texto selecionado para copiar à mão. */
export function CopyFallback({ text }: { text: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, [text]);
  return (
    <div class="field">
      <label for="copy-fallback">Não consegui copiar sozinho. Selecione e copie o texto:</label>
      <textarea id="copy-fallback" ref={ref} readOnly rows={8} value={text} class="copy-fallback" />
    </div>
  );
}
