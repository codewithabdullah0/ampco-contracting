import React from 'react'

import clientlogo4 from '../Images/2017-SnyderLangston_full-logo_large (1).png'
import clientlogo5 from '../Images/3826111_Kiewit-Ca-color (1).png'
import clientlogo6 from '../Images/camden-property-trust-logo (1).png'
import clientlogo7 from '../Images/CW-Driver_Companies-LOGO (1).png'
import clientlogo9 from '../Images/img-2-1 (1).png'
import clientlogo8 from '../Images/five-point-logo (1).png'
import clientlogo19 from '../Images/Grey-Star-300x300 (1).png'
import clientlogo3 from '../Images/img-6 (1).png'
import clientlogo2 from '../Images/img-7 (1).png'
import clientlogo20 from '../Images/img-8 (1).png'
import clientlogo12 from '../Images/img-9 (1).png'
import clientlogo1 from '../Images/img-10 (2).png'
import clientlogo11 from '../Images/img-11 (1).png'
import clientlogo14 from '../Images/img-12 (1).png'
import clientlogo18 from '../Images/img-13 (1).png'
import clientlogo13 from '../Images/img-14 (1).png'
import clientlogo16 from '../Images/Lennar-Homes-of-California (1).png'
import clientlogo15 from '../Images/logo-suffolk (1).png'
import clientlogo10 from '../Images/shea-logo (1).png'
import clientlogo17 from '../Images/Wilson-Meany (1).png'

import bannerimg11 from '../Images/image 1949.png'

import svglogo1 from '../Images/Group 1000008652.svg'
import svglogo2 from '../Images/Group 1000008654.svg'
import svglogo3 from '../Images/Group 1000008722.png'
import svglogo4 from '../Images/Group 1000008785.svg'
import svglogo5 from '../Images/Group 1000008778.svg'
import svglogo6 from '../Images/Group 1000008725 (1).svg'



import approchimg1 from '../Images/Rectangle 41204.png'

import approchsvg1 from '../Images/Group 1000008528.svg'
import approchsvg2 from '../Images/Group 1000008532.svg'

import memberlogo1 from '../Images/download-2.png'
import memberlogo2 from '../Images/img-1-2.png'
import memberlogo3 from '../Images/img-2-2.png'
import memberlogo4 from '../Images/img-5-1.png'
import memberlogo5 from '../Images/img-7-1.png'
import memberlogo6 from '../Images/img-6-1.png'
import memberlogo7 from '../Images/img-3-2.png'

import arrowvector from '../Images/Vector (26).svg'

import craneimg1 from '../Images/image 1938.png'

import playbtn from '../Images/Group 1000008819.svg'


import './Home.css'





function Home() {
  return (
    <div>

      <div className='container-fluid home-banner-div1'>
        <div className='container'>
          <div className='row home-banner-row-div1'>
            <div className='col-lg-7 '>
              <div className='home-banner-text1-div'>
                <h1>Demolition, Earthwork, <br className='d-md-block d-none' /> & Environmental  </h1>
              </div>
            </div>

            <div className='col-lg-5'>
              <div className='home-banner-text2-div'>
                <div>
                  <p>Clients
                    Developers and <br className='d-md-block d-none' /> Construction Firms</p>
                  <h3>200+</h3>
                </div>
                <div>
                  <p>Multi-trade projects <br className='d-md-block d-none' /> completed</p>
                  <h3>1500+</h3>
                </div>
              </div>
            </div>

            <div className='banner-img-div11'>
              <div className='position-relative'>
                <img src={bannerimg11} className='img-fluid' alt="" />
                <img src={playbtn} className='home-banner-play-btn1' alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>














      {/* ############# Section #### No #####  2 ################ */}

      <div className='container-fluid home-approch-div1'>
        <div className='container'>
          <div className='row '>
            <div className='col-lg-6 approch-col-div1'>
              <div className='home-approch-text1-div1'>
                <p>A Better</p>
                <div className='home-approch-text2-div2'>
                  <div>
                    <h2>APPROACH TO <br />
                      DEMOLITION</h2>
                  </div>
                  <div>
                    <h3>20+</h3>
                    <p>Years Of Service</p>
                  </div>
                </div>


                <div className='home-approch-vision-div'>
                  <div className='home-approch-visiontext-div'>
                    <div className='home-approch-img-div'>
                      <img src={approchsvg1} alt="" />
                    </div>
                    <div>
                      <h4>Values</h4>
                      <p>Focused on safety for success. People at our core. Clients are valued partners. Equal success together.</p>
                    </div>
                  </div>

                  <div className='home-approch-lin11'></div>

                  <div className='home-approch-visiontext-div'>
                    <div className='home-approch-img-div'>
                      <img src={approchsvg2} alt="" />
                    </div>
                    <div>
                      <h4>Vision</h4>
                      <p>Providing superior site packages to streamline the preconstruction process.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-lg-6 approch-col-div2'>
              <div>
                <img src={approchimg1} className='img-fluid' alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>














      {/* ############# Section #### No #####  3 ################ */}


      <div className='container-fluid home-member-div1'>
        <div className='container '>
          <div className='row align-items-center'>
            <div className='col-lg-4 home-member-col-div1'>
              <div className='home-member-text-div1'>
                <h1>Membership <br /> <span>and Affiliations</span></h1>
              </div>
            </div>

            <div className='col-lg-8'>
              <div className='home-member-logo-row-div1'>
                <img src={memberlogo1} alt="" />
                <img src={memberlogo2} alt="" />
                <img src={memberlogo3} alt="" />
                <img src={memberlogo4} alt="" />
                <img src={memberlogo5} alt="" />
                <img src={memberlogo6} alt="" />
                <img src={memberlogo7} alt="" />

              </div>
            </div>
          </div>
        </div>
      </div>














      {/* ############# Section #### No #####  4 ################ */}

      <div className='container-fluid home-build-div11' id='services'>
        <div className='container'>
          <div className='home-build-text1-div1'>
            <div>
              <p>We Build</p>
              <h1>The Structure And Infrastructure</h1>
            </div>
            <div className='home-build-btn-div1'>
              <a href="">
                <div>All Services <span><img src={arrowvector} alt="" /></span></div>
              </a>
            </div>
          </div>

          <div className='row home-build-card-row-div1'>

            <div className='col-lg-6'>
              <div className='home-build-card-div1'>
                <div className='home-build-img22-div1'>
                  <img src={svglogo4} alt="" />
                </div>
                <div>
                  <h1>EARTHWORK</h1>
                  <div className='home-build-card-ul-div1'>
                    <ul>
                      <li>Basement Excavation</li>
                      <li>Mass Grading</li>
                      <li>Blasting</li>
                    </ul>
                    <ul>
                      <li>Import and Export</li>
                      <li>Rough and Finish Grading</li>
                      <li>3D Modeling</li>
                    </ul>
                  </div>
                </div>

                <div className='home-build-card-btn1'>
                  <a href="">
                    <div><img src={arrowvector} alt="" /></div>
                  </a>
                </div>
              </div>
            </div>




            <div className='col-lg-6'>
              <div className='home-build-card-div2'>
                <div className='home-build-img22-div1'>
                  <img src={svglogo3} alt="" />
                </div>
                <div>
                  <h1>SPECIAL PROJECTS</h1>
                  <div className='home-build-card-ul-div1'>
                    <ul>
                      <li>Concrete Cutting</li>
                      <li>Trenching and Excavation</li>
                      <li>Underground Utilities</li>
                    </ul>
                    <ul>
                      <li>Interior Demolition</li>
                      <li>Site Concrete and Asphalt</li>
                      <li>Site Packages</li>
                    </ul>
                  </div>
                </div>

                <div className='home-build-card-btn2'>
                  <a href="">
                    <div><img src={arrowvector} alt="" /></div>
                  </a>
                </div>
              </div>
            </div>






            <div className='col-lg-6'>
              <div className='home-build-card-div2'>
                <div className='home-build-img22-div1'>
                  <img src={svglogo1} alt="" />
                </div>
                <div>
                  <h1>ASSET RECOVERY</h1>
                  <div className='home-build-card-ul-div1'>
                    <ul>
                      <li>Disposition Analysis</li>
                      <li>Recycling Management</li>
                      <li>Plant Liquidation</li>
                    </ul>
                    <ul>
                      <li>Equipment Salvage</li>
                      <li>Equipment Rigging and Relocation</li>
                      <li>3D Modeling</li>
                    </ul>
                  </div>
                </div>

                <div className='home-build-card-btn2'>
                  <a href="">
                    <div><img src={arrowvector} alt="" /></div>
                  </a>
                </div>
              </div>
            </div>







            <div className='col-lg-6'>
              <div className='home-build-card-div2'>
                <div className='home-build-img22-div1'>
                  <img src={svglogo2} alt="" />
                </div>
                <div>
                  <h1>FACILITY CLOSURE</h1>
                  <div className='home-build-card-ul-div1'>
                    <ul>
                      <li>Consulting</li>
                      <li>Asset recovery valuation</li>
                      <li>Specification development</li>
                    </ul>
                    <ul>
                      <li>Site preparation</li>
                      <li>Decommissioning project analysis</li>
                      <li>Specification development</li>
                    </ul>
                  </div>
                </div>

                <div className='home-build-card-btn2'>
                  <a href="">
                    <div><img src={arrowvector} alt="" /></div>
                  </a>
                </div>
              </div>
            </div>






            <div className='col-lg-6'>
              <div className='home-build-card-div2'>
                <div className='home-build-img22-div1'>
                  <img src={svglogo5} alt="" />
                </div>
                <div>
                  <h1>STRUCTURE DEMOLITION</h1>
                  <div className='home-build-card-ul-div1'>
                    <ul>
                      <li>Asset Recovery</li>
                      <li>Structural Demolition</li>
                      <li>Interior Demolition</li>
                    </ul>
                    <ul>
                      <li>Facility Closures</li>
                      <li>Site Demolition</li>
                      <li>On Site Crushing</li>
                    </ul>
                  </div>
                </div>

                <div className='home-build-card-btn2'>
                  <a href="">
                    <div><img src={arrowvector} alt="" /></div>
                  </a>
                </div>
              </div>
            </div>





            <div className='col-lg-6'>
              <div className='home-build-card-div2 home-build-card-div33'>
                <div className='home-build-img22-div1'>
                  <img src={svglogo6} alt="" />
                </div>
                <div>
                  <h1>ENVIRONMENTAL REMEDIATION</h1>
                  <div className='home-build-card-ul-div1'>
                    <ul>
                      <li>PCB Abatement</li>
                      <li>Ex- Situ Remediation</li>
                      <li>Tank Decommissioning</li>
                    </ul>
                    <ul>
                      <li>Mold Remediation</li>
                      <li>In- Situ Remediation</li>
                      <li>Tank Decommissioning</li>
                    </ul>
                  </div>
                </div>

                <div className='home-build-card-btn2'>
                  <a href="">
                    <div><img src={arrowvector} alt="" /></div>
                  </a>
                </div>
              </div>
            </div>



          </div>
        </div>
      </div>
















      {/* ############# Section #### No #####  5 ################ */}

      <div className='container-fluid home-industry-div1'>
        <div className=''>
          <div className='home-industry-text-div11'>
            <h2>Industry Partners</h2>
          </div>
          <div className='home-industry-logo-div11'>
            <div>
              <img src={clientlogo1} alt='' />
            </div>
            <div>
              <img src={clientlogo2} alt='' />
            </div>
            <div>
              <img src={clientlogo3} alt='' />
            </div>
            <div>
              <img src={clientlogo4} alt='' />
            </div>
            <div>
              <img src={clientlogo5} alt='' />
            </div>
            <div>
              <img src={clientlogo6} alt='' />
            </div>
            <div>
              <img src={clientlogo7} alt='' />
            </div>
            <div>
              <img src={clientlogo8} alt='' />
            </div>
            <div>
              <img src={clientlogo9} alt='' />
            </div>
            <div>
              <img src={clientlogo10} alt='' />
            </div>
            <div>
              <img src={clientlogo11} alt='' />
            </div>
            <div>
              <img src={clientlogo12} alt='' />
            </div>
            <div>
              <img src={clientlogo13} alt='' />
            </div>
            <div>
              <img src={clientlogo14} alt='' />
            </div>
            <div>
              <img src={clientlogo15} alt='' />
            </div>
            <div>
              <img src={clientlogo16} alt='' />
            </div>
            <div className='home-industry-client-logo-17'>
              <img src={clientlogo17} alt='' />
            </div>
            <div>
              <img src={clientlogo18} alt='' />
            </div>
            <div className='home-industry-client-logo-17'>
              <img src={clientlogo19} alt='' />
            </div>
            <div>
              <img src={clientlogo20} alt='' />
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

export default Home
