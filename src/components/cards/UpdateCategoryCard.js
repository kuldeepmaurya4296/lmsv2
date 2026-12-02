'use client'
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CardTitle,
  CardHeader,
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  DialogTrigger,
  DialogContent,
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { createCategory } from "@/utils/Category";
import UpdateCategoryDialougeButton from '@/components/buttons/UpdateCategoryDialogButton'
import { toast } from "../ui/use-toast";

function UpdateCategoryCard({ categories ,courseId,defaultCategory}) {
  const [title, setTitle] = useState('')
  const [category,setCategory]=useState(defaultCategory)
  const handleSubmit = async () => {

    const result = await createCategory(title);
    toast({title:"Category added successfully"});
    setTitle("")
    // // console.log(result)
  }


  return (
    <Card className="bg-[#047857] text-white">
      <CardHeader>
        <CardTitle>Category</CardTitle>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-white text-gray-800 hover:bg-gray-100 mt-4 ">Add Category</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Category</DialogTitle>
              <DialogDescription>
                Enter a new category for the course.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right" htmlFor="category-name">
                  Category Name
                </Label>
                <Input className="col-span-3" id="category-name" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleSubmit}>Add Category</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="grid gap-2">
        <div className="grid gap-1">
          <Label htmlFor="category">Select Category</Label>
          <Select defaultValue={category} id="category"

              onValueChange={(e) =>
                setCategory(e)
              }>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((ch) => (
                <SelectItem key={ch._id} value={ch._id} >
                  <span>{`${ch.title}`}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <UpdateCategoryDialougeButton categoryId={category} courseId={courseId}/>
       
      </CardContent>
    </Card>
  );
}

export default UpdateCategoryCard;
