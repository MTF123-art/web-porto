import Image from "next/image";
import { MockupVariant, ProjectItem } from "@/data/portfolio";

function SiakadBlueprint() {
  return (
    <div className="h-full w-full bg-[#f5f9fd] text-[#0b1623] p-4 grid grid-cols-12 gap-3">
      <div className="col-span-5 border border-[#0b1623] bg-white p-3 flex flex-col justify-between">
        <div className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#1282d4]">
          HMAC-SHA256 QR
        </div>
        <div className="my-2 aspect-square max-h-24 mx-auto w-full max-w-[96px] border-2 border-[#1282d4] bg-[#edf6fd] p-2 relative">
          <div className="grid grid-cols-5 gap-1 w-full h-full">
            {[
              1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0,
              1, 1, 1,
            ].map((cell, i) => (
              <div
                key={i}
                className={cell ? "bg-[#0b1623]" : "bg-[#cfe7fa]/80"}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 top-1/2 h-[2px] bg-[#1282d4]" />
        </div>
        <div className="font-mono text-[8px] text-[#465463] flex justify-between border-t border-[#0b1623]/20 pt-1.5">
          <span>KIOSK OK</span>
          <span className="text-[#1282d4] font-bold">6 ROLES</span>
        </div>
      </div>

      <div className="col-span-7 flex flex-col gap-2.5">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["ROLES", "06"],
            ["PERMS", "23"],
            ["TESTS", "128"],
          ].map(([k, v]) => (
            <div key={k} className="border border-[#0b1623] bg-white p-2">
              <div className="font-mono text-[7px] text-[#465463]">{k}</div>
              <div className="font-display text-base font-extrabold text-[#0b1623] leading-tight mt-0.5">
                {v}
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 border border-[#0b1623] bg-[#0b1623] text-white p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[7px] text-[#bfe3fb]">
            <span>GPS GEOFENCE</span>
            <span>ACTIVE</span>
          </div>
          <div className="relative h-14 bg-[radial-gradient(circle_at_center,rgba(78,178,245,0.34)_0,rgba(78,178,245,0.34)_18px,transparent_19px,transparent_34px,rgba(78,178,245,0.16)_35px)] flex items-center justify-center my-1">
            <span className="h-2.5 w-2.5 bg-[#4eb2f5] ring-4 ring-[#4eb2f5]/30" />
          </div>
          <div className="grid grid-cols-6 gap-1">
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="h-1.5 bg-[#4eb2f5]"
                style={{ opacity: i < 5 ? 0.95 : 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UkaBlueprint() {
  return (
    <div className="h-full w-full bg-[#f5f9fd] text-[#0b1623] p-4 grid grid-cols-12 gap-3">
      <div className="col-span-7 grid grid-cols-2 gap-2">
        {[
          ["KEBAYA 01", "READY"],
          ["BRIDAL 04", "LOCKED"],
          ["ADAT 02", "READY"],
          ["MUA PRO", "READY"],
        ].map(([label, state], idx) => (
          <div
            key={label}
            className="border border-[#0b1623] bg-white p-2 flex flex-col justify-between"
          >
            <div
              className="h-12 mb-1.5 border border-[#0b1623]/20"
              style={{
                background:
                  idx === 1
                    ? "#0b1623"
                    : "linear-gradient(135deg,#1282d4 0%,#7cc4fa 100%)",
              }}
            />
            <div className="flex items-center justify-between font-mono text-[7px] font-bold">
              <span>{label}</span>
              <span className="text-[#1282d4]">{state}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="col-span-5 border border-[#0b1623] bg-[#0b1623] text-white p-3 flex flex-col justify-between">
        <div>
          <span className="inline-block font-mono text-[7px] font-bold bg-[#1282d4] text-white px-1.5 py-0.5">
            NO-LOGIN WIZARD
          </span>
          <div className="font-display text-sm font-bold leading-snug mt-2">
            Booking Engine
          </div>
        </div>
        <div className="space-y-1.5 border-y border-white/20 py-2 font-mono text-[7px]">
          <div className="flex justify-between">
            <span className="text-[#bfe3fb]">LOCK</span>
            <span>lockForUpdate()</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#bfe3fb]">DP</span>
            <span>50% AUTO</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#bfe3fb]">PDF</span>
            <span>DOMPDF</span>
          </div>
        </div>
        <div className="bg-[#dcebf7] text-[#0b1623] font-mono text-[7px] font-bold text-center py-1">
          31 PHPUNIT TESTS
        </div>
      </div>
    </div>
  );
}

function SipekaBlueprint() {
  const mods = [
    "PRESENSI",
    "NILAI",
    "TAGIHAN",
    "CHAT",
    "IZIN",
    "POIN",
    "INFO",
    "SURVEI",
  ];
  return (
    <div className="h-full w-full bg-[#f5f9fd] text-[#0b1623] p-4 flex flex-col justify-between gap-2.5">
      <div className="border border-[#0b1623] bg-[#0b1623] text-white px-3 py-2 flex items-center justify-between">
        <div>
          <div className="font-mono text-[7px] text-[#bfe3fb] uppercase">
            IOT HARDWARE NODE
          </div>
          <div className="font-display text-xs font-bold">
            ESP32 + GM65 QR Scanner
          </div>
        </div>
        <div className="text-right font-mono text-[7px]">
          <div className="text-[#4eb2f5] font-bold">POST /api/scan</div>
          <div className="text-slate-200">200 OK · 48ms</div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5 flex-1">
        {mods.map((m, i) => (
          <div
            key={m}
            className="border border-[#0b1623] bg-white p-2 flex flex-col justify-between"
          >
            <span className="font-mono text-[7px] font-bold text-[#1282d4]">
              0{i + 1}
            </span>
            <span className="font-mono text-[8px] font-bold text-[#0b1623]">
              {m}
            </span>
          </div>
        ))}
      </div>
      <div className="space-y-1">
        <div className="flex justify-between font-mono text-[7px] font-semibold text-[#465463]">
          <span>LIVEWIRE BULK IMPORT</span>
          <span className="text-[#1282d4]">94%</span>
        </div>
        <div className="h-2 bg-[#dcebf7] border border-[#0b1623]">
          <div className="h-full w-[94%] bg-[#1282d4]" />
        </div>
      </div>
    </div>
  );
}

function DigajiBlueprint() {
  return (
    <div className="h-full w-full bg-[#f5f9fd] text-[#0b1623] p-4 flex flex-col justify-between gap-2.5">
      <div className="border border-[#0b1623] bg-[#dcebf7] px-3 py-2 flex items-center justify-between">
        <div>
          <div className="font-mono text-[7px] font-bold uppercase text-[#1282d4]">
            AID KABUPATEN SUMENEP 2025
          </div>
          <div className="font-display text-sm font-extrabold text-[#0b1623]">
            1ST PLACE WINNER · GOVTECH
          </div>
        </div>
        <span className="h-8 w-8 bg-[#0b1623] text-[#4eb2f5] font-display text-xs font-extrabold flex items-center justify-center shrink-0">
          #1
        </span>
      </div>
      <div className="border border-[#0b1623] bg-white overflow-hidden flex-1">
        <div className="grid grid-cols-4 bg-[#eae8e2] border-b border-[#0b1623] px-2.5 py-1.5 font-mono text-[7px] font-bold text-[#0b1623]">
          <span>NIP</span>
          <span>GOL</span>
          <span>BERKALA</span>
          <span className="text-right">STATUS</span>
        </div>
        {[
          ["198901•••", "III/c", "ACTIVE", "PAID"],
          ["199204•••", "III/b", "ACTIVE", "PAID"],
          ["198512•••", "IV/a", "REVIEW", "READY"],
          ["199708•••", "III/a", "ACTIVE", "PAID"],
          ["199011•••", "III/d", "ACTIVE", "PAID"],
          ["199406•••", "III/b", "ACTIVE", "PAID"],
        ].map((row, idx) => (
          <div
            key={idx}
            className="grid grid-cols-4 border-b last:border-b-0 border-[#0b1623]/10 px-2.5 py-1.5 font-mono text-[7px]"
          >
            <span>{row[0]}</span>
            <span>{row[1]}</span>
            <span className="text-[#465463]">{row[2]}</span>
            <span className="text-right font-bold text-[#1282d4]">
              {row[3]}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between font-mono text-[7px] font-semibold text-[#465463]">
        <span>ASN PAYROLL · BRIDA SUMENEP</span>
        <span className="text-[#1282d4]">DELIVERED &lt; 1 MO</span>
      </div>
    </div>
  );
}

function EcosortBlueprint() {
  return (
    <div className="h-full w-full bg-[#0b1623] text-white p-4 flex items-center justify-center gap-5">
      <div className="w-28 h-[92%] border-2 border-[#4eb2f5] bg-[#102033] p-2 flex flex-col justify-between shrink-0">
        <div className="w-8 h-1 bg-[#4eb2f5]/70 mx-auto" />
        <div className="flex-1 my-2 border border-[#4eb2f5]/40 bg-[#0b1623] flex flex-col items-center justify-center gap-2">
          <div className="h-10 w-10 border-2 border-[#4eb2f5] flex items-center justify-center font-mono text-[8px] font-bold text-[#bfe3fb]">
            AI
          </div>
          <div className="w-[72%] h-[1.5px] bg-[#4eb2f5]" />
        </div>
        <div className="bg-[#1282d4] text-white font-mono text-[7px] font-bold text-center py-1">
          PLASTIC · 96%
        </div>
      </div>
      <div className="space-y-2 max-w-[190px]">
        <div className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#bfe3fb]">
          FLUTTER + GEMINI API
        </div>
        <div className="font-display text-lg font-extrabold leading-tight uppercase">
          Smart Waste Sorting
        </div>
        <div className="space-y-1 font-mono text-[8px] text-slate-200 border-l-2 border-[#4eb2f5] pl-2.5">
          <div>AI Image Recognition</div>
          <div>Recycling Guidance</div>
          <div>Installable APK</div>
        </div>
      </div>
    </div>
  );
}

function InscoreBlueprint() {
  const bars = [42, 58, 50, 74, 68, 90, 84];
  return (
    <div className="h-full w-full bg-[#f5f9fd] text-[#0b1623] p-4 grid grid-cols-12 gap-3">
      <div className="col-span-5 border border-[#0b1623] bg-white p-3 flex flex-col items-center justify-between">
        <div className="font-mono text-[7px] font-bold uppercase text-[#1282d4]">
          SME SCORE
        </div>
        <div className="relative h-20 w-20 rounded-full border-[7px] border-[#dcebf7] flex items-center justify-center">
          <div className="absolute inset-[-7px] rounded-full border-[7px] border-[#1282d4] border-b-transparent border-l-transparent rotate-45" />
          <div className="text-center">
            <div className="font-display text-xl font-extrabold leading-none">
              84
            </div>
            <div className="font-mono text-[7px] font-bold text-[#465463]">
              /100
            </div>
          </div>
        </div>
        <span className="font-mono text-[7px] font-bold bg-[#0b1623] text-[#4eb2f5] px-2 py-0.5 uppercase">
          Lender Ready
        </span>
      </div>
      <div className="col-span-7 border border-[#0b1623] bg-[#0b1623] text-white p-3 flex flex-col justify-between">
        <div className="flex justify-between font-mono text-[7px] text-[#bfe3fb]">
          <span>META GRAPH API</span>
          <span>TOP 100 NAT&apos;L</span>
        </div>
        <div className="flex items-end gap-1.5 h-20 pt-2 border-b border-white/20">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-[#4eb2f5]"
              style={{ height: `${h}%`, opacity: 0.5 + i * 0.08 }}
            />
          ))}
        </div>
        <div className="flex justify-between font-mono text-[7px] text-slate-200">
          <span>FLUTTER + LARAVEL</span>
          <span>BEKUP 2025</span>
        </div>
      </div>
    </div>
  );
}

const BLUEPRINT_MAP: Record<MockupVariant, () => React.ReactElement> = {
  siakad: SiakadBlueprint,
  uka: UkaBlueprint,
  sipeka: SipekaBlueprint,
  digaji: DigajiBlueprint,
  ecosort: EcosortBlueprint,
  inscore: InscoreBlueprint,
};

export function ProjectBrowserFrame({
  project,
  href,
  lang = "en",
}: {
  project: ProjectItem;
  href?: string;
  lang?: "en" | "id";
}) {
  const Preview = BLUEPRINT_MAP[project.variant];
  const forWord = lang === "id" ? "untuk" : "for";
  const hoverBadge = project.liveUrl
    ? "LIVE ↗"
    : project.repoUrl
    ? "REPO ↗"
    : null;

  return (
    <div className="relative border-[1.5px] border-[#0b1623] bg-white plate-shadow-sky transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1">
      {/* Sharp architectural plate caption bar */}
      <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-[#0b1623] text-white border-b border-[#0b1623]">
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#4eb2f5] shrink-0">
          PLATE {project.id}
          {!project.image && (
            <span className="text-slate-300 font-medium"> · SCHEMATIC</span>
          )}
        </span>
        {project.image && (
          <span className="font-mono text-[9px] text-slate-100 truncate">
            {project.domainLabel}
          </span>
        )}
        <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-white shrink-0">
          {project.year}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {project.image ? (
          href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} — ${project.typeLabel}`}
              className="relative block h-full w-full"
            >
              <Image
                src={project.image}
                alt={`${project.title} — ${project.typeLabel} ${forWord} ${project.client}`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover grayscale-[28%] contrast-[1.03] transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.02]"
              />
            </a>
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} — ${project.typeLabel} ${forWord} ${project.client}`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover grayscale-[28%] contrast-[1.03] transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.02]"
            />
          )
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          >
            <Preview />
          </div>
        )}

        {hoverBadge && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 bg-[#0b1623] text-[#7cc4fa] border border-[#4eb2f5]/70 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] opacity-0 translate-y-1.5 transition-all duration-250 ease-out group-hover:opacity-100 group-hover:translate-y-0"
          >
            {hoverBadge}
          </span>
        )}
      </div>
    </div>
  );
}
