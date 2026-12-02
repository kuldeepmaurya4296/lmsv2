"use client"
import React, { useState } from 'react'
import { EditIcon } from '@/app/icons'
import { toast } from '../ui/use-toast';
import { updateChapterDesc } from '@/utils/Chapter';
import { updateAssignmentDesc } from '@/utils/Assignment';

function EditDescription({ chapter, type, assignment }) {
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(type === 'chapter' ? chapter?.description?.desc : assignment?.description?.desc);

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

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleSubmit = async () => {
    try {
      const result = type === 'chapter'
        ? await updateChapterDesc(chapter._id, { desc: description })
        : await updateAssignmentDesc(assignment._id, { desc: description });

      if (result.success) {
        toast({
          title: 'Description updated successfully!',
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
        title: 'An error occurred while updating the description.',
        variant: 'destructive',
      });
    }
    setIsEditing(false);
  };

  return (
    <>
      <div className="w-full  md:w-[97%] ">
        <div className="flex  justify-between ">
          <div className="text-[1.25rem] text-[#5F5F5F] py-4">
            Description
          </div>
          <button onClick={toggleEditingMode}>
            <EditIcon />
          </button>
        </div>
        <textarea
          type="text"
          disabled={!isEditing}
          className="w-full h-[225px] shadow-xl bg-white  text-[1.25rem] rounded-xl p-4"
          defaultValue={type === 'chapter' ? chapter?.description?.desc : assignment?.description?.desc}
          onChange={handleDescriptionChange}
        />
        <button onClick={handleSubmit} className={`px-5 py-2 mt-2 rounded-[8px] text-white bg-[#047857] ${!isEditing ? 'hidden' : ''}`}>
          Update
        </button>
      </div>
    </>
  )
}

export default EditDescription
