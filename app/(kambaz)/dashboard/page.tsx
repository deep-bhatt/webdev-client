"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import { useAccountContext } from "../account/AccountContext";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";

const FIELD =
  "block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const { currentUser } = useAccountContext();
  const showingAll = !!currentUser && showAllCourses;
  const visibleCourses = showingAll ? allCourses : courses;

  useEffect(() => {
    const load = async () => {
      setCourses(
        currentUser
          ? await client.findMyCourses()
          : await client.fetchAllCourses(),
      );
    };
    load();
  }, [currentUser, setCourses]);

  useEffect(() => {
    if (!showingAll) return;
    const loadAll = async () => {
      setAllCourses(await client.fetchAllCourses());
    };
    loadAll();
  }, [showingAll]);

  const refreshAll = async () => {
    if (showingAll) setAllCourses(await client.fetchAllCourses());
  };

  const onAddCourse = async () => {
    const newCourse = await client.createCourse(course);
    addCourse(newCourse);
    await refreshAll();
  };

  const onUpdateCourse = async () => {
    const saved = await client.updateCourse(course);
    updateCourse(saved);
    await refreshAll();
  };

  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    deleteCourse(courseId);
    await refreshAll();
  };

  const onEnroll = async (c: Course) => {
    if (!currentUser) return;
    await client.enrollIntoCourse(currentUser._id, c._id);
    addCourse(c);
  };

  const onUnenroll = async (c: Course) => {
    if (!currentUser) return;
    await client.unenrollFromCourse(currentUser._id, c._id);
    deleteCourse(c._id);
  };

  return (
    <div id="wd-dashboard">
      <h1
        id="wd-dashboard-title"
        className="flex flex-wrap items-center justify-between gap-2"
      >
        Dashboard
        {currentUser && (
          <button
            type="button"
            id="wd-enrollments-toggle"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={() => setShowAllCourses(!showAllCourses)}
          >
            Enrollments
          </button>
        )}
      </h1>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <div id="wd-course-form" className="mt-2 mb-3 flex flex-col gap-2">
        <input
          className={FIELD}
          value={course.name}
          onChange={(e) => setCourse({ ...course, name: e.target.value })}
          id="wd-course-name"
          placeholder="Course name"
        />
        <textarea
          className={FIELD}
          rows={3}
          value={course.description}
          onChange={(e) =>
            setCourse({ ...course, description: e.target.value })
          }
          id="wd-course-description"
          placeholder="Course description"
        />
        <input
          className={FIELD}
          value={course.number}
          onChange={(e) => setCourse({ ...course, number: e.target.value })}
          id="wd-course-number"
          placeholder="Course number"
        />
        <input
          type="date"
          className={FIELD}
          value={course.startDate?.slice(0, 10)}
          onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
          id="wd-course-start-date"
        />
      </div>
      <hr />
      <h2 id="wd-dashboard-published">
        {showingAll ? "All Courses" : "Published Courses"} (
        {visibleCourses.length})
      </h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            enrolled={courses.some((m) => m._id === c._id)}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
            onEnroll={() => onEnroll(c)}
            onUnenroll={() => onUnenroll(c)}
          />
        ))}
      </div>
    </div>
  );
}
