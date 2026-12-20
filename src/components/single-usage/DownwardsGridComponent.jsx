export default function DownwardsGridsComponent({ image, title, subs }) {

    return (
        <div className='flex flex-col gap-6'>
            <h1 className='text-4xl xl:text-5xl font-normal tracking-tight text-[#2b2623]'>{title}</h1>
            <p className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>{subs}</p>
            <img src={image} alt='Image' className='w-[50vh] h-auto rounded-lg'/>
        </div>

    )

}