import React from "react";
import "../styles/navbar.css";

import "../styles/navbar.css";

function Navbar() {
  return (
    <div className="navbar">

      <div>
        <h2>Vendor Management System</h2>
        <p>Manage Vendors & Quotations</p>
      </div>

      <div className="profile">
        <img
          src="https://ui-avatars.com/api/?name=Admin"
          alt="Admin"
        />
        <span>Admin</span>
      </div>

    </div>
  );
}

export default Navbar;