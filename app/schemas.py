from typing import Any, Literal

from pydantic import BaseModel, Field


class MoveRequest(BaseModel):
    game: Literal["tic_tac_toe", "connect4"]
    board: list[Any]
    player: Literal["X", "O"]
    algorithm: Literal["minimax", "alphabeta"]
    depth: int = Field(gt=0, le=12)


class MoveResponse(BaseModel):
    best_move: int
    score: int
    nodes_explored: int
    time_taken: float
    pruned: int
