import React, { useMemo } from "react";
import Testimoni from "./Testimoni";
import { motion } from "framer-motion";
import getScrollAnimation from "../utils/getScrollAnimation";
import ScrollAnimationWrapper from "./Layout/ScrollAnimationWrapper";

const Pricing = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="bg-gradient-to-b from-white-300 to-white-500 w-full py-14"
      id="skills"
    >
      <div className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto flex flex-col w-full text-center justify-center">
        
        {/* === Skills Section === */}
        <div className="flex flex-col w-full">
          <ScrollAnimationWrapper>
            <motion.h3
              variants={scrollAnimation}
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-black-600 leading-relaxed"
            >
              Skills
            </motion.h3>
            <motion.p
              variants={scrollAnimation}
              className="leading-normal w-10/12 sm:w-7/12 lg:w-6/12 mx-auto my-4 text-center text-gray-600"
            >
              Berikut adalah Soft Skill dan Hard Skill yang saya kuasai
            </motion.p>
          </ScrollAnimationWrapper>

          {/* Soft vs Hard Skills (2 Kolom) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10">
            
            {/* Soft Skill */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-blue-100">
              <h4 className="text-xl font-semibold text-blue-600 mb-6 text-left">
                Soft Skills
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "💡 Problem Solving", color: "text-green-600" },
                  { name: "🗣️ Komunikasi", color: "text-blue-500" },
                  { name: "🎨 Kreativitas", color: "text-pink-500" },
                  { name: "🤝 Kerja Tim", color: "text-purple-500" },
                ].map((skill, idx) => (
                  <ScrollAnimationWrapper key={idx}>
                    <motion.div
                      variants={scrollAnimation}
                      className={`px-5 py-2 bg-blue-50 shadow-sm rounded-full font-medium hover:scale-105 hover:shadow-md transition-all duration-300 cursor-default ${skill.color}`}
                    >
                      {skill.name}
                    </motion.div>
                  </ScrollAnimationWrapper>
                ))}
              </div>
            </div>

            {/* Hard Skill */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 shadow-lg">
              <h4 className="text-xl font-semibold text-white mb-6 text-left">
                Hard Skills
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "🌐 HTML, CSS, JavaScript", color: "from-yellow-400 to-red-500" },
                  { name: "⚛️ React & Next.js", color: "from-blue-400 to-cyan-400" },
                  { name: "🚀 PHP & Laravel", color: "from-red-400 to-pink-500" },
                  { name: "🎨 UI/UX Design", color: "from-purple-400 to-pink-400" },
                ].map((skill, idx) => (
                  <ScrollAnimationWrapper key={idx}>
                    <motion.div
                      variants={scrollAnimation}
                      className={`px-5 py-2 bg-gradient-to-r ${skill.color} text-white shadow-md rounded-full font-medium hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-default`}
                    >
                      {skill.name}
                    </motion.div>
                  </ScrollAnimationWrapper>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* === End Skills Section === */}

        {/* === Organizational Experience === */}
        <div className="flex flex-col w-full my-16" id="organizational">
          <ScrollAnimationWrapper>
            <motion.h3
              variants={scrollAnimation}
              className="text-2xl sm:text-3xl lg:text-4xl font-medium text-black-600 leading-normal w-9/12 lg:w-4/12 mx-auto"
            >
              Pengalaman Organisasi
            </motion.h3>
            <motion.p
              variants={scrollAnimation}
              className="leading-normal mx-auto mb-2 mt-4 w-10/12 sm:w-7/12 lg:w-6/12 text-gray-600"
            >
              Sesuai dengan sifat yang saya miliki yaitu suka bersosialisasi, selama di SMK TELKOM MALANG 
              saya mengikuti beberapa organisasi untuk melatih leadership, tanggung jawab, serta berpikir kritis saya.
            </motion.p>
          </ScrollAnimationWrapper>

          <ScrollAnimationWrapper className="w-full flex flex-col py-12">
            <motion.div variants={scrollAnimation}>
              <Testimoni />
            </motion.div>
          </ScrollAnimationWrapper>

          {/* CV Download Section */}
          <ScrollAnimationWrapper className="relative w-full mt-16">
            <motion.div variants={scrollAnimation} custom={{ duration: 3 }}>
              <div className="absolute rounded-xl py-8 sm:py-14 px-6 sm:px-12 lg:px-16 w-full flex flex-col sm:flex-row justify-between items-center z-10 bg-white shadow-lg">
                <div className="flex flex-col text-left w-10/12 sm:w-7/12 lg:w-5/12 mb-6 sm:mb-0">
                  <h5 className="text-black-600 text-xl sm:text-2xl lg:text-3xl leading-relaxed font-medium">
                    Zalfa Jasmine <br /> Amelia
                  </h5>
                  <p className="text-gray-600">Curriculum Vitae</p>
                </div>
                <a
                  href="/assets/ZalfaJasmineAmelia.png"
                  download="ZalfaJasmineAmelia-CV.png"
                  className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 shadow-md"
                >
                  Download CV
                </a>
              </div>
              <div
                className="absolute bg-black-600 opacity-5 w-11/12 rounded-lg h-60 sm:h-56 top-0 mt-8 mx-auto left-0 right-0"
                style={{ filter: "blur(114px)" }}
              ></div>
            </motion.div>
          </ScrollAnimationWrapper>
        </div>
        {/* === End Organizational Experience === */}
      </div>
    </div>
  );
};

export default Pricing;
