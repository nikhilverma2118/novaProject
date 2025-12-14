import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { FaTelegramPlane } from "react-icons/fa";

function Contact() {
    return (
        <>
            <div className="container-fluid mt-5 px-5 background2">

                {/* Heading */}
                <div className="text-center pt-4 mb-5">
                    <h2  data-aos="fade-up" data-aos-duration="1500" className="fw-bold">Get in touch</h2>
                    <p  data-aos="fade-up" data-aos-duration="1500" className="text-muted mt-2">
                        Stop wasting time and money designing and managing a website that <br />
                        doesn’t get results. Happiness guaranteed!
                    </p>
                </div>

                <div className="row g-4 p-3">
                    {/* form */}
                    <div className="col-lg-8">
                        <div className="card border-0 background2 p-4">
                            <form>
                                <div className="row g-3">
                                    <div  data-aos="fade-up" data-aos-duration="1500" className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            placeholder="Name"
                                        />
                                    </div>

                                    <div  data-aos="fade-up" data-aos-duration="1500" className="col-md-6">
                                        <input
                                            type="email"
                                            className="form-control form-control-lg"
                                            placeholder="Email"
                                        />
                                    </div>

                                    <div  data-aos="fade-up" data-aos-duration="1500" className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            placeholder="Number"
                                        />
                                    </div>

                                    <div  data-aos="fade-up" data-aos-duration="1500" className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            placeholder="Subject"
                                        />
                                    </div>

                                    <div  data-aos="fade-up" data-aos-duration="1500" className="col-12">
                                        <textarea
                                            rows="5"
                                            className="form-control form-control-lg"
                                            placeholder="Message"
                                        ></textarea>
                                    </div>

                                    <div className="col-12">
                                        <button  data-aos="fade-up" data-aos-duration="1500" className="btn btn-primary btn-lg px-5">
                                          <FaTelegramPlane/>  Submit
                                        </button>
                                    </div>

                                </div>
                            </form>
                        </div>
                    </div>

                    {/* contact information */}
                    <div className="col-lg-4">
                        <div className="d-flex flex-column gap-4">
                            {/* Phone */}
                            <div  data-aos="fade-up" data-aos-duration="1500" className="card border-0 shadow-sm p-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                                        <FaPhoneAlt/>
                                    </div>
                                    <div>
                                        <p className="mb-0 fw-semibold">0045939863784</p>
                                        <p className="mb-0 text-muted">+004389478327</p>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div  data-aos="fade-up" data-aos-duration="1500" className="card border-0 shadow-sm p-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                                        <MdOutlineEmail/>
                                    </div>
                                    <div>
                                        <p className="mb-0 fw-semibold">yourmail@gmail.com</p>
                                        <p className="mb-0 text-muted">admin@yourwebsite.com</p>
                                    </div>
                                </div>
                            </div>

                            {/* Address */}
                            <div  data-aos="fade-up" data-aos-duration="1500" className="card border-0 shadow-sm p-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                                        <IoLocation/>
                                    </div>
                                    <div>
                                        <p className="mb-0 fw-semibold">
                                            John's House, 13/5 Road, Sidny
                                        </p>
                                        <p className="mb-0 text-muted">
                                            United State Of America
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Contact
