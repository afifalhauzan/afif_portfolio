"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import ReactSwipe from "react-swipe";

// One experience: text on the left, an auto-advancing photo carousel on the right
// (stacked, photos first, on mobile). Data comes from ../experienceData.js.
export default function ExperienceCard({ org, role, period, description, images, interval = 4000, delay = 0 }) {
    const swipeRef = useRef(null);

    useEffect(() => {
        if (images.length < 2) return;
        let timer;
        const start = setTimeout(() => {
            timer = setInterval(() => swipeRef.current?.next(), interval);
        }, delay);
        return () => {
            clearTimeout(start);
            clearInterval(timer);
        };
    }, [images.length, interval, delay]);

    return (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mt-4 md:mt-0">
            {/* Image Section */}
            <div className="w-full overflow-x-hidden relative order-1 md:order-2">
                <ReactSwipe className="carousel" swipeOptions={{ continuous: true }} ref={swipeRef}>
                    {images.map((img, i) => (
                        <div key={img.src} className="flex justify-center items-center py-2">
                            <div className="flex-shrink-0 shadow-lg">
                                <Image
                                    src={img.src}
                                    width={img.width}
                                    height={img.height}
                                    quality={90}
                                    alt={`${org} — photo ${i + 1}`}
                                    className="rounded-xl"
                                />
                            </div>
                        </div>
                    ))}
                </ReactSwipe>
            </div>

            {/* Text Section */}
            <div className="flex items-center justify-center max-w-lg order-2 md:order-1">
                <div className="w-full p-4 text-left text-slate-700 dark:text-slate-200 md:mr-16">
                    <h3 className="text-2xl font-bold">{org}</h3>
                    <div className="flex space-x-3 mb-2">
                        <h3 className="text-lg">{role}</h3>
                        <h3 className="text-lg text-slate-400 mb-2">({period})</h3>
                    </div>
                    <p className="text-md text-slate-600 dark:text-slate-300 text-justify">{description}</p>
                </div>
            </div>
        </div>
    );
}
