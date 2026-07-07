import React, { useState } from 'react';
import Splash from './pages/Splash';
import Signup from './pages/Signup';

function App() {
    const [screen, setScreen] = useState('splash');

    return (
        <div>
            {screen === 'splash' && (
                <Splash onGetStarted={() => setScreen('signup')} />
            )}
            
            {screen === 'signup' && (
                <Signup onNavigateToLogin={() => setScreen('login')} />
            )}
            
            {screen === 'login' && (
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <h2>Login Page Coming in Next Step!</h2>
                    <button onClick={() => setScreen('signup')}>Back to Signup</button>
                </div>
            )}
        </div>
    );
}

export default App;