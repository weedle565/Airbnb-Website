import {Link} from "react-router-dom";

const footerSections = [
    {
        title: "Explore",
        links: [
            { label: "House", path: "/the-house" },
            { label: "Gallery", path: "/gallery" },
            { label: "Book", path: "/reserve" }
        ]
    },
    {
        title: "Discover",
        links: [
            { label: "About", path: "/the-house" },
            { label: "Location", path: "/location" },
            { label: "Reviews", path: "/reviews" }
        ]
    },
    {
        title: "Questions",
        links: [
            { label: "FAQs", path: "/faq" }
        ]
    }
];

export default function FooterComponent() {

    return (
        <footer className="w-full bg-[#FFFFFF]/20px-6 py-12 md:py-16">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-10 md:gap-16">

            <div className='w-auto shrink-0 max-w-5xl'>
                <Link to='/'>
                    <img src="/assets/logo.png" alt="Property name" className="w-90 sm:w-138 h-auto object-contain cursor-pointer"/>
                </Link>
            </div>

            <nav aria-label="Footer navigation"
                 className="w-full grid grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center sm:justify-items-start text-center sm:text-left"
            >

                {footerSections.map((section) => (

                    <div key={section.title} className="flex flex-col items-start gap-3 last:col-span-2 sm:last:col-span-1">

                        <h2 className="text-xl font-semibold text-[#2b2623]">
                            {section.title}
                        </h2>

                        {section.links.map((link) => (

                            <Link key={link.label} to={link.path}
                                className="text-base text-[#4a3f35] transition-colors hover:underline
                                        focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                ))}
            </nav>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[#B8A38B]/50">

            <p className="text-sm text-[#4a3f35]">
                © {new Date().getFullYear()} Possum Pines. All rights reserved.
            </p>

        </div>

    </footer>

);


}