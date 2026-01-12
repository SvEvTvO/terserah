import React from 'react'

function HomeNavbar() {
    const name = JSON.parse(localStorage.getItem('name'));
    
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('regional');
        localStorage.removeItem('name');
        window.location.href = '/'; // Redirect to login page after logout
    }


    return (
        <div>
            <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="#">
                        Vaccination Platform
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-toggle="collapse"
                        data-target="#navbarsExampleDefault"
                        aria-controls="navbarsExampleDefault"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarsExampleDefault">
                        <ul className="navbar-nav ml-auto">
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    {name ? name : 'User'}
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                                    Logout
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </div>
    )
}

export default HomeNavbar