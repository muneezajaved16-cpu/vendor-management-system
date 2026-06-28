import React from "react";
import MainLayout from "../layouts/MainLayout";

import "../styles/form.css";

function EditVendor() {

  return (

    <MainLayout>

      <h1>Edit Vendor</h1>

      <form className="card">

        <input
          type="text"
          defaultValue="Ali"
        /><br/><br/>

        <input
          type="text"
          defaultValue="ABC Pvt Ltd"
        /><br/><br/>

        <input
          type="email"
          defaultValue="ali@gmail.com"
        /><br/><br/>

        <input
          type="text"
          defaultValue="03001234567"
        /><br/><br/>

        <textarea defaultValue="Lahore"></textarea><br/><br/>

        <button>Update Vendor</button>

      </form>

    </MainLayout>

  );

}

export default EditVendor;