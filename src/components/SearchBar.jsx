import React from "react";

function SearchBar({ value, onChange }) {

  return (

    <input
      type="text"
      placeholder="Search Vendor..."
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "12px",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid #ccc"
      }}
    />

  );

}

export default SearchBar;