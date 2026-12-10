import { Link } from 'react-router-dom'
import { formatNumber } from '../utils/formatNumber'

const Navbar = () => {
    const total = 25000

    return (
        <nav className="navbar navbar-dark bg-dark px-3">
            <div className="d-flex align-items-center gap-2">
                <span className="navbar-brand mb-0 h1">Pizzería Mamma Mía!</span>

                <Link to="/" className="btn btn-outline-light">🍕 Home</Link>
                <Link to="/pizza/p001" className="btn btn-outline-light">🍕 Pizza</Link>
                <Link to="/profile" className="btn btn-outline-light">🔓 Profile</Link>
                <Link to="/login" className="btn btn-outline-light">🔐 Login</Link>
                <Link to="/register" className="btn btn-outline-light">🔐 Register</Link>
            </div>

            <Link to="/cart" className="btn btn-outline-info">
                🛒 Total: ${formatNumber(total)}
            </Link>
        </nav>
    )
}

export default Navbar
