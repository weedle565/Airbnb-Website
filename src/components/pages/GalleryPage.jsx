import MenuComponent from "../general/MenuComponent.jsx";
import FooterComponent from "../general/FooterComponent.jsx";
import CollageComponent from "../single-usage/CollageComponent";

import GalleryComponent from "../general/GalleryComponent.jsx";
import FadeInOnScroll from "../transitions/FadeTransition";
import DividingLine from "../general/DividingLine";
import {Link} from "react-router-dom";

const GALLERY_IMAGE_LIST = [
    {
        tall: "/assets/images/image14.webp",
        tallTop: "/assets/images/image3.webp",
        tallBottom: "/assets/images/image6.webp",
        tallR: "/assets/images/image7.webp"
    },
    {
        tall: "/assets/images/image18.webp",
        tallTop: "/assets/images/image11.webp",
        tallBottom: "/assets/images/image10.webp",
        tallR: "/assets/images/image15.webp"
    },
    {
        tall: "/assets/images/image9.webp",
        tallTop: "/assets/images/image19.webp",
        tallBottom: "/assets/images/image1.webp",
        tallR: "/assets/images/image21.webp"
    },
    {
        tall: "/assets/images/image1.webp",
        tallTop: "/assets/images/image23.webp",
        tallBottom: "/assets/images/image22.webp",
        tallR: "/assets/images/image24.webp"
    }

]
export default function GalleryPage() {
    return (
        <div className="w-full min-h-screen bg-[#FCE2B8] flex flex-col items-center">
            <div className="w-full px-6 pt-6">
                <MenuComponent />
            </div>

            <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">

                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">

                    <div className="w-full flex flex-col items-center justify-center text-center gap-4">

                        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-normal tracking-tight text-[#2b2623]">
                            Gallery
                        </h1>

                        <p className="text-base sm:text-xl italic text-[#4a3f35] max-w-md leading-relaxed">
                            Explore the beautiful interiors and peaceful surroundings of the property.
                        </p>

                        <Link to="/" className="inline-flex items-center justify-center
                                                min-h-12 px-8 py-3
                                                border border-[#2b2623]
                                                rounded-lg
                                                text-base sm:text-lg italic
                                                text-[#4a3f35]
                                                hover:bg-[#2b2623]
                                                hover:text-white
                                            ">
                            Book Now
                        </Link>

                    </div>

                    <div className="w-full min-w-0">
                        <CollageComponent />
                    </div>

                </div>

            </div>

            <DividingLine/>

            <FadeInOnScroll className="w-full h-auto mt-[6vh] mb-[10vh] flex flex-col items-center justify-center gap-4">
                <span className="text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]">Bedrooms</span>
                <span className="text-lg sm:text-xl italic text-[#4a3f35] max-w-md">The perfect place to rest</span>
                <GalleryComponent set={GALLERY_IMAGE_LIST[0]} />
            </FadeInOnScroll>

            <FadeInOnScroll className="w-full h-auto mt-[10vh] mb-[6vh] flex flex-col items-center justify-center gap-4">
                <span className="text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]">Living Spaces</span>
                <span className="text-lg sm:text-xl italic text-[#4a3f35] max-w-md">The perfect place to relax</span>
                <GalleryComponent set={GALLERY_IMAGE_LIST[1]} />
            </FadeInOnScroll>

            <FadeInOnScroll className="w-full h-auto mt-[10vh] mb-[6vh] flex flex-col items-center justify-center gap-4">
                <span className="text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]">The Peaceful Garden</span>
                <span className="text-lg sm:text-xl italic text-[#4a3f35] max-w-md">The perfect place to unwind</span>
                <GalleryComponent set={GALLERY_IMAGE_LIST[2]} />
                <DividingLine/>
                <GalleryComponent set={GALLERY_IMAGE_LIST[3]} />
            </FadeInOnScroll>


            <FadeInOnScroll className="w-full">
                <FooterComponent />
            </FadeInOnScroll>
        </div>
    );
}
