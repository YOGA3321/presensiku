import React, { useEffect, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    Clock,
    Eye,
    EyeOff,
    Lock,
    Mail,
    MapPin,
    Moon,
    ScanFace,
    ShieldCheck,
    Sparkles,
    Sun,
} from 'lucide-react';
import { applyThemeAttributes } from '@/Components/AppLayout';
import type { AccentName, ThemeMode } from '@/types';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [themeMode, setThemeMode] = useState<ThemeMode>('light');
    const [accent, setAccent] = useState<AccentName>('blue');
    const [nowClock, setNowClock] = useState(new Date());

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        const timer = setInterval(() => setNowClock(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const saved = localStorage.getItem('pk_theme');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                const mode: ThemeMode = parsed.mode === 'dark' ? 'dark' : 'light';
                const acc: AccentName = parsed.accent || 'blue';
                setThemeMode(mode);
                setAccent(acc);
                applyThemeAttributes(mode, acc);
                return;
            } catch {
                // ignore malformed storage
            }
        }
        applyThemeAttributes('light', 'blue');
    }, []);

    const toggleTheme = () => {
        const next: ThemeMode = themeMode === 'dark' ? 'light' : 'dark';
        setThemeMode(next);
        localStorage.setItem('pk_theme', JSON.stringify({ mode: next, accent, locale: 'id' }));
        applyThemeAttributes(next, accent);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    const formattedTime = nowClock.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });

    const formattedDate = nowClock.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <div className="pk-login-shell">
            <Head title="Masuk · PresensiKu" />

            {/* Left Panel: Immersive Aurora Product Showcase */}
            <section className="pk-login-showcase">
                {/* Brand Header */}
                <div className="position-relative d-flex align-items-center justify-content-between" style={{ zIndex: 2 }}>
                    <div className="d-flex align-items-center gap-3">
                        <span className="pk-brand-mark" style={{ width: 40, height: 40, fontSize: '0.96rem', borderRadius: 11 }}>
                            PK
                        </span>
                        <div>
                            <div className="fw-bold fs-5 lh-1 text-white pk-heading">PresensiKu</div>
                            <div style={{ color: 'rgba(148, 163, 184, 0.9)', fontSize: '0.75rem', marginTop: 2 }}>
                                Smart Attendance Platform
                            </div>
                        </div>
                    </div>
                    <span className="pk-login-pill-dark">
                        <span className="pk-dot pk-dot-pulse" style={{ backgroundColor: '#22c55e' }} />
                        Sistem Online
                    </span>
                </div>

                {/* Center Visual Stage */}
                <div className="position-relative my-auto py-4" style={{ zIndex: 2, maxWidth: 530 }}>
                    <h1
                        className="fw-bold text-white mb-3 pk-heading"
                        style={{ fontSize: 'clamp(1.9rem, 2.75vw, 2.55rem)', lineHeight: 1.14, letterSpacing: '-0.035em' }}
                    >
                        Presensi kerja akurat dengan{' '}
                        <span className="pk-login-headline-accent">Biometrik &amp; Geo-Tracking.</span>
                    </h1>
                    <p className="mb-4" style={{ color: 'rgba(203, 213, 225, 0.8)', fontSize: '0.93rem', lineHeight: 1.6, maxWidth: 460 }}>
                        Satu portal terpadu untuk absensi WFO/WFA, pengenalan wajah 128D, lembur, cuti, dan monitoring HRD secara real-time.
                    </p>

                    {/* Live Floating Attendance Preview Card */}
                    <div className="pk-login-preview-card mb-4">
                        <div className="d-flex align-items-center justify-content-between gap-2 pb-3 mb-3" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.09)' }}>
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="d-inline-flex align-items-center justify-content-center rounded-3"
                                    style={{ width: 42, height: 42, background: 'rgba(56, 189, 248, 0.16)', color: '#38bdf8' }}
                                >
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <div className="fw-bold text-white tabular-nums pk-heading" style={{ fontSize: '1.5rem', lineHeight: 1.05 }}>
                                        {formattedTime}
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'rgba(203, 213, 225, 0.72)' }}>
                                        {formattedDate}
                                    </div>
                                </div>
                            </div>
                            <span
                                className="d-inline-flex align-items-center gap-1 px-2.5 py-1 rounded-pill"
                                style={{
                                    padding: '5px 11px',
                                    background: 'rgba(34, 197, 94, 0.16)',
                                    border: '1px solid rgba(34, 197, 94, 0.3)',
                                    color: '#4ade80',
                                    fontSize: '0.73rem',
                                    fontWeight: 600,
                                }}
                            >
                                <CheckCircle2 size={13} /> WFO Verified
                            </span>
                        </div>

                        <div className="row g-2 mb-3">
                            <div className="col-6">
                                <div className="pk-login-stat-tile h-100">
                                    <div className="d-flex align-items-center gap-2 mb-1">
                                        <ScanFace size={15} style={{ color: '#38bdf8' }} />
                                        <span style={{ fontSize: '0.72rem', color: 'rgba(148, 163, 184, 0.9)' }}>Face AI 128D</span>
                                    </div>
                                    <div className="fw-bold text-white tabular-nums" style={{ fontSize: '0.96rem' }}>
                                        98.4% <span className="fw-normal" style={{ fontSize: '0.74rem', color: '#4ade80' }}>Cocok</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="pk-login-stat-tile h-100">
                                    <div className="d-flex align-items-center gap-2 mb-1">
                                        <MapPin size={15} style={{ color: '#a78bfa' }} />
                                        <span style={{ fontSize: '0.72rem', color: 'rgba(148, 163, 184, 0.9)' }}>Geofence OSM</span>
                                    </div>
                                    <div className="fw-bold text-white tabular-nums" style={{ fontSize: '0.96rem' }}>
                                        Radius <span className="fw-normal" style={{ fontSize: '0.74rem', color: '#38bdf8' }}>250m Aktif</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div
                            className="d-flex align-items-center justify-content-between px-3 py-2 rounded-3"
                            style={{ background: 'rgba(15, 23, 42, 0.5)', fontSize: '0.75rem', color: 'rgba(203, 213, 225, 0.85)' }}
                        >
                            <span className="d-inline-flex align-items-center gap-2">
                                <ShieldCheck size={14} style={{ color: '#34d399' }} />
                                Anti-Fake GPS 3-Sample &amp; Nonce Challenge
                            </span>
                            <span className="tabular-nums" style={{ color: '#38bdf8', fontWeight: 600 }}>LIVE</span>
                        </div>
                    </div>

                    {/* Compact Feature Pills */}
                    <div className="d-flex flex-wrap gap-2">
                        <span className="pk-login-pill-dark"><ScanFace size={13} style={{ color: '#38bdf8' }} /> Face Recognition</span>
                        <span className="pk-login-pill-dark"><MapPin size={13} style={{ color: '#4ade80' }} /> OpenStreetMap WFO/WFA</span>
                        <span className="pk-login-pill-dark"><Sparkles size={13} style={{ color: '#c4b5fd' }} /> Overtime &amp; Cuti</span>
                        <span className="pk-login-pill-dark"><ShieldCheck size={13} style={{ color: '#fbbf24' }} /> RBAC Dinamis</span>
                    </div>
                </div>

                {/* Footer Meta */}
                <div
                    className="position-relative d-flex justify-content-between align-items-center"
                    style={{ zIndex: 2, fontSize: '0.76rem', color: 'rgba(148, 163, 184, 0.72)' }}
                >
                    <span>PresensiKu · PBKK Teknik Informatika ITS</span>
                    <span>presensiku.lopyta.com</span>
                </div>
            </section>

            {/* Right Panel: Clean Modern Auth Form */}
            <section className="pk-login-form-pane">
                {/* Top Bar */}
                <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex d-lg-none align-items-center gap-2">
                        <span className="pk-brand-mark" style={{ width: 34, height: 34 }}>PK</span>
                        <span className="fw-bold pk-heading">PresensiKu</span>
                    </div>
                    <button
                        type="button"
                        className="btn pk-btn-ghost btn-sm d-inline-flex align-items-center gap-2 px-3 ms-auto"
                        onClick={toggleTheme}
                        style={{ height: 36, borderRadius: 999 }}
                    >
                        {themeMode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                        <span className="small fw-medium">{themeMode === 'dark' ? 'Mode Terang' : 'Mode Gelap'}</span>
                    </button>
                </div>

                {/* Form Centerpiece */}
                <div className="mx-auto w-100 my-auto py-4" style={{ maxWidth: 396 }}>
                    <div className="mb-4">
                        <span className="pk-badge-soft pk-badge-accent mb-3">
                            Portal Karyawan &amp; HRD
                        </span>
                        <h2 className="fw-bold mb-2 pk-heading" style={{ fontSize: '1.75rem', letterSpacing: '-0.03em' }}>
                            Selamat datang kembali
                        </h2>
                        <p className="mb-0" style={{ fontSize: '0.9rem', color: 'var(--pk-muted)', lineHeight: 1.55 }}>
                            Masuk menggunakan email perusahaan untuk memulai presensi atau memantau tim Anda.
                        </p>
                    </div>

                    {(errors.email || errors.password) && (
                        <div className="pk-banner pk-banner-danger mb-3 py-2 px-3">
                            <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.82rem' }}>
                                <AlertCircle size={16} className="flex-shrink-0" />
                                <span>{errors.email || errors.password}</span>
                            </div>
                        </div>
                    )}

                    <form onSubmit={submit} className="d-flex flex-column gap-3">
                        <div>
                            <label htmlFor="loginEmail" className="form-label small fw-semibold mb-2">
                                Email Perusahaan
                            </label>
                            <div className={`pk-auth-field ${errors.email ? 'is-invalid' : ''}`}>
                                <span className="pk-auth-field-icon">
                                    <Mail size={17} />
                                </span>
                                <input
                                    id="loginEmail"
                                    type="email"
                                    className="pk-auth-input"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@presensiku.test"
                                    autoComplete="email"
                                    autoFocus
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="loginPassword" className="form-label small fw-semibold mb-2">
                                Kata Sandi
                            </label>
                            <div className={`pk-auth-field ${errors.password ? 'is-invalid' : ''}`}>
                                <span className="pk-auth-field-icon">
                                    <Lock size={17} />
                                </span>
                                <input
                                    id="loginPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    className="pk-auth-input"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Masukkan kata sandi Anda"
                                    autoComplete="current-password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="pk-auth-eye-btn"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                                    title={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                                >
                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                        </div>

                        <div className="d-flex align-items-center justify-content-between pt-1 pb-2">
                            <div className="form-check mb-0">
                                <input
                                    id="rememberMe"
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                <label htmlFor="rememberMe" className="form-check-label small" style={{ color: 'var(--pk-text-secondary)', cursor: 'pointer' }}>
                                    Ingat sesi di perangkat ini
                                </label>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--pk-muted)' }}>
                                Hubungi HRD jika lupa sandi
                            </span>
                        </div>

                        <button
                            type="submit"
                            className="btn pk-login-submit w-100 d-flex align-items-center justify-content-center gap-2"
                            disabled={processing}
                        >
                            <span>{processing ? 'Memverifikasi Kredensial...' : 'Masuk ke Workspace'}</span>
                            {!processing && <ArrowRight size={17} />}
                        </button>
                    </form>

                    <div
                        className="d-flex align-items-center justify-content-center gap-2 mt-4 pt-3 text-center"
                        style={{ borderTop: '1px solid var(--pk-border)', fontSize: '0.77rem', color: 'var(--pk-muted)' }}
                    >
                        <ShieldCheck size={15} style={{ color: 'var(--pk-accent)' }} />
                        <span>Sesi terenkripsi · Pastikan izin GPS &amp; Kamera aktif setelah login</span>
                    </div>
                </div>

                {/* Clean Minimal Footer */}
                <div className="text-center" style={{ fontSize: '0.75rem', color: 'var(--pk-muted)' }}>
                    &copy; {new Date().getFullYear()} PresensiKu · Sistem Manajemen Presensi Multi-User
                </div>
            </section>
        </div>
    );
}
