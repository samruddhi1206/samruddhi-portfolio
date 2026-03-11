import React from "react";
import Profile from "../../assets/samruddhi.jpeg";
import {  motion } from "framer-motion";
import { slideUp } from "../../utility/animation.js";
import { ReactTyped }  from "react-typed";
const Home = () => {
  return (
    <>
      <div className="container min-h-screen md:py-24" id="">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[450px]">
          {/* Text Content */}
          <div
            className="space-y-5 flex flex-col justify-center items-center text-center
                  md:text-left py-20 px-12 md:py-0 md:pr-24 md:px-0 md:items-start"
          >
            <motion.h1
              variants={slideUp(0.2)}
              initial="initial"
              animate="animate"
              className="text-4xl xl:text-5xl font-bold"
            >
              <span className="text-lg">Hi, I'm</span><br/>
              <span className="text-orange-600 dark:text-pink-900"> Samruddhi Abdagire</span>
            </motion.h1>
            <h2 className="text-xl md:text-2xl text-gray-400 font-semibold">
              <ReactTyped strings={[
              "Full Stack Developer",
              "Frontend Developer",
              "Java Developer"
            ]}
            typeSpeed = {60}
            backSpeed = {40} 
            loop/>
            </h2>
            <motion.p
              variants={slideUp(0.4)}
              initial="initial"
              animate="animate"
            >
              Passionate Full Stack Developer Focused on Transforming Ideas into Modern, Innovative and Responsive Web Applications.
            </motion.p>
          </div>
          {/* Hero Content */}
          <div className="flex justify-center items-center">
            <motion.img
            initial={{
              opacity:0,
              x:100,
            }}
            animate={{ opacity:1, x:0}}
            transition={{duration:0.5, delay:0.5}}
              src={Profile}
              alt="ProfileImg"
              className="w-[60%] md:w-[350px] rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
