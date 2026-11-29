import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Shield, ShieldCheck, LogOut, Edit2, Save, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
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
    <div className="max-w-2xl mx-auto py-12 px-4">
      <Card className="rounded-2xl shadow-xl">
        <div className="h-24 bg-gradient-to-r from-primary/10 to-primary/5" />

        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6 flex justify-between items-end">
            <div className="inline-flex p-1 bg-card rounded-2xl">
              <div className="w-24 h-24 bg-surface rounded-2xl flex items-center justify-center text-primary border border-border shadow-xl">
                <User size={48} />
              </div>
            </div>
            {!isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl font-bold border border-primary/20"
              >
                <Edit2 size={18} />
                Edit Profile
              </Button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-primary tracking-tight">
                {user.full_name || user.username}
              </h1>
              <p className="text-text-muted mt-1">@{user.username}</p>
            </div>

            {successMessage && (
              <div className="flex items-center gap-3 p-4 bg-success-subtle border border-success/20 rounded-xl text-success-text">
                <CheckCircle2 size={18} className="shrink-0" />
                <p className="text-sm">{successMessage}</p>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-3 p-4 bg-error-subtle border border-error/20 rounded-xl text-error-text">
                <AlertCircle size={18} className="shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {isEditing ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="label-base">Email</label>
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="label-base">Full Name</label>
                    <Input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="label-base">Bio</label>
                  <Input
                    type="text"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    className="h-32 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="label-base">New Password (optional)</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Leave blank to keep current"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-primary text-white hover:bg-primary-hover shadow-sm"
                  >
                    {isLoading ? <Loader2 className="animate-spin size={18}" /> : <Save size={18} />}
                    Save Changes
                  </Button>
                  <Button
                    type="button"
                    onClick={handleCancel}
                    disabled={isLoading}
                    variant="ghost"
                    className="flex-1"
                  >
                    <X size={18} />
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="surface p-6">
                    <div className="flex items-center gap-2 text-text-muted mb-2">
                      <Mail size={16} />
                      <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Email</span>
                    </div>
                    <p className="text-primary font-medium">{user.email}</p>
                  </div>

                  <div className="surface p-6">
                    <div className="flex items-center gap-2 text-text-muted mb-2">
                      {isAdmin ? <ShieldCheck size={16} className="text-primary" /> : <Shield size={16} />}
                      <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Role</span>
                    </div>
                    <p className="text-primary font-medium">
                      {isAdmin ? "Administrator" : "Community Member"}
                    </p>
                  </div>

                  {user.bio && (
                    <div className="surface p-6 md:col-span-2">
                      <div className="flex items-center gap-2 text-text-muted mb-2">
                        <Edit2 size={16} />
                        <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Bio</span>
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed">{user.bio}</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={logout}
                    variant="ghost"
                    className="flex-1 text-error hover:text-error-hover hover:bg-error/10 border border-error/10"
                  >
                    <LogOut size={18} />
                    Sign Out
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

Profile.displayName = "Profile";

export default Profile;
