import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  themeVariables: {
    primaryColor: '#22d3ee',
    primaryTextColor: '#f8fafc',
    primaryBorderColor: '#22d3ee',
    lineColor: '#64748b',
    secondaryColor: '#7c3aed',
    tertiaryColor: '#1e293b',
    background: '#0f172a',
    mainBkg: '#1e293b',
    nodeBorder: '#22d3ee',
    clusterBkg: '#1e293b',
    clusterBorder: '#334155',
    titleColor: '#f8fafc',
    actorTextColor: '#f8fafc',
    actorBkg: '#1e293b',
    actorBorder: '#22d3ee',
    signalColor: '#f8fafc',
    signalTextColor: '#f8fafc',
    noteBkgColor: '#1e293b',
    noteTextColor: '#f8fafc',
    noteBorderColor: '#22d3ee'
  },
  flowchart: {
    htmlLabels: true,
    curve: 'basis'
  }
});

export function MermaidDiagram({ chart, className = '' }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current || !chart) return;
      
      try {
        setError(null);
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        containerRef.current.innerHTML = svg;
      } catch (err) {
        console.error('Mermaid rendering error:', err);
        setError('Unable to render diagram');
      }
    };

    renderDiagram();
  }, [chart]);

  if (error) {
    return (
      <div className={`flex items-center justify-center p-8 bg-secondary/50 rounded-lg ${className}`}>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className={`flex justify-center items-center p-6 bg-secondary/30 rounded-lg overflow-auto ${className}`}
    />
  );
}
