import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { QuizCard } from '@/components/QuizCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getQuizQuestionsForPattern, getRandomQuizQuestions, QuizQuestion } from '@/data/quizQuestions';
import { designPatterns } from '@/data/designPatterns';
import { useProgress } from '@/context/ProgressContext';
import { Trophy, RotateCcw, BookOpen, Target, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function QuizPage() {
  const [searchParams] = useSearchParams();
  const patternId = searchParams.get('pattern');
  const { addQuizResult } = useProgress();
  
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = useMemo<QuizQuestion[]>(() => {
    if (patternId) {
      return getQuizQuestionsForPattern(patternId);
    }
    return getRandomQuizQuestions(5);
  }, [patternId]);

  const pattern = patternId ? designPatterns.find(p => p.id === patternId) : null;

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentIndex(0);
    setScore(0);
    setQuizComplete(false);
  };

  const handleAnswer = (correct: boolean) => {
    if (correct) setScore(prev => prev + 1);
    
    if (currentIndex === questions.length - 1) {
      setQuizComplete(true);
      if (patternId) {
        addQuizResult(patternId, score + (correct ? 1 : 0), questions.length);
      }
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const scorePercentage = Math.round((score / questions.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8 max-w-3xl">
        {!quizStarted ? (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                <Trophy className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold">
                {pattern ? `${pattern.name} Pattern Quiz` : 'Design Pattern Quiz'}
              </h1>
              <p className="text-muted-foreground max-w-md mx-auto">
                {pattern 
                  ? `Test your understanding of the ${pattern.name} pattern with ${questions.length} questions.`
                  : `Challenge yourself with ${questions.length} random questions covering various design patterns.`
                }
              </p>
            </div>

            <Card className="glass-card max-w-sm mx-auto">
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Questions</span>
                  <span className="font-semibold">{questions.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-semibold">
                    {pattern ? 'Pattern Specific' : 'Mixed'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Difficulty</span>
                  <span className="font-semibold text-warning">Intermediate</span>
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleStartQuiz} size="lg" className="glow-primary">
              <Target className="w-5 h-5 mr-2" />
              Start Quiz
            </Button>

            {!pattern && (
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-3">Or quiz on a specific pattern:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {designPatterns.slice(0, 4).map(p => (
                    <Link key={p.id} to={`/quiz?pattern=${p.id}`}>
                      <Button variant="outline" size="sm">{p.name}</Button>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : quizComplete ? (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className={cn(
                "w-24 h-24 mx-auto rounded-full flex items-center justify-center",
                scorePercentage >= 80 ? "bg-success/20" : 
                scorePercentage >= 50 ? "bg-warning/20" : "bg-destructive/20"
              )}>
                <Star className={cn(
                  "w-12 h-12",
                  scorePercentage >= 80 ? "text-success" : 
                  scorePercentage >= 50 ? "text-warning" : "text-destructive"
                )} />
              </div>
              <h1 className="text-3xl font-bold">Quiz Complete!</h1>
              <p className="text-muted-foreground">
                {scorePercentage >= 80 ? "Excellent work! You've mastered this pattern!" :
                 scorePercentage >= 50 ? "Good effort! Keep practicing to improve." :
                 "Keep learning! Review the pattern and try again."}
              </p>
            </div>

            <Card className="glass-card max-w-sm mx-auto">
              <CardHeader>
                <CardTitle className="text-center">Your Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="text-5xl font-bold gradient-text">
                  {score}/{questions.length}
                </div>
                <div className="text-2xl text-muted-foreground">
                  {scorePercentage}%
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={handleStartQuiz} className="glow-primary">
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              {pattern && (
                <Link to={`/pattern/${pattern.id}`}>
                  <Button variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Review Pattern
                  </Button>
                </Link>
              )}
              <Link to="/patterns">
                <Button variant="outline">
                  Explore Patterns
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {pattern ? `${pattern.name} Quiz` : 'Design Pattern Quiz'}
              </h2>
              <span className="text-sm text-muted-foreground">
                Score: {score}/{currentIndex}
              </span>
            </div>
            
            <QuizCard
              question={questions[currentIndex]}
              onAnswer={handleAnswer}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
            />
          </div>
        )}
      </main>
    </div>
  );
}
