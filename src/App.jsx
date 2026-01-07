import React from "react";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import NotFound from "./pages/NotFound";
import RooutLayout from "./layout/RooutLayout";

function App() {
  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <RooutLayout />,
        children: [
          {
            path: "/",
            element: <Home />,
          },
          {
            path: "/about",
            element: <About />,
          },
          {
            path: "/menu",
            element: <Menu />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
    {
      basename: "/react-vite/",
    }
  );

  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
