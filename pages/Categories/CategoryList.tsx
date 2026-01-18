import React from "react";
import { useParams } from "react-router-dom";
import GenericListPage from "../../components/BaseComponents/FullDynamic/GenericListPage";

export default function AdsPage() {
  const { type } = useParams();

  const fields = [
    {
      key: "id",
      label: "ID",
      isString: false,
    },
    {
      key: "name_en",
      label: "Name En",
      isString: false,
    },
    {
      key: "name_ar",
      label: "Name Ar",
    },
    {
      key: "image",
      label: "Img",
      required: 1,
      placeholder: "Enter Img",
      type: "img",
      isString: true,
    },
  ];

  return (
    <GenericListPage
      endpoint="categories"
      params={{ type }}
      headers={fields}
      title={`All ${type}s`}
    />
  );
}
