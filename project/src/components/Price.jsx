import React from 'react'

function Price() {
    return (
        <>
            <div className="container my-5 py-3">
                <div className="row d-flex align-items-center">

                    <div className="col-md-5 mb-3 z-n1 ">
                        <h2  data-aos="fade-up" data-aos-duration="1500" className="fw-bold mb-3">Pricing Plan</h2>
                        <p  data-aos="fade-up" data-aos-duration="1500" className="text-muted">
                            Stop wasting time and money designing and managing a website that
                            doesn’t get results. Happiness guaranteed! Stop wasting time and
                            money designing and managing a website that doesn’t get results.
                            Happiness guaranteed!
                        </p>
                        <div className="d-flex justify-content-end gap-3 p-2 mt-4">
                            <button className="btn btn-light rounded-circle shadow-sm px-4 fs-1">
                                ‹
                            </button>
                            <button className="btn btn-light rounded-circle shadow-sm px-4 fs-1">
                                ›
                            </button>
                        </div>
                    </div>
                   
                    <div className="col-md-7">
                        <div className="row g-4">
                            {/* 1 */}
                            <div className="col-md-6">
                                <div  data-aos="fade-up" data-aos-duration="1500" className="card border-0 shadow text-center h-100">
                                    <div className="card-body py-5">
                                        <p className="text-muted fw-semibold">Basic Design</p>
                                        <h4 className="fw-bold mb-3">Web Design</h4>
                                        <h1 className="text-primary fw-bold mb-4">$ 29.00</h1>
                                        <ul className="list-unstyled text-muted mb-4">
                                            <li className="mb-2">Carefully crafted components</li>
                                            <li className="mb-2">Amazing page examples</li>
                                            <li className="mb-2">Super friendly support team</li>
                                            <li>Awesome Support</li>
                                        </ul>
                                        <button className="btn btn-primary rounded-pill px-4">
                                            Get Started
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* 2 */}
                            <div className="col-md-6">
                                <div  data-aos="fade-up" data-aos-duration="1500" className="card border-0 shadow text-center h-100">
                                    <div className="card-body py-5">
                                        <p className="text-muted fw-semibold">Standard Design</p>
                                        <h4 className="fw-bold mb-3">Web Development</h4>
                                        <h1 className="text-primary fw-bold mb-4">$ 89.00</h1>
                                        <ul className="list-unstyled text-muted mb-4">
                                            <li className="mb-2">Carefully crafted components</li>
                                            <li className="mb-2">Amazing page examples</li>
                                            <li className="mb-2">Super friendly support team</li>
                                            <li>Awesome Support</li>
                                        </ul>
                                        <button className="btn btn-primary rounded-pill px-4">
                                            Get Started
                                        </button>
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

export default Price
