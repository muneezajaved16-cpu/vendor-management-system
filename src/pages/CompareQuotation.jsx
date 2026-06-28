import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import "../styles/table.css";

function CompareQuotation() {

  const [quotations, setQuotations] = useState([]);

  useEffect(() => {
    getComparison();
  }, []);

  const getComparison = async () => {
    try {

      const res = await API.get("/quotations/compare");

      if (res.data.success) {
        setQuotations(res.data.data);
      }

    } catch (error) {
      console.log(error);
    }
  };

  const lowest =
    quotations.length > 0
      ? Math.min(...quotations.map((q) => Number(q.quotationAmount)))
      : 0;

  return (

    <MainLayout>

      <h1>Quotation Comparison</h1>

      <table className="vendor-table">

        <thead>

          <tr>

            <th>Vendor</th>

            <th>Title</th>

            <th>Amount</th>

            <th>Status</th>

            <th>Best Price</th>

          </tr>

        </thead>

        <tbody>

          {

          quotations.length > 0 ?

          quotations.map((q)=>(

            <tr key={q.id}>

              <td>{q.vendorName}</td>

              <td>{q.title}</td>

              <td>Rs {q.quotationAmount}</td>

              <td>{q.status}</td>

              <td>

                {

                Number(q.quotationAmount)===lowest ?

                <span
                  style={{
                    color:"green",
                    fontWeight:"bold"
                  }}
                >
                  ✔ Best Price
                </span>

                :

                "-"

                }

              </td>

            </tr>

          ))

          :

          <tr>

            <td
              colSpan="5"
              style={{textAlign:"center"}}
            >
              No Quotations Found
            </td>

          </tr>

          }

        </tbody>

      </table>

    </MainLayout>

  );

}

export default CompareQuotation;