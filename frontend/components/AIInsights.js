"use client";

import { AnimatePresence, motion } from "framer-motion";

function StatCard({ label, value }) {
  return (
    <div className="statCard">
      <span>{label}</span>
      <motion.strong
        key={String(value)}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {value}
      </motion.strong>
    </div>
  );
}

export default function AIInsights({ metrics, thinking, status, error }) {
  return (
    <motion.aside
      className="insights glass"
      initial={{ x: 30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2>AI Insights</h2>
      <AnimatePresence mode="wait">
        {thinking ? (
          <motion.div
            key="thinking"
            className="thinking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="spinner" />
            <p>AI THINKING</p>
          </motion.div>
        ) : (
          <motion.div
            key="stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="stats"
          >
            <StatCard label="Score" value={metrics.score} />
            <StatCard label="Nodes Explored" value={metrics.nodesExplored} />
            <StatCard label="Time Taken" value={`${metrics.timeTaken.toFixed(4)}s`} />
            <StatCard label="Pruned" value={metrics.pruned} />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="statusLine">{error || status}</div>
    </motion.aside>
  );
}
