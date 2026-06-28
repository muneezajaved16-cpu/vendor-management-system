import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Vendors from "./pages/Vendors";
import AddVendor from "./pages/AddVendor";
import EditVendor from "./pages/EditVendor";
import Quotations from "./pages/Quotations";
import AddQuotation from "./pages/AddQuotation";
import CompareQuotation from "./pages/CompareQuotation";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/vendors" element={<Vendors />} />

        <Route path="/add-vendor" element={<AddVendor />} />

        <Route path="/edit-vendor" element={<EditVendor />} />

        <Route path="/quotations" element={<Quotations />} />

        <Route path="/add-quotation" element={<AddQuotation />} />

        <Route path="/compare" element={<CompareQuotation />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;