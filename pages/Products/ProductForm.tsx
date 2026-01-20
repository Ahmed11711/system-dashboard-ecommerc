import GenericFormPage from "../../components/BaseComponents/FullDynamic/GenericFormPage";

export default function ProductForm({ mode = "create" }) {
  const isCreate = mode === "create";

  const fields = [
    // 🔹 Names
    {
      key: "name_en",
      label: "Name (EN)",
      required: 1,
      placeholder: "Enter product name (EN)",
      type: "text",
      isString: true,
    },
    {
      key: "name_ar",
      label: "Name (AR)",
      required: 1,
      placeholder: "Enter product name (AR)",
      type: "text",
      isString: true,
    },

    // 🔹 Descriptions
    {
      key: "description_en",
      label: "Description (EN)",
      type: "textarea",
      isString: true,
    },
    {
      key: "description_ar",
      label: "Description (AR)",
      type: "textarea",
      isString: true,
    },

    // 🔹 Pricing
    {
      key: "price",
      label: "Price",
      required: 1,
      placeholder: "Enter price",
      type: "number",
      isString: false,
    },

    // 🔹 Category
    {
      key: "categoryId",
      label: "Category",
      required: 1,
      type: "select",
      isString: false,
      optionsEndpoint: "categories", // 🔹 endpoint لجلب الفئات
      optionLabelKey: "name_en", // 🔹 الاسم المعروض في الـ dropdown
      optionValueKey: "id", // 🔹 القيمة التي سيتم حفظها
    },

    // 🔹 Stock
    {
      key: "stock",
      label: "Stock",
      required: 1,
      type: "number",
      isString: false,
    },

    // 🔹 SKU
    {
      key: "sku",
      label: "SKU",
      required: 1,
      placeholder: "Enter SKU",
      type: "text",
      isString: true,
    },

    // 🔹 Main Image
    {
      key: "mainImage",
      label: "Main Image",
      type: "file",
      required: isCreate ? 1 : 0,
    },

    // 🔹 Additional Images
    {
      key: "additionalImages",
      label: "Additional Images",
      type: "file",
      multiple: true,
    },

    // 🔹 Video URL
    {
      key: "sizes",
      label: "sizes",
      placeholder: "sizes",
      type: "text",
      isString: true,
    },
  ];

  return (
    <GenericFormPage
      endpoint="products"
      fields={fields}
      title={isCreate ? "Create Product" : "Edit Product"}
      mode={mode}
    />
  );
}
