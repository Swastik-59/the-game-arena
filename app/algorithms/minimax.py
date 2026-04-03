import random
from collections.abc import Callable

def search(
    board: list[str | None],
    depth: int,
    player: str,
    get_valid_moves: Callable[[list[str | None]], list[int]],
    apply_move: Callable[[list[str | None], int, str], list[str | None]],
    is_terminal: Callable[[list[str | None]], bool],
    evaluate: Callable[[list[str | None], str], int],
) -> dict[str, int]:
    state = {"nodes": 0}
    opponent = "O" if player == "X" else "X"

    def recurse(position: list[str | None], depth_left: int, turn: str, maximizing: bool) -> tuple[int, int | None]:
        state["nodes"] += 1

        if depth_left == 0 or is_terminal(position):
            return evaluate(position, player), None

        moves = get_valid_moves(position)
        if not moves:
            return evaluate(position, player), None
        random.shuffle(moves)

        if maximizing:
            best_score = -10**9
            best_move: int | None = None
            for move in moves:
                next_position = apply_move(position, move, turn)
                score, _ = recurse(next_position, depth_left - 1, opponent if turn == player else player, False)
                if score > best_score:
                    best_score = score
                    best_move = move
            return best_score, best_move

        best_score = 10**9
        best_move = None
        for move in moves:
            next_position = apply_move(position, move, turn)
            score, _ = recurse(next_position, depth_left - 1, opponent if turn == player else player, True)
            if score < best_score:
                best_score = score
                best_move = move
        return best_score, best_move

    score, best_move = recurse(board, depth, player, True)
    if best_move is None:
        raise ValueError("No legal moves available")

    return {
        "best_move": best_move,
        "score": score,
        "nodes_explored": state["nodes"],
        "pruned": 0,
    }
