import React, { useState } from "react";

export default function TableComponent({ headers, data = [], onEdit, onDelete, onView }) {
  const [modalImage, setModalImage] = useState(null);
  const rows = Array.isArray(data) ? data : [];

  if (!rows.length) {
    return <p className="text-gray-500 mt-4">No data available.</p>;
  }

  const handleImageClick = (src) => {
    setModalImage(src);
  };

  const closeModal = () => setModalImage(null);

  // 🔹 helper للوصول للـ nested path
  const getValueByPath = (obj, path) => {
    return path.split(".").reduce((acc, key) => acc && acc[key], obj);
  };

  return (
    <>
      {/* Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <img
            src={modalImage}
            alt="Preview"
            className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={closeModal}
            className="absolute top-5 right-5 text-white text-2xl font-bold"
          >
            &times;
          </button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {headers.map((header) => (
                <th
                  key={header.key}
                  className="px-4 py-2 text-left text-sm font-medium text-gray-700"
                >
                  {header.label}
                </th>
              ))}
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {headers.map((header) => {
                  const value = getValueByPath(row, header.key);

                  return (
                    <td key={header.key} className="px-4 py-2 text-sm text-gray-700">
                      {header.type === "img" && value ? (
                        <img
                          src={value}
                          alt={header.label}
                          className="w-12 h-12 object-cover rounded-full cursor-pointer border border-gray-300"
                          onClick={() => handleImageClick(value)}
                        />
                      ) : (
                        value?.toString() || "-"
                      )}
                    </td>
                  );
                })}
                <td className="px-4 py-2 space-x-2">
                  {onView && (
                    <button
                      onClick={() => onView(row)}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </button>
                  )}
                  {onEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="text-green-600 hover:underline"
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
