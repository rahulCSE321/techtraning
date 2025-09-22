"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import styled from 'styled-components';
import { useModal } from '../contexts/ModalContext';
import CourseInquiryModal from './CourseInquiryModal';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { showModal } = useModal();
  
  const handleButtonClick = () => {
    showModal(<CourseInquiryModal />);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { href: "/", text: "HOME" },
    { href: "/about", text: "ABOUT US" },
    { href: "/training", text: "TRAINING COURSES" },
    { href: "/contactus", text: "CONTACT US" }
  ];

  return (
    <NavContainer className={`navbar navbar-expand-lg ${isScrolled ? 'scrolled' : ''} ${isOpen ? 'open' : ''}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" href="/">
          <LogoImage
            src="/images/logo.png"
            alt="The Tech Training"
            width="180"
            height="60"
          />
        </Link>

        <NavbarToggler
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </NavbarToggler>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <NavList className="navbar-nav ms-auto align-items-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <NavLink
                  className={`nav-link ${pathname === link.href ? "active" : ""}`}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.text}
                </NavLink>
            </li>
            ))}
            <li className="nav-item">
              <ApplyButton onClick={() => {
                handleButtonClick();
                setIsOpen(false);
              }}>
                Apply Now
              </ApplyButton>
            </li>
          </NavList>
        </div>
      </div>
    </NavContainer>
  );
}

// Styled Components
const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1030;
  padding: 0.5rem 1rem;
  background: rgba(48, 26, 82, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid transparent;
  transition: all 0.3s ease;

  &.scrolled {
    background: rgba(48, 26, 82, 0.95);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  &.open {
    background: #301a52;
  }
`;

const LogoImage = styled.img`
  height: 50px;
  width: auto;
  transition: all 0.3s ease;

  @media (max-width: 992px) {
    height: 40px;
  }
`;

const NavList = styled.ul`
  gap: 1.5rem;

  @media (max-width: 992px) {
    gap: 1rem;
    padding-top: 1rem;
  }
`;

const NavLink = styled(Link)`
  color: white !important;
  font-weight: 500;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  position: relative;
  padding: 0.5rem 0 !important;

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #f24080;
    transition: width 0.3s ease;
  }

  &:hover::after,
  &.active::after {
    width: 100%;
  }
`;

const ApplyButton = styled.button`
  background: linear-gradient(135deg, #f24080, #d9366d);
  color: white;
  border: none;
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  font-size: 0.9rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(242, 64, 128, 0.3);
  }
`;

const NavbarToggler = styled.button`
  border: none;
  &:focus {
    box-shadow: none;
  }

  .navbar-toggler-icon {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255, 255, 255, 1)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
  }
`;
