'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { apiConfig } from '@/config/config';
import styled from 'styled-components';
import Image from 'next/image';
import Head from 'next/head';

const ContactContainer = styled.div`
  background-color: #f8f9fa;
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ContactCard = styled.div`
  background-color: #ffffff;
  border-radius: 15px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const ContactInfoWrapper = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const InfoTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const InfoText = styled.p`
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.6;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  font-size: 1rem;

  svg {
    margin-right: 1rem;
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }
`;

const MapWrapper = styled.div`
  border-radius: 10px;
  overflow: hidden;
  height: 200px;
  margin-top: 2rem;
  iframe {
    border: 0;
  }
`;

const FormWrapper = styled.div`
  padding: 3rem;
`;

const FormTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 2rem;
`;

const StyledInput = styled.input`
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  transition: all 0.3s;

  &:focus {
    background-color: #ffffff;
    border-color: #667eea;
    box-shadow: none;
  }
`;

const StyledTextarea = styled.textarea`
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  transition: all 0.3s;
  min-height: 120px;

  &:focus {
    background-color: #ffffff;
    border-color: #667eea;
    box-shadow: none;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  padding: 0.8rem 2rem;
  border-radius: 50px;
  border: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(118, 75, 162, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(118, 75, 162, 0.4);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const SuccessMessageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 100%;
  padding: 2rem;
`;

const SuccessTitle = styled.h3`
  font-weight: 700;
  color: #667eea;
  margin-top: 1.5rem;
`;

const SuccessText = styled.p`
  color: #555;
  margin-top: 0.5rem;
`;

const ContactPage = () => {
  const { register, handleSubmit, formState: { errors }, trigger, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await axios.post(`${apiConfig.baseUrl}${apiConfig.endpoints.question}`, data, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      if (response.status === 200 || response.status === 201) {
        setSubmitSuccess(true);
        toast.success('Your message has been sent successfully!', {
          position: "top-right",
        });
        reset();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error(error.response?.data?.message || 'Submission failed. Please try again.', {
          position: "top-right",
        });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>About T3 Tech Training | Your Partner in IT & Digital Marketing Training</title>
        <meta 
          name="description" 
          content="Learn about T3 Tech Training, your trusted partner for industrial training in software development and digital marketing. Discover our mission, values, and commitment to shaping future IT and digital marketing professionals in Noida."
        />
      </Head>
    <ContactContainer>
      <div className="container">
        <ContactCard>
          <div className="row g-0">
            <div className="col-lg-5">
              <ContactInfoWrapper>
        <div>
                  <InfoTitle>Contact Information</InfoTitle>
                  <InfoText>
                    We're open for any suggestion or just to have a chat. Reach out to us!
                  </InfoText>
                  <InfoItem>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17.414 2.586a2 2 0 0 0-2.828 0L7.172 10H4a1 1 0 1 0 0 2h3.172l7.414 7.414a2 2 0 0 0 2.828-2.828L10.828 12l6.586-6.586a2 2 0 0 0 0-2.828Z" /></svg>
                    <span>+91 95992 87097</span>
                  </InfoItem>
                  <InfoItem>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 5.5a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-10Zm3-1a1 1 0 0 0-1 1v.668l7.236 4.341a2 2 0 0 0 2.528 0L21.5 6.168V5.5a1 1 0 0 0-1-1h-13Z" /></svg>
                    <span>info@thetechtraining.com</span>
                  </InfoItem>
                  <InfoItem>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 7.118 11.463 7.453 11.812a1 1 0 0 0 1.094 0C12.882 21.463 20 15.25 20 10a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" /></svg>
                    <span>Ground Floor, Logix Park, Sector 16, Noida, UP 201301</span>
                  </InfoItem>
            </div>
                <MapWrapper>
          <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.116342813575!2d77.3123255!3d28.5962809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45b7e24b733%3A0xb8dd905f45fbfcd5!2sSector%2016%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1678886053358!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </MapWrapper>
              </ContactInfoWrapper>
        </div>
            <div className="col-lg-7">
              <FormWrapper>
            {submitSuccess ? (
                  <SuccessMessageContainer>
                    <Image src="/images/logo.png" alt="Success" width={120} height={120} />
                    <SuccessTitle>Message Sent!</SuccessTitle>
                    <SuccessText>Thank you for reaching out. We'll get back to you soon.</SuccessText>
                  </SuccessMessageContainer>
                ) : (
                  <>
                    <FormTitle>Drop a Line</FormTitle>
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                           <label htmlFor="name" className="form-label visually-hidden">Name</label>
                           <StyledInput
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      id="name"
                            placeholder="Your Name *"
                      {...register("name", {
                        required: "Name is required",
                        pattern: {
                          value: /^[A-Za-z\s]+$/,
                          message: "Name should contain only alphabets"
                              }
                      })}
                    />
                          {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                  </div>
                        <div className="col-md-6 mb-3">
                           <label htmlFor="email" className="form-label visually-hidden">Email</label>
                           <StyledInput
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      id="email"
                            placeholder="Your Email *"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address"
                              }
                      })}
                    />
                          {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                        </div>
                  </div>
                  <div className="mb-3">
                        <label htmlFor="mobile" className="form-label visually-hidden">Mobile Number</label>
                        <StyledInput
                      type="tel"
                      className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                      id="mobile"
                          placeholder="Mobile Number *"
                      {...register("mobile", {
                        required: "Mobile number is required",
                        pattern: {
                                value: /^[0-9]{10}$/,
                                message: "Mobile number must be 10 digits"
                            }
                      })}
                    />
                        {errors.mobile && <div className="invalid-feedback">{errors.mobile.message}</div>}
                  </div>
                  <div className="mb-3">
                         <label htmlFor="message" className="form-label visually-hidden">Message</label>
                         <StyledTextarea
                          className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                          id="message"
                          placeholder="Your Message..."
                          rows="5"
                          {...register("message")}
                        ></StyledTextarea>
                  </div>
                      <div className="text-end">
                        <SubmitButton type="submit" disabled={isSubmitting}>
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </SubmitButton>
                  </div>
                    </form>
                  </>
            )}
              </FormWrapper>
            </div>
        </div>
        </ContactCard>
      </div>
    </ContactContainer>
    </>
  );
};

export default ContactPage;

