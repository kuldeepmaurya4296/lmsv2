"use client";
import React, { Suspense, useState, useEffect, useRef, useCallback } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
  Table,
} from "@/components/ui/table";
import StatusSwitch from "@/components/switch/StatusSwitch";
import Link from "next/link";
import { ChapterIcon, EditIcon, PlayerIcon } from "@/app/icons";
import { MdOutlineDragIndicator } from "react-icons/md";
import { useDrag, useDrop, DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { getMergedCourseData, updateMultipleSNo } from "@/utils/Course";
import { getVideoDurationsByChapterIds } from "@/utils/Chapter";
import { ChapterTablePagination } from "../paginations";
import clsx from "clsx";
import Loader from "../Loader/Loader";



const ChaptersTable = ({ courseId, role, isEditing }) => {
  const [mergedData, setMergedData] = useState([]);
  const [durations, setDurations] = useState({});
  const [pageNo, setPageNo] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  console.log(mergedData,"mergedData")
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const result = await getMergedCourseData(courseId, pageNo, isEditing);
        
        // Ensure data is an array and not undefined
        const data = result?.data || result || [];
        const totalPagesCount = result?.totalPages || 1;
        
        setMergedData(data);
        setTotalPages(totalPagesCount);
        
        // Safely filter chapter IDs after setting mergedData
        const chapterIds = data
          .filter(chapter => chapter.type === "chapter")
          .map(chapter => chapter._id);
        
        if (chapterIds.length > 0) {
          const fetchedDurations = await getVideoDurationsByChapterIds(chapterIds);
          setDurations(fetchedDurations || 0);
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching chapter data:", error);
        setMergedData([]); // Ensure mergedData is an empty array on error
        setTotalPages(1);
        setDurations({});
        
        // Optionally show a toast or error message
        toast({
          title: "Error",
          description: "Failed to load chapters. Please try again.",
          variant: "destructive"
        });
        setIsLoading(false);
      }
    };

    fetchData();
  }, [courseId, pageNo, isEditing, toast]);

  const moveRow = useCallback((dragIndex, hoverIndex) => {
    setMergedData(prevData => {
      const updatedData = [...prevData];
      const [removed] = updatedData.splice(dragIndex, 1);
      updatedData.splice(hoverIndex, 0, removed);
      return updatedData.map((item, index) => ({ ...item, sNo: index + 1 }));
    });
  }, []);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleDragEnd = useCallback(async () => {
    setIsDragging(false);
    try {
      const updates = mergedData.map(item => ({
        type: item.type,
        id: item._id,
        newSNo: item.sNo
      }));
      await updateMultipleSNo(updates, courseId);
      console.log("sNo updated successfully!");
    } catch (error) {
      console.error("Error updating sNo:", error);
    }
  }, [mergedData, courseId]);

  const handleNextPage = () => {
    if (pageNo < totalPages) setPageNo((prevPage) => prevPage + 1);
  };

  const handlePrevPage = () => {
    if (pageNo > 1) setPageNo((prevPage) => Math.max(prevPage - 1, 1));
  };

  return (
    <Suspense fallback={<Loader />}>
      <DndProvider backend={HTML5Backend}>
        <div className="">
          <Table className="mt-4 min-w-screen overflow-x-scroll">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">S.No.</TableHead>
                <TableHead className=''>Chapters</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead>
                  <div className="flex gap-2">
                   Action
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
  {isLoading ? (
    <TableRow>
      <TableCell colSpan={6} className="text-center">
        <Loader/>
      </TableCell>
    </TableRow>
  ) : Array.isArray(mergedData) && mergedData.length > 0 ? (
    mergedData.map((chapter, index) => (
      <Suspense key={chapter._id} fallback={<Loader />}>
        <DraggableRow
          index={index}
          chapter={chapter}
          isEditing={isEditing}
          moveRow={moveRow}
          courseId={courseId}
          duration={durations[chapter._id] || 0}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        />
      </Suspense>
    ))
  ) : (
    <TableRow>
      <TableCell colSpan={6} className="text-center">
        No chapters found
      </TableCell>
    </TableRow>
  )}
</TableBody>

          </Table>

          {totalPages > 1 && (
            <ChapterTablePagination 
              courseId={courseId} 
              handlePageNext={handleNextPage} 
              handlePagePrev={handlePrevPage} 
              isEditing={isEditing}
              totalPages={totalPages}
              pageNo={pageNo}
              setPageNo={setPageNo}
            />
          )}
        </div>
      </DndProvider>
    </Suspense>
  );
};

const DraggableRow = ({ chapter, index, isEditing, moveRow, courseId, duration, onDragStart, onDragEnd }) => {
  const ref = useRef(null);
  const { toast } = useToast();
  const [, drop] = useDrop({
    accept: "row",
    hover(item, monitor) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      moveRow(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag, preview] = useDrag({
    type: "row",
    item: () => ({ type: "row", index }),
    canDrag: isEditing,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    end: onDragEnd,
  });

  drag(drop(ref));

  return (
    <TableRow
      ref={ref}
      className="hover:bg-gradient-to-r from-[#FFB36D] to-[#FFC691] transition-all ease-in-out duration-500"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <TableCell>
        {isEditing ? <button><MdOutlineDragIndicator /></button> : chapter.sNo}
      </TableCell>
      <TableCell className="">
        <div className="flex items-center gap-2">
          {chapter.type == "chapter" ? (
            <PlayerIcon className="text-xl" />
          ) : (
            <ChapterIcon className="text-xl" />
          )}
          <Link
            className="text-[1.089375rem]"
            href={`/courses/${courseId}/${chapter._id}?type=${chapter?.type}`}
          >
            <span>{chapter.title}</span>
          </Link>
        </div>
      </TableCell>
      <TableCell>{duration ? `${duration} min` : '-'}</TableCell>
      <TableCell>
        <StatusSwitch
          initialSwitchValue={chapter.isPublished}
          type={chapter.type}
          chapterId={chapter._id}
          assignmentId={chapter._id}
        />
      </TableCell>
      <TableCell>
        <ChapterBadge tierType={chapter?.tierType} />
      </TableCell>
      <TableCell>
        <Link href={`/courses/${courseId}/${chapter._id}?type=${chapter?.type}`}>
          <div>Edit Chapter</div>
        </Link>
      </TableCell>
    </TableRow>
  );
};


function ChapterBadge({ tierType }) {
  let bgColor, textColor;

  if (tierType === "Beginner") {
    bgColor = "bg-[#D2EAC3]";
    textColor = "text-[#5B9117]";
  } else if (tierType === "Intermediate") {
    bgColor = "bg-[#BBE3F0]";
    textColor = "text-[#3174A4]";
  } else {
    bgColor = "bg-[#EFC0C0]";
    textColor = "text-[#BD2020]";
  }

  return (
    <div
      className={`text-center rounded-full text-sm font-medium ${bgColor} ${textColor} w-[117.64px] h-[21.79px] `}
    >
      {tierType}
    </div>
  );
}

export default ChaptersTable;
