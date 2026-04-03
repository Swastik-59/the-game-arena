from app.games import tic_tac_toe


def evaluate(board: list[str | None], max_player: str) -> int:
    winner = tic_tac_toe.check_winner(board)
    if winner is None:
        return 0
    if winner == max_player:
        return 100
    return -100
