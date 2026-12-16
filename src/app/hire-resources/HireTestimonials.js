"use client";
import getTestimonials from "@/libs/getTestimonials";
import {Autoplay, Navigation} from "swiper/modules";
import {Swiper, SwiperSlide} from "swiper/react";
import TestimonialsCard from "@/components/layout/common/TestimonialsCard";

const Testimonials = () => {
    const testimonials = getTestimonials()?.slice(0, 3);
    return (
        <section className="tj-contact-section h4-contact-section section-gap section-gap-x">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div
                            className="testimonial-wrapper-3 h4-testimonial-wrapper  wow fadeInUp"
                            data-wow-delay=".5s"
                        >
                            <h3 className="tes-title">
                                Client Feedback
                            </h3>
                            <Swiper
                                spaceBetween={28}
                                slidesPerView={1}
                                loop={true}
                                speed={1500}
                                autoplay={{
                                    delay: 3000,
                                }}
                                navigation={{nextEl: ".slider-next", prevEl: ".slider-prev"}}
                                modules={[Autoplay, Navigation]}
                                className="testimonial-slider-2 h4-testimonial"
                            >
                                {testimonials?.length
                                    ? testimonials?.map((testimonial, idx) => (
                                        <SwiperSlide key={idx}>
                                            <TestimonialsCard testimonial={testimonial}/>
                                        </SwiperSlide>
                                    ))
                                    : ""}
                                <div className="testimonial-navigation d-flex">
                                    <div className="slider-prev" role="button">
										<span className="anim-icon">
											<i className="tji-arrow-left"></i>
											<i className="tji-arrow-left"></i>
										</span>
                                    </div>
                                    <div className="slider-next" role="button">
										<span className="anim-icon">
											<i className="tji-arrow-right"></i>
											<i className="tji-arrow-right"></i>
										</span>
                                    </div>
                                </div>
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-shape-1">
                <img src="/images/shape/pattern-2.svg" alt=""/>
            </div>
            <div className="bg-shape-2">
                <img src="/images/shape/pattern-3.svg" alt=""/>
            </div>
        </section>
    );
};

export default Testimonials;
