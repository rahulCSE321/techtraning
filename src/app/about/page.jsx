import React from 'react'
import AboutT3 from '../components/AboutT3'
import Special from '../components/Special'
import Head from 'next/head'

export const metadata = {
  title: "About T3 Tech Training | IT & Digital Marketing in Noida",
  description: "Learn about T3 Tech Training in Noida, your trusted partner for software development & digital marketing training with hands-on projects and expert guidance.",
  link: "https://thetechtraining.in/about" 
};


const page = () => {
  return (
    <>
    
    <div>
      <div className="container">
    <div>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>About Us</h1>
          </div>
        </div>
      </div>
      <div style={{ 
        backgroundColor: "#eee", 
        padding: "80px 60px", 
        textAlign: "center",
        borderTop: "4px solid #2d0c4e"
      }}>
        <h1 style={{
          fontSize: "36px",
          fontWeight: "bold", 
          color: "#2d0c4e",
          margin: "0 0 10px 0"
        }}>
          About Us
        </h1>
        <div style={{
          fontSize: "12px",
          fontWeight: "500",
          color: "#2d0c4e"
        }}>
          HOME - <span style={{ color: "#f5277e", fontWeight: "700" }}>ABOUT US</span>
        </div>
      </div>

      <AboutT3 />
      <Special />
        </div>
      </div>
    </div>
    </>
  )
}

export default page