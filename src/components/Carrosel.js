import React, { useState, useEffect } from "react";
import './Carrosel.css';
import slide1 from '../assets/1.webp';
import slide2 from '../assets/2.png';
import slide3 from '../assets/3.webp';

function Carrosel(props, ref) {
	const slides = [slide1, slide2, slide3];
	const [index, setIndex] = useState(0);

	useEffect(() => {
		const id = setInterval(() => {
			setIndex((i) => (i + 1) % slides.length);
		}, 3000);
		return () => clearInterval(id);
	}, [slides.length]);

	function prev() {
		setIndex((i) => (i - 1 + slides.length) % slides.length);
	}

	function next() {
		setIndex((i) => (i + 1) % slides.length);
	}

	return (
		<div className="carrosel" ref={ref}>
			<button className="arrow left" onClick={prev} aria-label="Previous">‹</button>
			<div className="slides" style={{ transform: `translateX(-${index * 100}% )` }}>
				{slides.map((src, i) => (
					<div key={i} className="slide">
						<img src={src} alt={`slide-${i + 1}`} />
					</div>
				))}
			</div>

			<button className="arrow right" onClick={next} aria-label="Next">›</button>
			<div className="dots">
				{slides.map((_, i) => (
					<button key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} aria-label={`Go to slide ${i + 1}`} />
				))}
			</div>
		</div>
	);
}

export default React.forwardRef(Carrosel);
