import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Copy, Check, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Card, Input, TextArea } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { copyToClipboard, downloadFile } from '../utils/helpers';

export const READMEGenerator: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [readme, setReadme] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateREADME = async () => {
    if (!projectName.trim() || !apiKey) return;

    setLoading(true);
    try {
      const aiService = getAIService(apiKey);
      const prompt = `Generate a professional README.md file for a project with the following details:

Project Name: ${projectName}
Description: ${description || 'Not provided'}
Features: ${features || 'Not provided'}
Technologies: ${technologies || 'Not provided'}

Create a well-structured README with:
- Project title and description
- Features section
- Tech stack
- Installation instructions (generic)
- Usage instructions (generic)
- Contributing guidelines
- License section

Use markdown formatting. Make it professional and startup-quality.`;

      const response = await aiService.generateContent(prompt);
      setReadme(response);
    } catch (error) {
      console.error('Error:', error);
      setReadme('Error generating README. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyREADME = async () => {
    if (await copyToClipboard(readme)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadREADME = () => {
    downloadFile(readme, 'README.md', 'text/markdown');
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
        <h1 className="text-3xl font-bold">README Generator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <Input
            label="Project Name"
            placeholder="My Awesome Project"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />

          <TextArea
            label="Description"
            placeholder="Brief description of your project..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />

          <TextArea
            label="Features"
            placeholder="List main features (comma-separated)"
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
            rows={3}
          />

          <TextArea
            label="Technologies"
            placeholder="List technologies used (comma-separated)"
            value={technologies}
            onChange={(e) => setTechnologies(e.target.value)}
            rows={3}
          />

          <Button
            onClick={handleGenerateREADME}
            disabled={loading || !projectName.trim()}
            isLoading={loading}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Generate README
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="flex-1 overflow-y-auto">
            {loading ? (
              <LoadingSkeleton lines={8} />
            ) : readme ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{readme}</ReactMarkdown>
              </div>
            ) : (
              <EmptyState
                icon="📄"
                title="No README Yet"
                description="Fill in the details and generate your professional README"
              />
            )}
          </Card>

          {readme && (
            <div className="flex gap-3">
              <Button
                onClick={handleCopyREADME}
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
                onClick={handleDownloadREADME}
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
