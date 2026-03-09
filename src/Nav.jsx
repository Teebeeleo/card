import React from "react";
import { NavLink } from "react-router-dom";

function Nav() {
  const nav = [
    {
      name: "home",
      path: "/",
    },
    { name: "about", path: "/about" },
    { name: "service", path: "/service" },
    { name: "contact", path: "/contact" },
  ];
  return (
    <>
      <nav>
        <ul className="flex gap-5 justify-between px-6 bg-amber-400">
          {nav.map((item, idx) => (
            <li key={idx}>
              <NavLink to={item.path}>{item.name}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Nav;
