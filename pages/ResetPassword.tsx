import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { TRANSLATIONS } from "../constants";
import { ApiService } from "../services/api";

const ResetPasswordPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const t = TRANSLATIONS[language];
  const isRtl = language === "ar";

  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== passwordConfirmation) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (!email) {
      setError("Email is required");
      return;
    }

    setLoading(true);

    try {
      await ApiService.resetPassword(email, otp, password, passwordConfirmation);
      setSuccess(t.password_reset_success);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err: any) {
      setError(err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!email) navigate("/forgot-password");
  }, [email, navigate]);

  if (!email) return null;

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 ${isRtl ? "rtl" : "ltr"}`}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-600 text-white shadow-xl shadow-primary-500/30 mb-6">
            <span className="material-symbols-outlined text-4xl">lock</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {t.reset_password}
          </h1>
          <p className="text-slate-500 mt-2">
            Enter the OTP from your email and your new password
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

          {success && (
            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <p className="text-green-600 dark:text-green-400 font-bold">{success}</p>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {t.email}
            </label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full py-3 px-4 rounded-xl border-slate-200 dark:border-slate-800 dark:bg-slate-800 bg-slate-50 cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {t.otp}
            </label>
            <div className="relative">
              <span
                className={`material-symbols-outlined absolute ${isRtl ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 text-slate-400`}
              >
                pin
              </span>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className={`w-full ${isRtl ? "pr-10" : "pl-10"} py-3 rounded-xl border-slate-200 dark:border-slate-800 dark:bg-slate-800 focus:ring-primary-500 focus:border-primary-500`}
                placeholder={t.otp_placeholder}
                inputMode="numeric"
                autoComplete="one-time-code"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {t.new_password}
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
                minLength={8}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {t.password_confirmation}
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
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                className={`w-full ${isRtl ? "pr-10" : "pl-10"} py-3 rounded-xl border-slate-200 dark:border-slate-800 dark:bg-slate-800 focus:ring-primary-500 focus:border-primary-500`}
                placeholder="••••••••"
                minLength={8}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-0.5"
          >
            {loading ? t.loading : t.submit}
          </button>

          <div className="text-center flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-slate-500 hover:text-primary-600 font-bold"
            >
              {t.change_email}
            </button>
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

export default ResetPasswordPage;
