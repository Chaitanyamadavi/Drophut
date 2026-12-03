type FlowStepsProps = { steps: readonly [string, string, string]; current: number; complete?: boolean };

export default function FlowSteps({ steps, current, complete = false }: FlowStepsProps) {
  return <ol className="flow-steps" aria-label="Transfer progress">
    {steps.map((label, i) => {
      const state = i < current || (complete && i === current) ? "done" : i === current ? "active" : "todo";
      return <li key={label} data-state={state} aria-current={state === "active" ? "step" : undefined}>
        <i className="flow-step-bar" aria-hidden="true"><b /></i>
        <span><em aria-hidden="true">{state === "done" ? "✓" : i + 1}</em>{label}</span>
      </li>;
    })}
  </ol>;
}
