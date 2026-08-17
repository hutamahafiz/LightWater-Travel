import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// ============================================================================
// KONFIGURASI ESLINT PROYEK WEB LIGHT WATER TOUR
// ----------------------------------------------------------------------------
// Konfigurasi standar Next.js Core Web Vitals dengan penyesuaian aturan:
//   - no-img-element: dinonaktifkan untuk mendukung rendering dinamis modul cetak
//   - set-state-in-effect: dinonaktifkan untuk inisialisasi state modal & formulir
//   - purity: dinonaktifkan untuk event handler aksi pengguna
// ============================================================================

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      "@next/next/no-img-element": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
    },
  },
  // Abaikan direktori build dan temporary
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);


export default eslintConfig;
