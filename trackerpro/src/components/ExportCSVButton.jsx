import React from "react";

function convertToCSV(data, headers) {
  const csvRows = [];
  // En-tête
  csvRows.push(headers.join(","));
  // Lignes
  data.forEach(row => {
    const values = headers.map(field => {
      let val = row[field] !== undefined ? row[field] : "";
      // Gérer les virgules et guillemets
      if (typeof val === "string") {
        val = '"' + val.replace(/"/g, '""') + '"';
      }
      return val;
    });
    csvRows.push(values.join(","));
  });
  return csvRows.join("\n");
}

export default function ExportCSVButton({ data, filename = "export.csv", headers }) {
  const handleExport = () => {
    if (!data || !headers || data.length === 0) {
      alert("Aucune donnée à exporter !");
      return;
    }
    const csv = convertToCSV(data, headers);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <button className="export-csv-btn" onClick={handleExport}>
      Export to CSV
    </button>
  );
}