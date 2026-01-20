import { useState, useEffect } from "react";
import { getAll } from "../../../services/apiService";

export default function FormFieldRenderer({ field, value, onChange, error, disabled = false }) {
  const {
    key, label, type, placeholder, required, multiple, optionsEndpoint, optionLabelKey, optionValueKey
  } = field;

  const [preview, setPreview] = useState(multiple ? [] : null);
  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (type === "select" && optionsEndpoint) {
      getAll(optionsEndpoint)
        .then(res => setOptions(res))
        .catch(err => console.error("Error fetching options:", err));
    }
  }, [type, optionsEndpoint]);

  useEffect(() => {
    if ((type === "file" || type === "img") && value) {
      if (multiple && Array.isArray(value)) {
        setPreview(value.map((v) => (typeof v === "string" ? v : URL.createObjectURL(v))));
      } else if (!multiple && typeof value === "string") {
        setPreview(value);
      }
    }
  }, [value, type, multiple]);

  const handleFileChange = (e) => {
    if (!e.target.files) return;
    if (multiple) {
      const files = Array.from(e.target.files);
      setPreview(files.map((f) => URL.createObjectURL(f)));
      onChange(key, files);
    } else {
      const file = e.target.files[0];
      if (file) {
        setPreview(URL.createObjectURL(file));
        onChange(key, file);
      }
    }
  };

  // select
  if (type === "select") {
    return (
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">{label} {required && <span className="text-red-500">*</span>}</label>
        <select
          name={key}
          value={value || ""}
          onChange={(e) => onChange(key, e.target.value)}
          disabled={disabled}
          className={`border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-300 shadow-sm ${error ? "border-red-500" : ""}`}
        >
          <option value="">Select {label}</option>
          {options.map(opt => (
            <option key={opt[optionValueKey]} value={opt[optionValueKey]}>
              {opt[optionLabelKey]}
            </option>
          ))}
        </select>
        {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
      </div>
    );
  }

  // file/image
  if (type === "file" || type === "img") {
    return (
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">{label} {required && <span className="text-red-500">*</span>}</label>

        {preview && (
          <div className={`flex ${multiple ? "gap-3 flex-wrap" : ""} mb-2`}>
            {multiple
              ? preview.map((p, idx) => <img key={idx} src={p} alt="preview" className="w-28 h-28 object-cover rounded-xl shadow-md" />)
              : <img src={preview} alt="preview" className="w-36 h-36 object-cover rounded-xl shadow-md" />}
          </div>
        )}

        <input
          type="file"
          name={key}
          multiple={multiple}
          accept="image/*"
          onChange={handleFileChange}
          disabled={disabled}
          className="border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-indigo-300 shadow-sm"
        />

        {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
      </div>
    );
  }

  // textarea
  if (type === "textarea") {
    return (
     // عند return لكل الحقول
<div
  className={`flex flex-col ${
    type === "textarea" ? "col-span-1 sm:col-span-2 lg:col-span-3" : ""
  }`}
>
  <label className="mb-1 font-medium text-gray-700">
    {label} {required && <span className="text-red-500">*</span>}
  </label>

  {type === "textarea" ? (
    <textarea
      name={key}
      value={value || ""}
      onChange={(e) => onChange(key, e.target.value)}
      placeholder={placeholder || ""}
      disabled={disabled}
      className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-300 shadow-sm resize-none h-28 w-full"
    />
  ) : (
    <input
      type={type}
      name={key}
      value={value || ""}
      onChange={(e) => onChange(key, e.target.value)}
      placeholder={placeholder || ""}
      disabled={disabled}
      className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-300 shadow-sm"
    />
  )}

  {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
</div>

    );
  }

  // text / number
  return (
    <div className="flex flex-col">
      <label className="mb-1 font-medium text-gray-700">{label} {required && <span className="text-red-500">*</span>}</label>
      <input
        type={type}
        name={key}
        value={value || ""}
        onChange={(e) => onChange(key, e.target.value)}
        placeholder={placeholder || ""}
        disabled={disabled}
        className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-300 shadow-sm"
      />
      {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
    </div>
  );
}
