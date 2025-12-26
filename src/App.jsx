import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Home from "./Compant/Home/Home";

import Layout from "./Compant/Layout/Layout";
import { Children } from "react";
import Portfolio from "./Compant/Portfolio/Portfolio";
import About from "./Compant/About/About";
import Contact from "./Compant/Contact/Contact";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";

let route = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <HeroUIProvider>
        <RouterProvider router={route} />
      </HeroUIProvider>
    </>
  );
}

export default App;
