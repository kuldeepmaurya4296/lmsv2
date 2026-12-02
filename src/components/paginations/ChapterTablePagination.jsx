"use client";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

export function ChapterTablePagination({
  courseId,
  handlePageNext,
  handlePagePrev,
  isEditing,
  totalPages,
  pageNo,
  setPageNo,
}) {
  const handlePageChange = (page) => {
    if (page > pageNo) {
      handlePageNext();
    } else {
      handlePagePrev();
    }
    setPageNo(page); // Update the current page
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 3;
    const startPage = Math.max(pageNo - 1, 1);
    const endPage = Math.min(pageNo + 1, totalPages);

    if (startPage > 1) {
      pages.push(
        <PaginationItem key={1}>
          <PaginationLink
            href="#"
            isActive={1 === pageNo}
            onClick={() => handlePageChange(1)}
          >
            1
          </PaginationLink>
        </PaginationItem>
      );
      if (startPage > 2) {
        pages.push(
          <PaginationItem key="ellipsis-start">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <PaginationItem key={i}>
          <PaginationLink
            href="#"
            isActive={i === pageNo}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <PaginationItem key="ellipsis-end">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }
      pages.push(
        <PaginationItem key={totalPages}>
          <PaginationLink
            href="#"
            isActive={totalPages === pageNo}
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return pages;
  };

  if (isEditing) {
    // If editing, show all rows (no pagination)
    return null;
  }

  return (
    <Pagination className={ 'w-full'}>
      <PaginationContent>
        <PaginationItem>
          <button
            onClick={() => handlePageChange(Math.max(pageNo - 1, 1))}
            disabled={pageNo === 1}
          >
            <PaginationPrevious />
          </button>
        </PaginationItem>
        {renderPageNumbers()}
        <PaginationItem>
          <button
            onClick={() => handlePageChange(Math.min(pageNo + 1, totalPages))}
            disabled={pageNo === totalPages}
          >
            <PaginationNext />
          </button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
