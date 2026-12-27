
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function MenuComponent() {

    const [menuOpen, setMenuOpen] = useState(false);

    const menuItems = [
        { label: "Explore", path: "/the-house" },
        { label: "Gallery", path: "/gallery" }
    ];

    const linkStyles = ({ isActive }) => `
        px-5 py-2.5 rounded-lg text-[#4a3f35]
        font-medium transition-colors duration-200
        ${isActive
        ? "bg-[#E8C9A5]"
        : "hover:bg-[#E8C9A5]/60"
    }
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#4a3f35]
    `;

    return (

        <nav aria-label="Main navigation"
             className="relative w-full min-h-20 px-4 sm:px-6 bg-[#F5D9B5]/90 border border-[#E8C9A5] shadow-lg rounded-lg z-50">

            <div className="flex items-center justify-between min-h-20">

                <Link to="/" aria-label="Go to homepage" onClick={() => setMenuOpen(false)}
                    className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4">
                    <img src="/assets/simple_logo.png" alt=""
                        className="size-12 sm:size-14 object-contain transition-transform hover:scale-105"/>
                </Link>

                <div className="hidden md:flex items-center gap-3">

                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={linkStyles}
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <button type="button" onClick={() => alert("reserve")}
                        className={`${linkStyles({ isActive: false })}cursor-pointer`}>
                        Reserve
                    </button>

                </div>

                <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen} aria-controls="mobile-navigation"
                    className="md:hidden p-3 rounded-lg hover:bg-[#E8C9A5]/60 focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-[#4a3f35]">
                    <span className="text-2xl" aria-hidden="true">
                        {menuOpen ? "✕" : "☰"}
                    </span>
                </button>

            </div>

            {menuOpen && (
                <div id="mobile-navigation" className="md:hidden flex flex-col gap-2 pb-4 pt-2">

                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className={linkStyles}
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <button type="button"
                        onClick={() => {
                            setMenuOpen(false);
                            alert("reserve");
                        }}
                        className="px-5 py-2.5 rounded-lg text-left text-[#4a3f35] font-medium hover:bg-[#E8C9A5]/60
                        focus-visible:outline-2 focus-visible:outline-offset-2">
                        Reserve
                    </button>

                </div>
            )}

        </nav>

    );
}
