import React from "react";
import "../styles/table.css";

function QuotationTable({

  quotations,
  deleteQuotation,

}) {

  return (

    <div className="table-container">

      <table className="vendor-table">

        <thead>

          <tr>

            <th>ID</th>

            <th>Title</th>

            <th>Vendor</th>

            <th>Amount</th>

            <th>Status</th>

            <th>Date</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {

          quotations.length>0 ?

          quotations.map((quotation)=>(

            <tr key={quotation.id}>

              <td>{quotation.id}</td>

              <td>{quotation.title}</td>

              <td>{quotation.vendorName}</td>

              <td>Rs {quotation.quotationAmount}</td>

              <td>{quotation.status}</td>

              <td>{quotation.quotationDate}</td>

              <td>

                <button

                  style={{
                    background:"#dc3545",
                    color:"#fff",
                    border:"none",
                    padding:"6px 12px",
                    cursor:"pointer",
                    borderRadius:"5px"
                  }}

                  onClick={()=>
                    deleteQuotation(quotation.id)
                  }

                >

                  Delete

                </button>

              </td>

            </tr>

          ))

          :

          <tr>

            <td
              colSpan="7"
              style={{textAlign:"center"}}
            >

              No Quotations Found

            </td>

          </tr>

          }

        </tbody>

      </table>

    </div>

  );

}

export default QuotationTable;