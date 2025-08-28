import React from 'react'
import './Home.css'
import Naav from '../Naav/Naav'
const Home = () => {
  return (
    <div className="full">
      {/* First page */}
      <div className="one">
        <div className="flare"><div className="ff">Flare</div></div>
        <div className="f">Experience excellence with us.</div>
        <div className="w">Buy or provide services as you please..</div>
        <button className="le">Learn More</button>
        <div className="im1">
        <img src='assetts/ChatGPT Image May 22, 2025, 11_43_56 PM.png' alt='' className='img1'/>
        </div>
      </div>
      {/* Second page */}
      <div className="two">
        <div className="intro">This platform is full of opportunities for
          those who dare to take actions and make
          thigs work out. So, work and enhance your
          skills while earning and helping others.
        </div>
        
        <img src='assetts/2.png' alt='' className='img2'/>
      </div>
      {/* third page */}
      <div className="third">
        <div className="service">Our Services</div>
        <div className="bod">Welcome to a thriving student community where collaboration meets opportunity!
          Whether you're looking for guidance, need help with a project, or want to share your
          expertise while earning some extra cash, this platform is designed to connect
          students and foster meaningful learning experiences.
        </div>
        <div className="boxes">
          <div className="box">
            <div className="a1">Project execution</div>
            <div className="a11">You can post for assistance on your
              super cool project, making it more
              efficient, more bug free and more
              reliable.
            </div>
          </div>
          <div className="box">
            <div className="a2">notes and guides</div>
            <div className="a22">Learning is more than asking for help
              discover notes, study guides, and
              resources shared by students like you.
              Got something helpful? Upload your
              notes and support someone else's
              journey
            </div>
          </div>
          <div className="box">
            <div className="a3">stuck with academics</div>
            <div className="a33">You can get your assignment done by
              more skillful person or can get help
              with subjects as you prefer
            </div>
          </div>
        </div>
      </div>

      {/* fourth page */}
      <div className="fourth">
        <div className="cont">
          <div className="heading">Connect. Collaborate.Conquer.</div>
          <div className="bod1">Join a vibrant community of learners, connect with
            like-minded students, and unlock new possibilities
            together. Share ideas, swap study tips, and fuel
            each other’s growth. Your next breakthrough
            starts right here—let’s level up your learning
            journey! 🚀"
            </div>
        </div>
        <img src='assetts/3.png' alt='' className='img3'/>
      </div>

      {/* fifth page */}
      <div className="fifth">
        <div className="con">
          <div className="conus">Contact Us</div>
          <div className="con1">
          <div className="hed p">Phone</div>
          <div className="in p1">+91 9877198210</div>
          <div className="hed em">Email</div>
          <div className="in e1">karankhurmi81@gmail.com</div>
          <div className="hed s">social</div>
          <div className="in s1"></div>
          </div>
        </div>
        <div className="im4">
        <img src='assetts/4.png' alt='' className='img4'/>
        </div>
      </div>
    </div>
  )
}

export default Home