import React from "react";
import GenericFormPage from "../../components/BaseComponents/FullDynamic/GenericFormPage";

export default function UserForm({ mode = "create" }) {
  const isCreate = mode === "create";

  const fields = [
    {
      key: "first_name",
      label: "Full Name",
      required: 1,
      placeholder: "Enter full name",
      type: "text",
      isString: true,
    },
    {
      key: "last_name",
      label: "Full Name",
      required: 1,
      placeholder: "Enter full name",
      type: "text",
      isString: true,
    },
    {
      key: "email",
      label: "Email",
      required: 1,
      placeholder: "Enter email address",
      type: "text",
      isString: true,
    },
  ];

  return (
    <GenericFormPage
      endpoint="users"
      fields={fields}
      title={isCreate ? "Create Category" : "Edit Category"}
      mode={mode}
    />
  );
}
