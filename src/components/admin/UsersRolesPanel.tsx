'use client';

import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import {
  Users,
  Trash2,
  UserPlus,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { useAppStore, UserRole } from '@/store/useAppStore';

export function UsersRolesPanel() {
  const {
    lang,
    user: currentUser,
    usersList,
    setUsersList,
  } = useAppStore();

  const [isLoading, setIsLoading] = useState(true);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('+20 100 000 0000');
  const [newUserRole, setNewUserRole] = useState<UserRole>('customer');

  const isSystemAdmin = currentUser?.role === 'admin';

  const fetchDatabaseUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (data && Array.isArray(data.users)) {
        setUsersList(data.users);
      }
    } catch {
      // ignore offline
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabaseUsers();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newUserName,
          email: newUserEmail,
          password: newUserPassword,
          phone: newUserPhone,
          role: newUserRole,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        toast.error(err.error || 'Failed to create user in PostgreSQL');
        return;
      }

      setNewUserName('');
      setNewUserEmail('');
      setNewUserPassword('');
      toast.success(
        lang === 'ar'
          ? 'تم إنشاء حساب المستخدم في قاعدة بيانات PostgreSQL بنجاح!'
          : 'User account created in PostgreSQL database!'
      );
      await fetchDatabaseUsers();
    } catch {
      toast.error('Database connection error');
    }
  };

  const handleRoleChange = async (userId: string, role: UserRole) => {
    try {
      const res = await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: userId, role }),
      });
      if (res.ok) {
        toast.success(
          lang === 'ar'
            ? 'تم تحديث صلاحية المستخدم في PostgreSQL'
            : 'Updated user RBAC role in PostgreSQL'
        );
        await fetchDatabaseUsers();
      }
    } catch {
      toast.error('Failed to update role');
    }
  };

  const handleToggleActive = async (userId: string, currentActive: boolean) => {
    try {
      const res = await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: userId, active: !currentActive }),
      });
      if (res.ok) {
        toast.success(
          lang === 'ar'
            ? 'تم تحديث حالة الحساب في قاعدة البيانات'
            : 'Updated account status in PostgreSQL'
        );
        await fetchDatabaseUsers();
      }
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (userId === currentUser?.id) {
      toast.error(
        lang === 'ar'
          ? 'لا يمكنك حذف حسابك النشط حالياً'
          : 'You cannot delete your currently active admin session'
      );
      return;
    }
    try {
      const res = await fetch(`/api/users?id=${encodeURIComponent(userId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        toast(
          lang === 'ar'
            ? 'تم حذف المستخدم من قاعدة بيانات PostgreSQL'
            : 'User deleted from PostgreSQL database'
        );
        await fetchDatabaseUsers();
      }
    } catch {
      toast.error('Failed to delete user');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 8 Columns: Real PostgreSQL Users & RBAC Matrix */}
      <div className="lg:col-span-8 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-2 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[#F5EFE6] flex items-center gap-2.5">
              <Users className="w-5 h-5 text-[#C8A464]" />
              <span>
                {lang === 'ar'
                  ? `مستخدمو قاعدة البيانات المسجلون (${usersList.length} حسابات)`
                  : `Registered PostgreSQL Users & RBAC Matrix (${usersList.length} Accounts)`}
              </span>
            </h2>
            <button
              onClick={fetchDatabaseUsers}
              className="px-3 py-1.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-xs font-semibold text-[#E6C786] flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{lang === 'ar' ? 'تحديث من قاعدة البيانات' : 'Sync PostgreSQL'}</span>
            </button>
          </div>
          <p className="text-xs sm:text-sm text-[#D6C7B2] leading-relaxed">
            {lang === 'ar'
              ? 'يعرض هذا الجدول جميع المستخدمين الفعليين المسجلين في جدول public."User" داخل قاعدة بيانات PostgreSQL.'
              : 'Displays all real accounts stored in public."User" inside your PostgreSQL database.'}
          </p>
        </div>

        {/* User Cards List */}
        {usersList.length === 0 ? (
          <div className="p-10 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 text-center space-y-2">
            <p className="text-base font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? 'لا توجد حسابات إضافية مسجلة حالياً'
                : 'No user records found'}
            </p>
            <p className="text-xs text-[#D6C7B2]">
              {lang === 'ar'
                ? 'يمكن للعملاء التسجيل عبر (/auth) وللمديرين التسجيل عبر (/auth/admin) بمفتاح ADMIN_PASSKEY.'
                : 'Customers register via /auth and Administrators register via /auth/admin using ADMIN_PASSKEY.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {usersList.map((u) => {
              const isCurrent = currentUser?.id === u.id;

              return (
                <div
                  key={u.id}
                  className={`p-6 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-md ${isCurrent
                    ? 'bg-[#1C150E] border-[#E6C786]'
                    : 'bg-[#14100C] border-[#C8A464]/25'
                    }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-bold text-base text-[#F5EFE6]">
                        {u.name}
                      </span>
                      {isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#C8A464] text-[#0A0806] text-[10px] font-bold">
                          {lang === 'ar' ? 'جلستك الحالية' : 'YOUR SESSION'}
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${u.active
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                          : 'bg-red-950 text-red-300 border border-red-500/30'
                          }`}
                      >
                        {u.active
                          ? lang === 'ar'
                            ? 'نشط'
                            : 'Active'
                          : lang === 'ar'
                            ? 'موقوف'
                            : 'Suspended'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D6C7B2]">
                      <span className="font-mono text-[#E6C786]">{u.email}</span>
                      <span dir="ltr">{u.phone}</span>
                      {u.city && <span>• {u.city}</span>}
                    </div>

                    <p className="text-xs text-[#C8A464] tabular-nums">
                      {u.tier} • {u.points} pts • {lang === 'ar' ? 'انضم:' : 'Joined:'}{' '}
                      {u.joinedDate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <select
                      aria-label="User Role"
                      disabled={!isSystemAdmin}
                      value={u.role}
                      onChange={(e) =>
                        handleRoleChange(u.id, e.target.value as UserRole)
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-xs font-semibold text-[#F5EFE6] disabled:opacity-50 cursor-pointer"
                    >
                      <option value="admin">
                        {lang === 'ar' ? 'مدير نظام (Admin)' : 'System Admin'}
                      </option>
                      <option value="manager">
                        {lang === 'ar' ? 'مدير فرع (Manager)' : 'Branch Manager'}
                      </option>
                      <option value="vip">
                        {lang === 'ar' ? 'عضو VIP (-10%)' : 'Royal VIP (-10%)'}
                      </option>
                      <option value="customer">
                        {lang === 'ar' ? 'عميل (Customer)' : 'Standard Customer'}
                      </option>
                    </select>

                    {isSystemAdmin && (
                      <>
                        <button
                          onClick={() => handleToggleActive(u.id, u.active)}
                          className="px-3 py-2.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-xs text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
                        >
                          {u.active
                            ? lang === 'ar'
                              ? 'إيقاف'
                              : 'Suspend'
                            : lang === 'ar'
                              ? 'تفعيل'
                              : 'Activate'}
                        </button>

                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="p-2.5 rounded-xl bg-red-950/30 border border-red-900/40 text-red-300 hover:bg-red-900/50 cursor-pointer"
                          title="Delete User"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Right 4 Columns: Create New User directly in PostgreSQL */}
      <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/35 space-y-5 shadow-lg">
        <div className="flex items-center gap-2.5">
          <UserPlus className="w-5 h-5 text-[#C8A464]" />
          <h3 className="text-lg font-bold text-[#F5EFE6]">
            {lang === 'ar'
              ? 'إضافة حساب جديد في PostgreSQL'
              : 'Create Account in PostgreSQL'}
          </h3>
        </div>

        <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
            </label>
            <input
              type="text"
              required
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              placeholder={lang === 'ar' ? 'مثال: محمد طارق' : 'e.g. Mohamed Tarek'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            />
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'رقم الهاتف (إلزامي) *' : 'Phone Number *'}
            </label>
            <input
              type="tel"
              required
              dir="ltr"
              value={newUserPhone}
              onChange={(e) => setNewUserPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] font-mono"
            />
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar'
                ? 'البريد الإلكتروني (اختياري)'
                : 'Email Address (Optional)'}
            </label>
            <input
              type="email"
              value={newUserEmail}
              onChange={(e) => setNewUserEmail(e.target.value)}
              placeholder="user@arabianmoghat.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            />
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'كلمة المرور *' : 'Account Password *'}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={newUserPassword}
              onChange={(e) => setNewUserPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            />
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'الصلاحية والدور (RBAC Role)' : 'Assigned RBAC Role'}
            </label>
            <select
              value={newUserRole}
              onChange={(e) => setNewUserRole(e.target.value as UserRole)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            >
              <option value="customer">
                {lang === 'ar' ? 'عميل مسجل (Customer)' : 'Standard Customer'}
              </option>
              <option value="vip">
                {lang === 'ar' ? 'عضو ملكي VIP (خصم 10%)' : 'Royal Gold VIP (-10%)'}
              </option>
              <option value="manager">
                {lang === 'ar' ? 'مدير فرع (Branch Manager)' : 'Branch Manager'}
              </option>
              <option value="admin">
                {lang === 'ar' ? 'مدير نظام (System Admin)' : 'System Admin'}
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold hover:bg-[#E6C786] transition-colors cursor-pointer flex items-center justify-center gap-2 mt-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? 'حفظ الحساب في PostgreSQL'
                : 'Save Account to PostgreSQL'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
