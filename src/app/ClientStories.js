'use client';

import {useState, useRef} from 'react';
import Image from 'next/image';
import s from './ClientStories.module.css';

function Arrow({previous = false}) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={previous ? 'M20 12H4m7-7-7 7 7 7' : 'M4 12h16m-7-7 7 7-7 7'}/>
    </svg>
  );
}

const number = value => String(value).padStart(2, '0');

export default function ClientStories({items}) {
  const [active, setActive] = useState(0);
  const touch = useRef(null);
  if (!items.length) return null;
  const step = delta => setActive(index => (index + delta + items.length) % items.length);

  function onTouchEnd(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2) {
      step(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section className={s.stories} id="testimonials" tabIndex={-1} aria-labelledby="client-heading" aria-roledescription="carousel"
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchEnd={onTouchEnd}>
      <div className={s.scene} aria-hidden="true">
        {items.map(({image, name}, i) => (
          <Image key={name} alt="" src={image} fill sizes="(max-width: 760px) 100vw, 52vw" data-active={active === i}/>
        ))}
      </div>
      <div data-cp-wrap>
        <div className={s.feature}>
          <h2 id="client-heading"><span>Client testimonials</span></h2>
          <svg className={s.mark} aria-hidden="true" width="50" height="40" viewBox="0 0 55 42" fill="currentColor">
            <path d="M0 42V28C0 13 7 4 22 0v8C13 12 10 17 10 23h12v19zm31 0V28C31 13 38 4 53 0v8c-9 4-12 9-12 15h12v19z"/>
          </svg>
          <div className={s.quotes} aria-live="polite" aria-atomic="true" id="client-quote">
            {items.map(({name, text, role}, index) => (
              <figure key={name} aria-hidden={active !== index}>
                <blockquote>{text}</blockquote>
                <figcaption>
                  <span className={s.avatar} aria-hidden="true">{name.split(' ').map(part => part[0]).join('')}</span>
                  <div><strong>{name}</strong><span>{role}</span></div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className={s.controls}>
            <button type="button" aria-label="Previous testimonial" onClick={() => step(-1)}><Arrow previous/></button>
            <button type="button" aria-label="Next testimonial" onClick={() => step(1)}><Arrow/></button>
            <span aria-hidden="true">{number(active + 1)}</span>
            <div className={s.progress} role="group" aria-label="Choose a testimonial by service">
              {items.map(({topic, name}, index) => (
                <button type="button" key={topic} aria-controls="client-quote" aria-label={topic + ' testimonial from ' + name}
                  aria-pressed={active === index} onClick={() => setActive(index)}/>
              ))}
            </div>
            <span aria-hidden="true">{number(items.length)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
