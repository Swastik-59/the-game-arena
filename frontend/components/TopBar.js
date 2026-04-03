"use client";

import { motion } from "framer-motion";
import { GAME } from "@/lib/gameLogic";

export default function TopBar({
  game,
  algorithm,
  depth,
  onGameChange,
  onAlgorithmChange,
  onDepthChange,
  onRestart,
  locked
}) {
  return (
    <motion.div
      className="topBar glass"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="controlGroup">
        <label>Game</label>
        <select value={game} onChange={(e) => onGameChange(e.target.value)} disabled={locked}>
          <option value={GAME.TIC_TAC_TOE}>Tic-Tac-Toe</option>
          <option value={GAME.CONNECT4}>Connect 4</option>
        </select>
      </div>

      <div className="controlGroup">
        <label>Algorithm</label>
        <div className="pillToggle">
          <button
            type="button"
            className={algorithm === "minimax" ? "active" : ""}
            onClick={() => onAlgorithmChange("minimax")}
            disabled={locked}
          >
            Minimax
          </button>
          <button
            type="button"
            className={algorithm === "alphabeta" ? "active" : ""}
            onClick={() => onAlgorithmChange("alphabeta")}
            disabled={locked}
          >
            Alpha-Beta
          </button>
        </div>
      </div>

      <div className="controlGroup">
        <div className="depthHeader">
          <label>Depth</label>
          <span className="depthValue">{depth}</span>
        </div>
        <input
          type="range"
          min={1}
          max={game === GAME.TIC_TAC_TOE ? 9 : 8}
          value={depth}
          onChange={(e) => onDepthChange(Number(e.target.value))}
          disabled={locked}
        />
      </div>

      <button type="button" className="restartButton" onClick={onRestart}>
        Restart
      </button>
    </motion.div>
  );
}
