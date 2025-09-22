"use client"; // if you're using Next.js App Router

import Link from "next/link";
import React from "react";
import styled from "styled-components";

const Main = styled.div`
  background-color: #1d1131;
  padding: 60px 40px 30px;
  color: #fff;
`;

const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
  gap: 40px;
  margin-bottom: 40px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 25px;
    text-align: center;
  }
`;

const FooterSection = styled.div`
  h3 {
    color: #fcb900;
    font-size: 18px;
    margin-bottom: 20px;
    font-weight: 600;
  }

  p {
    color: #b0b2b5;
    line-height: 1.6;
    margin-bottom: 10px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    margin-bottom: 10px;
  }

  a {
    color: #b0b2b5;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #fcb900;
    }
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 10px;

  @media (max-width: 480px) {
    justify-content: center;
  }
`;

const SocialIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: #2a1e3f;
  border-radius: 50%;
  color: #b0b2b5;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 18px;

  &:hover {
    background-color: #fcb900;
    color: #1d1131;
    transform: translateY(-2px);
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid #2a1e3f;
  color: #b0b2b5;
  font-size: 14px;

  .company-name {
    color: #fcb900;
    font-weight: 600;
  }
`;

const ContactInfo = styled.div`
  p {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
  }

  .icon {
    color: #fcb900;
    font-size: 16px;
    min-width: 20px;
  }

  @media (max-width: 480px) {
    p {
      justify-content: center;
    }
  }
`;

const ContactLocationContainer = styled.div`
  display: flex;
  gap: 20px;

  > div {
    flex: 1;
    min-width: 0;
  }

  @media (max-width: 1200px) {
    flex-direction: column;
  }
  
  @media (max-width: 1024px) {
    flex-direction: row;
  }

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const MapWrapper = styled.div`
  border-radius: 10px;
  overflow: hidden;
  height: 150px;
  flex-shrink: 0;
  
  iframe {
    border: 0;
    width: 100%;
    height: 100%;
  }
`;

const Footer = () => {
  return (
    <Main>
      <FooterContainer>
        <FooterSection>
          <Link className="navbar-brand" href="/">
            <img
              loading="lazy"
              className="logo_image"
              src="/images/logo.png"
              alt="The Tech Training"
              width="190"
              height="70"
            />
          </Link>
          <p style={{ marginTop: '20px' }}>
            Empowering careers through comprehensive technology training programs. 
            Learn from industry experts and build your future in tech.
          </p>
          <SocialIcons>
            <SocialIcon href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </SocialIcon>
            <SocialIcon href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </SocialIcon>
            <SocialIcon href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </SocialIcon>
            <SocialIcon href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </SocialIcon>
            <SocialIcon href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </SocialIcon>
          </SocialIcons>
        </FooterSection>

        <FooterSection>
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/training">Training</Link></li>
            <li><Link href="/contactus">Contact Us</Link></li>
            {/* <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/blog">Blog</Link></li> */}
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>Popular Programs</h3>
          <ul>
            <li><Link href="/programs/frontend/react">React Development</Link></li>
            <li><Link href="/programs/fullstack/mern">MERN Stack</Link></li>
            <li><Link href="/programs/backend/node">Node.js</Link></li>
            <li><Link href="/programs/backend/python">Python</Link></li>
            <li><Link href="/programs/mobile/flutter">Flutter</Link></li>
            <li><Link href="/programs/testing">Testing</Link></li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>Contact & Location</h3>
          <ContactLocationContainer>
            <ContactInfo>
              <p>
                <span className="icon">📍</span>
                Ground Floor, Logix Park, Sector 16, Noida, UP 201301
              </p>
              <p>
                <span className="icon">📞</span>
                +919599287097
                </p>
              <p>
                <span className="icon">✉️</span>
                info@thetechtraining.com
              </p>
              <p>
                <span className="icon">🕒</span>
                Mon - Fri: 9:00 AM - 6:00 PM
              </p>
            </ContactInfo>
            <MapWrapper>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.116342813575!2d77.3123255!3d28.5962809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45b7e24b733%3A0xb8dd905f45fbfcd5!2sSector%2016%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1678886053358!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </MapWrapper>
          </ContactLocationContainer>
        </FooterSection>
      </FooterContainer>

      <Copyright>
        <p>© 2025 <span className="company-name">The Tech Training</span>. All Rights Reserved.</p>
      </Copyright>
    </Main>
  );
};

export default Footer;
