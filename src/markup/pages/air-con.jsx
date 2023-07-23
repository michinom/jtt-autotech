import React from 'react';
import { Link } from 'react-router-dom';

// Layout
import Header from "../layout/header";
import Footer from "../layout/footer";

// Elements
import WidgetBrochure from "../elements/widget/widget-brochure";
import WidgetHelp from "../elements/widget/widget-help";

// Images
import bnrImg from "../../images/banner/bnr1.jpg";
import Pic9 from "../../images/service-section/pic9.jpg";

function ServiceAirConditioning() {
	return (
		<>
			<Header />

			<div className="page-content bg-white">

				<div className="page-banner ovbl-dark" style={{ backgroundImage: "url(" + bnrImg + ")" }}>
					<div className="container">
						<div className="page-banner-entry text-center">
							<h1><span>Air Conditioning</span></h1>
							<nav aria-label="breadcrumb" className="breadcrumb-row">
								<ul className="breadcrumb">
									<li className="breadcrumb-item"><Link to="/"><i className="las la-home"></i>Home</Link></li>
									<li className="breadcrumb-item active" aria-current="page">Air Conditioning</li>
								</ul>
							</nav>
						</div>
					</div>
				</div>

				<div className="section-area section-sp1 bg-white">
					<div className="container">
						<div className="row">
							<div className="col-lg-4 col-md-5">
								<aside className="sticky-top pb-1">

									<div className="widget">
										<ul className="service-menu">
											<li><Link to="/service-engine-diagnostics"><span>Engine Diagnostics</span><i className="fa fa-angle-right"></i> </Link></li>
											<li><Link to="/service-lube-oil-and-filters"><span>Lube Oil and Filters</span><i className="fa fa-angle-right"></i></Link></li>
											<li><Link to="/service-belts-and-hoses"><span>Belts and Hoses</span><i className="fa fa-angle-right"></i></Link></li>
											<li className="active"><Link to="/service-air-conditioning"><span>Air Conditioning</span><i className="fa fa-angle-right"></i></Link></li>
											<li><Link to="/service-brake-repair"><span>Brake Repair</span><i className="fa fa-angle-right"></i></Link></li>
											<li><Link to="/service-tire-and-wheel-services"><span>Tire and Wheel Services</span><i className="fa fa-angle-right"></i></Link></li>
										</ul>
									</div>

									<WidgetBrochure />

									<WidgetHelp />

								</aside>
							</div>
							<div className="col-lg-8 col-md-7">
								<div className="ttr-media mb-30">
									<img src={Pic9} className="imghight" alt="" />
								</div>
								<div className="mb-30">
									<div className="head-text mb-30">
										<h4 className="title mb-10">AIR CONDITIONING</h4>
										<p>At JTT Autotech, we provide the following Air-Con servicing packages for our customers:</p>
										<p>R134A aircon systems £74.95 inc</p>
										<p><b>R1234YF</b> aircon systems £180.00 inc</p>
										<p>Both include:</p>

									</div>
									<div className="row mb-40">
										<div className="col-lg-6">
											<ul className="list-check-squer mb-0">
												<li>Check operation of compressor</li>
												<li>Check drive belts</li>
												<li>Check operation of condenser fan</li>
												<li>Check operation of heater</li>
												<li>Check condition of A/C hoses</li>
												<li>Check condition of A/C wiring and connectors</li>
												<li>Check condenser for damage & obstructions</li>
												<li>Check condition of condensate drains</li>
											</ul>
										</div>
										<div className="col-lg-6">
											<ul className="list-check-squer mb-0">
												<li>Pressure test system for 5 minutes and check for leaks</li>
												<li>Remove old refrigerant left in system</li>
												<li>Evacuate system for 30 minutes</li>
												<li>Recharge air conditioining refrigerant</li>
												<li>Add UV dye</li>
												<li>Add oil quantity</li>
												<li>Check centre vent temperature</li>
												<li>Leak test system</li>
											</ul>
										</div>
										<p>All prices are inclusive of VAT.
Most modern day vehicles are now fitted with air conditioning as standard. Some customers are unaware that this system requires periodic maintenance. Customers are also unaware that air-conditioning systems need to be used for short periods in the winter. This can be done even in the hot position and is extremely effective for demisting windscreens in the winter. Moving parts inside the air-conditioning system require oil to lubricate them and failure to activate the system periodically can cause seizure of components. Part of our air-conditioning service is not only to renew the gas in the system but also to renew the oil and also add a dye, which is used under ultra violet light to pin point any gas leaks in your cars air conditioning system. From 4th July 2010 anyone working on air-conditioning on any motor vehicle must have attended a course in automotive refrigerant handling and received a valid certificate. Any one carrying out work on cars without the appropriate accreditation will be doing so illegally. JTT Autotech obtained its accreditation in May 2010</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

			</div>

			<Footer />

		</>
	);
}

export default ServiceAirConditioning;