import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'

function GreatPark() {
  return (
      <div>
          <div className='container-fluid orange-building-div1'>
              <div className='container'>
                  <div className='orange-building-text1-div1'>
                      <h1>GREAT PARK FORMER EL TORO MCAS</h1>
                      <p>2014 – 2017</p>
                  </div>
                  <div className='row orange-building-detail-row-div'>
                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Client</p>
                              <h3>Five Point Communities/ City of Irvine</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Reference</p>
                              <h3>Ted Woloshun 949.349.1065</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Contact Value</p>
                              <h3> $9,200,000</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Location</p>
                              <h3>EL TORO MCAS, IRVINE, CA</h3>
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
                              <p>AMPCO was awarded several phases of the decommissioning of the former El Toro MCAS to make way for the Great Park, including the abatement and demolition of District 4, CFD and Non CFD Crushing, Great Park Phase 1, Great Park District 5 Runways, Great Parks District 5 and Aqua Chinon Phase 3 Demo/Crushing. The projects were awarded and completed over several years. AMPCO has been on site since 2014 performing various phases of work, and continues to bid and win more phases of this project.</p>
                              <p>Projects included the installation and maintenance of site BMP’s, removal of universal and regulated wastes, abatement of asbestos and lead containing materials, demolition of structures, removal of underground utilities, site paving, site improvements, landscaping, backfill and compaction of utility trenches and foundations, as well as the onsite crushing of concrete and asphalt. Environmental remediation included the collection and disposal of universal and regulated wastes and the abatement of the interior and exterior of multiple structures. The site and structure demolition included the removal of 50 existing building structures totaling approximately 350,000 square feet, large quantities of underground utilities including miles of box culverts, storm drain, water, electrical duct banks and sewer lines throughout the 400-acre site. The project also included the removal of approximately six million square feet of 18” reinforced PCC concrete runway. Crushing of existing concrete to 2” minus base totaling 700,000 tons.</p>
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
                              <p>The removal of the former airport runways was a unique and challenging aspect of this project due to vast square footage and thickness of the materials to be removed. AMPCO mobilized the nation’s largest guillotine stomper to fracture the concrete prior. This allowed the concrete to be removed and transported in manageable pieces. AMPCO stomped approximately 100,000 square feet of concrete runways per day and removed, loaded and relocated approximately 5,000 cubic yards of concrete materials daily to the designated onsite stockpile two miles away.</p>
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

export default GreatPark
