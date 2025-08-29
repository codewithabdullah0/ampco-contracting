import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'

function Porsche() {
  return (
      <div>
          <div className='container-fluid orange-building-div1'>
              <div className='container'>
                  <div className='orange-building-text1-div1'>
                      <h1>PORSCHE TEST
                          EXPERIENCE</h1>
                      <p>May 2013- July 2016</p>
                  </div>
                  <div className='row orange-building-detail-row-div'>
                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Client</p>
                              <h3>Watson Land Company & Porsche Cars North America</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Reference</p>
                              <h3>Chris Trujillo 310.952.6432</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Contact Value</p>
                              <h3>$13,800,000</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Location</p>
                              <h3>19800 S. MAIN STREET
                                  CARSON, CA 90745</h3>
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
                              <p>Demolish driving range infrastructure and buildings. Removal of underground transite pipe and other miscellaneous structures. Import 500,000 CY of material and fill to a total cover depth of 6’. Install DTSC-approved landfill cap, which included GCL membrane/HDPE landfill membrane, to protect the test track and the Porsche Experience Center for years to come. Installation of HDPE methane gas collection system throughout the site. Construction manage and perform contractor assist work for piling excavation, foundation, utility installation and paving trades. Mass grade and finish grade for test track +/- .10</p>
                              <p>AMPCO employed its large fleet of excavators for the demolition and hazardous soil remediation and removals. Then 657 scrapers and D9 bull dozers were used to fill, compact and mass grade the entire site. Dozers, blades and other equipment were utilized to finish grade and build the test track.</p>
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
                              <p>Navigating the design changes were significant. Porsche North America changed designs nearly every month to create the most forward-thinking test track in the world. Every design change affected the landfill cap, which in turn required the approval of all the lead agencies, including DTSC- AQMD- County of L.A and the City of Carson. AMPCO played a vital role in expediting the approval process and implementing the change orders.</p>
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

export default Porsche
