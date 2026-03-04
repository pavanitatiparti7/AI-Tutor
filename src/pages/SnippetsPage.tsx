import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { snippetsService, CodeSnippet, CreateSnippetData } from '@/services/SnippetsService';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, Copy, Plus, Loader2, Code2, X } from 'lucide-react';
import { designPatterns } from '@/data/designPatterns';

export default function SnippetsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [snippets, setSnippets] = useState<CodeSnippet[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');
  const [showNewSnippetModal, setShowNewSnippetModal] = useState(false);
  const [savingSnippet, setSavingSnippet] = useState(false);
  const [newSnippetData, setNewSnippetData] = useState<CreateSnippetData>({
    patternId: '',
    title: '',
    description: '',
    code: '',
    language: 'java',
    tags: []
  });

  useEffect(() => {
    const loadSnippets = async () => {
      if (!user) return;
      try {
        setError('');
        const userSnippets = await snippetsService.getUserSnippets(user.uid, user.uid);
        setSnippets(userSnippets);
      } catch (error: any) {
        console.error('Error loading snippets:', error);
        // Show message but don't break the page
        setError('');
        setSnippets([]); // Show empty state instead of error
        // Only show toast if it's a critical error
        if (!error.message?.includes('Unauthorized')) {
          toast({
            title: 'Note',
            description: 'No snippets saved yet. Start by saving code while learning patterns!',
            variant: 'default'
          });
        }
      } finally {
        setLoading(false);
      }
    };

    loadSnippets();
  }, [user, toast]);

  const handleDelete = async (snippetId: string) => {
    try {
      await snippetsService.deleteSnippet(snippetId);
      setSnippets(snippets.filter(s => s.id !== snippetId));
      toast({
        title: 'Success',
        description: 'Code snippet deleted'
      });
    } catch (error) {
      console.error('Error deleting snippet:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete snippet',
        variant: 'destructive'
      });
    }
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: 'Copied!',
      description: 'Code snippet copied to clipboard'
    });
  };

  const handleSaveSnippet = async () => {
    if (!user || !newSnippetData.title || !newSnippetData.code || !newSnippetData.patternId) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in title, code, and select a pattern',
        variant: 'destructive'
      });
      return;
    }

    setSavingSnippet(true);
    try {
      const snippetId = await snippetsService.createSnippet(user.uid, newSnippetData);
      setSnippets([...snippets, {
        id: snippetId,
        userId: user.uid,
        ...newSnippetData,
        createdAt: new Date(),
        updatedAt: new Date()
      }]);
      
      toast({
        title: 'Success!',
        description: 'Code snippet saved'
      });
      
      setNewSnippetData({
        patternId: '',
        title: '',
        description: '',
        code: '',
        language: 'java',
        tags: []
      });
      setShowNewSnippetModal(false);
    } catch (error: any) {
      console.error('Error saving snippet:', error);
      let errorMessage = 'Failed to save snippet';
      
      // Provide specific error messages
      if (error.message?.includes('Permission denied')) {
        errorMessage = 'Permission denied. Please ensure Firestore rules are configured.';
      } else if (error.message?.includes('Unauthorized')) {
        errorMessage = 'You do not have permission to save snippets.';
      } else if (error.message?.includes('PERMISSION_DENIED')) {
        errorMessage = 'Database permission error. Check Firestore security rules.';
      }
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive'
      });
    } finally {
      setSavingSnippet(false);
    }
  };

  const filteredSnippets = snippets.filter(
    snippet => 
      snippet.title.toLowerCase().includes(filter.toLowerCase()) ||
      snippet.description.toLowerCase().includes(filter.toLowerCase())
  );

  const getPatternName = (patternId: string) => {
    return designPatterns.find(p => p.id === patternId)?.name || patternId;
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign In Required</CardTitle>
            <CardDescription>Please sign in to view your code snippets</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Code Snippets</h1>
              <p className="text-gray-600 mt-1">Save and manage your custom code examples</p>
            </div>
            <Button className="gap-2" onClick={() => setShowNewSnippetModal(true)}>
              <Plus className="h-4 w-4" />
              New Snippet
            </Button>
          </div>

          {/* Search */}
          <Input
            placeholder="Search snippets by title or description..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full"
          />

          {/* Snippets Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
            </div>
          ) : filteredSnippets.length === 0 ? (
            <Card className="border-2 border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Code2 className="h-12 w-12 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-600">No snippets yet</h3>
                <p className="text-gray-500 mt-2">
                  {filter ? 'No snippets match your search' : 'Create your first code snippet while learning patterns'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {filteredSnippets.map((snippet) => (
                <Card key={snippet.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2">
                          {snippet.title}
                          <Badge variant="secondary">{getPatternName(snippet.patternId)}</Badge>
                        </CardTitle>
                        <CardDescription className="mt-2">{snippet.description}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleCopy(snippet.code)}
                          title="Copy code"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(snippet.id)}
                          title="Delete snippet"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                      <pre className="text-gray-100 text-sm font-mono whitespace-pre-wrap">
                        {snippet.code}
                      </pre>
                    </div>
                    <div className="flex gap-2 mt-4 flex-wrap">
                      {snippet.tags.map((tag) => (
                        <Badge key={tag} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-4">
                      Created {new Date(snippet.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* New Snippet Modal */}
      <Dialog open={showNewSnippetModal} onOpenChange={setShowNewSnippetModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white via-blue-50 to-indigo-50 border-indigo-200 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Save Code Snippet</DialogTitle>
            <DialogDescription className="text-gray-700 font-medium">Save your code snippet to the library</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Pattern Selection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-800">Pattern</label>
              <select
                value={newSnippetData.patternId}
                onChange={(e) => setNewSnippetData({ ...newSnippetData, patternId: e.target.value })}
                className="w-full px-3 py-2 border-2 border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 text-gray-900 font-medium hover:border-indigo-400 transition-colors"
              >
                <option value="">Select a pattern...</option>
                {designPatterns.map(pattern => (
                  <option key={pattern.id} value={pattern.id}>{pattern.name}</option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-800">Title</label>
              <Input
                placeholder="Snippet title"
                value={newSnippetData.title}
                onChange={(e) => setNewSnippetData({ ...newSnippetData, title: e.target.value })}
                className="border-2 border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white/80 placeholder:text-gray-500 text-gray-900 font-medium"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-800">Description</label>
              <Textarea
                placeholder="Brief description of what this code does"
                value={newSnippetData.description}
                onChange={(e) => setNewSnippetData({ ...newSnippetData, description: e.target.value })}
                rows={2}
                className="border-2 border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white/80 placeholder:text-gray-500 text-gray-900 font-medium"
              />
            </div>

            {/* Code */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-800">Code</label>
              <Textarea
                placeholder="Your code here..."
                value={newSnippetData.code}
                onChange={(e) => setNewSnippetData({ ...newSnippetData, code: e.target.value })}
                rows={8}
                className="font-mono text-sm border-2 border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white/90 placeholder:text-gray-500 text-gray-900"
              />
            </div>

            {/* Language */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-800">Language</label>
              <select
                value={newSnippetData.language}
                onChange={(e) => setNewSnippetData({ ...newSnippetData, language: e.target.value })}
                className="w-full px-3 py-2 border-2 border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 text-gray-900 font-medium hover:border-indigo-400 transition-colors"
              >
                <option value="java">Java</option>
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="csharp">C#</option>
                <option value="cpp">C++</option>
                <option value="ruby">Ruby</option>
                <option value="go">Go</option>
              </select>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-800">Tags (comma separated)</label>
              <Input
                placeholder="e.g. inheritance, polymorphism, design"
                value={newSnippetData.tags.join(', ')}
                onChange={(e) => setNewSnippetData({ 
                  ...newSnippetData, 
                  tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                })}
                className="border-2 border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white/80 placeholder:text-gray-500 text-gray-900 font-medium"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSaveSnippet}
                disabled={savingSnippet}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold shadow-lg"
              >
                {savingSnippet && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {savingSnippet ? 'Saving...' : 'Save Snippet'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowNewSnippetModal(false)}
                disabled={savingSnippet}
                className="border-2 border-indigo-300 text-gray-700 hover:bg-indigo-50 font-semibold"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
