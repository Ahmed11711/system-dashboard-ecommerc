import React, { useEffect, useState } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import Shell from "./components/Layout/Shell";
import Dashboard from "./pages/Dashboard";
import ProductList from "./pages/Products/ProductList";
import ProductForm from "./pages/Products/ProductForm";
import CategoryList from "./pages/Categories/CategoryList";
import CategoryForm from "./pages/Categories/CategoryForm";
// import CategoryForm from './pages/Categories/CategoryForm';
import OrderList from "./pages/Orders/OrderList";
import OrderForm from "./pages/Orders/OrderForm";
import SettingsPage from "./pages/Settings";
import ReviewList from "./pages/Reviews/ReviewList";
import ReviewForm from "./pages/Reviews/ReviewForm";
import ArticleList from "./pages/Articles/ArticleList";
import ArticleForm from "./pages/Articles/ArticleForm";
import UserList from "./pages/Users/UserList";
import UserForm from "./pages/Users/UserForm";
import LoginPage from "./pages/Login";
import ForgotPasswordPage from "./pages/ForgotPassword";
import ResetPasswordPage from "./pages/ResetPassword";
import { ApiService } from "./services/api";

/**
 * Helper component to apply CSS variables based on saved settings
 */
const ThemeInitializer: React.FC = () => {
  useEffect(() => {
    const initTheme = async () => {
      try {
        const settings = await ApiService.getSettings();
        if (settings && settings.theme) {
          const root = document.documentElement;

          const applyShades = (color: string, prefix: string) => {
            // Simplified shade generation logic
            const shades = {
              "50": color + "10",
              "100": color + "20",
              "200": color + "40",
              "300": color + "60",
              "400": color + "90",
              "500": color,
              "600": color + "cc",
              "700": color + "b3",
              "800": color + "99",
              "900": color + "80",
            };
            Object.entries(shades).forEach(([weight, val]) => {
              root.style.setProperty(`--${prefix}-${weight}`, val);
            });
          };

          applyShades(settings.theme.primaryColor, "primary");
          applyShades(settings.theme.secondaryColor, "secondary");
        }
      } catch (err) {
        console.error("Theme initialization failed", err);
      }
    };
    initTheme();
  }, []);

  return null;
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  useEffect(() => {
    ApiService.initialize();
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  const handleLogout = () => {
    ApiService.logout();
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <LanguageProvider>
        <ThemeInitializer />
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
          </Routes>
        </HashRouter>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <ThemeInitializer />
      <HashRouter>
        <Shell onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {/* <Route path="/products" element={<ProductList />} />
            <Route path="/products/new" element={<ProductForm />} />
            <Route path="/products/edit/:id" element={<ProductForm />} /> */}
            // Categories Routes
            <Route path="/categories">
              <Route index element={<CategoryList />} />
              <Route path="create" element={<CategoryForm mode="create" />} />
              <Route path="edit/:id" element={<CategoryForm mode="edit" />} />
              <Route path="view/:id" element={<CategoryForm mode="view" />} />
            </Route>
            // products Routes End // products Routes
            <Route path="/products">
              <Route index element={<ProductList />} />
              <Route path="create" element={<ProductForm mode="create" />} />
              <Route path="edit/:id" element={<ProductForm mode="edit" />} />
              <Route path="view/:id" element={<ProductForm mode="view" />} />
            </Route>
            // artical Routes End
            <Route path="/blogs">
              <Route index element={<ArticleList />} />
              <Route path="create" element={<ArticleForm mode="create" />} />
              <Route path="edit/:id" element={<ArticleForm mode="edit" />} />
              <Route path="view/:id" element={<ArticleForm mode="view" />} />
            </Route>
            // products Routes End // artical Routes End
            <Route path="/orders">
              <Route index element={<OrderList />} />
              <Route path="create" element={<OrderForm mode="create" />} />
              <Route path="edit/:id" element={<OrderForm mode="edit" />} />
              <Route path="view/:id" element={<OrderForm mode="view" />} />
            </Route>
            // products Routes End
            <Route path="/users">
              <Route index element={<UserList />} />
              <Route path="create" element={<UserForm mode="create" />} />
              <Route path="edit/:id" element={<UserForm mode="edit" />} />
              <Route path="view/:id" element={<UserForm mode="view" />} />
            </Route>
            // products Routes End // products Routes End
            <Route path="/reviews">
              <Route index element={<ReviewList />} />
              <Route path="create" element={<ReviewForm mode="create" />} />
              <Route path="edit/:id" element={<ReviewForm mode="edit" />} />
              <Route path="view/:id" element={<ReviewForm mode="view" />} />
            </Route>
            {/* <Route path="/products/new" element={<CategoryForm />} /> */}
            {/* <Route path="/categories/edit/:id" element={<CategoryForm />} /> */}
            <Route path="/orders" element={<OrderList />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/reviews" element={<ReviewList />} />
            <Route path="/reviews/new" element={<ReviewForm />} />
            <Route path="/reviews/edit/:id" element={<ReviewForm />} />
            <Route path="/articles" element={<ArticleList />} />
            <Route path="/articles/new" element={<ArticleForm />} />
            <Route path="/articles/edit/:id" element={<ArticleForm />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/new" element={<UserForm />} />
            <Route path="/users/edit/:id" element={<UserForm />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Shell>
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;
