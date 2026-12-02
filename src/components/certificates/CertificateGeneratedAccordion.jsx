import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaCertificate } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function CertificateGeneratedAccordion({ courseId }) {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger className="flex items-center justify-between p-4 bg-[#FCC692] text-slate-800 rounded-lg cursor-pointer hover:bg-[#f5bc86] transition">
          <span className="flex items-center">
            <FaCertificate className="mr-2 text-[#F47B05]" />
            Your Course is Completed! 🎉
          </span>
        </AccordionTrigger>
        <AccordionContent className="p-4 bg-white rounded-lg shadow-md">
          <p className="text-gray-700 mb-2">
            Awesome job on completing your course! 🌟
          </p>
          <p className="text-gray-600 mb-4">
            Click below to access your shiny new certificate!
          </p>
          <ButtonLink courseId={courseId} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export default CertificateGeneratedAccordion;

export function ButtonLink({courseId}) {
  return (
    <Button variant="link">
      <Link href={`/certificates/${courseId}`}>Access Your Certificate</Link>
    </Button>
  );
}
