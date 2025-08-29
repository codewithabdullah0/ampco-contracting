import React from 'react'

import './OrangeBuilding.css'

import buildingimg1 from '../Images/Rectangle 41289.png'
import buildingimg2 from '../Images/Rectangle 41165 (1).png'
import buildingimg3 from '../Images/Rectangle 41166.png'
import relatedimg1 from '../Images/Rectangle 41130 (1).png'
import relatedimg2 from '../Images/Rectangle 41136 (1).png'

function GoogleSpruce() {
    return (
        <div>
            <div className='container-fluid orange-building-div1'>
                <div className='container'>
                    <div className='orange-building-text1-div1'>
                        <h1>GOOGLE SPRUCE GOOSE</h1>
                        <p>April 2015 – July 2019</p>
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
                                <h3>Matt Construction PEX: Mike Fedorchek
                                    PM: John Edwards</h3>
                            </div>
                        </div>

                        <div className='col-lg-3'>
                            <div className='orange-building-detail-div1'>
                                <p>Contact Value</p>
                                <h3>$5,500,000</h3>
                            </div>
                        </div>

                        <div className='col-lg-3'>
                            <div className='orange-building-detail-div1'>
                                <p>Location</p>
                                <h3>5865 CAMPUS CENTER DRIVE, PLAYA
                                    VISTA, CA 90094</h3>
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
                                <p>The Google Spruce Goose, a historical site where the legendary Spruce Goose plane was built by Howard Hughes, consisted of 285,000 square feet of buildings and structures located on a 13-acre site. AMPCO was contracted to complete the abatement of the interior lead paint and asbestos-containing materials, salvage of historical wood structural components and selective demolition of building components, building slab and subgrade foundations throughout the facility to prepare the existing structures for a new Google offices campus.</p>
                                <p>The interior lead paint abatement consisted of over 1 million sqft of painted interior historical wood surfaces, working at 75-foot heights at the apex of the two main hangar buildings, using wet-blasting means and methods while under a negatively pressurized full containment.</p>
                                <p>The asbestos abatement included the removal of 280,000 square feet of asbestos -containing materials, 90% of which was for the stripping of the entire roofing layer from the buildings and the rest including interior drywall and flooring materials, using wet removal methods while under a negatively pressurized full containment.</p>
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
                                <p>The interior lead paint abatement, using wet-blasting methods, was particularly challenging in that the Client approved a certain finish of the existing historical wood after the wet-blasting was completed, so great care and workmanship had to be taken throughout the entire work process to ensure that the finish product of the blasted historical wood would meet the Client’s specifications. In addition, the Client’s schedule was very aggressive, so AMPCO employed a 24-hour work schedule Monday-Saturday over a 4-month time period to meet the project schedule. Furthermore, the sheer size of the buildings was a challenge to contain. Over 5,000,000 cubic feet of space had to be fully contained and negatively pressurized in 2 separate phases to complete this abatement work per the local, state and federal rules and regulations.</p>
                                <p>The removal and salvage of the historical wood finish and structural components from “The Spine” interior structure was a challenge in that all of the wood components were to be removed in a careful manner to preserve their finish and structural integrity so that they could be re-purposed and used in the new construction of the Google Spruce Goose offices campus. Great care, workmanship and quality control was essential in completing this task per the Client’s expectations.</p>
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

export default GoogleSpruce
