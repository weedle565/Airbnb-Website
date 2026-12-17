export default function ExteriorComponent() {

    return (
        <div className='relative bg-green-100 w-1/2 aspect-[16/9] overflow-hidden rounded-lg'>
            <img src="/assets/exterior.jpg" alt='exterior' className='w-full h-full object-cover'/>

            { /*@Todo find a better font for this */ }

            <span className='absolute bottom-[22%] left-4 right-0 sm:text-4xl font-normal tracking-tight text-[#FFEFC4] z-10'>
                Peaceful Exterior
            </span>

            { /* This div adds a small black square behind the text to improve readability as the images colours are hard to read without it */ }
            <div className="absolute bottom-0 left-0 w-[70%] h-[60%] bg-gradient-to-tr from-black/70 via-black/30 to-transparent pointer-events-none"/>
            <span className='absolute bottom-[13%] left-4 flex items-center gap-2 text-lg sm:text-xl italic text-[#FFFBF2] max-w-md z-10'>
                <img src='/assets/svg/tree.svg' alt='tree' className='w-8 h-8'/>
                Beautiful Garden{' '}
                { /* @TOdo get more information! */ }
                <img src='/assets/svg/campfire.svg' alt='campfire' className='w-8 h-8'/>
                Perfect Fireplace
            </span>

            <button onClick={() => alert("exterior clicked")} className='bg-transparent text-white w-[20%] h-[9%] sm:text-xl italic text-[#FFFBF2] max-w-md  hover:border-2 rounded-xs border border-white rounded-lg absolute bottom-3 left-4 '>
                View More
            </button>
        </div>
    );

}