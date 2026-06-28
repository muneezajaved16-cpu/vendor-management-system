import React from "react";
import { Link } from "react-router-dom";
import "../styles/table.css";

function VendorTable({ vendors, deleteVendor }) {

  return (
    <div className="table-container">

      <table className="vendor-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Vendor Name</th>
            <th>Company</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {vendors.length > 0 ? (

            vendors.map((vendor) => (

              <tr key={vendor.id}>

                <td>{vendor.id}</td>

                <td>{vendor.vendorName}</td>

                <td>{vendor.companyName}</td>

                <td>{vendor.email}</td>

                <td>{vendor.contactNumber}</td>

                <td>{vendor.businessAddress}</td>

                <td>

                  <Link to={`/edit-vendor/${vendor.id}`}>

                    <button
                      style={{
                        background: "#0d6efd",
                        color: "#fff",
                        border: "none",
                        padding: "6px 12px",
                        marginRight: "8px",
                        cursor: "pointer",
                        borderRadius: "4px",
                      }}
                    >
                      Edit
                    </button>

                  </Link>

                  <button
                    onClick={() => deleteVendor(vendor.id)}
                    style={{
                      background: "#dc3545",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      cursor: "pointer",
                      borderRadius: "4px",
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="7" style={{ textAlign: "center" }}>
                No Vendors Found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );

}

export default VendorTable;