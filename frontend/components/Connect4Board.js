"use client";

import { motion } from "framer-motion";

export default function Connect4Board({
  board,
  onMove,
  disabled,
  winningCells,
  hoverColumn,
  onHoverColumn,
  aiPreviewColumn,
  aiPreviewRow
}) {
  return (
    <div className="c4BoardWrap">
      <motion.div
        className="c4Board"
        initial={{ rotateX: 12, opacity: 0.7 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => {
            const isWin = winningCells.some(([wr, wc]) => wr === r && wc === c);
            const isPreview = aiPreviewColumn === c && aiPreviewRow === r;
            const canPlayColumn = !disabled && board[0][c] === null;
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                className={`c4CellOuter ${hoverColumn === c ? "hovered" : ""} ${
                  aiPreviewColumn === c ? "previewColumn" : ""
                }`}
                onMouseEnter={() => onHoverColumn(c)}
                onMouseLeave={() => onHoverColumn(-1)}
                onClick={() => onMove(c)}
                disabled={!canPlayColumn}
              >
                <motion.div
                  layout
                  className={`c4Cell ${isWin ? "win" : ""} ${isPreview ? "preview" : ""}`}
                  initial={false}
                  animate={{ scale: isPreview ? 1.07 : 1 }}
                >
                  {cell && (
                    <motion.span
                      className={`disc ${cell === "X" ? "pieceX" : "pieceO"}`}
                      initial={{ y: -48, opacity: 0.2, scale: 0.7 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 190, damping: 16 }}
                    />
                  )}
                </motion.div>
              </button>
            );
          })
        )}
      </motion.div>
    </div>
  );
}
