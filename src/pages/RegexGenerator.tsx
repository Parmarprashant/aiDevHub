import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Regex, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Card, TextArea } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard } from '../utils/helpers';

export const RegexGenerator: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [description, setDescription] = useState('');
  const [regex, setRegex] = useState('');
  const [explanation, setExplanation] = useState('');
  const [testString, setTestString] = useState('');
  const [testResult, setTestResult] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedRegex, setCopiedRegex] = useState(false);

  const handleGenerateRegex = async () => {
    if (!description.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      const prompt = `Generate a regular expression for: ${description}

Provide:
1. The regex pattern
2. Detailed explanation of each part
3. Example test cases (valid and invalid)

Format:
## Regex Pattern
\`\`\`
[regex here]
\`\`\`

## Explanation
[Detailed explanation]

## Examples
[Examples]`;

      const response = await aiService.generateContent(prompt);
      
      const regexMatch = response.match(/## Regex Pattern\s*\n\`\`\`\n([\s\S]*?)\n\`\`\`/);
      if (regexMatch) {
        setRegex(regexMatch[1].trim());
      }
      
      setExplanation(response);
    } catch (error) {
      console.error('Error:', error);
      setExplanation('Error generating regex. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTestRegex = () => {
    if (!regex || !testString) {
      setTestResult(null);
      return;
    }

    try {
      const regexObj = new RegExp(regex);
      setTestResult(regexObj.test(testString));
    } catch (error) {
      setTestResult(false);
    }
  };

  const handleCopyRegex = async () => {
    if (await copyToClipboard(regex)) {
      setCopiedRegex(true);
      setTimeout(() => setCopiedRegex(false), 2000);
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
        <Regex size={32} className="text-accent" />
        <h1 className="text-3xl font-bold">Regex Generator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <TextArea
            label="Describe what you want to match"
            placeholder="e.g., Match email addresses, Match valid URLs, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />

          <Button
            onClick={handleGenerateRegex}
            disabled={loading || !description.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Generate Regex
          </Button>

          {regex && (
            <>
              <div className="p-4 bg-secondary/50 rounded-lg border border-white/10">
                <p className="text-sm font-medium mb-2">Generated Pattern:</p>
                <code className="text-accent font-mono break-all">{regex}</code>
              </div>

              <Button
                onClick={handleCopyRegex}
                variant="secondary"
                size="md"
                className="w-full"
              >
                {copiedRegex ? (
                  <>
                    <Check size={20} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    Copy Regex
                  </>
                )}
              </Button>
            </>
          )}

          {regex && (
            <>
              <div className="border-t border-white/10 pt-4 mt-2">
                <label className="block text-sm font-medium mb-2">Test Your Regex</label>
                <input
                  type="text"
                  value={testString}
                  onChange={(e) => setTestString(e.target.value)}
                  placeholder="Enter text to test..."
                  className="input-field w-full mb-2"
                />
                <Button
                  onClick={handleTestRegex}
                  variant="secondary"
                  size="md"
                  className="w-full"
                >
                  Test
                </Button>

                {testResult !== null && (
                  <div
                    className={`mt-3 p-3 rounded-lg ${
                      testResult
                        ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                        : 'bg-red-500/10 border border-red-500/30 text-red-400'
                    }`}
                  >
                    {testResult ? '✓ Match found!' : '✗ No match'}
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            <h3 className="text-lg font-semibold mb-3">Explanation</h3>
            {loading ? (
              <LoadingSkeleton lines={8} />
            ) : explanation ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{explanation}</ReactMarkdown>
              </div>
            ) : (
              <EmptyState
                icon="🔍"
                title="No Pattern Yet"
                description="Describe your pattern to generate a regex"
              />
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
