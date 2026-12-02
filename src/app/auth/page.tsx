'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Toaster, toast } from 'sonner';
import {
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  Building2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { AuthHeader } from '@/components/AuthHeader';

export default function CustomerAuthPage() {
  const { lang, theme, setAuthenticatedUser } = useAppStore();
  const router = useRouter();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form Fields (Phone is mandatory, Email is optional)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
          action: mode === 'signup' ? 'customer-signup' : 'login',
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
            ? 'تعذر تسجيل الدخول. تأكد من صحة رقم الهاتف وكلمة المرور.'
            : 'Authentication failed. Please check your phone number and password.');
        setErrorMsg(msg);
        toast.error(msg);
        setIsLoading(false);
        return;
      }

      setAuthenticatedUser(data.user);
      toast.success(
        mode === 'signup'
          ? lang === 'ar'
            ? `تم إنشاء حسابك بنجاح! مرحباً بك يا ${data.user.name}`
            : `Account created! Welcome, ${data.user.name}`
          : lang === 'ar'
          ? `مرحباً بعودتك يا ${data.user.name}`
          : `Welcome back, ${data.user.name}`
      );

      if (data.user.role === 'admin' || data.user.role === 'manager') {
        router.push('/admin');
      } else {
        router.push('/shop');
      }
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
        <div className="w-full max-w-lg rounded-3xl bg-[#14100C] border border-[#C8A464]/40 p-6 sm:p-10 shadow-2xl space-y-6">
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#C8A464]/60 bg-black shadow-lg">
              <Image
                src="/images/brand/logo-icon.jpg"
                alt="Arabian Moghat"
                fill
                sizes="64px"
                className="object-cover p-1.5"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F5EFE6]">
                {mode === 'login'
                  ? lang === 'ar'
                    ? 'تسجيل الدخول برقم الهاتف'
                    : 'Sign In with Phone Number'
                  : lang === 'ar'
                  ? 'إنشاء حساب عميل جديد'
                  : 'Create Your Customer Account'}
              </h1>
              <p className="text-xs sm:text-sm text-[#D6C7B2] mt-1">
                {lang === 'ar'
                  ? 'العربية للمغات — تمتع بمتابعة طلباتك ونقاط الولاء الذهبية'
                  : 'Arabian Moghat — Track your orders and earn golden loyalty points'}
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#0C0907] border border-[#C8A464]/25">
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
              <span>{lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</span>
            </button>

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
              <span>{lang === 'ar' ? 'إنشاء حساب جديد' : 'Create Account'}</span>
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
              <div>
                <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#C8A464]" />
                  <span>{lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    lang === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                />
              </div>
            )}

            {/* Mandatory Phone Number (Primary Identity Check) */}
            <div>
              <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#C8A464]" />
                <span>
                  {lang === 'ar'
                    ? 'رقم الموبايل / الهاتف (إلزامي) *'
                    : 'Phone Number (Mandatory) *'}
                </span>
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] font-mono focus:outline-none focus:border-[#E6C786]"
              />
            </div>

            {/* Optional Email Address on Sign Up */}
            {mode === 'signup' && (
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
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                />
              </div>
            )}

            {/* Password Field with Eye Visibility Toggle */}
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
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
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

            {/* Confirm Password Field Below Password with Eye Toggle */}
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

            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#C8A464]" />
                    <span>{lang === 'ar' ? 'المدينة / المحافظة *' : 'City *'}</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={lang === 'ar' ? 'القاهرة' : 'Cairo'}
                    className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A464]" />
                    <span>
                      {lang === 'ar'
                        ? 'عنوان التوصيل بالتفصيل *'
                        : 'Detailed Delivery Address *'}
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'اسم الشارع، المنطقة، رقم العقار'
                        : 'Street name, district, building number'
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
                    ? 'جاري المعالجة...'
                    : 'Processing...'
                  : mode === 'login'
                  ? lang === 'ar'
                    ? 'تسجيل الدخول'
                    : 'Sign In'
                  : lang === 'ar'
                  ? 'إنشاء الحساب وحفظه في قاعدة البيانات'
                  : 'Create Account'}
              </span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#C8A464]/15 flex items-center justify-center">
            <Link
              href="/"
              className="text-xs text-[#C8A464] hover:underline flex items-center gap-1.5"
            >
              {lang === 'ar' ? (
                <ArrowRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeft className="w-3.5 h-3.5" />
              )}
              <span>
                {lang === 'ar'
                  ? 'العودة لتصفح الموقع كزائر'
                  : 'Return to Storefront as Guest'}
              </span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
