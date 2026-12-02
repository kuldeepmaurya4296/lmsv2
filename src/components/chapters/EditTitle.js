"use client"
import React, { useState } from 'react'
import { EditIcon } from '@/app/icons'
import { toast } from '../ui/use-toast';
import { updateChapterTitle } from '@/utils/Chapter';
import { updateAssignmentTitle } from '@/utils/Assignment';

function EditTitle({ chapter, type, assignment }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(type === 'chapter' ? chapter.title : assignment.title);

  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Editing mode is ON!!"
          : "Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleUpdateTitle = async () => {
    try {
      const result = type === 'chapter'
        ? await updateChapterTitle(chapter._id, title)
        : await updateAssignmentTitle(assignment._id, title);

      if (result.success) {
        toast({
          title: 'Title updated successfully!',
          variant: 'default',
        });
      } else {
        toast({
          title: result.message,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred while updating the title.',
        variant: 'destructive',
      });
    }
    setIsEditing(false);
  };

  return (
    <>
      <div className="w-full mt-5 md:mt-0 md:w-[97%] ">
        <div className="flex justify-between ">
          <div className="text-[1.25rem] text-[#5F5F5F] py-4">Title</div>
          <button className='' onClick={toggleEditingMode}>
            <EditIcon />
          </button>
        </div>
        <input
          type="text"
          disabled={!isEditing}
          className="w-full h-[50px] shadow-xl bg-white text-[1.5rem] rounded-xl p-4"
          defaultValue={type === 'chapter' ? chapter.title : assignment.title}
          onChange={handleTitleChange}
        />
        <button onClick={handleUpdateTitle} disabled={!isEditing} className={`px-5 py-2 mt-2 rounded-[8px] text-white bg-[#047857] ${!isEditing ? 'hidden' : ''}`}>
          Update
        </button>
      </div>
    </>
  )
}

export default EditTitle