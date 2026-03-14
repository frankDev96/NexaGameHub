import { useEffect, useRef } from 'react';
import { RefreshCw, Trophy, Volume2, VolumeX, Award } from 'lucide-react';
import SnakeEngine from './SnakeEngine';
import { useSnakeLogic } from './useSnakeLogic';
import { useSnakeAudio } from './useSnakeAudio';

const SWIPE_THRESHOLD = 24;
const GAME_ID = 'snake-retro';

export default function SnakeContainer() {
    const { board, snake, food, direction, status, score, tickMs, shakePulse, controls, step, startGame, restartGame, highScore } =
        useSnakeLogic();
    const { isMuted, toggleMute, unlockAudio, startMusic, stopMusic, playStart, playRestart, playTurn, playEat, playGameOver } =
        useSnakeAudio();

    const touchStartRef = useRef({ x: 0, y: 0 });
    const prevStatusRef = useRef(status);
    const prevScoreRef = useRef(score);

    useEffect(() => {
        const prevStatus = prevStatusRef.current;

        if (status !== prevStatus) {
            if (status === 'active') {
                unlockAudio();
                playStart();
                startMusic();
            }

            if (status === 'game-over') {
                playGameOver();
                stopMusic();
            }

            if (status !== 'active' && prevStatus !== 'game-over') {
                stopMusic();
            }
        }

        prevStatusRef.current = status;
    }, [playGameOver, playStart, startMusic, status, stopMusic, unlockAudio]);

    useEffect(() => {
        const delta = score - prevScoreRef.current;
        if (delta > 0) {
            playEat(delta);
        }
        prevScoreRef.current = score;
    }, [playEat, score]);

    useEffect(() => {
        const onKeyDown = (event) => {
            const key = event.key.toLowerCase();

            if (key === 'arrowup' || key === 'w') controls.up();
            else if (key === 'arrowdown' || key === 's') controls.down();
            else if (key === 'arrowleft' || key === 'a') controls.left();
            else if (key === 'arrowright' || key === 'd') controls.right();
            else return;

            unlockAudio();
            playTurn();

            if (status === 'idle') startGame();
            event.preventDefault();
        };

        window.addEventListener('keydown', onKeyDown, { passive: false });
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [controls, playTurn, startGame, status, unlockAudio]);

    const onTouchStart = (event) => {
        const touch = event.changedTouches[0];
        touchStartRef.current = { x: touch.clientX, y: touch.clientY };

        unlockAudio();

        if (status === 'idle') startGame();
    };

    const onTouchEnd = (event) => {
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStartRef.current.x;
        const dy = touch.clientY - touchStartRef.current.y;

        if (Math.abs(dx) < SWIPE_THRESHOLD && Math.abs(dy) < SWIPE_THRESHOLD) return;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) controls.right();
            else controls.left();
            playTurn();
            return;
        }

        if (dy > 0) controls.down();
        else controls.up();
        playTurn();
    };

    const handleStart = async () => {
        await unlockAudio();
        startGame();
    };

    const handleRestart = async () => {
        await unlockAudio();
        playRestart();
        restartGame();
    };

    return (
        <section className="w-full snake-safe-area px-1 sm:px-0">
            <div
                className={`relative mx-auto w-full max-w-[640px] rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0a0d18] p-3 sm:p-6 shadow-2xl ${status === 'game-over' ? 'snake-screen-shake' : ''
                    }`}
            >
                <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl snake-grid-overlay" />

                <header className="relative z-10 mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-cyan-300">
                        Neon Grid Protocol
                    </div>

                    <div className="flex w-full sm:w-auto flex-wrap sm:flex-nowrap items-center gap-2">
                        <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-fuchsia-400/20 bg-fuchsia-500/10 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-mono text-fuchsia-200 truncate">
                            Eat: {food.label} (+{food.points})
                        </div>

                        <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-mono text-emerald-300">
                            <Trophy className="h-4 w-4" />
                            Score {score}
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/20 bg-amber-500/10 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-mono text-amber-300">
                            <Award className="h-3.5 w-3.5" />
                            Best {highScore}
                        </div>

                        <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? 'Unmute game audio' : 'Mute game audio'}
                            className="inline-flex items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-500/10 p-2 text-cyan-200 transition hover:bg-cyan-400/20"
                        >
                            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </button>
                    </div>
                </header>

                <div className="relative z-10 touch-pan-lock select-none" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                    <SnakeEngine
                        board={board}
                        snake={snake}
                        food={food}
                        direction={direction}
                        status={status}
                        onFrame={step}
                    />

                    {status === 'idle' && (
                        <button
                            type="button"
                            onClick={handleStart}
                            className="absolute inset-0 m-auto h-fit w-[85%] max-w-[320px] rounded-2xl border border-cyan-400/30 bg-[#0f1630]/90 px-5 sm:px-8 py-4 sm:py-5 text-center backdrop-blur snake-neon-pulse"
                        >
                            <div className="text-[10px] tracking-[0.28em] text-cyan-300">INDIPLAY ARCADE</div>
                            <div className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#6AEFFE]">Press to Start</div>
                            <p className="mt-1 text-xs text-[#B3BCCF]">Arrow keys, WASD, or swipe to turn</p>
                        </button>
                    )}

                    {status === 'game-over' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#22080d]/70 backdrop-blur-[2px]">
                            <div className="rounded-2xl border border-red-400/35 bg-[#14090d]/95 px-5 sm:px-8 py-5 sm:py-6 text-center shadow-[0_0_35px_rgba(255,49,49,0.35)] snake-glitch mx-3">
                                <p className="text-xs uppercase tracking-[0.22em] text-red-300">System Failure</p>
                                <h3 className="mt-2 text-2xl sm:text-3xl font-black text-red-300">Game Over</h3>
                                <p className="mt-1 font-mono text-sm text-red-100">Score: {score}</p>
                                {score >= highScore && score > 0 && (
                                    <p className="mt-1 text-xs font-bold text-amber-400 animate-pulse">🏆 New High Score!</p>
                                )}
                                <p className="mt-2 text-xs font-mono text-amber-300">Best: {highScore}</p>
                                <button
                                    type="button"
                                    onClick={handleRestart}
                                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6A7BFE] to-indigo-600 px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
                                >
                                    <RefreshCw className="h-4 w-4" />
                                    Play Again
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <footer className="relative z-10 mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] font-mono text-[#8ea4ff]">
                    <span>Tick: {tickMs}ms</span>
                    <span>Speed Ramp: -2ms / food • min 60ms</span>
                </footer>
            </div>

            <p className="mx-auto mt-3 mb-1 w-full max-w-[640px] px-3 text-center text-xs text-[#8fa0cf]">
                Mobile controls enabled: swipe in any direction to steer.
            </p>

            <span className="hidden" aria-hidden="true">{shakePulse}</span>
        </section>
    );
}
