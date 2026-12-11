import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { Messages } from "../interfaces/Messages";

export function useScrollDown(
    elementRef: RefObject<HTMLDivElement | null>,
    messages: Messages[]
) {
    const [showArrow, setShowArrow] = useState(false);

    // Recordamos si el usuario estaba abajo del todo.
    const wasAtBottom = useRef(true);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const handleScroll = () => {
            const distance =
                element.scrollHeight -
                element.clientHeight -
                element.scrollTop;

            const isAtBottom = distance <= 10;

            wasAtBottom.current = isAtBottom;
            setShowArrow(!isAtBottom);
        };

        element.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => {
            element.removeEventListener("scroll", handleScroll);
        };
    }, [elementRef]);

    // Cuando llegan mensajes nuevos.
    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        if (wasAtBottom.current) {
            element.scrollTo({
                top: element.scrollHeight,
                behavior: "smooth"
            });
        } else {
            setShowArrow(true);
        }
    }, [messages, elementRef]);

    // Acción de la flecha.
    const scrollToBottom = () => {
        const element = elementRef.current;

        if (!element) return;

        element.scrollTo({
            top: element.scrollHeight,
            behavior: "smooth"
        });

        wasAtBottom.current = true;
        setShowArrow(false);
    };

    return { showArrow, scrollToBottom };
}