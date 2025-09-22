// contexts/ModalContext.js
'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
    const [modalState, setModalState] = useState({
        show: false,
        content: null,
    });
    
    const pathname = usePathname();

    // Close modal when route changes
    useEffect(() => {
        if (modalState.show) {
            setModalState({
                show: false,
                content: null,
            });
        }
    }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

    const showModal = (content) => {
        setModalState({
            show: true,
            content: content || <CourseInquiryModal />, // Default to CourseInquiryModal if no content provided
        });
    };

    const hideModal = () => {
        setModalState({
            show: false,
            content: null,
        });
    };

    return (
        <ModalContext.Provider value={{ showModal, hideModal }}>
            {children}
            {modalState.show && (
                <>
                    {modalState.content}
                </>
            )}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};