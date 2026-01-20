import React from "react";
import { useParams } from "react-router-dom";
import GenericListPage from "../../components/BaseComponents/FullDynamic/GenericListPage";

export default function OrderList() {
  const { type } = useParams();

  const fields = [
    {
      key: "id",
      label: "ID",
      isString: false,
    },
    {
      key: "customerFirstName",
      label: "customerFirstName",
    },

    {
      key: "walletPhone",
      label: "Customer Phone",
      isString: false,
    },
    {
      key: "customerEmail",
      label: "Customer Email",
      isString: false,
    },
    {
      key: "total",
      label: "total",
    },
    {
      key: "status",
      label: "status",
    },
    {
      key: "paymentProof",
      label: "paymentProof",
      required: 1,
      placeholder: "Enter Img",
      type: "img",
      isString: true,
    },
  ];

  return (
    <GenericListPage
      endpoint="orders"
      params={{ type }}
      headers={fields}
      title={`All ${type}s`}
    />
  );
}
