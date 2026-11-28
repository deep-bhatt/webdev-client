"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

type Assignment = {
  id?: number;
  title?: string;
  description?: string;
  due?: string;
  completed?: boolean;
  score?: number;
};

const INPUT = "mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<Assignment>({});

  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title ?? ""));
  };

  useEffect(() => {
    const fetchAssignment = async () => {
      setAssignment(await client.fetchAssignment());
    };
    fetchAssignment();
  }, []);

  return (
    <div id="wd-async-objects">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input
        id="wd-async-assignment-title"
        className={INPUT}
        value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <textarea
        id="wd-async-assignment-description"
        className={INPUT}
        rows={2}
        value={assignment.description ?? ""}
        onChange={(e) =>
          setAssignment({ ...assignment, description: e.target.value })
        }
      />
      <input
        id="wd-async-assignment-due"
        type="date"
        className={INPUT}
        value={assignment.due ?? ""}
        onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
      />
      <label className="mb-2 flex items-center gap-2">
        <input
          id="wd-async-assignment-completed"
          type="checkbox"
          checked={assignment.completed ?? false}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />
        Completed
      </label>
      <button
        type="button"
        id="wd-async-update-title"
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={updateTitle}
      >
        Update Title
      </button>
      <pre className="rounded bg-neutral-100 p-2 text-sm">
        {JSON.stringify(assignment, null, 2)}
      </pre>
      <hr />
    </div>
  );
}
