import FadeInOnScroll from "../transitions/FadeTransition.jsx";
import FeatureListComponent from "./FeatureListComponent.jsx";
import DividingLine from "./DividingLine.jsx";

export default function AreaInformationComponent({ title, primaryText, secondaryText, image1, image2, image3, alt, features, onImageClick, className='' }) {
    const images = [image1, image2, image3].filter(Boolean);

    return (
        <div className={className}>
            <FadeInOnScroll className='w-full max-w-6xl flex flex-row mt-[2vh] items-start justify-center pt-4 pb-8'>

                <div className='w-1/2 flex flex-col items-start justify-start'>
                    <h1 className='text-4xl pl-5 sm:text-5xl font-normal tracking-tight text-[#2b2623]'>
                        {title}
                    </h1>

                    <p className='text-lg pl-5 sm:text-xl italic text-[#4a3f35] max-w-[150px] md:max-w-[250px] lg:max-w-md'>
                        {primaryText}
                    </p>
                </div>

                <div className="w-1/2 flex justify-center">
                    <div className="w-full flex flex-col items-center justify-start gap-3">
                        <p className="text-lg pt-[3vh] sm:text-lg italic text-[#4a3f35] md:max-w-[400px] xl:max-w-md text-center">
                            {secondaryText}
                        </p>

                        <FeatureListComponent items={features} />
                    </div>
                </div>

            </FadeInOnScroll>

            <DividingLine/>

            <FadeInOnScroll className="w-full max-w-6xl px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                {images.map((img) => (
                    <img
                        key={img}
                        src={`/assets/images/${img}.webp`}
                        alt={alt}
                        onClick={() => onImageClick?.(img)}
                        className="w-full aspect-[4/3] object-cover rounded-lg cursor-pointer transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transition-none"
                    />
                ))}
            </FadeInOnScroll>
        </div>
    );
}