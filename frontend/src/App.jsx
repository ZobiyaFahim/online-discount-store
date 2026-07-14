
// import React, { useState } from 'react';
// import Splash from './pages/Splash';
// import Signup from './pages/Signup';
// import Login from './pages/Login';
// import HomeScreen from './pages/HomeScreen'; // 🔴 Naya import kiya

// function App() {
//     const [screen, setScreen] = useState('splash');
//     const [currentUser, setCurrentUser] = useState(null);

//     const handleLoginSuccess = (user) => {
//         setCurrentUser(user);
//         if (user.role === 'admin') {
//             setScreen('admin_dashboard');
//         } else {
//             // Normal user log in hone par direct is real screen par jayega
//             setScreen('home_screen');
//         }
//     };

//     return (
//         <div>
//             {screen === 'splash' && (
//                 <Splash onGetStarted={() => setScreen('signup')} />
//             )}
            
//             {screen === 'signup' && (
//                 <Signup onNavigateToLogin={() => setScreen('login')} />
//             )}
            
//             {screen === 'login' && (
//                 <Login 
//                     onLoginSuccess={handleLoginSuccess} 
//                     onNavigateToSignup={() => setScreen('signup')} 
//                 />
//             )}
            
//             {/* 🔴 Real Product List Home Screen Route Hooked Here */}
//             {screen === 'home_screen' && (
//                 <HomeScreen 
//                     onNavigateToCart={() => setScreen('cart_screen')}
//                     onNavigateToAccount={() => setScreen('account_screen')}
//                     onLogout={() => {
//                         localStorage.clear();
//                         setScreen('login');
//                     }}
//                 />
//             )}

//             {screen === 'admin_dashboard' && (
//                 <div style={{ padding: '50px', textAlign: 'center', color: '#1bc454' }}>
//                     <h2>Welcome, {currentUser?.name || 'Admin'}! 🛠️</h2>
//                     <p>Admin Panel screen coming up next!</p>
//                     <button onClick={() => setScreen('login')} style={{ backgroundColor: 'red', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>Logout</button>
//                 </div>
//             )}

//             {/* Cart aur Account Screen Placeholder */}
//             {screen === 'cart_screen' && (
//                 <div style={{ padding: '50px', textAlign: 'center' }}>
//                     <h2>Shopping Cart Screen 🛒</h2>
//                     <button onClick={() => setScreen('home_screen')} style={{ padding: '10px 20px', backgroundColor: '#1bc454', color: 'white', border: 'none', borderRadius: '5px' }}>Back to Home</button>
//                 </div>
//             )}
//             {screen === 'account_screen' && (
//                 <div style={{ padding: '50px', textAlign: 'center' }}>
//                     <h2>User Account Profile Screen 👤</h2>
//                     <button onClick={() => setScreen('home_screen')} style={{ padding: '10px 20px', backgroundColor: '#1bc454', color: 'white', border: 'none', borderRadius: '5px' }}>Back to Home</button>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default App;
import React, { useState } from 'react';
// import Splash from './pages/Splash';   // 🔴 Testing ke liye comment kiya
// import Signup from './pages/Signup';   // 🔴 Testing ke liye comment kiya
// import Login from './pages/Login';     // 🔴 Testing ke liye comment kiya
import HomeScreen from './pages/HomeScreen';

function App() {
    // 🟢 FIXED FOR TESTING: Direct home_screen par set kiya hai taakay refresh karne par yahi khula rahe
    const [screen, setScreen] = useState('home_screen');
    const [currentUser, setCurrentUser] = useState({ name: "Laiba Rao", role: "user" });

    return (
        <div>
            {/* 🔴 TESTING MODE: Purani saari screens comment hain taakay aap sirf HomeScreen design kar sakein */}
            {/* 
            {screen === 'splash' && (
                <Splash onGetStarted={() => setScreen('signup')} />
            )}
            
            {screen === 'signup' && (
                <Signup onNavigateToLogin={() => setScreen('login')} />
            )}
            
            {screen === 'login' && (
                <Login 
                    onLoginSuccess={(user) => {
                        setCurrentUser(user);
                        setScreen(user.role === 'admin' ? 'admin_dashboard' : 'home_screen');
                    }} 
                    onNavigateToSignup={() => setScreen('signup')} 
                />
            )}
            */}
            
            {/* 🟢 DIRECT HOME SCREEN: Ab refresh karne par sirf yahi screen khulegi */}
            {screen === 'home_screen' && (
                <HomeScreen 
                    onNavigateToCart={() => setScreen('cart_screen')}
                    onNavigateToAccount={() => setScreen('account_screen')}
                />
            )}

            {/* Admin Dashboard Placeholder */}
            {screen === 'admin_dashboard' && (
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <h2>Admin Panel</h2>
                    <button onClick={() => setScreen('home_screen')}>Go to Home</button>
                </div>
            )}
        </div>
    );
}

export default App;