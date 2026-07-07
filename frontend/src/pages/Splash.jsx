import React from 'react';

const Splash = ({ onGetStarted }) => {
    return (
        <div style={styles.container}>
            {/* Logo, Title aur Subtitle ka Block */}
            <div style={styles.contentWrapper}>
                <img 
                    src="/Frame.png" 
                    alt="Saylani Logo" 
                    style={styles.logoImage} 
                />
                <h1 style={styles.title}>SAYLANI WELFARE</h1>
                <p style={styles.subtitle}>ONLINE DISCOUNT STORE</p>
            </div>
            
            {/* Get Started Button */}
            <button style={styles.button} onClick={onGetStarted}>
                Get Started
            </button>
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: '#ffffff',
        height: '50vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center', // 🔴 Is se sab kuch screen ke perfect center me aa jata hai
        alignItems: 'center',
        padding: '20px',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        textAlign: 'center',
        boxSizing: 'border-box'
    },
    contentWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '50px' // 🔴 Button aur logo block ke darmiyan fasla rakhne ke liye
    },
    logoImage: {
        width: '80%',
        maxWidth: '240px', // Responsive aur accurate width
        height: 'auto',
        marginBottom: '15px',
        objectFit: 'contain'
    },
    title: {
        color: '#1bc454',
        fontSize: '28px',
        fontWeight: '800',
        letterSpacing: '0.9px',
        margin: '5px 0'
    },
    subtitle: {
        color: '#024f9d',
        fontSize: '13px',
        fontWeight: '600',
        letterSpacing: '4px',
        marginTop: '0px'
    },
    button: {
        backgroundColor: '#1bc454',
        color: '#ffffff',
        border: 'none',
        padding: '16px 0',
        borderRadius: '12px',
        fontSize: '18px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0px 6px 18px rgba(27, 196, 84, 0.3)',
        width: '90%',
        maxWidth: '340px',
        position: 'absolute', // 🔴 Button ko nichli side par fix rakhne ke liye
        bottom: '50px'
    }
};

export default Splash;