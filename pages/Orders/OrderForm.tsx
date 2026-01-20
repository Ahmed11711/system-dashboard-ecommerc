import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOne, updateItemnew } from "../../services/apiService";

export default function OrderDetails() {
  const { id } = useParams();
  const orderId = id;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const STATUS_OPTIONS = ["Pending", "Processing", "Delivered", "Cancelled"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "text-green-600";
      case "Pending":
        return "text-yellow-500";
      case "Processing":
        return "text-blue-600";
      case "Cancelled":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  };

  // 🔹 Fetch order
  const fetchOrder = async () => {
    setLoading(true);
    try {
      const data = await getOne("orders", orderId);
      setOrder(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // 🔹 Change order status
  const handleStatusChange = async (newStatus: string) => {
    if (!order) return;
    setUpdating(true);
    try {
      await updateItemnew("orders", order.id, { status: newStatus });
      setOrder({ ...order, status: newStatus });
    } catch (err) {
      console.error(err);
    }
    setUpdating(false);
  };

  useEffect(() => {
    if (orderId) fetchOrder();
  }, [orderId]);

  if (!id)
    return (
      <div className="p-6 text-red-500 font-bold">No Order ID Provided</div>
    );
  if (loading) return <div className="p-6">Loading...</div>;
  if (!order) return <div className="p-6 text-red-500">Order not found</div>;

  return (
    <div className="p-6 space-y-6">
      {/* Order Header */}
      <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
        <h2 className="text-xl font-semibold mb-2">
          Order #{order.id} -{" "}
          <span className={getStatusColor(order.status)}>{order.status}</span>
        </h2>
        <p>
          <strong>Customer:</strong> {order.customerFirstName}{" "}
          {order.customerLastName}
        </p>
        <p>
          <strong>Email:</strong> {order.customerEmail}
        </p>
        <p>
          <strong>Address:</strong> {order.customerAddress},{" "}
          {order.customerCity}
        </p>
        <p>
          <strong>Subtotal:</strong> {order.subtotal} <strong>Shipping:</strong>{" "}
          {order.shipping} <strong>Total:</strong> {order.total}
        </p>

        {/* Dropdown لتغيير الحالة */}
        <div className="mt-3">
          <label className="block mb-1 font-medium">Change Status:</label>
          <select
            value={order.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            disabled={updating}
            className="px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {updating && <span className="ml-2 text-gray-500">Updating...</span>}
        </div>
      </div>

      {/* Order Items as Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {order.items?.map((item: any) => {
          const product = item.product || {};
          return (
            <div
              key={item.id}
              className="bg-white rounded-xl border shadow-sm hover:shadow-lg transition"
            >
              <img
                src={product.mainImage}
                alt={product.name_en}
                className="w-full h-40 object-cover rounded-t-xl"
              />
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-lg truncate">
                  {product.name_en}
                </h3>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                <p className="text-sm font-medium">Price: {item.price} SDG</p>

                {product.sizes && (
                  <p className="text-sm text-gray-600">
                    Sizes: {JSON.parse(product.sizes).join(", ")}
                  </p>
                )}
                <p className="text-sm text-gray-600">Stock: {product.stock}</p>

                <p className="mt-2 font-semibold text-blue-600">
                  Total: {(Number(item.price) * item.quantity).toFixed(2)} SDG
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
