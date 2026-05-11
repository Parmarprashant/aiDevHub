import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bug, Copy, Check } from 'lucide-react';
import Editor from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import { Card, TextArea } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard } from '../utils/helpers';

export const BugFixer: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [fixedCode, setFixedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFixBug = async () => {
    if (!code.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      const prompt = `Analyze this buggy code and provide:
1. A clear explanation of the bugs
2. The corrected/fixed code

Buggy Code:
\`\`\`
${code}
\`\`\`

Provide the response in the following format:
## Bugs Found
[Detailed explanation of bugs]

## Fixed Code
\`\`\`
[Fixed code here]
\`\`\``;

      const response = await aiService.generateContent(prompt);
      setExplanation(response);
      
      const fixedMatch = response.match(/## Fixed Code\s*\n\`\`\`(?:\w+)?\n([\s\S]*?)\n\`\`\`/);
      if (fixedMatch) {
        setFixedCode(fixedMatch[1]);
      }
    } catch (error) {
      console.error('Error:', error);
      setExplanation('Error analyzing code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = async () => {
    if (await copyToClipboard(fixedCode)) {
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
        <Bug size={32} className="text-accent" />
        <h1 className="text-3xl font-bold">Bug Fixer</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <label className="block text-sm font-medium">Buggy Code</label>
          <div className="flex-1 min-h-0 rounded-lg overflow-hidden border border-white/10">
            <Editor
              language="javascript"
              value={code}
              onChange={(value) => setCode(value || '')}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
              }}
            />
          </div>

          <Button
            onClick={handleFixBug}
            disabled={loading || !code.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Find & Fix Bugs
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto">
            <h3 className="text-lg font-semibold mb-3">Analysis</h3>
            {loading ? (
              <LoadingSkeleton lines={5} />
            ) : explanation ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{explanation}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-muted">Submit code to see analysis</p>
            )}
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <label className="block text-sm font-medium">Fixed Code</label>
          <div className="flex-1 min-h-0 rounded-lg overflow-hidden border border-white/10">
            <Editor
              language="javascript"
              value={fixedCode}
              theme="vs-dark"
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
              }}
            />
          </div>

          {fixedCode && (
            <Button
              onClick={handleCopyCode}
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
                  Copy Fixed Code
                </>
              )}
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
