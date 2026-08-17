"use client";

// ============================================================================
//  CMS — SUB-TABS KONTEN PERUSAHAAN
//  Profil & Kontak · Legalitas · Keunggulan (USP) · Jadwal · Perlengkapan
//  Semua data dibaca & ditulis dari shared content store (lihat props).
//  Dipakai di /admin (Content Management) agar blok konten website yang
//  sebelumnya "mati" kini bisa diedit dari CMS secara sinkron.
// ============================================================================

import { useState, useEffect } from "react";
import { Save, Plus, Trash2, Building2, ShieldCheck, Sparkles, Calendar, Briefcase, Mail, Phone, MapPin, Globe, Image as ImageIcon } from "lucide-react";

// ---------------------------------------------------------------------------
// Sub-tab: PROFIL & KONTAK PERUSAHAAN
// ---------------------------------------------------------------------------
function ProfilSubTab({ companyInfo, setCompanyInfo }) {
  const [form, setForm] = useState(companyInfo || {});
  useEffect(() => setForm(companyInfo || {}), [companyInfo]);

  const fields = [
    { key: "name", label: "Nama Travel", icon: Building2 },
    { key: "brandName", label: "Brand Singkat", icon: Building2 },
    { key: "tagline", label: "Tagline / Slogan", icon: Sparkles },
    { key: "address", label: "Alamat Kantor", icon: MapPin },
    { key: "whatsapp", label: "Nomor WhatsApp", icon: Phone },
    { key: "phone", label: "Telepon Kantor", icon: Phone },
    { key: "email", label: "Email Resmi", icon: Mail },
    { key: "website", label: "Website", icon: Globe },
    { key: "instagram", label: "Instagram", icon: Globe },
    { key: "facebook", label: "Facebook", icon: Globe },
    { key: "youtube", label: "YouTube", icon: Globe },
    { key: "logoUrl", label: "URL Logo", icon: ImageIcon },
  ];

  const save = () => setCompanyInfo({ ...form });

  return (
    <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-sm text-orange-950">Profil & Kontak Resmi Perusahaan</h3>
        <button onClick={save} className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs rounded-xl border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya">
          <Save className="w-4 h-4" /> Simpan Profil
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.key}>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{f.label}</label>
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-orange-500 shrink-0" />
                <input
                  type="text"
                  value={form[f.key] || ""}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Generic editable list (Legalitas & USP)
// ---------------------------------------------------------------------------
function StringListSubTab({ title, icon: Icon, items = [], setItems, placeholder, keyLabel }) {
  const [draft, setDraft] = useState("");
  const [draftSub, setDraftSub] = useState("");

  const add = () => {
    if (!draft.trim()) return;
    setItems([
      ...items,
      {
        id: `${keyLabel}-${Date.now()}`,
        [keyLabel]: draft.trim(),
        code: draftSub.trim() || "Terverifikasi",
        desc: draftSub.trim() || "",
        status: "RESMI",
      },
    ]);
    setDraft("");
    setDraftSub("");
  };

  const update = (id, field, val) =>
    setItems(items.map((it) => (it.id === id ? { ...it, [field]: val } : it)));
  const remove = (id) => setItems(items.filter((it) => it.id !== id));

  return (
    <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md p-5 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600">
          <Icon className="w-3.5 h-3.5" />
        </div>
        <h3 className="font-extrabold text-sm text-orange-950">{title} ({items.length})</h3>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
        />
        <input
          type="text"
          value={draftSub}
          onChange={(e) => setDraftSub(e.target.value)}
          placeholder="Keterangan / No. Izin"
          className="sm:w-48 px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
        />
        <button onClick={add} className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs rounded-xl border border-orange-400 flex items-center justify-center gap-1.5 cursor-pointer shadow-papaya">
          <Plus className="w-4 h-4" /> Tambah
        </button>
      </div>

      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.id || it.label || it.title} className="flex items-center gap-2 p-2.5 bg-orange-50/50 rounded-xl border border-orange-200">
            <input
              type="text"
              value={it[keyLabel] || it.label || it.title || ""}
              onChange={(e) => update(it.id, keyLabel, e.target.value)}
              className="flex-1 px-3 py-1.5 bg-white border border-orange-200 rounded-lg text-xs font-medium text-slate-900"
            />
            <input
              type="text"
              value={it.code || it.desc || ""}
              onChange={(e) => update(it.id, it.code !== undefined ? "code" : "desc", e.target.value)}
              placeholder="Keterangan"
              className="w-44 px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs text-slate-700"
            />
            <button onClick={() => remove(it.id)} className="p-1.5 text-red-500 hover:text-red-700 cursor-pointer">
              <Trash2 className="w-4 h-4" />
            </button>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-xs text-slate-400 font-medium italic text-center py-3">Belum ada data. Tambah lewat form di atas.</li>
        )}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sub-tab: JADWAL KEBERANGKATAN (publik) — sinkron dengan website
// ---------------------------------------------------------------------------
function ScheduleSubTab({ schedules = [], setSchedules }) {
  const [draft, setDraft] = useState({
    month: "September 2026",
    date: "12 Sep - 23 Sep 2026",
    duration: "12 Hari",
    category: "VIP",
    seatTotal: 45,
    seatFilled: 39,
    status: "Tersisa 6 Seat",
  });

  const add = () => {
    if (!draft.month || !draft.date) return;
    const remaining = Math.max(0, (parseInt(draft.seatTotal) || 45) - (parseInt(draft.seatFilled) || 0));
    setSchedules([
      ...schedules,
      {
        id: `sched-${Date.now()}`,
        month: draft.month,
        date: draft.date,
        duration: draft.duration || "12 Hari",
        category: draft.category || "VIP",
        seatTotal: parseInt(draft.seatTotal) || 45,
        seatFilled: parseInt(draft.seatFilled) || 0,
        status: draft.status || `Tersisa ${remaining} Seat`,
      },
    ]);
    setDraft({
      month: "September 2026",
      date: "",
      duration: "12 Hari",
      category: "VIP",
      seatTotal: 45,
      seatFilled: 0,
      status: "Tersisa 45 Seat",
    });
  };

  const update = (id, field, val) => setSchedules(schedules.map((s) => (s.id === id ? { ...s, [field]: val } : s)));
  const remove = (id) => setSchedules(schedules.filter((s) => s.id !== id));

  return (
    <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md p-5 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600">
          <Calendar className="w-3.5 h-3.5" />
        </div>
        <h3 className="font-extrabold text-sm text-orange-950">Jadwal Keberangkatan Publik ({schedules.length})</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
        <input type="text" placeholder="Bulan (Contoh: September 2026)" value={draft.month} onChange={(e) => setDraft({ ...draft, month: e.target.value })} className="px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <input type="text" placeholder="Rentang Tanggal" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} className="px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <input type="text" placeholder="Durasi (12 Hari)" value={draft.duration} onChange={(e) => setDraft({ ...draft, duration: e.target.value })} className="px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <input type="text" placeholder="Kategori (VIP / Ummat)" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className="px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <input type="number" placeholder="Total Seat" value={draft.seatTotal} onChange={(e) => setDraft({ ...draft, seatTotal: e.target.value })} className="px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <button onClick={add} className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs rounded-xl border border-orange-400 flex items-center justify-center gap-1.5 cursor-pointer shadow-papaya">
          <Plus className="w-4 h-4" /> Tambah Jadwal
        </button>
      </div>

      <ul className="space-y-2">
        {schedules.map((s, idx) => (
          <li key={s.id || idx} className="flex flex-wrap items-center gap-2 p-2.5 bg-orange-50/50 rounded-xl border border-orange-200">
            <input value={s.month || ""} onChange={(e) => update(s.id, "month", e.target.value)} placeholder="Bulan" className="w-32 px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs font-bold" />
            <input value={s.date || ""} onChange={(e) => update(s.id, "date", e.target.value)} placeholder="Tanggal" className="flex-1 min-w-[140px] px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs" />
            <input value={s.duration || ""} onChange={(e) => update(s.id, "duration", e.target.value)} placeholder="Durasi" className="w-20 px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs" />
            <input value={s.category || ""} onChange={(e) => update(s.id, "category", e.target.value)} placeholder="Kategori" className="w-20 px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs" />
            <input type="number" value={s.seatTotal || 45} onChange={(e) => update(s.id, "seatTotal", e.target.value)} placeholder="Total" className="w-16 px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs font-mono" />
            <input value={s.status || ""} onChange={(e) => update(s.id, "status", e.target.value)} placeholder="Status" className="w-28 px-2 py-1.5 bg-white border border-orange-200 rounded-lg text-xs" />
            <button onClick={() => remove(s.id)} className="p-1.5 text-red-500 hover:text-red-700 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
          </li>
        ))}
        {schedules.length === 0 && (
          <li className="text-xs text-slate-400 font-medium italic text-center py-3">Belum ada jadwal.</li>
        )}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sub-tab: PERLENGKAPAN (pria / wanita) — sinkron dengan EquipmentChecklist
// ---------------------------------------------------------------------------
function EquipmentSubTab({ items = [], setItems, title, gender }) {
  const [draft, setDraft] = useState({ name: "", qty: "1 Pcs", desc: "" });

  const add = () => {
    if (!draft.name.trim()) return;
    setItems([
      ...items,
      {
        id: `${gender}-${Date.now()}`,
        name: draft.name.trim(),
        qty: draft.qty.trim() || "1 Pcs",
        desc: draft.desc.trim() || "Perlengkapan resmi",
      },
    ]);
    setDraft({ name: "", qty: "1 Pcs", desc: "" });
  };

  const update = (idx, field, val) => {
    const next = [...items];
    next[idx] = { ...next[idx], [field]: val };
    setItems(next);
  };

  const remove = (idx) => {
    setItems(items.filter((_, i) => i !== idx));
  };

  return (
    <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md p-5 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600">
          <Briefcase className="w-3.5 h-3.5" />
        </div>
        <h3 className="font-extrabold text-sm text-orange-950">{title} ({items.length})</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
        <input type="text" placeholder="Nama Barang" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="sm:col-span-2 px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <input type="text" placeholder="Jumlah (1 Pcs)" value={draft.qty} onChange={(e) => setDraft({ ...draft, qty: e.target.value })} className="px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium" />
        <button onClick={add} className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs rounded-xl border border-orange-400 flex items-center justify-center gap-1.5 cursor-pointer shadow-papaya">
          <Plus className="w-4 h-4" /> Tambah
        </button>
      </div>

      <ul className="space-y-2">
        {items.map((it, idx) => (
          <li key={it.id || idx} className="flex flex-wrap items-center gap-2 p-2.5 bg-orange-50/40 rounded-xl border border-orange-200/70">
            <input value={it.name || ""} onChange={(e) => update(idx, "name", e.target.value)} placeholder="Nama Barang" className="flex-1 min-w-[150px] px-2 py-1 bg-white border border-orange-200 rounded text-xs font-medium" />
            <input value={it.qty || ""} onChange={(e) => update(idx, "qty", e.target.value)} placeholder="Qty" className="w-20 px-2 py-1 bg-white border border-orange-200 rounded text-xs" />
            <input value={it.desc || ""} onChange={(e) => update(idx, "desc", e.target.value)} placeholder="Deskripsi Singkat" className="flex-1 min-w-[150px] px-2 py-1 bg-white border border-orange-200 rounded text-xs text-slate-600" />
            <button onClick={() => remove(idx)} className="p-1 text-red-500 hover:text-red-700 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-xs text-slate-400 font-medium italic text-center py-3">Belum ada barang perlengkapan.</li>
        )}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// EXPORT: dispatcher per sub-tab
// ---------------------------------------------------------------------------
export default function CmsContentSubTabs({ subTab, ...rest }) {
  if (subTab === "profil") return <ProfilSubTab companyInfo={rest.companyInfo} setCompanyInfo={rest.setCompanyInfo} />;
  if (subTab === "legal") return <StringListSubTab title="Legalitas & Sertifikasi" icon={ShieldCheck} items={rest.legalities || []} setItems={rest.setLegalities} placeholder="Contoh: PPIU Kemenag RI No. 9120202871144" keyLabel="label" />;
  if (subTab === "usp") return <StringListSubTab title="Keunggulan Layanan (USP)" icon={Sparkles} items={rest.usps || []} setItems={rest.setUsps} placeholder="Contoh: Pendampingan Ustaz Berpengalaman" keyLabel="title" />;
  if (subTab === "schedule") return <ScheduleSubTab schedules={rest.schedules || []} setSchedules={rest.setSchedules} />;
  if (subTab === "equipment") {
    return (
      <div className="space-y-4">
        <EquipmentSubTab title="Perlengkapan Jamaah Pria" gender="male" items={rest.equipmentMale || []} setItems={(v) => rest.setEquipment("male", v)} />
        <EquipmentSubTab title="Perlengkapan Jamaah Wanita" gender="female" items={rest.equipmentFemale || []} setItems={(v) => rest.setEquipment("female", v)} />
      </div>
    );
  }
  return null;
}
