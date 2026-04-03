from typing import Any

ROWS = 6
COLS = 7


def normalize_board(raw_board: list[Any]) -> list[str | None]:
    if len(raw_board) == ROWS and all(isinstance(row, list) for row in raw_board):
        if any(len(row) != COLS for row in raw_board):
            raise ValueError("Invalid board shape for connect4")
        cells = [cell for row in raw_board for cell in row]
    elif len(raw_board) == ROWS * COLS:
        cells = raw_board
    else:
        raise ValueError("Invalid board shape for connect4")

    normalized: list[str | None] = []
    for cell in cells:
        if cell in (None, "", " ", "-", ".", "_"):
            normalized.append(None)
        elif cell in ("X", "O"):
            normalized.append(cell)
        else:
            raise ValueError("Invalid cell value for connect4")
    return normalized


def idx(row: int, col: int) -> int:
    return row * COLS + col


def get_cell(board: list[str | None], row: int, col: int) -> str | None:
    return board[idx(row, col)]


def check_winner(board: list[str | None]) -> str | None:
    for row in range(ROWS):
        for col in range(COLS):
            token = get_cell(board, row, col)
            if token is None:
                continue
            if col <= COLS - 4 and all(get_cell(board, row, col + i) == token for i in range(4)):
                return token
            if row <= ROWS - 4 and all(get_cell(board, row + i, col) == token for i in range(4)):
                return token
            if row <= ROWS - 4 and col <= COLS - 4 and all(get_cell(board, row + i, col + i) == token for i in range(4)):
                return token
            if row <= ROWS - 4 and col >= 3 and all(get_cell(board, row + i, col - i) == token for i in range(4)):
                return token
    return None


def get_valid_moves(board: list[str | None]) -> list[int]:
    return [col for col in range(COLS) if get_cell(board, 0, col) is None]


def apply_move(board: list[str | None], move: int, player: str) -> list[str | None]:
    if move < 0 or move >= COLS:
        raise ValueError("Move out of range")
    if get_cell(board, 0, move) is not None:
        raise ValueError("Illegal move")

    next_board = board.copy()
    for row in range(ROWS - 1, -1, -1):
        position = idx(row, move)
        if next_board[position] is None:
            next_board[position] = player
            return next_board
    raise ValueError("Illegal move")


def is_terminal(board: list[str | None]) -> bool:
    return check_winner(board) is not None or len(get_valid_moves(board)) == 0


def validate_state(board: list[str | None], player_to_move: str) -> None:
    count_x = sum(1 for c in board if c == "X")
    count_o = sum(1 for c in board if c == "O")

    if count_o > count_x or count_x - count_o > 1:
        raise ValueError("Invalid connect4 piece counts")

    if player_to_move == "X" and count_x != count_o:
        raise ValueError("Invalid player turn for connect4")
    if player_to_move == "O" and count_x != count_o + 1:
        raise ValueError("Invalid player turn for connect4")

    for col in range(COLS):
        empty_seen = False
        for row in range(ROWS - 1, -1, -1):
            cell = get_cell(board, row, col)
            if cell is None:
                empty_seen = True
            elif empty_seen:
                raise ValueError("Invalid connect4 gravity state")

    x_wins = _has_winner(board, "X")
    o_wins = _has_winner(board, "O")

    if x_wins and o_wins:
        raise ValueError("Invalid connect4 winner state")

    if x_wins and count_x != count_o + 1:
        raise ValueError("Invalid connect4 X winner state")
    if o_wins and count_x != count_o:
        raise ValueError("Invalid connect4 O winner state")


def _has_winner(board: list[str | None], token: str) -> bool:
    for row in range(ROWS):
        for col in range(COLS):
            if get_cell(board, row, col) != token:
                continue
            if col <= COLS - 4 and all(get_cell(board, row, col + i) == token for i in range(4)):
                return True
            if row <= ROWS - 4 and all(get_cell(board, row + i, col) == token for i in range(4)):
                return True
            if row <= ROWS - 4 and col <= COLS - 4 and all(get_cell(board, row + i, col + i) == token for i in range(4)):
                return True
            if row <= ROWS - 4 and col >= 3 and all(get_cell(board, row + i, col - i) == token for i in range(4)):
                return True
    return False
