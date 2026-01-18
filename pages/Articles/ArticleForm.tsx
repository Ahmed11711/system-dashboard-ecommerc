import GenericFormPage from "../../components/BaseComponents/FullDynamic/GenericFormPage";

export default function ArticleForm({ mode = "create", lang = "en" }) {
  const isCreate = mode === "create";

  // دالة صغيرة لاختيار النص حسب اللغة
  const t = (en, ar) => (lang === "ar" ? ar : en);

  const fields = [
    {
      key: "title",
      label: t("Title", "العنوان"),
      required: 1,
      placeholder: t("Enter Name title", "أدخل عنوان المقال"),
      type: "text",
      isString: true,
    },
    {
      key: "title_ar",
      label: t("Title Ar", "العنوان بالعربية"),
      required: 1,
      placeholder: t("Enter Name title Ar", "أدخل العنوان بالعربية"),
      type: "text",
      isString: true,
    },
    {
      key: "excerpt",
      label: t("Excerpt", "المقتطف"),
      required: 1,
      placeholder: t("Enter Name excerpt", "أدخل المقتطف"),
      type: "text",
      isString: true,
    },
    {
      key: "date",
      label: t("Date", "التاريخ"),
      required: 1,
      placeholder: t("Enter Name date", "أدخل التاريخ"),
      type: "textarea",
      isString: true,
    },
    {
      key: "date_ar",
      label: t("Date Ar", "التاريخ"),
      required: 1,
      placeholder: t("Enter Name date", "أدخل التاريخ"),
      type: "textarea",
      isString: true,
    },
    {
      key: "image",
      label: t("Image", "الصورة"),
      required: isCreate ? 1 : 0,
      placeholder: t("Upload Image", "قم برفع الصورة"),
      type: "file",
    },
  ];

  return (
    <GenericFormPage
      endpoint="blogs"
      fields={fields}
      title={
        isCreate
          ? t("Create Article", "إنشاء مقال")
          : t("Edit Article", "تعديل مقال")
      }
      mode={mode}
    />
  );
}
