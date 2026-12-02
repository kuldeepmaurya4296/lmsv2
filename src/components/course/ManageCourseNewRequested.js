"use client";
import { useState } from "react";
import { Table, TableBody, TableCell, TableRow } from "../ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import PreviewChanges from "../dialogs/PreviewChanges";

// function ManageCourseNewRequested({ requests, onApprove, onReject, role }) {
//   const [review, setReview] = useState("");
//   const [currentRequest, setCurrentRequest] = useState(null);
//   const [dialogType, setDialogType] = useState("");

//   const openDialog = (type, request) => {
//     setDialogType(type);
//     setCurrentRequest(request);
//   };

//   const closeDialog = () => {
//     setDialogType("");
//     setCurrentRequest(null);
//     setReview("");
//   };

//   const handleApprove = async () => {
//     if (currentRequest && review.trim()) {
//       try {
//         await onApprove(currentRequest._id, currentRequest.type, currentRequest.chapterId || currentRequest.assignmentId || currentRequest.courseId, review);
//         closeDialog();
//       } catch (error) {
//         console.error("Error approving request:", error);
//         alert("Failed to approve the request. Please try again.");
//       }
//     } else {
//       alert("Invalid Chapter ID or review.");
//     }
//   };

//   const handleReject = async () => {
//     if (currentRequest && review.trim()) {
//       try {
//         // console.log(review)
//         await onReject(currentRequest._id, currentRequest.type, currentRequest.chapterId || currentRequest.assignmentId || currentRequest.courseId, review.trim());
//         closeDialog();
//       } catch (error) {
//         console.error("Error rejecting request:", error);
//         alert("Failed to reject the request. Please try again.");
//       }
//     } else {
//       alert("Invalid Chapter ID or review.");
//     }
//   };

//   return (
//     <main className='bg-[#f8fafc] flex flex-col'>
//       <div className='text-[16px] font-[400] text-[#4B4B4B] mt-6'> New / Pending Requests</div>
//       <div className='bg-white w-[97%] mt-2 col-span-2 pl-7 pr-7 pb-3 pt-3  rounded-[8px] mb-10' style={{ boxShadow: '0px 2px 2px 0px rgba(0, 0, 0, 0.25);' }}>
//         {requests.length > 0 ? (
//           <Table className='border-none overflow-x-auto overflow-y-auto'>
//             <TableBody>
//               {requests.map((request) => (
//                 <TableRow key={request._id}>
//                   <TableCell className='text-[20px] text-[#484848] font-[400]'>
//                     {request.type} Request
//                   </TableCell>
//                   <TableCell className='text-[20px] text-[#484848] font-[400] text-center'>
//                     <PreviewChanges changes={request.changes} type={request.type} />
//                   </TableCell>
//                   <TableCell className='text-[20px] text-[#484848] font-[400] gap-5 justify-end flex items-center'>
//                     {role && role === "admin" ?
//                       <>
//                         <Button variant="ghost" onClick={() => openDialog("approve", request)}>
//                           <CheckIcon />
//                         </Button>
//                         <Button variant="ghost" onClick={() => openDialog("reject", request)}>
//                           <CrossIcon />
//                         </Button>
//                       </> : <div>Approval Pending.</div>
//                     }
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         ) : (
//           <div className='text-[20px] text-[#484848] font-[400] text-center'>
//             No new requests.
//           </div>
//         )}
//       </div>

//       <Dialog open={!!currentRequest} onOpenChange={closeDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>{dialogType === "approve" ? "Approve this request?" : "Reject this request?"}</DialogTitle>
//             <DialogDescription>
//               {dialogType === "approve"
//                 ? "This action cannot be undone. This will permanently change the content."
//                 : "This action cannot be undone. This will permanently deny the changes requested."}
//             </DialogDescription>
//           </DialogHeader>
//           <Textarea
//             placeholder="Enter Your Review."
//             value={review}
//             onChange={(e) => setReview(e.target.value)}
//           />
//           <DialogFooter>
//             <Button variant="outline" onClick={closeDialog}>Cancel</Button>
//             <Button
//               onClick={dialogType === "approve" ? handleApprove : handleReject}
//             >
//               Continue
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </main>
//   );
// }

// export default ManageCourseNewRequested;
import React from "react";
import { CheckIcon, Cross1Icon } from "@radix-ui/react-icons";

function ManageCourseNewRequested({ requests, onApprove, onReject, role }) {
  const [review, setReview] = useState("");
  const [currentRequest, setCurrentRequest] = useState(null);
  const [dialogType, setDialogType] = useState("");

  const openDialog = (type, request) => {
    setDialogType(type);
    setCurrentRequest(request);
  };

  const closeDialog = () => {
    setDialogType("");
    setCurrentRequest(null);
    setReview("");
  };

  const handleApprove = async () => {
    if (currentRequest && review.trim()) {
      try {
        await onApprove(
          currentRequest._id,
          currentRequest.type,
          currentRequest.chapterId ||
            currentRequest.assignmentId ||
            currentRequest.courseId,
          review
        );
        closeDialog();
      } catch (error) {
        console.error("Error approving request:", error);
        alert("Failed to approve the request. Please try again.");
      }
    } else {
      alert("Invalid Chapter ID or review.");
    }
  };

  const handleReject = async () => {
    if (currentRequest && review.trim()) {
      try {
        // // console.log(review);
        await onReject(
          currentRequest._id,
          currentRequest.type,
          currentRequest.chapterId ||
            currentRequest.assignmentId ||
            currentRequest.courseId,
          review.trim()
        );
        closeDialog();
      } catch (error) {
        console.error("Error rejecting request:", error);
        alert("Failed to reject the request. Please try again.");
      }
    } else {
      alert("Invalid Chapter ID or review.");
    }
  };

  return (
    <main className="bg-[#f8fafc] flex flex-col">
      <div className="text-[16px] font-[400] text-[#4B4B4B] mt-6">
        {" "}
        New / Pending Requests
      </div>
      <div
        className="bg-white w-[97%] mt-2 col-span-2 pl-7 pr-7 pb-3 pt-3  rounded-[8px] mb-10"
        style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
      >
        {requests.length > 0 ? (
          <Table className="border-none overflow-x-auto overflow-y-auto">
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request._id}>
                  <TableCell className="text-[20px] text-[#484848] font-[400]">
                    {request.type} Request
                  </TableCell>
                  <TableCell className="text-[20px] text-[#484848] font-[400] text-center">
                    <PreviewChanges
                      changes={request.changes}
                      type={request.type}
                    />
                  </TableCell>
                  <TableCell className="text-[20px] text-[#484848] font-[400] gap-5 justify-end flex items-center">
                    {role && role === "admin" ? (
                      <>
                        <Button
                          variant="secondary"
                          onClick={() => openDialog("approve", request)}
                        >
                          <CheckIcon />
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => openDialog("reject", request)}
                        >
                          <Cross1Icon />
                        </Button>
                      </>
                    ) : (
                      <div>Approval Pending.</div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-[20px] text-[#484848] font-[400] text-center">
            No new requests.
          </div>
        )}
      </div>

      <Dialog open={!!currentRequest} onOpenChange={closeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogType === "approve"
                ? "Approve this request?"
                : "Reject this request?"}
            </DialogTitle>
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
            <Button variant="outline" onClick={closeDialog}>
              Cancel
            </Button>
            <Button
              onClick={dialogType === "approve" ? handleApprove : handleReject}
            >
              Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}

export default ManageCourseNewRequested;
