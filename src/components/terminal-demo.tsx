"use client";
import { useState } from "react";

const run = "whychanged run -- sh -c 'grep -qx 22 .node-version'";
const steps = [
  {
    name: "Baseline",
    command: run,
    note: "The project uses Node 22",
    output: "✓ Command passed. Baseline saved locally.",
  },
  {
    name: "Failure",
    command: run,
    note: ".node-version now contains 20",
    output: "✕ Command failed. Expected 22.",
  },
  {
    name: "Diff",
    command: "whychanged diff",
    note: "Compare with the last passing run",
    output: "Environment changes",
  },
];

export default function TerminalDemo() {
  const [step, setStep] = useState(2);
  const current = steps[step];
  return (
    <section className="demo" aria-label="Interactive CLI example">
      <div className="terminal-window">
        <div className="terminal-topbar">
          <div className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          ~/project — zsh
        </div>
        <div className="terminal-body" aria-live="polite" aria-atomic="true">
          <p className="terminal-comment"># {current.note}</p>
          <p className="terminal-command">
            <span>$</span> {current.command}
          </p>
          <p>{current.output}</p>
          {current.name === "Diff" && (
            <>
              <div className="file-change">
                <span>.node-version</span>
                <span>changed</span>
              </div>
              <p>1 change detected.</p>
            </>
          )}
          <p className="terminal-cursor" aria-hidden="true">
            $ <i />
          </p>
        </div>
        <div className="terminal-tabs" role="group" aria-label="Example steps">
          {steps.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={step === index}
              onClick={() => setStep(index)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
