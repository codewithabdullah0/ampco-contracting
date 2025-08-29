import React from 'react'
import './Projects.css'

import projectimg1 from '../Images/Rectangle 41130.png'
import projectimg2 from '../Images/Rectangle 41136.png'
import projectimg3 from '../Images/Rectangle 41139.png'
import projectimg4 from '../Images/Rectangle 41142.png'
import projectimg5 from '../Images/Rectangle 41143.png'
import projectimg6 from '../Images/Rectangle 41144.png'
import projectimg7 from '../Images/Rectangle 41151.png'
import projectimg8 from '../Images/Rectangle 41152.png'
import projectimg9 from '../Images/Rectangle 41153.png'

import profileimg from '../Images/Group 1000008789.svg'

import arrowvector from '../Images/Vector (26).svg'

import { Link } from 'react-router-dom'
import craneimg1 from '../Images/image 1938.png'



function Projects() {
    return (
        <div>

            <div className='container-fluid project-banner-div1'>
                <div className='container'>
                    <div className='project-banner-text1-div1'>
                        <h1>Projects</h1>
                        <p>Home / <span>Projects</span></p>
                    </div>


                    <div className='row project-detail-row-div1'>
                        <div className='col-lg-6'>
                            <Link to='/orange-building'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg1} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Swinerton Builders</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>Country of Orange Building  14</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/boeingbeach'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg2} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: The Boeing Company</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>Boeing Long Beach Building 58 & 59</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/googlespruce'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg3} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Matt Construction Corporation</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>Google Spruce Goose</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/onewestside'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg4} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Matt Construction</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>One Westside Pavilion</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/knoxlogistics'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg5} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Trammell Crow Company</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>Knox logistics business center</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/greatpark'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg6} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Five Point Communities/ City ...</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>GREAT PARK FORMER EL TORO MCAS</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/kincaidPit'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg7} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: United Rock Inc.</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>KINCAID PIT</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/porsche'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg8} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Watson Land Company & ...</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>PORSCHE TEST EXPERIENCE</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>



                        <div className='col-lg-6'>
                            <Link to='/culver'>
                                <div className='project-detail-img-div1'>
                                    <div>
                                        <img src={projectimg9} className='img-fluid' alt="" />
                                    </div>
                                    <div className='project-detail-main-div1'>

                                        <div className='project-profile-text-div1'>
                                            <img src={profileimg} alt="" />
                                            <p><span>Client</span>: Swinerton</p>
                                        </div>

                                        <div className='project-name-detail-div1'>
                                            <div>
                                                <h1>CULVER STUDIOS</h1>
                                            </div>
                                            <div className='project-name-detail-btndiv1'>
                                                <a href="">
                                                    <div><img src={arrowvector} alt="" /></div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>


                    </div>
                </div>
            </div>















            <div className='container-fluid home-ready-div1'>
                <div className='container'>
                    <div className='row'>

                        <div className='col-lg-5 position-relative d-md-none d-block'>
                            <div className='home-crane-img-div1'>
                                <img src={craneimg1} className='img-fluid' alt="" />
                            </div>
                        </div>

                        <div className='col-lg-7'>
                            <div className='home-ready-text-div11'>
                                <h2>Ready To Work Together ?</h2>
                                <p>Here at AMPCO, we believe that simplicity is the key to success.</p>
                                <p>We apply our extensive experience and outstanding project management skills to get the job done right the first time, on time, and on budget.</p>
                                <div>
                                    <a href="">
                                        <div>Get a Quote<span><img src={arrowvector} alt="" /></span></div>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className='col-lg-5 position-relative d-md-block d-none'>
                            <div className='home-crane-img-div1'>
                                <img src={craneimg1} className='img-fluid' alt="" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Projects
