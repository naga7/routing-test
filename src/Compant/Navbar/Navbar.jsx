import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className=" bg-[#2c3e50] py-5 shadow  fixed top-0 right-0 left-0 z-50">
        <div className="container mx-auto xl:max-w-7xl">
          <div className="data flex justify-between ">
            <div className="header">
              <Link className="text-3xl font-bold  no-underline text-white p-2">
                {" "}
                START FRAMEWORK
              </Link>
            </div>
            <div className="flex  justify-end ">
              <ul className="flex gap-5">
                <li className="p-3">
                  <NavLink
                    to={"about"}
                    className="text-l text-white font-bold  no-underline p-2"
                  >
                    ABOUT
                  </NavLink>
                </li>
                <li className="p-3">
                  <NavLink
                    to={"portfolio"}
                    className="no-underline text-l text-white font-bold p-2"
                  >
                    {" "}
                    PORTFOLIO
                  </NavLink>
                </li>
                <li className="p-3">
                  <NavLink
                    to={"contact"}
                    className="no-underline text-l text-white font-bold p-2"
                  >
                    CONTACT
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
