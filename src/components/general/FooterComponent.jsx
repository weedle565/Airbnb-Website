import {useNavigate} from "react-router-dom";

export default function FooterComponent() {
    const navigate = useNavigate();

    return (
        <div className='bg-[#FFFFFF]/20 w-full h-[65vh] flex justify-center items-start gap-12 mt-[1vh] '>

            <div className='w-auto shrink-0 max-w-5xl pt-[5vh]'>
                <img className='left-[20%]' src='/assets/logo.png' alt='logo'/>
            </div>

            <div className='w-auto shrink-0 flex gap-12 items-start justify-centre whitespace-nowrap pt-[5vh]'>
                <div className='w-auto flex flex-col gap-2'>
                    <h1 className='text-2xl font-bold'>Explore</h1>
                    <p>House</p>
                    <p onClick={() => navigate("/gallery")} className='cursor-pointer hover:underline'>Gallery</p>
                    <p>Book</p>
                </div>
                <div className='w-auto flex flex-col gap-2'>
                    <h1 className='text-2xl font-bold'>Discover</h1>
                    <p>About</p>
                    <p>Location</p>
                    <p>Reviews</p>
                </div>
                <div className='w-auto flex flex-col gap-2'>
                    <h1 className='text-2xl font-bold'>Questions</h1>
                    <p>FAQ&apos;s</p>
                </div>
            </div>

        </div>
    )
}