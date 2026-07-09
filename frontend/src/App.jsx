// import React, { useState } from 'react';
// import Splash from './pages/Splash';
// import Signup from './pages/Signup';
// import Login from './pages/Login';

// function App() {
//     // 🔴 Sequence Lock: Pehli screen 'splash' hogi
//     const [screen, setScreen] = useState('splash');
//     const [currentUser, setCurrentUser] = useState(null);

//     const handleLoginSuccess = (user) => {
//         setCurrentUser(user);
//         if (user.role === 'admin') {
//             setScreen('admin_dashboard');
//         } else {
//             setScreen('home_screen');
//         }
//     };

//     return (
//         <div>
//             {/* 1. Splash Screen Router */}
//             {screen === 'splash' && (
//                 <Splash onGetStarted={() => setScreen('signup')} />
//             )}
            
//             {/* 2. Sign Up Screen Router */}
//             {screen === 'signup' && (
//                 <Signup onNavigateToLogin={() => setScreen('login')} />
//             )}
            
//             {/* 3. Sign In Screen Router */}
//             {screen === 'login' && (
//                 <Login 
//                     onLoginSuccess={handleLoginSuccess} 
//                     onNavigateToSignup={() => setScreen('signup')} 
//                 />
//             )}
            
//             {/* 4. Normal User App Screen */}
//             {screen === 'home_screen' && (
//                 <div style={styles.dashboardContainer}>
//                     <h2>Welcome, {currentUser?.name || 'User'}! 🎉</h2>
//                     <p style={{ color: '#666' }}>Aapka User Home Screen setup tayyar hai.</p>
//                     <button onClick={() => setScreen('login')} style={styles.logoutBtn}>Logout</button>
//                 </div>
//             )}

//             {/* 5. Main Admin Control Screen */}
//             {screen === 'admin_dashboard' && (
//                 <div style={styles.dashboardContainer}>
//                     <h2 style={{ color: '#1bc454' }}>Welcome, {currentUser?.name || 'Admin'}! 🛠️</h2>
//                     <p style={{ color: '#666' }}>Aapka Admin Control Dashboard yahan chalega.</p>
//                     <button onClick={() => setScreen('login')} style={styles.logoutBtn}>Logout</button>
//                 </div>
//             )}
//         </div>
//     );
// }

// const styles = {
//     dashboardContainer: {
//         padding: '50px 20px',
//         textAlign: 'center',
//         fontFamily: 'Arial, sans-serif'
//     },
//     logoutBtn: {
//         backgroundColor: '#ff4d4d',
//         color: 'white',
//         border: 'none',
//         padding: '10px 30px',
//         borderRadius: '8px',
//         fontSize: '16px',
//         cursor: 'pointer',
//         marginTop: '20px'
//     }
// };

// export default App;
import React, { useState } from 'react';
import Splash from './pages/Splash';
import Signup from './pages/Signup';
import Login from './pages/Login';
import HomeScreen from './pages/HomeScreen'; // 🔴 Naya import kiya

function App() {
    const [screen, setScreen] = useState('splash');
    const [currentUser, setCurrentUser] = useState(null);

    const handleLoginSuccess = (user) => {
        setCurrentUser(user);
        if (user.role === 'admin') {
            setScreen('admin_dashboard');
        } else {
            // Normal user log in hone par direct is real screen par jayega
            setScreen('home_screen');
        }
    };

    return (
        <div>
            {screen === 'splash' && (
                <Splash onGetStarted={() => setScreen('signup')} />
            )}
            
            {screen === 'signup' && (
                <Signup onNavigateToLogin={() => setScreen('login')} />
            )}
            
            {screen === 'login' && (
                <Login 
                    onLoginSuccess={handleLoginSuccess} 
                    onNavigateToSignup={() => setScreen('signup')} 
                />
            )}
            
            {/* 🔴 Real Product List Home Screen Route Hooked Here */}
            {screen === 'home_screen' && (
                <HomeScreen 
                    onNavigateToCart={() => setScreen('cart_screen')}
                    onNavigateToAccount={() => setScreen('account_screen')}
                    onLogout={() => {
                        localStorage.clear();
                        setScreen('login');
                    }}
                />
            )}

            {screen === 'admin_dashboard' && (
                <div style={{ padding: '50px', textAlign: 'center', color: '#1bc454' }}>
                    <h2>Welcome, {currentUser?.name || 'Admin'}! 🛠️</h2>
                    <p>Admin Panel screen coming up next!</p>
                    <button onClick={() => setScreen('login')} style={{ backgroundColor: 'red', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>Logout</button>
                </div>
            )}

            {/* Cart aur Account Screen Placeholder */}
            {screen === 'cart_screen' && (
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <h2>Shopping Cart Screen 🛒</h2>
                    <button onClick={() => setScreen('home_screen')} style={{ padding: '10px 20px', backgroundColor: '#1bc454', color: 'white', border: 'none', borderRadius: '5px' }}>Back to Home</button>
                </div>
            )}
            {screen === 'account_screen' && (
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <h2>User Account Profile Screen 👤</h2>
                    <button onClick={() => setScreen('home_screen')} style={{ padding: '10px 20px', backgroundColor: '#1bc454', color: 'white', border: 'none', borderRadius: '5px' }}>Back to Home</button>
                </div>
            )}
        </div>
    );
}

export default App;