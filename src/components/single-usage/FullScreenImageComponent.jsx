import { AnimatePresence, motion } from "framer-motion";
import {useEffect, useRef, useState} from "react";

const variants = {
    enter: (direction) => ({
        x: direction * 60,
        opacity: 0,
        scale: 0.98
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1
    },
    exit: (direction) => ({
        x: direction * -60,
        opacity: 0,
        scale: 0.98
    })
};

function findNewId(currentId, left) {
    const images = ['tall', 'tallTop', 'tallBottom', 'tallR'];
    const currentIndex = images.indexOf(currentId);

    const direction = left ? -1 : 1;

    // Takes the current index, either subtracts one or adds one, then preforms a wrap around if the length is too long/short
    const newIndex = (currentIndex + direction + images.length) % images.length;

    return images[newIndex];
}

export default function FullScreenImageComponent({ onClose, imageList, id }) {

    const [currentId, setCurrentId] = useState(id);
    const [direction, setDirection] = useState(0);
    const lastKeyPress = useRef(0);

    const onLeftPressed = () => {
        setDirection(-1);
        setCurrentId(findNewId(currentId, true));
    };

    const onRightPressed = () => {
        setDirection(1);
        setCurrentId(findNewId(currentId, false));
    };

    useEffect(() => {
        if (currentId === null) return;

        const handleKeyDown = (e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

            const now = Date.now();

            if (now - lastKeyPress.current < 600) return;

            lastKeyPress.current = now;

            if (e.key === "ArrowLeft") onLeftPressed();
            if (e.key === "ArrowRight") onRightPressed();
        };

        window.addEventListener("keydown", handleKeyDown)

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [currentId]);

    return (
        <AnimatePresence>
            {currentId != null && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={onClose}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-6 sm:p-10 cursor-pointer"
                >

                    <button type='button' onClick={(e) => {onLeftPressed(); e.stopPropagation();}}
                            className='fixed left-6 text-white z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 leading-none hover:bg-black/80 transition cursor-pointer'>
                        <span className="inline-block size-6 bg-white mask-[url('/assets/svg/left_arrow.svg')] mask-contain mask-no-repeat" aria-hidden="true"/>
                    </button>
                    <button type="button" aria-label="Close image" onClick={onClose}
                        className="fixed top-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white text-2xl leading-none hover:bg-black/80 transition cursor-pointer">
                        &times;
                    </button>

                    <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }} onClick={(e) => e.stopPropagation()}
                        className="max-w-[90vw] max-h-[85vh] flex items-center justify-center cursor-default"
                    >
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.img key={currentId} src={imageList[currentId]} alt={currentId} custom={direction}
                                        variants={variants} initial="enter" animate="center" exit="exit" transition={{
                                    x: { duration: 0.3, ease: "easeOut" },
                                    opacity: { duration: 0.2 },
                                    scale: { duration: 0.3 }
                                }}
                                className="max-w-full max-h-[85vh] w-auto h-auto rounded-[24px] object-contain shadow-2xl"
                            />
                        </AnimatePresence>
                        <button type='button' onClick={onRightPressed} className='fixed right-6 text-white z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 leading-none hover:bg-black/80 transition cursor-pointer'>
                            <span className="inline-block size-6 bg-white rotate-180 mask-[url('/assets/svg/left_arrow.svg')] mask-contain mask-no-repeat" aria-hidden="true"/>
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}