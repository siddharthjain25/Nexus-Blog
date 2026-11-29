import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Shield, ShieldCheck, LogOut, Edit2, Save, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { Input } from "../components/ui/Input";

const Profile: React.FC = () => {
  const { user, logout, isAdmin, updateUser, isLoading, error } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [email, setEmail] = useState(user?.email || "");
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [password, setPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  React.useEffect(() => {
    if (user && !isEditing) {
      setEmail(user.email);
      setFullName(user.full_name || "");
      setBio(user.bio || "");
    }
  }, [user, isEditing]);

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    try {
      await updateUser({
        email,
        full_name: fullName,
        bio,
        ...(password ? { password } : {}),
      });
      setIsEditing(false);
      setPassword("");
      setSuccessMessage("Profile updated successfully!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      // Error is handled in AuthContext
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEmail(user.email);
    setFullName(user.full_name || "");
    setBio(user.bio || "");
    setPassword("");
  };

  return (
    <div className="page-container space-y-8 py-12">
      <section className="surface-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-lg surface-sm flex items-center justify-center text-accent border border-border">
            <User size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-semibold text-heading">{user.full_name || user.username}</h1>
            <p className="text-muted text-sm">@{user.username}</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-sm btn-accent"
            >
              <Edit2 size={16} /> Edit profile
            </button>
          )}
        </div>

        {successMessage && (
          <div className="surface-sm bg-success-border/10 border border-success-border text-success rounded-md p-4 mb-6">
            <CheckCircle2 size={16} className="mr-2 shrink-0" />
            <span className="text-sm">{successMessage}</span>
          </div>
        )}

        {error && (
          <div className="surface-sm bg-error-border/10 border border-error-border text-error rounded-md p-4 mb-6">
            <AlertCircle size={16} className="mr-2 shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-row">
              <div className="form-group">
                <label className="label">Email</label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label className="label">Full name</label>
                <Input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="label">Bio</label>
              <Input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about yourself..."
                className="h-32 resize-none"
              />
            </div>

            <div className="form-group">
              <label className="label">New password (optional)</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to keep current"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary btn-lg flex-1"
              >
                {isLoading ? <Loader2 className="animate-spin size={18}" /> : <Save size={18} />}
                Save changes
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isLoading}
                className="btn btn-ghost btn-lg flex-1"
              >
                <X size={18} /> Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="surface-sm">
                <div className="flex items-center gap-2 text-faint mb-2">
                  <Mail size={14} />
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">Email</span>
                </div>
                <p className="text-accent font-medium">{user.email}</p>
              </div>

              <div className="surface-sm">
                <div className="flex items-center gap-2 text-faint mb-2">
                  {isAdmin ? <ShieldCheck size={14} className="text-accent" /> : <Shield size={14} />}
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">Role</span>
                </div>
                <p className="text-accent font-medium">
                  {isAdmin ? "Administrator" : "Community Member"}
                </p>
              </div>

              {user.bio && (
                <div className="surface-sm md:col-span-2">
                  <div className="flex items-center gap-2 text-faint mb-2">
                    <Edit2 size={14} />
                    <span className="text-xs font-semibold text-muted uppercase tracking-wider">Bio</span>
                  </div>
                  <p className="text-body text-sm leading-relaxed">{user.bio}</p>
                </div>
              )}
            </div>

            <div className="divider mt-6"></div>

            <div className="flex gap-3">
              <button
                onClick={logout}
                className="btn btn-sm btn-error text-error hover:text-error-hover"
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

Profile.displayName = "Profile";

export default Profile;
