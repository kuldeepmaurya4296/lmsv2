import React from 'react';

const RevenueCard = () => {
  return (
    <div className="   ">
      
      <div className="relative flex flex-col justify-center items-center ">
        <div className="absolute -top-8 md:top-0 left-0 md:right-0 text-orange-600 text-3xl font-bold ">$1837</div>
        <div className="flex items-end h-48 space-x-2 ">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`bg-orange-500 h-${index + 5} w-8 `}
                style={{ height: `${(index + 5) * 10}px` }} 
              ></div>
              <div className="text-sm mt-2">{day}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-around mt-4">
        <div className="flex items-center">
          <div className="h-4 w-4 bg-orange-500 mr-2"></div>
          <span>Daily</span>
        </div>
        <div className="flex items-center">
          <div className="h-4 w-4 bg-orange-400 mr-2"></div>
          <span>Monthly</span>
        </div>
        <div className="flex items-center">
          <div className="h-4 w-4 bg-orange-300 mr-2"></div>
          <span>Yearly</span>
        </div>
      </div>
    </div>
  );
};

export default RevenueCard;
