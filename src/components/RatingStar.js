"use client";

import { useEffect, useState } from 'react';
import { Star } from '@/app/icons';
import Image from 'next/image';
import { createRating, getRatingsByCourseId, getRatingsByUserId, updateRating } from '@/utils/Rating'; // Adjust the import path based on your file structure
import roboto from '../../font';
import { useToast } from "@/components/ui/use-toast";
import { FaStar } from 'react-icons/fa';

const RatingStar = ({ totalStars = 5, userId, courseId }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ratingId, setRatingId] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchUserRating();
  }, []);

  const fetchUserRating = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getRatingsByUserId(userId);

      if (response.success) {
        const userRating = response.data.find(rating => rating.courseId === courseId);
        if (userRating) {
          setRating(userRating.rating);
          setRatingId(userRating._id);
        }
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      setError(err.message);
      toast({
        title: "Error fetching rating",
        description: err.message,
        status: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRatingClick = async (ratingValue) => {
    try {
      setLoading(true);
      setError(null);

      if (ratingId) {
        const response = await updateRating(ratingId, ratingValue);

        if (!response.success) {
          throw new Error(response.message);
        }
        toast({
          title: "Rating updated",
          description: "Your rating has been updated successfully.",
          status: "success"
        });
      } else {
        const response = await createRating(userId, courseId, ratingValue);

        if (!response.success) {
          throw new Error(response.message);
        }

        setRatingId(response.data._id); // Store the new rating ID
        toast({
          title: "Rating created",
          description: "Your rating has been created successfully.",
          status: "success"
        });
      }

      setRating(ratingValue);
    } catch (err) {
      setError(err.message);
      toast({
        title: "Error saving rating",
        description: err.message,
        status: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const getMessage = (rating) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 3.5) return "Great";
    if (rating >= 2.5) return "Good";
    if (rating >= 1.5) return "Fair";
    return "Poor";
  };

  return (
    <div className="flex space-x-2">
      {[...Array(totalStars)].map((star, index) => {
        const ratingValue = index + 1;

        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              className="hidden"
              onClick={() => handleRatingClick(ratingValue)}
              disabled={loading}
            />
            <FaStar
              size={21}
              className={`cursor-pointer transition-colors duration-200 ${ratingValue <= (hover || rating) ? 'text-[#047857]' : 'text-[#D9D9D9]'}`}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(null)}
            />
          </label>
        );
      })}
      <p
        className={`${roboto.className} ml-2 gap-2 text-[14px] flex flex-row w-1/2 justify-center items-center font-[400] text-[#757575]`}
      >
        <Image
          src="/Circle.png"
          width={6}
          height={6}
          alt=""
          layout="responsive"
          className="w-full max-w-[6px] h-full max-h-[6px]"
        />
        {getMessage(rating)}
      </p>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default RatingStar;
