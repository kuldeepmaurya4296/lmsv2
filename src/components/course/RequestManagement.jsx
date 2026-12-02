"use client";
import React, { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ManageCourseAccepctedRequest from "./ManageCourseAccepctedRequest";
import ManageCourseNewRequested from "./ManageCourseNewRequested";
import { approveBulkRequest, getRequestsByCourseId } from "@/utils/Requests";
import { approveChapter, rejectChapter } from "@/utils/Chapter";
import { approveAssignment, rejectAssignment } from "@/utils/Assignment";
import { approveRequest,rejectRequest } from "@/utils/Course";
import { useToast } from "../ui/use-toast";
import  ManageCourseRejectRequested  from "./ManageCourseRejectedRequests";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import Loader from "../Loader/Loader";

function RequestManagement({ courseId, role }) {
  const [selectedState, setSelectedState] = useState("new");
  const [requests, setRequests] = useState([]);
  const [currentRequest, setCurrentRequest] = useState(null);
  const [dialogType, setDialogType] = useState("");
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    async function fetchRequests() {
      const result = await getRequestsByCourseId(courseId);
      // // console.log(result);
      if (result.success) {
        setRequests(result.data);
      } else {
        console.error("Failed to fetch requests:", result.message);
      }
    }
    fetchRequests();
  }, [courseId]);

  const handleApprove = async (requestId, type, entityId, review) => {
    let result;
    if (type === "Chapter") {
      result = await approveChapter(requestId, review);
    } else if (type === "Assignment") {
      result = await approveAssignment(requestId, review);
    } else if (type === "Course") {
      result = await approveRequest(requestId, review);
    }else if (type === "BulkUpdate") {
      result = await approveBulkRequest(requestId, review);
    }

    if (result.success) {
      setRequests(
        requests.map((req) =>
          req._id === requestId ? { ...req, status: "Approved", review } : req
        )
      );
      toast({
        title: "Request Approved",
        description: "The request has been successfully approved.",
        status: "success",
      });
    } else {
      console.error("Failed to approve request:", result.message);
      toast({
        title: "Approval Failed",
        description: result.message,
        status: "error",
      });
    }
    setCurrentRequest(null);
  };

  const handleReject = async (requestId, type, entityId, review) => {
    let result;
    if (type === "Chapter") {
      result = await rejectChapter(requestId, review);
    } else if (type === "Assignment") {
      result = await rejectAssignment(requestId, review);
    } else if (type === "Course") {
      result = await rejectRequest(requestId, review);
    }

    if (result.success) {
      setRequests(
        requests.map((req) =>
          req._id === requestId ? { ...req, status: "Rejected", review } : req
        )
      );
      toast({
        title: "Request Rejected",
        description: "The request has been successfully rejected.",
        status: "success",
      });
    } else {
      console.error("Failed to reject request:", result.message);
      toast({
        title: "Rejection Failed",
        description: result.message,
        status: "error",
      });
    }
    setCurrentRequest(null);
  };

  const closeDialog = () => {
    setDialogType("");
    setCurrentRequest(null);
    setReview("");
  };

  const filteredRequests = requests.filter((req) => {
    if (selectedState === "new") return req.status === "Pending";
    if (selectedState === "rejected") return req.status === "Rejected";
    if (selectedState === "accepted") return req.status === "Approved";
    return false;
  });

  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRequests = filteredRequests.slice(startIndex, endIndex);

  return (
      <div className="pb-20 bg-[#f8fafc] px-2">
      <div className="grid grid-cols-3 bg-[#f8fafc] rounded-[8px] w-full md:w-[97%] h-[50px]">
        <div
          className={`text-[16px] font-[600] flex justify-center items-center cursor-pointer ${
            selectedState === "new" ? "text-[#F26728]" : "text-[#535353]"
          }`}
          onClick={() => setSelectedState("new")}
        >
          New / Pending
        </div>
        <div
          className={`text-[16px] font-[400] flex justify-center items-center cursor-pointer ${
            selectedState === "rejected" ? "text-[#F26728]" : "text-[#535353]"
          }`}
          onClick={() => setSelectedState("rejected")}
        >
          Rejected
        </div>
        <div
          className={`text-[16px] font-[400] flex justify-center items-center cursor-pointer ${
            selectedState === "accepted" ? "text-[#F26728]" : "text-[#535353]"
          }`}
          onClick={() => setSelectedState("accepted")}
        >
          Accepted
        </div>
      </div>

      <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
      <div className="">
        <AnimatePresence mode="wait">
          {selectedState === "new" && (
            <motion.div
              key="new"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ManageCourseNewRequested
                role={role}
                requests={currentRequests}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            </motion.div>
          )}

          {selectedState === "rejected" && (
            <motion.div
              key="rejected"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ManageCourseRejectRequested requests={currentRequests} />
            </motion.div>
          )}
          {selectedState === "accepted" && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ManageCourseAccepctedRequest requests={currentRequests} />
            </motion.div>
          )}
        </AnimatePresence>
        {/* 
      <Dialog open={!!currentRequest} onOpenChange={closeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{dialogType === "approve" ? "Approve this request?" : "Reject this request?"}</DialogTitle>
            <DialogDescription>
              {dialogType === "approve"
                ? "This action cannot be undone. This will permanently change the content."
                : "This action cannot be undone. This will permanently deny the changes requested."}
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Enter Your Review."
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            <Button
              onClick={() => {
                if (dialogType === "approve") {
                  handleApprove(currentRequest.requestId, currentRequest.type, currentRequest.entityId);
                } else {
                  handleReject(currentRequest.requestId, currentRequest.type, currentRequest.entityId);
                }
                closeDialog();
              }}
            >
              Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              />
            </PaginationItem>
            {[...Array(totalPages)].map((_, index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  onClick={() => setCurrentPage(index + 1)}
                  isActive={currentPage === index + 1}
                >
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
      </Suspense>
    </div>
   
  );
}

export default RequestManagement;
