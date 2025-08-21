type Board = string[][];

type Placement = {
  label: string;
  row: number;
  col: number;
  direction: "horizontal" | "vertical";
};

const _ = "_"

function findPossibleInsertions(board: Board, word: string): Board[] {
  const rows = board.length;
  const cols = board[0].length;
  const results: Board[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (
        isVerticalLetter(board, r, c) &&
        canPlaceHorizontally(board, word, r, c)
      ) {
        results.push(createBoardWithWord(board, word, r, c, "horizontal"));
      }
      if (
        isHorizontalLetter(board, r, c) &&
        canPlaceVertically(board, word, r, c)
      ) {
        results.push(createBoardWithWord(board, word, r, c, "vertical"));
      }
    }
  }

  return results;
}

function isVerticalLetter(board: Board, row: number, col: number): boolean {
  return (
    row > 0 &&
    row < board.length - 1 &&
    /[A-Z]/.test(board[row][col]) &&
    (/[A-Z]/.test(board[row - 1][col]) || /[A-Z]/.test(board[row + 1][col]))
  );
}

function isHorizontalLetter(board: Board, row: number, col: number): boolean {
  return (
    col > 0 &&
    col < board[0].length - 1 &&
    /[A-Z]/.test(board[row][col]) &&
    (/[A-Z]/.test(board[row][col - 1]) || /[A-Z]/.test(board[row][col + 1]))
  );
}

function canPlaceHorizontally(
  board: Board,
  word: string,
  row: number,
  col: number
): boolean {
  const index = word.indexOf(board[row][col]);
  if (index === -1) return false;
  const startCol = col - index;
  if (startCol < 0 || startCol + word.length > board[0].length) return false;

  for (let i = 0; i < word.length; i++) {
    const currentCol = startCol + i;

    if (board[row][currentCol] !== _ && board[row][currentCol] !== word[i]) return false;
    if (index!==i&&(board[row-1]?.[currentCol] !== _ || board[row+1]?.[currentCol] !== _)) return false;
  }
  return true
}

function canPlaceVertically(
  board: Board,
  word: string,
  row: number,
  col: number
): boolean {
  const index = word.indexOf(board[row][col]);
  if (index === -1) return false;
  const startRow = row - index;
  if (startRow < 0 || startRow + word.length > board.length) return false;

  for (let i = 0; i < word.length; i++) {
    const currentRow = startRow + i;
    if (board[currentRow][col] !== _ && board[currentRow][col] !== word[i]) return false;
    if (index!==i&&(board[currentRow][col-1] !== _ || board[currentRow][col+1] !== _)) return false;
  }
  return true
}

function createBoardWithWord(
  board: Board,
  word: string,
  row: number,
  col: number,
  direction: "horizontal" | "vertical"
): Board {
  const newBoard = board.map((row) => [...row]);
  if (direction === "horizontal") {
    const startCol = col - word.indexOf(board[row][col]);
    for (let i = 0; i < word.length; i++) {
      newBoard[row][startCol + i] = word[i];
    }
  } else {
    const startRow = row - word.indexOf(board[row][col]);
    for (let i = 0; i < word.length; i++) {
      newBoard[startRow + i][col] = word[i];
    }
  }
  return newBoard;
}

function printBoard(board: Board) {
  const filteredBoard = board.filter((row) =>
    row.some((character) => character !== _)
  );

  console.log(filteredBoard.map((row) => row.join(" ")).join("\n"));
  console.log("\n");
}

const board: Board = [
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, "T", _],
  [_, _, _, _, _, _, _, "E", _],
  [_, _, "K",   _, _, _, _, "R", _],
  [_, "N","A", "T", "Á", "L", "I", "E", _],
  [_, _, "R", _, _, _, _, "Z", _],
  [_, _, "E", _, _, _, _, "A", _],
  [_, _, "L", _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
  [_, _, _, _, _, _, _, _, _],
];

const words = [
  "Adéla",
  "Sofie",
  "Viktorie",
  "Ema",
  "Karolína",
  "Amálie",
  "Viktorie",
  "Rozálie",
  "Julie",
];

words.forEach((word) => {
  const possibleBoards = findPossibleInsertions(board, word.toUpperCase());
  console.log(">>> ", word, " <<<");
  console.log('-------------------------------------------------')
  possibleBoards.forEach(printBoard);
});
