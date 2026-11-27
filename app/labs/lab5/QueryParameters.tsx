"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const INPUT = "mb-2 block w-full max-w-xs rounded border border-neutral-300 px-3 py-1.5";
const LINK =
  "me-2 mb-2 inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white no-underline";

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const CALCULATOR = `${HTTP_SERVER}/lab5/calculator`;
  return (
    <div id="wd-query-parameters">
      <h3>Query Parameters</h3>
      <input
        type="number"
        id="wd-query-parameter-a"
        className={INPUT}
        value={a}
        onChange={(e) => setA(e.target.value)}
      />
      <input
        type="number"
        id="wd-query-parameter-b"
        className={INPUT}
        value={b}
        onChange={(e) => setB(e.target.value)}
      />
      <a
        id="wd-query-parameter-add"
        className={LINK}
        href={`${CALCULATOR}?operation=add&a=${a}&b=${b}`}
      >
        Add {a} + {b}
      </a>
      <a
        id="wd-query-parameter-subtract"
        className={LINK}
        href={`${CALCULATOR}?operation=subtract&a=${a}&b=${b}`}
      >
        Subtract {a} - {b}
      </a>
      <a
        id="wd-query-parameter-multiply"
        className={LINK}
        href={`${CALCULATOR}?operation=multiply&a=${a}&b=${b}`}
      >
        Multiply {a} × {b}
      </a>
      <a
        id="wd-query-parameter-divide"
        className={LINK}
        href={`${CALCULATOR}?operation=divide&a=${a}&b=${b}`}
      >
        Divide {a} ÷ {b}
      </a>
      <hr />
    </div>
  );
}
