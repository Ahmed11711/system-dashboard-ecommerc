import { useState, useEffect } from "react";

export default function FormFieldRenderer({
  field,
  value,
  onChange,
  error,
  disabled = false,
}) {
  const { key, label, type, placeholder, required, multiple } = field;
  const [preview, setPreview] = useState(multiple ? [] : null);

  // تهيئة preview للـ edit / view
  useEffect(() => {
    if (type === "file" || type === "img") {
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

  // Render input file
  if (type === "file" || type === "img") {
    return (
      <div className="flex flex-col">
        <label className="mb-1 font-medium">
          {label} {required && <span className="text-red-500">*</span>}
        </label>

        {preview && (
          <div className={`flex ${multiple ? "gap-2 flex-wrap" : ""} mb-2`}>
            {multiple
              ? preview.map((p, idx) => (
                  <img
                    key={idx}
                    src={p}
                    alt="preview"
                    className="w-24 h-24 object-cover rounded-lg border"
                  />
                ))
              : <img src={preview} alt="preview" className="w-32 h-32 object-cover rounded-lg border" />}
          </div>
        )}

        <input
          type="file"
          name={key}
          multiple={multiple}
          accept="image/*"
          onChange={handleFileChange}
          disabled={disabled}
          className={`border rounded-lg p-2 focus:ring focus:ring-blue-300 ${error ? "border-red-500" : ""}`}
        />

        {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
      </div>
    );
  }

  // Render textarea
  if (type === "textarea") {
    return (
      <div className="flex flex-col">
        <label className="mb-1 font-medium">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <textarea
          name={key}
          value={value || ""}
          onChange={(e) => onChange(key, e.target.value)}
          placeholder={placeholder || ""}
          disabled={disabled}
          className={`border rounded-lg p-3 focus:ring focus:ring-blue-300 resize-none h-28 ${error ? "border-red-500" : ""}`}
        />
        {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
      </div>
    );
  }

  // Render input text / number
  return (
    <div className="flex flex-col">
      <label className="mb-1 font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={key}
        value={value || ""}
        onChange={(e) => onChange(key, e.target.value)}
        placeholder={placeholder || ""}
        disabled={disabled}
        className={`border rounded-lg p-3 focus:ring focus:ring-blue-300 ${error ? "border-red-500" : ""}`}
      />
      {error && <span className="text-red-500 text-sm mt-1">{error[0]}</span>}
    </div>
  );
}
