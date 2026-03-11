import React from "react";
import AboutImg from "../../assets/aboutimg.jpeg";
import { motion } from "framer-motion";
import { fadeUp } from "../../utility/animation";
const About = () => {
  return (
    <>
      <div id="about" className="py-20">
        <div className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14 gap-5
        bg-white/60 backdrop-blur-md border border-gry-200 rounded-2xl shadow-md
         dark:bg-white/10 dark:border-white/20">
          {/* Image Content */}
          <div className="flex justify-center items-center order-2 md:order-1">
            <motion.img
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
              src={AboutImg}
              alt="ProfileImg"
              className="w-72 h-72 rounded-full object-cover border-4 border-orange-600 dark:border-pink-900 shadow-lg"
            />
         
          </div>
          {/* Text Content */}
          <div className="flex flex-col justify-center order-1 md:order-2">
            <div className="text-center md:text-left space-y-4 lg:max-w-[500px]">
              <motion.h1
                variants={fadeUp(0.5)}
                initial="hidden"
                whileInView="visible"
                className="text-3xl lg:text-4xl font-bold uppercase text-orange-600 dark:text-pink-900"
              >
                About
              </motion.h1>
              <motion.p
                variants={fadeUp(0.7)}
                initial="hidden"
                whileInView="visible"
                className="text-[15px]"
              >
                I am passionate <span className="font-semibold text-orange-600 dark:text-pink-600">Full Stack Developer</span> currently pursuing MCA
                (2026). I have experience building modern, responsive, and
                user-friendly web applications using <span className="font-semibold text-orange-600 dark:text-pink-600">MERN Stack (React, Node.js,
                Express, and MongoDB).</span> I also have knowledge of <span className="font-semibold text-orange-600 dark:text-pink-600">Java and
                Springboot,</span> which helps me understand backend development and
                build scalable server-side applications.
              </motion.p>
              <motion.p
                variants={fadeUp(0.8)}
                initial="hidden"
                whileInView="visible"
                className="text-[15px]"
              >
                I have also completed the <span className="font-semibold text-orange-600 dark:text-pink-600">Programming in Java</span> certification from
                NPTEL with score of 95%, which strengthened my understanding of
                core Java concepts.
              </motion.p>
              <motion.p
                variants={fadeUp(0.9)}
                initial="hidden"
                whileInView="visible"
                className="text-[15px]"
              >
                I enjoy learning new technologies and improving my development
                skills by working on real-world projects. My goal is to grow as
                a skilled software developer and contribute to building
                efficient, innovative, and imapctful web applications.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
