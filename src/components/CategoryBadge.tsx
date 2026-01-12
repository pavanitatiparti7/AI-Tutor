import { PatternCategory } from '@/data/designPatterns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  category: PatternCategory;
  size?: 'sm' | 'default' | 'lg';
}

const categoryStyles: Record<PatternCategory, string> = {
  Creational: 'bg-creational text-creational-foreground',
  Structural: 'bg-structural text-structural-foreground',
  Behavioral: 'bg-behavioral text-behavioral-foreground'
};

const sizeStyles = {
  sm: 'text-xs px-2 py-0.5',
  default: 'text-sm px-2.5 py-1',
  lg: 'text-base px-3 py-1.5'
};

export function CategoryBadge({ category, size = 'default' }: CategoryBadgeProps) {
  return (
    <Badge className={cn(categoryStyles[category], sizeStyles[size], 'font-semibold')}>
      {category}
    </Badge>
  );
}
