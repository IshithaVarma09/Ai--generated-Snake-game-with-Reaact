import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Square, Zap, AlertTriangle } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 1);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, 120);
    return () => { if (gameLoopRef.current) clearInterval(gameLoopRef.current); };
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-black border-2 border-cyan/40 shadow-[0_0_20px_rgba(0,255,255,0.1)] relative">
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-magenta" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-magenta" />

      <div className="flex justify-between w-full items-end border-b border-cyan/20 pb-2">
        <h2 className="text-xs font-pixel text-cyan tracking-tighter">DATA_SNAKE_v1.0</h2>
        <div 
          className="text-xl font-pixel text-magenta glitch-text" 
          data-text={`VAL: ${score.toString().padStart(4, '0')}`}
        >
          VAL: {score.toString().padStart(4, '0')}
        </div>
      </div>

      <div 
        className="relative bg-black border border-cyan/20 overflow-hidden"
        style={{ width: GRID_SIZE * 16, height: GRID_SIZE * 16 }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-5">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-cyan" />
          ))}
        </div>

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7],
            filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"]
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="absolute text-magenta"
          style={{
            width: 14,
            height: 14,
            left: food.x * 16 + 1,
            top: food.y * 16 + 1,
          }}
        >
          <Zap size={14} fill="currentColor" />
        </motion.div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute ${i === 0 ? 'text-cyan z-10' : 'text-cyan/40'}`}
            style={{
              width: 14,
              height: 14,
              left: segment.x * 16 + 1,
              top: segment.y * 16 + 1,
            }}
          >
            <Square size={14} fill="currentColor" />
          </div>
        ))}

        {/* Game Over Overlay */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-magenta/90 flex flex-col items-center justify-center z-20 p-4 text-center"
            >
              <AlertTriangle size={48} className="text-black mb-4 animate-bounce" />
              <h3 className="text-lg font-pixel text-black mb-6 leading-tight">CRITICAL_FAILURE: SEGMENT_COLLISION</h3>
              <button
                onClick={resetGame}
                className="w-full py-2 bg-black text-magenta font-pixel text-xs border-2 border-black hover:bg-transparent hover:text-black transition-all"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pause Overlay */}
        <AnimatePresence>
          {isPaused && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20"
            >
              <button
                onClick={() => setIsPaused(false)}
                className="px-4 py-2 border-2 border-cyan text-cyan font-pixel text-[10px] hover:bg-cyan hover:text-black transition-all animate-pulse"
              >
                INITIALIZE_CORE
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[8px] text-cyan/40 font-pixel uppercase">
        [ ARROWS ] TO NAVIGATE • [ SPACE ] TO INTERRUPT
      </div>
    </div>
  );
};
