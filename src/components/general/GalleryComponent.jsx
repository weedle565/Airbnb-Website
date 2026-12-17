import {useEffect, useState} from "react";
import FullScreenImageComponent from "../single-usage/FullScreenImageComponent";

export default function GalleryComponent({ set }) {
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        if (!selectedImage) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") setSelectedImage(null);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedImage]);

    const openImage = (id) => {
        setSelectedImage(id);
        console.log(selectedImage);
    }

    return (
        <div className='flex flex-row items-center justify-start gap-2'>

            <div className="overflow-hidden rounded-[28px] bg-[#ebe4de] shadow-sm aspect-[3/4] w-full max-w-sm">
                <img src={`${set.tall}`} alt="Gallery photo 12" decoding="async"
                     onClick={() => openImage('tall')}
                     className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-105"/>
            </div>

            <div className='flex flex-col items-center justify-center gap-1'>
                <div className="overflow-hidden rounded-[28px] bg-[#ebe4de] shadow-sm aspect-[3/2] w-full max-w-sm ">
                    <img src={`${set.tallTop}`} alt="Gallery photo 12" decoding="async"
                         onClick={() => openImage('tallTop')}
                         className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-105"/>
                </div>

                <div className="overflow-hidden rounded-[28px] bg-[#ebe4de] shadow-sm aspect-[3/2] w-full max-w-sm ">
                    <img src={`${set.tallBottom}`} alt="Gallery photo 12" decoding="async"
                         onClick={() => openImage('tallBottom')}
                         className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-105"/>
                </div>

            </div>

            <div className="overflow-hidden rounded-[28px] bg-[#ebe4de] shadow-sm aspect-[3/4] w-full max-w-sm">
                <img src={`${set.tallR}`} alt="Gallery photo 12" decoding="async"
                     onClick={() => openImage('tallR')}
                     className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-105"/>
            </div>

            { selectedImage !== null && (
                <FullScreenImageComponent imageList={set} id={selectedImage} onClose={() => setSelectedImage(null)}/>
            )}
        </div>
    )
}