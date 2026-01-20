import React from "react";
import { useParams } from "react-router-dom";
import GenericListPage from "../../components/BaseComponents/FullDynamic/GenericListPage";

export default function UserList() {
  const { type } = useParams();

  const fields = [
    {
      key: "id",
      label: "ID",
      isString: false,
    },
    {
      key: "first_name",
      label: "first Name",
      isString: false,
    },
    {
      key: "last_name",
      label: "last Name ",
    },
    {
      key: "email",
      label: "email",
      required: 1,
      isString: true,
    },
    {
      key: "created_at",
      label: "created_at",
      required: 1,
      isString: true,
    },
  ];

  return (
    <GenericListPage
      endpoint="users"
      params={{ type }}
      headers={fields}
      title={`All ${type}s`}
    />
  );
}
