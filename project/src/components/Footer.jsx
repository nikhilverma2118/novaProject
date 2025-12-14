import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaApple } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";

function Footer() {
    return (
        <>
            <div className="container-fluid p-4 background2">

                <div className="row px-5 gy-4">

                    <div className="col-lg-4 p-3 col-md-6">
                        <img src="menulogo.svg" width={150} alt="" />
                        <p className="text-muted mt-3">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Facilisis nulla placerat amet amet congue.
                        </p>

                        <div className="d-flex gap-3 mt-3">
                            <a href="#" className="btn btn-primary px-2 py-1 rounded-circle">
                                <FaFacebook/>
                            </a>
                            <a href="#" className="btn btn-primary px-2 py-1 rounded-circle">
                                <FaTwitter/>
                            </a>
                            <a href="#" className="btn btn-primary px-2 py-1 rounded-circle">
                                <FaInstagram/>
                            </a>
                            <a href="#" className="btn btn-primary px-2 py-1 rounded-circle">
                                <FaLinkedin/>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <h5 className="fw-semibold mb-3">Quick Link</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Home</a></li>
                            <li className="mb-2"><a href="#" className="text-muted text-decoration-none">About</a></li>
                            <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Service</a></li>
                            <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Testimonial</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="col-lg-3 col-md-6">
                        <h5 className="fw-semibold mb-3">Services</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Web Design</li>
                            <li className="mb-2">Web Development</li>
                            <li className="mb-2">SEO Optimization</li>
                            <li>Blog Writing</li>
                        </ul>
                    </div>

                    {/* App Download */}
                    <div className="col-lg-3 col-md-6">
                        <h5 className="fw-semibold mb-3">Download App</h5>

                        <div className="shadow rounded p-3 mb-3 d-flex align-items-center gap-3">
                            <span className="fs-3">
                                <FaApple/>
                            </span>
                            <div>
                                <small>Download on the</small>
                                <div className="fw-semibold">App Store</div>
                            </div>
                        </div>

                        <div className="shadow rounded p-3 d-flex align-items-center gap-3">
                            <span className="fs-3">
                                <IoLogoGooglePlaystore/>
                            </span>
                            <div>
                                <small>GET IT ON</small>
                                <div className="fw-semibold">Play Store</div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* DIVIDER */}
                <hr className="my-4" />

                {/* BOTTOM FOOTER */}
                <div className="text-center pb-3 text-muted small">
                    Design and Developed by UIdeck Built-with Lindy UI Kit.
                    Distributed by ThemeWagon
                </div>

            </div>
        </>
    )
}

export default Footer
