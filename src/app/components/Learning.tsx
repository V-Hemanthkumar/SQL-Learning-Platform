import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  Circle,
  Code2,
  Lightbulb,
  ArrowLeft,
  Clock
} from 'lucide-react';
import { sqlCurriculum, getCategorizedTopics, type SQLTopic } from '@/app/data/sqlCurriculum';
import { useProgress } from '@/app/contexts/ProgressContext';

export const Learning: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<SQLTopic | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const { topics: progressTopics, updateTopicProgress } = useProgress();

  const getTopicProgress = (topicId: string) => {
    const progress = progressTopics.find(t => t.id === topicId);
    return progress ? progress.progress : 0;
  };

  const filteredTopics = selectedLevel === 'all' 
    ? sqlCurriculum 
    : sqlCurriculum.filter(t => t.level === selectedLevel);

  const handleTopicComplete = (topicId: string) => {
    updateTopicProgress(topicId, 100);
  };

  if (selectedTopic) {
    return <TopicDetail topic={selectedTopic} onBack={() => setSelectedTopic(null)} onComplete={handleTopicComplete} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">SQL Learning Path</h1>
        <p className="text-muted-foreground">Master SQL from fundamentals to advanced concepts</p>
      </motion.div>

      {/* Level Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 flex-wrap"
      >
        {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((level) => (
          <button
            key={level}
            onClick={() => setSelectedLevel(level)}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              selectedLevel === level
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'bg-secondary hover:bg-secondary/70 text-foreground'
            }`}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredTopics.map((topic, index) => {
            const progress = getTopicProgress(topic.id);
            const isCompleted = progress >= 100;

            return (
              <motion.div
                key={topic.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedTopic(topic)}
                className="group bg-card border border-border rounded-xl p-5 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg ${
                    topic.level === 'beginner' ? 'bg-green-500/10' :
                    topic.level === 'intermediate' ? 'bg-blue-500/10' :
                    'bg-purple-500/10'
                  }`}>
                    <BookOpen className={`w-5 h-5 ${
                      topic.level === 'beginner' ? 'text-green-500' :
                      topic.level === 'intermediate' ? 'text-blue-500' :
                      'text-purple-500'
                    }`} />
                  </div>
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-blue-600 transition-colors">
                  {topic.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{topic.category}</p>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {topic.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{progress}% complete</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    topic.level === 'beginner' ? 'bg-green-500/10 text-green-600' :
                    topic.level === 'intermediate' ? 'bg-blue-500/10 text-blue-600' :
                    'bg-purple-500/10 text-purple-600'
                  }`}>
                    {topic.level}
                  </span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

const TopicDetail: React.FC<{ 
  topic: SQLTopic; 
  onBack: () => void; 
  onComplete: (topicId: string) => void;
}> = ({ topic, onBack, onComplete }) => {
  return (
    <div className="space-y-6">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Topics
      </motion.button>

      {/* Topic Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className={`text-sm px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm`}>
              {topic.level}
            </span>
          </div>
          <Clock className="w-6 h-6 opacity-70" />
        </div>
        <h1 className="text-4xl font-bold mb-2">{topic.title}</h1>
        <p className="text-blue-100 mb-4">{topic.category}</p>
        <p className="text-white/90">{topic.description}</p>
      </motion.div>

      {/* Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-blue-500" />
          <h2 className="text-xl font-semibold text-foreground">Explanation</h2>
        </div>
        <p className="text-foreground leading-relaxed">{topic.content.explanation}</p>
      </motion.div>

      {/* Syntax */}
      {topic.content.syntax && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Code2 className="w-5 h-5 text-purple-500" />
            <h2 className="text-xl font-semibold text-foreground">Syntax</h2>
          </div>
          <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto font-mono text-sm">
            {topic.content.syntax}
          </pre>
        </motion.div>
      )}

      {/* Examples */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-green-500" />
          <h2 className="text-xl font-semibold text-foreground">Examples</h2>
        </div>
        {topic.content.examples.map((example, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <h3 className="font-semibold text-foreground mb-3">{example.title}</h3>
            <pre className="bg-slate-900 text-blue-300 p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4">
              {example.code}
            </pre>
            <p className="text-muted-foreground">{example.explanation}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Key Points */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <h2 className="text-xl font-semibold text-foreground">Key Points</h2>
        </div>
        <ul className="space-y-2">
          {topic.content.keyPoints.map((point, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className="flex items-start gap-2 text-foreground"
            >
              <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>{point}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Complete Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={() => {
          onComplete(topic.id);
          onBack();
        }}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all flex items-center justify-center gap-2"
      >
        <CheckCircle2 className="w-5 h-5" />
        Mark as Complete
      </motion.button>
    </div>
  );
};