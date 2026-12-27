import {Link} from "react-router-dom";

export default function InteriorComponent() {

    return(
        <div className="relative w-full md:w-1/2 aspect-[16/9] overflow-hidden rounded-lg">
            <img src="/assets/interior.jpg" alt='Image of the houses interior!' className='w-full h-full object-cover' loading='lazy'/>

            { /*@Todo find a better font for this */ }
            <h2 className="hidden xl:inline absolute bottom-[24%] left-4 right-4 text-3xl sm:text-4xl font-normal tracking-tight text-[#FFEFC4] z-10">
                Cozy Interior
            </h2>
            { /* @TOdo get more information! */ }
            <p className='hidden xl:inline absolute bottom-[15%] left-4 flex items-center gap-2 text-lg sm:text-xl italic text-[#FFFBF2] max-w-md z-10'>
                { /* @TOdo get more information! */ }
                <img src='/assets/svg/bed.svg' alt='' className="hidden sm:inline h-6 w-6 sm:h-8 sm:w-8" aria-hidden='true'/>
                {' '}Fantastic Bedrooms{' '}
            </p>

            <Link
                to="/the-house"
                className="
                    absolute bottom-3 left-4 z-10
                    inline-flex items-center justify-center
                    min-h-10 px-5 py-2
                    border border-white rounded-lg
                    text-sm sm:text-base italic text-white
                    transition-colors duration-200
                    hover:bg-white hover:text-neutral-900
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-white">
                View More
            </Link>
        </div>
    );
}