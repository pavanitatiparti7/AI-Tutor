import { useState } from 'react';
import { Header } from '@/components/Header';
import { PatternCard } from '@/components/PatternCard';
import { designPatterns, PatternCategory } from '@/data/designPatterns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories: (PatternCategory | 'All')[] = ['All', 'Creational', 'Structural', 'Behavioral'];

const categoryColors: Record<PatternCategory | 'All', string> = {
  All: 'bg-primary text-primary-foreground',
  Creational: 'bg-creational text-creational-foreground',
  Structural: 'bg-structural text-structural-foreground',
  Behavioral: 'bg-behavioral text-behavioral-foreground'
};

export default function PatternsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<PatternCategory | 'All'>('All');
  const navigate = useNavigate();

  const filteredPatterns = designPatterns.filter(pattern => {
    const matchesSearch = pattern.name.toLowerCase().includes(search.toLowerCase()) ||
      pattern.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || pattern.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedPatterns = {
    Creational: filteredPatterns.filter(p => p.category === 'Creational'),
    Structural: filteredPatterns.filter(p => p.category === 'Structural'),
    Behavioral: filteredPatterns.filter(p => p.category === 'Behavioral')
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Design Pattern Library</h1>
          <p className="text-muted-foreground">
            Explore all {designPatterns.length} design patterns organized by category
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patterns..."
              className="pl-10 bg-secondary border-border/50"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            {categories.map(cat => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "transition-all",
                  activeCategory === cat && categoryColors[cat]
                )}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Pattern Grid */}
        {activeCategory === 'All' ? (
          Object.entries(groupedPatterns).map(([category, patterns]) => (
            patterns.length > 0 && (
              <section key={category} className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn(
                    "w-3 h-8 rounded-full",
                    category === 'Creational' && 'bg-creational',
                    category === 'Structural' && 'bg-structural',
                    category === 'Behavioral' && 'bg-behavioral'
                  )} />
                  <h2 className="text-xl font-semibold">{category} Patterns</h2>
                  <span className="text-sm text-muted-foreground">({patterns.length})</span>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {patterns.map(pattern => (
                    <PatternCard
                      key={pattern.id}
                      pattern={pattern}
                      onClick={() => navigate(`/pattern/${pattern.id}`)}
                    />
                  ))}
                </div>
              </section>
            )
          ))
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPatterns.map(pattern => (
              <PatternCard
                key={pattern.id}
                pattern={pattern}
                onClick={() => navigate(`/pattern/${pattern.id}`)}
              />
            ))}
          </div>
        )}

        {filteredPatterns.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No patterns found matching your criteria</p>
          </div>
        )}
      </main>
    </div>
  );
}
