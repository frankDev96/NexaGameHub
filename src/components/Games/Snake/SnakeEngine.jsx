import { useCallback } from 'react';
import { Application, extend, useTick } from '@pixi/react';
import { Graphics, Text } from 'pixi.js';

extend({ Graphics, Text });

const BOARD_RESOLUTION = 600;
const NEON_GREEN = 0x39ff14;

const lerp = (a, b, t) => a + (b - a) * t;

function SnakeScene({ drawGrid, drawSnake, drawFood, status, onFrame }) {
    useTick(
        (ticker) => {
            onFrame(ticker.deltaMS);
        },
        status === 'active'
    );

    return (
        <>
            <pixiGraphics draw={drawGrid} />
            <pixiGraphics draw={drawSnake} />
            <pixiGraphics draw={drawFood} />

            {status === 'game-over' && (
                <pixiText
                    text="SIGNAL LOST"
                    x={BOARD_RESOLUTION / 2}
                    y={BOARD_RESOLUTION / 2}
                    anchor={0.5}
                    style={{
                        fill: '#ff3131',
                        fontFamily: 'monospace',
                        fontSize: 36,
                        fontWeight: 'bold',
                        letterSpacing: 2,
                    }}
                />
            )}
        </>
    );
}

export default function SnakeEngine({
    board,
    snake,
    food,
    direction,
    status,
    moveProgress = 0,
    onFrame,
}) {
    const cellSize = BOARD_RESOLUTION / board.columns;

    const drawGrid = useCallback(
        (g) => {
            const pulse = 0.08 + ((Math.sin(performance.now() / 850) + 1) / 2) * 0.12;

            g.clear();
            g.beginFill(0x0a0d18, 1);
            g.drawRect(0, 0, BOARD_RESOLUTION, BOARD_RESOLUTION);
            g.endFill();

            g.lineStyle(1, 0x22d3ee, pulse);

            for (let x = 0; x <= board.columns; x++) {
                const xPos = x * cellSize;
                g.moveTo(xPos, 0);
                g.lineTo(xPos, BOARD_RESOLUTION);
            }

            for (let y = 0; y <= board.rows; y++) {
                const yPos = y * cellSize;
                g.moveTo(0, yPos);
                g.lineTo(BOARD_RESOLUTION, yPos);
            }
        },
        [board.columns, board.rows, cellSize]
    );

    const drawSnake = useCallback(
        (g) => {
            g.clear();

            // easing for natural movement
            const t = moveProgress * moveProgress * (3 - 2 * moveProgress);

            snake.forEach((segment, index) => {
                let interpX = segment.x;
                let interpY = segment.y;

                if (index === 0) {
                    // Smooth head movement
                    interpX = segment.x + direction.x * t;
                    interpY = segment.y + direction.y * t;
                } else {
                    const prev = snake[index - 1];

                    const followDelay = index * 0.05;
                    const followT = Math.max(0, t - followDelay);

                    interpX = lerp(segment.x, prev.x, followT);
                    interpY = lerp(segment.y, prev.y, followT);
                }

                const x = interpX * cellSize;
                const y = interpY * cellSize;

                const segmentSize = cellSize * 0.75;
                const offset = (cellSize - segmentSize) / 2;

                const segmentX = x + offset;
                const segmentY = y + offset;

                if (index === 0) {
                    const headSize = segmentSize * 0.95;

                    g.beginFill(NEON_GREEN, 0.95);
                    g.drawCircle(
                        segmentX + segmentSize / 2,
                        segmentY + segmentSize / 2,
                        headSize / 2
                    );
                    g.endFill();

                    const eyeRadius = segmentSize * 0.12;
                    const pupilRadius = eyeRadius * 0.5;

                    let eye1X, eye1Y, eye2X, eye2Y;

                    if (direction.x !== 0) {
                        const baseX =
                            segmentX + segmentSize / 2 + direction.x * segmentSize * 0.15;

                        eye1X = baseX;
                        eye1Y = segmentY + segmentSize * 0.35;

                        eye2X = baseX;
                        eye2Y = segmentY + segmentSize * 0.65;
                    } else {
                        const baseY =
                            segmentY + segmentSize / 2 + direction.y * segmentSize * 0.15;

                        eye1X = segmentX + segmentSize * 0.35;
                        eye1Y = baseY;

                        eye2X = segmentX + segmentSize * 0.65;
                        eye2Y = baseY;
                    }

                    g.beginFill(0xffffff);
                    g.drawCircle(eye1X, eye1Y, eyeRadius);
                    g.drawCircle(eye2X, eye2Y, eyeRadius);
                    g.endFill();

                    g.beginFill(0x000000);
                    g.drawCircle(eye1X, eye1Y, pupilRadius);
                    g.drawCircle(eye2X, eye2Y, pupilRadius);
                    g.endFill();
                } else {
                    const alpha = 0.85 - (index / snake.length) * 0.3;

                    const bodySize =
                        segmentSize * (1 - index / (snake.length * 3));

                    g.beginFill(NEON_GREEN, Math.max(alpha, 0.6));

                    g.drawCircle(
                        segmentX + segmentSize / 2,
                        segmentY + segmentSize / 2,
                        bodySize / 2
                    );

                    g.endFill();
                }
            });
        },
        [snake, direction.x, direction.y, moveProgress, cellSize]
    );

    const drawFood = useCallback(
        (g) => {
            const pulseSpeed = performance.now() / 200;
            const pulseScale = 1 + Math.sin(pulseSpeed) * 0.2;

            const centerX = food.x * cellSize + cellSize / 2;
            const centerY = food.y * cellSize + cellSize / 2;

            const baseRadius = cellSize * 0.22;
            const radius = baseRadius * pulseScale;

            const color = food.color ?? 0xff3333;

            g.clear();

            g.beginFill(color);
            g.drawCircle(centerX, centerY, radius);
            g.endFill();

            g.beginFill(0xffffff, 0.4);
            g.drawCircle(
                centerX - radius * 0.25,
                centerY - radius * 0.25,
                radius * 0.15
            );
            g.endFill();
        },
        [cellSize, food.x, food.y, food.color]
    );

    return (
        <div className="relative mx-auto w-full aspect-square rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.12)]">
            <Application
                width={BOARD_RESOLUTION}
                height={BOARD_RESOLUTION}
                antialias
                background={0x0a0d18}
                className="block h-full w-full"
                style={{ width: '100%', height: '100%' }}
            >
                <SnakeScene
                    drawGrid={drawGrid}
                    drawSnake={drawSnake}
                    drawFood={drawFood}
                    status={status}
                    onFrame={onFrame}
                />
            </Application>
        </div>
    );
}