import React from 'react'
import './Footer.css'
import footerlogo1 from '../Images/Group 1000008518.svg'
import logo1 from '../Images/img-1 (1).png'
import logo2 from '../Images/img-3 (1).png'
import logo3 from '../Images/img-4 (1).png'
import socialicon1 from '../Images/Vector (23).svg'
import socialicon2 from '../Images/Vector (24).svg'
import socialicon3 from '../Images/Union (1).svg'
// import socialicon4 from '../Images/Group (24).svg'
import { Link } from 'react-router-dom'


function Footer() {
    return (
        <div>
            <div className='container-fluid footer-div1'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-3'>
                            <div>
                                <Link to='/'><img src={footerlogo1} alt="" /></Link>

                            </div>
                        </div>

                        <div className='col-lg-3 col-5 mt-lg-0 mt-3'>
                            <div className='footer-text-div2'>
                                <h4>Menu</h4>
                                <Link to='/'>
                                    <p>Home</p>
                                </Link>
                                <Link to='/about'>
                                    <p>About Us</p>
                                </Link>
                                <Link to='/projects'>
                                    <p>Projects</p>
                                </Link>
                                <Link to='/'>
                                    <p>Services</p>
                                </Link>
                                <Link to='/safety'>
                                    <p>Safety</p>
                                </Link>
                                <Link to='/'>
                                    <p>News</p>
                                </Link>
                                <Link to='/contact'>
                                    <p>Contact</p>
                                </Link>

                            </div>
                        </div>



                        <div className='col-lg-3 col-7 mt-lg-0 mt-3'>
                            <div className='footer-text-div2'>
                                <h4>Services</h4>
                                <Link to='/service'>
                                    <p> Earthwork</p>
                                    <p>Special Projects</p>
                                    <p>Asset Recovery </p>
                                    <p>Facility Closure</p>
                                    <p>Structure Demolition</p>
                                    <p> Environmental Remediation </p>
                                </Link>
                            </div>
                        </div>


                        <div className='col-lg-3 mt-lg-0 mt-3'>
                            <div className='footer-text-div2'>
                                <h4>Affiliates</h4>
                                <img className='footer-logo1' src={logo1} alt="" /> <br />
                                <img className='footer-logo1' src={logo2} alt="" /> <br />
                                <img className='footer-logo1' src={logo3} alt="" />
                            </div>
                        </div>

                    </div>

                    <div className='footer-last-sec-div1'>
                        <div className='footer-last-sec-linediv2'></div>
                        <div className='footer-last-sec-div3'>
                            <div>
                                <p>Copyright © 2024 AMPCO. All rights reserved.</p>
                            </div>
                            <div className='social-footer-icons-div1'>
                                <img src={socialicon1} alt="" />
                                <img src={socialicon2} alt="" />
                                <img src={socialicon3} alt="" />
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
