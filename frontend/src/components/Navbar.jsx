import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    const navItem = ({ isActive }) =>
        `nav-link px-3 ${isActive ? 'fw-bold text-warning' : 'text-white'}`;

    return (
        <nav
            className="navbar navbar-expand-lg sticky-top"
            style={{
                background: 'linear-gradient(90deg,#062b88,#0d6efd)',
            }}
        >
            <div
                className="container-fluid px-3 px-md-4"
                style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                }}
            >

                {/* ================= LOGO + BRAND ================= */}
                <NavLink
                    to="/"
                    className="navbar-brand text-white fw-bold d-flex align-items-center"
                    onClick={closeMenu}
                    style={{
                        gap: '10px',
                        textDecoration: 'none',
                    }}
                >
                    <img
                        src="/stacksale logo.jpeg"
                        alt="StackSale Logo"
                        style={{
                            width: '48px',
                            height: '48px',
                            objectFit: 'cover',
                            borderRadius: '50%',
                            border: '1px solid white',
                        }}
                    />

                    <span
                        style={{
                            fontSize: '1.4rem',
                            letterSpacing: '0.5px',
                        }}
                    >
                        Stack<span className="text-warning">Sale</span>
                    </span>
                </NavLink>

                {/* ================= MOBILE BUTTON ================= */}
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-controls="mainNav"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* ================= NAVIGATION ================= */}
                <div
                    className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}
                    id="mainNav"
                >
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">

                        <li className="nav-item">
                            <NavLink
                                to="/"
                                end
                                className={navItem}
                                onClick={closeMenu}
                            >
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/about"
                                className={navItem}
                                onClick={closeMenu}
                            >
                                About
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/services"
                                className={navItem}
                                onClick={closeMenu}
                            >
                                Services
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/portfolio"
                                className={navItem}
                                onClick={closeMenu}
                            >
                                Portfolio
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/careers"
                                className={navItem}
                                onClick={closeMenu}
                            >
                                Careers
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/contact"
                                className="btn btn-warning fw-bold ms-lg-2 mt-2 mt-lg-0"
                                onClick={closeMenu}
                            >
                                Contact
                            </NavLink>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;