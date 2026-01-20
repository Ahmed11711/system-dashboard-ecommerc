import React from "react";
import { useParams } from "react-router-dom";
import GenericFormPage from "../../components/BaseComponents/FullDynamic/GenericFormPage";

export default function ReviewForm({ mode = "create" }) {
  const isCreate = mode === "create";

  const fields = [
    {
      key: "customerName",
      label: "Customer Name",
      required: 1,
      placeholder: "Enter customer name",
      type: "text",
      isString: true,
    },
    {
      key: "customerEmail",
      label: "Customer Email",
      required: 1,
      placeholder: "Enter customer email",
      type: "text",
      isString: true,
    },
    {
      key: "productId",
      label: "Product ID",
      required: 1,
      placeholder: "Enter Product ID",
      type: "number",
      isString: false,
    },
    {
      key: "comment_en",
      label: "Comment (EN)",
      required: 1,
      placeholder: "Enter comment in English",
      type: "textarea",
      isString: true,
    },
    {
      key: "comment_ar",
      label: "Comment (AR)",
      required: 0,
      placeholder: "Enter comment in Arabic",
      type: "textarea",
      isString: true,
    },
    {
      key: "reply",
      label: "Reply",
      required: 0,
      placeholder: "Enter reply",
      type: "textarea",
      isString: true,
    },
    {
      key: "rating",
      label: "Rating",
      required: 1,
      placeholder: "Enter rating (1-5)",
      type: "number",
      isString: false,
    },
    {
      key: "status",
      label: "Status",
      required: 1,
      placeholder: "Select status",
      type: "text",
      isString: true,
    },
  ];

  return (
    <GenericFormPage
      endpoint="reviews"
      fields={fields}
      title={isCreate ? "Create Review" : "Edit Review"}
      mode={mode}
    />
  );
}
