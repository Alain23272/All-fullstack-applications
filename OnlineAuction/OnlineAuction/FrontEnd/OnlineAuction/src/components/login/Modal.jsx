import React, { useState } from 'react';
import styled from 'styled-components';
import Login from './Login';
import Signup from './Signup';

const Modal = ({ show, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);

    if (!show) {
        return null;
    }

    return (
        <StyledModal>
            <div className="modal-backdrop" onClick={onClose} />
            <div className="modal-content">
                {isLogin ? <Login switchToSignup={() => setIsLogin(false)} /> : <Signup switchToLogin={() => setIsLogin(true)} />}
            </div>
        </StyledModal>
    );
};

const StyledModal = styled.div`
    .modal-backdrop {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 1000;
    }

    .modal-content {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem;
        z-index: 1001;
        border-radius: 8px;
        width: 400px;
    }
`;

export default Modal;