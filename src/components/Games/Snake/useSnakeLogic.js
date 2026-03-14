import { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import { updateCurrentScore, getHighScore } from '../../../utils/scoreStorage';

const COLUMNS = 20;
const ROWS = 20;
const START_TICK_MS = 150;
const MIN_TICK_MS = 60;
const SPEED_STEP_MS = 2;
const GAME_ID = 'snake-retro';

const FOOD_TYPES = [
    { id: 'apple', label: 'Neon Apple', color: 0xff3131, points: 10, shape: 'apple' },
    { id: 'berry', label: 'Pulse Berry', color: 0xff4fd8, points: 15, shape: 'berry' },
    { id: 'crystal', label: 'Cyber Crystal', color: 0x6aeffe, points: 20, shape: 'crystal' },
    { id: 'core', label: 'Energy Core', color: 0xffb703, points: 25, shape: 'core' },
];

const INITIAL_SNAKE = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
];

const INITIAL_DIRECTION = { x: 0, y: -1 };

function isOpposite(a, b) {
    return a.x === -b.x && a.y === -b.y;
}

function randomFoodPosition(snakeSegments) {
    let candidate = { x: 0, y: 0 };

    do {
        candidate = {
            x: Math.floor(Math.random() * COLUMNS),
            y: Math.floor(Math.random() * ROWS),
        };
    } while (snakeSegments.some((segment) => segment.x === candidate.x && segment.y === candidate.y));

    return candidate;
}

function randomFoodType() {
    return FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)];
}

function createFood(snakeSegments) {
    const position = randomFoodPosition(snakeSegments);
    const type = randomFoodType();

    return {
        ...position,
        ...type,
    };
}

function createInitialState() {
    return {
        snake: INITIAL_SNAKE,
        food: createFood(INITIAL_SNAKE),
        direction: INITIAL_DIRECTION,
        queuedDirection: INITIAL_DIRECTION,
        score: 0,
        status: 'idle',
        tickMs: START_TICK_MS,
    };
}

export function useSnakeLogic() {
    const initial = useMemo(() => createInitialState(), []);
    const [snake, setSnake] = useState(initial.snake);
    const [food, setFood] = useState(initial.food);
    const [direction, setDirection] = useState(initial.direction);
    const [score, setScore] = useState(initial.score);
    const [status, setStatus] = useState(initial.status);
    const [tickMs, setTickMs] = useState(initial.tickMs);
    const [highScore, _setHighScore] = useState(() => getHighScore(GAME_ID));
    const [shakePulse, setShakePulse] = useState(0);

    const queuedDirectionRef = useRef(initial.queuedDirection);
    const accumulatorRef = useRef(0);

    const stateRef = useRef({
        snake: initial.snake,
        food: initial.food,
        direction: initial.direction,
        score: initial.score,
        status: initial.status,
        tickMs: initial.tickMs,
    });

    // Save score to localStorage whenever it changes
    useEffect(() => {
        if (score > 0 || status === 'game-over') {
            updateCurrentScore(GAME_ID, score);
        }
    }, [score, status]);

    const syncState = useCallback((next) => {
        stateRef.current = next;
        setSnake(next.snake);
        setFood(next.food);
        setDirection(next.direction);
        setScore(next.score);
        setStatus(next.status);
        setTickMs(next.tickMs);
    }, []);

    const requestDirection = useCallback((nextDirection) => {
        const currentDirection = queuedDirectionRef.current;
        if (nextDirection.x === currentDirection.x && nextDirection.y === currentDirection.y) return;

        if (isOpposite(nextDirection, currentDirection)) return;

        queuedDirectionRef.current = nextDirection;
    }, []);

    const resetGame = useCallback((nextStatus = 'idle') => {
        const newState = {
            snake: INITIAL_SNAKE,
            food: createFood(INITIAL_SNAKE),
            direction: INITIAL_DIRECTION,
            score: 0,
            status: nextStatus,
            tickMs: START_TICK_MS,
        };

        queuedDirectionRef.current = INITIAL_DIRECTION;
        accumulatorRef.current = 0;
        setShakePulse(p => p + 1);
        syncState(newState);
    }, [syncState]);

    const startGame = useCallback(() => {
        if (stateRef.current.status === 'active') return;

        if (stateRef.current.status === 'game-over') {
            resetGame('active');
            return;
        }

        const next = {
            ...stateRef.current,
            status: 'active',
        };

        syncState(next);
    }, [resetGame, syncState]);

    const restartGame = useCallback(() => {
        resetGame('active');
    }, [resetGame]);

    const processTick = useCallback(() => {
        const current = stateRef.current;
        const activeDirection = queuedDirectionRef.current;
        const head = current.snake[0];

        const newHead = {
            x: (head.x + activeDirection.x + COLUMNS) % COLUMNS,
            y: (head.y + activeDirection.y + ROWS) % ROWS,
        };

        if (current.snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
            const next = {
                ...current,
                direction: activeDirection,
                status: 'game-over',
            };

            setShakePulse(p => p + 1);
            syncState(next);
            return;
        }

        const grownSnake = [newHead, ...current.snake];

        let nextScore = current.score;
        let nextFood = current.food;
        let nextTickMs = current.tickMs;
        let nextSnake = grownSnake;

        const ateFood = newHead.x === current.food.x && newHead.y === current.food.y;

        if (ateFood) {
            nextScore += current.food.points;
            nextTickMs = Math.max(MIN_TICK_MS, current.tickMs - SPEED_STEP_MS);
            nextFood = createFood(grownSnake);
        } else {
            nextSnake = grownSnake.slice(0, -1);
        }

        const next = {
            snake: nextSnake,
            food: nextFood,
            direction: activeDirection,
            score: nextScore,
            status: current.status,
            tickMs: nextTickMs,
        };

        syncState(next);
    }, [syncState]);

    const step = useCallback((deltaMs) => {
        if (stateRef.current.status !== 'active') return;

        accumulatorRef.current += deltaMs;

        while (accumulatorRef.current >= stateRef.current.tickMs) {
            accumulatorRef.current -= stateRef.current.tickMs;
            processTick();

            if (stateRef.current.status !== 'active') {
                accumulatorRef.current = 0;
                break;
            }
        }
    }, [processTick]);

    const controls = useMemo(() => ({
        up: () => requestDirection({ x: 0, y: -1 }),
        down: () => requestDirection({ x: 0, y: 1 }),
        left: () => requestDirection({ x: -1, y: 0 }),
        right: () => requestDirection({ x: 1, y: 0 }),
    }), [requestDirection]);

    return {
        board: { columns: COLUMNS, rows: ROWS },
        snake,
        food,
        direction,
        score,
        status,
        tickMs,
        highScore,
        shakePulse,
        step,
        startGame,
        restartGame,
        controls,
    };
}
