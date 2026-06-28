import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import SearchBar from "../components/SearchBar";
import VendorTable from "../components/VendorTable";
import API from "../services/api";

function Vendors() {

  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getVendors();
  }, []);

  // ==========================
  // Get Vendors
  // ==========================

  const getVendors = async () => {
    try {

      const res = await API.get("/vendors");

      if (res.data.success) {
        setVendors(res.data.data);
      }

    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Delete Vendor
  // ==========================

  const deleteVendor = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vendor?"
    );

    if (!confirmDelete) return;

    try {

      const res = await API.delete(`/vendors/${id}`);

      alert(res.data.message);

      getVendors();

    } catch (error) {

      alert(error.response?.data?.message || "Delete Failed");

    }

  };

  // ==========================
  // Search
  // ==========================

  const filteredVendors = vendors.filter((vendor) => {

    return (

      vendor.vendorName
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      vendor.companyName
        .toLowerCase()
        .includes(search.toLowerCase())

    );

  });

  return (

    <MainLayout>

      <h1>Vendor Management</h1>

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <VendorTable
        vendors={filteredVendors}
        deleteVendor={deleteVendor}
      />

    </MainLayout>

  );

}

export default Vendors;