import {Link} from "react-router-dom";

export default function ExteriorComponent() {

    return (
        <div className="relative w-full md:w-1/2 aspect-[16/9] overflow-hidden rounded-lg">
            <img src="/assets/exterior.jpg" alt='exterior' className='w-full h-full object-cover'/>

            <span className='hidden xl:inline absolute bottom-[24%] left-4 right-0 sm:text-4xl font-normal tracking-tight text-[#FFEFC4] z-10'>
                Peaceful Exterior
            </span>

            { /* This div adds a small black square behind the text to improve readability as the images colours are hard to read without it */ }
            <div className="absolute bottom-0 left-0 w-[70%] h-[60%] bg-gradient-to-tr from-black/70 via-black/30 to-transparent pointer-events-none"/>
            <span className='hidden xl:inline absolute bottom-[15%] left-4 flex items-center gap-2 text-lg sm:text-xl italic text-[#FFFBF2] max-w-md z-10'>
                <img src='/assets/svg/tree.svg' alt='' aria-hidden='true' className='hidden sm:inline w-8 h-8'/>
                Beautiful Garden{' '}
                { /* @TOdo get more information! */ }
                <img src='/assets/svg/campfire.svg' alt='' aria-hidden='true' className='hidden sm:inline w-8 h-8'/>
                Perfect Fireplace
            </span>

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