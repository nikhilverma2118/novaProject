import React from 'react'
import { TbVectorBezier } from "react-icons/tb";
import { IoColorPaletteOutline } from "react-icons/io5";
import { RiComputerLine } from "react-icons/ri";
import { FaLock } from "react-icons/fa";
import { IoIosCode } from "react-icons/io";

function Services() {
  return (
    <>
      <div className="container-fluid servicess my-5 py-3">

        <div className="row p-4 d-flex justify-content-center">
          <div className="w-50 text-center px-5">
            <h1 data-aos="fade-up"
              data-aos-duration="1500">Specializing In</h1>
            <p data-aos="fade-up"
              data-aos-duration="1500">Stop wasting time and money designing and managing a website that doesn’t get results. Happiness guaranteed!</p>
          </div>
        </div>

        <div className="row my-3 ">
          <div className="col-sm-4 d-flex justify-content-end">
            <div  data-aos="fade-up" data-aos-duration="1500" className="card shadow-lg text-center px-4" style={{ width: "20rem" }}>
              <div className='fs-1 text-primary'><TbVectorBezier /></div>
              <div className="card-body">
                <h3 className="card-title">Graphics Design</h3>
                <p className="card-text py-3">
                  Short description for the ones who look for something new.
                </p>

              </div>
            </div>
          </div>

          <div className="col-sm-4 d-flex justify-content-center">
            <div  data-aos="fade-up" data-aos-duration="1500" className="card shadow-lg text-center px-4" style={{ width: "20rem" }}>
              <div className='fs-1 text-primary'><IoColorPaletteOutline /></div>
              <div className="card-body">
                <h3 className="card-title">Print Design</h3>
                <p className="card-text py-3">
                  Short description for the ones who look for something new.
                </p>
              </div>
            </div>
          </div>

          <div className="col-sm-4 d-flex justify-content-start">
            <div  data-aos="fade-up" data-aos-duration="1500" className="card shadow-lg text-center px-4" style={{ width: "20rem" }}>
              <div className='fs-1 text-primary'><TbVectorBezier /></div>
              <div className="card-body">
                <h3 className="card-title">Business Analysis</h3>
                <p className="card-text py-3">
                  Short description for the ones who look for something new.
                </p>
              </div>
            </div>

          </div>


        </div>

        <div className="row my-3">
          <div className="col-sm-4 d-flex justify-content-end">
            <div  data-aos="fade-up" data-aos-duration="1500" className="card shadow-lg text-center px-4" style={{ width: "20rem" }}>
              <div className='fs-1 text-primary'><RiComputerLine /></div>
              <div className="card-body">
                <h3 className="card-title">Web Development</h3>
                <p className="card-text py-3">
                  Short description for the ones who look for something new.
                </p>

              </div>
            </div>

          </div>

          <div className="col-sm-4 d-flex justify-content-center">
            <div  data-aos="fade-up" data-aos-duration="1500" className="card shadow-lg text-center px-4" style={{ width: "20rem" }}>
              <div className='fs-1 text-primary'><FaLock /></div>
              <div className="card-body">
                <h3 className="card-title">Best Security</h3>
                <p className="card-text py-3">
                  Short description for the ones who look for something new.
                </p>
              </div>
            </div>
          </div>

          <div className="col-sm-4 d-flex justify-content-start">
            <div  data-aos="fade-up" data-aos-duration="1500" className="card shadow-lg text-center px-4" style={{ width: "20rem" }}>
              <div className='fs-1 text-primary'><IoIosCode /></div>
              <div className="card-body">
                <h3 className="card-title">Web Design</h3>
                <p className="card-text py-3">
                  Short description for the ones who look for something new.
                </p>
              </div>
            </div>

          </div>


        </div>

      </div>
    </>
  )
}

export default Services
