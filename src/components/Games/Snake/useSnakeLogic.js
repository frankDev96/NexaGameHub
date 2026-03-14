import { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import { updateCurrentScore, getHighScore } from '../../../utils/scoreStorage';
import { checkAchievements } from '../../../utils/achievements';

const START_TICK_MS = 220;  // Reduced movement speed for smoother control
const MIN_TICK_MS = 100;    // Keep late game manageable
const SPEED_STEP_MS = 1;
const GAME_ID = 'snake-retro';

// Level configuration
export const LEVEL_CONFIG = [
    { level: 1, columns: 20, rows: 20, targetLength: 10, obstacles: [] },
    { level: 2, columns: 22, rows: 22, targetLength: 16, obstacles: [{ x: 10, y: 10 }, { x: 11, y: 10 }, { x: 10, y: 11 }, { x: 11, y: 11 }] },
    { level: 3, columns: 24, rows: 24, targetLength: 22, obstacles: [] }, // Maze walls would be added here
    { level: 4, columns: 26, rows: 26, targetLength: 30, obstacles: [] }, // Laser barriers
    { level: 5, columns: 28, rows: 28, targetLength: 999, obstacles: [] }, // Endless mode
];

// Food types - realistic fruits
const FOOD_TYPES = [
    { id: 'apple', label: 'Apple', color: 0xff3333, points: 10, shape: 'apple' },
    { id: 'orange', label: 'Orange', color: 0xff8800, points: 15, shape: 'orange' },
    { id: 'cherry', label: 'Cherry', color: 0xcc0033, points: 20, shape: 'cherry' },
    { id: 'grape', label: 'Grape', color: 0x8800cc, points: 25, shape: 'grape' },
];

// Power food types
const POWER_FOOD_TYPES = [
    { id: 'shield', label: 'Shield Orb', color: 0x00ff88, points: 50, shape: 'shield', effect: 'shield' },
    { id: 'speed', label: 'Speed Burst', color: 0xffaa00, points: 30, shape: 'speed', effect: 'speed' },
    { id: 'ghost', label: 'Ghost Mode', color: 0x8888ff, points: 60, shape: 'ghost', effect: 'ghost' },
    { id: 'mega', label: 'Mega Apple', color: 0xff0066, points: 100, shape: 'mega', effect: 'mega' },
];

const INITIAL_SNAKE = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
];

const INITIAL_DIRECTION = { x: 0, y: -1 };
const COMBO_WINDOW_MS = 3000; // 3 seconds for combo
const POWER_FOOD_SPAWN_CHANCE = 0.1; // 10% chance for power food

function isOpposite(a, b) {
    return a.x === -b.x && a.y === -b.y;
}

function randomFoodPosition(snakeSegments, columns, rows, obstacles = []) {
    let candidate = { x: 0, y: 0 };

    do {
        candidate = {
            x: Math.floor(Math.random() * columns),
            y: Math.floor(Math.random() * rows),
        };
    } while (
        snakeSegments.some((segment) => segment.x === candidate.x && segment.y === candidate.y) ||
        obstacles.some((obs) => obs.x === candidate.x && obs.y === candidate.y)
    );

    return candidate;
}

function randomFoodType() {
    return FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)];
}

function randomPowerFood() {
    return POWER_FOOD_TYPES[Math.floor(Math.random() * POWER_FOOD_TYPES.length)];
}

function createFood(snakeSegments, columns, rows, obstacles = []) {
    const position = randomFoodPosition(snakeSegments, columns, rows, obstacles);

    // 10% chance to spawn power food
    const isPowerFood = Math.random() < POWER_FOOD_SPAWN_CHANCE;
    const type = isPowerFood ? randomPowerFood() : randomFoodType();

    return {
        ...position,
        ...type,
    };
}

function createInitialState(level = 1) {
    const config = LEVEL_CONFIG[Math.min(level - 1, LEVEL_CONFIG.length - 1)];
    const columns = config?.columns || 20;
    const rows = config?.rows || 20;
    const obstacles = config?.obstacles || [];

    const centerX = Math.floor(columns / 2);
    const centerY = Math.floor(rows / 2);
    const initialSnake = [
        { x: centerX, y: centerY },
        { x: centerX, y: (centerY + 1) % rows },
    ];

    return {
        snake: initialSnake,
        food: createFood(initialSnake, columns, rows, obstacles),
        direction: INITIAL_DIRECTION,
        queuedDirection: INITIAL_DIRECTION,
        score: 0,
        status: 'idle',
        tickMs: START_TICK_MS,
        level,
        combo: 0,
        comboMultiplier: 1,
        lastFoodTime: 0,
        columns,
        rows,
        obstacles,
        powerUp: null, // Active power-up effect
        powerUpTimer: 0,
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
    const [level, setLevel] = useState(initial.level);
    const [combo, setCombo] = useState(initial.combo);
    const [comboMultiplier, setComboMultiplier] = useState(initial.comboMultiplier);
    const [columns, setColumns] = useState(initial.columns);
    const [rows, setRows] = useState(initial.rows);
    const [obstacles, setObstacles] = useState(initial.obstacles);
    const [powerUp, setPowerUp] = useState(initial.powerUp);

    const queuedDirectionRef = useRef(initial.queuedDirection);
    const accumulatorRef = useRef(0);
    const lastFoodTimeRef = useRef(0);
    const powerUpTimerRef = useRef(0);

    const stateRef = useRef({
        snake: initial.snake,
        food: initial.food,
        direction: initial.direction,
        score: initial.score,
        status: initial.status,
        tickMs: initial.tickMs,
        level: initial.level,
        columns: initial.columns,
        rows: initial.rows,
        obstacles: initial.obstacles,
        powerUp: initial.powerUp,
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
        setLevel(next.level);
        setCombo(next.combo);
        setComboMultiplier(next.comboMultiplier);
        setColumns(next.columns);
        setRows(next.rows);
        setObstacles(next.obstacles);
        setPowerUp(next.powerUp);
    }, []);

    const requestDirection = useCallback((nextDirection) => {
        const currentDirection = queuedDirectionRef.current;
        if (nextDirection.x === currentDirection.x && nextDirection.y === currentDirection.y) return;

        if (isOpposite(nextDirection, currentDirection)) return;

        queuedDirectionRef.current = nextDirection;
    }, []);

    const resetGame = useCallback((nextStatus = 'idle', keepLevel = false) => {
        const currentLevel = keepLevel ? stateRef.current.level : 1;
        const newState = createInitialState(currentLevel);
        newState.status = nextStatus;

        queuedDirectionRef.current = INITIAL_DIRECTION;
        accumulatorRef.current = 0;
        lastFoodTimeRef.current = 0;
        powerUpTimerRef.current = 0;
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

    const nextLevel = useCallback(() => {
        const currentLevel = stateRef.current.level;
        const newLevel = Math.min(currentLevel + 1, LEVEL_CONFIG.length);
        resetGame('active', true);

        // Initialize new level config
        const config = LEVEL_CONFIG[newLevel - 1];
        stateRef.current.level = newLevel;
        stateRef.current.columns = config.columns;
        stateRef.current.rows = config.rows;
        stateRef.current.obstacles = config.obstacles;
        stateRef.current.tickMs = START_TICK_MS;
        stateRef.current.score = 0;

        syncState(stateRef.current);
    }, [resetGame, syncState]);

    const processTick = useCallback(() => {
        const current = stateRef.current;
        const activeDirection = queuedDirectionRef.current;
        const head = current.snake[0];
        const columns = current.columns;
        const rows = current.rows;

        // Handle wrap-around movement
        const newHead = {
            x: (head.x + activeDirection.x + columns) % columns,
            y: (head.y + activeDirection.y + rows) % rows,
        };

        // Check collisions
        const hitSelf = current.snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y);
        const hitObstacle = current.obstacles.some((obs) => obs.x === newHead.x && obs.y === newHead.y);

        // Ghost power-up allows passing through obstacles and self
        const hasGhost = current.powerUp?.effect === 'ghost' && current.powerUpTimer > 0;

        if ((hitSelf || hitObstacle) && !hasGhost) {
            const next = {
                ...current,
                direction: activeDirection,
                status: 'game-over',
            };

            setShakePulse(p => p + 1);
            syncState(next);

            // Check achievements on game over
            const gameStats = {
                highScore: current.score,
                gamesPlayed: 1,
                maxLevel: current.level,
                maxCombo: current.comboMultiplier,
                totalScore: current.score
            };
            checkAchievements('snake', gameStats);

            return;
        }

        const grownSnake = [newHead, ...current.snake];

        let nextScore = current.score;
        let nextFood = current.food;
        let nextTickMs = current.tickMs;
        let nextSnake = grownSnake;
        let nextCombo = current.combo;
        let nextComboMultiplier = current.comboMultiplier;
        let nextPowerUp = current.powerUp;
        let nextPowerUpTimer = current.powerUpTimer;

        const ateFood = newHead.x === current.food.x && newHead.y === current.food.y;

        if (ateFood) {
            const now = Date.now();
            const timeSinceLastFood = now - lastFoodTimeRef.current;

            // Combo system
            if (timeSinceLastFood < COMBO_WINDOW_MS && timeSinceLastFood > 0) {
                nextCombo += 1;
                nextComboMultiplier = Math.min(1 + nextCombo * 0.5, 3); // Max 3x multiplier
            } else {
                nextCombo = 0;
                nextComboMultiplier = 1;
            }
            lastFoodTimeRef.current = now;

            // Apply combo multiplier to score
            nextScore += Math.floor(current.food.points * nextComboMultiplier);

            // Speed progression
            nextTickMs = Math.max(MIN_TICK_MS, current.tickMs - SPEED_STEP_MS);

            // Spawn new food
            nextFood = createFood(grownSnake, columns, rows, current.obstacles);

            // Handle power-up food effects
            if (current.food.isPowerFood || current.food.effect) {
                nextPowerUp = {
                    effect: current.food.effect,
                    timer: 5000 // 5 seconds
                };
                nextPowerUpTimer = 5000;
            }
        } else {
            nextSnake = grownSnake.slice(0, -1);
        }

        // Update power-up timer
        if (nextPowerUp && nextPowerUpTimer > 0) {
            nextPowerUpTimer -= current.tickMs;
            if (nextPowerUpTimer <= 0) {
                nextPowerUp = null;
            }
        }

        // Check level completion
        const config = LEVEL_CONFIG[current.level - 1];
        const levelComplete = config && nextSnake.length >= config.targetLength;

        const next = {
            snake: nextSnake,
            food: nextFood,
            direction: activeDirection,
            score: nextScore,
            status: levelComplete ? 'level-complete' : current.status,
            tickMs: nextTickMs,
            level: current.level,
            combo: nextCombo,
            comboMultiplier: nextComboMultiplier,
            columns,
            rows,
            obstacles: current.obstacles,
            powerUp: nextPowerUp,
            powerUpTimer: nextPowerUpTimer,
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
        board: { columns, rows },
        snake,
        food,
        direction,
        score,
        status,
        tickMs,
        highScore,
        level,
        combo,
        comboMultiplier,
        obstacles,
        powerUp,
        shakePulse,
        step,
        startGame,
        restartGame,
        nextLevel,
        controls,
    };
}
