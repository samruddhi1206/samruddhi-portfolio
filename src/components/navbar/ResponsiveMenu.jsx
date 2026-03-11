import { motion, AnimatePresence } from "framer-motion";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { NavbarMenu } from "../../mockData/data";
import { ThemeContext } from "../../context/ThemeContext";
import { useContext, useEffect, useState } from "react";

const ResponsiveMenu = ({ open }) => {
  // Dark Mode
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  //Active Link
  const [active, setActive] = useState("home");

  useEffect(() => {
    const elements = document.querySelectorAll("[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 },
    );
    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          className="top-20 w-[80%] h-screen z-20 md:hidden mx-auto"
        >
          <div className="text-sm font-bold uppercase dark:text-white py-10 m-6 rounded-3xl bg-black/10 dark:bg-black/30 backdrop-blur-md">
            <ul className="flex flex-col justify-center items-center gap-2">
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
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="text-xl text-white bg-gray-600 hover:bg-orange-600 dark:hover:bg-pink-900 rounded-full p-1 cursor-pointer hover:scale-110 transition"
                >
                  {darkMode ? (
                    <MdDarkMode/>
                  ) : (
                    <MdLightMode/>
                  )}
                </button>
              </li>
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResponsiveMenu;
