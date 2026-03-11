import React from "react";
import { projects } from "../../mockData/data.js";
import { motion } from "framer-motion";
import { fadeLeft, slideUp, fadeUp } from "../../utility/animation.js";
import { FaGithub, FaLink} from "react-icons/fa";
const Project = () => {
  return (
    <>
      <div id="project">
        <div className="container md:py-20">
          {/* Header Section */}
          <motion.div
            variants={fadeUp(0.5)}
            initial="hidden"
            whileInView="visible"
            className="space-y-4 pt-6 text-center max-w-[500px] mx-auto mb-5"
          >
            <h1 className="text-3xl lg:text-4xl font-bold uppercase text-orange-600 dark:text-pink-900">
              Projects
            </h1>
            <p>Things I've built</p>
          </motion.div>
          {/* Project Card Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-sm:w-[70%] mx-auto">
            {projects.map((data, index) => {
              return (
                <motion.div
                  key={index}
                  variants={fadeLeft(index * 0.4)}
                  initial="hidden"
                  whileInView={"visible"}
                  className="border rounded-lg border-gray-500 space-y-4 p-6 hover:!scale-105 hover:!shadow-xl duration-200 cursor-pointer"
                >
                  {/* Image Section */}
                  <div className="flex justify-center items-center">
                    <img
                      src={data.img}
                      alt={data.title}
                      className="h-full object-cover"
                    />
                  </div>
                  {/* Information Section */}
                  <p className="font-semibold">{data.title}</p>
                  <p className="text-[10px] text-gray-500">{data.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {data.techStack.map((tech, i) => (
                      <span className="text-xs bg-gray-300 dark:bg-gray-900 px-2 py-1 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <motion.div
                    variants={slideUp(1.5)}
                    initial="initial"
                    animate="animate"
                    className="flex gap-2 mt-auto justify-end text-sm"
                  >
                    <a href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                     className="bg-orange-400 dark:bg-pink-700 text-black font-semibold px-1 py-1 rounded-full hover:!scale-105 transition duration-300">
                      <FaGithub/>
                    </a>
                    <a href={data.livelink}
                    target="_blank"
                    rel="noopener noreferrer"
                     className="bg-orange-400 dark:bg-pink-700 text-black font-semibold px-1 py-1 rounded-full hover:!scale-105 transition duration-300">
                      <FaLink/>
                    </a>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Project;
