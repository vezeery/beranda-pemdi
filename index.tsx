import React, { useEffect, useRef, useState } from "react";
import logo from "./assets/kkp.png";
import tte from "./assets/tte.png";
import spbe from "./assets/spbe.png";
import sima from "./assets/sima.png";
import arsitektur from "./assets/arsitektur.png";
import pemdi from "./assets/pemdi.png";
import logoTte from "./assets/logo-tte.png";
import logoSpbe from "./assets/logo-spbe.png";
import logoSima from "./assets/logo-sima.png";
import logoPemdi from "./assets/logo-pemdi.png";
import jdih from "./assets/logo_jdih_kkp.png";
import archivelago from "./assets/archivelago.png";
import portalinformasi from "./assets/portal_informasi.png"
import 'animate.css';

const ORG = {
  name: "Kementerian Kelautan dan Perikanan",
  headline: "Pemerintah Digital",
  address: "JL. Medan Merdeka Timur No.16 Jakarta Pusat",
  phone: "Telp. 021) 3519070",
  fax: "Fax. (021) 3864293",
  email: "humas.kkp@kkp.go.id",
  callCenter: "Call Center: 141",
  website: "kkp.go.id",
  year: 2026,
};

type IconName =
  | "library"
  | "tte"
  | "sima"
  | "spbe"
  | "arsitektur"
  | "pemdi"
  | "building"
  | "dashboard"
  | "network"
  | "jdih"
  | "archivelago"
  | "portalinformasi";

interface Service {
  id: string;
  title: string;
  short: string; // deskripsi singkat (Layanan Utama)
  long: string; // deskripsi panjang (grid layanan)
  icon: IconName;
  href: string;
  external?: boolean;
}

const SERVICES: Service[] = [
  {
    id: "layanan-1",
    title: "Pemerintah Digital",
    short: "Layanan digital publik",
    long: "Akses informasi dan layanan pemerintahan digital secara lebih mudah dan terarah.",
    icon: "pemdi",
    href: "https://192.168.12.30/",
    external: true,
  },
  {
    id: "layanan-2",
    title: "SIMA",
    short: "Pengelolaan aplikasi secara terpusat",
    long: "Kelola data dan aplikasi secara terpusat untuk mendukung pekerjaan yang lebih efisien.",
    icon: "sima",
    href: "https://192.168.12.30/sima/",
    external: true,
  },
  {
    id: "layanan-3",
    title: "SPBE",
    short: "Pengaduan dan bantuan",
    long: "Sampaikan kendala dan dapatkan bantuan untuk proses yang lebih lancar.",
    icon: "spbe",
    href: "https://192.168.12.30/spbe/",
    external: true,
  },
  {
    id: "layanan-4",
    title: "Pengaduan TTE",
    short: "Tata kelola layanan terintegrasi",
    long: "Integrasikan layanan dan proses pemerintahan untuk tata kelola yang efektif, aman, dan terpadu.",
    icon: "tte",
    href: "https://192.168.12.30/ttde/",
  },
  {
    id: "layanan-5",
    title: "Arsitektur Sistem",
    short: "Acuan penyelarasan sistem",
    long: "Selaraskan proses bisnis, data, aplikasi, dan infrastruktur dalam satu kerangka pemerintahan digital.",
    icon: "arsitektur",
    href: "#",
  },
  {
    id: "layanan-6",
    title: "JDIH",
    short: "Informasi hukum",
    long: "Akses dokumen dan informasi hukum di bidang kelautan dan perikanan.",
    icon: "jdih",
    href: "https://jdih.kkp.go.id/",
  },
  {
    id: "layanan-7",
    title: "ARCHIVELAGO",
    short: "Perpustakaan kelautan dan perikanan",
    long: "Repositori digital yang berisi koleksi sumber daya informasi kelautan dan perikanan.",
    icon: "archivelago",
    href: "https://perpustakaan.kkp.go.id/knowledgerepository/",
  },
  {
    id: "layanan-8",
    title: "Portal Informasi",
    short: "Pusat akses resmi data, dokumen, dan informasi",
    long: "Pusat akses resmi data, dokumen, dan informasi publik Kementerian Kelautan dan Perikanan",
    icon: "portalinformasi",
    href: "https://portal-informasi.kkp.go.id/",
  },
  {
    id: "layanan-9",
    title: "Layanan 9",
    short: "Portal informasi unit kerja",
    long: "Akses direktori layanan, panduan operasional, dan informasi unit kerja dalam satu portal.",
    icon: "building",
    href: "#",
  },
];

const INITIAL_EXPLORE_COUNT = 6;

const IMPACTS = [
  {
    audience: "Untuk masyarakat",
    title: "Akses layanan lebih mudah",
    body: "Layanan digital membantu masyarakat menjangkau informasi dan menyampaikan kebutuhan melalui kanal yang lebih praktis.",
  },
  {
    audience: "Untuk perangkat daerah",
    title: "Koordinasi lebih terpadu",
    body: "Integrasi data dan aplikasi mendukung kolaborasi antarunit serta mengurangi pekerjaan berulang dalam pelayanan.",
  },
  {
    audience: "Untuk tata kelola",
    title: "Perencanaan lebih selaras",
    body: "Arsitektur pemerintahan digital membantu menyelaraskan proses bisnis, data, aplikasi, dan infrastruktur sesuai kebutuhan.",
  },
];

const SOCIALS = [
  { href: "https://www.instagram.com/kkpgoid?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==", icon: "instagram" },
  { href: "https://www.facebook.com/KementerianKelautandanPerikananRI/?locale=id_ID", icon: "facebook" },
  { href: "https://www.youtube.com/c/KementerianKelautandanPerikanan", icon: "youtube" },
  { href: "https://www.tiktok.com/@kkpgoid?_t=8mI2UaP2hN7&_r=1", icon: "tiktok" },
];

const INFO_LINKS = [
  { label: "Kebijakan Privasi", href: "#" },
  { label: "Syarat Penggunaan", href: "#" },
  { label: "Aksesibilitas", href: "#" },
];

/* ------------------------------------------------------------------ */
/*  ICONS — ilustrasi placeholder (ganti dengan gambar Anda sendiri)    */
/* ------------------------------------------------------------------ */

const SERVICE_IMAGES: Partial<Record<IconName, string>> = {
  tte,
  spbe,
  sima,
  arsitektur,
  pemdi,
};

const EXPLORE_IMAGES: Partial<Record<IconName, string>> = {
  tte: logoTte,
  spbe: logoSpbe,
  sima: logoSima,
  pemdi: logoPemdi,
  jdih: jdih,
  archivelago: archivelago,
  portalinformasi: portalinformasi
};

const Illustration: React.FC<{
  name: IconName;
  fit?: "contain" | "cover";
  variant?: "main" | "explore";
}> = ({ name, fit = "contain", variant = "main" }) => {
  const exploreSrc = variant === "explore" ? EXPLORE_IMAGES[name] : undefined;
  const imageSrc = exploreSrc ?? SERVICE_IMAGES[name];
  if (imageSrc) {
    const useContain = Boolean(exploreSrc) || fit === "contain";
    return (
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        className={
          useContain
            ? "absolute inset-0 w-full h-full object-contain p-5"
            : "absolute inset-0 w-full h-full object-cover"
        }
      />
    );
  }

  const stroke = "#2f4fb3";
  const fill = "#ffffff";
  const soft = "#b9d0ea";
  const common = { fill: "none", stroke, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  const fallbackShapes: Record<"library" | "building" | "dashboard" | "network", React.ReactNode> = {
    building: (
      <>
        <ellipse cx="100" cy="150" rx="70" ry="14" fill={soft} />
        <path {...common} fill={fill} d="M50 140V90l50-28 50 28v50z" />
        <path {...common} d="M50 90h100M72 140V102M100 140V102M128 140V102" />
        <rect {...common} fill={fill} x="132" y="40" width="34" height="62" rx="6" />
      </>
    ),
    dashboard: (
      <>
        <ellipse cx="100" cy="152" rx="62" ry="10" fill={soft} />
        <rect {...common} fill={fill} x="40" y="42" width="120" height="82" rx="8" />
        <path {...common} d="M92 124v22M72 146h56" />
        <path {...common} d="M58 108V86M76 108V70M94 108V92M112 108V78" />
        <path {...common} d="M126 96l12-14 12 8" />
      </>
    ),
    network: (
      <>
        <ellipse cx="100" cy="152" rx="64" ry="11" fill={soft} />
        <rect {...common} fill={fill} x="68" y="86" width="64" height="52" rx="6" />
        <path {...common} d="M84 138v-30M100 138v-30M116 138v-30" />
        <path {...common} fill={fill} d="M52 62a14 14 0 0 1 14-14 18 18 0 0 1 34 4 12 12 0 0 1 2 24H62a12 12 0 0 1-10-14z" />
        <ellipse {...common} fill={fill} cx="150" cy="52" rx="16" ry="6" />
        <path {...common} d="M134 52v26c0 4 7 7 16 7s16-3 16-7V52M100 76v10" />
      </>
    ),
    library: (
      <>
        <ellipse cx="100" cy="152" rx="66" ry="10" fill={soft} />
        <rect {...common} fill={fill} x="42" y="38" width="62" height="100" rx="4" />
        <path {...common} d="M42 72h62M42 106h62M58 38v34M74 38v34M90 38v34M58 72v34M74 72v34M58 106v32M74 106v32" />
        <path {...common} fill={fill} d="M112 140l18-34h48l-14 34z" />
        <rect {...common} fill={fill} x="116" y="50" width="52" height="40" rx="5" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 200 180" role="img" aria-hidden="true" className="w-full h-full">
      {fallbackShapes[name as keyof typeof fallbackShapes] ?? fallbackShapes.library}
    </svg>
  );
};

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ArrowExternal = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "instagram":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...p}>
          <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...p}>
          <rect x="2.5" y="6" width="19" height="12" rx="3" fill="currentColor" stroke="none" />
          <path d="M10.5 9.5l4 2.5-4 2.5z" fill="#06255c" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M15 4v10a4 4 0 1 1-4-4M15 4c0 2.5 2 4 4 4" />
        </svg>
      );
  }
};

const DotGridWave: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    let targetX = -9999;
    let targetY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let lastMoveTime = -1e9;
    let mouseActivity = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (smoothX < -5000) {
        smoothX = targetX;
        smoothY = targetY;
      }
      lastMoveTime = performance.now();
    };

    const renderFrame = (now: number) => {
      const t = (now - startTime) / 1000;
      const isActive = now - lastMoveTime < 2500 ? 1 : 0;
      mouseActivity += (isActive - mouseActivity) * 0.05;
      if (targetX > -5000) {
        smoothX += (targetX - smoothX) * 0.08;
        smoothY += (targetY - smoothY) * 0.08;
      }

      ctx.clearRect(0, 0, width, height);

      const spacing = 26;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const angleRad = (35 * Math.PI) / 180;
      const dirX = Math.cos(angleRad);
      const dirY = Math.sin(angleRad);
      const norm = Math.max(height, 1);

      for (let row = 0; row < rows; row++) {
        const y = offsetY + row * spacing;
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * spacing;
          const proj = (x * dirX + y * dirY) / norm;
          const rawWave = 0.5 + 0.5 * Math.sin(proj * 7.5 - t * 1.1);
          const wave = Math.pow(rawWave, 1.8);

          let lift = 0;
          let lens = 0;
          if (mouseActivity > 0.005 && smoothX > -5000) {
            const dx = (x - smoothX) / norm;
            const dy = (y - smoothY) / norm;
            const dist = Math.hypot(dx, dy);
            lens = Math.exp(-dist * dist * 16) * mouseActivity;
            const ripple =
              (0.5 + 0.5 * Math.sin(dist * 26 - t * 5)) *
              Math.exp(-dist * 4.5) *
              mouseActivity *
              0.3;
            lift = Math.min(lens + ripple, 1);
          }

          const radius = (1.3 + 2.1 * wave) * (1 + 0.75 * lens + 0.2 * lift);
          const alpha = Math.min(0.14 + 0.38 * wave + 0.4 * lift, 0.85);

          const mix = Math.min(wave + lift * 0.5, 1);
          const r = Math.round(21 + (56 - 21) * mix);
          const g = Math.round(101 + (189 - 101) * mix);
          const b = Math.round(192 + (248 - 192) * mix);

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      renderFrame(now);
      if (!prefersReducedMotion && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => {
          resize();
          if (prefersReducedMotion) renderFrame(performance.now());
        })
        : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver((entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          if (visible && !isVisible) {
            isVisible = true;
            if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
          } else if (!visible && isVisible) {
            isVisible = false;
            cancelAnimationFrame(rafId);
          }
        })
        : null;
    intersectionObserver?.observe(canvas);

    if (prefersReducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none"
    />
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

const LandingPage: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleServices = showAll ? SERVICES : SERVICES.slice(0, INITIAL_EXPLORE_COUNT);

  return (
    <div className="font-sans text-ink bg-white m-0">
      {/* HERO */}
      <div className="relative isolate overflow-hidden">
        <DotGridWave />
        <header className="text-center pt-7 px-4 pb-2">
          <div
            className="w-28 h-28 mx-auto mb-3 rounded-full grid place-items-center bg-white overflow-hidden"
            aria-label="Logo placeholder"
          >
            <img src={logo} alt="Logo KKP" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-[clamp(30px,4vw,44px)] font-semibold text-navy leading-[1.2]">
            {ORG.headline}
          </h1>
          <h2 className="text-[clamp(26px,4.4vw,46px)] font-semibold text-blue mt-7 leading-[1.2]">
            {ORG.name}
          </h2>
        </header>

        {/* LAYANAN UTAMA */}
        <section className="animate__animated animate__fadeInUp site-container pt-16 pb-14" aria-labelledby="utama">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
            {SERVICES.slice(0, 5).map((s) => (
              <a key={s.id} href={s.href} className="group block">
                <div className="relative aspect-square rounded-sm overflow-hidden grid place-items-center transition-transform duration-200 group-hover:-translate-y-[3px]">
                  <Illustration name={s.icon} fit="cover" />
                </div>
                <h4 className="text-[22px] font-bold text-navy mt-4">{s.title}</h4>
                <p className="text-[12.5px] text-muted mt-3.5">{s.short}</p>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* DAMPAK */}
      <section className="impact-gradient text-white pt-14 pb-[52px]" aria-labelledby="dampak">
        <div className="site-container">
          <h3 id="dampak" className="text-[26px] font-bold">
            Dampak Pemerintahan Digital
          </h3>
          <p className="mt-2.5 mb-7 text-base opacity-95">
            Menghubungkan teknologi, layanan, dan tata kelola untuk mendukung pemerintahan yang lebih responsif.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACTS.map((i) => (
              <article key={i.title} className="bg-white text-ink rounded-sm px-6 pt-6 pb-7">
                <span className="block font-display text-base font-semibold text-link">
                  {i.audience}
                </span>
                <h4 className="text-xl font-bold text-navy-deep mt-[18px] mb-4">{i.title}</h4>
                <p className="text-[15.5px] leading-[1.6] text-muted">{i.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* JELAJAHI */}
      <section className="pt-14 pb-12" aria-labelledby="jelajahi">
        <div className="site-container">
          <h3 id="jelajahi" className="text-center text-2xl font-semibold text-[#111827]">
            Jelajahi Seluruh Layanan Digital
          </h3>
          <p className="text-center text-muted mt-2.5 mb-9 text-base">
            Temukan layanan dan aplikasi Pemerintah Digital sesuai fungsi dan kebutuhan kerja Anda.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((s) => (
              <article
                key={s.id}
                className="bg-white border border-border rounded-sm overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-video bg-surface overflow-hidden grid place-items-center">
                  <Illustration name={s.icon} fit="cover" variant="explore" />
                </div>
                <div className="px-6 pt-[22px] pb-[26px] flex flex-col flex-1">
                  <h4 className="text-[22px] font-bold text-[#111827]">{s.title}</h4>
                  <p className="text-[15.5px] leading-[1.6] text-muted mt-4 mb-6 flex-1">
                    {s.long}
                  </p>
                  <a
                    href={s.href}
                    className="inline-flex items-center gap-1.5 font-display text-[15px] font-semibold text-link hover:underline"
                    {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {s.external ? "Buka aplikasi" : "Lihat layanan"}
                    {s.external ? <ArrowExternal /> : <ArrowRight />}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {SERVICES.length > INITIAL_EXPLORE_COUNT ? (
            <div className="flex justify-center">
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll((prev) => !prev)}
                className="mt-7 mb-6 px-10 py-3.5 border border-navy rounded-[2px] bg-white text-navy font-display text-base font-semibold cursor-pointer transition-colors duration-200 hover:bg-[#eef3fb]"
              >
                {showAll ? "Tampilkan lebih sedikit" : "Lihat semua"}
              </button>
            </div>
          ) : (
            <div className="h-7" />
          )}

          <div className="bg-[#e6edf9] border border-[#d6e0f2] rounded-sm p-5 sm:px-8 sm:py-5 flex flex-col items-start sm:flex-row sm:items-center justify-between gap-4 flex-wrap">
            <strong className="font-display text-xl font-semibold text-navy">
              Butuh bantuan memilih atau menggunakan layanan?
            </strong>
            <a
              href="#"
              className="bg-navy text-white px-[30px] py-[15px] rounded-[2px] font-display text-base font-semibold whitespace-nowrap transition-colors duration-200 hover:bg-[#07204f] w-full text-center sm:w-auto"
            >
              Hubungi Helpdesk
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy-deep text-white pt-[52px] pb-6">
        <div className="site-container grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.8fr]">
          <div>
            <h5 className="text-xl font-semibold mb-5">Kontak</h5>
            <div className="flex items-center gap-3.5 mb-5 font-display text-[17px] font-semibold leading-[1.4]">
              <div className="w-11 h-11 flex-none rounded-full overflow-hidden grid place-items-center">
                <img src={logo} alt="Logo KKP" className="w-full h-full object-contain" />
              </div>
              <strong>{ORG.name.toUpperCase()}</strong>
            </div>
            <address className="not-italic text-[15px] leading-[1.7] text-[#e8edf8] mb-5">
              {ORG.address}<br />
              {ORG.phone}<br />
              {ORG.fax}
            </address>
            <address className="not-italic text-[15px] leading-[1.7] text-[#e8edf8] mb-5">
              {ORG.email}<br />
              {ORG.callCenter}<br />
              {ORG.website}
            </address>
          </div>

          <div>
            <h5 className="text-xl font-semibold mb-5">Tautan</h5>
            <ul className="list-none m-0 p-0 grid gap-[18px] text-[15px]">
              {INFO_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-semibold mb-5">Media Sosial</h5>
            <ul className="list-none m-0 p-0 flex items-center gap-5">
              {SOCIALS.map((s) => (
                <li key={s.icon}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.icon}
                    className="inline-flex items-center hover:opacity-80 transition-opacity"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-center text-[13px] text-[#cfd8ee] mt-10">
          © Copyright {ORG.year}, {ORG.name}
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
