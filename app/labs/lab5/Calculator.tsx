"use client";

import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};
const FIELD = "rounded border border-neutral-300 px-3 py-1.5";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op: string) => {
    const params = new URLSearchParams({ a, b, operation: op });
    const response = await fetch(`/api/lab5/calculator?${params.toString()}`);
    const data = await response.json();
    if (!response.ok) {
      setError(data.error);
      setResult("");
      return;
    }
    setError("");
    setResult(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
  };

  return (
    <div id="wd-calculator-next-api">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <label htmlFor="wd-calc-a">A:</label>
        <input
          id="wd-calc-a"
          type="number"
          className={FIELD}
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <label htmlFor="wd-calc-b">B:</label>
        <input
          id="wd-calc-b"
          type="number"
          className={FIELD}
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
        <label htmlFor="wd-calc-operation">Operation:</label>
        <select
          id="wd-calc-operation"
          className={FIELD}
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}
        >
          {Object.entries(SYMBOLS).map(([op, symbol]) => (
            <option key={op} value={op}>
              {symbol}
            </option>
          ))}
        </select>
        <button
          type="button"
          id="wd-calc-button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={() => calculate(operation)}
        >
          Calculate
        </button>
      </div>
      <input
        id="wd-calc-result"
        readOnly
        className={`${FIELD} mb-2 block w-full max-w-sm`}
        value={result}
      />
      {error && (
        <p id="wd-calc-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
      <hr />
    </div>
  );
}
