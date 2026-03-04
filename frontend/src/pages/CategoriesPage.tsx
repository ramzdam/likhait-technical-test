import React, { useState, useEffect } from "react";
import { fetchCategories, createCategory } from "../services/api";
import { Modal, Button } from "../vibes";
import { COLORS } from "../constants/colors";

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!newCategoryName.trim()) return setError("Category name is required.");
    setSubmitting(true);
    try {
      const created = await createCategory(newCategoryName.trim());
      setCategories((prev) => [...prev, created]);
      setIsModalOpen(false);
      setNewCategoryName("");
      setError("");
    } catch {
      setError("Failed to create category. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const pageStyle: React.CSSProperties = {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "32px",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
  };

  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
  };

  const cardStyle: React.CSSProperties = {
    background: "white",
    borderRadius: "12px",
    padding: "20px 24px",
    fontSize: "16px",
    fontWeight: 500,
    color: COLORS.secondary.s10,
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
  };

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Categories</h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          + Add Category
        </Button>
      </div>

      {loading ? (
        <div style={{ color: COLORS.secondary.s08 }}>Loading...</div>
      ) : (
        <div style={gridStyle}>
          {categories.map((cat) => (
            <div key={cat.id} style={cardStyle}>
              {cat.name}
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setError(""); setNewCategoryName(""); }}
        title="Add New Category"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="text"
            placeholder="Category name"
            value={newCategoryName}
            onChange={(e) => { setNewCategoryName(e.target.value); setError(""); }}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: `1px solid ${COLORS.secondary.s04}`,
              fontSize: "16px",
              outline: "none",
            }}
          />
          {error && <p style={{ color: "red", fontSize: "14px", margin: 0 }}>{error}</p>}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "8px" }}>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreate} disabled={submitting}>
              {submitting ? "Creating..." : "Create"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CategoriesPage;