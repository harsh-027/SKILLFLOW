import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import "./LogoTraceLoader.css";

type LoaderPhase = "loop" | "closingOutline" | "fadingFill" | "done";

export type LogoTraceLoaderProps = {
  loading?: boolean;
  isComplete?: boolean;
  size?: number;
  strokeWidth?: number;
  loopDurationSeconds?: number;
  fillFadeSeconds?: number;
  className?: string;
  ariaLabel?: string;
  onDone?: () => void;
};

const LOGO_VIEW_BOX = "0 0 620 620";

const TRACE_PATH =
  "M458 62 C458.33 62 458.66 62 459 62 C459 226.01 459 390.02 459 559 C434.58 559 410.16 559 385 559 C383.24 557.24 383.85 554.73 383.83 552.34 C383.82 551.11 383.8 549.87 383.79 548.6 C383.78 547.21 383.77 545.82 383.77 544.43 C383.75 542.97 383.74 541.5 383.73 540.04 C383.69 536 383.66 531.96 383.63 527.92 C383.61 524.46 383.58 520.99 383.55 517.53 C383.29 484.61 383.15 451.69 383.04 418.76 C383.02 414.47 383.01 410.17 382.99 405.87 C382.99 404.81 382.98 403.74 382.98 402.64 C382.91 385.41 382.79 368.19 382.63 350.96 C382.48 333.25 382.39 315.54 382.36 297.82 C382.34 286.92 382.27 276.01 382.14 265.11 C382.05 257.6 382.03 250.1 382.05 242.59 C382.06 238.28 382.05 233.97 381.96 229.66 C381.48 205.87 386.19 189.5 398.91 169.34 C401.95 164.49 404.71 159.5 407.5 154.5 C408.54 152.68 409.58 150.85 410.62 149.03 C414.73 141.77 418.61 134.38 422.5 127 C427.92 116.72 433.46 106.52 439.23 96.43 C445.71 85.07 451.85 73.53 458 62 Z M161 62 C164.08 65.85 166.2 68.96 168.43 73.24 C168.75 73.84 169.06 74.43 169.38 75.05 C170.06 76.32 170.73 77.6 171.39 78.88 C173.18 82.29 174.98 85.69 176.78 89.09 C177.14 89.78 177.5 90.46 177.88 91.16 C180.96 96.96 184.17 102.68 187.44 108.38 C192.65 117.48 197.6 126.72 202.5 136 C207.48 145.45 212.52 154.84 217.81 164.12 C218.24 164.9 218.68 165.68 219.12 166.48 C221.65 170.99 224.21 175.38 227.18 179.62 C237.96 195.76 237.67 211.43 237.39 230.07 C237.34 234.49 237.36 238.9 237.37 243.32 C237.37 250.94 237.34 258.56 237.27 266.18 C237.17 277.2 237.14 288.22 237.12 299.24 C237.1 317.13 237.02 335.01 236.91 352.9 C236.79 370.25 236.71 387.61 236.66 404.97 C236.66 406.05 236.65 407.12 236.65 408.22 C236.63 413.6 236.62 418.99 236.6 424.37 C236.48 468.91 236.26 513.46 236 558 C211.25 558 186.5 558 161 558 C161 394.32 161 230.64 161 62 Z";

const FILL_PATHS = [
  "M458 62 C458.33 62 458.66 62 459 62 C459 226.01 459 390.02 459 559 C434.58 559 410.16 559 385 559 C383.24 557.24 383.85 554.73 383.83 552.34 C383.82 551.11 383.8 549.87 383.79 548.6 C383.78 547.21 383.77 545.82 383.77 544.43 C383.75 542.97 383.74 541.5 383.73 540.04 C383.69 536 383.66 531.96 383.63 527.92 C383.61 524.46 383.58 520.99 383.55 517.53 C383.29 484.61 383.15 451.69 383.04 418.76 C383.02 414.47 383.01 410.17 382.99 405.87 C382.99 404.81 382.98 403.74 382.98 402.64 C382.91 385.41 382.79 368.19 382.63 350.96 C382.48 333.25 382.39 315.54 382.36 297.82 C382.34 286.92 382.27 276.01 382.14 265.11 C382.05 257.6 382.03 250.1 382.05 242.59 C382.06 238.28 382.05 233.97 381.96 229.66 C381.48 205.87 386.19 189.5 398.91 169.34 C401.95 164.49 404.71 159.5 407.5 154.5 C408.54 152.68 409.58 150.85 410.62 149.03 C414.73 141.77 418.61 134.38 422.5 127 C427.92 116.72 433.46 106.52 439.23 96.43 C445.71 85.07 451.85 73.53 458 62 Z",
  "M161 62 C164.08 65.85 166.2 68.96 168.43 73.24 C168.75 73.84 169.06 74.43 169.38 75.05 C170.06 76.32 170.73 77.6 171.39 78.88 C173.18 82.29 174.98 85.69 176.78 89.09 C177.14 89.78 177.5 90.46 177.88 91.16 C180.96 96.96 184.17 102.68 187.44 108.38 C192.65 117.48 197.6 126.72 202.5 136 C207.48 145.45 212.52 154.84 217.81 164.12 C218.24 164.9 218.68 165.68 219.12 166.48 C221.65 170.99 224.21 175.38 227.18 179.62 C237.96 195.76 237.67 211.43 237.39 230.07 C237.34 234.49 237.36 238.9 237.37 243.32 C237.37 250.94 237.34 258.56 237.27 266.18 C237.17 277.2 237.14 288.22 237.12 299.24 C237.1 317.13 237.02 335.01 236.91 352.9 C236.79 370.25 236.71 387.61 236.66 404.97 C236.66 406.05 236.65 407.12 236.65 408.22 C236.63 413.6 236.62 418.99 236.6 424.37 C236.48 468.91 236.26 513.46 236 558 C211.25 558 186.5 558 161 558 C161 394.32 161 230.64 161 62 Z",
] as const;

const CLOSE_DURATION_MS = 550;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function LogoTraceLoader({
  loading = true,
  isComplete = false,
  size = 48,
  strokeWidth = 8,
  loopDurationSeconds = 1.8,
  fillFadeSeconds = 0.35,
  className,
  ariaLabel = "Loading",
  onDone,
}: LogoTraceLoaderProps) {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState<LoaderPhase>(() => {
    if (prefersReducedMotion()) return "done";
    return loading && !isComplete ? "loop" : "closingOutline";
  });
  const timerRef = useRef<number | undefined>(undefined);
  const doneRef = useRef(false);
  const safeLoopDuration = Math.max(0.01, loopDurationSeconds);
  const safeFillFadeDuration = Math.max(0.01, fillFadeSeconds);
  const safeStrokeWidth = Math.max(1, strokeWidth);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
  }, []);

  const notifyDone = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone?.();
  }, [onDone]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      clearTimer();
      setPhase("done");
      return;
    }

    if (phase === "done") return;
    if (loading && !isComplete) {
      clearTimer();
      setPhase("loop");
      return;
    }

    if (phase === "loop") setPhase("closingOutline");
  }, [clearTimer, isComplete, loading, phase, reducedMotion]);

  useEffect(() => {
    if (phase === "closingOutline") {
      clearTimer();
      timerRef.current = window.setTimeout(
        () => setPhase("fadingFill"),
        CLOSE_DURATION_MS,
      );
    } else if (phase === "fadingFill") {
      clearTimer();
      timerRef.current = window.setTimeout(
        () => setPhase("done"),
        safeFillFadeDuration * 1000,
      );
    } else {
      clearTimer();
    }

    return clearTimer;
  }, [clearTimer, phase, safeFillFadeDuration]);

  useEffect(() => {
    if (phase === "done") notifyDone();
  }, [notifyDone, phase]);

  return (
    <svg
      role="status"
      aria-label={ariaLabel}
      aria-busy={phase !== "done"}
      viewBox={LOGO_VIEW_BOX}
      width={size}
      height={size}
      className={className}
      style={
        {
          "--logo-trace-loop-duration": `${safeLoopDuration}s`,
          "--logo-trace-fill-duration": `${safeFillFadeDuration}s`,
        } as CSSProperties
      }
    >
      <g opacity="0.18">
        <path
          d={TRACE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={safeStrokeWidth / 2}
          strokeLinejoin="round"
        />
      </g>

      {phase !== "done" ? (
        <path
          d={TRACE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={safeStrokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="0.16 0.84"
          className={
            phase === "loop"
              ? "logo-trace-loader-loop"
              : "logo-trace-loader-closing"
          }
        />
      ) : null}

      {phase === "fadingFill" || phase === "done"
        ? FILL_PATHS.map((path) => (
            <path
              key={path}
              d={path}
              fill="currentColor"
              className="logo-trace-loader-fill"
            />
          ))
        : null}
    </svg>
  );
}
