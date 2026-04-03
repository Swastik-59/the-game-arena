"use client";

import { motion } from "framer-motion";

export default function TicTacToeBoard({ board, onMove, disabled, winningCells, aiPreviewIndex }) {
  return (
    <div className="tttBoardWrap">
      <motion.div
        className="tttBoard"
        initial={{ rotateX: 16, opacity: 0.7 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {board.map((cell, index) => {
          const isWin = winningCells.includes(index);
          const isPreview = aiPreviewIndex === index;
          return (
            <motion.button
              type="button"
              key={index}
              className={`tttCell ${isWin ? "win" : ""} ${isPreview ? "preview" : ""}`}
              whileHover={!disabled && !cell ? { scale: 1.03 } : {}}
              whileTap={!disabled && !cell ? { scale: 0.96 } : {}}
              onClick={() => onMove(index)}
              disabled={disabled || cell !== null}
              layout
            >
              {cell && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  className={cell === "X" ? "pieceX" : "pieceO"}
                >
                  {cell}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
