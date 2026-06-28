import React, { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import "../styles/form.css";

function AddVendor() {

  const [vendor, setVendor] = useState({
    vendorName: "",
    companyName: "",
    email: "",
    contactNumber: "",
    businessAddress: "",
  });

  const changeHandler = (e) => {
    setVendor({
      ...vendor,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post("/vendors", vendor);

      alert(res.data.message);

      setVendor({
        vendorName: "",
        companyName: "",
        email: "",
        contactNumber: "",
        businessAddress: "",
      });

    } catch (error) {

      alert(error.response?.data?.message || "Error");

    }
  };

  return (

    <MainLayout>

      <h1>Add Vendor</h1>

      <form className="card" onSubmit={submitHandler}>

        <input
          type="text"
          placeholder="Vendor Name"
          name="vendorName"
          value={vendor.vendorName}
          onChange={changeHandler}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Company Name"
          name="companyName"
          value={vendor.companyName}
          onChange={changeHandler}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={vendor.email}
          onChange={changeHandler}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Phone"
          name="contactNumber"
          value={vendor.contactNumber}
          onChange={changeHandler}
        />

        <br /><br />

        <textarea
          placeholder="Business Address"
          name="businessAddress"
          value={vendor.businessAddress}
          onChange={changeHandler}
        />

        <br /><br />

        <button type="submit">
          Add Vendor
        </button>

      </form>

    </MainLayout>

  );

}

export default AddVendor;