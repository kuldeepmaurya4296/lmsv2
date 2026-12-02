"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FilterIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllCourses } from "@/utils/Course";

export function CourseFilter({ reset }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    async function fetchCourses() {
      const fetchedCourses = await getAllCourses();
      setCourses(fetchedCourses);

      if (!reset) {
        const courseParam = searchParams.get("course");
        if (courseParam) {
          const course = fetchedCourses.find((c) => c._id === courseParam);
          if (course) {
            setSelectedCourse(course._id);
          }
        }
      } else {
        setSelectedCourse("");
      }
    }

    fetchCourses();
  }, [searchParams, reset]);

  const handleCourseChange = (value) => {
    setSelectedCourse(value);
    const course = courses.find((c) => c._id === value);
    if (course) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("course", course._id);
      router.push(`?${params.toString()}`);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <FilterIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" aria-hidden="true" />
      <span className="text-sm text-gray-500 dark:text-gray-400">Filter</span>
      <Select value={selectedCourse} onValueChange={handleCourseChange}>
        <SelectTrigger className="w-[180px]" aria-label="Select a course">
          <SelectValue placeholder="Select a course">
            {selectedCourse ? courses.find((c) => c._id === selectedCourse)?.title : "Select a course"}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {courses.map((course) => (
            <SelectItem key={course._id} value={course._id}>
              {course.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
