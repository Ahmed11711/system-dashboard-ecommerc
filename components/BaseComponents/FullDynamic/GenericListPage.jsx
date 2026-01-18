import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TableComponent from "../TableComponent";
import { getAll, deleteItem } from "../../../services/apiService";

export default function GenericListPage({ endpoint, headers, title, params = {} }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await getAll(endpoint, params);

      // دعم أي شكل للـ response
      if (Array.isArray(response)) {
        setData(response);
      } else if (Array.isArray(response?.data)) {
        setData(response.data);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error(`Error loading ${endpoint}:`, error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [endpoint, JSON.stringify(params)]);

  const handleEdit = (row) => {
    navigate(`/${endpoint}/edit/${row.id}`);
  };

  const handleDelete = async (row) => {
    if (confirm(`هل أنت متأكد من حذف العنصر: ${row.name || row.id}؟`)) {
      await deleteItem(endpoint, row.id);
      loadData();
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">{title || endpoint}</h1>
        <button
          onClick={() => navigate(`/${endpoint}/create`)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Create
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <TableComponent
          headers={headers}
          data={data}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={(row) => navigate(`/${endpoint}/view/${row.id}`)}
        />
      )}
    </div>
  );
}
