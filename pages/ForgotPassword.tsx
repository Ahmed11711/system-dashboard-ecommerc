import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { TRANSLATIONS } from "../constants";
import { ApiService } from "../services/api";

const ForgotPasswordPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const t = TRANSLATIONS[language];
  const isRtl = language === "ar";

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await ApiService.forgotPassword(email);
      navigate("/reset-password?email=" + encodeURIComponent(email));
    } catch (err: any) {
      setError(err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 ${isRtl ? "rtl" : "ltr"}`}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-600 text-white shadow-xl shadow-primary-500/30 mb-6">
            <span className="material-symbols-outlined text-4xl">lock_reset</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {t.forgot_password}
          </h1>
          <p className="text-slate-500 mt-2">
            Enter your email to receive an OTP code
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6"
        >
          {error && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p className="text-red-600 dark:text-red-400 font-bold">{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {t.email}
            </label>
            <div className="relative">
              <span
                className={`material-symbols-outlined absolute ${isRtl ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 text-slate-400`}
              >
                mail
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full ${isRtl ? "pr-10" : "pl-10"} py-3 rounded-xl border-slate-200 dark:border-slate-800 dark:bg-slate-800 focus:ring-primary-500 focus:border-primary-500`}
                placeholder="user@example.com"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-0.5"
          >
            {loading ? t.loading : t.send_reset_link}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-sm text-primary-600 hover:text-primary-700 font-bold"
            >
              {t.back_to_login}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
