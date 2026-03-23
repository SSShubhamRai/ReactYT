import React from "react";

const RightCardContent = (props) => {
  return (
    <div>
        <h2 className='text-2xl font-bold absolute top-4 left-4 bg-white h-10 w-10 flex justify-center items-center rounded-full'>{props.id+1}</h2>
      <div className="absolute bottom-4 left-4 right-4 text-white">
        <p className="mb-2">
          {props.intro}
        </p>
        <div className="flex justify-between items-center">
          <button className="bg-blue-600 text-white px-3 py-1 rounded font-semibold">
            {props.tag}
          </button>
          <button className="bg-blue-600 text-white h-10 w-10 p-2 rounded-full">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
