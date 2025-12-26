import React from "react";

export default function Home() {
  return (
    <>
      <div className="home bg-[#1abc9c]">
        <div className="container mx-auto xl:max-w-7xl text-center  pt-30">
          <div className="img  flex justify-center flex-wrap items-center mt-25 ">
            <img
              src="../../../public/avataaars.svg"
              className=" w-62.5 "
              alt="mm"
            />
          </div>
          <h2 className="font-bold  w-full mt-[2.5%] text-white text-3xl">
            {" "}
            START FRAMEWORK
          </h2>
          <div className="star text-center flex justify-center ">
            <div className="w-20 h-1.5 bg-white  relative top-2 -left-2"></div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
            <div className="w-20 h-1.5 bg-white  relative top-2 left-2"></div>
          </div>
          <div className="pb-15">
            <p className="p-4 text-white">
              Graphic Artist - Web Designer - Illustrator
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
