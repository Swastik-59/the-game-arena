"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AIInsights from "@/components/AIInsights";
import Connect4Board from "@/components/Connect4Board";
import TicTacToeBoard from "@/components/TicTacToeBoard";
import TopBar from "@/components/TopBar";
import { requestAiMove } from "@/lib/api";
import {
  GAME,
  PLAYER,
  applyMove,
  connect4HighlightRow,
  createInitialBoard,
  flattenBoard,
  getValidMoves,
  getWinnerAndCells,
  isDraw
} from "@/lib/gameLogic";

const emptyMetrics = {
  score: 0,
  nodesExplored: 0,
  timeTaken: 0,
  pruned: 0
};

export default function Page() {
  const [game, setGame] = useState(GAME.TIC_TAC_TOE);
  const [algorithm, setAlgorithm] = useState("alphabeta");
  const [depth, setDepth] = useState(6);
  const [board, setBoard] = useState(createInitialBoard(GAME.TIC_TAC_TOE));
  const [thinking, setThinking] = useState(false);
  const [status, setStatus] = useState("Your move");
  const [error, setError] = useState("");
  const [metrics, setMetrics] = useState(emptyMetrics);
  const [aiPreview, setAiPreview] = useState({ index: -1, col: -1, row: -1 });
  const [hoverColumn, setHoverColumn] = useState(-1);

  const lockInput = thinking;

  const winnerInfo = useMemo(() => getWinnerAndCells(board, game), [board, game]);
  const gameOver = winnerInfo.winner !== null || isDraw(board, game);

  const resetGame = useCallback(
    (nextGame = game) => {
      setBoard(createInitialBoard(nextGame));
      setThinking(false);
      setStatus("Your move");
      setError("");
      setMetrics(emptyMetrics);
      setAiPreview({ index: -1, col: -1, row: -1 });
      setHoverColumn(-1);
      setDepth((prev) => {
        const cap = nextGame === GAME.TIC_TAC_TOE ? 9 : 8;
        return Math.min(prev, cap);
      });
    },
    [game]
  );

  const handleGameChange = useCallback((nextGame) => {
    setGame(nextGame);
    setDepth(nextGame === GAME.TIC_TAC_TOE ? 6 : 5);
    resetGame(nextGame);
  }, [resetGame]);

  const performAiTurn = useCallback(
    async (nextBoard) => {
      setThinking(true);
      setError("");
      setStatus("AI is calculating...");
      setAiPreview({ index: -1, col: -1, row: -1 });

      try {
        const response = await requestAiMove({
          game,
          board: flattenBoard(nextBoard, game),
          player: PLAYER.AI,
          algorithm,
          depth
        });

        const move = response.best_move;
        if (game === GAME.TIC_TAC_TOE) {
          setAiPreview({ index: move, col: -1, row: -1 });
        } else {
          setAiPreview({
            index: -1,
            col: move,
            row: connect4HighlightRow(nextBoard, move)
          });
        }

        await new Promise((resolve) => setTimeout(resolve, 320));

        const withAiMove = applyMove(nextBoard, move, PLAYER.AI, game);
        if (!withAiMove) {
          setError("AI attempted illegal move");
          setStatus("Recovering");
          setThinking(false);
          return;
        }

        setBoard(withAiMove);
        setMetrics({
          score: response.score,
          nodesExplored: response.nodes_explored,
          timeTaken: response.time_taken,
          pruned: response.pruned
        });

        const nextWinner = getWinnerAndCells(withAiMove, game);
        if (nextWinner.winner) {
          setStatus(`Winner: ${nextWinner.winner}`);
        } else if (isDraw(withAiMove, game)) {
          setStatus("Draw");
        } else {
          setStatus("Your move");
        }
      } catch (err) {
        setError(err.message || "AI request failed");
        setStatus("Your move");
      } finally {
        setThinking(false);
        setTimeout(() => setAiPreview({ index: -1, col: -1, row: -1 }), 120);
      }
    },
    [algorithm, depth, game]
  );

  const handleHumanMove = useCallback(
    async (move) => {
      if (lockInput || gameOver) return;
      if (!getValidMoves(board, game).includes(move)) return;

      const withHumanMove = applyMove(board, move, PLAYER.HUMAN, game);
      if (!withHumanMove) return;

      setBoard(withHumanMove);

      const postHumanWinner = getWinnerAndCells(withHumanMove, game);
      if (postHumanWinner.winner) {
        setStatus(`Winner: ${postHumanWinner.winner}`);
        return;
      }
      if (isDraw(withHumanMove, game)) {
        setStatus("Draw");
        return;
      }

      await performAiTurn(withHumanMove);
    },
    [board, game, gameOver, lockInput, performAiTurn]
  );

  return (
    <main className="arenaRoot">
      <div className="backdrop" />
      <TopBar
        game={game}
        algorithm={algorithm}
        depth={depth}
        onGameChange={handleGameChange}
        onAlgorithmChange={setAlgorithm}
        onDepthChange={setDepth}
        onRestart={() => resetGame(game)}
        locked={thinking}
      />

      <section className="arenaStage">
        <motion.div
          className="boardPanel glass"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            {game === GAME.TIC_TAC_TOE ? (
              <motion.div
                key="ttt"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
              >
                <TicTacToeBoard
                  board={board}
                  onMove={handleHumanMove}
                  disabled={thinking || gameOver}
                  winningCells={winnerInfo.cells}
                  aiPreviewIndex={aiPreview.index}
                />
              </motion.div>
            ) : (
              <motion.div
                key="c4"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
              >
                <Connect4Board
                  board={board}
                  onMove={handleHumanMove}
                  disabled={thinking || gameOver}
                  winningCells={winnerInfo.cells}
                  hoverColumn={hoverColumn}
                  onHoverColumn={setHoverColumn}
                  aiPreviewColumn={aiPreview.col}
                  aiPreviewRow={aiPreview.row}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AIInsights metrics={metrics} thinking={thinking} status={status} error={error} />
      </section>
    </main>
  );
}
