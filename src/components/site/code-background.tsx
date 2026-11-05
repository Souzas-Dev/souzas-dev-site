"use client";

import { useEffect, useState } from "react";

import { canUseMotion } from "@/lib/motion/can-use-motion";

const codeColumns = [
  ["const", "{ }", "<>", "01", "=>", "[]"],
  ["<>", "function", "{}", "true", "/>", "01"],
  ["01", "[]", "const", "=>", "{ }", "</>"],
  ["{}", "true", "<>", "()", "const", "[]"],
  ["=>", "01", "{ }", "function", "</>", "true"],
  ["[]", "<>", "const", "{}", "01", "()"],
  ["true", "=>", "</>", "[]", "{ }", "const"],
  ["()", "01", "function", "<>", "=>", "{}"],
  ["const", "[]", "true", "</>", "01", "{ }"],
  ["<>", "{}", "=>", "const", "()", "true"],
  ["01", "</>", "[]", "function", "{ }", "=>"],
  ["{}", "const", "<>", "true", "01", "[]"],
] as const;

export function CodeBackground() {
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const updateMotionPreference = () => {
      setMotionEnabled(canUseMotion());
    };

    updateMotionPreference();

    reducedMotionQuery.addEventListener(
      "change",
      updateMotionPreference,
    );

    return () => {
      reducedMotionQuery.removeEventListener(
        "change",
        updateMotionPreference,
      );
    };
  }, []);

  const className = motionEnabled
    ? "code-background code-background--animated"
    : "code-background";

  return (
    <div
      className={className}
      aria-hidden="true"
    >
      {codeColumns.map((column, columnIndex) => (
        <div
          className="code-background__column"
          key={columnIndex}
        >
          <div className="code-background__track">
            {[0, 1].map((streamIndex) => (
              <div
                className="code-background__stream"
                key={streamIndex}
              >
                {column.map((token, tokenIndex) => (
                  <span key={tokenIndex}>
                    {token}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
