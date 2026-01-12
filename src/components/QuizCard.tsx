import { useState } from 'react';
import { QuizQuestion } from '@/data/quizQuestions';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizCardProps {
  question: QuizQuestion;
  onAnswer: (correct: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
}

export function QuizCard({ question, onAnswer, questionNumber, totalQuestions }: QuizCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedIndex(index);
  };

  const handleSubmit = () => {
    if (selectedIndex === null) return;
    setShowResult(true);
  };

  const handleNext = () => {
    const isCorrect = selectedIndex === question.correctIndex;
    onAnswer(isCorrect);
    setSelectedIndex(null);
    setShowResult(false);
  };

  const isCorrect = selectedIndex === question.correctIndex;

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <CardContent className="p-0 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className={cn(
            "text-xs px-2 py-1 rounded-full",
            question.type === 'concept' 
              ? "bg-primary/20 text-primary" 
              : "bg-accent/20 text-accent"
          )}>
            {question.type === 'concept' ? 'Concept' : 'Scenario'}
          </span>
        </div>

        <div className="space-y-2">
          <HelpCircle className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold leading-relaxed">
            {question.question}
          </h3>
        </div>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={showResult}
              className={cn(
                "w-full p-4 text-left rounded-lg border transition-all duration-200",
                "hover:border-primary/50 hover:bg-primary/5",
                selectedIndex === index && !showResult && "border-primary bg-primary/10",
                showResult && index === question.correctIndex && "border-success bg-success/10",
                showResult && selectedIndex === index && index !== question.correctIndex && "border-destructive bg-destructive/10",
                showResult && selectedIndex !== index && index !== question.correctIndex && "opacity-50"
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border",
                  selectedIndex === index ? "bg-primary text-primary-foreground border-primary" : "border-border"
                )}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showResult && index === question.correctIndex && (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                )}
                {showResult && selectedIndex === index && index !== question.correctIndex && (
                  <XCircle className="w-5 h-5 text-destructive" />
                )}
              </div>
            </button>
          ))}
        </div>

        {showResult && (
          <div className={cn(
            "p-4 rounded-lg border animate-fade-in",
            isCorrect ? "bg-success/10 border-success/30" : "bg-destructive/10 border-destructive/30"
          )}>
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              )}
              <div>
                <p className={cn("font-semibold mb-1", isCorrect ? "text-success" : "text-destructive")}>
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </p>
                <p className="text-sm text-muted-foreground">{question.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          {!showResult ? (
            <Button 
              onClick={handleSubmit} 
              disabled={selectedIndex === null}
              className="glow-primary"
            >
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext} className="glow-primary">
              {questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
