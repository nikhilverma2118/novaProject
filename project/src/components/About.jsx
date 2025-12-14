import React from 'react'

function About() {
    return (
        <>
            <div className="container-fluid my-5 background2 py-5">
                
                <div className="row px-5 align-items-center">

                    <div className="col-md-6 mb-4 ">
                        <h1  data-aos="fade-up" data-aos-duration="1500" className="fw-bold mb-3">
                            The future of designing <br /> starts here
                        </h1>
                        <p  data-aos="fade-up" data-aos-duration="1500" className="text-muted mb-4">
                            Stop wasting time and money designing and managing a website
                            that doesn’t get results. Happiness guaranteed.
                        </p>
                        <ul className=" mb-4">
                            <li  data-aos="fade-up" data-aos-duration="1500" className="d-flex mb-3">
                                <span className="me-2 text-primary fw-bold">1.</span>
                                Stop wasting time and money designing and managing a website that
                                doesn’t get results.
                            </li>
                            <li  data-aos="fade-up" data-aos-duration="1500" className="d-flex mb-3">
                                <span className="me-2 text-primary fw-bold">2.</span>
                                Stop wasting time and money designing and managing.
                            </li>
                            <li  data-aos="fade-up" data-aos-duration="1500" className="d-flex">
                                <span className="me-2 text-primary fw-bold">3.</span>
                                Stop wasting time and money designing and managing a website that
                                doesn’t get results.
                            </li>
                        </ul>
                        <button  data-aos="fade-up" data-aos-duration="1500" className="btn btn-primary px-4 py-3 rounded-4">
                            Learn More
                        </button>

                    </div>

                    <div className="col-md-6 text-center">
                        <img
                             data-aos="fade-up" data-aos-duration="1500"
                            src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/about/about-4/about-img.svg"
                            className="img-fluid"
                        />
                    </div>

                </div>
            </div>

        </>
    )
}

export default About
