import React from 'react';
import roboto from '../../../font';

const CoursesProgressChart = ({ data }) => {
  return (
    <div className="mt-5">
      {data.slice(0, 5).map((item) => (
        <div key={item.courseName} className="">
          <div className="flex justify-between">
            <span className={`${roboto.className} text-[14px] text-[#686868] mt-1`}>
              {item.courseName}
            </span>
          </div>
          <div className='flex justify-between'>
            <div className="w-[83%] bg-[#DBDBDB] h-[20px]">
              <div
                className="bg-[#FF8D1C] h-[20px]"
                style={{ width: isNaN(item.completionPercentage.toFixed(2)) ? '0%' : `${item.completionPercentage.toFixed(2)}%` }}
              ></div>
            </div>
            <div className='flex flex-col justify-center -mt-2'>
              <span className={`${roboto.className} text-[13px] font-medium`}>
                {isNaN(item.completionPercentage.toFixed(2)) ? 'N/A' : `${item.completionPercentage.toFixed(2)}%`}
              </span>
              <span className={`${roboto.className} text-[10px] font-medium text-[#7D7D7D]`}>
                {item.isCourseCompleted ? 'Completed' : 'In Progress'}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CoursesProgressChart;
