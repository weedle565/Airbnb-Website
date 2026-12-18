import DividingLine from "./DividingLine";

export default function InformationGridComponent({text, title, image}) {

    return (
        <div className={`flex flex-col items-start gap-2`}>
            <img src={`assets/svg/${image}.svg`} className="w-20 h-20 rounded-lg"  alt='' aria-hidden='true'/>
            <h3 className="text-xl sm:text-2xl font-normal tracking-tight text-[#2b2623]">
                {title}
            </h3>
            <div aria-hidden="true" className="w-3/4 h-px bg-[#B8A38B]"/>
            <p className="text-base sm:text-lg italic leading-relaxed text-[#4a3f35] max-w-md">
                {text}
            </p>
        </div>
    )

}