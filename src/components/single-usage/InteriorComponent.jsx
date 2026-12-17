export default function InteriorComponent() {
    return(
        <div className='relative bg-red-100 w-1/2 aspect-[16/9] overflow-hidden rounded-lg'>
            <img src="/assets/interior.jpg" alt='interior!' className='w-full h-full object-cover'/>

            { /*@Todo find a better font for this */ }
            <p className='absolute bottom-[22%] left-4 right-0 sm:text-4xl font-normal tracking-tight text-[#FFEFC4] z-10'>
                Cozy
                Interior
            </p>

            { /* @TOdo get more information! */ }
            <p className='absolute bottom-[13%] left-4 flex items-center gap-2 text-lg sm:text-xl italic text-[#FFFBF2] max-w-md z-10'>
                { /* @TOdo get more information! */ }
                <img src='/assets/svg/bed.svg' alt='bed' className='h-8 w-8' />
                Fantastic Bedrooms{' '}

            </p>

            <button onClick={() => alert("interior clicked")} className='bg-transparent text-white w-[20%] h-[8%] hover:border-2 sm:text-xl italic text-[#FFFBF2] max-w-md  rounded-xs border border-white rounded-lg absolute bottom-3 left-4 '>
                View More
            </button>
        </div>
    );
}