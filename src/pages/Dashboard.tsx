import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Code,
  FileText,
  Bug,
  Brain,
  Regex,
  Database,
  ArrowRight,
} from 'lucide-react';
import { Card } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { useAppStore } from '../store/appStore';

const tools = [
  {
    title: 'AI Chatbot',
    description: 'Chat with AI powered by Gemini',
    icon: MessageCircle,
    href: '/chatbot',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Code Reviewer',
    description: 'Analyze and review your code',
    icon: Code,
    href: '/code-reviewer',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'README Generator',
    description: 'Generate professional READMEs',
    icon: FileText,
    href: '/readme-generator',
    color: 'from-green-500 to-teal-500',
  },
  {
    title: 'Bug Fixer',
    description: 'Fix bugs with AI assistance',
    icon: Bug,
    href: '/bug-fixer',
    color: 'from-red-500 to-orange-500',
  },
  {
    title: 'DSA Helper',
    description: 'Learn data structures & algorithms',
    icon: Brain,
    href: '/dsa-helper',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Regex Generator',
    description: 'Generate regex patterns',
    icon: Regex,
    href: '/regex-generator',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'SQL Generator',
    description: 'Generate SQL queries',
    icon: Database,
    href: '/sql-generator',
    color: 'from-sky-500 to-blue-500',
  },
  {
    title: 'Notes Summarizer',
    description: 'Summarize your notes',
    icon: FileText,
    href: '/notes-summarizer',
    color: 'from-emerald-500 to-teal-500',
  },
];

export const Dashboard: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="p-8">
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl font-bold mb-4">
          Welcome to <span className="gradient-text">AI DevHub</span>
        </h1>
        <p className="text-muted text-lg max-w-2xl mb-6">
          Your all-in-one AI-powered developer workspace. Access powerful AI tools to enhance your coding workflow.
        </p>

        {!apiKey && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-lg flex items-center justify-between">
            <p className="text-yellow-100">Please configure your API key in settings to use the tools.</p>
            <Link to="/settings">
              <Button variant="outline" size="sm">
                Go to Settings
              </Button>
            </Link>
          </div>
        )}
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <motion.div key={tool.href} variants={item}>
              <Link to={tool.href} className="group">
                <Card className="h-full flex flex-col justify-between hover:border-accent/50 transition-all duration-300 cursor-pointer">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${tool.color} w-fit mb-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{tool.title}</h3>
                    <p className="text-muted text-sm">{tool.description}</p>
                  </div>
                  <div className="flex items-center text-accent group-hover:translate-x-1 transition-transform mt-4">
                    <span className="text-sm font-medium">Open</span>
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
