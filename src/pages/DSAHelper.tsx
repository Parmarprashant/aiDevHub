import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Card, TextArea, Input } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard } from '../utils/helpers';

export const DSAHelper: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [topic, setTopic] = useState('');
  const [queryType, setQueryType] = useState('explain');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateDSA = async () => {
    if (!topic.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      
      let prompt = '';
      if (queryType === 'explain') {
        prompt = `Explain the "${topic}" data structure or algorithm in detail:
1. Definition and concept
2. Use cases
3. Advantages and disadvantages
4. Time and space complexity
5. Simple example code
6. Real-world applications`;
      } else if (queryType === 'complexity') {
        prompt = `Analyze the time and space complexity of "${topic}":
1. Best case complexity
2. Average case complexity
3. Worst case complexity
4. Space complexity
5. Why these complexities occur
6. How to optimize`;
      } else if (queryType === 'problem') {
        prompt = `Generate a DSA problem related to "${topic}":
1. Problem statement (clear and concise)
2. Constraints
3. Example input/output
4. Solution approach
5. Time and space complexity analysis
6. Hints for solving`;
      }

      const response = await aiService.generateContent(prompt);
      setResponse(response);
    } catch (error) {
      console.error('Error:', error);
      setResponse('Error generating content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyResponse = async () => {
    if (await copyToClipboard(response)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
        <Brain size={32} className="text-accent" />
        <h1 className="text-3xl font-bold">DSA Helper</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <Input
            label="Data Structure or Algorithm"
            placeholder="e.g., Binary Search Tree, Quick Sort, Dynamic Programming"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <div>
            <label className="block text-sm font-medium mb-2">What do you want?</label>
            <select
              value={queryType}
              onChange={(e) => setQueryType(e.target.value)}
              className="input-field w-full"
            >
              <option value="explain">Explain the Concept</option>
              <option value="complexity">Analyze Complexity</option>
              <option value="problem">Generate Practice Problem</option>
            </select>
          </div>

          <Button
            onClick={handleGenerateDSA}
            disabled={loading || !topic.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Generate
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            {loading ? (
              <LoadingSkeleton lines={8} />
            ) : response ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{response}</ReactMarkdown>
              </div>
            ) : (
              <EmptyState
                icon="📚"
                title="Start Learning"
                description="Enter a topic to get started"
              />
            )}
          </Card>

          {response && (
            <Button
              onClick={handleCopyResponse}
              variant="secondary"
              size="md"
              className="w-full"
            >
              {copied ? (
                <>
                  <Check size={20} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={20} />
                  Copy Content
                </>
              )}
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
