import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'


function BoeingBeach() {
    return (
        <div>
            <div className='container-fluid orange-building-div1'>
                <div className='container'>
                    <div className='orange-building-text1-div1'>
                        <h1>BOEING LONG BEACH BUILDINGS 58 & 59</h1>
                        <p>November 2019 – March 2020</p>
                    </div>
                    <div className='row orange-building-detail-row-div'>
                        <div className='col-lg-3'>
                            <div className='orange-building-detail-div1'>
                                <p>Client</p>
                                <h3>The Boeing Company</h3>
                            </div>
                        </div>

                        <div className='col-lg-3'>
                            <div className='orange-building-detail-div1'>
                                <p>Reference</p>
                                <h3>Steven Fisher</h3>
                            </div>
                        </div>

                        <div className='col-lg-3'>
                            <div className='orange-building-detail-div1'>
                                <p>Contact Value</p>
                                <h3>$1,175,919</h3>
                            </div>
                        </div>

                        <div className='col-lg-3'>
                            <div className='orange-building-detail-div1'>
                                <p>Location</p>
                                <h3>2401 E WARDLOW ROAD
                                    LONG BEACH, CA 90807</h3>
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
                                <p>The Boeing Long Beach Buildings 58 and 59 Removal Effort project consisted of 104,000 square feet of two Former Paint Hanger buildings, one of them being over 80 feet tall. AMPCO was contracted to complete the abatement, structural, and site clear demolition. The abatement scope included asbestos, lead, and other hazardous metals. Asbestos-containing materials included floor tile and mastic and pipe insulation. Lead-containing materials included paint and ceramic tile. Other hazardous metals included solidified paint coatings.</p>
                                <p>The demolition scope included the complete structural and site clear demolition of the 3.3-acre job site. All buildings’ structures, basements, slabs, footings, substructure vaults, and underground utilities were removed. Concrete debris was crushed onsite and re-used in the backfill of the void created from removing the broad and deep substructure vaults.</p>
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
                                <p> The abatement of the hazardous metals solidified paint coatings was a challenge. These structures were large paint booth hangars for Boeing planes. Therefore, they had airplane-shaped and sized substructure vaults. These were the “downdraft” ventilation system that drew air through grates in the floor and into these subfloor vaults. Due to this material’s hardness and thickness, AMPCO used an ice-blasting method to remove it.</p>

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

export default BoeingBeach
