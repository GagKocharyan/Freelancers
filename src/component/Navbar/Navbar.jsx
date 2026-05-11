import { useContext, useEffect, useState } from "react";
import "./Navbar.css";
import { GeneralContext } from "../../context/GeneralContext";

const navList = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Find Work",
    path: "/",
  },
  {
    label: "Find Freelancers",
    path: "/",
  },
  {
    label: "Log In",
    path: "/",
  },
  {
    label: "Sign Up",
    path: "/",
  },
];

export const Navbar = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const { screenWidth } = useContext(GeneralContext);
  const [activeSlide, setActiveSlide] = useState("Home");

  useEffect(() => {
    if (screenWidth > 991) setMenuIsOpen(true);
    if (screenWidth > 991) setMenuIsOpen(true);

    if (screenWidth < 991) setMenuIsOpen(false);
  }, [screenWidth]);

  const toggleMenu = () => {
    setMenuIsOpen((prev) => !prev);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <a href="/">
          <img src="/images/logo.png" alt="logo" />
        </a>
      </div>
      {screenWidth < 991 && (
        <button className="burger-button" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      )}

      <div className={`list-block ${menuIsOpen ? "shown" : ""}`}>
        <button onClick={() => setMenuIsOpen(false)}>&times;</button>
        <ul className="nav-list">
          {navList.map((item) => (
            <li key={item.label}>
              <a
                className={item.label === activeSlide ? "active" : ""}
                href={item.path}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li><a className="post-link" href="/">Post a project</a></li>
        </ul>
      </div>
    </nav>
  );
};
