"use client"
import React from 'react'
import { Table, TableBody, TableCell, TableRow } from '../ui/table'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import PreviewChanges from '@/components/dialogs/PreviewChanges'

function ManageCourseAccepctedRequest({ requests }) {
  return (
    <main className='bg-[#f8fafc] flex flex-col'>
      <div className='text-[16px] flex font-[400] text-[#4B4B4B] mt-6'> Accepted Requests</div>
      <div className='bg-white w-full md:w-[97%] mt-2 col-span-2 pl-7 pr-7 pb-3 pt-3 rounded-[8px] mb-10' style={{ boxShadow: '0px 2px 2px 0px rgba(0, 0, 0, 0.25);' }}>
        {requests.length > 0 ? (
          <Table className='border-none overflow-x-auto overflow-y-auto'>
            <TableBody>
              {requests.map((request) => (
                <TooltipProvider key={request._id}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <TableRow>
                        <TableCell className='text-[20px] text-[#484848] font-[400]'>
                          {request.type} Request
                        </TableCell>
                        <TableCell className='text-[20px] text-[#484848] font-[400] text-center'>
                          <PreviewChanges changes={request.changes} type={request.type} />
                        </TableCell>
                      </TableRow>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Details about the accepted request:  {request?.review}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className='text-[20px] text-[#484848] font-[400] text-center'>
            No accepted requests.
          </div>
        )}
      </div>
    </main>
  )
}

export default ManageCourseAccepctedRequest
