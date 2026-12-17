import MenuComponent from "../general/MenuComponent.jsx";
import FooterComponent from "../general/FooterComponent.jsx";

export default function RoomsPage() {

    return (
        <div className='w-screen min-h-screen bg-[#FCE2B8] flex flex-col items-center overflow-x-hidden'>
            <div className="w-full px-6 pt-6 ">
                <MenuComponent/>
            </div>

            <div className='flex mt-[3vh] justify-center'>

                <img src='/assets/images/image17.webp' alt='test' className='pt-4 w-[120vh] h-auto shrink-0 object-contain rounded-lg'/>

            </div>

            <FooterComponent/>
        </div>
    )
}