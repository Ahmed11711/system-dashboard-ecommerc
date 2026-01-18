import GenericFormPage from "../../components/BaseComponents/FullDynamic/GenericFormPage";

export default function CategoryForm({ mode = "create" }) {
  const isCreate = mode === "create";

  const fields = [
    {
      key: "name_en",
      label: "Name En",
      required: 1,
      placeholder: "Enter Name En",
      type: "text",
      isString: true,
    },
    {
      key: "name_ar",
      label: "Name Ar",
      required: 1,
      placeholder: "Enter Name Ar",
      type: "text",
      isString: true,
    },

    {
      key: "image",
      label: "Image",
      required: isCreate ? 1 : 0,
      placeholder: "Upload Image",
      type: "file",
    },
  ];

  return (
    <GenericFormPage
      endpoint="categories"
      fields={fields}
      title={isCreate ? "Create Category" : "Edit Category"}
      mode={mode}
    />
  );
}
