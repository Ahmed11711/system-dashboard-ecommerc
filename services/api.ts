// services/api.ts
import { Product, Order, Review, Article, Settings, Category, User } from '../types';

const API_URL = 'https://ecommerc.zayamrock.com/api/v1';

const getHeaders = (includeAuth = false) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  
  if (includeAuth) {
    const token = localStorage.getItem('authToken') || localStorage.getItem('token');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }
  
  return headers;
};

const headers = getHeaders();

async function handleResponse<T>(res: Response): Promise<T> {
  const json = await res.json(); // ⚡ اقرأ body مرة واحدة
  if (!res.ok) {
    // Handle Laravel validation errors
    if (json.errors) {
      const errorMessages = Object.values(json.errors).flat();
      throw new Error(errorMessages.join(', ') || json.message || 'Validation Error');
    }
    throw new Error(json.message || json.error || 'API Error');
  }
  // Handle Laravel success response structure
  if (json.data !== undefined) {
    return json.data as T;
  }
  return json as T;
}

export interface LoginResponse {
  token: string;
  user?: any;
  message?: string;
}

export interface PasswordResetResponse {
  message: string;
  status: boolean;
}

export class ApiService {
  static initialize() {
    // ممكن تضيف هنا أي إعدادات عالمية إذا احتجت
    return true;
  }

  /* ================= AUTHENTICATION ================= */
  static async login(email: string, password: string): Promise<LoginResponse> {
    const res = await fetch(`${API_URL}/login_admin`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email, password }),
    });
    
    const json = await res.json();
    if (!res.ok) {
      // Handle Laravel validation errors
      if (json.errors) {
        const errorMessages = Object.values(json.errors).flat();
        throw new Error(errorMessages.join(', ') || json.message || 'Login failed');
      }
      throw new Error(json.message || json.error || 'Login failed');
    }
    
    // Handle Laravel response structure (token might be in data or directly in response)
    const data: LoginResponse = json.data || json;
    
    // Store token if provided
    if (data.token) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('token', data.token); // Also store as 'token' for apiService.js compatibility
    }
    
    return data;
  }

  /** Send OTP to email. On success, user should go to reset-password with email. */
  static async forgotPassword(email: string): Promise<PasswordResetResponse> {
    const res = await fetch(`${API_URL}/forgot-password`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email }),
    });
    return handleResponse<PasswordResetResponse>(res);
  }

  /** Reset password using OTP received by email. */
  static async resetPassword(email: string, otp: string, password: string, passwordConfirmation: string): Promise<PasswordResetResponse> {
    const res = await fetch(`${API_URL}/reset-password`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ 
        email, 
        otp, 
        password, 
        password_confirmation: passwordConfirmation 
      }),
    });
    return handleResponse<PasswordResetResponse>(res);
  }

  static logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('token');
    localStorage.removeItem('isLoggedIn');
  }

  /* ================= PRODUCTS ================= */
  static async getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_URL}/products`);
    return handleResponse<Product[]>(res);
  }

  static async saveProduct(product: Product): Promise<void> {
    const isUpdate = !!product.id;
    const res = await fetch(`${API_URL}/products${isUpdate ? `/${product.id}` : ''}`, {
      method: isUpdate ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(product),
    });
    await handleResponse(res);
  }

  static async deleteProduct(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE', headers });
    await handleResponse(res);
  }

  /* ================= ORDERS ================= */
  static async getOrders(): Promise<Order[]> {
    const res = await fetch(`${API_URL}/orders`);
    return handleResponse<Order[]>(res);
  }

  static async updateOrder(order: Order): Promise<void> {
    const res = await fetch(`${API_URL}/orders/${order.id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(order),
    });
    await handleResponse(res);
  }

  /* ================= REVIEWS ================= */
  static async getReviews(): Promise<Review[]> {
    const res = await fetch(`${API_URL}/reviews`);
    return handleResponse<Review[]>(res);
  }

  static async saveReview(review: Review): Promise<void> {
    const isUpdate = !!review.id;
    const res = await fetch(`${API_URL}/reviews${isUpdate ? `/${review.id}` : ''}`, {
      method: isUpdate ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(review),
    });
    await handleResponse(res);
  }

  static async deleteReview(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/reviews/${id}`, { method: 'DELETE', headers });
    await handleResponse(res);
  }

  /* ================= ARTICLES ================= */
  static async getArticles(): Promise<Article[]> {
    const res = await fetch(`${API_URL}/articles`);
    return handleResponse<Article[]>(res);
  }

  static async saveArticle(article: Article): Promise<void> {
    const isUpdate = !!article.id;
    const res = await fetch(`${API_URL}/articles${isUpdate ? `/${article.id}` : ''}`, {
      method: isUpdate ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(article),
    });
    await handleResponse(res);
  }

  static async deleteArticle(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/articles/${id}`, { method: 'DELETE', headers });
    await handleResponse(res);
  }

  /* ================= USERS ================= */
  static async getUsers(): Promise<User[]> {
    const res = await fetch(`${API_URL}/users`);
    return handleResponse<User[]>(res);
  }

  static async saveUser(user: User): Promise<void> {
    const isUpdate = !!user.id;
    const res = await fetch(`${API_URL}/users${isUpdate ? `/${user.id}` : ''}`, {
      method: isUpdate ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(user),
    });
    await handleResponse(res);
  }

  static async deleteUser(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE', headers });
    await handleResponse(res);
  }

  /* ================= CATEGORIES ================= */
  static async getCategories(): Promise<Category[]> {
    const res = await fetch(`${API_URL}/categories`);
    const json = await handleResponse<{ status: boolean; message: string; data: Category[] }>(res);
    return json.data || [];
  }

  static async saveCategoryFormData(id: string | undefined, data: FormData): Promise<void> {
  const res = await fetch(`${API_URL}/categories${id ? `/${id}` : ''}`, {
    method: id ? "PUT" : "POST",
    body: data, // مهم: لا تضيف headers عند استخدام FormData
  });
  await handleResponse(res);
}

  static async saveCategory(category: Category): Promise<void> {
    const isUpdate = !!category.id;
    const res = await fetch(`${API_URL}/categories${isUpdate ? `/${category.id}` : ''}`, {
      method: isUpdate ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(category),
    });
    await handleResponse(res);
  }

  static async deleteCategory(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/categories/${id}`, { method: 'DELETE', headers });
    await handleResponse(res);
  }

  /* ================= SETTINGS ================= */
  static async getSettings(): Promise<Settings> {
    const res = await fetch(`${API_URL}/settings`);
    return handleResponse<Settings>(res);
  }

  static async updateSettings(settings: Settings): Promise<void> {
    const res = await fetch(`${API_URL}/settings`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(settings),
    });
    await handleResponse(res);
  }
}
