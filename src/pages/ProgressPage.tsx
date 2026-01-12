import { Header } from '@/components/Header';
import { ProgressStats } from '@/components/ProgressStats';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProgress } from '@/context/ProgressContext';
import { designPatterns } from '@/data/designPatterns';
import { Link } from 'react-router-dom';
import { CategoryBadge } from '@/components/CategoryBadge';
import { CheckCircle, Clock, Trophy, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

export default function ProgressPage() {
  const { progress } = useProgress();

  const recentQuizzes = progress.quizResults.slice(-5).reverse();
  
  const patternProgressList = designPatterns.map(pattern => {
    const patternProgress = progress.patternProgress.find(p => p.patternId === pattern.id);
    return {
      ...pattern,
      progress: patternProgress
    };
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Your Progress</h1>
          <p className="text-muted-foreground">
            Track your learning journey through design patterns
          </p>
        </div>

        <ProgressStats />

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          {/* Pattern Progress */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Pattern Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-96 overflow-y-auto">
              {patternProgressList.map(pattern => (
                <Link 
                  key={pattern.id} 
                  to={`/pattern/${pattern.id}`}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      pattern.progress?.learned 
                        ? "bg-success/20" 
                        : "bg-muted"
                    )}>
                      {pattern.progress?.learned ? (
                        <CheckCircle className="w-4 h-4 text-success" />
                      ) : (
                        <Clock className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{pattern.name}</p>
                      <div className="flex items-center gap-2">
                        <CategoryBadge category={pattern.category} size="sm" />
                        {pattern.progress?.quizzesTaken ? (
                          <span className="text-xs text-muted-foreground">
                            Best: {pattern.progress.bestScore}%
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Recent Quizzes */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-warning" />
                Recent Quiz Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentQuizzes.length > 0 ? (
                <div className="space-y-3">
                  {recentQuizzes.map((result, i) => {
                    const pattern = designPatterns.find(p => p.id === result.patternId);
                    return (
                      <div 
                        key={i}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                      >
                        <div>
                          <p className="font-medium text-sm">{pattern?.name || 'Mixed'} Quiz</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(result.date), { addSuffix: true })}
                          </p>
                        </div>
                        <div className={cn(
                          "text-lg font-bold",
                          result.score >= 80 ? "text-success" :
                          result.score >= 50 ? "text-warning" : "text-destructive"
                        )}>
                          {result.score}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Trophy className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground mb-4">No quizzes taken yet</p>
                  <Link to="/quiz">
                    <Button size="sm">Take Your First Quiz</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
