import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from "./components/Footer"
import Header from "./components/Header"
import Home from "./components/Home"
import User from "./components/User"
import Login from './components/login';
import Dashboard from './components/Dashboard';
import About from './components/About';
import Services from './components/Services';

function App() {
  return (
    <Router>
      <div className='min-h-screen flex flex-col'>
        <Header/>
        <main className='flex-grow'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/user" element={<User />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
          </Routes>
        </main>
        <Footer/>
      </div>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </Router>
  )
}

export default App;