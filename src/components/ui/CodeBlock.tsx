import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface CodeBlockProps {
  code: string;
  filePath?: string;
  title?: string;
  language?: string;
  className?: string;
}

export function CodeBlock({
  code,
  filePath,
  title,
  language = 'python',
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS or headless test environments
    }
  };

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-[#27272A] bg-[#0C0C0F] text-sm shadow-panel',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#27272A] bg-[#111114] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <span className="truncate font-mono text-xs text-[#A1A1AA]">
            {filePath ?? title ?? 'snippet.py'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy source code"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#22C55E]" aria-hidden="true" />
              <span className="text-[#22C55E]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed">
        <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{ ...style, background: 'transparent', margin: 0 }} className="min-w-max">
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  <span className="table-cell select-none pr-4 text-right text-[11px] text-[#52525B]">
                    {i + 1}
                  </span>
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
}
