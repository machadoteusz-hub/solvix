import { useEffect, useState } from 'react';

const CODE_TEXT = [
  "const problema = 'processo manual e lento';",
  'const solucao = solvix.desenvolver({',
  '  sobMedida: true,',
  "  foco: 'resultado',",
  '});',
  '',
  'solucao.entregar(); // problema resolvido',
].join('\n');

function HighlightedCode() {
  return (
    <code>
      <span className="tok-keyword">const</span> problema ={' '}
      <span className="tok-string">'processo manual e lento'</span>;{'\n'}
      <span className="tok-keyword">const</span> solucao = solvix.
      <span className="tok-fn">desenvolver</span>({'{'}){'\n'}
      {'  '}sobMedida: <span className="tok-keyword">true</span>,{'\n'}
      {'  '}foco: <span className="tok-string">'resultado'</span>,{'\n'}
      {'}'});{'\n\n'}
      solucao.<span className="tok-fn">entregar</span>();{' '}
      <span className="tok-comment">{'// problema resolvido'}</span>
    </code>
  );
}

/**
 * Janela de código do hero: o código é "digitado" caractere a caractere e,
 * ao terminar, ganha o realce de sintaxe. Respeita prefers-reduced-motion.
 */
export default function CodeWindow() {
  const [typedLength, setTypedLength] = useState(0);
  const [cycle, setCycle] = useState(0);
  const done = typedLength >= CODE_TEXT.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedLength(CODE_TEXT.length);
      return;
    }
    let length = 0;
    let restartTimer: number | undefined;
    const typingTimer = window.setInterval(() => {
      length += 1;
      setTypedLength(length);
      if (length >= CODE_TEXT.length) {
        window.clearInterval(typingTimer);
        restartTimer = window.setTimeout(() => {
          setTypedLength(0);
          setCycle((current) => current + 1);
        }, 9000);
      }
    }, 26);
    return () => {
      window.clearInterval(typingTimer);
      if (restartTimer) window.clearTimeout(restartTimer);
    };
  }, [cycle]);

  return (
    <div className="code-window" aria-hidden="true">
      <div className="code-window-bar">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
        <span className="code-window-title">solvix.ts</span>
      </div>
      <pre className="code-body">
        {done ? (
          <HighlightedCode />
        ) : (
          <code>
            {CODE_TEXT.slice(0, typedLength)}
            <span className="code-cursor" />
          </code>
        )}
      </pre>
    </div>
  );
}
