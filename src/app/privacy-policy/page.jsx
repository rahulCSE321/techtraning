"use client";

import React from "react";
import styled from "styled-components";
import PageHeader from "../components/PageHeader";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const Content = styled.div`
  background: #fff;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-top: 20px;

  h1 {
    color: #1d1131;
    font-size: 2.5rem;
    margin-bottom: 30px;
    text-align: center;
  }

  h2 {
    color: #1d1131;
    font-size: 1.8rem;
    margin-top: 30px;
    margin-bottom: 15px;
    border-bottom: 2px solid #fcb900;
    padding-bottom: 5px;
  }

  h3 {
    color: #1d1131;
    font-size: 1.3rem;
    margin-top: 25px;
    margin-bottom: 10px;
  }

  p {
    line-height: 1.6;
    margin-bottom: 15px;
    color: #555;
  }

  ul {
    margin: 15px 0;
    padding-left: 20px;
  }

  li {
    margin-bottom: 8px;
    color: #555;
  }

  .highlight {
    background: #fcb900;
    padding: 2px 6px;
    border-radius: 3px;
  }

  .last-updated {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 5px;
    margin-bottom: 30px;
    text-align: center;
    font-style: italic;
    color: #666;
  }
`;

const PrivacyPolicy = () => {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="Your privacy is important to us. Learn how we collect, use, and protect your information."
      />
      <Container>
        <Content>
          <div className="last-updated">
            <strong>Last Updated:</strong> January 2025
          </div>

          <h2>Introduction</h2>
          <p>
            The Tech Training ("we," "our," or "us") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your 
            information when you visit our website and use our services.
          </p>

          <h2>Information We Collect</h2>
          
          <h3>Personal Information</h3>
          <p>We may collect personal information that you voluntarily provide to us, including:</p>
          <ul>
            <li>Name and contact information (email, phone number)</li>
            <li>Educational and professional background</li>
            <li>Course enrollment and payment information</li>
            <li>Communication preferences</li>
            <li>Technical skills and learning objectives</li>
          </ul>

          <h3>Automatically Collected Information</h3>
          <p>When you visit our website, we may automatically collect:</p>
          <ul>
            <li>IP address and device information</li>
            <li>Browser type and version</li>
            <li>Pages visited and time spent on our site</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide and improve our training programs</li>
            <li>Process course enrollments and payments</li>
            <li>Communicate with you about our services</li>
            <li>Send educational content and updates</li>
            <li>Analyze website usage and improve user experience</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>We may share your information in the following circumstances:</p>
          <ul>
            <li><strong>Service Providers:</strong> With trusted third parties who help us operate our business</li>
            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
            <li><strong>Business Transfers:</strong> In connection with any merger, sale, or acquisition</li>
            <li><strong>Consent:</strong> When you have given us explicit consent to share your information</li>
          </ul>

          <h2>Data Security</h2>
          <p>
            We implement appropriate technical and organizational security measures to protect 
            your personal information against unauthorized access, alteration, disclosure, or 
            destruction. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2>Cookies and Tracking Technologies</h2>
          <p>
            We use cookies and similar technologies to enhance your browsing experience, 
            analyze site traffic, and personalize content. You can control cookie settings 
            through your browser preferences.
          </p>

          <h2>Your Rights</h2>
          <p>Depending on your location, you may have the following rights:</p>
          <ul>
            <li>Access to your personal information</li>
            <li>Correction of inaccurate information</li>
            <li>Deletion of your personal information</li>
            <li>Restriction of processing</li>
            <li>Data portability</li>
            <li>Objection to processing</li>
          </ul>

          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible 
            for the privacy practices or content of these external sites. Please review 
            their privacy policies before providing any personal information.
          </p>

          <h2>Children's Privacy</h2>
          <p>
            Our services are not intended for individuals under the age of 13. We do not 
            knowingly collect personal information from children under 13. If we become 
            aware that we have collected such information, we will take steps to delete it.
          </p>

          <h2>International Data Transfers</h2>
          <p>
            Your information may be transferred to and processed in countries other than 
            your country of residence. We ensure appropriate safeguards are in place to 
            protect your information in accordance with this privacy policy.
          </p>

          <h2>Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of 
            any changes by posting the new Privacy Policy on this page and updating the 
            "Last Updated" date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our privacy practices, 
            please contact us at:
          </p>
          <ul>
            <li>Email: privacy@thetechtraining.com</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Address: 123 Tech Street, Innovation District, Tech City, TC 12345</li>
          </ul>
        </Content>
      </Container>
    </>
  );
};

export default PrivacyPolicy; 