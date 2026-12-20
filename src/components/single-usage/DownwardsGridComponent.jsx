export default function DownwardsGridsComponent({ image, title, subs, onClick }) {

    return (
        <div className='flex flex-col gap-6' onClick={onClick}>
            <h1 className='text-4xl xl:text-5xl font-normal tracking-tight text-[#2b2623]'>{title}</h1>
            <p className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>{subs}</p>
            <img src={image} alt='Image' className='w-[50vh] h-auto rounded-lg hover:scale-105 motion-reduce:transition-none'/>
        </div>

    )

}