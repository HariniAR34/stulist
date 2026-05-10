import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="nav">
    <div className="nav-inner">
      <h1>Favourite Student List</h1>
      <div className="links">
        <Link to="/favorites" className="fav">Favourites</Link>
        <Link to="/" className="right">Students</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;
