# The Game Arena

A highly immersive Game AI Arena featuring classic games like Tic-Tac-Toe and Connect 4, built with a modern web stack and powered by classic AI search algorithms. Play against a dynamic AI that evaluates optimal moves in real-time.

## 🚀 What It Is

The Game Arena is a full-stack web application that allows users to play board games against an AI opponent. The project features a cinematic, dark neon glassmorphic UI built with Next.js and a fast, efficient backend built with Python and FastAPI. The AI opponent is powered by Minimax and Alpha-Beta pruning algorithms, ensuring challenging gameplay.

## 🧠 How It Works

The project is split into two main components:

1.  **Frontend (Next.js 14)**: Built with React 18, Framer Motion for animations, and custom CSS variables for a glassmorphism effect. It handles the game board state, user interactions, and communicates with the backend API to fetch the AI's moves.
2.  **Backend (FastAPI)**: Written in Python 3.12, the backend provides REST API endpoints for the games. It receives the current board state from the frontend and passes it to the AI algorithms to compute the optimal next move.

### 🤖 AI Algorithms

The AI utilizes two classic game theory algorithms:

*   **Minimax**: A recursive game tree search algorithm that explores all possible moves to a certain depth, assuming the opponent plays optimally. It evaluates moves to maximize the AI's score while minimizing the player's score.
*   **Alpha-Beta Pruning**: An optimized version of Minimax that "prunes" (ignores) branches of the game tree that are guaranteed to be worse than previously evaluated branches. This significantly improves performance and allows the AI to search deeper within the same time frame.

To make gameplay feel organic rather than robotic, the algorithms use random shuffling. When multiple moves result in the same optimal score, the AI will randomly select one, ensuring varied openings and reactions rather than playing the exact same hardcoded steps every match.

### 🌳 Understanding Game Trees and Nodes

When the AI decides its next move, it simulates future game states by building a "Game Tree":
*   **Nodes**: Each possible board configuration resulting from a move is considered a "node". When you see "Nodes Explored" in the UI, it indicates how many future board permutations the AI generated and evaluated to make its decision.
*   **Pruned Nodes (Alpha-Beta only)**: These are game states the AI logically skipped evaluating because it had already found a better alternative earlier in its branch. Higher pruning means a more efficient search, allowing faster response times.

## 🛠️ Startup Guide

Follow these steps to run the game locally. You will need two terminal windows running simultaneously.

### Prerequisites
*   Node.js and npm (for the Next.js frontend)
*   Python 3.12+ (for the FastAPI backend)

### 1. Start the Backend (FastAPI)

Navigate to the project root directory (`The game arena`):

```bash
# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows, use: .venv\Scripts\activate

# Install required backend dependencies
pip install fastapi uvicorn pydantic

# Run the backend server
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
*The backend API will start running on `http://127.0.0.1:8000`.*

### 2. Start the Frontend (Next.js)

Open a new terminal window, navigate to the `frontend` folder inside the project:

```bash
cd "/home/user/dev/The game arena/frontend"

# Install frontend dependencies
npm install

# Run the Next.js development server
npm run dev
```
*The frontend interface will start running on `http://localhost:3000`.*

Open your web browser and navigate to **[http://localhost:3000](http://localhost:3000)** to enter the arena and play!
