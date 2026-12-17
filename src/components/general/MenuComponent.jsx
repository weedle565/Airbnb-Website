import {useNavigate} from "react-router-dom";

export default function MenuComponent() {

    const navigate = useNavigate();

    const menuItems = [
        {label: "Explore", onClick: () => {alert("explore")}},
        {label: "Gallery", onClick: () => {navigate("/gallery")}},
        {label: "Reserve", onClick: () => {alert("reserve")}}
    ]

    return (

        <div className="relative w-full h-20 px-6 bg-[#FFE0ED]/50 shadow-lg rounded-lg overflow-hidden z-50 flex items-center gap-4">
            <img src='/assets/simple_logo.png' alt="Logo"
                 onClick={() => navigate("/")}
                 className='size-14 shrink-0 object-contain rounded-lg hover:scale-105 cursor-pointer'/>

            <div className="absolute left-1/2 -translate-x-1/2 flex justify-center items-center gap-3">
                {menuItems.map((menuItem, id) => (
                    <button key={id} onClick={() => {
                        menuItem.onClick();
                    }}
                    className="px-5 py-2.5 flex items-center justify-center text-center text-lg sm:text-xl italic text-[#4a3f35]  hover:bg-pink-300 transition rounded-lg font-medium"
                    >{menuItem.label}</button>

                ))}

            </div>
            <div className='ml-auto flex items-center gap-3'>

                <p>test</p>

            </div>
        </div>


    );

}