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
        <div className="h-24 bg-gradient-to-r from-blue-600/10 dark:from-blue-400/10 to-blue-600/5 dark:to-blue-400/5" />

        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6 flex justify-between items-end">
            <div className="inline-flex p-1 bg-white dark:bg-slate-950 rounded-2xl">
              <div className="w-24 h-24 surface flex items-center justify-center text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-800 shadow-xl">
                <User size={48} />
              </div>
            </div>
            {!isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 dark:bg-blue-500/10 hover:bg-blue-600/20 dark:hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl font-bold border border-blue-600/20 dark:border-blue-400/20"
              >
                <Edit2 size={18} />
                Edit Profile
              </Button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
                {user.full_name || user.username}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">@{user.username}</p>
            </div>

            {successMessage && (
              <div className="flex items-center gap-3 p-4 bg-green-500/10 dark:bg-green-900/10 border border-green-500/20 dark:border-green-900/20 rounded-xl text-green-500 dark:text-green-400">
                <CheckCircle2 size={18} className="shrink-0" />
                <p className="text-sm">{successMessage}</p>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-500/10 dark:bg-red-900/10 border border-red-500/20 dark:border-red-900/20 rounded-xl text-red-500 dark:text-red-400">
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
                    className="flex-1 bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-400 shadow-sm"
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
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
                      <Mail size={16} />
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email</span>
                    </div>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{user.email}</p>
                  </div>

                  <div className="surface p-6">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
                      {isAdmin ? <ShieldCheck size={16} className="text-blue-600 dark:text-blue-400" /> : <Shield size={16} />}
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Role</span>
                    </div>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {isAdmin ? "Administrator" : "Community Member"}
                    </p>
                  </div>

                  {user.bio && (
                    <div className="surface p-6 md:col-span-2">
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
                        <Edit2 size={16} />
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Bio</span>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{user.bio}</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={logout}
                    variant="ghost"
                    className="flex-1 text-red-500 dark:text-red-400 hover:text-red-400 dark:hover:text-red-300 hover:bg-red-500/10 dark:hover:bg-red-900/10 border border-red-500/10 dark:border-red-900/10"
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
