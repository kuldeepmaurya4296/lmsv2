"use client";
import React, { useState, useEffect, useRef } from 'react';
import { EditIcon } from '@/app/icons';
import { toast } from '../ui/use-toast';
import { updateChapterDesc } from '@/utils/Chapter';
import { updateAssignmentDesc } from '@/utils/Assignment';

function Pointers({ chapter, type, assignment }) {
  const [isEditing, setIsEditing] = useState(false);
  const [points, setPoints] = useState(type === 'chapter' ? chapter?.description?.points : assignment?.description?.points || []);
  const textareasRef = useRef([]);

  const toggleEditingMode = () => {
    setIsEditing((prevState) => !prevState);
  };

  const handlePointChange = (index, value) => {
    const newPoints = points.map((point, i) => (i === index ? value : point));
    setPoints(newPoints);
  };

  const addNewPoint = () => {
    setPoints([...points, '']);
  };

  const removePoint = (index) => {
    const newPoints = points.filter((_, i) => i !== index);
    setPoints(newPoints);
  };

  const handleSubmit = async () => {
    try {
      const desc =
        type === 'chapter'
          ? chapter?.description?.desc
          : assignment?.description?.desc || 'Default description if none provided';
      const result =
        type === 'chapter'
          ? await updateChapterDesc(chapter._id, { desc, points })
          : await updateAssignmentDesc(assignment._id, { desc, points });

      if (result.success) {
        toast({
          title: 'Points updated successfully!',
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
        title: 'An error occurred while updating the points.',
        variant: 'destructive',
      });
    }
    setIsEditing(false);
  };

  // Function to auto-resize textareas on input
  const handleResize = (e) => {
    e.target.style.height = 'auto'; // Reset height to auto to shrink if needed
    e.target.style.height = `${e.target.scrollHeight}px`; // Adjust height to match scroll height
  };

  // Trigger resize on page load to handle existing content
  useEffect(() => {
    // Make sure refs are set before trying to access them
    setTimeout(() => {
      textareasRef.current.forEach((textarea) => {
        if (textarea) {
          textarea.style.height = 'auto'; // Reset height
          textarea.style.height = `${textarea.scrollHeight}px`; // Adjust height
        }
      });
    }, 0); // Run after the DOM has fully updated
  }, [points]); // Re-run when points change

  return (
    <>
      <div className="w-[97%]">
        <div className="flex justify-between">
          <div className="text-[1.25rem] text-[#5F5F5F] py-4">Pointers</div>
          <button onClick={toggleEditingMode}>
            <EditIcon />
          </button>
        </div>
        {points.map((point, index) => (
          <div key={index} className="flex items-center mb-2">
            <textarea
              ref={(el) => (textareasRef.current[index] = el)} // Store ref to manage all textareas
              className="flex-1 bg-zinc-100 rounded-[29px] px-4 py-2 text-[1.25rem] min-h-20 resize-none overflow-hidden"
              value={point}
              onChange={(e) => handlePointChange(index, e.target.value)}
              disabled={!isEditing}
              placeholder="Enter your point..."
              rows={1} // Minimum row count (starts with 1)
              style={{ lineHeight: '1.5', overflow: 'hidden' }} // Ensures no scrollbars
              onInput={handleResize} // Dynamically adjusts height on user input
            />
            {isEditing && (
              <button
                className="ml-2 text-red-500"
                onClick={() => removePoint(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}
        {isEditing && (
          <button
            className="mt-2 bg-[#047857] text-white px-4 py-2 rounded"
            onClick={addNewPoint}
          >
            Add Point
          </button>
        )}
        <button
          onClick={handleSubmit}
          className={`px-5 py-2 ml-2 mt-2 rounded-[8px] text-white bg-[#047857] ${!isEditing ? 'hidden' : ''}`}
        >
          Update
        </button>
      </div>
    </>
  );
}

export default Pointers;
