import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          e.preventDefault();
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, 120);
    return () => clearInterval(gameInterval);
  }, [gameOver, isPaused, food, generateFood, highScore]);

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-12 w-full max-w-5xl mx-auto h-full">
      
      {/* Game Board Container */}
      <div className="flex flex-col items-center">
        <div 
          className="relative border border-cyan-500/20 bg-black shadow-[inset_0_0_50px_rgba(6,182,212,0.1)] rounded overflow-hidden"
          style={{
            width: `${GRID_SIZE * 20}px`,
            height: `${GRID_SIZE * 20}px`,
          }}
        >
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={index}
                className={`absolute rounded-sm transition-all duration-75 ${
                  isHead 
                    ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] z-10' 
                    : 'bg-cyan-500/30 border border-cyan-400/20'
                }`}
                style={{
                  left: `${segment.x * 20}px`,
                  top: `${segment.y * 20}px`,
                  width: '20px',
                  height: '20px',
                }}
              />
            );
          })}

          <div
            className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.9)] animate-pulse"
            style={{
              left: `${food.x * 20}px`,
              top: `${food.y * 20}px`,
              width: '20px',
              height: '20px',
              transform: 'scale(0.8)',
            }}
          />

          {gameOver && (
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-fuchsia-500 mb-4 uppercase tracking-[0.2em] drop-shadow-md">System Failure</h2>
              <button
                onClick={resetGame}
                className="px-6 py-2 bg-white text-black hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.8)] rounded text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                Reboot
              </button>
            </div>
          )}

          {isPaused && !gameOver && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20 backdrop-blur-sm">
              <h2 className="text-lg font-bold text-cyan-400 tracking-[0.3em] uppercase drop-shadow-md">Paused</h2>
            </div>
          )}
        </div>
        
        <div className="mt-6 flex justify-center gap-4 text-[10px] text-white/40 font-mono tracking-widest uppercase">
          <span>WASD / ARROWS: MOVE</span>
          <span className="hidden xs:inline">|</span>
          <span>SPACE: PAUSE</span>
        </div>
      </div>

      {/* Right Panel / Scores */}
      <div className="w-full lg:w-64 flex flex-row lg:flex-col gap-4">
        <div className="bg-[#0a0a0a] border border-white/5 p-5 rounded-xl flex flex-col items-center justify-between h-32 lg:h-40 flex-1 lg:flex-none">
          <span className="text-[10px] text-white/40 uppercase tracking-widest">Current Score</span>
          <span className="text-4xl lg:text-5xl xl:text-6xl font-mono font-bold text-white tracking-tighter">
            {score.toString().padStart(4, '0')}
          </span>
          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-2">
            <div 
              className="h-full bg-fuchsia-500 transition-all duration-300"
              style={{ width: `${Math.min((score / 1000) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
        
        <div className="bg-[#0a0a0a] border border-white/5 p-5 rounded-xl flex flex-col items-center justify-between h-32 lg:h-40 flex-1 lg:flex-none">
          <span className="text-[10px] text-white/40 uppercase tracking-widest">High Score</span>
          <span className="text-4xl lg:text-5xl xl:text-6xl font-mono font-bold text-cyan-500 tracking-tighter opacity-70">
            {highScore.toString().padStart(4, '0')}
          </span>
          <span className="text-[10px] text-emerald-400 font-mono mt-2 tracking-wider">
            {highScore > 500 ? 'RANK: EXPERT' : highScore > 200 ? 'RANK: PILOT' : 'RANK: TRAINEE'}
          </span>
        </div>
        
        <div className="hidden lg:flex flex-1 min-h-[140px] bg-gradient-to-br from-fuchsia-600/10 to-cyan-600/10 border border-white/5 rounded-xl p-5 flex-col gap-4">
          <h3 className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Game Log</h3>
          <div className="space-y-3 font-mono text-[9px] overflow-hidden">
            <div className="flex justify-between border-b border-[rgba(255,255,255,0.05)] pb-2">
              <span className="text-fuchsia-400">STATUS</span>
              <span className="text-white/40">{gameOver ? 'FAILURE' : isPaused ? 'STANDBY' : 'ACTIVE'}</span>
            </div>
            <div className="flex justify-between border-b border-[rgba(255,255,255,0.05)] pb-2">
              <span className="text-cyan-400">SPEED</span>
              <span className="text-white/40">NOMINAL</span>
            </div>
            <div className="flex justify-between border-b border-[rgba(255,255,255,0.05)] pb-2">
              <span className="text-emerald-400">ZONE</span>
              <span className="text-white/40">DARK_VORTEX</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
