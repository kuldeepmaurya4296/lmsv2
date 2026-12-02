import Image from "next/image";
import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import PDFViewer from "../PDFViewer";
import { Button } from "../ui/button";

function PdfViewerDrawer({ attachment }) {
  return (
    <Drawer className=''>
      <DrawerTrigger>
        <div className="rounded-[8px] h-[180px] w-[135px] gap-1 flex flex-col justify-center items-center ">
          <Image
            src={attachment?.assignmentThumbnail}
            width={300}
            height={320}
            alt={attachment?.title}
            className="w-full h-full max-w-full max-h-full rounded-[8px]"
          />
          <div className=" w-full justify-end items-end flex">
            <Badge className="bg-orange-500 hover:bg-orange-600">
              {attachment?.title}
            </Badge>
          </div>
        </div>
      </DrawerTrigger>
      <DrawerContent>
        {/* <DrawerHeader>
          <DrawerTitle>Are you absolutely sure?</DrawerTitle>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader> */}
        <PDFViewer pdfUrl={attachment.url}  className='md:m-auto overflow-x-scroll md:overflow-hidden' />
        {/* <DrawerFooter> */}
          {/* <Button>Submit</Button> */}
          <DrawerClose>
          <button class="absolute top-2 right-2 p-2 rounded-full bg-[#ababab5d] z-50"><svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.7 17L0 15.3L6.8 8.5L0 1.7L1.7 0L8.5 6.8L15.3 0L17 1.7L10.2 8.5L17 15.3L15.3 17L8.5 10.2L1.7 17Z" fill="white"></path></svg></button>
          </DrawerClose>
        {/* </DrawerFooter> */}
      </DrawerContent>
    </Drawer>
  );
}

export default PdfViewerDrawer;


