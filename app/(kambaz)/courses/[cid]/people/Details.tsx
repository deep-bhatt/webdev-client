"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/AccountContext";

const FIELD = "rounded border border-neutral-300 px-2 py-1";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!uid) return;
    const fetchUser = async () => {
      const next = await client.findUserById(uid);
      setUser(next ?? {});
      setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
    };
    fetchUser();
  }, [uid]);

  if (!uid) return null;

  const saveUser = async () => {
    const [firstName, ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ") || user.lastName;
    const updatedUser = { ...user, firstName, lastName, _id: uid } as User;
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async () => {
    await client.deleteUser(uid);
    onClose();
  };

  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow-lg">
      <button onClick={onClose} type="button" className="wd-close-details absolute end-2 top-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="inline text-8xl text-neutral-500" />
      </div>
      <hr className="my-2" />
      <div className="mb-2 text-lg text-red-700">
        {!editing && (
          <FaPencil
            onClick={() => setEditing(true)}
            className="wd-edit float-end mt-2 cursor-pointer text-base"
          />
        )}
        {editing && (
          <FaCheck
            onClick={saveUser}
            className="wd-save float-end mt-2 cursor-pointer text-base"
          />
        )}
        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name cursor-pointer">
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input
            className={`wd-edit-name w-3/4 ${FIELD}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
          />
        )}
      </div>
      <div className="mb-1">
        <b>Roles:</b>{" "}
        {!editing && <span className="wd-roles">{user.role}</span>}
        {editing && (
          <select
            className={`wd-edit-role ${FIELD}`}
            value={user.role ?? "STUDENT"}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
          >
            <option value="STUDENT">Student</option>
            <option value="TA">Assistant</option>
            <option value="FACULTY">Faculty</option>
            <option value="ADMIN">Administrator</option>
          </select>
        )}
      </div>
      <div className="mb-1">
        <b>Email:</b>{" "}
        {!editing && <span className="wd-email">{user.email}</span>}
        {editing && (
          <input
            type="email"
            className={`wd-edit-email ${FIELD}`}
            value={user.email ?? ""}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        )}
      </div>
      <div className="mb-1">
        <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      </div>
      <div className="mb-1">
        <b>Section:</b> <span className="wd-section">{user.section}</span>
      </div>
      <div className="mb-1">
        <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
      </div>
      <hr className="my-2" />
      <button
        onClick={deleteUser}
        type="button"
        className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white"
      >
        Delete
      </button>
      <button
        onClick={onClose}
        type="button"
        className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
