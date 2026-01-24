import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { TRANSLATIONS } from "../constants";
import { ApiService } from "../services/api";

interface LoginProps {
  onLogin: (token: string) => void;
}

const LoginPage: React.FC<LoginProps> = ({ onLogin }) => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const t = TRANSLATIONS[language];
  const isRtl = language === "ar";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await ApiService.login(email, password);
      
      if (response.token) {
        localStorage.setItem("isLoggedIn", "true");
        onLogin(response.token);
      } else {
        setError(response.message || t.invalid_credentials || "Invalid email or password");
      }
    } catch (err: any) {
      setError(err.message || t.invalid_credentials || "Invalid email or password");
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
            <span className="material-symbols-outlined text-4xl">
              storefront
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {t.welcome_back}
          </h1>
          <p className="text-slate-500 mt-2">
            Nexus E-Commerce Administration Portal
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6"
        >
          {error && <p className="text-red-600 font-bold">{error}</p>}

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
                placeholder="admin@admin.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {t.password}
            </label>
            <div className="relative">
              <span
                className={`material-symbols-outlined absolute ${isRtl ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 text-slate-400`}
              >
                lock
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full ${isRtl ? "pr-10" : "pl-10"} py-3 rounded-xl border-slate-200 dark:border-slate-800 dark:bg-slate-800 focus:ring-primary-500 focus:border-primary-500`}
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-0.5"
          >
            {loading ? t.loading || "Loading..." : t.sign_in}
          </button>

          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-primary-600 hover:text-primary-700 font-bold"
            >
              {t.forgot_password}
            </button>
          </div>
        </form>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="text-xs font-bold text-slate-500 hover:text-primary-600 uppercase border-b border-transparent hover:border-primary-600 transition-all"
          >
            {language === "en" ? "العربية" : "English"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
