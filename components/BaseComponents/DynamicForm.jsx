import { useState, useEffect } from "react";
import FormFieldRenderer from "./layout/FormFieldRenderer";

export default function DynamicForm({
  fields,
  initialData = {},
  onSubmit,
  title,
  isView = false,
}) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");

  useEffect(() => {
    const newData = { ...initialData };
    fields.forEach((field) => {
      if (field.type === "file" && field.multiple && typeof newData[field.key] === "string") {
        try { newData[field.key] = JSON.parse(newData[field.key]); } 
        catch (e) { newData[field.key] = []; }
      }
    });
    setFormData(newData);
  }, [initialData, fields]);

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[key];
      return newErrors;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await onSubmit(formData);

    if (result && result.error) {
      setErrors(result.error);
      setGeneralError("Please correct the highlighted fields.");
      const firstErrorKey = Object.keys(result.error)[0];
      const element = document.querySelector(`[name="${firstErrorKey}"]`);
      if (element) element.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      setErrors({});
      setGeneralError("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 p-8">
      <form
        onSubmit={handleSubmit}
        className="max-w-5xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-gray-100 space-y-8 transition-all duration-500"
      >
        <h2 className="text-4xl font-extrabold text-gray-800 mb-8 text-center tracking-wide drop-shadow-sm">
          {title}
        </h2>

        {generalError && (
          <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm animate-fade-in">
            {generalError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fields.map((field) => (
            <FormFieldRenderer
              key={field.key}
              field={field}
              value={formData[field.key]}
              onChange={handleChange}
              error={errors[field.key]}
              disabled={isView}
            />
          ))}
        </div>

        {!isView && (
          <div className="flex justify-center mt-8">
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-12 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 text-lg font-semibold tracking-wide"
            >
              Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
