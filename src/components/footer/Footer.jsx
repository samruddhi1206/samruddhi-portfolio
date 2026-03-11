import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { HiOutlineArrowUp } from "react-icons/hi";
import { NavbarMenu } from "../../mockData/data";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../../utility/animation.js";

function Footer() {
  return (
    <footer 
    className="bg-black/40 backdrop-blur-md border-t border-white/10 text-white mt-20">
      <motion.div 
      variants={fadeUp(0.7)}
                initial="hidden"
                whileInView="visible"
      className="max-w-6xl mx-auto px-6 py-8 flex flex-col items-center gap-6">
        {/* Name */}
        <h2 className="text-xl font-semibold tracking-wide text-orange-600 dark:text-pink-900">
          Samruddhi Abdagire
        </h2>

        {/* Navigation */}
        <ul className="flex gap-6 text-sm">
         
          {NavbarMenu.map((item) => {
            return (
              <li key={item.id}>
                <a
                  href={`#${item.link}`}
                   className="hover:text-orange-600 dark:hover:text-pink-900 transition"
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Social Icons */}
        <motion.div 
        variants={fadeLeft(0.5)}
                          initial="hidden"
                          whileInView={"visible"}
        className="flex gap-5 text-xl">
          <a
            href="https://GitHub.com/samruddhi1206"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-600 dark:hover:text-pink-900 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/samruddhi-abdagire1206"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-600 dark:hover:text-pink-900 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-600 dark:hover:text-pink-900 transition"
          >
            <FaInstagram />
          </a>
           <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=abdagiresamruddhi1206@gmail.com"
            target="_blank"
            className="hover:text-orange-600 dark:hover:text-pink-900 transition"
          >
            <SiGmail />
          </a>
        </motion.div>

        {/* Copyright */}
        <p className="text-xs text-gray-300">
          © {new Date().getFullYear()} Samruddhi. All Rights Reserved.
        </p>
      </motion.div>

      {/* Scroll to Top Button */}
      <motion.a
      variants={fadeUp(0.6)}
                initial="hidden"
                whileInView="visible"
        href="#"
        className="fixed bottom-6 right-6 bg-orange-500 dark:bg-pink-900 p-3 rounded-full text-white shadow-lg hover:bg-orange-600 dark:hover:bg-pink-500 transition"
      >
        <HiOutlineArrowUp />
      </motion.a>
    </footer>
  );
}

export default Footer;
