import { EducationData } from "../../mockData/data.js";
import eduicon from "../../assets/eduico.jpg";
import { motion } from "framer-motion";
import { fadeLeft } from "../../utility/animation.js";

const Education = () => {
  return (
    <>
      <div id="education" className="md:py-4">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, x: -200 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-3xl ml-4 lg:text-4xl font-bold pb-10 uppercase text-orange-600 dark:text-pink-900"
          >
            Education
          </motion.h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EducationData.map((data) => {
              return (
                <motion.div
                  key={data.id}
                  variants={fadeLeft(data.delay)}
                  initial="hidden"
                  whileInView={"visible"}
                  whileHover={{ scale: 1.06 }}
                  className="border rounded-lg border-secondary px-4 py-2 shadow-[0_0_22px_0_rgba(0,0,0,0.15)] flex flex-row
              justify-around items-center gap-3 cursor-pointer w-[80%] mx-auto
              bg-white/60 backdrop-blur-md border-gry-200 
         dark:bg-white/10 dark:border-white/20"
                >
                  <img
                    src={eduicon}
                    className="w-[60px] mb-5 scale-125 transform -translate-y-6 rounded-full object-cover border-2 border-orange-600 dark:border-pink-900"
                  />
                  <div>
                    <h1 className="text-lg font-semibold text-black dark:text-white">{data.degree}</h1>
                    <p className="text-sm font-semibold text-orange-600 dark:text-pink-600">
                      {data.university}
                    </p>
                    <p className="text-sm font-semibold text-black dark:text-white">{data.marks}</p>
                    <p className="text-sm font-semibold  text-orange-600 dark:text-pink-600">{data.year}</p>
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

export default Education;
