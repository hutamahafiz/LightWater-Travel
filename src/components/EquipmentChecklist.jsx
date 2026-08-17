"use client";

import { useState } from "react";
import { useEquipment } from "@/lib/contentStore";
import { Briefcase, ShieldCheck, Check, Sparkles, User, UserCheck, Printer, CheckSquare, Square } from "lucide-react";

export default function EquipmentChecklist() {
  // Perlengkapan dari CMS store (/admin → Konten → Perlengkapan Jemaah).
  const equipmentData = useEquipment();

  const [genderTab, setGenderTab] = useState("male"); // male or female
  const [checkedMap, setCheckedMap] = useState({});

  const items = genderTab === "male" ? equipmentData.male : equipmentData.female;

  const toggleCheck = (idx) => {
    const key = `${genderTab}-${idx}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkedCount = items.filter((_, idx) => checkedMap[`${genderTab}-${idx}`]).length;
  const progressPercent = Math.round((checkedCount / items.length) * 100);

  const handlePrintChecklist = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const listHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Checklist Perlengkapan Saku Jemaah - Light Water Tour Jambi</title>
          <style>
            body { font-family: sans-serif; padding: 30px; color: #1e293b; }
            h2 { color: #064E3B; border-bottom: 2px solid #d97706; padding-bottom: 8px; }
            .item { padding: 8px; border-bottom: 1px solid #e2e8f0; font-size: 13px; display: flex; align-items: center; gap: 10px; }
            .box { width: 16px; h-eight: 16px; border: 2px solid #064E3B; display: inline-block; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <h2>CHECKLIST PERLENGKAPAN UMROH (${genderTab === 'male' ? 'JEMAAH PRIA' : 'JEMAAH WANITA'})</h2>
          <p style="font-size:12px; color:#64748b;">PT. Light Water Tour & Travel Jambi • Telepon: 0813-7806-1188</p>
          <div style="margin-top:20px;">
            ${items.map((it) => `
              <div class="item">
                <span class="box"></span>
                <strong>[${it.qty}] ${it.name}</strong> - ${it.desc}
              </div>
            `).join('')}
          </div>
          <script>window.onload = function() { window.print(); };</script>
        </body>
      </html>
    `;
    printWindow.document.write(listHtml);
    printWindow.document.close();
  };

  return (
    <section id="perlengkapan" className="py-20 bg-[#FFF7ED] border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-orange-600" />
            <span>Fitur Checklist Interaktif Jemaah</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
            Perlengkapan Umroh Eksklusif Light Water
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            Centang perlengkapan yang sudah disiapkan untuk memantau kesiapan ibadah Anda secara 100%.
          </p>
        </div>

        {/* Gender Tabs & Progress Bar */}
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex justify-center">
            <div className="bg-orange-100/70 p-1 rounded-2xl flex items-center gap-1 border border-orange-200">
              <button
                onClick={() => setGenderTab("male")}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  genderTab === "male"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-papaya font-extrabold"
                    : "text-slate-700 hover:text-slate-900 font-medium"
                }`}
              >
                <User className="w-4 h-4" />
                <span>Jemaah Pria</span>
              </button>
              <button
                onClick={() => setGenderTab("female")}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  genderTab === "female"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-papaya font-extrabold"
                    : "text-slate-700 hover:text-slate-900 font-medium"
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Jemaah Wanita</span>
              </button>
            </div>
          </div>

          {/* Interactive Progress Bar */}
          <div className="bg-white p-4 rounded-2xl border border-orange-200 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-700">Kesiapan Perlengkapan Anda:</span>
              <span className="text-orange-600 font-extrabold">{checkedCount} dari {items.length} Siap ({progressPercent}%)</span>
            </div>
            <div className="w-full h-3 bg-orange-100/70 rounded-full overflow-hidden">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-400 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Equipment Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, idx) => {
            const isChecked = !!checkedMap[`${genderTab}-${idx}`];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                  isChecked
                    ? "bg-orange-50/80 border-orange-400 shadow-sm"
                    : "bg-white border-orange-200 hover:border-orange-400 hover:shadow-sm"
                }`}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${isChecked ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white" : "bg-orange-100/70 text-slate-400"}`}>
                  {isChecked ? <Check className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`text-xs font-bold ${isChecked ? "line-through text-slate-400" : "text-slate-900"}`}>{item.name}</h3>
                    <span className="text-[10px] font-extrabold text-orange-900 bg-orange-100 border border-orange-200 px-1.5 py-0.2 rounded">
                      {item.qty}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-orange-50 border border-orange-200 rounded-2xl p-4 text-xs text-orange-950">
          <span className="font-medium"><span className="font-extrabold">Catatan:</span> Seluruh perlengkapan koper bagasi, ihram/mukena, batik seragam resmi diserahkan saat Manasik Utama di Jambi.</span>
          
          <button
            onClick={handlePrintChecklist}
            className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl flex items-center gap-1.5 shrink-0 shadow-papaya cursor-pointer transition-all"
          >
            <Printer className="w-4 h-4 text-white" />
            <span>Cetak Checklist Saku (PDF)</span>
          </button>
        </div>

      </div>
    </section>
  );
}
