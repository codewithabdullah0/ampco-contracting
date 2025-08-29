import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'


function OneWestside() {
  return (
      <div>
          <div className='container-fluid orange-building-div1'>
              <div className='container'>
                  <div className='orange-building-text1-div1'>
                      <h1>ONE WESTSIDE
                          PAVILION</h1>
                      <p>July 2019 – January 2020</p>
                  </div>
                  <div className='row orange-building-detail-row-div'>
                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Client</p>
                              <h3>Matt Construction Corporation</h3>
                          </div>
                      </div>

                      <div className='col-lg-3'>
                          <div className='orange-building-detail-div1'>
                              <p>Reference</p>
                              <h3>Sharon Novak 562-447-5562</h3>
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
                              <h3>10800 W. PICO BLVD, LOS ANGELES ,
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
                              <p>Westside Pavilion Mall consisted of over 600,000 SQFT of 3 story mall will subterranean and roof deck parking. AMPCO was contracted to perform the interior soft demolition for the conversion of the shopping mall into new commercial office space which was lease by Google. This scope of work included removal of all partion walls, drop down ceilings, MEP, flooring, store fronts, topping slabs.</p>
                              <p>Demolition of walls, ceilings, and store fronts was completed by S70 bobcats with grapple buckets and custom fabricated hooks. Flooring and topping slabs were removed via Terminator floor scrappers. For extensive topping slab removal, 1st we saw cut the slab and then removed using bobcat with breaker attachment. After floors we scrapped clean, AMPCO then bead blasted the floor to allow for new topping slab to affix to the structural deck concrete. MEP and ceiling detail removal was done use torch and detail was done using hand tools with laborers on 20ft scissor lifts.</p>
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
                              <p>At the start of the project owner imposed on AMPCO a civilian path of travel. This required AMPCO to work in section by section and to coordinate with Matt Construction to create barricades for path of travel. Also AMPCO had challenge of loading out debris at productive rate. Typical trash chutes are 4ft x 4ft but large debris such as metal studs would get jammed and need to be dislodged. Due to this challenge AMPCO worked with scaffold company to create custom 8ft x 8ft trash chute out of scaffolding and plywood.</p>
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

export default OneWestside
