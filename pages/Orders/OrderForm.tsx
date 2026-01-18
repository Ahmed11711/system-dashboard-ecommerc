import React from "react";
import { useParams } from "react-router-dom";
import GenericFormPage from "../../components/BaseComponents/FullDynamic/GenericFormPage";

export default function OrderForm({ mode = "create" }) {
  const isCreate = mode === "create";

  const fields = [
    {
      key: "customerFirstName",
      label: "الاسم الأول",
      required: 1,
      placeholder: "أدخل الاسم الأول",
      type: "text",
      isString: true,
    },
    {
      key: "customerLastName",
      label: "اسم العائلة",
      required: 1,
      placeholder: "أدخل اسم العائلة",
      type: "text",
      isString: true,
    },
    {
      key: "customerEmail",
      label: "البريد الإلكتروني",
      required: 1,
      placeholder: "أدخل البريد الإلكتروني",
      type: "text",
      isString: true,
    },
    {
      key: "customerAddress",
      label: "العنوان",
      required: 1,
      placeholder: "أدخل العنوان",
      type: "text",
      isString: true,
    },
    {
      key: "customerCity",
      label: "المدينة",
      required: 1,
      placeholder: "أدخل المدينة",
      type: "text",
      isString: true,
    },
    {
      key: "customerState",
      label: "المحافظة",
      required: 0,
      placeholder: "أدخل المحافظة",
      type: "text",
      isString: true,
    },
    {
      key: "customerZip",
      label: "الرمز البريدي",
      required: 0,
      placeholder: "أدخل الرمز البريدي",
      type: "text",
      isString: true,
    },
    {
      key: "paymentMethod",
      label: "طريقة الدفع",
      required: 1,
      placeholder: "اختر طريقة الدفع",
      type: "text",
      isString: true,
    },
    {
      key: "transactionNumber",
      label: "رقم المعاملة",
      required: 0,
      placeholder: "أدخل رقم المعاملة",
      type: "text",
      isString: true,
    },
    {
      key: "walletPhone",
      label: "رقم المحفظة",
      required: 0,
      placeholder: "أدخل رقم المحفظة",
      type: "text",
      isString: true,
    },
    {
      key: "paymentProof",
      label: "إثبات الدفع",
      required: 0,
      placeholder: "رفع إثبات الدفع",
      type: "file",
    },
    {
      key: "status",
      label: "الحالة",
      required: 1,
      placeholder: "اختر الحالة",
      type: "text",
      isString: true,
    },
  ];

  return (
    <GenericFormPage
      endpoint="orders"
      fields={fields}
      title={isCreate ? "Create Category" : "Edit Category"}
      mode={mode}
    />
  );
}
