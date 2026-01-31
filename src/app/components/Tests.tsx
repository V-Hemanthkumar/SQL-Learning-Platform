import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Clock, CheckCircle2, XCircle, ArrowLeft, Award } from 'lucide-react';
import { tests, type Test, type TestQuestion } from '@/app/data/tests';
import { useProgress } from '@/app/contexts/ProgressContext';

export const Tests: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  const filteredTests = selectedLevel === 'all'
    ? tests
    : tests.filter(t => t.level === selectedLevel);

  if (selectedTest) {
    return <TestTaker test={selectedTest} onBack={() => setSelectedTest(null)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">Level-Based Tests</h1>
        <p className="text-muted-foreground">Evaluate your SQL knowledge and track your progress</p>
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
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                : 'bg-secondary hover:bg-secondary/70 text-foreground'
            }`}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredTests.map((test, index) => (
            <motion.div
              key={test.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all"
            >
              <div className={`inline-flex p-3 rounded-xl mb-4 ${
                test.level === 'beginner' ? 'bg-green-500/10' :
                test.level === 'intermediate' ? 'bg-blue-500/10' :
                'bg-purple-500/10'
              }`}>
                <Trophy className={`w-8 h-8 ${
                  test.level === 'beginner' ? 'text-green-500' :
                  test.level === 'intermediate' ? 'text-blue-500' :
                  'text-purple-500'
                }`} />
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-2">{test.title}</h3>
              
              <span className={`inline-block text-xs px-3 py-1 rounded-full mb-3 ${
                test.level === 'beginner' ? 'bg-green-500/10 text-green-600' :
                test.level === 'intermediate' ? 'bg-blue-500/10 text-blue-600' :
                'bg-purple-500/10 text-purple-600'
              }`}>
                {test.level}
              </span>

              <p className="text-sm text-muted-foreground mb-4">{test.description}</p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Trophy className="w-4 h-4" />
                  <span>{test.questions.length} Questions</span>
                </div>
                {test.timeLimit && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{test.timeLimit} minutes</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Award className="w-4 h-4" />
                  <span>Passing: {test.passingScore}%</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedTest(test)}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Start Test
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const TestTaker: React.FC<{ test: Test; onBack: () => void }> = ({ test, onBack }) => {
  const { completeTest } = useProgress();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(test.questions.length).fill(-1));
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(test.timeLimit ? test.timeLimit * 60 : null);

  useEffect(() => {
    if (timeRemaining === null || showResults) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev === null || prev <= 0) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, showResults]);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < test.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
    
    // Calculate score
    const correctAnswers = answers.filter((answer, index) => 
      answer === test.questions[index].correctAnswer
    ).length;
    
    const score = correctAnswers;
    const percentage = Math.round((correctAnswers / test.questions.length) * 100);
    const passed = percentage >= test.passingScore;

    // Save to progress
    completeTest({
      id: Math.random().toString(36).substr(2, 9),
      testName: test.title,
      level: test.level,
      score: correctAnswers,
      totalQuestions: test.questions.length,
      date: new Date().toISOString(),
      passed,
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    return <TestResults test={test} answers={answers} onBack={onBack} />;
  }

  const question = test.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / test.questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">{test.title}</h1>
          <p className="text-muted-foreground">Question {currentQuestion + 1} of {test.questions.length}</p>
        </div>
        {timeRemaining !== null && (
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
            timeRemaining < 60 ? 'bg-red-500/10 text-red-600' : 'bg-blue-500/10 text-blue-600'
          }`}>
            <Clock className="w-5 h-5" />
            <span className="font-mono text-lg font-semibold">{formatTime(timeRemaining)}</span>
          </div>
        )}
      </motion.div>

      {/* Progress Bar */}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
          className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
        />
      </div>

      {/* Question */}
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="bg-card border border-border rounded-2xl p-8"
      >
        <h2 className="text-2xl font-semibold text-foreground mb-6">{question.question}</h2>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                answers[currentQuestion] === index
                  ? 'border-green-500 bg-green-500/10'
                  : 'border-border hover:border-green-500/50 hover:bg-secondary'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  answers[currentQuestion] === index
                    ? 'border-green-500 bg-green-500'
                    : 'border-muted-foreground'
                }`}>
                  {answers[currentQuestion] === index && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-foreground">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="px-6 py-3 bg-secondary hover:bg-secondary/70 text-foreground rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentQuestion === test.questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={answers.includes(-1)}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Test
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Next
          </button>
        )}
      </div>

      {/* Question Navigator */}
      <div className="bg-card border border-border rounded-xl p-4">
        <p className="text-sm text-muted-foreground mb-3">Question Navigator</p>
        <div className="flex flex-wrap gap-2">
          {test.questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                index === currentQuestion
                  ? 'bg-green-500 text-white'
                  : answers[index] !== -1
                  ? 'bg-green-500/20 text-green-600'
                  : 'bg-secondary text-muted-foreground hover:bg-secondary/70'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const TestResults: React.FC<{ test: Test; answers: number[]; onBack: () => void }> = ({ test, answers, onBack }) => {
  const correctAnswers = answers.filter((answer, index) => 
    answer === test.questions[index].correctAnswer
  ).length;
  
  const percentage = Math.round((correctAnswers / test.questions.length) * 100);
  const passed = percentage >= test.passingScore;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl p-8 text-white text-center ${
          passed
            ? 'bg-gradient-to-br from-green-500 to-emerald-600'
            : 'bg-gradient-to-br from-orange-500 to-red-600'
        }`}
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
          {passed ? (
            <Trophy className="w-10 h-10" />
          ) : (
            <Award className="w-10 h-10" />
          )}
        </div>
        <h1 className="text-4xl font-bold mb-2">
          {passed ? 'Congratulations! 🎉' : 'Good Effort!'}
        </h1>
        <p className="text-xl mb-4">{passed ? 'You passed the test!' : 'Keep practicing to improve'}</p>
        <div className="text-6xl font-bold mb-2">{percentage}%</div>
        <p className="text-lg">
          {correctAnswers} out of {test.questions.length} correct
        </p>
      </motion.div>

      {/* Question Review */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Review Your Answers</h2>
        {test.questions.map((question, index) => {
          const isCorrect = answers[index] === question.correctAnswer;
          return (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card border border-border rounded-xl p-6"
            >
              <div className="flex items-start gap-3 mb-3">
                {isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">
                    Question {index + 1}: {question.question}
                  </h3>
                  
                  {!isCorrect && (
                    <div className="mb-2">
                      <p className="text-sm text-red-600 mb-1">Your answer:</p>
                      <p className="text-sm text-muted-foreground">{question.options[answers[index]]}</p>
                    </div>
                  )}
                  
                  <div className="mb-2">
                    <p className="text-sm text-green-600 mb-1">Correct answer:</p>
                    <p className="text-sm font-semibold text-foreground">{question.options[question.correctAnswer]}</p>
                  </div>
                  
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mt-3">
                    <p className="text-sm text-foreground">{question.explanation}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 py-3 bg-secondary hover:bg-secondary/70 text-foreground rounded-lg font-semibold transition-all"
        >
          Back to Tests
        </button>
      </div>
    </div>
  );
};
