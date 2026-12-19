
import { useEffect, useState } from "react";
import FullScreenImageComponent from "../single-usage/FullScreenImageComponent";

function GalleryImage({ src, alt, onClick, aspectRatio }) {

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={`View larger image: ${alt}`}
            className={`
                group overflow-hidden w-full
                rounded-[28px] bg-[#ebe4de]
                shadow-sm ${aspectRatio}
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#2b2623]
            `}
        >
            <img
                src={src}
                alt={alt}
                decoding="async"
                loading="eager"
                className="
                    h-full w-full object-cover object-center
                    transition-transform duration-500 ease-out
                    group-hover:scale-105
                    motion-reduce:transition-none
                "
            />
        </button>
    );
}


export default function GalleryComponent({ set }) {

    const [selectedImage, setSelectedImage] = useState(null);

    // Handle fullscreen image keyboard interaction
    useEffect(() => {

        if (selectedImage === null) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setSelectedImage(null);
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };

    }, [selectedImage]);


    return (
        <div className="w-full flex flex-row items-center justify-start gap-2">

            <GalleryImage src={set.tall} alt="Description of the main photograph" aspectRatio="aspect-[3/4]" onClick={() => setSelectedImage("tall")}/>

            <div className="flex flex-col items-center justify-center gap-1 w-full">

                <GalleryImage
                    src={set.tallTop}
                    alt="Description of the upper photograph"
                    aspectRatio="aspect-[3/2]"
                    onClick={() => setSelectedImage("tallTop")}
                />

                <GalleryImage
                    src={set.tallBottom}
                    alt="Description of the lower photograph"
                    aspectRatio="aspect-[3/2]"
                    onClick={() => setSelectedImage("tallBottom")}
                />

            </div>

            {/* Right image */}
            <GalleryImage src={set.tallR} alt="Description of the right photograph" aspectRatio="aspect-[3/4]" onClick={() => setSelectedImage("tallR")}/>

            {/* Fullscreen image viewer */}
            {selectedImage !== null && (
                <FullScreenImageComponent imageList={set} id={selectedImage} onClose={() => setSelectedImage(null)}/>
            )}

        </div>
    );
}
