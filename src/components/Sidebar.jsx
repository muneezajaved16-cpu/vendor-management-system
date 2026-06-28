import React from "react";
import { Link } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaUserPlus,
  FaFileInvoiceDollar,
  FaPlusCircle,
  FaBalanceScale
} from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">VMS</h2>

      <ul>

        <li>
          <Link to="/">
            <FaHome /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/vendors">
            <FaUsers /> Vendors
          </Link>
        </li>

        <li>
          <Link to="/add-vendor">
            <FaUserPlus /> Add Vendor
          </Link>
        </li>

        <li>
          <Link to="/quotations">
            <FaFileInvoiceDollar /> Quotations
          </Link>
        </li>

        <li>
          <Link to="/add-quotation">
            <FaPlusCircle /> Add Quotation
          </Link>
        </li>

        <li>
          <Link to="/compare">
            <FaBalanceScale /> Compare
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;