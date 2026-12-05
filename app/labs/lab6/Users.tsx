"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

const FIELD = "rounded border border-neutral-300 px-2 py-1";

export default function Users() {
  const [users, setUsers] = useState<client.LabUser[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<client.LabUser | null>(null);
  const [editName, setEditName] = useState("");

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };

  useEffect(() => {
    const load = async () => {
      try {
        setUsers(await client.findAllUsers());
      } catch {
        setUsers([]);
      }
    };
    load();
  }, []);

  const filterByRole = async (next: string) => {
    setRole(next);
    if (next) setUsers(await client.findUsersByRole(next));
    else await fetchUsers();
  };

  const filterByName = async (next: string) => {
    setName(next);
    if (next) setUsers(await client.findUsersByPartialName(next));
    else await fetchUsers();
  };

  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      email: `email${users.length + 1}@neu.edu`,
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  const select = (user: client.LabUser) => {
    setSelected(user);
    setEditName(`${user.firstName} ${user.lastName}`);
  };

  const saveUser = async () => {
    if (!selected) return;
    const [firstName, ...rest] = editName.trim().split(" ");
    const updated = { ...selected, firstName, lastName: rest.join(" ") || selected.lastName };
    await client.updateUser(updated);
    setSelected(updated);
    await fetchUsers();
  };

  const deleteUser = async () => {
    if (!selected) return;
    await client.deleteUser(selected._id);
    setSelected(null);
    await fetchUsers();
  };

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-lab6-add-user"
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          onClick={createUser}
        >
          + Users
        </button>
        <input
          className={`wd-filter-by-name ${FIELD}`}
          placeholder="Search people"
          value={name}
          onChange={(e) => filterByName(e.target.value)}
        />
        <select
          className={`wd-select-role ${FIELD}`}
          value={role}
          onChange={(e) => filterByRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <table className="mb-2 w-full max-w-xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-1">Name</th>
            <th className="p-1">Role</th>
            <th className="p-1">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="cursor-pointer p-1 text-blue-700" onClick={() => select(user)}>
                {user.firstName} {user.lastName}
              </td>
              <td className="p-1">{user.role}</td>
              <td className="p-1">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected && (
        <div id="wd-lab6-user-details" className="mb-2 max-w-xl rounded border border-neutral-300 p-2">
          <input
            className={`wd-edit-name ${FIELD}`}
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
          />{" "}
          <button type="button" className="wd-save rounded bg-green-600 px-3 py-1 text-sm text-white" onClick={saveUser}>
            Save
          </button>{" "}
          <button type="button" className="wd-delete rounded bg-red-600 px-3 py-1 text-sm text-white" onClick={deleteUser}>
            Delete
          </button>{" "}
          <button type="button" className="wd-cancel rounded bg-neutral-200 px-3 py-1 text-sm" onClick={() => setSelected(null)}>
            Cancel
          </button>
        </div>
      )}
      <a id="wd-lab6-users-link" className="text-blue-700 underline" href={client.USERS_API}>
        Open /api/users
      </a>
      <hr />
    </div>
  );
}
