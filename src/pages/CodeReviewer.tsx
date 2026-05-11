import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code as CodeIcon, Copy, Check } from 'lucide-react';
import Editor from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import { Card, TextArea } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard, parseLanguage } from '../utils/helpers';

export const CodeReviewer: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedReview, setCopiedReview] = useState(false);

  const handleReviewCode = async () => {
    if (!code.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      const prompt = `Review the following ${language} code and provide:
1. Bugs and issues
2. Performance optimizations
3. Code complexity explanation
4. Best practice suggestions

Code:
\`\`\`${language}
${code}
\`\`\``;

      const response = await aiService.generateContent(prompt);
      setReview(response);
    } catch (error) {
      console.error('Error:', error);
      setReview('Error reviewing code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyReview = async () => {
    if (await copyToClipboard(review)) {
      setCopiedReview(true);
      setTimeout(() => setCopiedReview(false), 2000);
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
        <CodeIcon size={32} className="text-accent" />
        <h1 className="text-3xl font-bold">Code Reviewer</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <div>
            <label className="block text-sm font-medium mb-2">Programming Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="input-field w-full"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="csharp">C#</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
              <option value="php">PHP</option>
              <option value="ruby">Ruby</option>
            </select>
          </div>

          <div className="flex-1 min-h-0 rounded-lg overflow-hidden border border-white/10">
            <Editor
              language={language}
              value={code}
              onChange={(value) => setCode(value || '')}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
              }}
            />
          </div>

          <Button
            onClick={handleReviewCode}
            disabled={loading || !code.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Review Code
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            {loading ? (
              <LoadingSkeleton lines={5} />
            ) : review ? (
              <div>
                <ReactMarkdown className="prose prose-invert max-w-none">
                  {review}
                </ReactMarkdown>
              </div>
            ) : (
              <EmptyState
                icon="📝"
                title="No Review Yet"
                description="Submit code to get started with the review"
              />
            )}
          </Card>

          {review && (
            <Button
              onClick={handleCopyReview}
              variant="secondary"
              size="md"
              className="w-full"
            >
              {copiedReview ? (
                <>
                  <Check size={20} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={20} />
                  Copy Review
                </>
              )}
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
