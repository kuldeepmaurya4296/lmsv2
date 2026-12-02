import { FaStar } from "react-icons/fa";

const DisplayStarRating = ({ rating }) => {
  const totalStars = 5;

  return (
    <div className="flex space-x-2">
      {[...Array(totalStars)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <FaStar
            key={index}
            size={21}
            className={`transition-colors duration-200 ${
              ratingValue <= rating ? "text-[#047857]" : "text-[#D9D9D9]"
            }`}
          />
        );
      })}
    </div>
  );
};

export default DisplayStarRating;
