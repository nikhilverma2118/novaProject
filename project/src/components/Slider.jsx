import React from 'react'

function slider() {
    return (
        <>
            <div className="container-fluid">
                <div className="row height1 ">

                    <div className="col-sm-6  d-flex justify-content-center align-items-center">
                        <div className="row w-75 mt-5 gap-3">
                            <h1 data-aos="fade-up" data-aos-duration="1500" className='fw-bold font-size1'>You're Using Free Lite Version</h1>
                            <p  data-aos="fade-up" data-aos-duration="1500">Please purchase full version of the template to get all sections and permission to use with commercial projects.</p>
                            <div>
                                <button  data-aos="fade-up" data-aos-duration="1500" className='btn btn-primary  px-4 py-3 rounded-5'>Get Started  &rarr; </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-sm-6 d-flex align-items-center ">
                        <img  data-aos="fade-up" data-aos-duration="2000" src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/hero/hero-5/hero-img.svg" width={550} className='img-fluid mt-3' alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default slider
