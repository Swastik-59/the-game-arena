from typing import Any

LINES = (
    (0, 1, 2),
    (3, 4, 5),
    (6, 7, 8),
    (0, 3, 6),
    (1, 4, 7),
    (2, 5, 8),
    (0, 4, 8),
    (2, 4, 6),
)


def normalize_board(raw_board: list[Any]) -> list[str | None]:
    if len(raw_board) == 3 and all(isinstance(row, list) for row in raw_board):
        if any(len(row) != 3 for row in raw_board):
            raise ValueError("Invalid board shape for tic_tac_toe")
        cells = [cell for row in raw_board for cell in row]
    elif len(raw_board) == 9:
        cells = raw_board
    else:
        raise ValueError("Invalid board shape for tic_tac_toe")

    normalized: list[str | None] = []
    for cell in cells:
        if cell in (None, "", " ", "-", ".", "_"):
            normalized.append(None)
        elif cell in ("X", "O"):
            normalized.append(cell)
        else:
            raise ValueError("Invalid cell value for tic_tac_toe")
    return normalized


def check_winner(board: list[str | None]) -> str | None:
    for a, b, c in LINES:
        if board[a] is not None and board[a] == board[b] == board[c]:
            return board[a]
    return None


def get_valid_moves(board: list[str | None]) -> list[int]:
    return [i for i, cell in enumerate(board) if cell is None]


def apply_move(board: list[str | None], move: int, player: str) -> list[str | None]:
    if move < 0 or move >= 9:
        raise ValueError("Move out of range")
    if board[move] is not None:
        raise ValueError("Illegal move")
    next_board = board.copy()
    next_board[move] = player
    return next_board


def is_terminal(board: list[str | None]) -> bool:
    return check_winner(board) is not None or all(cell is not None for cell in board)


def validate_state(board: list[str | None], player_to_move: str) -> None:
    count_x = sum(1 for c in board if c == "X")
    count_o = sum(1 for c in board if c == "O")

    if count_o > count_x or count_x - count_o > 1:
        raise ValueError("Invalid tic_tac_toe piece counts")

    if player_to_move == "X" and count_x != count_o:
        raise ValueError("Invalid player turn for tic_tac_toe")
    if player_to_move == "O" and count_x != count_o + 1:
        raise ValueError("Invalid player turn for tic_tac_toe")

    x_wins = any(board[a] == board[b] == board[c] == "X" for a, b, c in LINES)
    o_wins = any(board[a] == board[b] == board[c] == "O" for a, b, c in LINES)

    if x_wins and o_wins:
        raise ValueError("Invalid tic_tac_toe winner state")

    if x_wins and count_x != count_o + 1:
        raise ValueError("Invalid tic_tac_toe X winner state")
    if o_wins and count_x != count_o:
        raise ValueError("Invalid tic_tac_toe O winner state")
