import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserPlus, Mail, Lock, Loader2, AlertCircle } from "lucide-react";
import { Input } from "../components/ui/Input";

const Register: React.FC = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const { register, isLoading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({
        username,
        email,
        full_name: fullName,
        password,
        is_admin: false,
        role: "reader",
      });
      navigate("/");
    } catch (err) {
      // Error is handled in AuthContext
    }
  };

  return (
    <div className="page-container-narrow min-h-[70vh] flex flex-col justify-center py-12">
      <div className="mx-auto">
        <h1 className="text-2xl font-serif font-semibold text-heading mb-2">Create account</h1>
        <p className="text-muted text-sm mb-8">Join the Nexus Blog community.</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="form-group">
              <label className="label">Username</label>
              <div className="relative">
                <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
                <Input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="johndoe"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="label">Full name (optional)</label>
              <Input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
              />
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
              "Sign up"
            )}
          </button>

          <p className="text-center text-sm text-muted">
            Already have an account?{" "}
            <Link to="/login" className="text-accent hover:text-accent-hover font-semibold">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

Register.displayName = "Register";

export default Register;
