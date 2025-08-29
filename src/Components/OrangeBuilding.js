import React from 'react'
import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'



function OrangeBuilding() {
  return (
    <div>
      <div className='container-fluid orange-building-div1'>
        <div className='container'>
          <div className='orange-building-text1-div1'>
            <h1>County of Orange Building 14</h1>
            <p>November 2019 – March 2020</p>
          </div>
          <div className='row orange-building-detail-row-div'>
            <div className='col-lg-3'>
              <div className='orange-building-detail-div1'>
                <p>Client</p>
                <h3>Swinerton Builders</h3>
              </div>
            </div>

            <div className='col-lg-3'>
              <div className='orange-building-detail-div1'>
                <p>Reference</p>
                <h3>Michael Froys</h3>
              </div>
            </div>

            <div className='col-lg-3'>
              <div className='orange-building-detail-div1'>
                <p>Contact Value</p>
                <h3>$10,704,860</h3>
              </div>
            </div>

            <div className='col-lg-3'>
              <div className='orange-building-detail-div1'>
                <p>Location</p>
                <h3>645 N. ROSS STREET
                  SANTA ...</h3>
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
                <p>Building 14 consisted of 354,000 square feet of a, two 4-story buildings and one 5-story building. AMPCO was contracted to complete the abatement, structural, and site clear demolition and earthwork for the project. The environmental scope included asbestos, lead, and PCB abatement. Asbestos-containing materials included drywall, floor tile and mastic, pipe insulation, wall and roof mastic, and underground transite pipe. Lead-containing materials included bathroom ceramic wall tile and sinks. PCB-containing materials included exterior concrete walls and floors panel caulking and window putty and caulking.</p>
                <p>The demolition scope included the complete structural and site clear demolition of the 5.65-acre job site. All buildings’ structures, basements, slabs, footings, pile caps, and caissons, and underground utilities were removed. All C&D, concrete, asphalt, and green waste were hauled offsite to make way for the earthwork.</p>
                <p> The earthwork scope included the mass excavation and export of 50,000 cubic yards for the new building’s underground parking garage, excavation for the new foundations for the building, and general site rough and fine grading.</p>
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
                <p>With AMPCO performing all three site preparation trades in abatement, demolition and earthwork, the challenge was in scheduling and overlapping the three trades in a finely coordinated fashion so that the project finished ahead of schedule. AMPCO first deployed its abatement team to tackle the giant task of the exterior PCB caulking abatement, while simultaneously remediating the interior asbestos materials and gutting out the complete interior of the structures, so that all that was left was a concrete and steel shell of a building. Then, AMPCO deployed the high-reach excavator and a fleet of excavators and other support heavy equipment to raze the site.</p>
                <p> Dust control is always a priority on AMPCO’s job sites, but here at Building 14, it was prioritized even higher, due to this project being done adjacent to many other active County buildings with County employees and other public pedestrians walking around the site at all times. AMPCO deployed its large oscillating dust suppression fans, spread apart along the site’s perimeter, to create a curtain of misted water to prevent fugitive dust leaving the site.</p>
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

export default OrangeBuilding
