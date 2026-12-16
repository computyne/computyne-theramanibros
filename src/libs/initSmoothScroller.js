import {gsap, ScrollSmoother} from "@/libs/gsap.config";

const initSmoothScroller = contanerRef => {
    const animItems = gsap.utils.toArray("#smooth-wrapper");
    if (animItems.length) {
        gsap.config({
            nullTargetWarn: false,
        });

        let focusingSection = false;
        const smoother = ScrollSmoother.create({
            content: "#smooth-content",
            wrapper: "#smooth-wrapper",
            smooth: 1.5,
            effects: true,
            smoothTouch: 0.1,
            ignoreMobileResize: true,
            // Avoid automatic centring when a section needs to clear the fixed header.
            onFocusIn: () => !focusingSection,
        });
        const wrapper = smoother.wrapper();
        // Only the document should scroll. A second scroll inside the fixed wrapper
        // can move a link between pointer down and click as it receives focus.
        if (wrapper.style.position === 'fixed') gsap.set(wrapper, {overflow: 'clip'});
        function scrollToSection(event) {
            event.preventDefault();
            const {offset, animate} = event.detail;
            focusingSection = true;
            event.target.focus({preventScroll: true});
            focusingSection = false;
            smoother.scrollTo(event.target, animate, `top ${offset}px`);
        }
        wrapper.addEventListener('computyne:scroll-to-section', scrollToSection);
        return () => wrapper.removeEventListener('computyne:scroll-to-section', scrollToSection);
    }
};

export default initSmoothScroller;
