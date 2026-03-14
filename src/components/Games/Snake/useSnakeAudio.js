import { useCallback, useEffect, useRef, useState } from 'react';

const MUSIC_SEQUENCE = [220, 261.63, 329.63, 293.66, 392.0, 329.63, 261.63, 246.94];

export function useSnakeAudio() {
    const [isMuted, setIsMuted] = useState(false);

    const audioContextRef = useRef(null);
    const masterGainRef = useRef(null);
    const musicTimerRef = useRef(null);
    const musicStepRef = useRef(0);
    const turnCooldownRef = useRef(0);

    const ensureContext = useCallback(() => {
        if (typeof window === 'undefined') return null;

        if (!audioContextRef.current) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return null;

            const context = new AudioContextClass();
            const masterGain = context.createGain();

            masterGain.gain.value = 0.18;
            masterGain.connect(context.destination);

            audioContextRef.current = context;
            masterGainRef.current = masterGain;
        }

        return audioContextRef.current;
    }, []);

    const unlockAudio = useCallback(async () => {
        const context = ensureContext();
        if (!context) return;

        if (context.state === 'suspended') {
            await context.resume();
        }
    }, [ensureContext]);

    const playTone = useCallback(
        ({ frequency, type = 'sine', duration = 0.12, gain = 0.06, whenOffset = 0, slideTo }) => {
            if (isMuted) return;

            const context = ensureContext();
            const masterGain = masterGainRef.current;
            if (!context || !masterGain) return;

            const now = context.currentTime + whenOffset;

            const oscillator = context.createOscillator();
            const envelope = context.createGain();

            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, now);
            if (slideTo) {
                oscillator.frequency.linearRampToValueAtTime(slideTo, now + duration);
            }

            envelope.gain.setValueAtTime(0.0001, now);
            envelope.gain.exponentialRampToValueAtTime(gain, now + 0.01);
            envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);

            oscillator.connect(envelope);
            envelope.connect(masterGain);

            oscillator.start(now);
            oscillator.stop(now + duration + 0.015);
        },
        [ensureContext, isMuted]
    );

    const playStart = useCallback(() => {
        playTone({ frequency: 261.63, type: 'triangle', duration: 0.14, gain: 0.055, whenOffset: 0 });
        playTone({ frequency: 329.63, type: 'triangle', duration: 0.14, gain: 0.05, whenOffset: 0.08 });
        playTone({ frequency: 392.0, type: 'triangle', duration: 0.16, gain: 0.05, whenOffset: 0.16 });
    }, [playTone]);

    const playRestart = useCallback(() => {
        playTone({ frequency: 293.66, type: 'square', duration: 0.09, gain: 0.05, whenOffset: 0 });
        playTone({ frequency: 440.0, type: 'square', duration: 0.12, gain: 0.05, whenOffset: 0.07 });
    }, [playTone]);

    const playTurn = useCallback(() => {
        const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
        if (now - turnCooldownRef.current < 70) return;

        turnCooldownRef.current = now;
        playTone({ frequency: 520, type: 'square', duration: 0.045, gain: 0.028 });
    }, [playTone]);

    const playEat = useCallback(
        (points = 10) => {
            const base = points >= 25 ? 620 : points >= 20 ? 560 : points >= 15 ? 500 : 450;
            playTone({ frequency: base, type: 'sine', duration: 0.08, gain: 0.06, whenOffset: 0 });
            playTone({ frequency: base * 1.34, type: 'triangle', duration: 0.09, gain: 0.045, whenOffset: 0.06 });
        },
        [playTone]
    );

    const playGameOver = useCallback(() => {
        playTone({ frequency: 220, type: 'sawtooth', duration: 0.22, gain: 0.06, whenOffset: 0, slideTo: 150 });
        playTone({ frequency: 180, type: 'triangle', duration: 0.24, gain: 0.045, whenOffset: 0.15, slideTo: 110 });
    }, [playTone]);

    const playLevelUp = useCallback(() => {
        playTone({ frequency: 523.25, type: 'sine', duration: 0.1, gain: 0.06, whenOffset: 0 });
        playTone({ frequency: 659.25, type: 'sine', duration: 0.1, gain: 0.06, whenOffset: 0.08 });
        playTone({ frequency: 783.99, type: 'sine', duration: 0.15, gain: 0.06, whenOffset: 0.16 });
        playTone({ frequency: 1046.50, type: 'triangle', duration: 0.2, gain: 0.05, whenOffset: 0.28 });
    }, [playTone]);

    const startMusic = useCallback(() => {
        if (isMuted || musicTimerRef.current) return;

        musicStepRef.current = 0;
        musicTimerRef.current = window.setInterval(() => {
            const note = MUSIC_SEQUENCE[musicStepRef.current % MUSIC_SEQUENCE.length];
            musicStepRef.current += 1;

            playTone({
                frequency: note,
                type: 'triangle',
                duration: 0.18,
                gain: 0.028,
            });
        }, 280);
    }, [isMuted, playTone]);

    const stopMusic = useCallback(() => {
        if (musicTimerRef.current) {
            window.clearInterval(musicTimerRef.current);
            musicTimerRef.current = null;
        }
    }, []);

    const toggleMute = useCallback(() => {
        setIsMuted((prev) => {
            const next = !prev;
            if (next) {
                stopMusic();
            }
            return next;
        });
    }, [stopMusic]);

    useEffect(() => {
        if (isMuted) {
            stopMusic();
        }
    }, [isMuted, stopMusic]);

    useEffect(() => {
        return () => {
            stopMusic();
            const context = audioContextRef.current;
            if (context && context.state !== 'closed') {
                context.close();
            }
        };
    }, [stopMusic]);

    return {
        isMuted,
        toggleMute,
        unlockAudio,
        startMusic,
        stopMusic,
        playStart,
        playRestart,
        playTurn,
        playEat,
        playGameOver,
        playLevelUp,
    };
}
