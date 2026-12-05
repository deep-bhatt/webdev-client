"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { emptyUser, type User } from "../../../../account/AccountContext";
import { useUsersStore } from "../../../../store/usersStore";
import * as accountClient from "../../../../account/client";
import * as coursesClient from "../../../client";
import PeopleTable from "../Table";

const FIELD = "rounded border border-neutral-300 px-2 py-1 text-sm";

export default function PeopleTablePage() {
  const { cid } = useParams();
  const courseId = String(cid);
  const users = useUsersStore((state) => state.users);
  const setUsers = useUsersStore((state) => state.setUsers);
  const addUser = useUsersStore((state) => state.addUser);
  const removeUser = useUsersStore((state) => state.removeUser);
  const [person, setPerson] = useState<User>(emptyUser);

  const fetchUsers = async () => {
    setUsers(await coursesClient.findUsersForCourse(courseId));
  };

  useEffect(() => {
    const load = async () => {
      setUsers(await coursesClient.findUsersForCourse(courseId));
    };
    load();
  }, [courseId, setUsers]);

  const addPerson = async () => {
    if (!person.firstName.trim() || !person.lastName.trim()) return;
    const newUser = await accountClient.createUser({
      ...person,
      username: `${person.firstName}.${person.lastName}`.toLowerCase(),
      password: "password123",
    });
    await coursesClient.enrollIntoCourse(newUser._id, courseId);
    addUser(newUser);
    setPerson(emptyUser);
  };

  const removePerson = async (userId: string) => {
    await coursesClient.unenrollFromCourse(userId, courseId);
    removeUser(userId);
  };

  return (
    <div id="wd-people">
      <div id="wd-people-form" className="mb-3 flex flex-wrap items-center gap-2">
        <input
          id="wd-people-first-name"
          placeholder="First name"
          className={FIELD}
          value={person.firstName}
          onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
        />
        <input
          id="wd-people-last-name"
          placeholder="Last name"
          className={FIELD}
          value={person.lastName}
          onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
        />
        <input
          id="wd-people-section"
          placeholder="Section"
          className={FIELD}
          value={person.section}
          onChange={(e) => setPerson({ ...person, section: e.target.value })}
        />
        <select
          id="wd-people-role"
          className={FIELD}
          value={person.role}
          onChange={(e) => setPerson({ ...person, role: e.target.value })}
        >
          <option value="STUDENT">Student</option>
          <option value="TA">TA</option>
          <option value="FACULTY">Faculty</option>
        </select>
        <button
          type="button"
          id="wd-add-people-click"
          onClick={addPerson}
          className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
        >
          + People
        </button>
      </div>
      <PeopleTable users={users} fetchUsers={fetchUsers} onRemove={removePerson} />
    </div>
  );
}
