import { useState } from 'react';
import { INSTALL_COMMAND } from '../data/content.js';

export default function InstallCommand({ variant = 'dark' }) {
  const [copied, setCopied] = useState(false);

  function fallbackCopy() {
    const field = document.createElement('textarea');
    field.value = INSTALL_COMMAND;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    document.body.removeChild(field);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
    } catch {
      fallbackCopy();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className={`install install--${variant}`}>
      <span className="install__sigil">$</span>
      <code>{INSTALL_COMMAND}</code>
      <button type="button" onClick={copy} className="install__copy" aria-live="polite">
        {copied ? 'Copiado' : 'Copiar'}
      </button>
    </div>
  );
}
