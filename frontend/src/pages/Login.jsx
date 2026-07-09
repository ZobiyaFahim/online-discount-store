import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLoginSuccess, onNavigateToSignup }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 🔴 Frontend/src/pages/Login.jsx ke andar handleSubmit ko sirf is tarah update karein:
const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
        const response = await axios.post('http://localhost:5000/api/auth/login', formData);
        
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));

        // 🟢 FIX: alert() ko yahan se mita diya hai taakay page direct bina rukay khule!
        onLoginSuccess(response.data.user);
    } catch (error) {
        setMessage(error.response?.data?.message || "Invalid Email or Password!");
    }
};

    return (
        <div style={styles.container}>
            {/* Header Title Section */}
            <div style={styles.header}>
                <h1 style={styles.title}>SAYLANI WELFARE</h1>
                <p style={styles.subtitle}>ONLINE DISCOUNT STORE</p>
            </div>

            {/* Input Form Fields */}
            <form style={styles.form} onSubmit={handleSubmit}>
                {message && <p style={styles.alertText}>{message}</p>}

                <div style={styles.inputContainer}>
                    <input 
                        type="email" 
                        name="email"
                        placeholder="Email" 
                        style={styles.input} 
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div style={styles.inputContainer}>
                    <input 
                        type="password" 
                        name="password"
                        placeholder="Password" 
                        style={styles.input} 
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Forgot Password Link */}
                <div style={styles.forgotContainer}>
                    <p style={styles.forgotText} onClick={() => alert("Forgot Password feature coming soon!")}>
                        Forgot Password?
                    </p>
                </div>

                {/* Sign In Button */}
                <button type="submit" style={styles.button}>
                    Sign In
                </button>
            </form>

            {/* Footer Navigation Link */}
            <p style={styles.footerText} onClick={onNavigateToSignup}>
                Don't have an account? <span style={styles.linkText}>Register</span>
            </p>
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: '#ffffff',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 20px',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        boxSizing: 'border-box',
    },
    header: {
        marginTop: '50px',
        textAlign: 'center',
        marginBottom: '60px'
    },
    title: {
        color: '#1bc454',
        fontSize: '28px',
        fontWeight: '800',
        letterSpacing: '0.5px',
        margin: '5px 0'
    },
    subtitle: {
        color: '#024f9d',
        fontSize: '13px',
        fontWeight: '600',
        letterSpacing: '1.5px',
        margin: '0'
    },
    form: {
        width: '100%',
        maxWidth: '340px',
        display: 'flex',
        flexDirection: 'column',
        gap: '25px',
        alignItems: 'center'
    },
    inputContainer: {
        width: '100%',
        borderBottom: '1.5px solid #e0e0e0',
        paddingBottom: '5px'
    },
    input: {
        width: '100%',
        border: 'none',
        outline: 'none',
        fontSize: '16px',
        color: '#333333',
        padding: '8px 0',
        backgroundColor: 'transparent'
    },
    forgotContainer: {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        marginTop: '-10px'
    },
    forgotText: {
        color: '#024f9d',
        fontSize: '13px',
        fontWeight: '700',
        cursor: 'pointer',
        margin: '0'
    },
    button: {
        backgroundColor: '#1bc454',
        color: '#ffffff',
        border: 'none',
        padding: '16px 0',
        borderRadius: '14px',
        fontSize: '18px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0px 6px 18px rgba(27, 196, 84, 0.3)',
        width: '100%',
        marginTop: '15px',
        transition: 'all 0.2s ease'
    },
    alertText: {
        color: '#ff4d4d',
        fontSize: '14px',
        textAlign: 'center',
        margin: '0'
    },
    footerText: {
        color: '#024f9d',
        fontSize: '13px',
        fontWeight: '600',
        marginTop: '40px',
        cursor: 'pointer',
        textAlign: 'center'
    },
    linkText: {
        color: '#1bc454',
        fontWeight: '700'
    }
};

export default Login;