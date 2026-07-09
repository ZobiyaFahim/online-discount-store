import React, { useState } from 'react';
import axios from 'axios';

const Signup = ({ onNavigateToLogin }) => {
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        email: '',
        password: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); // Purana message clear karne ke liye
    
        console.log("Sending data to backend:", formData); // Terminal check karne ke liye
    
        try {
            const response = await axios.post('http://localhost:5000/api/auth/signup', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            
            console.log("Backend Response:", response.data);
            alert("Account Created Successfully!");
            onNavigateToLogin(); 
        } catch (error) {
            console.error("Signup Full Error Object:", error);
            
            // Exact error message nikalne ke liye condition
            if (error.response) {
                // Server ne response diya lekin status code 400 ya 500 hai
                setMessage("Signup failed: " + (error.response.data.message || "Server Error"));
            } else if (error.request) {
                // Request chali gayi lekin server se koi response nahi aaya (Backend band lag rha h)
                setMessage("Signup failed: Cannot connect to backend server. Make sure port 5000 is running.");
            } else {
                // Kisi aur wajah se error aaya
                setMessage("Signup failed: " + error.message);
            }
        }
    };
    
    return (
        <div style={styles.container}>
            {/* Header Section */}
            <div style={styles.header}>
                <h1 style={styles.title}>SAYLANI WELFARE</h1>
                <p style={styles.subtitle}>ONLINE DISCOUNT STORE</p>
            </div>

            {/* Form Fields Section */}
            <form style={styles.form} onSubmit={handleSubmit}>
                {message && <p style={styles.alertText}>{message}</p>}

                <div style={styles.inputContainer}>
                    <input 
                        type="text" 
                        name="name"
                        placeholder="Full Name" 
                        style={styles.input} 
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div style={styles.inputContainer}>
                    <input 
                        type="text" 
                        name="contact"
                        placeholder="Contact" 
                        style={styles.input} 
                        value={formData.contact}
                        onChange={handleChange}
                        required
                    />
                </div>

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

                {/* Sign Up Button */}
                <button type="submit" style={styles.button}>
                    Sign Up
                </button>
            </form>

            {/* Bottom Navigation Link */}
            <p style={styles.footerText} onClick={onNavigateToLogin}>
                Already have an account? <span style={styles.linkText}>Login</span>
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
        marginTop: '30px',
        textAlign: 'center',
        marginBottom: '50px'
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
        gap: '20px',
        alignItems: 'center'
    },
    inputContainer: {
        width: '100%',
        borderBottom: '1.5px solid #e0e0e0', // Sleek horizontal input underline styling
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
        marginTop: '30px',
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
        marginTop: '30px',
        cursor: 'pointer',
        textAlign: 'center'
    },
    linkText: {
        color: '#1bc454',
        textDecoration: 'underline',
        fontWeight: '700'
    }
};

export default Signup;