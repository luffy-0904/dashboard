"use client";

import { useMemo, useState } from 'react';
import { useStore, Review } from '@/context/store';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const ROWS_PER_PAGE = 10;

export function ReviewTable() {
  const { filteredData } = useStore();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(filteredData.length / ROWS_PER_PAGE);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * ROWS_PER_PAGE;
    const lastPageIndex = firstPageIndex + ROWS_PER_PAGE;
    return filteredData.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, filteredData]);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePrevPage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    handlePageChange(currentPage - 1);
  };

  const handleNextPage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    handlePageChange(currentPage + 1);
  };

  const handlePageLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: number) => {
    e.preventDefault();
    handlePageChange(page);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reviews</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Product Name</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Review</TableHead>
                <TableHead className="text-right">Rating</TableHead>
                <TableHead>Website</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentTableData.length > 0 ? (
                currentTableData.map((review: Review, index: number) => (
                  <TableRow key={index}>
                    <TableCell className="w-[100px]">{new Date(review.Date).toLocaleDateString()}</TableCell>
                    <TableCell className="max-w-[200px] truncate font-medium">{review['Product Name']}</TableCell>
                    <TableCell className="max-w-[250px] truncate">{review.Title}</TableCell>
                    <TableCell className="max-w-[300px] truncate">{review.Text}</TableCell>
                    <TableCell className="text-right">{review['Star Rating']}</TableCell>
                    <TableCell className="w-[120px] truncate">{review.Website}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" onClick={handlePrevPage} />
              </PaginationItem>
              {[...Array(totalPages)].map((_, i) => (
                 <PaginationItem key={i}>
                   <PaginationLink href="#" isActive={currentPage === i + 1} onClick={(e) => handlePageLinkClick(e, i + 1)}>
                     {i + 1}
                   </PaginationLink>
                 </PaginationItem>
              )).slice(0, 5)}
              {totalPages > 5 && <PaginationEllipsis />}
              <PaginationItem>
                <PaginationNext href="#" onClick={handleNextPage} />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </CardContent>
    </Card>
  );
}
