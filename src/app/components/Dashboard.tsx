import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  Trophy,
  Target,
  TrendingUp,
  Award,
  CheckCircle2,
  Clock,
  BarChart3,
} from 'lucide-react';
import { useProgress } from '@/app/contexts/ProgressContext';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { topics, testResults, achievements, getOverallProgress, getCompletedTopicsCount, getAverageTestScore } = useProgress();

  const overallProgress = getOverallProgress();
  const completedTopics = getCompletedTopicsCount();
  const averageScore = getAverageTestScore();
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;

  const recentTests = testResults.slice(-3).reverse();

  const stats = [
    {
      icon: BookOpen,
      label: 'Topics Completed',
      value: completedTopics,
      total: topics.length,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      iconColor: 'text-blue-500',
    },
    {
      icon: Target,
      label: 'Overall Progress',
      value: `${overallProgress}%`,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
      iconColor: 'text-purple-500',
    },
    {
      icon: TrendingUp,
      label: 'Average Score',
      value: averageScore > 0 ? `${averageScore}%` : 'N/A',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
      iconColor: 'text-green-500',
    },
    {
      icon: Trophy,
      label: 'Achievements',
      value: unlockedAchievements,
      total: achievements.length,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-500/10',
      iconColor: 'text-amber-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome Back!</h1>
        <p className="text-muted-foreground">Track your progress and continue your SQL mastery journey</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.bgColor} p-3 rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">
                  {stat.value}
                </span>
                {stat.total !== undefined && (
                  <span className="text-sm text-muted-foreground">/ {stat.total}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-2 bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Clock className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-semibold text-foreground">Recent Test Results</h2>
          </div>

          {recentTests.length > 0 ? (
            <div className="space-y-4">
              {recentTests.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${test.passed ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                      {test.passed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Target className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{test.testName}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{test.level} Level</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">
                      {test.score}/{test.totalQuestions}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {Math.round((test.score / test.totalQuestions) * 100)}%
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground mb-4">No test results yet</p>
              <button
                onClick={() => onNavigate('tests')}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Take Your First Test
              </button>
            </div>
          )}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-semibold text-foreground">Achievements</h2>
          </div>

          <div className="space-y-3">
            {achievements.slice(0, 5).map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  achievement.unlocked
                    ? 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20'
                    : 'bg-secondary/30 opacity-50'
                }`}
              >
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-foreground">{achievement.title}</h3>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </div>
                {achievement.unlocked && (
                  <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                )}
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => onNavigate('achievements')}
            className="w-full mt-4 px-4 py-2 bg-secondary hover:bg-secondary/70 text-foreground rounded-lg transition-all text-sm font-medium"
          >
            View All Achievements
          </button>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <button
          onClick={() => onNavigate('learn')}
          className="group bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 hover:shadow-xl transition-all"
        >
          <BookOpen className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-semibold mb-1">Continue Learning</h3>
          <p className="text-sm text-blue-100">Explore SQL topics</p>
        </button>

        <button
          onClick={() => onNavigate('practice')}
          className="group bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 hover:shadow-xl transition-all"
        >
          <Target className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-semibold mb-1">Practice Problems</h3>
          <p className="text-sm text-purple-100">Sharpen your skills</p>
        </button>

        <button
          onClick={() => onNavigate('tests')}
          className="group bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 hover:shadow-xl transition-all"
        >
          <Trophy className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-semibold mb-1">Take a Test</h3>
          <p className="text-sm text-green-100">Evaluate your knowledge</p>
        </button>
      </motion.div>
    </div>
  );
};
