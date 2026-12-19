import React, { useState, useRef, useEffect, Suspense } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { usePathname } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRightLong } from "react-icons/fa6";
import ReactDOM from "react-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { RiGlobalLine } from "react-icons/ri";
import { FaPenNib } from "react-icons/fa6";
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

import { projectData } from "@/app/projectData";

// Tab order follows the key order in projectData.js
const categories = Object.keys(projectData);

// Link buttons in the detail panel, in display order
const linkButtons = [
    { key: "figma", label: "Check out the Prototype!", icon: <Image src="/sigma.svg" alt="Figma Logo" width={40} height={40} className="object-contain" /> },
    { key: "videoLink", label: "Watch the video!", icon: <FaYoutube className="text-3xl" /> },
    { key: "website", label: "Visit the website!", icon: <RiGlobalLine className="text-3xl" /> },
    { key: "github", label: "The Repository", icon: <FaGithub className="text-3xl" /> },
    { key: "design", label: "Check out the Designs!", icon: <FaPenNib className="text-3xl" /> },
];

// Detail panel: rows enter one by one with a slightly bouncy spring (a little overshoot,
// like the content has inertia), and leave together with a quick fade.
const panelContent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeIn" } },
};
const panelRow = {
    hidden: { opacity: 0, y: 12 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            y: { type: "spring", stiffness: 250, damping: 30, mass: 0.4 }, // overshoots ~2px, then settles
            opacity: { duration: 0.3, ease: "easeOut" }, // no bounce on opacity
        },
    },
};

// Give up waiting for slow media after this long and show the grid anyway
const MEDIA_TIMEOUT_MS = 8000;

// Card wrapper: rises slightly and fades in once it is in view, but only after
// the whole category's media has loaded (ready), so nothing animates while hidden.
function RevealCard({ ready, delay, children, ...props }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.2 });
    const show = ready && inView;
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: show ? delay : 0 }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

const transition = {
    duration: 0.4,
    ease: [0, 0.5, 0.8, 1.01],
    delay: 0.3,
}


const CategorySelector = () => {
    const searchParams = useSearchParams();
    // Start from the URL's category so the first history update doesn't overwrite a deep link
    const categoryFromUrl = (cat) => (categories.includes(cat) ? cat : categories[0]);
    const [selectedCategory, setSelectedCategory] = useState(() => categoryFromUrl(searchParams.get("category")));
    const [underlineWidth, setUnderlineWidth] = useState(0);
    const [underlineLeft, setUnderlineLeft] = useState(0);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [moreOpenId, setMoreOpenId] = useState(null);
    const tabsRef = useRef([]);

    const [activeProjectId, setActiveProjectId] = useState(null); // Tracks active project

    useEffect(() => {
        // Extract project ID from the URL
        const id = searchParams.get("id");
        const category = searchParams.get("category");

        setActiveProjectId(id ? Number(id) : null);
        setSelectedCategory(categoryFromUrl(category));
    }, [searchParams]); // ✅ Updates when URL changes

    useEffect(() => {
        // Keep the pill under the active tab (also when the category comes from the URL)
        const defaultIndex = categories.indexOf(selectedCategory);
        if (tabsRef.current[defaultIndex]) {
            const currentTab = tabsRef.current[defaultIndex];
            setUnderlineLeft(currentTab.offsetLeft);
            setUnderlineWidth(currentTab.clientWidth);
        }
    }, [selectedCategory]);

    // On mobile the detail panel covers the whole screen, so opening it adds a history entry:
    // the phone's back button then closes the panel instead of leaving /projects.
    // On desktop (and when switching between projects) the URL is replaced, not stacked.
    const pushedPanelEntry = useRef(false);
    const isMobile = () => window.matchMedia("(max-width: 767px)").matches;

    const handleClose = () => {
        if (pushedPanelEntry.current) {
            window.history.back(); // the popstate listener below closes the panel
            return;
        }
        setActiveProjectId(null); // Close sliding tab
        window.history.replaceState(null, "", `/projects?category=${selectedCategory}`);
    }

    // Back/forward: follow the URL (covers the mobile back button)
    useEffect(() => {
        const onPopState = () => {
            const id = new URLSearchParams(window.location.search).get("id");
            if (!id) pushedPanelEntry.current = false;
            setActiveProjectId(id ? Number(id) : null);
        };
        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, []);

    // Esc closes the detail panel
    useEffect(() => {
        if (!activeProjectId) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") handleClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activeProjectId, selectedCategory]);

    const handleOpen = (id) => {
        const url = `/projects?id=${id}&category=${selectedCategory}`;
        if (!activeProjectId && isMobile()) {
            pushedPanelEntry.current = true;
            window.history.pushState(null, "", url);
        } else {
            window.history.replaceState(null, "", url);
        }
        setActiveProjectId(id);
    };

    // ✅ Find the active project AFTER state updates
    const activeProject = projectData[selectedCategory]?.find((p) => p.id === activeProjectId);
    // Keep the last opened project around so the panel still has content while it slides out
    const lastProjectRef = useRef(null);
    if (activeProject) lastProjectRef.current = activeProject;
    const panelProject = activeProject ?? lastProjectRef.current;
    const panelOpen = Boolean(activeProject);

    // Switch tab: close the panel and write the NEW category to the URL in one step
    // (the pill position follows selectedCategory in the effect above)
    const handleCategoryClick = (category) => {
        pushedPanelEntry.current = false;
        setActiveProjectId(null);
        setSelectedCategory(category);
        window.history.pushState(null, "", `/projects?category=${category}`);
    };

    const projects = projectData[selectedCategory] ?? [];
    const isEmpty = projects.length === 0;

    // Real loading state: wait until every card image/video of this category has loaded
    // (or failed), with a timeout so a slow file never blocks the grid forever.
    const mediaIds = projects.filter((p) => p.image || p.video).map((p) => p.id);
    const [loadedIds, setLoadedIds] = useState(() => new Set());
    const [timedOut, setTimedOut] = useState(false);
    const markLoaded = (id) =>
        setLoadedIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
    const loadedCount = mediaIds.filter((id) => loadedIds.has(id)).length;
    // The masonry column count depends on the window width, which the server doesn't know,
    // so the grid only renders in the browser (the server sends the spinner).
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    // Categories whose media already finished loading during this visit to /projects.
    // Switching back to one of them skips the spinner; leaving the page resets this.
    const loadedCategories = useRef(new Set());
    const waitingForMedia = !isEmpty && !timedOut && loadedCount < mediaIds.length;
    if (mounted && !waitingForMedia) loadedCategories.current.add(selectedCategory);
    const loading = !mounted || (waitingForMedia && !loadedCategories.current.has(selectedCategory));

    useEffect(() => {
        setLoadedIds(new Set());
        setTimedOut(false);
        const timeout = setTimeout(() => setTimedOut(true), MEDIA_TIMEOUT_MS);

        // Only rewrite the URL when the category actually changed, so ?id= deep links survive
        if (new URLSearchParams(window.location.search).get("category") !== selectedCategory) {
            window.history.pushState(null, "", `/projects?category=${selectedCategory}`);
        }

        return () => clearTimeout(timeout);
    }, [selectedCategory]);

    return (
        <div className="flex flex-col justify-center md:items-center mt-4 overflow-x-auto overflow-y-hidden">
            <div className="relative flex flex-col md:flex-row space-y-4 md:space-y-0 mt-6 p-2 rounded-2xl md:rounded-3xl overflow-x-auto">
                <ul className="flex z-10 whitespace-nowrap text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                    {categories.map((category, index) => (
                        <li className="me-2" key={category}>
                            <button
                                ref={(el) => (tabsRef.current[index] = el)}
                                className={`inline-block px-4 py-3 rounded-full transition-all duration-300 ${selectedCategory === category
                                    ? "text-white"
                                    : "hover:text-gray-900 dark:hover:text-white"
                                    }`}
                                onClick={() => {
                                    handleCategoryClick(category);
                                }}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
                {/* Active-tab pill: springs to the new tab with a slight overshoot */}
                <motion.span
                    className="absolute left-0 h-[45px] transform -translate-y-[17px] md:translate-y-[0px] bg-blue-600 rounded-full"
                    initial={false}
                    animate={{ left: underlineLeft, width: underlineWidth }}
                    transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.9 }} // ~3% overshoot
                />
            </div>

            {/* Sliding Tab */}
            <div
                className={`fixed top-0 right-0 w-full sm:w-2/3 md:w-1/3 h-full bg-slate-100 dark:bg-gray-800 shadow-xl z-50 transform transition-transform duration-300 ${panelOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                aria-hidden={!panelOpen}
                inert={!panelOpen}
            >
                {panelProject && (
                    // Fades out together with the slide instead of disappearing at once
                    <div className={`p-10 pt-16 md:pt-12 transition-opacity ${panelOpen ? "opacity-100 duration-200" : "opacity-0 duration-200"}`}>
                        <div
                            className="flex items-center pb-6 space-x-4 text-md font-medium text-slate-700 dark:text-gray-300 hover:text-slate-400 dark:hover:text-white transition-all duration-300"
                            onClick={handleClose}
                        >
                            <FaArrowLeftLong />
                            <a>Back to Project</a>
                            <kbd className="hidden md:inline-block px-1.5 py-1 text-xs pb-[5px] mt-[2px] font-sans font-semibold leading-none text-slate-500 dark:text-gray-400 border border-slate-300 dark:border-gray-600 rounded-md">
                                esc
                            </kbd>
                        </div>
                        {/* Opening, closing or switching project: old rows fade out, new rows stagger in */}
                        <AnimatePresence mode="wait">
                        {panelOpen && (
                        <motion.div
                            key={panelProject.id}
                            variants={panelContent}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                        >
                        <motion.h3 variants={panelRow} className="text-3xl text-slate-800 dark:text-white font-bold mb-3">
                            {panelProject.title}
                        </motion.h3>

                        {panelProject.tags ? (
                            <motion.div variants={panelRow} className="flex flex-wrap justify-start gap-2 mb-4">
                                {panelProject.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-[4px] text-sm font-semibold text-slate-500 dark:text-white bg-slate-200 dark:bg-gray-700 rounded-xl">
                                        {tag}
                                    </span>
                                ))}
                            </motion.div>
                        ) : null}

                        <motion.p variants={panelRow} className="text-sm text-slate-800 dark:text-white text-justify">
                            {panelProject.description}
                        </motion.p>

                        {panelProject.team ? (
                            <motion.div variants={panelRow}>
                                <div className="border border-slate-300 dark:border-gray-600 mt-4">
                                </div>
                                <h3 className="text-xl font-bold mt-4 mb-2">The Team</h3>
                                <p className="text-sm text-slate-700 dark:text-white rounded-xl">
                                    {panelProject.team.join(", ")}
                                </p>
                            </motion.div>
                        ) : null}

                        {linkButtons.filter(({ key }) => panelProject[key]).map(({ key, label, icon }) => (
                            <motion.a key={key}
                                variants={panelRow}
                                className="block"
                                href={panelProject[key]}
                                target="_blank"
                                rel="noopener noreferrer">
                                <div className="flex flex-row justify-center items-center p-3 mt-6 font-bold w-full bg-slate-200 dark:bg-slate-700 rounded-xl border-2 border-slate-400 dark:border-slate-500 hover:bg-slate-300 dark:hover:bg-bluedefault transition-all duration-200 space-x-4">
                                    <div className="flex justify-center items-center">
                                        {icon}
                                    </div>
                                    <p className="flex items-center justify-center text-center text-md md:text-lg">
                                        {label}
                                    </p>
                                </div>
                            </motion.a>
                        ))}
                        </motion.div>
                        )}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            {/* Content area displaying the project cards */}
            <div className="mt-4">
                {isEmpty ? (
                    <motion.div
                        key={selectedCategory} // Triggers reanimation when category changes
                        initial={{ opacity: 0, y: 20, scale: 0.95 }} // Initial state: hidden and slightly down
                        animate={{ opacity: 1, y: 0, scale: 1 }} // Final state: fully visible and in normal position
                        exit={{ opacity: 0, y: -50 }} // Exit state: hidden and slightly up
                        transition={transition}
                    >
                        <div className="flex flex-col max-w-sm md:max-w-xl items-center justify-start h-80 text-center ">
                            <div className="w-[220px] h-[150px] justify-center items-center">
                                <DotLottieReact
                                    src="https://lottie.host/2b79a098-36b1-4809-9cbb-b80d916a0c0c/UotKwvW0ws.lottie"
                                    loop
                                    autoplay
                                />
                            </div>
                            <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">Coming soon!</h1>
                            <p className="text-md md:text-lg text-slate-600 dark:text-slate-400">
                                The projects are chillin somewhere on my hard drive. I just need to stop procrastinating and upload them 😅 Check back soon!
                            </p>
                        </div>

                    </motion.div>
                ) : (
                    // Fixed width on desktop: the masonry grid has no intrinsic width inside the centered flex column
                    <div className="relative min-h-[400px] w-full md:w-[750px]">
                    {loading && (
                        <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center gap-3 pt-16">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-slate-400"></div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                                {loadedCount} / {mediaIds.length}
                            </p>
                        </div>
                    )}
                    {/* The grid is mounted (invisible) while loading so its images/videos actually download */}
                    {mounted && (
                    <motion.div
                        key={selectedCategory}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: loading ? 0 : 1 }}
                        transition={{ duration: 0.3 }}
                        aria-busy={loading}
                    >
                        <ResponsiveMasonry
                            columnsCountBreakPoints={{ 350: 1, 750: 2 }}
                        >
                            <Masonry gutter="10px">
                                {projects.map((project, index) => (
                                    <RevealCard
                                        key={project.id}
                                        ready={!loading}
                                        delay={(index % 2) * 0.08}
                                        className="relative w-full cursor-pointer"
                                        onClick={() => handleOpen(project.id)}
                                    >
                                        <div className="relative flex-1">
                                            {project.video ? (
                                                <video
                                                    width="400"
                                                    height="400"
                                                    preload="auto"
                                                    autoPlay
                                                    muted
                                                    loop
                                                    playsInline
                                                    className="rounded-xl"
                                                    // already buffered (e.g. from cache) before the listener attached
                                                    ref={(el) => { if (el && el.readyState >= 2) markLoaded(project.id); }}
                                                    onLoadedData={() => markLoaded(project.id)}
                                                    onError={() => markLoaded(project.id)}
                                                >
                                                    <source src={`/videos/${project.video}`} type="video/mp4" />
                                                    Your browser does not support the video tag.
                                                </video>
                                            ) : !project.image ? (
                                                // Placeholder until the card image is added to public/
                                                <div className="w-full aspect-[16/9] rounded-xl bg-gradient-to-br from-blue-700 via-slate-700 to-[#292F44]" />
                                            ) : (
                                                <Image
                                                    src={project.image}
                                                    alt={project.title}
                                                    quality={20}
                                                    priority={project.isFeatured}
                                                    // eager: the grid is hidden until every card has loaded,
                                                    // so lazy images below the fold would never start
                                                    loading={project.isFeatured ? undefined : "eager"}
                                                    onLoad={() => markLoaded(project.id)}
                                                    onError={() => markLoaded(project.id)}
                                                    layout="responsive" // Makes the image responsive to container width
                                                    width={1000} // Adjust this to fit the general size you want
                                                    height={300} // Adjust this based on the aspect ratio of your images
                                                    className="rounded-xl object-cover" // Ensures the image covers the area without distortion
                                                />
                                            )}

                                            {/* Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#292F44] to-60% rounded-xl flex flex-col justify-end p-4">
                                                <h3 className="text-2xl font-semibold text-white pb-1">{project.title}</h3>
                                                {/* <p className="text-md text-gray-300 mb-2">{project.description}</p> */}
                                                {project.story ? (
                                                    <Link href={`/projects/${project.id}`} className="flex items-center gap-2 space-x-1 text-blue-300 text-md font-bold">
                                                        <span>The Story</span>
                                                        <FaArrowRightLong className="mt-[3px]" />
                                                    </Link>
                                                ) : (
                                                    <div
                                                        className="flex items-center gap-2 space-x-1 text-blue-300 text-md font-bold cursor-pointer"
                                                        onClick={() => handleOpen(project.id)}
                                                    >
                                                        <p>More</p>
                                                        <FaArrowRightLong className="mt-[3px]" />
                                                    </div>
                                                )
                                                }
                                            </div>
                                        </div>
                                    </RevealCard>
                                ))}
                            </Masonry>
                        </ResponsiveMasonry>

                    </motion.div>
                    )}
                    </div>
                )}

            </div>
        </div>
    );
};

function CategorySelectorMain() {
    return (
        // You could have a loading skeleton as the `fallback` too
        <Suspense>
            <CategorySelector />
        </Suspense>
    )
}

export default CategorySelectorMain;
