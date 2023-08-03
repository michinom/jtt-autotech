import React, { Component } from 'react';
import { Link } from 'react-router-dom';

// Images
import pic3 from "../../../images/banner/bnr3.jpg";

class widgetHelp extends Component {
	render() {
		return (
			<>
				<div className="widget">
					<div className="help-bx">
						<div className="media">
							<img src={pic3} alt="" />
						</div>
						<div className="info">
							<div className="icon-lg">
								<i className="flaticon-car-4"></i>
							</div>
							<h5 className="title mt-20">Book a Service</h5>
							<p>Please use our booking form and select the service you need.</p>
							<Link to="/booking" className="btn btn-primary">BOOKING FORM</Link>
						</div>
					</div>
				</div>
			</>
		);
	}
}

export default widgetHelp;