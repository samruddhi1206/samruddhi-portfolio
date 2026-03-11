import React, { useContext, useEffect, useState } from "react";
import { NavbarMenu } from "../../mockData/data";
import { MdMenu, MdClose, MdDarkMode, MdLightMode } from "react-icons/md";
import ResponsiveMenu from "./ResponsiveMenu";
import { motion } from "framer-motion";
import { slideBottom } from "../../utility/animation";
import { ThemeContext } from "../../context/ThemeContext";

const Navbar = () => {

  //Responsive Navbar open
  const [open, setOpen] = useState(false);

  //Scroll Navbar
  const [scrolled, setScrolled] = useState(false);

  // Dark Mode
  const {darkMode, setDarkMode} = useContext(ThemeContext);

  //Active Link
  const [active, setActive] = useState("home");

  //Target Active link
  useEffect(() => {
      const elements = document.querySelectorAll("[id]");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if(entry.isIntersecting){
              setActive(entry.target.id);
            }
          });
        },
        { threshold: 0.6}
      );
      elements.forEach((el) => observer.observe(el));
  },[]);

    //Detect Scrolled Navbar 
    useEffect(()=> {
      const handleScroll = () => {
        if (window.scrollY > 20) {
          setScrolled(true);
        }
        else{
          setScrolled(false);
        }
      };
      window.addEventListener("scroll", handleScroll);

      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

  return (
    <>
     <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${
        scrolled ? "backdrop-blur-lg bg-white/40 dark:bg-black/40 shadow-md" : "bg-transparent"
      }`}>
       <motion.nav
        variants={slideBottom(0.2)}
        initial="initial"
        animate="animate"


        className={darkMode? 'dark' : 'light'}
      >
        <div className="container mx-auto px-2 flex justify-between items-center">
          {/* Logo Section */}
          <div className="text-2xl flex items-center font-bold py-8">
            <p className="">My</p>
            <p className="text-orange-600 dark:text-pink-900">Portfolio</p>
          </div>
          {/* Menu Section */}
          <div className="hidden md:block uppercase">
            <ul className="text-sm flex items-center gap-6 font-semibold text-gray-600">
              {NavbarMenu.map((item) => {
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.link}`}
                      className={`${active === item.link ? "text-orange-600 dark:text-pink-800" : "hover:text-orange-400 dark:hover:text-pink-600"}`}
                    >
                      {item.title}
                    </a>
                    
                  </li>
                );
              })}
              
              <li>
                <button onClick={()=> setDarkMode(!darkMode)}
                  className="text-xl text-white bg-gray-600 rounded-full p-1 cursor-pointer hover:scale-110 transition">
                  {darkMode ? <MdDarkMode className="dark:hover:text-pink-900"/> : <MdLightMode className="hover:text-orange-600"/>}
                </button>
              </li>
             
            </ul>
          </div>
          {/* Mobile hamburger menu Section */}
          <div className="md:hidden text-4xl cursor-pointer">
            {open ? (<MdClose onClick={()=> setOpen(false)} className="hover:text-orange-600 dark:hover:text-pink-900"/>) : (<MdMenu onClick={()=> setOpen(true)} className="hover:text-orange-600 dark:hover:text-pink-900"/>)}
          </div>
        </div>
      </motion.nav>
      {/* Mobile Sidebar Section */}
      <ResponsiveMenu open={open} />
     </div>
    </>
  );
};

export default Navbar;
