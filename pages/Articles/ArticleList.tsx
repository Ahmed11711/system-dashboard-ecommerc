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
      key: "title",
      label: "title",
      isString: false,
    },
    {
      key: "title_ar",
      label: "title Ar",
      isString: false,
    },
    {
      key: "excerpt",
      label: "excerpt",
    },
    // {
    //   key: "date",
    //   label: "date",
    // },
    // {
    //   key: "date_ar",
    //   label: "date Ar",
    // },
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
      endpoint="blogs"
      params={{ type }}
      headers={fields}
      title={`All ${type}s`}
    />
  );
}
