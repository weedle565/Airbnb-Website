import { useEffect, useRef, useState } from 'react';
import {motion, useReducedMotion} from 'framer-motion';

export default function FadeInOnScroll({children, delay = 0, className = ''}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (shouldReduceMotion) {
            setIsVisible(true);
            return;
        }

        const el = ref.current;
        if (!el) return;

        if (!("IntersectionObserver" in window)) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(el);
                }
            },
            {
                threshold: 0.05,
                rootMargin: '0px 0px -300px 0px',
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="w-full overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                    duration: 0.85,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className={`mx-auto ${className}`}
            >
                {children}
            </motion.div>
        </div>
    );
}
