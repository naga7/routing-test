import { Card, CardBody, Image } from "@heroui/react";
import img2 from "../../assets/port2.png";
import img1 from "../../assets/poert1.png";
import img3 from "../../assets/port3.png";
import React from "react";

export default function Portfolio() {
  const list = [
    {
      img: img1,
    },
    {
      img: img2,
    },
    {
      img: img3,
    },
    {
      img: img1,
    },
    {
      img: img2,
    },
    ,
    {
      img: img2,
    },
  ];

  return (
    <>
      <div className=" p-60 text-center ">
        {" "}
        <h2 className="font-bold  w-full mt-[2.5%] text-[#2c3e50] text-4xl">
          {" "}
          PORTFOLIO COMPONENT
        </h2>
        <div className="star text-center flex justify-center ">
          <div className="w-20 h-1.5 bg-[#2c3e50] relative top-2 -left-2"></div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 text-[#2c3e50]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
            />
          </svg>
          <div className="w-20 h-1.5 bg-[#2c3e50]  relative top-2 left-2"></div>
        </div>
        <div className=" p-10  ">
          <div className="gap-2 grid grid-cols-2 sm:grid-cols-3">
            {list.map((item, index) => (
              <Card
                key={index}
                isPressable
                shadow="l"
                onPress={() => console.log("item pressed" + item.img)}
              >
                <CardBody className="overflow-visible p-5 ">
                  <img
                    alt="22"
                    className="w-full object-cover h-[220px] rounded-2xl  "
                    radius="lg"
                    shadow="sm"
                    src={item.img}
                    width="100%"
                  />
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
