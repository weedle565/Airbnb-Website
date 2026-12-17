import MenuComponent from "../general/MenuComponent.jsx";
import ExteriorComponent from "../single-usage/ExteriorComponent";
import InteriorComponent from "../single-usage/InteriorComponent";
import InformationGridComponent from "../general/InformationGridComponent";
import {WeatherComponent} from "../single-usage/WeatherComponent";
import FooterComponent from "../general/FooterComponent.jsx";

export default function LandingPage() {

    return (
        // @todo Find a nicer background colour
        <div className='w-screen min-h-screen bg-[#FCE2B8] flex flex-col items-center overflow-x-hidden'>
            <div className="w-full px-6 pt-6 ">
                <MenuComponent/>

                { /* @todo add a better image and add a text overlay of the places name */}
                <div className='flex mt-[3vh] justify-center'>

                    <img src='/assets/logo.png' alt='test' className='pt-4 w-[80%] max-h-[80vh] shrink-0 object-contain rounded-lg'/>

                </div>
            </div>

            {/*
                * This div is for the two divs containing the interior and exterior images and its related text
            */}
            <div className='w-full flex flex-col items-center gap-6 mt-[6vh] mb-[10vh]'>

                <div className='flex justify-center items-start gap-16 w-full px-6'>

                    <InteriorComponent/>

                    <ExteriorComponent/>

                </div>
            </div>

            <div className='w-[150vh] h-[1vh] bg-[#F0CC9C]'/>

            {/* This is the grid containing impressive information related to the property */}
            <div className="w-full max-w-5xl px-6 shrink-0 grid grid-flow-col grid-rows-2 items-start gap-6 mt-[6vh] mb-[12vh]">
                <InformationGridComponent text='text' title='Beautiful Spacious Space' image='house' />
                <InformationGridComponent text='text2' title='Great Entertainment Room' image='games' />
                <InformationGridComponent text='text3' title='Three Ensuite Bathrooms' image='bathroom'/>
                <InformationGridComponent text='text4' title='Beautiful Large Garden' image='tree-mono'/>
                <InformationGridComponent text='text5' title='Incredible Location' image='pin'/>
                <InformationGridComponent text='text6' title='Restaurant Level Kitchen' image='kitchen'/>
            </div>

            <div className='w-[150vh] h-[1vh] bg-[#F0CC9C]'/>

            {/* This is the video div, very empty, it is automatically muted and will not show video controls. */}
            <div className='w-[80%] h-auto mt-[6vh] mb-[10vh]'>
                <video src='/assets/video/video.mp4' className='rounded-lg' muted autoPlay controls preload="metadata"/>
            </div>

            <div className='w-[80%] h-auto mt-[4vh] mb-[10vh]'>
                <WeatherComponent/>
            </div>

            <div className='w-[80%] h-auto mt-[4vh] mb-[10vh] flex flex-col items-center justify-center gap-4'>
                <h1 className='text-5xl sm:text-6xl font-normal tracking-tight text-[#2b2623]'>Experience Tranquillity</h1>
                <button onClick={() => alert("Booking clicked")} className='bg-transparent text-black w-[25vh] h-[8vh] hover:border-2 hover:font-bold rounded-xs border border-black rounded-lg relative'>
                    Book Now
                </button>
            </div>

            {/* Footer - I wrote this before moving it but am keeping the comment :)*/}
            <FooterComponent/>

        </div>

    )

}