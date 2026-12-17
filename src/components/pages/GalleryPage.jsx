import MenuComponent from "../general/MenuComponent.jsx";
import FooterComponent from "../general/FooterComponent.jsx";
import CollageComponent from "../single-usage/CollageComponent";

import GalleryComponent from "../general/GalleryComponent.jsx";

const GALLERY_IMAGE_LIST = [
    {
        tall: "/assets/images/image14.webp",
        tallTop: "/assets/images/image3.webp",
        tallBottom: "/assets/images/image6.webp",
        tallR: "/assets/images/image7.webp"
    },
    {
        tall: "/assets/images/image18.webp",
        tallTop: "/assets/images/image3.webp",
        tallBottom: "/assets/images/image6.webp",
        tallR: "/assets/images/image15.webp"
    },
    {
        tall: "/assets/images/image9.webp",
        tallTop: "/assets/images/image19.webp",
        tallBottom: "/assets/images/image1.webp",
        tallR: "/assets/images/image21.webp"
    }

]

export default function GalleryPage() {

    return (
        <div className="w-screen min-h-screen bg-[#FCE2B8] flex flex-col items-center overflow-x-hidden">
            <div className="w-full px-6 pt-6">
                <MenuComponent />
            </div>

            <div className='w-[100%] h-auto mt-[6vh] mb-[10vh] flex flex-row'>
                <div className=' w-[80%] flex flex-col items-center justify-center gap-3'>
                    <span className='text-8xl font-normal tracking-tight text-[#2b2623]'>Gallery</span>
                    <span className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>Potentially add text here?</span>

                    <button onClick={() => alert("Booking clicked")} className='bg-transparent text-lg sm:text-xl italic text-[#4a3f35]  w-[25vh] h-[8vh] hover:border-2 hover:font-bold rounded-xs border border-black rounded-lg relative'>
                        Book Now
                    </button>
                </div>

                <CollageComponent />
            </div>

            <div className='w-[150vh] h-[1vh] bg-[#F0CC9C]'/>

            <div className='w-[100%] h-auto mt-[6vh] mb-[10vh] flex flex-col items-center justify-center gap-4'>
                <span className='text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]'>Bedrooms</span>
                <span className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>The perfect place to rest</span>
            </div>

            <GalleryComponent set={GALLERY_IMAGE_LIST[0]}/>

            <div className='w-[100%] h-auto mt-[10vh] mb-[6vh] flex flex-col items-center justify-center gap-4'>
                <span className='text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]'>Living Spaces</span>
                <span className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>The perfect place to relax</span>
            </div>

            <GalleryComponent set={GALLERY_IMAGE_LIST[1]}/>

            <div className='w-[100%] h-auto mt-[10vh] mb-[6vh] flex flex-col items-center justify-center gap-4'>
                <span className='text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]'>The Peaceful Garden</span>
                <span className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>The perfect place to unwind</span>
            </div>

            <GalleryComponent set={GALLERY_IMAGE_LIST[2]}/>

            <div className='h-[2vh] w-screen'/>
            <FooterComponent />
        </div>
    );
}