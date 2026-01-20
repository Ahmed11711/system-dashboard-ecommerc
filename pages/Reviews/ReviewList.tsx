import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GenericListPage from "../../components/BaseComponents/FullDynamic/GenericListPage";
import { useLanguage } from "../../contexts/LanguageContext";

export default function ReviewList() {
  const { type } = useParams();
  const { language } = useLanguage(); // 'en' أو 'ar'

  const fields = [
    { key: "id", label: "ID", isString: false },
    { key: "customerName", label: "Customer Name" },
    { key: "customerEmail", label: "Customer Email" },
    { key: "product.name_en", label: "Product", isString: true },
    { key: `comment_${language}`, label: "Comment", isString: true },
    { key: "reply", label: "Reply", isString: true },
    { key: "rating", label: "Rating", isString: false },
    { key: "status", label: "Status", isString: true },
  ];

  return (
    <GenericListPage
      endpoint="reviews"
      params={{ type }}
      headers={fields}
      title={`All ${type}s`}
    />
  );
}
