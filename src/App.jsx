import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import ServicesPage from './pages/Services'
import ManagerRegister from './pages/ManagerRegister'
import CustomerRegister from './pages/CustomerRegister'
import CustomerDashboard from './pages/CustomerDashboard'
import StylistRegister from './pages/StylistRegister'
import NearbySalons from './pages/NearbySalons'
import Register from './pages/Register'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/manager-register" element={<ManagerRegister />} />
      <Route path="/customer-register" element={<CustomerRegister />} />
      <Route path="/customer-dashboard" element={<CustomerDashboard />} />
      <Route path="/stylist-register" element={<StylistRegister />} />
      <Route path="/nearby-salons" element={<NearbySalons />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default App

