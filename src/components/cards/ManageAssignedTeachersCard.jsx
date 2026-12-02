"use client";
import { getCourseById } from "@/utils/Course";
import React, { useState, useEffect, Suspense } from "react";
import AddTeacherToCourseDialog from "../buttons/AddTeacherToCourseDialog";
import Image from 'next/image';

const ManageAssignedTeachersCard = ({ courseId, allTeacherData }) => {
  const [courseData, setCourseData] = useState(null);
  const [assignedTeachersData, setAssignedTeachersData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const courseData = await getCourseById(courseId);

      const assignedTeachersData = await Promise.all(
        allTeacherData.filter((teacher) => {
          const teacherIdString = teacher._id.toString();
          const courseTeacherIdsStrings = courseData.course.teacherId.map((id) =>
            id.toString()
          );
          // // console.log("Teacher ID:", teacherIdString);
          // // console.log("Course Teacher IDs:", courseTeacherIdsStrings);
          return courseTeacherIdsStrings.includes(teacherIdString);
        })
      );

      setCourseData(courseData);
      setAssignedTeachersData(assignedTeachersData);
    };

    fetchData();
  }, [courseId]);
  // // console.log(assignedTeachersData);
  return (
    <div
      className=" h-[50%] bg-[#FF9432] p-4 flex flex-col rounded-[8px]"
      style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
    >
      <p className="text-[15px] font-[400] text-white">Assigned Teachers</p>
      <Suspense fallback={<div>Loading..........</div>}>
      {assignedTeachersData.map((teacherData, index) => (
        <div key={index} className=" flex gap-3 mt-3">
          <Image
            alt={teacherData.name}
            className="rounded-full"
            height={40}
            src={teacherData.profilePicture}
            width={40}
            style={{
              aspectRatio: "40/40",
              objectFit: "cover",
            }}
          />{" "}
          <div className="flex flex-col -mt-1">
            <p className="text-[21.35px] font-[400] text-white">
              {teacherData.name}
            </p>
            <span className="text-[11.57px] font-[400] text-white -mt-1">
              {teacherData.email}{" "}
            </span>
          </div>
        </div>
      ))}
      </Suspense>
      <div className="flex justify-center itmes-center  mt-5">
        <AddTeacherToCourseDialog
          courseId={courseId}
          teachersData={allTeacherData}
        />
      </div>
    </div>
  );
};

export default ManageAssignedTeachersCard;
