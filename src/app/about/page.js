"use client";

import { useState } from "react";
import { useMouseMove, useValue, animate, withEase } from "react-ui-animate";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from 'next/image'
import Navbar from '../components/Navbar';
import SwipeTransition from "../swipeTransition";
import { RiBootstrapFill, RiNextjsFill } from "react-icons/ri";
import { FaLaravel } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaBootstrap } from "react-icons/fa";
import { FaFigma } from "react-icons/fa";
import { SiAdobepremierepro, SiTypescript } from "react-icons/si";
import { SiAdobeillustrator } from "react-icons/si";
import { SiAdobeaftereffects } from "react-icons/si";
import { FaArrowRightLong } from "react-icons/fa6";
import Socials from "../components/Socials";
import ExperienceCard from "../components/ExperienceCard";
import { experienceData } from "../experienceData";

const CURSOR_SIZE = 100;
const DELAY_TIME = 300;


const fadeInUp = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeInUpV2 = {
    hidden: { opacity: 0, y: 20, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: "easeOut" } },
};


export default function Home() {
    const [cursorVisible, setCursorVisible] = useState(false);

    const x = useValue(0);
    const y = useValue(0);

    useMouseMove(({ mouseX, mouseY }) => {
        const scrollY = window.scrollY || 0; // Get the vertical scroll offset

        // Adjust mouse position by subtracting scroll offset
        x.value = withEase(mouseX - CURSOR_SIZE / 2);
        y.value = withEase(mouseY - CURSOR_SIZE / 2 + scrollY);

        if (!cursorVisible) {
            setTimeout(() => {
                setCursorVisible(true);
            }, DELAY_TIME); // Delay to show the cursor
        }
    });
    return (
        <SwipeTransition>
            <div className="relative">
                {/* Only show the cursor when it starts moving */}
                {cursorVisible && (
                    <animate.div
                        style={{
                            width: CURSOR_SIZE,
                            height: CURSOR_SIZE,
                            backgroundColor: "white",
                            borderRadius: "50%",
                            translateX: x.value,
                            translateY: y.value,
                            opacity: "45%",
                        }}
                        className="absolute pointer-events-none z-50 blur-3xl"
                    />
                )}
                <div className="flex flex-col font-jakarta z-20 bg-backgroundlight dark:bg-bluedefault items-center justify-normal overflow-auto px-6 md:px-10 space-y-14 pt-8  transition-all duration-500 ease-in-out">
                    <Navbar />
                    <div className="w-full max-w-4xl mx-auto px-2 md:px-4 m-2">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeInUp}
                            className=""
                        >
                            <h1 className="text-5xl
                             xl:text-6xl font-bold text-left w-full text-slate-700 dark:text-white ">
                                About me
                            </h1>


                            <div className="flex flex-col md:flex-row justify-between mt-4 md:mt-0 items-center">
                                <div className="p-8">
                                    <Image
                                        src="/profile.jpg"
                                        width={300}
                                        height={300}
                                        alt="Picture of the author"
                                        className="rounded-3xl"
                                        priority
                                    />
                                </div>
                                <div>
                                    <div className="max-w-lg justify-normal mx-auto md:mx-0 md:text-left mb-6 md:mb-0 p-6 bg-slate-100 dark:bg-gray-800 rounded-lg shadow-md shadow-slate-200 dark:shadow-lg">
                                        <h2 className="text-2xl font-bold text-slate-700 dark:text-white mb-0">Afiif Al Hauzaan Alfian</h2>
                                        <h2 className="text-lg italic text-slate-600 dark:text-slate-300 mb-3">/pip/</h2>
                                        <h2 className="text-md text-slate-700 dark:text-white text-justify">
                                            I've been exploring the intersection of visual design and technology since 2020.
                                        </h2>
                                        <h2 className="text-md text-slate-700 dark:text-white text-justify mt-2.5">
                                            My work blends multimedia creativity with engineering to build engaging digital products. Along the way, I've designed a dashboard for <strong className="font-bold">16,000+ students</strong>, led an AI job-scam checker to the <strong className="font-bold">GEMASTIK top 20</strong>, and taught programming in real classrooms.
                                        </h2>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible" // Animation triggers when the component is in view
                            viewport={{ amount: 0.2, once: true }}
                            variants={fadeInUpV2}
                            className=""
                        >
                            <div className="flex flex-col md:flex-row justify-between my-6 md:my-4 space-y-4 md:space-y-0 md:space-x-12">
                                <div className="w-full bg-gradient-to-r from-blue-300 to-cyan-800 bg-opacity-50 rounded-full p-4 text-center text-white mt-16">
                                    <h3 className="text-2xl font-bold">Experiences</h3>
                                </div>
                            </div>

                        </motion.div>

                        {experienceData.map((exp) => (
                            <motion.div
                                key={exp.org}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.2 }}
                                variants={fadeInUpV2}
                            >
                                <ExperienceCard {...exp} />
                            </motion.div>
                        ))}

                        <motion.div
                            initial="hidden"
                            whileInView="visible" // Animation triggers when the component is in view
                            viewport={{ amount: 0.3 }}
                            variants={fadeInUpV2}
                            className=""
                        >
                            <div className="flex flex-col md:flex-row justify-between">
                                <div className="w-full bg-gradient-to-r from-cyan-700 to-blue-400 bg-opacity-50 rounded-full p-4 text-center text-white mt-20 mb-2 md:mb-6">
                                    <h3 className="text-2xl font-bold">The Tools</h3>
                                </div>
                            </div>

                            <div className="flex flex-col space-y-2 md:space-y-2">
                                <div>
                                    <div className="flex max-w-md h-full justify-center text-center items-center mx-auto mb-0 p-6 md:p-2">
                                        <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">Tech Stack</h2>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-6 md:gap-4">
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center text-center mx-auto my-2 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '0s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <FaReact className="text-6xl md:text-5xl text-center text-blue-400" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-700 dark:text-white">React</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-2 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '0.2s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <SiTypescript className="text-6xl md:text-5xl text-center text-blue-500" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-700 dark:text-white">TypeScript</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-2 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '0.4s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <RiTailwindCssFill className="text-6xl md:text-5xl text-center text-blue-300" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-700 dark:text-white">Tailwind</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-2 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '0.8s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <RiNextjsFill className="text-6xl md:text-5xl text-center text-slate-800 dark:text-gray-200" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-700 dark:text-white">Next.js</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-2 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '1.2s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <FaLaravel className="text-6xl md:text-5xl text-center text-red-500" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-700 dark:text-white">Laravel</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-2 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '1.6s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <GrMysql className="text-6xl md:text-5xl text-center text-blue-600" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-700 dark:text-white">MySQL</h2>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible" // Animation triggers when the component is in view
                            viewport={{ amount: 0.3 }}
                            variants={fadeInUpV2}
                            className=""
                        >
                            <div className="flex flex-col mt-4 md:mt-10 md:space-y-2">
                                {/* Visual Stack */}
                                <div>
                                    <div className="flex max-w-md h-full justify-center text-center items-center mx-auto mb-4 md:mb-0 p-6 md:p-2">
                                        <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">Visual Stack</h2>
                                    </div>
                                </div>

                                {/* Icons */}
                                <div className="grid grid-cols-2 md:grid-cols-4 md:gap-4">
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-0 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '1.6s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2 px-1">
                                            <Image
                                                src="/sigma.svg"
                                                alt="Contact Icon"
                                                width={70}
                                                height={70}
                                                className="object-contain sm:w-20 sm:h-20 md:w-12 md:h-12"
                                            />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-800 dark:text-gray-200">Figma</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-0 md:mx-0 md:text-left md:mb-0 p-8 md:p-6 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '1.2s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <SiAdobeillustrator className="text-6xl md:text-5xl text-center text-orange-400" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-slate-800 dark:text-gray-200">Illustrator</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-4 md:my-0 md:mx-0 md:text-left md:mb-0 p-4 py-10 md:py-4 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '0.8s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <SiAdobepremierepro className="text-6xl md:text-5xl text-center text-indigo-600" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-center text-slate-800 dark:text-gray-200">Premiere Pro</h2>
                                    </div>
                                    <div className="flex w-10/12 md:w-full flex-col items-center justify-center max-w-md text-center mx-auto my-4 md:my-0 md:mx-0 md:text-left md:mb-0 p-4 py-10 md:py-4 bg-blue-100 dark:bg-gray-800 border-2 animate-border-pulse rounded-lg shadow-lg"
                                        style={{ animationDelay: '0.4s' }}
                                    >
                                        <div className="flex justify-center items-center w-full mb-2">
                                            <SiAdobeaftereffects className="text-6xl md:text-5xl text-center text-indigo-400" />
                                        </div>
                                        <h2 className="text-lg md:text-md font-bold text-center text-slate-800 dark:text-gray-200">After Effects</h2>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible" // Animation triggers when the component is in view
                            viewport={{ amount: 0.3 }}
                            variants={fadeInUpV2}
                            className=""
                        >
                            <div className="flex flex-col md:flex-row justify-between">
                                <div className="w-full bg-gradient-to-r from-cyan-400 to-teal-800 bg-opacity-50 rounded-full p-4 text-center text-white mt-20 mb-6">
                                    <h3 className="text-2xl font-bold">What I like</h3>
                                </div>
                            </div>
                            <div className="flex flex-col md:space-y-4">
                                <div className="flex flex-col md:flex-row justify-between items-center md:items-start w-full mx-auto md:mx-0 md:text-left mb-6 md:mb-0 p-6 bg-slate-100 dark:bg-gray-800 rounded-lg shadow-lg">
                                    <img
                                        src="/instagram.svg"
                                        alt="Instagram"
                                        className="w-24 h-24 md:w-20 md:h-20 mb-2 order-1 md:order-2"
                                    />
                                    <div className="flex flex-col pr-4 md:pr-8 order-2 md:order-1">
                                        <h2 className="text-2xl font-bold text-slate-700 dark:text-white mb-1">Photography</h2>
                                        <h2 className="text-md text-slate-600 dark:text-white text-justify mb-2">
                                            A collection of my favorite places and photos
                                        </h2>
                                        <a href="https://www.instagram.com/stories/highlights/18076888111202035/" target="_blank" rel="noopener noreferrer">
                                            <h3 className="text-md text-blue-400 font-bold text-justify hover:underline " >
                                                Here
                                            </h3>
                                        </a>
                                    </div>
                                </div>
                                <div className="flex flex-col md:flex-row justify-between items-center md:items-start w-full mx-auto md:mx-0 md:text-left mb-6 md:mb-0 p-6 bg-slate-100 dark:bg-gray-800 rounded-lg shadow-lg">
                                    <img
                                        src="/spotify.svg"
                                        alt="Spotify"
                                        className="w-24 h-24 md:w-20 md:h-20 mb-2 order-1 md:order-2"
                                    />
                                    <div className="flex flex-col pr-4 md:pr-8 order-2 md:order-1">
                                        <h2 className="text-2xl font-bold text-slate-700 dark:text-white mb-1">My Spotify playlist</h2>
                                        <h2 className="text-md text-slate-600 dark:text-white text-justify mb-2">
                                            Curated playlist for testing headphones
                                        </h2>
                                        <a href="https://open.spotify.com/playlist/2m5NoKl0x1pJmfFkzZ3UNt?si=58c79403e5bd4324" target="_blank" rel="noopener noreferrer">
                                            <h3 className="text-md text-blue-400 font-bold text-justify hover:underline">
                                                Here
                                            </h3>
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </motion.div>

                        <Link href="/projects" className="flex items-center gap-2 p-6 pl-0 pb-0 space-x-2 text-blue-500 text-lg font-bold">
                            <span>Check out my projects</span>
                            <motion.span
                                className="text-2xl"
                                animate={{
                                    x: [0, 10, 0], // Moves the arrow from 0px to 10px to 0px
                                }}
                                transition={{
                                    duration: 1,
                                    ease: "easeInOut",
                                    repeat: Infinity, // Loops infinitely
                                    repeatDelay: 0.2, // Adds a small delay before the animation repeats
                                }}
                            >
                                <FaArrowRightLong className="mt-[4px]" />
                            </motion.span>
                        </Link>

                        <div className="mb-20">
                            <Socials className="" />
                        </div>
                    </div>
                </div>
            </div>
        </SwipeTransition >
    );
}
