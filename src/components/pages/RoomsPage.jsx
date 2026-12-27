import MenuComponent from "../general/MenuComponent.jsx";
import FooterComponent from "../general/FooterComponent.jsx";
import InformationGridComponent from "../general/InformationGridComponent.jsx";
import DownwardsGridsComponent from "../single-usage/DownwardsGridComponent";
import FeatureListComponent from "../general/FeatureListComponent";
import FadeInOnScroll from "../transitions/FadeTransition";
import DividingLine from "../general/DividingLine";
import AreaInformationComponent from "../general/AreaInformationComponent";
import {useEffect, useState} from "react";
import * as arrays from "../arrays.js";
import FullScreenImageComponentWithoutWeirdLists from "../single-usage/FullScreenImageComponentWithoutWeirdLists";
import {propertyFeatures} from "../arrays.js";

export default function RoomsPage() {

    const [selectedImage, setSelectedImage] = useState(null);
    const [set, setSet] = useState(null);

    const setCorrectly = (image, newSet) => {
        const index = Array.isArray(newSet)
            ? newSet.findIndex((item) => item === image || item?.id === image || item?.src?.includes(image))
            : Object.keys(newSet).indexOf(image);

        setSet(newSet);
        setSelectedImage(index >= 0 ? index : 0);

    }

    // Handle fullscreen image keyboard interaction
    useEffect(() => {

        if (selectedImage === null) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setSelectedImage(null);
                setSet(null);
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };

    }, [selectedImage, set]);

    return (
        <div className='w-full min-h-screen bg-[#FCE2B8] flex flex-col items-center overflow-x-clip'>
            <FadeInOnScroll className="w-full px-6 pt-6 ">
                <MenuComponent/>
            </FadeInOnScroll>

            <FadeInOnScroll className='relative flex mt-[3vh] justify-center pt-4'>

                <img src='/assets/images/image17.webp' alt='Wine in front of the lit fireplace' loading='eager' className=' w-[120vh] h-auto shrink-0 object-contain rounded-lg'/>
                <div className='absolute inset-0 text-center flex items-center justify-center'>
                    <h1 className='hidden sm:inline  absolute top-[20vh] sm:text-5xl font-normal tracking-tight text-[#FFEFC4] z-10'>Peace in the<br/>Heart of Burradoo</h1>
                    <span className='hidden sm:flex absolute bottom-[2vh] flex-row items-center gap-2 text-lg sm:text-xl italic text-[#FFFBF2] max-w-md'>
                        <img src='/assets/svg/guests.svg' alt='' aria-hidden='true' className='w-5 h-5'/> 8 Guests
                        <img src='/assets/svg/bed-mono.svg' alt='' aria-hidden='true' className='w-5 h-5'/> 4 Bedrooms
                        <img src='/assets/svg/bathroom-mono.svg' alt='' aria-hidden='true' className='w-5 h-5'/> 4 Bathrooms
                    </span>
                </div>
            </FadeInOnScroll>

            <span className='flex sm:hidden w-full max-w-6xl px-4 mt-4 items-center justify-center flex-wrap gap-x-4 gap-y-2 text-lg italic text-[#3A2E25]'>
                <span className='flex items-center gap-1.5'>
                    <img src='/assets/svg/guests-black.svg' alt='' aria-hidden='true' className='w-5 h-5' />
                    8 Guests
                </span>
                <span className='flex items-center gap-1.5'>
                    <img src='/assets/svg/bed-black.svg' alt='' aria-hidden='true' className='w-5 h-5' />
                    4 Bedrooms
                </span>
                <span className='flex items-center gap-1.5'>
                    <img src='/assets/svg/bathroom.svg' alt='' aria-hidden='true' className='w-5 h-5' />
                    4 Bathrooms
                </span>
            </span>

            <DividingLine/>

            <FadeInOnScroll className="w-full max-w-6xl mx-auto px-6 py-14 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start md:items-center xl:items-start gap-8">
                {propertyFeatures.map((feature) => (
                    <InformationGridComponent
                        key={feature.title}
                        {...feature}
                    />
                ))}
            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10 lg:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
                <div className="min-w-0 aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:h-[520px] xl:h-[560px] overflow-hidden rounded-2xl">
                    <img
                        src="/assets/images/image18.webp"
                        alt="Spacious property interior"
                        className="h-full w-full object-cover"
                        loading="lazy"
                    />
                </div>

                <div className="min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 md:gap-6 lg:gap-3 lg:h-[520px] xl:h-[560px]">
                    <div className="min-h-0 min-w-0 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-2xl">
                        <img
                            src="/assets/images/image15.webp"
                            alt="Property interior"
                            className="h-full w-full object-cover"
                            loading="lazy"
                        />
                    </div>

                    <div className="min-h-0 min-w-0 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-2xl">
                        <img
                            src="/assets/images/image16.webp"
                            alt="Property interior"
                            className="h-full w-full object-cover"
                            loading="lazy"
                        />
                    </div>
                </div>
            </FadeInOnScroll>

            <FadeInOnScroll className='w-full pl-5 max-w-6xl flex flex-col gap-4 items-start justify-start pt-2 pb-5'>
                <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>The Heart of the House</h1>
                <p className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md pb-[15px]' >An open space with easy access to the <br/>outdoors, perfect for anyone and everyone</p>
            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className="w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 pb-8">
                <DownwardsGridsComponent image='/assets/images/image13.webp' onClick={() => setCorrectly('image13', arrays.gridImages)} title='Kitchen' subs='Perfect equipped kitchen'/>
                <DownwardsGridsComponent image='/assets/images/image10.webp' onClick={() => setCorrectly('image10', arrays.gridImages)} title='Living Space' subs='The perfect relaxation spot' />
                <DownwardsGridsComponent image='/assets/images/image11.webp' onClick={() => setCorrectly('image11', arrays.gridImages)} title='Dining' subs='Perfect for feasting' />

            </FadeInOnScroll>

            <DividingLine/>

            <AreaInformationComponent features={arrays.bedRoomFeatures} onImageClick={(img) => setCorrectly(img, arrays.roomImages)}
                                      title='Guest Rooms' alt='Guest room images' primaryText='Designed for maximum calm and comfort'
                                      secondaryText='Calm, private rooms featuring ensuite bathrooms and blackout blinds, wake up with a perfect view of nature in our beautifully laid out rooms'
                                      image1='image20' image2='image7' image3='image3' className='pb-8'/>

            <DividingLine/>

            <AreaInformationComponent features={arrays.gardenFeatures} onImageClick={(img) => setCorrectly(img, arrays.gardenImages)} title='Garden' alt='Garden images' primaryText='Landscaped for maximum calm and enjoyment'
                                      secondaryText='Calm, private exterior featuring beautiful fireplaces, perfectly landscaped walkways and a well equipped games room, watch the sunset and stars from our superb garden'
                                      image1='image23' image2='image1' image3='image19'/>


            <FadeInOnScroll className='flex flex-col items-center justify-center mt-[3vh] gap-4 pt-4'>
                <h1 className='text-4xl sm:text-5xl font-normal tracking-tight text-[#2b2623]'>Floor Plan</h1>
                <img src='/assets/images/floorplan.png'  alt='Floorplan of the property' className='w-[120vh] h-auto rounded-lg'/>
            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className='flex flex-col items-center justify-center mt-[3vh] gap-4 pt-4'>
                <h1 className='text-2xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Everything you need to know!</h1>
            </FadeInOnScroll>

            <FadeInOnScroll className="w-full max-w-5xl px-6 mt-[3vh] mb-[6vh] pt-4 flex flex-col md:flex-row gap-12">
                <div className="flex-1 border-l-[5px] border-[#F0CC9C] pl-6 flex flex-col gap-2">
                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Essentials</h1>
                    <FeatureListComponent items={arrays.essentialsFeatures}/>
                    <div className='h-[3vh]'/>

                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Leisure</h1>
                    <FeatureListComponent items={arrays.activityFeatures}/>
                </div>

                <div className="flex-1 border-l-[5px] border-[#F0CC9C] pl-6 flex flex-col gap-2">
                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Rest</h1>
                    <FeatureListComponent items={arrays.roomFeatures}/>
                    <div className='h-[3vh]'/>

                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Kitchen</h1>
                    <FeatureListComponent items={arrays.kitchenFeatures}/>
                </div>

            </FadeInOnScroll>

            <FooterComponent/>

            {selectedImage !== null && (
                <FullScreenImageComponentWithoutWeirdLists imageList={set} id={selectedImage} onClose={() => setSelectedImage(null)}/>
            )}
        </div>
    )
}