import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import API from "../services/api";

import "../styles/dashboard.css";

function Dashboard() {

  const [vendors, setVendors] = useState([]);
  const [quotations, setQuotations] = useState([]);

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      const vendorRes = await API.get("/vendors");

      const quotationRes = await API.get("/quotations");

      if (vendorRes.data.success) {
        setVendors(vendorRes.data.data);
      }

      if (quotationRes.data.success) {
        setQuotations(quotationRes.data.data);
      }

    } catch (error) {

      console.log(error);

    }

  };

  const totalVendors = vendors.length;

  const activeQuotations = quotations.length;

  const pendingQuotations = quotations.filter(
    (q) => q.status === "Pending"
  ).length;

  const approvedQuotations = quotations.filter(
    (q) => q.status === "Approved"
  ).length;

  return (

    <MainLayout>

      <h1>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >

        <DashboardCard
          title="Total Vendors"
          value={totalVendors}
          color="#2563eb"
        />

        <DashboardCard
          title="Active Quotations"
          value={activeQuotations}
          color="#22c55e"
        />

        <DashboardCard
          title="Pending Quotations"
          value={pendingQuotations}
          color="#f59e0b"
        />

        <DashboardCard
          title="Approved Quotations"
          value={approvedQuotations}
          color="#16a34a"
        />

      </div>

      <div
        className="card"
        style={{ marginTop: "30px" }}
      >

        <h2>Recent Activities</h2>

        <ul>

          <li>Total Vendors : {totalVendors}</li>

          <li>Active Quotations : {activeQuotations}</li>

          <li>Pending Quotations : {pendingQuotations}</li>

          <li>Approved Quotations : {approvedQuotations}</li>

        </ul>

      </div>

    </MainLayout>

  );

}

export default Dashboard;