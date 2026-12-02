import React from 'react';
import { SpinnerInfinity } from 'spinners-react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-full">
      <SpinnerInfinity 
      speed={100}
        size={50} 
        color="#FF9933" // Bhagwa (saffron) color
        secondaryColor="#FFF3E0" // Light complementary shade for secondary color
      />
      <span className="ml-4 text-xl font-semibold text-[#FF9933]">Loading ......</span>
    </div>
  );
};

export default Loader;
