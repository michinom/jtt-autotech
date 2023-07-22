import React from 'react';
import Slider from "react-slick";

// Import Images
import car2 from "../../../images/slider/car2.png"

function SliderOne() {
	return (
		<>

			<div className="ttr-slider style-2">
				<Slider className="ttr-swiper01">
					<div className="slider-item">
						<h2 className="title">Car Service</h2>
						{car2}
					</div>
					<div className="slider-item">
						<h2 className="title">Car Service</h2>
						{car2}
					</div>
				</Slider>
			</div>

		</>
	);
}

export default SliderOne;