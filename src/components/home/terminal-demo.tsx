"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import { canUseMotion } from "@/lib/motion/can-use-motion";

const command = "npm run build";

const outputLines = [
  "> souzas-dev-site@0.1.0 build",
  "> next build",
  "",
  "✓ Compiled successfully",
  "✓ TypeScript",
  "✓ Static pages generated",
] as const;

function subscribeToMotionPreference(
  callback: () => void,
) {
  const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  reducedMotionQuery.addEventListener(
    "change",
    callback,
  );

  return () => {
    reducedMotionQuery.removeEventListener(
      "change",
      callback,
    );
  };
}

function getMotionSnapshot() {
  return canUseMotion();
}

function getServerMotionSnapshot() {
  return false;
}

function TerminalPrompt({
  displayedCommand,
}: {
  displayedCommand: string;
}) {
  return (
    <p className="terminal-card__prompt">
      <span className="terminal-card__path">
        PS C:\Souzas Dev\Site&gt;
      </span>{" "}
      {displayedCommand}
      <span className="terminal-card__cursor">
        _
      </span>
    </p>
  );
}

function TerminalOutput({
  lines,
}: {
  lines: readonly string[];
}) {
  return (
    <div className="terminal-card__output">
      {lines.map((line, index) => (
        <p key={`${line}-${index}`}>
          {line || "\u00A0"}
        </p>
      ))}
    </div>
  );
}

function StaticTerminalContent() {
  return (
    <>
      <TerminalPrompt displayedCommand={command} />
      <TerminalOutput lines={outputLines} />
    </>
  );
}

function AnimatedTerminalContent() {
  const [typedCommand, setTypedCommand] =
    useState("");

  const [visibleLines, setVisibleLines] =
    useState(0);

  useEffect(() => {
    const timers: number[] = [];

    const typingDelay = 500;
    const typingSpeed = 65;

    command.split("").forEach((_, index) => {
      timers.push(
        window.setTimeout(() => {
          setTypedCommand(
            command.slice(0, index + 1),
          );
        }, typingDelay + index * typingSpeed),
      );
    });

    const outputStart =
      typingDelay +
      command.length * typingSpeed +
      500;

    outputLines.forEach((_, index) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleLines(index + 1);
        }, outputStart + index * 380),
      );
    });

    return () => {
      timers.forEach((timer) => {
        window.clearTimeout(timer);
      });
    };
  }, []);

  return (
    <>
      <TerminalPrompt
        displayedCommand={typedCommand}
      />

      <TerminalOutput
        lines={outputLines.slice(
          0,
          visibleLines,
        )}
      />
    </>
  );
}

export function TerminalDemo() {
  const motionEnabled = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionSnapshot,
    getServerMotionSnapshot,
  );

  return (
    <div
      className={
        motionEnabled
          ? "terminal-card terminal-card--animated"
          : "terminal-card"
      }
      aria-hidden="true"
    >
      <div className="terminal-card__header">
        <div className="terminal-card__controls">
          <span />
          <span />
          <span />
        </div>

        <p>PowerShell</p>
      </div>

      <div className="terminal-card__body">
        {motionEnabled ? (
          <AnimatedTerminalContent />
        ) : (
          <StaticTerminalContent />
        )}
      </div>
    </div>
  );
}
