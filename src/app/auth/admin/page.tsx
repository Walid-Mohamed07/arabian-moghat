'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Toaster, toast } from 'sonner';
import {
  Shield,
  KeyRound,
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  Building2,
  CheckCircle2,
  LogIn,
  UserPlus,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { AuthHeader } from '@/components/AuthHeader';

export default function AdminPasskeyAuthPage() {
  const { lang, theme, setAuthenticatedUser } = useAppStore();
  const router = useRouter();

  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Admin Registration & Login Fields (Phone is mandatory, Email is optional)
  const [adminPasskey, setAdminPasskey] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPasskey, setShowPasskey] = useState(false);
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (password !== confirmPassword) {
      const mismatchMsg =
        lang === 'ar'
          ? 'كلمة المرور وتأكيد كلمة المرور غير متطابقتين.'
          : 'Password and Confirm Password do not match.';
      setErrorMsg(mismatchMsg);
      toast.error(mismatchMsg);
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: mode === 'signup' ? 'admin-signup' : 'login',
          requireAdmin: true,
          adminPasskey,
          name,
          phone,
          email: email.trim() || undefined,
          password,
          city,
          address,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.authenticated) {
        const msg =
          (lang === 'ar' ? data.messageAr : data.messageEn) ||
          (lang === 'ar'
            ? 'فشل التحقق من مفتاح الإدارة أو رقم الهاتف وكلمة المرور.'
            : 'Admin authentication failed. Verify your passkey, phone number, and password.');
        setErrorMsg(msg);
        toast.error(msg);
        setIsLoading(false);
        return;
      }

      setAuthenticatedUser(data.user);
      toast.success(
        mode === 'signup'
          ? lang === 'ar'
            ? `تم تسجيل حساب المدير "${data.user.name}" كسجل مستقل في PostgreSQL بنجاح!`
            : `Administrator "${data.user.name}" registered as a new record in PostgreSQL!`
          : lang === 'ar'
          ? `مرحباً بك في لوحة الإدارة يا ${data.user.name}`
          : `Welcome to the Executive Console, ${data.user.name}`
      );

      router.push('/admin');
    } catch {
      const msg =
        lang === 'ar'
          ? 'حدث خطأ في الاتصال بالخادم.'
          : 'Network error connecting to server.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#0A0806] text-[#F5EFE6]"
    >
      <Toaster
        position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
        theme={theme}
      />

      {/* Personalized Auth Header: Only Logo, Language & Light/Dark Switchers */}
      <AuthHeader />

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl rounded-3xl bg-[#14100C] border border-[#C8A464]/50 p-6 sm:p-10 shadow-2xl space-y-6">
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#C8A464]/20 border border-[#C8A464] flex items-center justify-center text-[#E6C786]">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#C8A464]/15 text-[#E6C786] text-[11px] font-bold uppercase tracking-wider mb-1">
                {lang === 'ar'
                  ? 'بوابة مديري النظام — محمية بمفتاح البيئة (.env)'
                  : 'EXECUTIVE ADMIN PORTAL — PROTECTED BY ENV PASSKEY'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F5EFE6]">
                {mode === 'signup'
                  ? lang === 'ar'
                    ? 'تسجيل حساب مدير نظام جديد (Admin Only)'
                    : 'Register System Administrator Account'
                  : lang === 'ar'
                  ? 'تسجيل دخول مدير النظام برقم الهاتف'
                  : 'Administrator Sign In via Phone'}
              </h1>
              <p className="text-xs sm:text-sm text-[#D6C7B2] mt-1">
                {lang === 'ar'
                  ? 'يتطلب إنشاء حساب مدير إدخال مفتاح ADMIN_PASSKEY ورقم الهاتف. إذا كان الرقم مسجلاً كعميل مسبقاً، يُسمح بإنشاء سجل مدير مستقل له.'
                  : 'Requires ADMIN_PASSKEY and Phone Number. Existing non-admin phone numbers are permitted to register a new separate Admin record.'}
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#0C0907] border border-[#C8A464]/25">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-[#C8A464] text-[#0A0806] shadow'
                  : 'text-[#D6C7B2] hover:text-[#F5EFE6]'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'تسجيل مدير جديد (Passkey)' : 'Admin Sign Up'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#C8A464] text-[#0A0806] shadow'
                  : 'text-[#D6C7B2] hover:text-[#F5EFE6]'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>{lang === 'ar' ? 'دخول مدير مسجل' : 'Admin Sign In'}</span>
            </button>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            {mode === 'signup' && (
              <div className="p-4 rounded-2xl bg-[#1A140E] border border-[#C8A464]/45 space-y-2">
                <label className="block text-xs font-bold text-[#E6C786] flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-[#C8A464]" />
                  <span>
                    {lang === 'ar'
                      ? 'مفتاح تصريح الإدارة السري (ADMIN_PASSKEY من ملف .env) *'
                      : 'Secret Environment Passkey (ADMIN_PASSKEY from .env) *'}
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showPasskey ? 'text' : 'password'}
                    required
                    value={adminPasskey}
                    onChange={(e) => setAdminPasskey(e.target.value)}
                    placeholder="ARABIAN-MOGHAT-ROYAL-ADMIN-2026"
                    className="w-full ps-4 pe-11 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/50 text-[#E6C786] font-mono focus:outline-none focus:border-[#E6C786]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasskey(!showPasskey)}
                    aria-label={showPasskey ? 'Hide passkey' : 'Show passkey'}
                    className="absolute top-1/2 -translate-y-1/2 end-3.5 p-1 text-[#C8A464] hover:text-[#E6C786] cursor-pointer"
                  >
                    {showPasskey ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#C8A464]" />
                  <span>
                    {lang === 'ar' ? 'اسم المدير الكامل *' : 'Administrator Full Name *'}
                  </span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'مثال: وليد محمد / Walid Mohamed'
                      : 'e.g. Walid Mohamed'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                />
              </div>
            )}

            {/* Mandatory Phone Number */}
            <div>
              <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#C8A464]" />
                <span>
                  {lang === 'ar'
                    ? 'رقم الهاتف (إلزامي) *'
                    : 'Phone Number (Mandatory) *'}
                </span>
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 842 9910"
                className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] font-mono focus:outline-none focus:border-[#E6C786]"
              />
            </div>

            {/* Password & Confirm Password with Eye Visibility Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#C8A464]" />
                  <span>{lang === 'ar' ? 'كلمة المرور *' : 'Password *'}</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full ps-4 pe-11 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 -translate-y-1/2 end-3.5 p-1 text-[#C8A464] hover:text-[#E6C786] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#C8A464]" />
                  <span>
                    {lang === 'ar'
                      ? 'تأكيد كلمة المرور *'
                      : 'Confirm Password *'}
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full ps-4 pe-11 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                    className="absolute top-1/2 -translate-y-1/2 end-3.5 p-1 text-[#C8A464] hover:text-[#E6C786] cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {mode === 'signup' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Optional Email Address */}
                  <div>
                    <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#C8A464]" />
                      <span>
                        {lang === 'ar'
                          ? 'البريد الإلكتروني (اختياري)'
                          : 'Email Address (Optional)'}
                      </span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@arabianmoghat.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#C8A464]" />
                      <span>{lang === 'ar' ? 'المدينة / الفرع *' : 'City / Branch *'}</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={
                        lang === 'ar' ? 'القاهرة الجديدة' : 'New Cairo'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A464]" />
                    <span>
                      {lang === 'ar' ? 'العنوان بالتفصيل *' : 'Detailed Address *'}
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'مقر الإدارة أو الفرع الرئيسي'
                        : 'Headquarters or Flagship Branch Address'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isLoading
                  ? lang === 'ar'
                    ? 'جاري التحقق من المفتاح وقاعدة البيانات...'
                    : 'Verifying Passkey & Database...'
                  : mode === 'signup'
                  ? lang === 'ar'
                    ? 'تأكيد ADMIN_PASSKEY وإنشاء حساب المدير'
                    : 'Verify ADMIN_PASSKEY & Register Admin'
                  : lang === 'ar'
                  ? 'دخول لوحة الإدارة'
                  : 'Enter Admin Console'}
              </span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#C8A464]/15 flex items-center justify-between text-xs">
            <Link
              href="/auth"
              className="text-[#D6C7B2] hover:text-[#E6C786] flex items-center gap-1.5"
            >
              <span>
                {lang === 'ar' ? 'صفحة دخول العملاء' : 'Customer Login Page'}
              </span>
            </Link>

            <Link
              href="/"
              className="text-[#C8A464] hover:underline flex items-center gap-1.5"
            >
              {lang === 'ar' ? (
                <ArrowRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeft className="w-3.5 h-3.5" />
              )}
              <span>{lang === 'ar' ? 'الصفحة الرئيسية' : 'Homepage'}</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
