import MenuComponent from "../general/MenuComponent.jsx";
import FooterComponent from "../general/FooterComponent.jsx";
import InformationGridComponent from "../general/InformationGridComponent.jsx";
import DownwardsGridsComponent from "../single-usage/DownwardsGridComponent";
import FeatureListComponent from "../general/FeatureListComponent";
import FadeInOnScroll from "../transitions/FadeTransition";
import DividingLine from "../general/DividingLine";
import {propertyFeatures} from "./LandingPage.jsx";


const bedRoomFeatures = [
    'King and Queen beds',
    'Ensuites in every room',
    'Blackout curtains',
];

const essentialsFeatures = [
    '4 Bedrooms and Bathrooms',
    'High Speed Wifi',
    'Washer and Dryer included',
    'Air conditioning',
    'Fireplace'
]

const kitchenFeatures = [
    'Premium Appliances',
    'Coffee Machine',
    '2 Large Tvs with Streaming services',
    'Board games',
    'Card games'
]

const activityFeatures = [
    'Private Parking',
    'Darts Board',
    'Table Tennis Table',
    'Large Garden',
    'Gas BBQ'
]

const roomFeatures = [
    '3 Rooms with King Beds',
    '1 Room with Twin Beds',
    '3 Rooms with ensuites',
    'Crib available on request',
    'Blackout Curtains'
]

export default function RoomsPage() {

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

            <FadeInOnScroll className="w-full max-w-6xl px-6 py-14 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start md:items-center xl:items-start gap-8">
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
                <DownwardsGridsComponent image='/assets/images/image13.webp' title='Kitchen' subs='Perfect equipped kitchen'/>
                <DownwardsGridsComponent image='/assets/images/image10.webp' title='Living Space' subs='The perfect relaxation spot' />
                <DownwardsGridsComponent image='/assets/images/image11.webp' title='Dining' subs='Perfect for feasting' />

            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className='w-full max-w-6xl flex flex-row left-[15vh] mt-[2vh] items-start justify-start pt-4 pb-8'>

                <div className='w-full max-w-6xl flex flex-col items-start justify-start'>
                    <h1 className='text-4xl pl-5 sm:text-5xl font-normal tracking-tight text-[#2b2623]'>Guest Rooms</h1>
                    <p className='text-lg pl-5 sm:text-xl italic text-[#4a3f35] max-w-[150px] md:max-w-[250px] lg:max-w-md'>Designed for maximum calm and comfort</p>
                </div>

                <div className='w-full max-w-6xl flex flex-col items-start justify-start gap-3'>
                    <p className='text-lg pt-[3vh] sm:text-lg italic text-[#4a3f35] md:max-w-[400px] xl:max-w-md'>Calm, private rooms featuring ensuite bathrooms and blackout blinds, wake up with a perfect view of nature in our beautifully laid out rooms</p>
                    <FeatureListComponent items={bedRoomFeatures}/>
                </div>
            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className="w-full max-w-6xl px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                <img
                    src="/assets/images/image20.webp"
                    alt="Guest room 1"
                    className="flex-1 min-w-0 aspect-[4/3] object-cover rounded-lg"
                />
                <img
                    src="/assets/images/image7.webp"
                    alt="Guest room 2"
                    className="flex-1 min-w-0 aspect-[4/3] object-cover rounded-lg"
                />
                <img
                    src="/assets/images/image3.webp"
                    alt="Guest room 3"
                    className="flex-1 min-w-0 aspect-[4/3] object-cover rounded-lg"
                />
            </FadeInOnScroll>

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
                    <FeatureListComponent items={essentialsFeatures}/>
                    <div className='h-[3vh]'/>

                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Leisure</h1>
                    <FeatureListComponent items={activityFeatures}/>
                </div>

                <div className="flex-1 border-l-[5px] border-[#F0CC9C] pl-6 flex flex-col gap-2">
                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Rest</h1>
                    <FeatureListComponent items={roomFeatures}/>
                    <div className='h-[3vh]'/>

                    <h1 className='text-4xl sm:text-4xl font-normal tracking-tight text-[#2b2623]'>Kitchen</h1>
                    <FeatureListComponent items={kitchenFeatures}/>
                </div>

            </FadeInOnScroll>

            <FooterComponent/>
        </div>
    )
}