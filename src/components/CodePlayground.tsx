import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, Loader2, Terminal, Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CodePlaygroundProps {
  initialCode: string;
  language?: string;
}

interface ExecutionResult {
  output: string;
  error: string;
  exitCode: number;
}

export function CodePlayground({ initialCode, language = 'java' }: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const runCode = useCallback(async () => {
    setIsRunning(true);
    setResult(null);

    try {
      const response = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source_code: code,
          language_id: 62,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to execute code');
      }

      const data = await response.json();
      const stdout = typeof data.stdout === 'string' ? data.stdout : '';
      const stderr = typeof data.stderr === 'string' ? data.stderr : '';
      const compileOutput = typeof data.compile_output === 'string' ? data.compile_output : '';
      const status = data.status ?? {};
      const statusId = typeof status.id === 'number' ? status.id : -1;
      const statusDescription = typeof status.description === 'string' ? status.description : '';
      const isAccepted = statusId === 3;
      const errorMessage = isAccepted
        ? ''
        : [stderr, compileOutput, statusDescription && statusDescription !== 'Accepted' ? statusDescription : ''].filter(Boolean).join('\n') || 'Execution failed';

      setResult({
        output: stdout,
        error: errorMessage,
        exitCode: isAccepted ? 0 : 1,
      });
    } catch (error) {
      setResult({
        output: '',
        error: error instanceof Error ? error.message : 'An error occurred while running the code',
        exitCode: -1,
      });
    } finally {
      setIsRunning(false);
    }
  }, [code]);

  const resetCode = () => {
    setCode(initialCode);
    setResult(null);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple line highlighting for display
  const highlightCode = (line: string) => {
    let highlighted = line;
    
    // Keywords
    highlighted = highlighted.replace(
      /\b(public|private|protected|class|interface|abstract|extends|implements|static|final|void|return|new|if|else|for|while|try|catch|throw|throws|import|package)\b/g,
      '<span class="text-code-keyword">$1</span>'
    );
    
    // Types
    highlighted = highlighted.replace(
      /\b(String|int|boolean|double|float|long|List|ArrayList|Map|HashMap|Set|HashSet|System)\b/g,
      '<span class="text-code-class">$1</span>'
    );
    
    // Strings
    highlighted = highlighted.replace(
      /"([^"]*)"/g,
      '<span class="text-code-string">"$1"</span>'
    );
    
    // Comments
    highlighted = highlighted.replace(
      /(\/\/.*)$/g,
      '<span class="text-code-comment">$1</span>'
    );

    return highlighted;
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-lg border border-border overflow-hidden bg-code-bg">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/70" />
            <div className="w-3 h-3 rounded-full bg-warning/70" />
            <div className="w-3 h-3 rounded-full bg-success/70" />
          </div>
          <span className="text-xs font-mono text-muted-foreground ml-2">Main.java</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={copyCode}
            className="h-7 px-2 text-muted-foreground hover:text-foreground"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetCode}
            className="h-7 px-2 text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="sm"
            onClick={runCode}
            disabled={isRunning}
            className="h-7 glow-primary"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 mr-1.5" />
                Run Code
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Code Editor */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-secondary/30 border-r border-border flex flex-col items-end pr-2 pt-4 text-xs font-mono text-muted-foreground/50 select-none overflow-hidden">
          {lines.map((_, i) => (
            <div key={i} className="h-6 leading-6">{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full min-h-[300px] bg-transparent pl-14 pr-4 py-4 font-mono text-sm leading-6 text-foreground resize-none focus:outline-none"
          spellCheck={false}
          style={{ tabSize: 2 }}
        />
      </div>

      {/* Output Console */}
      {result && (
        <div className="border-t border-border">
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary/30 border-b border-border">
            <Terminal className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">Output</span>
            <span className={cn(
              "text-xs px-1.5 py-0.5 rounded",
              result.exitCode === 0 
                ? "bg-success/20 text-success" 
                : "bg-destructive/20 text-destructive"
            )}>
              {result.exitCode === 0 ? 'Success' : `Exit: ${result.exitCode}`}
            </span>
          </div>
          <div className="p-4 font-mono text-sm max-h-48 overflow-auto">
            {result.output && (
              <pre className="text-foreground whitespace-pre-wrap">{result.output}</pre>
            )}
            {result.error && (
              <pre className="text-destructive whitespace-pre-wrap">{result.error}</pre>
            )}
            {!result.output && !result.error && (
              <span className="text-muted-foreground italic">No output</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
