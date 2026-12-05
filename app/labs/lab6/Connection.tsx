"use client";

import { useState } from "react";
import { fetchStatus, STATUS_API } from "./client";

export default function Connection() {
  const [output, setOutput] = useState("Click to read the connection status.");
  const readStatus = async () => {
    try {
      setOutput(JSON.stringify(await fetchStatus(), null, 2));
    } catch (e) {
      setOutput(e instanceof Error ? e.message : "Request failed");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>Is Mongo Up?</h3>
      <p>
        The server reads <code>DATABASE_CONNECTION_STRING</code> and connects with Mongoose.
      </p>
      <button
        type="button"
        id="wd-lab6-status"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>{" "}
      <a id="wd-lab6-status-link" className="text-blue-700 underline" href={STATUS_API}>
        Open /lab6/status
      </a>
      <pre id="wd-lab6-status-output" className="mt-2 overflow-x-auto text-sm">
        {output}
      </pre>
      <hr />
    </div>
  );
}
