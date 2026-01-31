import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Lightbulb, CheckCircle2, XCircle, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { practiceProblems, type PracticeProblem } from '@/app/data/practiceProblems';

export const Practice: React.FC = () => {
  const [selectedProblem, setSelectedProblem] = useState<PracticeProblem | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');

  const filteredProblems = selectedDifficulty === 'all'
    ? practiceProblems
    : practiceProblems.filter(p => p.difficulty === selectedDifficulty);

  if (selectedProblem) {
    return <ProblemSolver problem={selectedProblem} onBack={() => setSelectedProblem(null)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">Practice Problems</h1>
        <p className="text-muted-foreground">Sharpen your SQL skills with hands-on challenges</p>
      </motion.div>

      {/* Difficulty Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 flex-wrap"
      >
        {(['all', 'easy', 'medium', 'hard'] as const).map((difficulty) => (
          <button
            key={difficulty}
            onClick={() => setSelectedDifficulty(difficulty)}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              selectedDifficulty === difficulty
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'bg-secondary hover:bg-secondary/70 text-foreground'
            }`}
          >
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredProblems.map((problem, index) => (
            <motion.div
              key={problem.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => setSelectedProblem(problem)}
              className="group bg-card border border-border rounded-xl p-5 hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <Code2 className="w-6 h-6 text-purple-500" />
                <span className={`text-xs px-3 py-1 rounded-full ${
                  problem.difficulty === 'easy' ? 'bg-green-500/10 text-green-600' :
                  problem.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-600' :
                  'bg-red-500/10 text-red-600'
                }`}>
                  {problem.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-purple-600 transition-colors">
                {problem.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-3">{problem.category}</p>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ProblemSolver: React.FC<{ problem: PracticeProblem; onBack: () => void }> = ({ problem, onBack }) => {
  const [userQuery, setUserQuery] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    // In a real app, you would validate the query
  };

  const isCorrect = submitted && userQuery.trim().toLowerCase().replace(/\s+/g, ' ') === 
                     problem.solution.toLowerCase().replace(/\s+/g, ' ');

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
        Back to Problems
      </motion.button>

      {/* Problem Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`rounded-2xl p-8 text-white ${
          problem.difficulty === 'easy' ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
          problem.difficulty === 'medium' ? 'bg-gradient-to-br from-yellow-500 to-orange-600' :
          'bg-gradient-to-br from-red-500 to-pink-600'
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <span className="text-sm px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
            {problem.difficulty}
          </span>
          <Code2 className="w-6 h-6 opacity-70" />
        </div>
        <h1 className="text-4xl font-bold mb-2">{problem.title}</h1>
        <p className="text-white/90 mb-4">{problem.category}</p>
        <p className="text-white/90">{problem.description}</p>
      </motion.div>

      {/* Task */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <h2 className="text-xl font-semibold text-foreground mb-3">Task</h2>
        <p className="text-foreground">{problem.task}</p>
      </motion.div>

      {/* SQL Editor */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Your SQL Query</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setShowHints(!showHints)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/70 rounded-lg transition-all text-sm"
            >
              <Lightbulb className="w-4 h-4" />
              {showHints ? 'Hide' : 'Show'} Hints
            </button>
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/70 rounded-lg transition-all text-sm"
            >
              {showSolution ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              Solution
            </button>
          </div>
        </div>

        <textarea
          value={userQuery}
          onChange={(e) => setUserQuery(e.target.value)}
          placeholder="Write your SQL query here..."
          className="w-full h-48 p-4 bg-slate-900 text-green-400 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button
          onClick={handleSubmit}
          className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Check Answer
        </button>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-lg flex items-start gap-3 ${
              isCorrect ? 'bg-green-500/10 border border-green-500/30' : 'bg-yellow-500/10 border border-yellow-500/30'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-600 mb-1">Correct! Well done! 🎉</p>
                  <p className="text-sm text-foreground">Your solution matches the expected answer.</p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-yellow-600 mb-1">Not quite right</p>
                  <p className="text-sm text-foreground">Review the hints or check the solution to learn more.</p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Hints */}
      <AnimatePresence>
        {showHints && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-blue-500" />
                <h2 className="text-xl font-semibold text-foreground">Hints</h2>
              </div>
              <ul className="space-y-2">
                {problem.hints.map((hint, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-2 text-foreground"
                  >
                    <span className="text-blue-500 font-bold">{index + 1}.</span>
                    <span>{hint}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Solution */}
      <AnimatePresence>
        {showSolution && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Solution</h2>
              <pre className="bg-slate-900 text-blue-300 p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4">
                {problem.solution}
              </pre>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-2">Explanation</h3>
                <p className="text-foreground">{problem.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
