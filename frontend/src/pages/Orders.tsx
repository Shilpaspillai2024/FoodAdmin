import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { api } from "../services/api";
import type { Order, Product, User } from "../types/ftypes";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [items, setItems] = useState<{ productId: string; quantity: number }[]>(
    [{ productId: "", quantity: 1 }]
  );

  const fetchData = async () => {
    const [orderRes, userRes, prodRes] = await Promise.all([
      api.get<Order[]>("/orders"),
      api.get<User[]>("/users"),
      api.get<Product[]>("/products"),
    ]);
    setOrders(orderRes.data);
    setUsers(userRes.data);
    setProducts(prodRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await api.post("/orders", { userId: selectedUser, items });
    setSelectedUser("");
    setItems([{ productId: "", quantity: 1 }]);
    fetchData();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Orders</h1>
      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select User</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>

        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <select
              value={item.productId}
              onChange={(e) => {
                const val = e.target.value;
                const copy = [...items];
                copy[i].productId = val;
                setItems(copy);
              }}
              className="border p-2 rounded flex-1"
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => {
                const copy = [...items];
                copy[i].quantity = Number(e.target.value);
                setItems(copy);
              }}
              className="border p-2 rounded w-20"
            />
          </div>
        ))}

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Create Order
        </button>
      </form>

      <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
          <tr>
            <th className="py-3 px-4 text-left font-semibold">User</th>
            <th className="py-3 px-4 text-left font-semibold">Total</th>
            <th className="py-3 px-4 text-left font-semibold">Quantity</th>
            <th className="py-3 px-4 text-left font-semibold">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-gray-800">
          {orders.length > 0 ? (
            orders.map((o) => (
              <tr key={o._id} className="hover:bg-gray-50">
                <td className="py-3 px-4">{(o.userId as User)?.name}</td>
                <td className="py-3 px-4">{o.totalAmount}</td>
                <td className="py-3 px-4">
                  {o.items?.reduce((sum, it) => sum + (it.quantity || 0), 0)}
                </td>
                <td className="py-3 px-4">
                  {new Date(o.orderDate).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={4}
                className="py-4 px-4 text-center text-gray-500 italic"
              >
                No orders found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
