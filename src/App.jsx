import './App.css'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Footer from './components/Footer'
import { BrowserRouter, Routes,Route, Navigate } from 'react-router-dom'
import Monetization from './components/Monetization'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="home" element={<Navigate to="/" />} />
          <Route path="/monetization" element={<Monetization />} />
          
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
