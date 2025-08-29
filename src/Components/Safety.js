import React from 'react'
import './Safety.css'

import safetyimg1 from '../Images/Rectangle 41073 (1).png'

import cardsvg1 from '../Images/Group 1000008803.svg'
import cardsvg2 from '../Images/Group (35).svg'
import cardsvg3 from '../Images/Group 1000008533 (1).png'
import cardsvg4 from '../Images/Group 1000008536 (2).svg'
import cardsvg5 from '../Images/Group 1000008534.svg'
import cardsvg6 from '../Images/Group 1000008535.svg'

import practicesvg from '../Images/Group (36).svg'

import arrowvector from '../Images/Vector (26).svg'

import craneimg1 from '../Images/image 1938.png'


function Safety() {
  return (
    <div>

        <div className='container-fluid safety-banner-div1'>
            <div className='container'>
                <div className='safety-banner-text-div1'>
                    <ul>
                          <li>At AMPCO Contracting</li>
                    </ul>
                      <h1>Safety Is Priority</h1>
                      <p>Our company has empowered all employees to “Stop The Work” if he or she sees any situation or practice that they believe is unsafe. "STOP The Work" is Standard Operating Procedure within AMPCO's safety program.</p>
                      <p>Every employee has the power and responsibility to challenge unsafe work practices and situations.</p>
                </div>

                <div>
                    <img src={safetyimg1} className='img-fluid' alt="" />
                </div>

                <div className='safety-banner-text-div2'>
                      <h1>Safety Leads to Operational Excellence</h1>
                      <p>Field supervisors and superintendents have been given “Carte Blanche” to make every job site meet AMPCO’s Safety Standards.</p>
                      <p>If we need anything to eliminate or reduce a hazard, our field supervisors have been directed to buy it, rent it, or build it without delay. We maintain OSHA compliance at all times and refuse to accept anything less from any members of our team.</p>
                      <p>There is no job so important and no service so urgent that we cannot take time to perform our work safely.</p>
                      <p>Our Safety Program begins with our Injury and Illness Prevention Program (IIPP). The IIPP is thorough and all of our employees are required to understand and comply with it.</p>
                      <p>Our Project Managers, General Superintendents, Supervisors and Lead Men have completed OSHA 30 training and have demonstrated the ability to recognize and abate safety hazards. These are our “Competent Persons”.</p>
                </div>
            </div>
        </div>















          {/* ############# Section #### No #####  3 ################ */}


        <div className='container-fluid safety-practice-div1'>
            <div className='practice-svg-div1'> 
                <img src={practicesvg} />
            </div>
            <div className='container'>
                <div className='safety-practice-text-div1'>
                      <h2>Our Best Practice</h2>
                </div>

                <div className='row safety-cards-row-div1'>

                    <div className='col-lg-4'>
                          <div className='safety-practice-card-div1'>
                            <div className='safety-practice-card-img1'>
                                <img src={cardsvg1} alt="" />
                            </div>
                              <p>Our team upon hiring goes through an extensive in-house training program. AMPCO’s Safety Division holds training meetings covering a minimum of one topic per month. Topics include:</p>
                              <div className='safety-practice-card-li1'>
                                <ul>
                                      <li>Fall Protection</li>
                                      <li> Torch Cutting</li>
                                      <li>Heat Illness</li>
                                      <li>Welding</li>
                                      <li> Ladders & Scaffolds</li>
                                </ul>
                                  <ul>
                                      <li>Fire Watch</li>
                                      <li>Hazardous Energy</li>
                                      <li>First Aid</li>
                                      <li>Traffic Control</li>
                                      <li>CPR</li>
                                  </ul>
                                
                              </div>
                        </div>
                    </div>


                      <div className='col-lg-4'>
                          <div className='safety-practice-card-div1'>
                              <div className='safety-practice-card-img1'>
                                  <img src={cardsvg2} alt="" />
                              </div>
                              <p>The next line of defense in AMPCO’s safety program is Activity Hazard Analysis (AHA). This is where all potential hazards associated with the project are identified, and communicated to the engineering and administrative controls. Included in the AHA is a Risk Assessment Code (RAC). This matrix calculates the severity and probability of each hazard and provides an overall risk level.</p>
                          </div>
                      </div>


                      <div className='col-lg-4'>
                          <div className='safety-practice-card-div1'>
                              <div className='safety-practice-card-img1'>
                                  <img src={cardsvg3} alt="" />
                              </div>
                              <p>At AMPCO, the Field Supervisors conduct a site-specific safety meeting weekly. The Health & Safety Division audits and inspects each job site a minimum of once a week. Safety inspections range from once a week to every work day depending on the risk assessment in the AHA.</p>
                              </div>
                      </div>


                      <div className='col-lg-4'>
                          <div className='safety-practice-card-div1'>
                              <div className='safety-practice-card-img1'>
                                  <img src={cardsvg4} alt="" />
                              </div>
                              <p>There is also training provided for site specific duties or tasks as needed.</p>
                              </div>
                      </div>


                      <div className='col-lg-4'>
                          <div className='safety-practice-card-div1'>
                              <div className='safety-practice-card-img1'>
                                  <img src={cardsvg5} alt="" />
                              </div>
                              <p>Site-specific safety begins with audits from personnel who are trained to recognize environmental & occupational hazards.</p>
                              </div>
                      </div>


                      <div className='col-lg-4'>
                          <div className='safety-practice-card-div1'>
                              <div className='safety-practice-card-img1'>
                                  <img src={cardsvg6} alt="" />
                              </div>
                              <p>Following which, a site engineering survey is performed and documented for, necessary steps of action both preventive and corrective in nature.</p>
                              </div>
                      </div>



                </div>

            </div>
        </div>









          <div className='container-fluid home-number-div1'>
              <div className='container'>
                  <div className='home-number-text-div1'>
                      <p>In the numbers</p>
                      <h3>Over 15 years of service</h3>
                  </div>
                  <div className='row'>
                      <div className='col-lg-3 col-6'>
                          <div className='home-number-text2-div2'>
                              <h2>200+</h2>
                              <div></div>
                              <p>Clients</p>
                          </div>
                      </div>

                      <div className='col-lg-3 col-6'>
                          <div className='home-number-text2-div2'>
                              <h2>1500+</h2>
                              <div></div>
                              <p>Projects Completed</p>
                          </div>
                      </div>

                      <div className='col-lg-3 col-6'>
                          <div className='home-number-text2-div2'>
                              <h2>290+</h2>
                              <div></div>
                              <p>Employees</p>
                          </div>
                      </div>

                      <div className='col-lg-3 col-6'>
                          <div className='home-number-text2-div2'>
                              <h2>30+</h2>
                              <div></div>
                              <p>Operating States</p>
                          </div>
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

export default Safety
