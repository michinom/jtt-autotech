import React from 'react';
import { Link } from 'react-router-dom';
import { Accordion } from 'react-bootstrap';

// Layout
import Header from "../layout/header";
import Footer from "../layout/footer";

// Images
import bnrImg from "../../images/banner/bnr3.jpg";

const pageName = "Privacy Statement";

function PrivacyStatement() {

	return (
		<>

			<Header />

			<div className="page-content bg-white">

				<div className="page-banner ovbl-dark" style={{ backgroundImage: "url(" + bnrImg + ")" }}>
					<div className="container">
						<div className="page-banner-entry text-center">
							<h1><span>{pageName}</span></h1>
							<nav aria-label="breadcrumb" className="breadcrumb-row">
								<ul className="breadcrumb">
									<li className="breadcrumb-item"><Link to="/"><i className="las la-home"></i>Home</Link></li>
									<li className="breadcrumb-item active" aria-current="page">{pageName}</li>
								</ul>
							</nav>
						</div>
					</div>
				</div>

				<section className="section-area section-sp3">
					<div className="container">
						<div className="row">
							<div className="col-lg-12">
								<div className="heading-bx mb-20">
									<h6 className="title-ext text-primary">JTT AUTOTECH</h6>
									<h2 className="title mb-0">{pageName.toUpperCase()}</h2>
									<p>JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire is committed to protecting your privacy and developing technology that gives you the most powerful and safe online experience. This Statement of Privacy applies to the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire Web site and governs data collection and usage. By using the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire website, you consent to the data practices described in this statement.</p>
								</div>
								<Accordion defaultActiveKey="0" className="accordion ttr-accordion style1">
									<Accordion.Item eventKey="0">
										<Accordion.Header>
											<i className="fa fa-question-circle"></i>
											COLLECTION OF YOUR PERSONAL INFORMATION
										</Accordion.Header>
										<Accordion.Body>
											<p className="mb-3">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire collects personally identifiable information, such as your e-mail address, name, home or work address or telephone number. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire also collects anonymous demographic information, which is not unique to you, such as your ZIP code, age, gender, preferences, interests and favorites.</p>
											<p className="mb-3">There is also information about your computer hardware and software that is automatically collected by JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire. This information can include: your IP address, browser type, domain names, access times and referring Web site addresses. This information is used by JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire for the operation of the service, to maintain quality of the service, and to provide general statistics regarding use of the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire Web site.</p>
											<p className="mb-3">Please keep in mind that if you directly disclose personally identifiable information or personally sensitive data through JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire public message boards, this information may be collected and used by others. Note: JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire does not read any of your private online communications.M/</p>
											<p className="mb-0">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire encourages you to review the privacy statements of Web sites you choose to link to from JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire so that you can understand how those Web sites collect, use and share your information. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire is not responsible for the privacy statements or other content on Web sites outside of the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire and JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire family of Web sites.</p>
										</Accordion.Body>
									</Accordion.Item>
									<Accordion.Item eventKey="1">
										<Accordion.Header>
											<i className="fa fa-question-circle"></i>
											USE OF YOUR PERSONAL INFORMATION
										</Accordion.Header>
										<Accordion.Body>
											<p className="mb-3">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire collects and uses your personal information to operate the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire Web site and deliver the services you have requested. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire also uses your personally identifiable information to inform you of other products or services available from JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire and its affiliates. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire may also contact you via surveys to conduct research about your opinion of current services or of potential new services that may be offered.</p>
											<p className="mb-3">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire does not sell, rent or lease its customer lists to third parties. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire may, from time to time, contact you on behalf of external business partners about a particular offering that may be of interest to you. In those cases, your unique personally identifiable information (e-mail, name, address, telephone number) is not transferred to the third party. In addition, JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire may share data with trusted partners to help us perform statistical analysis, send you email or postal mail, provide customer support, or arrange for deliveries. All such third parties are prohibited from using your personal information except to provide these services to JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire, and they are required to maintain the confidentiality of your information.</p>
											<p className="mb-3">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire does not use or disclose sensitive personal information, such as race, religion, or political affiliations, without your explicit consent.</p>
											<p className="mb-3">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire keeps track of the Web sites and pages our customers visit within JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire, in order to determine what JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire services are the most popular. This data is used to deliver customized content and advertising within JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire to customers whose behavior indicates that they are interested in a particular subject area.</p>
											<p className="mb-0">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire Web sites will disclose your personal information, without notice, only if required to do so by law or in the good faith belief that such action is necessary to: (a) conform to the edicts of the law or comply with legal process served on JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire or the site; (b) protect and defend the rights or property of JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire; and, (c) act under exigent circumstances to protect the personal safety of users of JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire, or the public.</p>
										</Accordion.Body>
									</Accordion.Item>
									<Accordion.Item eventKey="2">
										<Accordion.Header>
											<i className="fa fa-question-circle"></i>
											USE OF COOKIES
										</Accordion.Header>
										<Accordion.Body>
											<p className="mb-3">The JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire Web site use “cookies” to help you personalize your online experience. A cookie is a text file that is placed on your hard disk by a Web page server. Cookies cannot be used to run programs or deliver viruses to your computer. Cookies are uniquely assigned to you, and can only be read by a web server in the domain that issued the cookie to you.</p>

											<p className="mb-3">One of the primary purposes of cookies is to provide a convenience feature to save you time. The purpose of a cookie is to tell the Web server that you have returned to a specific page. For example, if you personalize JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire pages, or register with JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire site or services, a cookie helps JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire to recall your specific information on subsequent visits. This simplifies the process of recording your personal information, such as billing addresses, shipping addresses, and so on. When you return to the same JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire Web site, the information you previously provided can be retrieved, so you can easily use the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire features that you customized.</p>

											<p className="mb-0">You have the ability to accept or decline cookies. Most Web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. If you choose to decline cookies, you may not be able to fully experience the interactive features of the JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire services or Web sites you visit.</p>
										</Accordion.Body>
									</Accordion.Item>
									<Accordion.Item eventKey="3">
										<Accordion.Header>
											<i className="fa fa-question-circle"></i>
											SECURITY OF YOUR PERSONAL INFORMATION
										</Accordion.Header>
										<Accordion.Body>
											<p className="mb-0">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire secures your personal information from unauthorized access, use or disclosure. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire secures the personally identifiable information you provide on computer servers in a controlled, secure environment, protected from unauthorized access, use or disclosure. When personal information (such as a credit card number) is transmitted to other Web sites, it is protected through the use of encryption, such as the Secure Socket Layer (SSL) protocol.</p>
										</Accordion.Body>
									</Accordion.Item>
									<Accordion.Item eventKey="4">
										<Accordion.Header>
											<i className="fa fa-question-circle"></i>
											CHANGES TO THIS STATEMENT
										</Accordion.Header>
										<Accordion.Body>
											<p className="mb-0">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire will occasionally update this Statement of Privacy to reflect company and customer feedback. JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire encourages you to periodically review this Statement to be informed of how JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire is protecting your information.</p>
										</Accordion.Body>
									</Accordion.Item>
									<Accordion.Item eventKey="5">
										<Accordion.Header>
											<i className="fa fa-question-circle"></i>
											CONTACT INFORMATION
										</Accordion.Header>
										<Accordion.Body>
											<p className="mb-0">JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire welcomes your comments regarding this Statement of Privacy. If you believe that JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire has not adhered to this Statement, please contact JTT Autotech, MOT and Servicing Potters Bar, North London, Hertfordshire at admin@change.me. We will use commercially reasonable efforts to promptly determine and remedy the problem.</p>
										</Accordion.Body>
									</Accordion.Item>
								</Accordion>
							</div>
						</div>
					</div>
				</section>
			</div>

			<Footer />

		</>
	);
}

export default PrivacyStatement;