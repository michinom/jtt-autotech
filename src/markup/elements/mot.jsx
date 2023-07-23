import React from 'react';

// Images
import bg1 from "../../images/background/bg1.png";
import motPic from "../../images/jtt-autotech-mot-45.jpg";

function MotSection() {

	const motPrice = process.env.REACT_APP_MOT_PRICE;

	return (
		<>

			<section className="section-area section-sp1 bg-white" style={{ backgroundImage: "url(" + bg1 + ")", backgroundRepeat: "no-repeat" }}>
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-7">
							<div className="heading-bx">
								<h6 className="title-ext text-primary">JTT Autotech</h6>
								<h2 className="title">MOT</h2>
								<ul className="list-check-squer mb-50 mb-sm-30">
									<li>Book your MOT online for just £{motPrice}. Recommended retail price £54.85.</li>
									<li>We have 2 qualified MOT testers and two state of art MOT testing bays.</li>
									<li>All retests are free (subject to conditions).</li>
								</ul>
								<p>Fill out the form below and we will get back to you with a confirmed booking time. </p>
							</div>
						</div>
						<div className="col-lg-5">
							<div className="about-media">
								<div className="media">
									<img src={motPic} alt="" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

		</>
	);
}

export default MotSection;