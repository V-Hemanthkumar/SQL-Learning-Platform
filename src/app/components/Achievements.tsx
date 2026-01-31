import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, Lock } from 'lucide-react';
import { useProgress } from '@/app/contexts/ProgressContext';

export const Achievements: React.FC = () => {
  const { achievements } = useProgress();

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const progress = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">Achievements</h1>
        <p className="text-muted-foreground">Track your learning milestones and accomplishments</p>
      </motion.div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">{unlockedCount} / {totalCount}</h2>
            <p className="text-amber-100">Achievements Unlocked</p>
          </div>
        </div>
        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-white rounded-full"
          />
        </div>
        <p className="text-sm text-amber-100 mt-2">{progress}% Complete</p>
      </motion.div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
            className={`rounded-xl p-6 border-2 transition-all ${
              achievement.unlocked
                ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30 hover:shadow-xl'
                : 'bg-card border-border opacity-60'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-5xl">{achievement.icon}</div>
              {achievement.unlocked ? (
                <CheckCircle2 className="w-6 h-6 text-amber-500" />
              ) : (
                <Lock className="w-6 h-6 text-muted-foreground" />
              )}
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-2">
              {achievement.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {achievement.description}
            </p>

            {achievement.unlocked && achievement.unlockedDate && (
              <p className="text-xs text-amber-600">
                Unlocked on {new Date(achievement.unlockedDate).toLocaleDateString()}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
