
import { useState } from "react";

// Images used in the collage
export const IMAGES = [
    {
        id: 1,
        src: "/assets/images/image12.webp",
        alt: "Description of the first property photograph",
        label: "first property photograph",
        objectPosition: "center",
    },
    {
        id: 2,
        src: "/assets/images/image18.webp",
        alt: "Description of the second property photograph",
        label: "second property photograph",
        objectPosition: "center",
    },
    {
        id: 3,
        src: "/assets/images/image17.webp",
        alt: "Description of the third property photograph",
        label: "third property photograph",
        objectPosition: "center",
    },
];
export function CollageCard({image, className = "", onClick, isActive}) {

    return (

        <button
            type="button"
            onClick={onClick}
            aria-label={`Bring ${image.label} to the front`}
            aria-pressed={isActive}
            className={`
                overflow-hidden rounded-[28px]
                bg-[#ebe4de] shadow-sm
                transition-transform duration-300
                hover:scale-[1.02]
                motion-reduce:transition-none
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#2b2623]
                ${className}
            `}
        >

            <img
                src={image.src}
                alt={image.alt}
                decoding="async"
                draggable="false"
                style={{
                    objectPosition: image.objectPosition
                }}
                className="h-full w-full object-cover"
            />

        </button>

    );

}

export default function CollageComponent() {

    const [activeFront, setActiveFront] = useState(2);

    const cards = [
        {
            image: IMAGES[0],
            position: `
                top-1 left-[2%]
                sm:left-[8%]
                w-[58%] sm:w-[50%]
                h-[66%] sm:h-[70%]
            `
        },
        {
            image: IMAGES[1],
            position: `
                top-[18%] right-0
                sm:right-[2%]
                w-[60%] sm:w-[49%]
                h-[58%] sm:h-[62%]
            `
        },
        {
            image: IMAGES[2],
            position: `
                bottom-1 left-[16%]
                sm:left-[24%]
                w-[62%] sm:w-[45%]
                h-[50%] sm:h-[54%]
            `
        }
    ];

    return (

        <section
            aria-label="Featured property photographs"
            className="
                w-full flex
                items-center justify-center
                lg:justify-end lg:pr-12
            "
        >

            <div className="
                relative w-full max-w-6xl
                h-[420px] sm:h-[560px] lg:h-[660px]
            ">

                {cards.map((card) => {

                    const isActive = activeFront === card.image.id;

                    return (

                        <CollageCard
                            key={card.image.id}
                            image={card.image}
                            isActive={isActive}
                            onClick={() => setActiveFront(card.image.id)}
                            onFocus={() => setActiveFront(card.image.id)}
                            className={`
                                absolute
                                border-[6px] border-[#faf5f2]
                                ${card.position}
                                ${isActive ? "z-30" : "z-10"}
                            `}
                        />

                    );

                })}

            </div>

        </section>

    );

}
