import { DesignPattern, PatternCategory } from '@/data/designPatterns';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PatternCardProps {
  pattern: DesignPattern;
  onClick?: () => void;
  compact?: boolean;
}

const categoryStyles: Record<PatternCategory, string> = {
  Creational: 'bg-creational text-creational-foreground',
  Structural: 'bg-structural text-structural-foreground',
  Behavioral: 'bg-behavioral text-behavioral-foreground'
};

export function PatternCard({ pattern, onClick, compact = false }: PatternCardProps) {
  return (
    <Card 
      className={cn(
        "glass-card cursor-pointer group transition-all duration-300 hover:glow-primary hover:border-primary/50",
        compact ? "p-4" : "p-6"
      )}
      onClick={onClick}
    >
      <CardHeader className="p-0">
        <div className="flex items-start justify-between mb-3">
          <Badge className={cn("font-medium", categoryStyles[pattern.category])}>
            {pattern.category}
          </Badge>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
        <CardTitle className={cn(
          "group-hover:text-primary transition-colors",
          compact ? "text-lg" : "text-xl"
        )}>
          {pattern.name}
        </CardTitle>
        {!compact && (
          <CardDescription className="mt-2 line-clamp-2">
            {pattern.description}
          </CardDescription>
        )}
      </CardHeader>
    </Card>
  );
}
