import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Cart from './components/Cart'
import Footer from './components/Footer'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

const App = () => {
  const [page, setPage] = useState('home')

  return (
    <>
      <Navbar setPage={setPage} />
      {page === 'home' && <Home />}
      {page === 'login' && <LoginPage />}
      {page === 'register' && <RegisterPage />}
      {page === 'cart' && <Cart />}
      <Footer />
    </>
  )
}

export default App
