import api from "./api";

export function useAuth() {


  const csrf = async () => {
    await api.get("/sanctum/csrf-cookie");
  };

  const login = async (email: string, password: string) => {
    await csrf();
    await api.post("/login", { email, password })
      .catch((error) => {
        console.error("Login failed:", error);
        throw error;
      });

  };

  const register = async (name: string, email: string, password: string, passwordConfirmation: string) => {
    await csrf();
    await api.post("/register", { name, email, password, password_confirmation: passwordConfirmation });
  };

  const logout = async () => {
    await api.post("/logout");
  };

  return { login, register, logout};
}
