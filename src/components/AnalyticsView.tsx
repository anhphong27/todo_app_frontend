import React from 'react';
import { User } from '../types';
import { Leaf, Calendar, Award, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';

interface AnalyticsViewProps {
  user: User;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ user }) => {
  const stats = user.taskStatistics || {
    total: 0,
    by_status: { todo_count: 0, in_progress_count: 0, done_count: 0 },
    created_last_7_days: 0
  };

  const totalNotes = stats.total;
  const createdThisWeek = stats.created_last_7_days;
  const noteLimit = user.noteLimit;

  // Status counts (pending, in_progress, done)
  const draftsCount = stats.by_status.todo_count;
  const inProgressCount = stats.by_status.in_progress_count;
  const completedCount = stats.by_status.done_count;
  
  const statusTotal = draftsCount + inProgressCount + completedCount;

  const draftPct = statusTotal > 0 ? (draftsCount / statusTotal) * 100 : 0;
  const inProgressPct = statusTotal > 0 ? (inProgressCount / statusTotal) * 100 : 0;
  const completedPct = statusTotal > 0 ? (completedCount / statusTotal) * 100 : 0;

  // SVG parameters for standard donut chart
  const radius = 50;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;

  // Dash calculations for three parts
  const strokeDashoffsetDraft = circumference; // starts at top
  const strokeDashoffsetInProgress = circumference - (circumference * draftPct) / 100;
  const strokeDashoffsetCompleted = strokeDashoffsetInProgress - (circumference * inProgressPct) / 100;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title block */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-display font-bold text-[#1b1c1c] dark:text-zinc-100 italic tracking-tight transition-colors">
            Your Creative Pulse
          </h2>
          <p className="text-xs text-gray-400 dark:text-zinc-500 font-sans mt-1">
            Visualizing thoughts, structures, and growth rhythms.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-zinc-400 bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 px-3.5 py-1.5 rounded-full shadow-sm transition-colors duration-300">
          <RotateCw size={12} className="animate-spin text-[#4A5D4E] dark:text-[#BFE982] [animation-duration:8s]" />
          <span>Live from server</span>
        </div>
      </div>

      {/* Stats Cards (3 column grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Total Notes */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-[#fcfaf9] dark:bg-zinc-900/50 border border-[#eae8e7] dark:border-zinc-800/85 rounded-[24px] p-6 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors duration-300"
        >
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#4A5D4E]/5 dark:bg-[#4A5D4E]/10 rounded-full blur-xl" />
          <Leaf className="text-[#4A5D4E] dark:text-[#BFE982] mb-2" size={24} />
          <span className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Total Notes</span>
          <span className="text-5xl font-display font-bold text-[#4A5D4E] dark:text-[#BFE982] mt-1">{totalNotes}</span>
        </motion.div>

        {/* Card 2: Capacity Used */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-[#fcfaf9] dark:bg-zinc-900/50 border border-[#eae8e7] dark:border-zinc-800/85 rounded-[24px] p-6 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors duration-300"
        >
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#D27D56]/5 dark:bg-[#D27D56]/10 rounded-full blur-xl" />
          <Award className="text-[#D27D56] dark:text-[#FE9358] mb-2" size={24} />
          <span className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Capacity Used</span>
          <span className="text-5xl font-display font-bold text-[#D27D56] dark:text-[#FE9358] mt-1">{totalNotes}<span className="text-2xl text-gray-400">/{noteLimit}</span></span>
        </motion.div>

        {/* Card 3: Created This Week */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-[#fcfaf9] dark:bg-zinc-900/50 border border-[#eae8e7] dark:border-zinc-800/85 rounded-[24px] p-6 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors duration-300"
        >
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50 dark:bg-blue-950/15 rounded-full blur-xl" />
          <Calendar className="text-blue-500 dark:text-blue-400 mb-2" size={24} />
          <span className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Created This Week</span>
          <span className="text-5xl font-display font-bold text-gray-700 dark:text-zinc-100 mt-1">{createdThisWeek}</span>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart: Status Distribution */}
        <div className="lg:col-span-2 bg-[#fcfaf9] dark:bg-zinc-900/50 border border-[#eae8e7] dark:border-zinc-800/80 rounded-[24px] p-6 shadow-sm flex flex-col transition-colors duration-300">
          <h3 className="text-lg font-display font-bold italic text-gray-800 dark:text-zinc-100 mb-4">Status Distribution</h3>

          <div className="flex-1 flex flex-col md:flex-row items-center justify-around gap-6 py-2">
            {/* Donut SVG */}
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                {/* Background Track */}
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  className="text-[#eae8e7] dark:text-zinc-800 transition-colors"
                  strokeWidth={strokeWidth}
                />
                {/* Draft Layer */}
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#4A5D4E"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={0} 
                />
                {/* In Progress Layer */}
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#D27D56"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffsetInProgress}
                />
                {/* Completed Layer */}
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#BFE982"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffsetCompleted}
                />
              </svg>

              {/* Inside donut text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-display font-bold text-[#4A5D4E] dark:text-[#BFE982]">
                  {statusTotal > 0 ? '100%' : '0%'}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 dark:text-zinc-500 font-bold">Total Tasks</span>
              </div>
            </div>

            {/* Legend info */}
            <div className="space-y-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#4A5D4E] dark:bg-[#4A5D4E]" />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-200">Pending</span>
                  <span className="text-[10px] text-gray-400 dark:text-zinc-500">{draftsCount} thoughts ({Math.round(draftPct)}%)</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#D27D56]" />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-200">In Progress</span>
                  <span className="text-[10px] text-gray-400 dark:text-zinc-500">{inProgressCount} thoughts ({Math.round(inProgressPct)}%)</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#BFE982]" />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-200">Done</span>
                  <span className="text-[10px] text-gray-400 dark:text-zinc-500">{completedCount} thoughts ({Math.round(completedPct)}%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
