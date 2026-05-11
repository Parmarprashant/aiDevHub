import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Copy, Check, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Card, TextArea } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard, downloadFile } from '../utils/helpers';

export const NotesSummarizer: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [notes, setNotes] = useState('');
  const [summaryType, setSummaryType] = useState('concise');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSummarize = async () => {
    if (!notes.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      
      let prompt = '';
      if (summaryType === 'concise') {
        prompt = `Summarize the following notes into a concise summary:

${notes}

Provide a brief, well-organized summary capturing the key points.`;
      } else if (summaryType === 'bullets') {
        prompt = `Create a bullet-point summary of the following notes:

${notes}

Organize the main points into clear bullet points.`;
      } else if (summaryType === 'detailed') {
        prompt = `Create a detailed summary with sections:

${notes}

Organize the summary into logical sections with explanations.`;
      }

      const response = await aiService.generateContent(prompt);
      setSummary(response);
    } catch (error) {
      console.error('Error:', error);
      setSummary('Error summarizing notes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopySummary = async () => {
    if (await copyToClipboard(summary)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadSummary = () => {
    downloadFile(summary, 'summary.md', 'text/markdown');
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
        <FileText size={32} className="text-accent" />
        <h1 className="text-3xl font-bold">Notes Summarizer</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <TextArea
            label="Paste your notes"
            placeholder="Paste long notes, articles, or text here..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={10}
          />

          <div>
            <label className="block text-sm font-medium mb-2">Summary Style</label>
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value)}
              className="input-field w-full"
            >
              <option value="concise">Concise Summary</option>
              <option value="bullets">Bullet Points</option>
              <option value="detailed">Detailed Summary</option>
            </select>
          </div>

          <Button
            onClick={handleSummarize}
            disabled={loading || !notes.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Summarize
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            <h3 className="text-lg font-semibold mb-3">Summary</h3>
            {loading ? (
              <LoadingSkeleton lines={8} />
            ) : summary ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{summary}</ReactMarkdown>
              </div>
            ) : (
              <EmptyState
                icon="✍️"
                title="No Summary Yet"
                description="Paste your notes and generate a summary"
              />
            )}
          </Card>

          {summary && (
            <div className="flex gap-3">
              <Button
                onClick={handleCopySummary}
                variant="secondary"
                size="md"
                className="flex-1"
              >
                {copied ? (
                  <>
                    <Check size={20} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    Copy
                  </>
                )}
              </Button>
              <Button
                onClick={handleDownloadSummary}
                variant="primary"
                size="md"
                className="flex-1"
              >
                <Download size={20} />
                Download
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
