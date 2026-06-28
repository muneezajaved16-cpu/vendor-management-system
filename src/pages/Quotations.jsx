import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import QuotationTable from "../components/QuotationTable";
import API from "../services/api";

function Quotations() {

  const [quotations, setQuotations] = useState([]);

  useEffect(() => {
    getQuotations();
  }, []);

  const getQuotations = async () => {
    try {

      const res = await API.get("/quotations");

      if (res.data.success) {
        setQuotations(res.data.data);
      }

    } catch (error) {
      console.log(error);
    }
  };

  const deleteQuotation = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this quotation?"
    );

    if (!confirmDelete) return;

    try {

      const res = await API.delete(`/quotations/${id}`);

      alert(res.data.message);

      getQuotations();

    } catch (error) {

      alert(error.response?.data?.message || "Delete Failed");

    }

  };

  return (

    <MainLayout>

      <h1>Quotation Management</h1>

      <QuotationTable
        quotations={quotations}
        deleteQuotation={deleteQuotation}
      />

    </MainLayout>

  );

}

export default Quotations;