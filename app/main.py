import time

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.algorithms import alphabeta, minimax
from app.games import connect4, tic_tac_toe
from app.heuristics import connect4 as connect4_heuristics
from app.heuristics import tic_tac_toe as tic_tac_toe_heuristics
from app.schemas import MoveRequest, MoveResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/ai/move", response_model=MoveResponse)
def ai_move(request: MoveRequest) -> MoveResponse:
    try:
        if request.game == "tic_tac_toe":
            board = tic_tac_toe.normalize_board(request.board)
            tic_tac_toe.validate_state(board, request.player)
            if tic_tac_toe.is_terminal(board):
                raise HTTPException(status_code=400, detail="Game is already over")
            get_valid_moves = tic_tac_toe.get_valid_moves
            apply_move = tic_tac_toe.apply_move
            is_terminal = tic_tac_toe.is_terminal
            evaluate = tic_tac_toe_heuristics.evaluate
        else:
            board = connect4.normalize_board(request.board)
            connect4.validate_state(board, request.player)
            if connect4.is_terminal(board):
                raise HTTPException(status_code=400, detail="Game is already over")
            get_valid_moves = connect4.get_valid_moves
            apply_move = connect4.apply_move
            is_terminal = connect4.is_terminal
            evaluate = connect4_heuristics.evaluate

        if len(get_valid_moves(board)) == 0:
            raise HTTPException(status_code=400, detail="No legal moves available")

        start = time.perf_counter()
        if request.algorithm == "minimax":
            result = minimax.search(
                board=board,
                depth=request.depth,
                player=request.player,
                get_valid_moves=get_valid_moves,
                apply_move=apply_move,
                is_terminal=is_terminal,
                evaluate=evaluate,
            )
        else:
            result = alphabeta.search(
                board=board,
                depth=request.depth,
                player=request.player,
                get_valid_moves=get_valid_moves,
                apply_move=apply_move,
                is_terminal=is_terminal,
                evaluate=evaluate,
            )
        elapsed = time.perf_counter() - start

        return MoveResponse(
            best_move=result["best_move"],
            score=result["score"],
            nodes_explored=result["nodes_explored"],
            time_taken=elapsed,
            pruned=result["pruned"],
        )
    except HTTPException:
        raise
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
