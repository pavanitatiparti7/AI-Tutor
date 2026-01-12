import { useParams, useLocation, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { CategoryBadge } from '@/components/CategoryBadge';
import { CodeBlock } from '@/components/CodeBlock';
import { CodePlayground } from '@/components/CodePlayground';
import { MermaidDiagram } from '@/components/MermaidDiagram';
import { PatternCard } from '@/components/PatternCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { designPatterns, getAlternativePatterns } from '@/data/designPatterns';
import { getRunnableCode } from '@/data/runnableExamples';
import { useProgress } from '@/context/ProgressContext';
import { CheckCircle, XCircle, Trophy, BookOpen, ChevronLeft, Sparkles, Play } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PatternDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { markPatternLearned } = useProgress();
  
  const pattern = designPatterns.find(p => p.id === id);
  const alternatives = pattern ? getAlternativePatterns(pattern) : [];
  const fromAnalysis = location.state?.fromAnalysis;
  const problemStatement = location.state?.problemStatement;

  useEffect(() => {
    if (pattern) {
      markPatternLearned(pattern.id);
    }
  }, [pattern, markPatternLearned]);

  if (!pattern) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Pattern not found</h1>
          <Link to="/patterns">
            <Button>View All Patterns</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <Link 
            to={fromAnalysis ? "/" : "/patterns"} 
            className="text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {fromAnalysis ? "Back to Analyzer" : "All Patterns"}
          </Link>
        </div>

        {/* Analysis Result Banner */}
        {fromAnalysis && problemStatement && (
          <Card className="glass-card mb-8 border-primary/30 animate-fade-in">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-primary mb-2">Analysis Complete</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Based on your problem description:
                  </p>
                  <blockquote className="text-sm italic text-muted-foreground pl-4 border-l-2 border-primary/50">
                    "{problemStatement.slice(0, 150)}..."
                  </blockquote>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pattern Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <CategoryBadge category={pattern.category} size="lg" />
            <h1 className="text-3xl md:text-4xl font-bold">{pattern.name} Pattern</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            {pattern.description}
          </p>
        </div>

        {/* When to Use / Not Use */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="glass-card animate-slide-in-right">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-success">
                <CheckCircle className="w-5 h-5" />
                When to Use
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pattern.whenToUse.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-success/20 text-success flex items-center justify-center flex-shrink-0 text-xs font-semibold">
                      {i + 1}
                    </span>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card animate-slide-in-right" style={{ animationDelay: '100ms' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <XCircle className="w-5 h-5" />
                When Not to Use
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pattern.whenNotToUse.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-destructive/20 text-destructive flex items-center justify-center flex-shrink-0 text-xs font-semibold">
                      !
                    </span>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* UML and Code Tabs */}
        <Tabs defaultValue="uml" className="mb-8">
          <TabsList className="bg-secondary mb-6">
            <TabsTrigger value="uml">UML Diagram</TabsTrigger>
            <TabsTrigger value="code">Java Code</TabsTrigger>
            <TabsTrigger value="playground" className="flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5" />
              Playground
            </TabsTrigger>
            <TabsTrigger value="explanation">Explanation</TabsTrigger>
          </TabsList>

          <TabsContent value="uml" className="animate-fade-in">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Class Diagram</CardTitle>
              </CardHeader>
              <CardContent>
                <MermaidDiagram chart={pattern.umlDiagram} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="code" className="animate-fade-in">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Implementation Example</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock code={pattern.javaCode} language="java" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="playground" className="animate-fade-in">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5 text-primary" />
                  Interactive Code Playground
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Modify the code and run it directly in your browser. Experiment with the pattern!
                </p>
              </CardHeader>
              <CardContent>
                <CodePlayground initialCode={getRunnableCode(pattern.id)} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="explanation" className="animate-fade-in">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Code Walkthrough</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {pattern.codeExplanation}
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Alternative Patterns</h2>
            <p className="text-sm text-muted-foreground mb-4">
              These patterns solve similar problems and might be worth considering:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {alternatives.map(alt => (
                <PatternCard 
                  key={alt.id} 
                  pattern={alt} 
                  compact 
                  onClick={() => navigate(`/pattern/${alt.id}`)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <Link to={`/quiz?pattern=${pattern.id}`}>
            <Button className="glow-primary">
              <Trophy className="w-4 h-4 mr-2" />
              Take Quiz on {pattern.name}
            </Button>
          </Link>
          <Link to="/patterns">
            <Button variant="outline">
              <BookOpen className="w-4 h-4 mr-2" />
              Explore More Patterns
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
