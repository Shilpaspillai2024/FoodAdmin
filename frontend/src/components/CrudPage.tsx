import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { api } from "../services/api";

interface CrudPageProps<T extends { _id?: string; categoryId?: string | object }> {
  title: string;
  endpoint: string;
  fields: (keyof T)[];
}

type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export default function CrudPage<T extends { _id?: string; categoryId?: string | object }>({
  title,
  endpoint,
  fields,
}: CrudPageProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [form, setForm] = useState<Partial<T>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);
  const [errors, setErrors] = useState<ValidationErrors<T>>({});

  const fetchData = async () => {
    const res = await api.get<T[]>(endpoint);
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
    if (title.toLowerCase().includes("product")) {
      api.get<{ _id: string; name: string }[]>("/categories").then((res) =>
        setCategories(res.data)
      );
    }
  }, [endpoint]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name as keyof T]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: ValidationErrors<T> = {};

    fields.forEach((field) => {
      const value = form[field];
      if (field === "name" && (!value || String(value).trim() === "")) {
        newErrors[field] = "Name is required";
      }
      if (field === "email") {
        if (!value) newErrors[field] = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value)))
          newErrors[field] = "Invalid email format";
      }
      if (field === "mobile" && !value) {
        newErrors[field] = "Mobile is required";
      }
      if (field === "price" && (!value || Number(value) <= 0)) {
        newErrors[field] = "Price must be greater than 0";
      }
      if (field === "categoryId" && !value) {
        newErrors[field] = "Category is required";
      }
      if (field === "description" && (!value || String(value).trim() === "")) {
        newErrors[field] = "Description is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingId) {
      await api.put(`${endpoint}/${editingId}`, form);
    } else {
      await api.post(endpoint, form);
    }

    setForm({});
    setEditingId(null);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`${endpoint}/${id}`);
    fetchData();
  };

  return (
    <div className="p-6">
      <header className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-700">{title}</h2>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-3 mb-8 bg-gray-50 border p-4 rounded-lg"
      >
        {fields.map((field) => {
          if (field === "categoryId" && categories.length > 0) {
            return (
              <div key="categoryId" className="flex flex-col flex-1 min-w-[200px]">
                <select
                  name="categoryId"
                  value={(form["categoryId"] as string) || ""}
                  onChange={handleChange}
                  className="border border-gray-300 bg-white p-2 rounded-md flex-1"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.categoryId && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.categoryId}
                  </span>
                )}
              </div>
            );
          }

          return (
            <div key={String(field)} className="flex flex-col flex-1 min-w-[200px]">
              <input
                name={String(field)}
                placeholder={String(field)}
                value={(form[field] as string) || ""}
                onChange={handleChange}
                className="border border-gray-300 bg-white p-2 rounded-md flex-1"
              />
              {errors[field] && (
                <span className="text-red-500 text-sm mt-1">{errors[field]}</span>
              )}
            </div>
          );
        })}

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md shadow"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              {fields.map((f) => (
                <th key={String(f)} className="text-left p-3">
                  {f === "categoryId" ? "Category" : String(f)}
                </th>
              ))}
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row._id}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                {fields.map((f) => (
                  <td key={String(f)} className="p-3 text-gray-700">
                    {f === "categoryId"
                      ? typeof row[f] === "object"
                        ? (row[f] as { name?: string })?.name ?? "-"
                        : String(row[f] ?? "")
                      : String(row[f] ?? "")}
                  </td>
                ))}
                <td className="p-3 space-x-3">
                  <button
                    onClick={() => {
                      setEditingId(row._id ?? "");
                      setForm(row);
                    }}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(row._id ?? "")}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={fields.length + 1} className="text-center text-gray-400 py-6">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
