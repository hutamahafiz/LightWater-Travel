"use client";

import React, { useRef } from "react";
import { Printer, Download, X, CheckCircle2, ShieldCheck, FileText, FileCheck } from "lucide-react";


// ============================================================================
// MODAL KWITANSI PEMBAYARAN RESMI (OFFICIAL PRINTABLE KWITANSI)
// ----------------------------------------------------------------------------
// Fitur pencetakan kwitansi resmi travel dengan format standar akuntansi,
// konversi angka terbilang rupiah otomatis, stempel basah digital,
// serta mekanisme isolated window printing untuk cetak/PDF bersih tanpa elemen UI web.
// ============================================================================

// Helper konversi nominal angka menjadi kalimat terbilang rupiah
function terbilangRupiah(angka) {

  if (!angka) return "Nol Rupiah";
  const bil = ["", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"];
  
  function konversi(n) {
    if (n < 12) return bil[n];
    if (n < 20) return konversi(n - 10) + " Belas";
    if (n < 100) return konversi(Math.floor(n / 10)) + " Puluh " + konversi(n % 10);
    if (n < 200) return "Seratus " + konversi(n - 100);
    if (n < 1000) return konversi(Math.floor(n / 100)) + " Ratus " + konversi(n % 100);
    if (n < 2000) return "Seribu " + konversi(n - 1000);
    if (n < 1000000) return konversi(Math.floor(n / 1000)) + " Ribu " + konversi(n % 1000);
    if (n < 1000000000) return konversi(Math.floor(n / 1000000)) + " Juta " + konversi(n % 1000000);
    if (n < 1000000000000) return konversi(Math.floor(n / 1000000000)) + " Miliar " + konversi(n % 1000000000);
    return "";
  }

  return (konversi(angka).trim() + " Rupiah").replace(/\s+/g, " ");
}

export default function AdminKwitansiModal({ isOpen, onClose, orderData }) {
  const kwitansiRef = useRef(null);

  if (!isOpen || !orderData) return null;

  const noKwitansi = `KW/LWT/${new Date().getFullYear()}/${(orderData.id || 101).toString().padStart(4, "0")}`;
  const tanggalBayar = orderData.tanggalPendaftaran || new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const nominal = orderData.amountPaid || (orderData.statusBayar === "LUNAS" ? (orderData.totalBiaya || 45000000) : 5000000);
  const nominalFormatted = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(nominal);
  const terbilangStr = terbilangRupiah(nominal);

  // Standalone Pristine HTML Template with Full Color Protection
  const getKwitansiHtml = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Kwitansi Resmi - ${orderData.namaJamaah || "Jamaah"} - ${noKwitansi}</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 10mm;
          }
          * {
            box-sizing: border-box;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          body {
            font-family: 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif;
            background: #ffffff;
            color: #0f172a;
            margin: 0;
            padding: 20px;
          }
          .kwitansi-box {
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 36px;
            max-width: 780px;
            margin: 0 auto;
            background: #ffffff;
            box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 20px;
            margin-bottom: 24px;
          }
          .brand-logo-box {
            width: 56px;
            height: 56px;
            border-radius: 14px;
            background: #0f172a;
            padding: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid #334155;
          }
          .brand-title {
            font-size: 18px;
            font-weight: 900;
            color: #0f172a;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            margin: 0 0 2px 0;
          }
          .brand-sub {
            font-size: 11px;
            color: #475569;
            margin: 1px 0;
          }
          .kwitansi-badge {
            background: #0f172a !important;
            color: #ffffff !important;
            font-weight: 900;
            font-size: 11px;
            padding: 6px 14px;
            border-radius: 8px;
            letter-spacing: 1px;
            text-transform: uppercase;
            display: inline-block;
            margin-bottom: 6px;
          }
          .kwitansi-no {
            font-family: monospace;
            font-size: 12px;
            font-weight: 700;
            color: #334155;
          }
          .info-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 28px;
          }
          .info-table td {
            padding: 10px 0;
            vertical-align: baseline;
            font-size: 13px;
          }
          .info-label {
            width: 170px;
            font-weight: 700;
            color: #64748b;
            text-transform: uppercase;
            font-size: 11px;
            letter-spacing: 0.5px;
          }
          .info-colon {
            width: 20px;
            font-weight: 700;
            color: #94a3b8;
          }
          .info-val {
            font-weight: 800;
            color: #0f172a;
          }
          .terbilang-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            padding: 12px 16px;
            border-radius: 12px;
            font-style: italic;
            font-weight: 700;
            color: #0f172a;
          }
          .amount-tag {
            background: linear-gradient(135deg, #f97316, #f59e0b) !important;
            color: #0c0a09 !important;
            font-size: 22px;
            font-weight: 900;
            padding: 12px 24px;
            border-radius: 12px;
            display: inline-block;
            box-shadow: 0 4px 12px rgba(249, 115, 22, 0.25);
          }
          .stamp-badge {
            width: 90px;
            height: 90px;
            border: 2px solid #059669;
            border-radius: 50%;
            color: #065f46;
            font-size: 9px;
            font-weight: 900;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            transform: rotate(-12deg);
            background: rgba(236, 253, 245, 0.8) !important;
            margin: 10px auto;
          }
          .flex-between {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
          }
          .footer-note {
            margin-top: 25px;
            padding-top: 15px;
            border-top: 1px dashed #cbd5e1;
            font-size: 10px;
            color: #64748b;
          }
        </style>
      </head>
      <body>
        <div class="kwitansi-box">
          <div class="header">
            <div style="display: flex; gap: 16px; align-items: center;">
              <div class="brand-logo-box">
                <img src="${origin}/logo-white-stroke.png" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
              </div>
              <div>
                <h1 class="brand-title">PT. LIGHT WATER TOUR & TRAVEL</h1>
                <p class="brand-sub">Biro Perjalanan Umroh & Haji Plus Terpercaya di Jambi</p>
                <p class="brand-sub" style="font-size: 10px; color: #64748b;">Izin PPIU Kemenag No. 9120202871144 | Izin PIHK No. 415/2021</p>
                <p class="brand-sub" style="font-size: 10px; color: #64748b;">Jl. Dr. Abdul Rachman Saleh, The Hok, Kec. Jambi Selatan, Kota Jambi | Telp: 0813-7806-1188</p>
              </div>
            </div>
            <div style="text-align: right;">
              <div class="kwitansi-badge">KWITANSI RESMI</div>
              <div class="kwitansi-no">No: ${noKwitansi}</div>
              <div style="font-size: 11px; color: #64748b; margin-top: 3px;">Tanggal: ${tanggalBayar}</div>
            </div>
          </div>

          <table class="info-table">
            <tr>
              <td class="info-label">Telah Diterima Dari</td>
              <td class="info-colon">:</td>
              <td class="info-val" style="font-size: 16px;">${orderData.namaJamaah || "Jamaah Light Water"}</td>
            </tr>
            <tr>
              <td class="info-label">Uang Sejumlah</td>
              <td class="info-colon">:</td>
              <td class="info-val">
                <div class="terbilang-box">"${terbilangStr}"</div>
              </td>
            </tr>
            <tr>
              <td class="info-label">Untuk Pembayaran</td>
              <td class="info-colon">:</td>
              <td class="info-val" style="font-weight: 500; color: #1e293b;">
                Pembayaran <strong style="color: #ea580c; text-transform: uppercase;">${orderData.statusBayar === "LUNAS" ? "Pelunasan Total" : "Uang Muka (DP)"}</strong> untuk program <strong>${orderData.paketPilihan || "Paket Umroh VIP Bintang 5"}</strong> atas nama <strong>${orderData.namaJamaah}</strong> (No. HP: ${orderData.noHp || "-"}).
              </td>
            </tr>
            <tr>
              <td class="info-label">Metode Pembayaran</td>
              <td class="info-colon">:</td>
              <td class="info-val">
                <span style="background: #f1f5f9; padding: 4px 12px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px; font-weight: 700;">
                  ${orderData.metodePembayaran || "Transfer Bank BCA / Mandiri (Verified)"}
                </span>
              </td>
            </tr>
          </table>

          <div class="flex-between">
            <div>
              <div style="font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 4px;">Jumlah Pembayaran</div>
              <div class="amount-tag">${nominalFormatted}</div>
              <div style="color: #047857; font-size: 11px; font-weight: 700; margin-top: 8px;">
                ✓ Status Pembayaran Terverifikasi Sah
              </div>
            </div>

            <div style="text-align: center;">
              <div style="font-size: 11px; color: #475569;">Kota Jambi, ${tanggalBayar}</div>
              <div style="font-size: 12px; font-weight: 800; color: #0f172a; margin-top: 2px;">PT. Light Water Tour & Travel</div>
              
              <div class="stamp-badge">
                <div style="font-weight: 900;">LIGHT WATER</div>
                <div>TERVERIFIKASI</div>
                <div>SAH & LUNAS</div>
              </div>

              <div style="font-size: 11px; font-weight: 800; text-decoration: underline; text-transform: uppercase; color: #0f172a;">Biro Keuangan & Administrasi</div>
              <div style="font-size: 10px; color: #64748b;">Document ID: ${noKwitansi}</div>
            </div>
          </div>

          <div class="footer-note">
            <p style="margin: 2px 0;">* Kwitansi ini adalah bukti pembayaran sah dari PT. Light Water Tour & Travel yang dicetak secara komputerisasi.</p>
            <p style="margin: 2px 0;">* Harap disimpan baik-baik sebagai bukti pelunasan dan syarat pengambilan dokumen paspor/visa/perlengkapan ibadah.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  // 1. ISOLATED WINDOW PRINT (100% Pristine, No Admin Background Bleed)
  const handlePrint = () => {
    const printWin = window.open("", "_blank", "width=850,height=900");
    if (!printWin) {
      alert("Harap izinkan pop-up browser untuk mencetak kwitansi.");
      return;
    }
    printWin.document.write(getKwitansiHtml());
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      printWin.print();
      printWin.close();
    }, 400);
  };

  // 2. DIRECT PDF FILE DOWNLOAD (Generates and downloads PDF file directly)
  const handleDownloadPdf = () => {
    const fileName = `Kwitansi-${(orderData.namaJamaah || "Jamaah").replace(/\s+/g, "_")}-${(orderData.id || "2701")}.pdf`;

    const triggerPdfGeneration = () => {
      const container = document.createElement("div");
      container.style.position = "absolute";
      container.style.left = "-9999px";
      container.style.top = "-9999px";
      container.innerHTML = getKwitansiHtml();
      document.body.appendChild(container);

      const targetEl = container.querySelector(".kwitansi-box") || container;

      const opt = {
        margin: [0.3, 0.3, 0.3, 0.3],
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(targetEl).save().then(() => {
          document.body.removeChild(container);
        }).catch(() => {
          document.body.removeChild(container);
        });
      } else {
        document.body.removeChild(container);
        // Fallback: Direct Download HTML Document File
        const htmlStr = getKwitansiHtml();
        const blob = new Blob([htmlStr], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName.replace(".pdf", ".html");
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    };

    if (window.html2pdf) {
      triggerPdfGeneration();
    } else {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.onload = () => {
        triggerPdfGeneration();
      };
      script.onerror = () => {
        triggerPdfGeneration();
      };
      document.body.appendChild(script);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-start justify-center p-2 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="liquid-glass-card text-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-orange-300 relative my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Controls Header */}
        <div className="p-3.5 sm:p-4 bg-gradient-to-r from-orange-100/95 via-amber-100/80 to-orange-100/95 backdrop-blur-md text-slate-900 flex justify-between items-center shrink-0 border-b border-orange-200/80">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100/90 flex items-center justify-center border border-orange-300 shadow-2xs">
              <FileCheck className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-orange-950">E-Kwitansi Resmi PT. Light Water</h3>
              <p className="text-[10px] text-slate-500 font-medium">Validasi tanda terima pembayaran jemaah.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-orange-100/90 hover:bg-orange-200 text-orange-950 font-extrabold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer border border-orange-300 transition-all shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5 text-orange-600" />
              <span>Cetak Kwitansi</span>
            </button>
            <button
              onClick={handleDownloadPdf}
              className="px-3.5 py-1.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all border border-orange-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 bg-orange-100/80 hover:bg-orange-200 rounded-xl text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border border-orange-300 ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PREVIEW KWITANSI AREA */}
        <div ref={kwitansiRef} className="p-5 sm:p-8 bg-white text-slate-900 overflow-y-auto flex-1">
          
          {/* Header Kwitansi */}
          <div className="flex justify-between items-start border-b-2 border-slate-200 pb-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-3 flex items-center justify-center shadow-lg border border-slate-700 shrink-0">
                <img src="/logo-white-stroke.png" alt="Light Water Logo" className="max-h-full object-contain" />
              </div>
              <div>
                <h1 className="font-black text-xl text-slate-950 tracking-wide uppercase">PT. LIGHT WATER TOUR & TRAVEL</h1>
                <p className="text-xs text-slate-600 font-medium">Biro Perjalanan Umroh & Haji Plus Terpercaya di Jambi</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Izin PPIU Kemenag No. 9120202871144 | Izin PIHK No. 415/2021</p>
                <p className="text-[11px] text-slate-500">Jl. Dr. Abdul Rachman Saleh, The Hok, Kec. Jambi Selatan, Kota Jambi | Telp: 0813-7806-1188</p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="inline-block bg-slate-900 text-white font-black text-xs px-3.5 py-1.5 rounded-lg uppercase tracking-wider mb-2">
                KWITANSI RESMI
              </div>
              <p className="text-xs font-mono font-bold text-slate-700">No: {noKwitansi}</p>
              <p className="text-xs text-slate-500">Tanggal: {tanggalBayar}</p>
            </div>
          </div>

          {/* Isi Kwitansi Table */}
          <div className="space-y-4 text-sm font-medium text-slate-800">
            <div className="grid grid-cols-12 gap-2 items-baseline py-1">
              <div className="col-span-3 text-slate-500 font-semibold uppercase text-xs tracking-wider">Telah Diterima Dari</div>
              <div className="col-span-1 text-slate-400 font-bold">:</div>
              <div className="col-span-8 font-black text-slate-950 text-base">{orderData.namaJamaah || "Jamaah Light Water"}</div>
            </div>

            <div className="grid grid-cols-12 gap-2 items-baseline py-1">
              <div className="col-span-3 text-slate-500 font-semibold uppercase text-xs tracking-wider">Uang Sejumlah</div>
              <div className="col-span-1 text-slate-400 font-bold">:</div>
              <div className="col-span-8 italic font-bold text-slate-950 bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-sm leading-relaxed">
                &quot;{terbilangStr}&quot;
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 items-baseline py-1">
              <div className="col-span-3 text-slate-500 font-semibold uppercase text-xs tracking-wider">Untuk Pembayaran</div>
              <div className="col-span-1 text-slate-400 font-bold">:</div>
              <div className="col-span-8 font-semibold text-slate-900 leading-relaxed">
                Pembayaran <span className="font-bold text-orange-600 uppercase">{orderData.statusBayar === "LUNAS" ? "Pelunasan Total" : "Uang Muka (DP)"}</span> untuk program <span className="font-bold text-slate-950">{orderData.paketPilihan || "Paket Umroh VIP Bintang 5"}</span> atas nama <span className="font-bold">{orderData.namaJamaah}</span> (No. HP: {orderData.noHp || "-"}).
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 items-center py-1">
              <div className="col-span-3 text-slate-500 font-semibold uppercase text-xs tracking-wider">Metode Pembayaran</div>
              <div className="col-span-1 text-slate-400 font-bold">:</div>
              <div className="col-span-8 flex items-center gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-800 font-bold rounded-lg text-xs border border-slate-200">
                  {orderData.metodePembayaran || "Transfer Bank BCA / Mandiri (Verified)"}
                </span>
              </div>
            </div>
          </div>

          {/* Nominal Box & Stamp Signature Area */}
          <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 items-end">
            
            {/* Box Total */}
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Jumlah Pembayaran</p>
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-2xl rounded-xl shadow-inner border border-amber-400">
                <span>{nominalFormatted}</span>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-emerald-700 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Status Pembayaran Terverifikasi Sah</span>
              </div>
            </div>

            {/* Signature & Stempel */}
            <div className="text-center relative">
              <p className="text-xs text-slate-600 font-medium">Kota Jambi, {tanggalBayar}</p>
              <p className="text-xs font-bold text-slate-900 mt-1">PT. Light Water Tour & Travel</p>
              
              {/* Stamp Badge Graphic */}
              <div className="my-3 relative inline-block">
                <div className="w-24 h-24 border-2 border-emerald-600 rounded-full flex flex-col items-center justify-center p-1 text-[9px] font-black text-emerald-800 rotate-[-12deg] opacity-90 bg-emerald-50/80">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 mb-0.5" />
                  <span>LIGHT WATER</span>
                  <span>TERVERIFIKASI</span>
                  <span>SAH & LUNAS</span>
                </div>
              </div>

              <p className="font-extrabold text-xs text-slate-950 underline tracking-wide uppercase">Biro Keuangan & Administrasi</p>
              <p className="text-[10px] text-slate-500">Document ID: {noKwitansi}</p>
            </div>

          </div>

          {/* Footnote Notes */}
          <div className="mt-8 pt-4 border-t border-dashed border-slate-200 text-[10px] text-slate-500 space-y-1">
            <p>* Kwitansi ini adalah bukti pembayaran sah dari PT. Light Water Tour & Travel yang dicetak secara komputerisasi.</p>
            <p>* Harap disimpan baik-baik sebagai bukti pelunasan dan syarat pengambilan dokumen paspor/visa/perlengkapan ibadah.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
