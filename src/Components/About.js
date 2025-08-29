import React from 'react'
import './About.css'

import bannerimg1 from '../Images/image 91.png'
import bannerimg2 from '../Images/image 96.png'

import bannerimg3 from '../Images/Rectangle 41090.png'
import bannerimg4 from '../Images/Rectangle 41091.png'
import bannerimg5 from '../Images/Rectangle 41092.png'
import bannerimg6 from '../Images/Rectangle 41093 (2).png'


import visionsvg1 from '../Images/Group 1000008528.svg'
import visionsvg2 from '../Images/Group 1000008532.svg'


import teamimg1 from '../Images/Rectangle 41098 (1).png'



function About() {
    return (
        <div>

            <div className='container-fluid about-banner-div1'>
                <div className='container'>
                    <div>


                        <div className='about-banner-text-div1'>
                            <h2>We Create Thing <br className='d-md-block d-none' /> That Matter</h2>
                            <p>AMPCO Contracting, Inc. has spent the last decade building <br className='d-md-block d-none' /> a reputation for superior demolition, environmental and <br className='d-md-block d-none' /> earthwork services throughout California.</p>
                        </div>






                        <div className='about-banner-img-div11'>
                            <div className='about-banner-img1-div1'>
                                <img src={bannerimg1} alt='' />
                            </div>
                            <div className='about-banner-img2-div2'>
                                <div className='about-banner-img3-div3'>
                                    <img src={bannerimg2} alt="" />
                                </div>
                                <div className='about-banner-count-textdiv1'>
                                    <div>
                                        <h2>200+</h2>
                                        <h3>Clients Developers and <br className='d-md-block d-none' /> Construction Firms</h3>
                                    </div>
                                    <div>
                                        <h2>1500+</h2>
                                        <h3>Multi-trade projects <br className='d-md-block d-none' /> completed</h3>
                                    </div>
                                    <div>
                                        <h2>30+</h2>
                                        <h3>Operating <br className='d-md-block d-none' /> States</h3>
                                    </div>
                                </div>
                            </div>
                        </div>







                        <div className='about-banner-why-us-textdiv1'>
                            <h4>Why Us?</h4>
                            <h2>Driving Growth through Vision and Precision</h2>
                            <p>By combining an entrepreneurial spirit with precise project and business management practices, AMPCO has grown from a small local contractor to a regional powerhouse with more than $70 million in annual revenues in just 10 years. We are now poised for exponential growth in new markets.</p>
                            <p> Started by Andrew Pennor in 2004, AMPCO has grown into one of the largest preconstruction contractors in the California. However, the goal was never to be the biggest, it’s to be the best.</p>
                            <p>AMPCO has spent endless hours honing its operations and project management expertise in order to be one of the most competitive demolition, abatement and earthwork contractors, while providing premiere service to all its clients.</p>
                        </div>










                        <div className=' about-whyus-img1-div1'>

                            <div className='about-whyus-img2'>
                                <img src={bannerimg3} alt="" />
                            </div>

                            <div className=' about-whyus-img3'>
                                <img src={bannerimg4} alt="" />
                            </div>

                            <div className=' about-whyus-img4'>

                                <div className=' about-whyus-img5'>
                                    <img src={bannerimg5} alt="" />
                                </div>
                                <div className=' about-whyus-img6'>
                                    <img src={bannerimg6} alt="" />
                                </div>

                            </div>
                        </div>









                        <div className='about-banner-why-us-textdiv1'>
                            <h2>Licensing Expertise in Demolition</h2>
                            <p>We realized early on that in order to provide truly comprehensive preconstruction services, we needed to be licensed experts in all aspects of demolition, environmental abatement and earthwork. AMPCO holds all licenses pertaining to these three major components of preconstruction. This allows AMPCO to vertically integrate all it services into a turnkey approach to service our clients.</p>
                            <p>By having one of the most comprehensive licensing portfolios, AMPCO is allowed more flexibility with production and project management. This leads to tighter schedules that often come in under budget and before the deadline. We maintain a crew that is versatile between all preconstruction scopes so many of the same team members are on the job through each phase of the project, ensuring production levels are maintained from day one.</p>
                        </div>
                    </div>
                </div>
            </div>
















            <div className='container-fluid about-vision-div11'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-4 about-vision-col1-div1'>
                            <div>
                                <h3>Our Vision & Values</h3>
                                <p>Our vision, mission, and values shape our high-performance culture at AMPCO.</p>
                            </div>
                        </div>

                        <div className='col-lg-4 about-vision-col2-div1'>
                            <div>
                                <div>
                                    <img src={visionsvg1} alt="" />
                                </div>
                                <h3>Values</h3>
                                <p>Focused on safety for success. People at our core. Clients are valued partners. Equal success together.</p>
                            </div>
                        </div>

                        <div className='col-lg-4 about-vision-col2-div1'>
                            <div>
                                <div>
                                    <img src={visionsvg2} alt="" />
                                </div>
                                <h3>Vision</h3>
                                <p>Providing superior site packages to streamline the preconstruction process.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>














            <div className='container-fluid about-team-div1'>
                <div className='container'>

                    <div className='about-team-text1-div1'>
                        <h2>Our Executive Team</h2>
                        <p>AMPCO CONTRACTING, INC. DIRECTORY</p>
                        <div className='row'>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Andrew Pennor</h4>
                                    <p>Chairman</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Tim Vitta</h4>
                                    <p>Chief Financial Officer</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Reggie Kama</h4>
                                    <p>Chief Operations Officer</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Joe Ha</h4>
                                    <p>Executive Vice President</p>
                                </div>
                            </div>

                        </div>
                    </div>





                    <div className='about-team-text1-div1'>
                        <h2>Our Accounting Team</h2>
                        <p>AMPCO CONTRACTING, INC. DIRECTORY</p>
                        <div className='row'>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Susan Tarsut</h4>
                                    <p>Controller</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Aris Dias</h4>
                                    <p>Assistant Controller</p>
                                </div>
                            </div>

                        </div>
                    </div>





                    <div className='about-team-text1-div1'>
                        <h2>Our Executive Team</h2>
                        <p>AMPCO CONTRACTING, INC. DIRECTORY</p>
                        <div className='row'>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Michael Parizo</h4>
                                    <p>Director of Operations</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Michael Donnelly</h4>
                                    <p>Senior Project Manager</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Adrian Moreno</h4>
                                    <p>General Superintendent (Demolition)</p>
                                </div>
                            </div>

                        </div>
                    </div>









                    <div className='about-team-text1-div1'>
                        <h2>Our Executive Team</h2>
                        <p>AMPCO CONTRACTING, INC. DIRECTORY</p>
                        <div className='row'>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Robert West</h4>
                                    <p>Sales Manager</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Joe Olivo</h4>
                                    <p>Earthwork Division Manager (Estimating)</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Corey Howard</h4>
                                    <p>Chief Estimator (Demolition)</p>
                                </div>
                            </div>

                            <div className='col-lg-3 col-6'>
                                <div className='about-team-member-div1'>
                                    <img src={teamimg1} className='img-fluid' alt="" />
                                    <h4>Junior Solorio</h4>
                                    <p>Chief Estimator (Demolition)</p>
                                </div>
                            </div>

                        </div>
                    </div>


                </div>
            </div>

        </div>
    )
}

export default About
