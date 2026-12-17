import { useState } from "react";

export const IMAGES = [
    {
        id: 1,
        src: "/assets/images/image12.webp",
        alt: "Gallery photo 1",
        objectPosition: "center",
    },
    {
        id: 2,
        src: "/assets/images/image18.webp",
        alt: "Gallery photo 2",
        objectPosition: "center",
    },
    {
        id: 3,
        src: "/assets/images/image17.webp",
        alt: "Gallery photo 3",
        objectPosition: "center",
    },
];

export function CollageCard({ image, className, onClick }) {
    return (
        <div onClick={onClick}
            className={`overflow-hidden rounded-[28px] bg-[#ebe4de] shadow-sm transition-transform duration-300 hover:scale-[1.02] cursor-pointer ${className}`}>
            <img src={image.src} alt={image.alt} decoding="async" style={{ objectPosition: image.objectPosition }}
                className="h-full w-full object-cover"/>
        </div>
    );
}

export default function CollageComponent() {
    const [activeFront, setActiveFront] = useState(1);

    return (
        <section className="w-full flex flex-col lg:flex-row items-center justify-center lg:justify-end lg:pr-12">
            <div className="relative w-full max-w-6xl h-[560px] sm:h-[660px]">
                <CollageCard image={IMAGES[0]} onClick={() => setActiveFront(0)}
                    className={`absolute top-1 left-[2%] sm:left-[8%] w-[58%] sm:w-[43%] h-[66%] sm:h-[70%]
                                border-[6px] border-[#faf5f2] ${activeFront === 0 ? "z-30" : "z-10"}`}
                />

                <CollageCard image={IMAGES[1]} onClick={() => setActiveFront(1)}
                    className={`absolute top-[18%] right-0 sm:right-[2%] w-[60%] sm:w-[49%] h-[58%] sm:h-[62%]
                                border-[6px] border-[#faf5f2] ${activeFront === 1 ? "z-30" : "z-20"}`}
                />

                <CollageCard image={IMAGES[2]} onClick={() => setActiveFront(2)}
                    className={`absolute bottom-1 left-[16%] sm:left-[24%] w-[62%] sm:w-[45%] h-[50%] sm:h-[54%]
                                border-[6px] border-[#faf5f2] ${activeFront === 2 ? "z-30" : "z-20"}`}
                />
            </div>
        </section>
    );
}