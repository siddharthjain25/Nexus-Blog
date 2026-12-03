import React, { useCallback, useState } from "react";
import { Clipboard, Check } from "lucide-react";

interface CodeBlockProps {
  language: string;
  children: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ language, children }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [children]);

  return (
    <div className="code-wrapper">
      <div className="code-header">
        <span className="code-language">{language}</span>
        <button
          className="code-copy"
          onClick={handleCopy}
          aria-label={copied ? "Copied to clipboard" : "Copy code"}
        >
          {copied ? <Check size={16} /> : <Clipboard size={16} />}
        </button>
      </div>
      <div className="code-content">
        <pre>
          <code>{children}</code>
        </pre>
      </div>
    </div>
  );
};

CodeBlock.displayName = "CodeBlock";
