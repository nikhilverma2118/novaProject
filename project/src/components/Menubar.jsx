import React from 'react'
import { FaCartShopping } from "react-icons/fa6";
import { CiBellOn } from "react-icons/ci";
import { Link } from 'react-router-dom';

function Menubar() {
   return (
      <>
         <div className="container-fluid position-absolute top-0 ">
            <div className="row navbar pt-3 px-5">

               <div className="col-sm-5">
                  <img src="/menulogo.svg" className='img-fluid' alt="" />
               </div>

               <div className="col-sm-7">
                  <nav className="navbar navbar-expand-lg ">
                     <div className="container-fluid">
                        <button
                           className="navbar-toggler"
                           type="button"
                           data-bs-toggle="collapse"
                           data-bs-target="#navbarNav"
                           aria-controls="navbarNav"
                           aria-expanded="false"
                           aria-label="Toggle navigation"
                        >
                           <span className="navbar-toggler-icon" />
                        </button>

                        <div className="collapse navbar-collapse d-flex justify-content-end" id="navbarNav">
                           <ul className="navbar-nav gap-4">
                              <li className="nav-item">
                                 <Link className="nav-link text-primary" aria-current="page" to="/">
                                    Home
                                 </Link>
                              </li>
                              <li className="nav-item">
                                 <Link className="nav-link" to="/feature">
                                    Features
                                 </Link>
                              </li>
                              <li className="nav-item">
                                 <Link className="nav-link" to="/about">
                                    About
                                 </Link>
                              </li>
                              <li className="nav-item">
                                 <Link className="nav-link" to="/pricing">
                                    Pricing
                                 </Link>
                              </li>
                              <li className="nav-item">
                                 <Link className="nav-link" to="/contact">
                                    Contact
                                 </Link>
                              </li>
                              <li className="nav-item fs-5">

                                 <FaCartShopping />

                              </li>
                              <li className="nav-item fs-5">

                                 <CiBellOn />

                              </li>

                           </ul>
                        </div>




                     </div>
                  </nav>

               </div>


            </div>
         </div>
      </>
   )
}

export default Menubar
