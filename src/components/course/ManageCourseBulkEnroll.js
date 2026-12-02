"use client";
import React, { useState } from "react";
import { Input } from "../ui/input";
import {
  AllSelectIcon,
  DeleteIcon,
  EditIcon,
  // PlusIcon,
  SearchIcon,
} from "@/app/icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { CircleIcon } from "@radix-ui/react-icons";
function ManageCourseBulkEnroll() {
  const [students, setStudents] = useState([
    { id: 1, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 2, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 3, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 4, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 5, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 6, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 7, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 8, name: "Student Name", phoneNumber: "Student Phone Number" },
    { id: 9, name: "Student Name", phoneNumber: "Student Phone Number" },
  ]);
  return (
    <>
      <main className=" flex flex-col bg-[#f8fafc] w-full ">
        <div
          className=" w-[98%] bg-[#f8fafc] rounded-[8px] mt-5 pt-5 pb-5 pl-14 "
          style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
        >
          <h4 className="text-[24px] font-[400] text-[#363636]">
            {" "}
            Enroll Student
          </h4>

          <div className=" gap-3 flex items-center overflow-x-scroll  mt-5">
            <button
              className="bg-[#FF9432] w-[250px] h-[50px] rounded-[5px]"
              style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
            >
              <spna className="text-[16px] font-[400] text-center text-white">
                Add Student
              </spna>
            </button>
            <button
              className="bg-[#FF9432] w-[229px] h-[50px] rounded-[5px]"
              style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
            >
              <spna className="text-[16px] font-[400] text-center text-white">
                Upload CSV
              </spna>
            </button>

            <button
              className="w-[121px] h-[42px] rounded-[5px] border border-[#FF9432] ml-4"
              style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25);" }}
            >
              <span className="text-[16px] font-[400] text-[#F26728] text-center">
                Enroll
              </span>
            </button>

            <div className="w-[35%] ml-5 relative  h-[42px] bg-gray-200 rounded-[5px] pl-5 pr-5">
              <div
                class="bg-white border border-[#B7B7B7] relative top-4 rounded-full h-3 overflow-hidden "
                style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25);" }}
              >
                <div class="bg-[#FF9432] h-full w-1/4 "></div>
              </div>
            </div>
          </div>
        </div>
        <div className=" relative w-1/2 ">
          <SearchIcon className=" absolute size-5 right-16 top-7" />
          <Input
            className="bg-white w-[550px] mt-5 text-[16px] font-[300] text-[#5C5C5C] pl-5"
            placeholder="Search Student by name or phone number"
          />
        </div>

        <div className="grid grid-cols-3 gap-5 w-[97%] mt-3  rounded-[8px]">
          <div
            className="bg-white col-span-2 pl-7 pr-7 pb-3  rounded-[8px] mb-10"
            style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
          >
            <Table className="border-none">
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[16px] font-[400] text-[#7F7F7F]">
                    Name of Student
                  </TableHead>
                  <TableHead className="text-[16px] font-[400] text-[#7F7F7F]">
                    Phone Number
                  </TableHead>
                  <TableHead className="text-[16px] font-[400] text-[#7F7F7F]">
                    <div className="flex gap-4 justify-end">
                      <DeleteIcon />
                      <AllSelectIcon />
                      <EditIcon />
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="text-[20px] text-[#484848] font-[400]">
                      {student.name}
                    </TableCell>
                    <TableCell className="text-[20px] text-[#484848] font-[400]">
                      {student.phoneNumber}
                    </TableCell>
                    <TableCell className="text-[20px] text-[#484848] font-[400] justify-end flex">
                      <input
                        type="checkbox"
                        className="w-[34px] h-[34px] border border-[#808080]"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div
            className=" col-span-1 -mt-8 mb-5 bg-white rounded-[8px] pt-5 pb-5 gap-10 pl-8 pr-8 flex flex-col"
            style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
          >
            <div
              className=" h-[50%] bg-[#FF9432] p-4 flex flex-col rounded-[8px]"
              style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
            >
              <p className="text-[15px] font-[400] text-white">
                Course Category
              </p>
              <input
                type="number"
                className="h-[33px] rounded-[5px] mt-2 outline-none pl-5"
              />
              <div className="flex mt-3 items-center gap-2">
                {/* <PlusIcon /> */}
                <p className="text-[14.24px] font-[400] text-white">
                  Add New category
                </p>
              </div>
              <div className="flex justify-center itmes-center  mt-20">
                <button
                  className="w-[191px] h-[27px] bg-white rounded-[4.45px] flex justify-center items-center"
                  style={{
                    boxShadow: "0px 3.56px 3.56px 0px rgba(0, 0, 0, 0.25);",
                  }}
                >
                  <span className="text-[14.24px] font-[400] text-[#454545] text-center -mt-1">
                    Update
                  </span>
                </button>
              </div>
            </div>
            <div
              className=" h-[50%] bg-[#FF9432] p-4 flex flex-col rounded-[8px]"
              style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
            >
              <p className="text-[15px] font-[400] text-white">
                Assigned Teachers
              </p>
              <div className=" flex gap-3 mt-3">
                <CircleIcon />
                <div className="flex flex-col -mt-1">
                  <p className="text-[21.35px] font-[400] text-white">
                    Teacher Name
                  </p>
                  <span className="text-[11.57px] font-[400] text-white -mt-1">
                    Teachermail@gmail.com
                  </span>
                </div>
              </div>

              <div className=" flex gap-3 mt-3">
                <CircleIcon />
                <div className="flex flex-col -mt-1">
                  <p className="text-[21.35px] font-[400] text-white">
                    Teacher Name
                  </p>
                  <span className="text-[11.57px] font-[400] text-white -mt-1">
                    Teachermail@gmail.com
                  </span>
                </div>
              </div>

              <div className=" flex gap-3 mt-3">
                <CircleIcon />
                <div className="flex flex-col -mt-1">
                  <p className="text-[21.35px] font-[400] text-white">
                    Teacher Name
                  </p>
                  <span className="text-[11.57px] font-[400] text-white -mt-1">
                    Teachermail@gmail.com
                  </span>
                </div>
              </div>
              <div className="flex justify-center itmes-center  mt-5">
                <button
                  className="w-[191px] h-[27px] bg-white rounded-[4.45px] flex justify-center items-center"
                  style={{
                    boxShadow: "0px 3.56px 3.56px 0px rgba(0, 0, 0, 0.25);",
                  }}
                >
                  <span className="text-[14.24px] font-[400] text-[#454545] text-center -mt-1">
                    Add Teacher
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default ManageCourseBulkEnroll;
