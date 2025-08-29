import React from 'react'
import './Contact.css'

import arrowvector from '../Images/Vector (26).svg'

import contactsvg1 from '../Images/Group 1000008530.svg'
import contactsvg2 from '../Images/Group 1000008531.svg'
import contactsvg3 from '../Images/Vector (27).svg'

import locationsvg1 from '../Images/Group 1000008818.svg'

import labourimg1 from '../Images/image 1855.png'
import labourimg2 from '../Images/image 1856.png'
import labourimg3 from '../Images/image 1857.png'
import labourimg4 from '../Images/image 1858.png'
import labourimg5 from '../Images/image 1859.png'
import labourimg6 from '../Images/image 1851 (1).png'




function Contact() {
  return (
    <div>

      <div className='container-fluid contact-banner-div1'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6 contact-banner-text-coldiv1 my-auto'>
              <div className='contact-banner-text1-div1'>
                <h4>Lets Work Together</h4>
                <h2>Get In Touch With Us</h2>
                <p>Here at AMPCO, we believe that simplicity is the key to success. We apply our extensive experience and outstanding project management skills to get the job done right the first time, on time, and on budget. Let’s chat to see how we can help with your project needs.</p>
              </div>

              <div className='contact-banner-text2-div2'>
                <p>Call Us</p>
                <h3>+1317373890</h3>
              </div>

              <div className='contact-banner-text3-div3'>
                <div>
                  <p>Send Mail Us</p>
                  <h5>info@ampcocontracting.com</h5>
                </div>
                <div>
                  <p>Location</p>
                  <h5>17991 Cowan, Irvine, CA 92614</h5>
                </div>
              </div>
            </div>

            <div className='col-lg-6'>
              <div className='contact-banner-form-main-div1'>
                <div>
                  <form>
                    <div class="form-row">
                      <div class="col-lg-6">
                        <input type="text" class="form-control input-field12" placeholder="First name" />
                      </div>
                      <div class="col-lg-6">
                        <input type="text" class="form-control input-field12" placeholder="Last name" />
                      </div>
                      <div class="col-lg-6">
                        <input type="text" class="form-control input-field12" placeholder="Phone" />
                      </div>
                      <div class="col-lg-6">
                        <input type="text" class="form-control input-field12" placeholder="Email" />
                      </div>
                    </div>
                    <div class="">
                      <textarea class="form-control text-area12" rows={7} placeholder='Message'></textarea>
                    </div>
                    <div>
                      <button className='form-btn12'>Send Message <span><img src={arrowvector} alt="" /></span></button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>










      <div className='container-fluid contact-sec2-div1'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6'>
              <div className='contact-sec2-text-div1'>
                <h3>Contact</h3>
                <h2>Please let us know if you have a question</h2>
                <p>Sit laoreet at amet est. Lectus scelerisque volutpat sed nibh egestas. Eu et pulvinar diam fermentum quis egestas. Justo quis felis amet vestibulum sodales enim.</p>

                <div className='contact-sec2-address-text-div1'>
                  <div className='contact-sec2-address-text-div2'>
                    <div>
                      <img src={contactsvg1} alt="" />
                    </div>
                    <div>
                      <p>17991 Cowan, Irvine, CA 92614 <img src={arrowvector} alt="" /></p>
                    </div>
                  </div>

                  <div className='contact-sec2-address-text-div2'>
                    <div>
                      <img src={contactsvg2} alt="" />
                    </div>
                    <div>
                      <p>info@ampcocontracting.com <img src={arrowvector} alt="" /></p>
                    </div>
                  </div>

                  <div className='contact-sec2-address-text-div2'>
                    <div>
                      <img src={contactsvg3} alt="" />
                    </div>
                    <div>
                      <p>949.955.2255 <img src={arrowvector} alt="" /></p>
                    </div>
                  </div>

                </div>
              </div>
            </div>


            <div className='col-lg-6'>
              <div className='contact-map-div1'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53114.62105213475!2d-117.90678413443126!3d33.691768173294896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcdec331a8dcbf%3A0xbb980960f9d5a0d9!2s17991%20Cowan%2C%20Irvine%2C%20CA%2092614%2C%20USA!5e0!3m2!1sen!2s!4v1724672007964!5m2!1sen!2s"   allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>












      <div className='container-fluid contact-location-div1'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6'>
              <div className='contact-location-text-div1'>
                <p>Our location</p>
                <h3>Where we work</h3>
                <div>
                  <img src={locationsvg1} alt="" />
                </div>
              </div>
            </div>

            <div className='col-lg-6 my-auto'>
              <div className='contact-location-text2-div2'>
                <h2>20+ Years</h2>
                <p>Of Service</p>
              </div>


              <div className='row contact-location-row-div'>

                <div className='col-lg-6'>
                  <div className='contact-location-text3-div3'>
                    <h1>200<div>+ CLIENTS</div></h1>
                  </div>
                </div>

                <div className='col-lg-6'>
                  <div className='contact-location-text3-div3'>
                    <h1>1500<div className='contact-project-text-div11'>+ PROJECTS</div></h1>
                  </div>
                </div>


                <div className='col-lg-6'>
                  <div className='contact-location-text3-div3'>
                    <h1>290<div className='contact-project-text-div22'>+ EMPLOYEES</div></h1>
                  </div>
                </div>


                <div className='col-lg-6'>
                  <div className='contact-location-text3-div3'>
                    <h1>30<div className='contact-project-text-div33'>+ STATES</div></h1>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>
      </div>
















      <div className='container-fluid contact-labour-div1'>
        <div className='contact-labour-div2'>

          <div className='contact-labour-img-div1'>
            <img src={labourimg1} alt="" />
          </div>

           <div className='contact-labour-img-div2'>
            <img src={labourimg2} alt="" />
          </div>

          <div className='contact-labour-img-div3'>
            <img src={labourimg3} alt="" />
          </div>

           <div className='contact-labour-img-div4'>
            <img src={labourimg4} alt="" />
          </div>

           <div className='contact-labour-img-div5'>
            <img src={labourimg5} alt="" />
          </div>

          <div className='contact-labour-img-div6'>
            <img src={labourimg6} alt="" />
          </div>

        </div>
      </div>




    </div>
  )
}

export default Contact
