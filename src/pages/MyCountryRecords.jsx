
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function MyCountryRecords() {
  const { user } = useAuth();

  const storageKey = `country-records-${user?.email || "guest"}`;

  const emptyForm = {
    name: "",
    capital: "",
    region: "",
    population: "",
    notes: "",
  };

  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const savedRecords = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
      );

      setRecords(Array.isArray(savedRecords) ? savedRecords : []);
    } catch {
      setRecords([]);
    }

    setEditingId(null);
    setForm(emptyForm);
  }, [storageKey]);

  function saveRecords(updatedRecords) {
    setRecords(updatedRecords);

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedRecords)
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (
      !form.name.trim() ||
      !form.capital.trim() ||
      !form.region.trim() ||
      form.population === ""
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const population = Number(form.population);

    if (!Number.isSafeInteger(population) || population < 0) {
      setMessage("Enter a valid non-negative population.");
      return;
    }

    const record = {
      name: form.name.trim(),
      capital: form.capital.trim(),
      region: form.region.trim(),
      population,
      notes: form.notes.trim(),
    };

    if (editingId !== null) {
      const updatedRecords = records.map((item) =>
        item.id === editingId
          ? { ...item, ...record }
          : item
      );

      saveRecords(updatedRecords);
      setMessage("Country record updated successfully.");
      setEditingId(null);
    } else {
      const newRecord = {
        id: Date.now(),
        ...record,
      };

      saveRecords([newRecord, ...records]);
      setMessage("Country record added successfully.");
    }

    setForm(emptyForm);
  }

  function handleEdit(record) {
    setForm({
      name: record.name,
      capital: record.capital,
      region: record.region,
      population: String(record.population),
      notes: record.notes || "",
    });

    setEditingId(record.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this country record?"
    );

    if (!confirmed) return;

    saveRecords(records.filter((item) => item.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }

    setMessage("Country record deleted successfully.");
  }

  function handleCancel() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
  }

  // Protect this page from guest users.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        color: "#17233d",
      }}
    >
      <button
        onClick={() => (window.location.href = "/")}
        style={{
          background: "#1765a8",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "7px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back to Dashboard
      </button>

      <h1>My Country Records</h1>

      <p>
        Create, view, update and delete your personal
        country research records.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#f4f6f9",
          padding: "24px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>
          {editingId !== null
            ? "Update Country Record"
            : "Add New Country"}
        </h2>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="country-name">Country Name *</label>
          <input
            id="country-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter country name"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="country-capital">Capital *</label>
          <input
            id="country-capital"
            name="capital"
            value={form.capital}
            onChange={handleChange}
            placeholder="Enter capital"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="country-region">Region *</label>
          <input
            id="country-region"
            name="region"
            value={form.region}
            onChange={handleChange}
            placeholder="Enter region"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="country-population">
            Population *
          </label>
          <input
            id="country-population"
            name="population"
            type="number"
            min="0"
            step="1"
            value={form.population}
            onChange={handleChange}
            placeholder="Enter population"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="country-notes">
            Personal Notes
          </label>
          <textarea
            id="country-notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Write some notes about this country"
            rows="4"
            style={inputStyle}
          />
        </div>

        {message && (
          <p role="status" style={{ color: "#2563eb" }}>
            {message}
          </p>
        )}

        <button type="submit" style={buttonStyle}>
          {editingId !== null ? "Update Record" : "Add Country"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={handleCancel}
            style={{
              ...buttonStyle,
              background: "#6b7280",
              marginLeft: "10px",
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Saved Country Records ({records.length})</h2>

      {records.length === 0 ? (
        <p>
          No country records saved yet. Add your first record above.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px",
          }}
        >
          {records.map((record) => (
            <div
              key={record.id}
              style={{
                border: "1px solid #d1d5db",
                borderRadius: "12px",
                padding: "18px",
                background: "#ffffff",
                color: "#111827",
              }}
            >
              <h3>{record.name}</h3>

              <p>
                <strong>Capital:</strong> {record.capital}
              </p>

              <p>
                <strong>Region:</strong> {record.region}
              </p>

              <p>
                <strong>Population:</strong>{" "}
                {record.population.toLocaleString()}
              </p>

              {record.notes && (
                <p>
                  <strong>Notes:</strong> {record.notes}
                </p>
              )}

              <button
                type="button"
                onClick={() => handleEdit(record)}
                style={buttonStyle}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(record.id)}
                style={{
                  ...buttonStyle,
                  background: "#dc2626",
                  marginLeft: "8px",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "12px",
  marginTop: "6px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  fontSize: "15px",
};

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: "6px",
  cursor: "pointer",
};
