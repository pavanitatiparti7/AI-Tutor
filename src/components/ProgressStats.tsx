import { useProgress } from '@/context/ProgressContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { designPatterns } from '@/data/designPatterns';
import { BookOpen, Target, Trophy, TrendingUp } from 'lucide-react';

export function ProgressStats() {
  const { progress } = useProgress();

  const totalPatterns = designPatterns.length;
  const learnedCount = progress.patternsLearned.length;
  const learnedPercentage = Math.round((learnedCount / totalPatterns) * 100);
  
  const totalQuizzes = progress.quizResults.length;
  const averageScore = totalQuizzes > 0
    ? Math.round(progress.quizResults.reduce((sum, r) => sum + r.score, 0) / totalQuizzes)
    : 0;

  const stats = [
    {
      icon: Target,
      label: 'Problems Submitted',
      value: progress.problemsSubmitted,
      color: 'text-primary'
    },
    {
      icon: BookOpen,
      label: 'Patterns Learned',
      value: `${learnedCount}/${totalPatterns}`,
      color: 'text-creational'
    },
    {
      icon: Trophy,
      label: 'Quizzes Taken',
      value: totalQuizzes,
      color: 'text-structural'
    },
    {
      icon: TrendingUp,
      label: 'Average Score',
      value: `${averageScore}%`,
      color: 'text-behavioral'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ icon: Icon, label, value, color }) => (
          <Card key={label} className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-secondary ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg">Learning Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Patterns Mastered</span>
              <span className="font-medium">{learnedPercentage}%</span>
            </div>
            <Progress value={learnedPercentage} className="h-2" />
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-creational">
                {designPatterns.filter(p => p.category === 'Creational' && progress.patternsLearned.includes(p.id)).length}
                /{designPatterns.filter(p => p.category === 'Creational').length}
              </p>
              <p className="text-xs text-muted-foreground">Creational</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-structural">
                {designPatterns.filter(p => p.category === 'Structural' && progress.patternsLearned.includes(p.id)).length}
                /{designPatterns.filter(p => p.category === 'Structural').length}
              </p>
              <p className="text-xs text-muted-foreground">Structural</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-behavioral">
                {designPatterns.filter(p => p.category === 'Behavioral' && progress.patternsLearned.includes(p.id)).length}
                /{designPatterns.filter(p => p.category === 'Behavioral').length}
              </p>
              <p className="text-xs text-muted-foreground">Behavioral</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
