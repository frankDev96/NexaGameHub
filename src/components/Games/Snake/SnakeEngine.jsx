import { useCallback, useMemo } from 'react';
import { Application, extend, useTick } from '@pixi/react';
import { BlurFilter, Graphics, Text } from 'pixi.js';

extend({ Graphics, Text });

const BOARD_RESOLUTION = 600;
const NEON_GREEN = 0x39ff14;

function SnakeScene({ drawGrid, drawSnake, drawFood, foodGlowFilter, status, onFrame }) {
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
            <pixiGraphics draw={drawFood} filters={[foodGlowFilter]} />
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

export default function SnakeEngine({ board, snake, food, direction, status, onFrame }) {
    const cellSize = BOARD_RESOLUTION / board.columns;
    const foodGlowFilter = useMemo(() => new BlurFilter({ strength: 6, quality: 4 }), []);

    const drawGrid = useCallback(
        (g) => {
            const pulse = 0.08 + ((Math.sin(performance.now() / 850) + 1) / 2) * 0.12;

            g.clear();
            g.beginFill(0x0a0d18, 1);
            g.drawRect(0, 0, BOARD_RESOLUTION, BOARD_RESOLUTION);
            g.endFill();

            g.lineStyle({ width: 1, color: 0x22d3ee, alpha: pulse });
            for (let x = 0; x <= board.columns; x += 1) {
                const xPos = x * cellSize;
                g.moveTo(xPos, 0);
                g.lineTo(xPos, BOARD_RESOLUTION);
            }

            for (let y = 0; y <= board.rows; y += 1) {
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

            snake.forEach((segment, index) => {
                const alpha = index === 0 ? 1 : 0.8;
                const x = segment.x * cellSize;
                const y = segment.y * cellSize;

                // Outer contour
                g.beginFill(0x1f7a1f, alpha);
                g.drawRoundedRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1, 8);
                g.endFill();

                // Main body tone
                g.beginFill(NEON_GREEN, index === 0 ? 0.9 : 0.82);
                g.drawRoundedRect(x + 2.5, y + 2.5, cellSize - 5, cellSize - 5, 7);
                g.endFill();

                // Top highlight for depth
                g.beginFill(0xd9ffc8, index === 0 ? 0.28 : 0.18);
                g.drawRoundedRect(x + 4, y + 4, cellSize - 9, (cellSize - 9) * 0.38, 4);
                g.endFill();

                // Subtle scales (body only)
                if (index > 0) {
                    const scaleRadius = Math.max(1.5, cellSize * 0.08);
                    g.beginFill(0x2fd112, 0.35);
                    g.drawCircle(x + cellSize * 0.38, y + cellSize * 0.56, scaleRadius);
                    g.drawCircle(x + cellSize * 0.62, y + cellSize * 0.56, scaleRadius);
                    g.endFill();
                }

                if (index === 0) {
                    const eyeRadius = Math.max(2, cellSize * 0.08);
                    const eyeOffset = cellSize * 0.2;
                    const forwardX = direction.x * eyeOffset;
                    const forwardY = direction.y * eyeOffset;

                    const isVertical = direction.y !== 0;
                    const sideOffsetX = isVertical ? eyeOffset : 0;
                    const sideOffsetY = isVertical ? 0 : eyeOffset;

                    const centerX = x + cellSize / 2 + forwardX;
                    const centerY = y + cellSize / 2 + forwardY;

                    g.beginFill(0xf8fafc, 0.95);
                    g.drawCircle(centerX - sideOffsetX, centerY - sideOffsetY, eyeRadius);
                    g.drawCircle(centerX + sideOffsetX, centerY + sideOffsetY, eyeRadius);
                    g.endFill();

                    const pupilRadius = Math.max(1.2, eyeRadius * 0.45);
                    g.beginFill(0x0b1120, 0.95);
                    g.drawCircle(centerX - sideOffsetX, centerY - sideOffsetY, pupilRadius);
                    g.drawCircle(centerX + sideOffsetX, centerY + sideOffsetY, pupilRadius);
                    g.endFill();
                }
            });
        },
        [cellSize, direction.x, direction.y, snake]
    );

    const drawFood = useCallback(
        (g) => {
            const vibration = Math.sin(performance.now() / 90) * 1.8;
            const centerX = food.x * cellSize + cellSize / 2 + vibration;
            const centerY = food.y * cellSize + cellSize / 2 - vibration;
            const radius = cellSize * 0.24;
            const color = food.color ?? 0xff3131;

            g.clear();

            if (food.shape === 'apple') {
                g.beginFill(color, 1);
                g.drawCircle(centerX, centerY, radius);
                g.endFill();

                g.beginFill(0x34d399, 0.95);
                g.drawRoundedRect(centerX + radius * 0.15, centerY - radius * 1.05, radius * 0.8, radius * 0.35, 3);
                g.endFill();
                return;
            }

            if (food.shape === 'berry') {
                g.beginFill(color, 1);
                g.drawCircle(centerX, centerY, radius * 0.85);
                g.endFill();

                g.beginFill(0xffffff, 0.6);
                g.drawCircle(centerX - radius * 0.45, centerY - radius * 0.4, radius * 0.18);
                g.endFill();
                return;
            }

            if (food.shape === 'crystal') {
                g.beginFill(color, 1);
                g.drawPolygon([
                    centerX, centerY - radius,
                    centerX + radius * 0.75, centerY,
                    centerX, centerY + radius,
                    centerX - radius * 0.75, centerY,
                ]);
                g.endFill();
                return;
            }

            // Energy core fallback
            g.beginFill(color, 1);
            g.drawCircle(centerX, centerY, radius);
            g.endFill();

            g.beginFill(0xffffff, 0.35);
            g.drawCircle(centerX, centerY, radius * 0.42);
            g.endFill();
        },
        [cellSize, food.color, food.shape, food.x, food.y]
    );

    return (
        <div className="relative mx-auto w-full max-w-[560px] aspect-square rounded-2xl overflow-hidden border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.12)]">
            <Application
                width={BOARD_RESOLUTION}
                height={BOARD_RESOLUTION}
                antialias={true}
                background={0x0a0d18}
                className="block h-full w-full"
            >
                <SnakeScene
                    drawGrid={drawGrid}
                    drawSnake={drawSnake}
                    drawFood={drawFood}
                    foodGlowFilter={foodGlowFilter}
                    status={status}
                    onFrame={onFrame}
                />
            </Application>
        </div>
    );
}
