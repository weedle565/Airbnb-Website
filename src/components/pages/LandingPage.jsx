import MenuComponent from "../general/MenuComponent.jsx";
import ExteriorComponent from "../single-usage/ExteriorComponent";
import InteriorComponent from "../single-usage/InteriorComponent";
import InformationGridComponent from "../general/InformationGridComponent";
import {WeatherComponent} from "../single-usage/WeatherComponent";
import FooterComponent from "../general/FooterComponent.jsx";
import FadeInOnScroll from "../transitions/FadeTransition";
import DividingLine from "../general/DividingLine";

export const propertyFeatures = [
    {
        title: "Beautiful Spacious Space",
        text: "text",
        image: "house"
    },
    {
        title: "Great Entertainment Room",
        text: "text2",
        image: "games"
    },
    {
        title: "Three Ensuite Bathrooms",
        text: "text3",
        image: "bathroom"
    },
    {
        title: "Beautiful Large Garden",
        text: "text4",
        image: "tree-mono"
    },
    {
        title: "Incredible Location",
        text: "text5",
        image: "pin"
    },
    {
        title: "Restaurant Level Kitchen",
        text: "text6",
        image: "kitchen"
    }
];

export default function LandingPage() {

    return (
        <div className="min-h-screen w-full bg-[#FCE2B8] flex flex-col items-center overflow-x-clip">
            <FadeInOnScroll className="w-full px-6 pt-6 ">
                <MenuComponent/>

                { /* @todo add a better image and add a text overlay of the places name */}
                <div className='flex mt-[3vh] justify-center'>

                    <img src='/assets/logo.png' alt='Property Logo' className="w-full max-h-[80vh] object-contain rounded-[28px]" loading="eager"/>

                </div>
            </FadeInOnScroll>

            {/*
                * This div is for the two divs containing the interior and exterior images and its related text
                     <FadeInOnScroll className='w-full flex flex-col items-center gap-6 mt-[6vh] mb-[10vh]'>

                <div className='flex justify-center items-start gap-16 w-full px-6'>
            */}
            <FadeInOnScroll className="w-full px-6 py-14 md:py-20">

                <section className="flex flex-col md:flex-row justify-center items-stretch gap-8 md:gap-14 w-full" aria-label="Information on the interior and exterior of the property">
                    <InteriorComponent/>
                    <ExteriorComponent/>
                </section>
            </FadeInOnScroll>

            <DividingLine/>

            {/* This is the grid containing impressive information related to the property */}
            <FadeInOnScroll className="w-full max-w-6xl px-6 py-14 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start md:items-center xl:items-start gap-8">
                {propertyFeatures.map((feature) => (
                    <InformationGridComponent
                        key={feature.title}
                        {...feature}
                    />
                ))}
            </FadeInOnScroll>

            <DividingLine/>

            {/* This is the video div, very empty, it is automatically muted and will not show video controls. */}
            <video
                className="w-full aspect-video object-cover rounded-[28px]"
                muted
                autoPlay
                loop
                playsInline
                controls
                preload="metadata"
                poster="/assets/images/image15.webp"
            >
                <source src="/assets/video/video.mp4" type="video/mp4" />
                Your browser does not support the video element.
            </video>

            <FadeInOnScroll className="w-full max-w-6xl px-6 pb-14 md:pb-20 py-14 md:py-20">
                <WeatherComponent/>
            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className='w-full max-w-6xl px-6 py-14 md:py-20 flex flex-col items-center justify-center text-center gap-6'>
                <h1 className='text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]'>Experience Tranquillity</h1>
                <button
                    type="button"
                    onClick={() => alert("Booking clicked")}
                    className="
        min-h-12 min-w-40 px-8 py-3
        border border-black rounded-full
        text-black bg-transparent
        transition-all duration-200
        hover:bg-black hover:text-white
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-black
    "
                >
                    Book Now
                </button>
            </FadeInOnScroll>

            {/* Footer - I wrote this before moving it but am keeping the comment :)*/}
            <FooterComponent/>

        </div>

    )

}