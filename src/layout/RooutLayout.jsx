import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import About from "../pages/About";

import lolo from "../assets/react.svg";

function RooutLayout() {
  return (
    <>
      <header>
        <img src={lolo} alt="" />
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/menu">Menu</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Footer</footer>
    </>
  );
}

export default RooutLayout;
