// src/pages/products/ProductList.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import GenericListPage from "../../components/BaseComponents/FullDynamic/GenericListPage";

export default function ProductList() {
  const { type } = useParams();

  // Columns definition
  const headers = [
    {
      key: "id",
      label: "ID",
      isString: false,
    },
    { key: "category.name_en", label: "Category", isString: true },

    {
      key: "name_en",
      label: "Name (EN)",
      isString: true,
    },
    {
      key: "name_ar",
      label: "Name (AR)",
      isString: true,
    },
    {
      key: "mainImage",
      label: "Image",
      type: "img",
      isString: true,
    },
    {
      key: "price",
      label: "Price",
      isString: false,
    },
    {
      key: "sku",
      label: "SKU",
      isString: true,
    },
    {
      key: "stock",
      label: "Stock",
      isString: false,
    },
  ];

  return (
    <GenericListPage
      endpoint="products"
      params={{ type }}
      headers={headers}
      title={`All ${type}s`}
    />
  );
}
