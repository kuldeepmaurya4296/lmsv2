"use client";

import { useEffect, useState } from "react";
import { getChaptersByCourseId } from "@/utils/Chapter";
import { getAllCourses } from "@/utils/Course";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectChapterCombobox({
  selectedChapter,
  setSelectedChapter,
  videoAlreadyUploaded,
  setdeleteuploadedvidio,
}) {
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [allCourses, setAllCourses] = useState([]);
  const [allChaptersByCourse, setAllChaptersByCourse] = useState([]);
  const [loadingChapters, setLoadingChapters] = useState(false);

  // Fetch all courses on component mount
  useEffect(() => {
    const fetchCourses = async () => {
      const courses = await getAllCourses();
      setAllCourses(courses);
    };
    fetchCourses();
  }, []);

  // Fetch chapters when a course ID is selected
  useEffect(() => {
    const fetchChapters = async () => {
      if (selectedCourseId) {
        setLoadingChapters(true);
        const chapters = await getChaptersByCourseId(selectedCourseId);
        setAllChaptersByCourse(chapters);
        setLoadingChapters(false);
      }
    };
    fetchChapters();
  }, [selectedCourseId]);

  return (
    <div className="flex">
      {/* Select Course */}
      <Select onValueChange={(value) => setSelectedCourseId(value)}>
        <SelectTrigger className="w-[180px] mr-5">
          <SelectValue placeholder="Select Course" />
        </SelectTrigger>
        <SelectContent>
          {allCourses?.map((course) => (
            <SelectItem key={course._id} value={course._id}>
              {course.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Select Chapter - only shown if a course is selected */}
      {selectedCourseId && !loadingChapters && (
        <Select
          onValueChange={(value) => {
            setSelectedChapter(value); // Set the selected chapter
            setdeleteuploadedvidio(true); // Send true when a chapter is selected
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Chapter" />
          </SelectTrigger>
          <SelectContent>
            {allChaptersByCourse?.map((chapter) => (
              <SelectItem key={chapter._id} value={chapter.videoUrl}>
                {chapter.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* Loading state for chapters */}
      {loadingChapters && <span>Loading chapters...</span>}
    </div>
  );
}
