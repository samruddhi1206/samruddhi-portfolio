import React from "react";
import { skills } from "../../mockData/data";
import { motion } from "framer-motion";
import { fadeUp } from "../../utility/animation.js";
const Skill = () => {
  return (
    <>
      <div id="skill">
        <div className="container py-20">
          {/*  Header Section */}
          <motion.div
            variants={fadeUp(0.5)}
            initial="hidden"
            whileInView="visible"
          >
            <div className="space-y-4 p-6 text-center max-w-[600px] mx-auto mb-5">
              <h1 className="text-3xl lg:text-4xl font-bold uppercase text-orange-600 dark:text-pink-900">
                Skills
              </h1>
              <p>Technologies & Tools I work with</p>
            </div>
          </motion.div>
          {/*  Card Section */}
          <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    delay: index * 0.1,
                  }}
                  className="border rounded-lg border-secondary p-4 flex justify-center items-center gap-4 
                            hover:!scale-105 hover:!shadow-xl duration-200 cursor-pointer"
                >
                  <div className="relative group">
                    <Icon className={`text-5xl mx-auto ${skill.color}`} />
                    <span
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white
                        text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100
                       transition-all duration-300"
                    >
                      {skill.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Skill;
