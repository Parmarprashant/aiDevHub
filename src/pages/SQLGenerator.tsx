import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Card, TextArea } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard } from '../utils/helpers';

export const SQLGenerator: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [requirement, setRequirement] = useState('');
  const [query, setQuery] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedQuery, setCopiedQuery] = useState(false);

  const handleGenerateSQL = async () => {
    if (!requirement.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      const prompt = `Generate an SQL query for the following requirement:

${requirement}

Provide:
1. The SQL query
2. Clear explanation of what the query does
3. Any important notes or optimizations

Format your response as:
## SQL Query
\`\`\`sql
[Query here]
\`\`\`

## Explanation
[Explanation]

## Notes
[Any important notes]`;

      const response = await aiService.generateContent(prompt);
      
      const queryMatch = response.match(/## SQL Query\s*\n\`\`\`sql\n([\s\S]*?)\n\`\`\`/);
      if (queryMatch) {
        setQuery(queryMatch[1].trim());
      }
      
      setExplanation(response);
    } catch (error) {
      console.error('Error:', error);
      setExplanation('Error generating SQL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyQuery = async () => {
    if (await copyToClipboard(query)) {
      setCopiedQuery(true);
      setTimeout(() => setCopiedQuery(false), 2000);
    }
  };

  if (!apiKey) {
    return (
      <div className="p-8 flex items-center justify-center h-full">
        <EmptyState
          icon="🔑"
          title="API Key Required"
          description="Please configure your Gemini API key in settings."
        />
      </div>
    );
  }

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <Database size={32} className="text-accent" />
        <h1 className="text-3xl font-bold">SQL Query Generator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <TextArea
            label="Describe your SQL requirement"
            placeholder="e.g., Get all users who made purchases in the last 30 days with their total spending"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            rows={8}
          />

          <Button
            onClick={handleGenerateSQL}
            disabled={loading || !requirement.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Generate SQL
          </Button>

          {query && (
            <>
              <div className="p-4 bg-secondary/50 rounded-lg border border-white/10 max-h-48 overflow-y-auto">
                <p className="text-sm font-medium mb-2">Generated Query:</p>
                <code className="text-cyan-400 font-mono text-sm whitespace-pre-wrap break-words">
                  {query}
                </code>
              </div>

              <Button
                onClick={handleCopyQuery}
                variant="secondary"
                size="md"
                className="w-full"
              >
                {copiedQuery ? (
                  <>
                    <Check size={20} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    Copy Query
                  </>
                )}
              </Button>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            {loading ? (
              <LoadingSkeleton lines={8} />
            ) : explanation ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{explanation}</ReactMarkdown>
              </div>
            ) : (
              <EmptyState
                icon="📊"
                title="No Query Yet"
                description="Describe your SQL requirement to generate a query"
              />
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
