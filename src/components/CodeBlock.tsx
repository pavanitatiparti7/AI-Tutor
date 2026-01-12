import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({ code, language = 'java', showLineNumbers = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  // Simple syntax highlighting for Java
  const highlightLine = (line: string) => {
    // Keywords
    line = line.replace(
      /\b(public|private|protected|class|interface|abstract|extends|implements|static|final|void|return|new|if|else|for|while|try|catch|throw|throws|import|package)\b/g,
      '<span class="text-code-keyword">$1</span>'
    );
    
    // Types
    line = line.replace(
      /\b(String|int|boolean|double|float|long|List|ArrayList|Map|HashMap|Set|HashSet)\b/g,
      '<span class="text-code-class">$1</span>'
    );
    
    // Strings
    line = line.replace(
      /"([^"]*)"/g,
      '<span class="text-code-string">"$1"</span>'
    );
    
    // Comments
    line = line.replace(
      /(\/\/.*)$/g,
      '<span class="text-code-comment">$1</span>'
    );
    
    // Method calls
    line = line.replace(
      /\.(\w+)\(/g,
      '.<span class="text-code-function">$1</span>('
    );

    return line;
  };

  return (
    <div className="code-block group relative">
      <div className="flex items-center justify-between px-4 py-2 border-b border-code-border bg-code-bg">
        <span className="text-xs font-mono text-muted-foreground uppercase">{language}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={copyToClipboard}
          className="h-7 px-2 text-muted-foreground hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 mr-1" />
              <span className="text-xs">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 mr-1" />
              <span className="text-xs">Copy</span>
            </>
          )}
        </Button>
      </div>
      <div className="overflow-x-auto">
        <pre className="p-4 text-sm leading-relaxed">
          <code className="font-mono">
            {lines.map((line, i) => (
              <div key={i} className="flex">
                {showLineNumbers && (
                  <span className="select-none w-10 text-right pr-4 text-muted-foreground/50 flex-shrink-0">
                    {i + 1}
                  </span>
                )}
                <span 
                  dangerouslySetInnerHTML={{ __html: highlightLine(line) || '&nbsp;' }}
                />
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
