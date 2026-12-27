"use client";

// A small brick-breaking game. The bricks spell the words in WORDS.

import { useEffect, useRef, useState } from "react";

const WORDS = ["PYTHON", "DEVELOPER"];

// Each letter is a 5 x 7 grid of blocks.
const LETTERS: Record<string, string[]> = {
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  N: ["#...#", "##..#", "##..#", "#.#.#", "#..##", "#..##", "#...#"],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  V: ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"]
};

// The game is drawn at this size and then scaled to fit the screen.
const W = 560;
const H = 400;
const PADDLE = 96;
const CELL = 9.6;

type Brick = { x: number; y: number };

function makeBricks() {
  const bricks: Brick[] = [];
  WORDS.forEach((word, line) => {
    const left = (W - (word.length * 6 - 1) * CELL) / 2;
    [...word].forEach((letter, i) => {
      LETTERS[letter].forEach((row, y) => {
        [...row].forEach((pixel, x) => {
          if (pixel === "#") bricks.push({ x: left + (i * 6 + x) * CELL, y: 40 + line * CELL * 9 + y * CELL });
        });
      });
    });
  });
  return bricks;
}

export default function BrickGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<() => void>(() => {});
  const [info, setInfo] = useState({ balls: 3, score: 0, message: "Press Start", playing: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    let bricks = makeBricks();
    let paddle = W / 2;
    const ball = { x: W / 2, y: H - 40, vx: 0, vy: 0 };
    let balls = 3;
    let score = 0;
    let playing = false;
    let visible = false;
    let frame = 0;
    let last = 0;

    const report = (message: string) => setInfo({ balls, score, message, playing });

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f5f5f6";
      for (const brick of bricks) ctx.fillRect(brick.x, brick.y, CELL - 1.6, CELL - 1.6);
      ctx.fillStyle = "#ff5536";
      ctx.fillRect(paddle - PADDLE / 2, H - 22, PADDLE, 7);
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, 6, 0, Math.PI * 2);
      ctx.fill();
    };

    const serve = () => {
      ball.x = paddle;
      ball.y = H - 40;
      ball.vx = (Math.random() < 0.5 ? -1 : 1) * 190;
      ball.vy = -290;
    };

    // Returns false when the round is over.
    const move = (dt: number) => {
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      if (ball.x < 6 || ball.x > W - 6) {
        ball.x = Math.max(6, Math.min(W - 6, ball.x));
        ball.vx = -ball.vx;
      }
      if (ball.y < 6) {
        ball.y = 6;
        ball.vy = Math.abs(ball.vy);
      }
      if (ball.vy > 0 && ball.y > H - 28 && ball.y < H - 12 && Math.abs(ball.x - paddle) < PADDLE / 2 + 6) {
        ball.vy = -Math.abs(ball.vy);
        ball.vx = ((ball.x - paddle) / (PADDLE / 2)) * 300;
      }
      // Each hit knocks out the blocks close to the ball.
      const left = bricks.filter(b => Math.hypot(b.x + CELL / 2 - ball.x, b.y + CELL / 2 - ball.y) > 16);
      if (left.length < bricks.length) {
        score += bricks.length - left.length;
        bricks = left;
        ball.vy = -ball.vy;
        report("");
        if (!bricks.length) {
          playing = false;
          report("You cleared it!");
          return false;
        }
      }
      if (ball.y > H + 10) {
        balls -= 1;
        if (!balls) {
          playing = false;
          report("Game over");
          return false;
        }
        report("");
        serve();
      }
      return true;
    };

    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 0.025);
      last = now;
      if (playing) move(dt);
      draw();
      if (playing && visible) frame = requestAnimationFrame(loop);
    };

    const run = () => {
      if (frame || !playing || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    startRef.current = () => {
      bricks = makeBricks();
      balls = 3;
      score = 0;
      playing = true;
      serve();
      report("");
      canvas.focus({ preventScroll: true });
      run();
    };

    const steer = (x: number) => {
      paddle = Math.max(PADDLE / 2, Math.min(W - PADDLE / 2, x));
      if (!playing) draw();
    };
    const onPointer = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      steer(((e.clientX - box.left) / box.width) * W);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      steer(paddle + (e.key === "ArrowLeft" ? -36 : 36));
    };

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    view.observe(canvas);
    canvas.addEventListener("pointermove", onPointer);
    canvas.addEventListener("pointerdown", onPointer);
    canvas.addEventListener("keydown", onKey);
    draw();

    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerdown", onPointer);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="game">
      <div className="game-bar">
        <span>Score {info.score}</span>
        <span>Balls {"●".repeat(info.balls)}</span>
      </div>
      <div className="game-stage">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="Brick game. The bricks spell Python Developer. Move the paddle with the arrow keys."
        />
        {!info.playing && (
          <div className="game-cover">
            <strong aria-live="polite">{info.message}</strong>
            <button type="button" className="button button-primary" onClick={() => startRef.current()}>
              {info.message === "Press Start" ? "Start" : "Play again"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
