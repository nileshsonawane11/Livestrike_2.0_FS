import React from 'react'
import  { Routes,Route } from 'react-router-dom'
import FB_Login from './Components/Auth/Login.jsx'
import AuthMiddleware from './Middleware/AuthMiddleware.jsx';
import GuestMiddleware from './Middleware/GuestMiddleware.jsx';
import Home from './Pages/Home.jsx'
import Cricket_ScorePanel from "./Pages/CRICKET/ScorePanel.jsx";

function App() {
  return (
    <div>
        <Routes>
          
          <Route element={<AuthMiddleware/>}>
            <Route path="/auth/facebook" element={<FB_Login />} />
            <Route path="/" element={<Home />} />
          </Route>

          <Route element={<GuestMiddleware/>}>
            
          </Route>

          <Route path="/scorepanel/:id" element={<Cricket_ScorePanel />} />

          <Route path="*" element={<FB_Login />} />
          
        </Routes>
    </div>
  )
}

export default App
