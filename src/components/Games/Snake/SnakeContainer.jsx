import { useEffect, useRef, useState } from 'react';
import { RefreshCw, Trophy, Volume2, VolumeX, Award, Zap, Shield, Ghost, Flame, Maximize2, Minimize2 } from 'lucide-react';
import SnakeEngine from './SnakeEngine';
import { useSnakeLogic } from './useSnakeLogic';
import { useSnakeAudio } from './useSnakeAudio';
import { LEVEL_CONFIG } from './useSnakeLogic';

const SWIPE_THRESHOLD = 24;
const GAME_ID = 'snake-retro';

export default function SnakeContainer() {
    const { board, snake, food, direction, status, score, tickMs, shakePulse, controls, step, startGame, restartGame, highScore, level, combo, comboMultiplier, powerUp, nextLevel } =
        useSnakeLogic();
    const { isMuted, toggleMute, unlockAudio, startMusic, stopMusic, playStart, playRestart, playTurn, playEat, playGameOver, playLevelUp } =
        useSnakeAudio();

    const [isFullscreen, setIsFullscreen] = useState(false);
    const containerRef = useRef(null);

    const touchStartRef = useRef({ x: 0, y: 0 });
    const prevStatusRef = useRef(status);
    const prevScoreRef = useRef(score);

    // Fullscreen toggle function
    const toggleFullscreen = async () => {
        await unlockAudio();
        if (!containerRef.current) return;

        try {
            if (!document.fullscreenElement) {
                await containerRef.current.requestFullscreen();
                setIsFullscreen(true);
            } else {
                await document.exitFullscreen();
                setIsFullscreen(false);
            }
        } catch (error) {
            console.error('Fullscreen error:', error);
        }
    };

    // Listen for fullscreen changes
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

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

            if (status === 'level-complete') {
                if (playLevelUp) playLevelUp();
            }

            if (status !== 'active' && prevStatus !== 'game-over') {
                stopMusic();
            }
        }

        prevStatusRef.current = status;
    }, [playGameOver, playStart, playLevelUp, startMusic, status, stopMusic, unlockAudio]);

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
        <section className="w-full snake-safe-area px-2 sm:px-4 md:px-0" ref={containerRef}>
            <div
                className={`relative mx-auto w-full max-w-[500px] sm:max-w-[600px] lg:max-w-[700px] xl:max-w-[800px] rounded-xl sm:rounded-3xl border border-white/10 bg-[#0a0d18] p-2 sm:p-4 lg:p-6 shadow-2xl ${status === 'game-over' ? 'snake-screen-shake' : ''
                    } ${isFullscreen ? 'max-w-none w-screen h-screen rounded-none' : ''}`}
            >
                {/* Fullscreen Toggle Button - positioned above header */}
                <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 z-30 inline-flex items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-500/10 p-1.5 sm:p-2 text-cyan-200 transition hover:bg-cyan-400/20 hover:scale-105"
                >
                    {isFullscreen ? (
                        <Minimize2 className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                    ) : (
                        <Maximize2 className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                    )}
                </button>

                <div className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-3xl snake-grid-overlay" />

                <header className={`relative z-20 mb-2 sm:mb-3 lg:mb-4 flex flex-col gap-1.5 sm:gap-2 lg:gap-3 ${isFullscreen ? 'mt-6 sm:mt-8 lg:mt-12' : ''}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
                        <div className="inline-flex w-fit items-center gap-1.5 sm:gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2 sm:px-3 py-0.5 sm:py-1 text-[8px] sm:text-[9px] lg:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-cyan-300">
                            Level {level}
                        </div>

                        <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 lg:gap-2">
                            <div className="inline-flex items-center gap-1 sm:gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] lg:text-xs font-mono text-emerald-300 min-w-0">
                                <Trophy className="h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4 flex-shrink-0" />
                                <span className="truncate">{score}</span>
                            </div>

                            <div className="inline-flex items-center gap-1 sm:gap-1.5 rounded-lg border border-amber-400/20 bg-amber-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] lg:text-xs font-mono text-amber-300 min-w-0">
                                <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4 flex-shrink-0" />
                                <span className="truncate">{highScore}</span>
                            </div>

                            {comboMultiplier > 1 && (
                                <div className="inline-flex items-center gap-1 rounded-lg border border-orange-400/20 bg-orange-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] lg:text-xs font-mono text-orange-300 animate-pulse flex-shrink-0">
                                    <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
                                    <span className="hidden xs:inline">{comboMultiplier.toFixed(1)}x</span>
                                </div>
                            )}

                            {powerUp && (
                                <div className="inline-flex items-center gap-1 rounded-lg border border-purple-400/20 bg-purple-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] lg:text-xs font-mono text-purple-300 flex-shrink-0">
                                    {powerUp.effect === 'shield' && <Shield className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                                    {powerUp.effect === 'speed' && <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                                    {powerUp.effect === 'ghost' && <Ghost className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                                    {powerUp.effect === 'mega' && <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                                    <span className="hidden sm:inline">{powerUp.effect}</span>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={toggleMute}
                                aria-label={isMuted ? 'Unmute game audio' : 'Mute game audio'}
                                className="inline-flex items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-500/10 p-1 sm:p-1.5 lg:p-2 text-cyan-200 transition hover:bg-cyan-400/20 flex-shrink-0"
                            >
                                {isMuted ? <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-5 lg:w-5" /> : <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />}
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 lg:gap-2">
                        <div className="inline-flex max-w-[60%] sm:max-w-full items-center gap-1 sm:gap-1.5 lg:gap-2 rounded-lg border border-fuchsia-400/20 bg-fuchsia-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[9px] lg:text-[11px] font-mono text-fuchsia-200 truncate flex-1 min-w-0">
                            <span className="flex-shrink-0">Eat:</span>
                            <span className="truncate">{food.label} (+{food.points})</span>
                        </div>

                        <div className="inline-flex items-center gap-1 sm:gap-1.5 lg:gap-2 rounded-lg border border-blue-400/20 bg-blue-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[9px] lg:text-[11px] font-mono text-blue-200 flex-shrink-0">
                            <span className="hidden xs:inline">Length:</span>
                            <span>{snake.length}/{LEVEL_CONFIG[level - 1]?.targetLength || '∞'}</span>
                        </div>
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
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                            <button
                                type="button"
                                onClick={handleStart}
                                className="h-fit w-[92%] sm:w-[88%] lg:w-[85%] max-w-[320px] rounded-xl sm:rounded-2xl border border-cyan-400/30 bg-[#0f1630]/90 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 lg:py-5 text-center backdrop-blur snake-neon-pulse"
                            >
                                <div className="text-[8px] sm:text-[9px] lg:text-[10px] tracking-[0.25em] text-cyan-300">INDIPLAY ARCADE</div>
                                <div className="mt-1.5 sm:mt-2 text-lg sm:text-xl lg:text-2xl font-black uppercase tracking-tight text-[#6AEFFE]">Press to Start</div>
                                <p className="mt-1 text-[9px] sm:text-[10px] lg:text-xs text-[#B3BCCF]">Arrow keys, WASD, or swipe to turn</p>
                            </button>
                        </div>
                    )}

                    {status === 'level-complete' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#0a1f0d]/70 backdrop-blur-[2px] p-2 sm:p-3">
                            <div className="rounded-xl sm:rounded-2xl border border-emerald-400/35 bg-[#0a1f0d]/95 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 lg:py-5 text-center shadow-[0_0_35px_rgba(34,197,94,0.35)] w-full max-w-sm mx-auto">
                                <p className="text-[9px] sm:text-[10px] lg:text-xs uppercase tracking-[0.2em] text-emerald-300">Level Complete</p>
                                <h3 className="mt-1.5 sm:mt-2 text-lg sm:text-xl lg:text-2xl font-black text-emerald-300">Level {level} Cleared!</h3>
                                <p className="mt-1 font-mono text-xs sm:text-sm text-emerald-100">Score: {score}</p>
                                <p className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] lg:text-xs text-emerald-400">Length: {snake.length}</p>
                                {level < LEVEL_CONFIG.length ? (
                                    <button
                                        type="button"
                                        onClick={nextLevel}
                                        className="mt-3 sm:mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold text-white transition-all hover:brightness-110 w-full sm:w-auto justify-center"
                                    >
                                        <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                        Next Level
                                    </button>
                                ) : (
                                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-bold text-amber-400 animate-pulse">🏆 Endless Mode!</p>
                                )}
                            </div>
                        </div>
                    )}

                    {status === 'game-over' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#22080d]/70 backdrop-blur-[2px] p-2 sm:p-3">
                            <div className="rounded-xl sm:rounded-2xl border border-red-400/35 bg-[#14090d]/95 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 lg:py-5 text-center shadow-[0_0_35px_rgba(255,49,49,0.35)] snake-glitch w-full max-w-sm mx-auto">
                                <p className="text-[9px] sm:text-[10px] lg:text-xs uppercase tracking-[0.2em] text-red-300">System Failure</p>
                                <h3 className="mt-1.5 sm:mt-2 text-lg sm:text-xl lg:text-2xl font-black text-red-300">Game Over</h3>
                                <p className="mt-1 font-mono text-xs sm:text-sm text-red-100">Score: {score}</p>
                                {score >= highScore && score > 0 && (
                                    <p className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] lg:text-xs font-bold text-amber-400 animate-pulse">🏆 New Best!</p>
                                )}
                                <p className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] lg:text-xs font-mono text-amber-300">Best: {highScore}</p>
                                <p className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] lg:text-xs text-[#B3BCCF]">Level: {level}</p>
                                <button
                                    type="button"
                                    onClick={handleRestart}
                                    className="mt-3 sm:mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6A7BFE] to-indigo-600 px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold text-white transition-all hover:brightness-110 w-full sm:w-auto justify-center"
                                >
                                    <RefreshCw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                    Play Again
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <footer className="relative z-10 mt-2 sm:mt-3 lg:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-1 text-[8px] sm:text-[9px] lg:text-[11px] font-mono text-[#8ea4ff] px-1 sm:px-2">
                    <span>Tick: {tickMs}ms</span>
                    <span className="truncate">Speed: -2ms/food • min 60ms</span>
                </footer>
            </div>

            <p className="mx-auto mt-1.5 sm:mt-2 lg:mt-3 mb-1 w-full max-w-[640px] px-2 sm:px-3 text-center text-[9px] sm:text-[10px] lg:text-xs text-[#8fa0cf]">
                Swipe to steer • Collect food to grow
            </p>

            <span className="hidden" aria-hidden="true">{shakePulse}</span>
        </section>
    );
}
