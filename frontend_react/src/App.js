import React, { useMemo, useState } from 'react';
import './index.css';
import './App.css';
import { theme, cls } from './theme';

// PUBLIC_INTERFACE
export default function App() {
  /**
   * This component renders a complete Tic Tac Toe game UI using the Ocean Professional theme.
   * Layout:
   *  - Top status bar with brand and game state
   *  - Centered board
   *  - Controls below the board
   */

  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, Draws: 0 });

  const current = history[step];

  const lines = useMemo(
    () => [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ],
    []
  );

  const { winner, winningLine, isDraw } = useMemo(() => {
    for (const [a, b, c] of lines) {
      if (current[a] && current[a] === current[b] && current[a] === current[c]) {
        return { winner: current[a], winningLine: [a, b, c], isDraw: false };
      }
    }
    const full = current.every(Boolean);
    return { winner: null, winningLine: null, isDraw: full };
  }, [current, lines]);

  const statusLabel = useMemo(() => {
    if (winner) return `Winner: ${winner}`;
    if (isDraw) return 'Draw';
    return `Turn: ${xIsNext ? 'X' : 'O'}`;
  }, [winner, isDraw, xIsNext]);

  function handleSquareClick(i) {
    if (winner || current[i]) return;
    const next = current.slice();
    next[i] = xIsNext ? 'X' : 'O';
    const newHistory = history.slice(0, step + 1).concat([next]);
    setHistory(newHistory);
    setStep(step + 1);
    setXIsNext(!xIsNext);
  }

  function jumpTo(moveIndex) {
    setStep(moveIndex);
    setXIsNext(moveIndex % 2 === 0);
  }

  function handleNewGame() {
    // keep score, just start a new round
    setHistory([Array(9).fill(null)]);
    setStep(0);
    setXIsNext(true);
  }

  function handleResetAll() {
    setHistory([Array(9).fill(null)]);
    setStep(0);
    setXIsNext(true);
    setScores({ X: 0, O: 0, Draws: 0 });
  }

  // Update scores when game finishes
  React.useEffect(() => {
    if (!winner && !isDraw) return;
    // Only count once when game reaches final state
    // Detect: last entry in history equals current and we just finished
    const last = history[history.length - 1];
    if (last !== current) return;

    setScores((s) => {
      if (winner) {
        return { ...s, [winner]: (s[winner] || 0) + 1 };
      }
      if (isDraw) return { ...s, Draws: (s.Draws || 0) + 1 };
      return s;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [winner, isDraw]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner container">
          <div className="brand" aria-label={`${theme.name} Brand`}>
            <div className="brand-logo" />
            <div>
              <div className="brand-title">Tic Tac Toe</div>
              <div className="subtle">Ocean Professional</div>
            </div>
          </div>

          <div
            className="status-pill"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            title="Current game state"
          >
            <span className="dot" />
            <span>{statusLabel}</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="game-wrap">
          <section className={cls('game-card', 'card')} aria-label="Game Card">
            <div className="game-header">
              <div>
                <div className="subtle" style={{ marginBottom: 6 }}>Score</div>
                <div className="score" aria-label="Score Board">
                  <strong style={{ color: theme.colors.primary }}>X</strong>
                  <span> {scores.X} </span>
                  <span style={{ opacity: 0.35 }}>/</span>
                  <strong style={{ color: theme.colors.secondary, marginLeft: 4 }}>O</strong>
                  <span> {scores.O} </span>
                  <span style={{ opacity: 0.35 }}>/</span>
                  <strong style={{ color: '#111827', marginLeft: 4 }}>Draws</strong>
                  <span> {scores.Draws} </span>
                </div>
              </div>

              <div className="subtle">
                Step: {step} {step > 0 && <span style={{ color: theme.colors.primary, fontWeight: 700 }}>•</span>} History
              </div>
            </div>

            <Board
              squares={current}
              winningLine={winningLine}
              onClick={handleSquareClick}
            />

            <div className="controls">
              <button className="btn btn-ghost" onClick={handleResetAll} aria-label="Reset all">
                Reset All
              </button>

              <div className="spacer" />

              <button className="btn btn-primary" onClick={handleNewGame} aria-label="Start new round">
                New Round
              </button>
            </div>

            <History
              history={history}
              step={step}
              onJump={jumpTo}
            />
          </section>
        </div>
      </main>

      <footer className="footer">
        Built with a modern, minimal aesthetic — Ocean Professional
      </footer>
    </div>
  );
}

// PUBLIC_INTERFACE
function Board({ squares, winningLine, onClick }) {
  /** Renders 3x3 board with styled interactive squares. */
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe Board">
      {squares.map((val, idx) => {
        const isWin = winningLine?.includes(idx);
        return (
          <Square
            key={idx}
            value={val}
            isWin={isWin}
            onClick={() => onClick(idx)}
          />
        );
      })}
    </div>
  );
}

// PUBLIC_INTERFACE
function Square({ value, isWin, onClick }) {
  /** A single square cell. Applies accent color based on X/O and highlights on win. */
  const classes = cls('square', value, isWin && 'win');
  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      aria-label={`Cell ${value ? value : 'empty'}`}
    >
      {value}
    </button>
  );
}

// PUBLIC_INTERFACE
function History({ history, step, onJump }) {
  /** Move history controls with compact styling. */
  if (history.length <= 1) return null;

  return (
    <div style={{ marginTop: 16 }}>
      <div className="subtle" style={{ marginBottom: 8 }}>Moves</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {history.map((_, move) => {
          const label = move === 0 ? 'Start' : `#${move}`;
          const active = move === step;
          return (
            <button
              key={move}
              className={cls('btn', active ? 'btn-secondary' : '')}
              onClick={() => onJump(move)}
              aria-current={active ? 'step' : undefined}
              aria-label={`Jump to move ${label}`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
