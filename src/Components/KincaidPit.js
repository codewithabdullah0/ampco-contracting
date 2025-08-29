import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'


function KincaidPit() {
  return (
      <div>
          <div className='container-fluid orange-building-div1'>
              <div className='container'>
                  <div className='orange-building-text1-div1'>
                      <h1>KINCAID PIT</h1>
                      <p>Jun 2019 – June 2020</p>
                  </div>
                  <div className='row orange-building-detail-row-div'>
                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Client</p>
                              <h3>United Rock Inc.</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Reference</p>
                              <h3>Matt Mallory 626.357.9508</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Contact Value</p>
                              <h3>$2,800,000</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Location</p>
                              <h3>6600 N. IRWINDALE AVE,
                                  IRWINDALE, CA 91702</h3>
                          </div>
                      </div>
                  </div>

                  <div>
                      <div className='building-img-div11'>
                          <img src={buildingimg1} className='img-fluid' alt="" />
                      </div>
                  </div>

              </div>
          </div>















          {/* ############# Section #### No #####  3 ################ */}


          <div className='container-fluid orange-building-scope-div1'>
              <div className='container'>
                  <div className='row '>
                      <div className='col-lg-7'>
                          <div className='orange-building-scope-text-div1'>
                              <h3>Project Scope:</h3>
                              <p>Throughout this ongoing project we have an eighty-foot cut through cobble, and export 6,000 tons of material per shift, while maintaining a one-to-one slope.</p>
                              <p>On Site we utilize and operate 850 Excavators, D-9 & D-10 Dozers and 6,000 Gallon water trucks to break down rock, then move and export materials via a group of streamlined haulers. Due to restrictions, we conduct this process throughout an evening shift, where our team safely orchestrates the entire process efficiently and maintains daily production goals.</p>
                              <p>On site, we utilize and operate 850 Excavators with various attachments, D-9 & D-10 Dozers, and 6,000-gallon water trucks.</p>
                              <p>Throughout the process we are able to maintain an extremely efficient load rate, which keeps the convoy of import and export haulers moving through the site without delay.</p>
                              </div>
                      </div>

                      <div className='col-lg-5 '>
                          <div className='orange-building-scope-img-div1'>
                              <img src={buildingimg2} className='img-fluid' alt="" />
                          </div>
                      </div>


                      <div className='col-lg-5 d-md-flex d-none align-items-center'>
                          <div className='orange-building-scope-img-div2'>
                              <img src={buildingimg3} className='img-fluid' alt="" />
                          </div>
                      </div>


                      <div className='col-lg-7 d-flex align-items-center '>
                          <div className='orange-building-scope-text2-div2'>
                              <h3>Challenges Faced:</h3>
                              <p>We keep and maintain grade while exporting material with a 185,000-pound excavator. The entire site is monitored 24 hours with G.P.S., Video and Load Tracking to ensure the schedule is constantly maintained.</p>
                              </div>
                      </div>


                      <div className='col-lg-5 d-md-none d-flex align-items-center'>
                          <div className='orange-building-scope-img-div2'>
                              <img src={buildingimg3} className='img-fluid' alt="" />
                          </div>
                      </div>
                  </div>
              </div>
          </div>
















          {/* ############# Section #### No #####  3 ################ */}

          <div className='container-fluid orange-building-related-div1'>
              <div className='container'>
                  <div className='orange-building-related-text1'>
                      <h2>Related Projects</h2>
                  </div>

                  <div className='row'>
                      <div className='col-lg-6'>
                          <div>

                              <div>
                                  <img src={relatedimg1} className='img-fluid' alt="" />
                              </div>

                              <div className='orange-building-related-text2-div22'>
                                  <div>
                                      <h1>Boeing Long Beach <br className='d-md-block d-none' /> Buildings 58 & 59</h1>
                                      <a href=""><div>Read More</div></a>
                                  </div>
                              </div>

                          </div>
                      </div>


                      <div className='col-lg-6'>
                          <div>

                              <div>
                                  <img src={relatedimg2} className='img-fluid' alt="" />
                              </div>

                              <div className='orange-building-related-text2-div22'>
                                  <div>
                                      <h1>GOOGLE SPRUCE <br className='d-md-block d-none' /> GOOSE</h1>
                                      <a href=""><div>Read More</div></a>
                                  </div>
                              </div>

                          </div>
                      </div>
                  </div>
              </div>
          </div>

      </div>
  )
}

export default KincaidPit
