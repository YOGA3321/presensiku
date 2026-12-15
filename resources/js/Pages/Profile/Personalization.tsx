import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { Check, CheckCircle2, Globe, Moon, Palette, Sparkles, Sun } from 'lucide-react';
import AppLayout, { applyThemeAttributes } from '@/Components/AppLayout';
import type { AccentName, SharedPageProps, ThemeMode } from '@/types';

const ACCENT_OPTIONS: { name: AccentName; color: string; label: string }[] = [
    { name: 'blue', color: '#0284c7', label: 'Sky Blue' },
    { name: 'zinc', color: '#18181b', label: 'Monochrome' },
    { name: 'violet', color: '#7c3aed', label: 'Royal Violet' },
    { name: 'rose', color: '#e11d48', label: 'Crimson Rose' },
    { name: 'amber', color: '#d97706', label: 'Warm Amber' },
    { name: 'emerald', color: '#059669', label: 'Forest Emerald' },
    { name: 'teal', color: '#0d9488', label: 'Ocean Teal' },
];

export default function Personalization() {
    const { auth } = usePage<SharedPageProps>().props;
    const pref = auth.user?.theme_preference || { mode: 'light', accent: 'blue', locale: 'id' };

    const [mode, setMode] = useState<ThemeMode>(pref.mode);
    const [accent, setAccent] = useState<AccentName>(pref.accent);
    const [locale, setLocale] = useState<'id' | 'en'>(pref.locale);
    const [saving, setSaving] = useState(false);

    const updateAndSave = (nextMode: ThemeMode, nextAccent: AccentName, nextLocale: 'id' | 'en') => {
        setMode(nextMode);
        setAccent(nextAccent);
        setLocale(nextLocale);

        const nextPref = { mode: nextMode, accent: nextAccent, locale: nextLocale };
        localStorage.setItem('pk_theme', JSON.stringify(nextPref));
        applyThemeAttributes(nextMode, nextAccent);

        setSaving(true);
        router.post('/personalization', nextPref, {
            preserveScroll: true,
            onFinish: () => setSaving(false),
        });
    };

    return (
        <AppLayout
            title="Personalisasi Tampilan"
            subtitle="Sesuaikan tema terang/gelap, warna aksen workspace, dan preferensi bahasa Anda"
            activePath="/personalization"
        >
            <Head title="Personalisasi" />

            <div className="row g-4">
                <div className="col-12 col-xl-8 d-flex flex-column gap-4">
                    {/* Mode Tampilan dengan Mini Wireframe Preview */}
                    <div className="pk-card p-3 p-md-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="d-flex align-items-center gap-2">
                                <div className="pk-icon-box pk-icon-box-sm pk-icon-accent">
                                    <Palette size={17} />
                                </div>
                                <div>
                                    <h2 className="h6 fw-bold mb-0">Mode Tampilan &amp; Warna Aksen</h2>
                                    <div style={{ fontSize: '0.78rem', color: 'var(--pk-muted)' }}>
                                        Perubahan diterapkan langsung dan tersimpan otomatis di akun Anda
                                    </div>
                                </div>
                            </div>
                            {saving && <span className="pk-badge-soft pk-badge-accent">Menyimpan...</span>}
                        </div>

                        <div className="row g-3 mb-4">
                            <div className="col-12 col-sm-6">
                                <div
                                    className={`pk-radio-card ${mode === 'light' ? 'selected' : ''}`}
                                    onClick={() => updateAndSave('light', accent, locale)}
                                >
                                    <div
                                        className="rounded-2 p-2 mb-3 border"
                                        style={{ background: '#f6f8fb', borderColor: '#e2e8f0' }}
                                    >
                                        <div className="d-flex gap-2">
                                            <div style={{ width: 26, height: 42, borderRadius: 6, background: '#ffffff', border: '1px solid #e2e8f0' }} />
                                            <div className="flex-grow-1 d-flex flex-column gap-1">
                                                <div style={{ height: 10, width: '65%', borderRadius: 4, background: '#cbd5e1' }} />
                                                <div style={{ height: 26, borderRadius: 6, background: '#ffffff', border: '1px solid #e2e8f0' }} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center gap-2">
                                            <Sun size={16} style={{ color: '#d97706' }} />
                                            <span className="fw-semibold small">Mode Terang</span>
                                        </div>
                                        <input type="radio" checked={mode === 'light'} readOnly className="form-check-input mt-0" />
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-sm-6">
                                <div
                                    className={`pk-radio-card ${mode === 'dark' ? 'selected' : ''}`}
                                    onClick={() => updateAndSave('dark', accent, locale)}
                                >
                                    <div
                                        className="rounded-2 p-2 mb-3 border"
                                        style={{ background: '#090b10', borderColor: '#1e293b' }}
                                    >
                                        <div className="d-flex gap-2">
                                            <div style={{ width: 26, height: 42, borderRadius: 6, background: '#11141d', border: '1px solid #1e293b' }} />
                                            <div className="flex-grow-1 d-flex flex-column gap-1">
                                                <div style={{ height: 10, width: '65%', borderRadius: 4, background: '#334155' }} />
                                                <div style={{ height: 26, borderRadius: 6, background: '#11141d', border: '1px solid #1e293b' }} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center gap-2">
                                            <Moon size={16} style={{ color: '#38bdf8' }} />
                                            <span className="fw-semibold small">Mode Gelap</span>
                                        </div>
                                        <input type="radio" checked={mode === 'dark'} readOnly className="form-check-input mt-0" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="small fw-semibold mb-2">Warna Aksen Utama</div>
                        <div className="d-flex flex-wrap gap-3">
                            {ACCENT_OPTIONS.map((opt) => {
                                const isActive = accent === opt.name;
                                return (
                                    <button
                                        key={opt.name}
                                        type="button"
                                        className="btn p-0 border-0 d-flex flex-column align-items-center gap-1"
                                        style={{ background: 'transparent' }}
                                        onClick={() => updateAndSave(mode, opt.name, locale)}
                                    >
                                        <span
                                            className={`pk-swatch ${isActive ? 'active' : ''}`}
                                            style={{ backgroundColor: opt.color }}
                                        >
                                            {isActive && <Check size={16} />}
                                        </span>
                                        <span style={{ fontSize: '0.71rem', color: isActive ? 'var(--pk-text)' : 'var(--pk-muted)', fontWeight: isActive ? 600 : 500 }}>
                                            {opt.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Pilihan Bahasa */}
                    <div className="pk-card p-3 p-md-4">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <div className="pk-icon-box pk-icon-box-sm pk-icon-neutral">
                                <Globe size={17} />
                            </div>
                            <div>
                                <h2 className="h6 fw-bold mb-0">Preferensi Bahasa</h2>
                                <div style={{ fontSize: '0.78rem', color: 'var(--pk-muted)' }}>
                                    Tersimpan pada profil pengguna Anda
                                </div>
                            </div>
                        </div>

                        <div className="row g-3">
                            <div className="col-12 col-sm-6">
                                <div
                                    className={`pk-radio-card d-flex align-items-center justify-content-between ${locale === 'id' ? 'selected' : ''}`}
                                    onClick={() => updateAndSave(mode, accent, 'id')}
                                >
                                    <div>
                                        <div className="fw-semibold small">Bahasa Indonesia</div>
                                        <div style={{ fontSize: '0.73rem', color: 'var(--pk-muted)' }}>Bawaan (id_ID)</div>
                                    </div>
                                    <input type="radio" checked={locale === 'id'} readOnly className="form-check-input mt-0" />
                                </div>
                            </div>
                            <div className="col-12 col-sm-6">
                                <div
                                    className={`pk-radio-card d-flex align-items-center justify-content-between ${locale === 'en' ? 'selected' : ''}`}
                                    onClick={() => updateAndSave(mode, accent, 'en')}
                                >
                                    <div>
                                        <div className="fw-semibold small">English</div>
                                        <div style={{ fontSize: '0.73rem', color: 'var(--pk-muted)' }}>International (en_US)</div>
                                    </div>
                                    <input type="radio" checked={locale === 'en'} readOnly className="form-check-input mt-0" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Component Preview */}
                <div className="col-12 col-xl-4">
                    <div className="pk-card p-3 p-md-4">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <Sparkles size={16} style={{ color: 'var(--pk-accent)' }} />
                            <h2 className="h6 fw-bold mb-0">Pratinjau Langsung</h2>
                        </div>
                        <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--pk-surface-subtle)', border: '1px solid var(--pk-border)' }}>
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="fw-bold small">PresensiKu UI</span>
                                <span className="pk-badge-soft pk-badge-accent">Aktif</span>
                            </div>
                            <div className="small mb-2" style={{ color: 'var(--pk-muted)' }}>
                                Contoh tampilan komponen dengan mode <strong>{mode}</strong> &amp; aksen <strong>{accent}</strong>.
                            </div>
                            <div className="pk-progress-track mb-3">
                                <div className="pk-progress-fill" style={{ width: '74%' }} />
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <button type="button" className="btn pk-btn-primary btn-sm px-3">Tombol Utama</button>
                                <button type="button" className="btn pk-btn-ghost btn-sm px-3">Sekunder</button>
                            </div>
                        </div>
                        <div className="d-flex flex-wrap gap-2">
                            <span className="pk-badge-soft pk-badge-success"><CheckCircle2 size={12} /> WFO Terverifikasi</span>
                            <span className="pk-badge-soft pk-badge-warning">WFA</span>
                            <span className="pk-badge-soft pk-badge-accent">128D Face AI</span>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
