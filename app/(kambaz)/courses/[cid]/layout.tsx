"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const course = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const blocked = !!currentUser && loaded && !course;

  useEffect(() => {
    const load = async () => {
      setCourses(
        currentUser
          ? await client.findMyCourses()
          : await client.fetchAllCourses(),
      );
      setLoaded(true);
    };
    load();
  }, [currentUser, setCourses]);

  useEffect(() => {
    if (blocked) router.push("/dashboard");
  }, [blocked, router]);

  if (blocked) return null;

  return (
    <div id="wd-courses">
      <h2 className="flex items-center gap-4 text-red-600">
        <FaAlignJustify
          className="cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
          id="wd-toggle-course-nav"
        />
        <Breadcrumb course={course} />
      </h2>
      <hr />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
