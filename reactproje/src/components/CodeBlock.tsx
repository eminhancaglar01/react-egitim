import React, { useState } from 'react';
import type { CodeBlockProps } from '../types';

const CodeBlock: React.FC<CodeBlockProps> = ({ language, code }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-container">
      <div className="code-header">
        <span className="code-lang">{language.toUpperCase()} ÖRNEĞİ</span>
        <button className="copy-button" onClick={handleCopy} type="button">
          {copied ? 'Kopyalandı' : 'Kopyala'}
        </button>
      </div>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
