import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { analyzeAndFindPattern, designPatterns } from '@/data/designPatterns';
import { useProgress } from '@/context/ProgressContext';
import { useAuth } from '@/context/AuthContext';
import { Sparkles, ArrowRight, Lightbulb, Code2, Layers, Workflow, LogIn, UserPlus } from 'lucide-react';

const exampleProblems = [
  {
    icon: Lightbulb,
    title: "Single Instance",
    text: "I need to ensure my application has only one database connection that is shared across all modules."
  },
  {
    icon: Layers,
    title: "Dynamic Behavior",
    text: "My e-commerce app needs to support multiple payment methods that can be switched at runtime."
  },
  {
    icon: Workflow,
    title: "Event System",
    text: "When stock prices change, multiple UI components need to update automatically."
  }
];

export default function Index() {
  const [problemStatement, setProblemStatement] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const { addProblemSubmission } = useProgress();
  const { user } = useAuth();

  const handleAnalyze = async () => {
    if (!problemStatement.trim()) return;
    
    // Redirect to login if not authenticated
    if (!user) {
      navigate('/signup');
      return;
    }
    
    setIsAnalyzing(true);
    addProblemSubmission();
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const pattern = analyzeAndFindPattern(problemStatement);
    setIsAnalyzing(false);
    
    if (pattern) {
      navigate(`/pattern/${pattern.id}`, { 
        state: { problemStatement, fromAnalysis: true } 
      });
    }
  };

  const handleExampleClick = (text: string) => {
    setProblemStatement(text);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-30" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" />
        
        <div className="container relative mx-auto px-6 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">AI-Powered Pattern Recognition</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Master <span className="gradient-text">Design Patterns</span>
              <br />
              Through Practice
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Describe your software design problem and get instant pattern recommendations 
              with UML diagrams, code examples, and interactive quizzes.
            </p>

            {/* Auth CTA - Show if not logged in */}
            {!user && (
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <Button
                  onClick={() => navigate('/signup')}
                  size="lg"
                  className="gap-2 glow-primary"
                >
                  <UserPlus className="w-5 h-5" />
                  Sign Up Free
                </Button>
                <Button
                  onClick={() => navigate('/login')}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <LogIn className="w-5 h-5" />
                  Sign In
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Problem Input Section */}
      <section className="container mx-auto px-6 pb-20">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Auth Prompt - Show if not logged in */}
          {!user && (
            <Card className="border-primary/50 bg-primary/5">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <h3 className="text-lg font-semibold">Ready to Master Design Patterns?</h3>
                  <p className="text-sm text-muted-foreground">Create your account to start learning with personalized progress tracking and saved code snippets.</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button onClick={() => navigate('/signup')} className="gap-2">
                      <UserPlus className="w-4 h-4" />
                      Create Account
                    </Button>
                    <Button onClick={() => navigate('/login')} variant="outline" className="gap-2">
                      <LogIn className="w-4 h-4" />
                      Sign In
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          <Card className="glass-card glow-primary animate-fade-in">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <Code2 className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">Describe Your Problem</h2>
              </div>
              
              <Textarea
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="Example: I need to create different types of documents (PDF, Word, Excel) without knowing the exact type at compile time. The document creation logic should be hidden from the client code..."
                className="min-h-[140px] bg-background/50 border-border/50 resize-none text-base"
              />
              
              <Button 
                onClick={handleAnalyze}
                disabled={!problemStatement.trim() || isAnalyzing}
                className="w-full h-12 text-base font-semibold glow-primary"
              >
                {isAnalyzing ? (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : !user ? (
                  <>
                    Sign Up to Analyze
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                ) : (
                  <>
                    Identify Pattern
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Example Problems */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-muted-foreground text-center">
              Try an example problem
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {exampleProblems.map(({ icon: Icon, title, text }) => (
                <button
                  key={title}
                  onClick={() => handleExampleClick(text)}
                  className="group p-4 text-left rounded-lg border border-border/50 bg-card/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm">{title}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{text}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Pattern Categories Preview */}
          <div className="grid md:grid-cols-3 gap-4 pt-8">
            {[
              { name: 'Creational', count: designPatterns.filter(p => p.category === 'Creational').length, color: 'bg-creational', desc: 'Object creation' },
              { name: 'Structural', count: designPatterns.filter(p => p.category === 'Structural').length, color: 'bg-structural', desc: 'Class composition' },
              { name: 'Behavioral', count: designPatterns.filter(p => p.category === 'Behavioral').length, color: 'bg-behavioral', desc: 'Object interaction' }
            ].map(({ name, count, color, desc }) => (
              <div 
                key={name}
                className="flex items-center gap-4 p-4 rounded-lg border border-border/50 bg-card/30"
              >
                <div className={`w-3 h-12 rounded-full ${color}`} />
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-xs text-muted-foreground">{count} patterns • {desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
