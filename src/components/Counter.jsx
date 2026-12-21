import { useState } from 'react'

function Counter({ step, onStepChange }) {
  const [count, setCount] = useState(0)

  return (
    <section className="card">
      <h2>Counter</h2>
      <p className="hint">useState with functional updates</p>
      <div className="counter-value">{count}</div>
      <div className="row">
        <button
          type="button"
          className="btn secondary"
          onClick={() => setCount((c) => c - step)}
        >
          -{step}
        </button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => setCount((c) => c + step)}
        >
          +{step}
        </button>
      </div>
      <label className="step-control">
        Step
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => onStepChange(Math.max(1, Number(e.target.value) || 1))}
        />
      </label>
    </section>
  )
}

export default Counter
