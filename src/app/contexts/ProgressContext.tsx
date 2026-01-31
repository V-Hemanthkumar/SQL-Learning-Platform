import React, { createContext, useContext, useState, useEffect } from 'react';
import { sqlCurriculum } from '@/app/data/sqlCurriculum';

export interface Topic {
  id: string;
  title: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
  progress: number;
}

export interface TestResult {
  id: string;
  testName: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  score: number;
  totalQuestions: number;
  date: string;
  passed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

interface ProgressContextType {
  topics: Topic[];
  testResults: TestResult[];
  achievements: Achievement[];
  updateTopicProgress: (topicId: string, progress: number) => void;
  completeTest: (result: TestResult) => void;
  unlockAchievement: (achievementId: string) => void;
  getOverallProgress: () => number;
  getCompletedTopicsCount: () => number;
  getAverageTestScore: () => number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    // Load saved progress from localStorage
    const savedTopics = localStorage.getItem('sql_learn_topics');
    const savedTests = localStorage.getItem('sql_learn_tests');
    const savedAchievements = localStorage.getItem('sql_learn_achievements');

    if (savedTopics) {
      setTopics(JSON.parse(savedTopics));
    } else {
      // Initialize topics from curriculum
      const initialTopics = sqlCurriculum.map(topic => ({
        id: topic.id,
        title: topic.title,
        category: topic.category,
        level: topic.level,
        completed: false,
        progress: 0,
      }));
      setTopics(initialTopics);
      localStorage.setItem('sql_learn_topics', JSON.stringify(initialTopics));
    }

    if (savedTests) setTestResults(JSON.parse(savedTests));
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    } else {
      // Initialize default achievements
      setAchievements(defaultAchievements);
    }
  }, []);

  const updateTopicProgress = (topicId: string, progress: number) => {
    setTopics((prev) => {
      const updated = prev.map((topic) =>
        topic.id === topicId
          ? { ...topic, progress, completed: progress >= 100 }
          : topic
      );
      localStorage.setItem('sql_learn_topics', JSON.stringify(updated));
      return updated;
    });
  };

  const completeTest = (result: TestResult) => {
    setTestResults((prev) => {
      const updated = [...prev, result];
      localStorage.setItem('sql_learn_tests', JSON.stringify(updated));
      return updated;
    });

    // Check for test-related achievements
    checkTestAchievements(result);
  };

  const unlockAchievement = (achievementId: string) => {
    setAchievements((prev) => {
      const updated = prev.map((achievement) =>
        achievement.id === achievementId && !achievement.unlocked
          ? { ...achievement, unlocked: true, unlockedDate: new Date().toISOString() }
          : achievement
      );
      localStorage.setItem('sql_learn_achievements', JSON.stringify(updated));
      return updated;
    });
  };

  const checkTestAchievements = (result: TestResult) => {
    if (result.score === result.totalQuestions) {
      unlockAchievement('perfect-score');
    }
    if (result.passed) {
      if (result.level === 'beginner') unlockAchievement('first-test');
      if (result.level === 'advanced') unlockAchievement('advanced-master');
    }
  };

  const getOverallProgress = () => {
    if (topics.length === 0) return 0;
    const totalProgress = topics.reduce((sum, topic) => sum + topic.progress, 0);
    return Math.round(totalProgress / topics.length);
  };

  const getCompletedTopicsCount = () => {
    return topics.filter((topic) => topic.completed).length;
  };

  const getAverageTestScore = () => {
    if (testResults.length === 0) return 0;
    const totalScore = testResults.reduce((sum, result) => sum + (result.score / result.totalQuestions) * 100, 0);
    return Math.round(totalScore / testResults.length);
  };

  return (
    <ProgressContext.Provider
      value={{
        topics,
        testResults,
        achievements,
        updateTopicProgress,
        completeTest,
        unlockAchievement,
        getOverallProgress,
        getCompletedTopicsCount,
        getAverageTestScore,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

const defaultAchievements: Achievement[] = [
  {
    id: 'first-test',
    title: 'First Steps',
    description: 'Complete your first test',
    icon: '🎯',
    unlocked: false,
  },
  {
    id: 'perfect-score',
    title: 'Perfect Score',
    description: 'Get 100% on any test',
    icon: '⭐',
    unlocked: false,
  },
  {
    id: 'advanced-master',
    title: 'Advanced Master',
    description: 'Pass an advanced level test',
    icon: '🏆',
    unlocked: false,
  },
  {
    id: 'consistent-learner',
    title: 'Consistent Learner',
    description: 'Complete 10 topics',
    icon: '📚',
    unlocked: false,
  },
  {
    id: 'sql-expert',
    title: 'SQL Expert',
    description: 'Complete all topics',
    icon: '💎',
    unlocked: false,
  },
];