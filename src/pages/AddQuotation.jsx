import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import "../styles/form.css";

function AddQuotation() {
  const [vendors, setVendors] = useState([]);

  const [quotation, setQuotation] = useState({
    title: "",
    description: "",
    vendorId: "",
    quotationAmount: "",
    submissionDate: "",
    status: "Pending",
  });

  useEffect(() => {
    getVendors();
  }, []);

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

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setQuotation({
      ...quotation,
      [name]: name === "vendorId" ? Number(value) : value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    console.log("Sending Data:", quotation);

    try {
      const res = await API.post("/quotations", quotation);

      alert(res.data.message);

      setQuotation({
        title: "",
        description: "",
        vendorId: "",
        quotationAmount: "",
        submissionDate: "",
        status: "Pending",
      });
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <MainLayout>
      <h1>Create Quotation</h1>

      <form className="card" onSubmit={submitHandler}>

        <input
          type="text"
          name="title"
          placeholder="Quotation Title"
          value={quotation.title}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={quotation.description}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <select
          name="vendorId"
          value={quotation.vendorId}
          onChange={changeHandler}
          required
        >
          <option value="">Select Vendor</option>

          {vendors.map((vendor) => (
            <option key={vendor.id} value={vendor.id}>
              {vendor.vendorName}
            </option>
          ))}
        </select>

        <br /><br />

        <input
          type="number"
          name="quotationAmount"
          placeholder="Quotation Amount"
          value={quotation.quotationAmount}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <input
          type="date"
          name="submissionDate"
          value={quotation.submissionDate}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <select
          name="status"
          value={quotation.status}
          onChange={changeHandler}
        >
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <br /><br />

        <button type="submit">
          Create Quotation
        </button>

      </form>
    </MainLayout>
  );
}

export default AddQuotation;