import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, Lock, Loader2, AlertCircle } from "lucide-react";
import { Input } from "../components/ui/Input";

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      // Error is handled in AuthContext
    }
  };

  return (
    <div className="page-container-narrow min-h-[70vh] flex flex-col justify-center py-12">
      <div className="mx-auto">
        <h1 className="text-2xl font-serif font-semibold text-heading mb-2">Sign in</h1>
        <p className="text-muted text-sm mb-8">Welcome back to Nexus Blog.</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="form-group">
              <label className="label">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
                <Input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
                <Input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-9"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="surface-sm bg-error-border/10 border border-error-border text-error rounded-md p-4">
              <AlertCircle size={16} className="mr-2 shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary btn-lg w-full"
          >
            {isLoading ? (
              <Loader2 className="animate-spin size={18}" />
            ) : (
              "Sign in"
            )}
          </button>

          <p className="text-center text-sm text-muted">
            Don't have an account?{" "}
            <Link to="/register" className="text-accent hover:text-accent-hover font-semibold">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

Login.displayName = "Login";

export default Login;
