from app.games import connect4


def evaluate(board: list[str | None], max_player: str) -> int:
    opponent = "O" if max_player == "X" else "X"
    winner = connect4.check_winner(board)
    if winner == max_player:
        return 100000
    if winner == opponent:
        return -100000

    score = 0
    windows = _all_windows(board)
    for window in windows:
        score += _score_window(window, max_player, opponent)
    return score


def _all_windows(board: list[str | None]) -> list[list[str | None]]:
    windows: list[list[str | None]] = []

    for row in range(connect4.ROWS):
        for col in range(connect4.COLS - 3):
            windows.append([connect4.get_cell(board, row, col + i) for i in range(4)])

    for row in range(connect4.ROWS - 3):
        for col in range(connect4.COLS):
            windows.append([connect4.get_cell(board, row + i, col) for i in range(4)])

    for row in range(connect4.ROWS - 3):
        for col in range(connect4.COLS - 3):
            windows.append([connect4.get_cell(board, row + i, col + i) for i in range(4)])

    for row in range(connect4.ROWS - 3):
        for col in range(3, connect4.COLS):
            windows.append([connect4.get_cell(board, row + i, col - i) for i in range(4)])

    return windows


def _score_window(window: list[str | None], max_player: str, opponent: str) -> int:
    count_max = window.count(max_player)
    count_opp = window.count(opponent)
    count_empty = window.count(None)

    score = 0
    if count_max == 4:
        score += 1000
    elif count_max == 3 and count_empty == 1:
        score += 50
    elif count_max == 2 and count_empty == 2:
        score += 10

    if count_opp == 3 and count_empty == 1:
        score -= 80

    return score
