import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'


function Culver() {
  return (
      <div>
          <div className='container-fluid orange-building-div1'>
              <div className='container'>
                  <div className='orange-building-text1-div1'>
                      <h1>CULVER STUDIOS</h1>
                      <p>June 2018 – Present</p>
                  </div>
                  <div className='row orange-building-detail-row-div'>
                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Client</p>
                              <h3>Swinerton</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Reference</p>
                              <h3>Chris Spencer 946.622.7077</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Contact Value</p>
                              <h3>$21,000,500</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Location</p>
                              <h3>9336 WASHINGTON BLVD
                                  CULVER CITY, CA</h3>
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
                              <p>A treasured television and film studio, consisted of 300,000 square feet of buildings and structures located on a 14-acre site. AMPCO was contracted to complete the demolition of the structures and site improvements throughout the facility. Additionally, contracted for the excavation and export of 90,000+ CY of arsenic impacted dirt to prepare the site for a new 3 story underground in preparation for Amazon.</p>
                              <p>We have safely abated and demolished a 5 story building with more 220,000 square feet of film studios, offices of a steel and concrete office building and 77,000 square feet of parking structure.</p>
                              <p>The demolition consisted of the complete demolition of thirteen structures totaling 300,000 square feet and 165,000 square feet of site asphalt, concrete and landscaping, using a high-reach excavator, support excavators and other heavy demolition equipment. All building slabs, footings and underground utilities were removed, with all demolition debris removed from the site. We removed existing beam with a high reach with extra safety precautions in place because the beams had to be lifted (over 50ft) and removed.</p>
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
                              <p>Residential neighborhood with houses surrounding site, within 10-20 feet of 60-ft. high buildings walls that were being demolished. While dust, noise and vibration concerns are a challenge on most projects, the very close vicinity of the neighboring homes was a major safety concern. AMPCO deployed the proper type and amount of equipment and manpower so that these tall building walls were demolished safely without any incidents.</p>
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

export default Culver
