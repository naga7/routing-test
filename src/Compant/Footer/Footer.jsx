import { Image } from "@heroui/react";
import React from "react";

export default function Footer() {
  return (
    <>
      <div className="footer color text-white ">
        <div className="container">
          <div className="row p-20">
            <div className="col-md-4">
              <div className=" text-center">
                <h3>LOCATION</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="">
                <div className="card-body text-center">
                  <h3>AROUND THE WEB</h3>
                  <div className="div">
                    <i className="fa-brands fa-facebook mx-1 icon position-relative"></i>
                    <i className="fa-brands fa-twitter mx-1 icon"></i>
                    <i className="fa-brands fa-linkedin-in mx-1 icon"></i>
                    <i className="fa-solid fa-globe mx-1 icon"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="text-center">
                <div className="card-boy">
                  <h3>ABOUT FREELANCER</h3>
                  <p className="text-[14px]">
                    {" "}
                    Freelance is a free to use, licensed Bootstrap theme created
                    by Route{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#212529] p-5 text-center">
          <p>Copyright © Your Website 2021</p>
        </div>
      </div>
    </>
  );
}
