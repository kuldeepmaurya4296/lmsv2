"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreateCoupan } from "@/utils/DiscountCoupan";
import { useToast } from "@/components/ui/use-toast";

function CreateCuponDialouge() {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [title, setTitle] = React.useState("");
  const [code, setCode] = React.useState("CUPON003");
  const [discountPercentage, setDiscountPercentage] = React.useState("20");
  const [isActive, setIsActive] = React.useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await CreateCoupan(
      title,
      code,
      isActive,
      discountPercentage
    );

    if (result.success) {
      toast({
        title: "Coupon Created",
        description: `Coupon ${title} created successfully!`,
      });
      setOpen(false); // Close dialog after submission
      // Reset fields
      setTitle("");
      setCode("CUPON003");
      setDiscountPercentage("20");
      setIsActive(true);
    } else {
      toast({
        title: "Error",
        variant: "destructive",
        description: result.message,
      });
    }
  };

  const dialogContent = (
    <form className={cn("grid items-start gap-4")} onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <Label htmlFor="title">Coupon Title</Label>
        <Input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="code">Coupon Code</Label>
        <Input
          type="text"
          id="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="discountPercentage">Discount Percentage</Label>
        <Input
          type="number"
          id="discountPercentage"
          value={discountPercentage}
          onChange={(e) => setDiscountPercentage(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="isActive">Status</Label>
        <select
          id="isActive"
          value={isActive}
          onChange={(e) => setIsActive(e.target.value === "true")}
        >
          <option value={true}>Active</option>
          <option value={false}>Inactive</option>
        </select>
      </div>
      <Button type="submit">Create Coupon</Button>
    </form>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Create Coupon</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create Coupon</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new coupon.
            </DialogDescription>
          </DialogHeader>
          {dialogContent}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline">Create Coupon</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Create Coupon</DrawerTitle>
          <DrawerDescription>
            Fill in the details to create a new coupon.
          </DrawerDescription>
        </DrawerHeader>
        {dialogContent}
        <DrawerClose asChild>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

export default CreateCuponDialouge;
