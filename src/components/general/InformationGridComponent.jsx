export default function InformationGridComponent({text, title, image}) {

    return (
        <div className={`flex flex-col items-start gap-2`}>
            <img src={`assets/svg/${image}.svg`} className="w-20 h-20 rounded-lg"  alt='house'/>
            <span className='text-5xl sm:text-3xl font-normal tracking-tight text-[#2b2623]'>
                {title}
            </span>
            <div className="w-3/4 h-[2px] bg-[#111111]" />
            <p className='text-lg sm:text-xl italic text-[#4a3f35] max-w-md'>{text}</p>
        </div>
    )

}