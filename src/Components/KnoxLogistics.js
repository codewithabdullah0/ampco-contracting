import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'


function KnoxLogistics() {
  return (
    <div>
          <div>
              <div className='container-fluid orange-building-div1'>
                  <div className='container'>
                      <div className='orange-building-text1-div1'>
                          <h1>KNOX LOGISTICS
                              BUSINESS CENTER</h1>
                          <p>November 2016 – Ongoing</p>
                      </div>
                      <div className='row orange-building-detail-row-div'>
                          <div className='col-lg-3'>
                              <div className='orange-building-detail-div1'>
                                  <p>Client</p>
                                  <h3>Trammell Crow Company</h3>
                              </div>
                          </div>

                          <div className='col-lg-3'>
                              <div className='orange-building-detail-div1'>
                                  <p>Reference</p>
                                  <h3>Dave Drake 949.400.6065</h3>
                              </div>
                          </div>

                          <div className='col-lg-3'>
                              <div className='orange-building-detail-div1'>
                                  <p>Contact Value</p>
                                  <h3>$6,500,000</h3>
                              </div>
                          </div>

                          <div className='col-lg-3'>
                              <div className='orange-building-detail-div1'>
                                  <p>Location</p>
                                  <h3>
                                      22780 HARLEY KNOX B LVD, PERRIS,
                                      CA 92571</h3>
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
                                  <p>Our earthwork division drilled and blasted 250,000 CY of bedrock formation to prepare a 35-acre site for a 770,000 SF industrial building. Excavation was performed to 35’ in depth is some areas. There was breaking and processing of oversized rock. This included relocation of rock and mass grading of 35-acres, including building pads, parking lot, curb and gutter. Installation of underground utilities included: water, storm drain, and sewer on and off site. Installation of a dry utilities included a 33 Kwv Edison Electrical system.</p>
                                  <p>All rock was blasted using an ammonium nitrate compound. Each boring hole was drilled 6 ft. on center and to a depth of 12 ft. Once rock was blasted, AMPCO utilized a D11 Dozer with a ripper to loosen the fill material and separate any granite that could not be picked up by the scraper. Once material was separated, a fleet of 657 (8 EA) Scrapers, along with the proper support equipment, moved approximately 250,000 CY of material to complete the building pad section. AMPCO effectively assisted ownership in the design-build process of the civil portion of the work to effectively manage the blasting and the processing of the oversized rock making this project financially feasible for ownership.</p>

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
                                  <p>AMPCO assisted ownership to turn what industrial developers thought was financially unbuildable into a well-managed, financially-effective site. In addition, AMPCO was able to effectively manage all unforeseen subsurface conditions, and unprecedented rain events, while maintaining the project schedule</p>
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
    </div>
  )
}

export default KnoxLogistics
