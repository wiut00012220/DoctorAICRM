import React, { useEffect, useState } from "react";
import { Plus, FolderPlus } from "lucide-react";
import {
  createCategory,
  getAllCategories,
} from "../../src/services/catigoryApi";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      setFetching(true);
      const res = await getAllCategories();
      setCategories(res.data.data.categories);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch categories");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim()) {
      setError("Category name is required");
      return;
    }

    try {
      setLoading(true);

      const res = await createCategory({
        name: formData.name,
        description: formData.description,
        icon: formData.icon,
      });

      setCategories((prev) => [...prev, res.data.data.category]);

      setFormData({
        name: "",
        description: "",
        icon: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Categories</h1>
        <p className="text-slate-500">Add and manage doctor specializations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add category form */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
              <FolderPlus className="text-blue-600" size={22} />
            </div>

            <div>
              <h2 className="font-bold text-lg">Add Category</h2>
              <p className="text-sm text-slate-500">
                Create new specialization
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Category Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Cardiologist"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Heart specialists"
                rows="4"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Icon
              </label>
              <input
                type="text"
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                placeholder="🫀"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 disabled:bg-blue-300"
            >
              <Plus size={18} />
              {loading ? "Adding..." : "Add Category"}
            </button>
          </form>
        </div>

        {/* Category list */}
        <div className="lg:col-span-2 bg-white rounded-2xl">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold">Category List</h2>
            <p className="text-sm text-slate-500">
              All available doctor categories
            </p>
          </div>
          <div className=" h-[450px] shadow overflow-auto overflow-x-hidden">
            <div className="">
              {fetching ? (
                <p className="p-6 text-slate-500">Loading categories...</p>
              ) : categories.length === 0 ? (
                <p className="p-6 text-slate-500">No categories found.</p>
              ) : (
                <div className="divide-y">
                  {categories.map((category) => (
                    <div
                      key={category._id}
                      className="p-5 flex items-center justify-between hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl">
                          {category.icon || "🏥"}
                        </div>

                        <div>
                          <h3 className="font-semibold text-slate-900">
                            {category.name}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {category.description || "No description"}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
