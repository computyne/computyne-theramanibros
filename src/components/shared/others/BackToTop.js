"use client";
import {useEffect, useState} from "react";

const BackToTop = ({ homeProgress = false }) => {
    const [scrollValue, setScrollValue] = useState(0);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTopPos = document.documentElement.scrollTop;

            const calcHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;
            const value = calcHeight > 0 ? Math.round((scrollTopPos / calcHeight) * 100) : 0;
            setVisible(scrollTopPos > 100);
            setScrollValue(Math.min(100, Math.max(0, value)));
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, {passive: true});
        window.addEventListener("resize", handleScroll);
        window.addEventListener("load", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
            window.removeEventListener("load", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        document.documentElement.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    };

    return (
        <button
            type="button"
            id="tj-back-to-top"
            data-home-progress={homeProgress ? "" : undefined}
            onClick={scrollToTop}
            tabIndex={visible ? 0 : -1}
            aria-label="Back to top"
            title="Back to top"
            className={visible ? "active" : ""}
            data-near-end={scrollValue >= 96 ? "" : undefined}
            style={{
                background: `conic-gradient(var(--tj-color-theme-primary) ${scrollValue}%, var(--tj-color-common-white) ${scrollValue}%)`,
            }}
        >
            <span id="tj-back-to-top-percentage" aria-hidden="true">
                <span>{scrollValue}%</span>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20V4m-7 7 7-7 7 7"/>
                </svg>
            </span>
        </button>
    );
};

export default BackToTop;
