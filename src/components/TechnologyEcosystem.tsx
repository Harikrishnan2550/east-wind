"use client";

import InteractivePortfolioSection, { PortfolioItem, toneStyles } from "@/components/InteractivePortfolioSection";

const products: PortfolioItem[] = [
  {
    id: "mimes",
    name: "MIMES",
    category: "Wireless IIoT Platform",
    imageTone: "blue",
    overview: [
      "MIMES connects field instruments, gas detectors, pressure devices, and remote assets through an intrinsically safe wireless architecture built for industrial environments.",
      "The platform helps operators reduce cabling, shorten commissioning cycles, and maintain visibility across hazardous areas where conventional wired infrastructure is expensive or disruptive.",
      "With long-life field devices and secure telemetry, MIMES supports real-time monitoring for critical safety, production, and maintenance workflows."
    ],
    features: ["Long Battery Life", "ATEX Certified", "Wireless Monitoring", "Secure Telemetry"],
    applications: ["Oil & Gas", "Offshore", "Utilities", "Industrial Facilities"],
    benefits: [
      { value: "90%", label: "Less Cabling" },
      { value: "10 Yr", label: "Battery Design" },
      { value: "24/7", label: "Field Visibility" }
    ]
  },
  {
    id: "xshielder",
    name: "XSHIELDER",
    category: "Industrial Cybersecurity",
    imageTone: "steel",
    overview: [
      "XSHIELDER protects operational technology environments with security controls designed for SCADA, DCS, substations, and critical industrial networks.",
      "It gives operators a practical path to stronger segmentation, controlled data movement, and threat visibility without interrupting the reliability demands of plant operations."
    ],
    features: ["OT Network Defense", "Protocol Inspection", "Boundary Isolation", "Compliance Ready"],
    applications: ["Oil & Gas", "Utilities", "Defense", "Industrial Facilities"],
    benefits: [
      { value: "Zero", label: "Trust Boundaries" },
      { value: "Real-Time", label: "Threat Visibility" },
      { value: "Lower", label: "Operational Risk" }
    ]
  },
  {
    id: "tridiagonal",
    name: "TRIDIAGONAL",
    category: "Predictive Analytics",
    imageTone: "green",
    overview: [
      "TRIDIAGONAL turns industrial signals into early warnings for equipment health, process instability, and maintenance risk.",
      "The analytics layer combines operating data, vibration profiles, pressure changes, and machine behavior to help teams act before faults become shutdowns.",
      "It is suited for plants that need clearer diagnostics, smarter maintenance planning, and higher uptime from existing assets."
    ],
    features: ["Predictive Analytics", "Anomaly Detection", "Asset Health Models", "Maintenance Planning"],
    applications: ["Oil & Gas", "Utilities", "Industrial Facilities", "Offshore"],
    benefits: [
      { value: "42%", label: "Maintenance Savings" },
      { value: "Early", label: "Fault Detection" },
      { value: "Higher", label: "Asset Uptime" }
    ]
  },
  {
    id: "one-seven",
    name: "ONE SEVEN",
    category: "Fire Suppression Technology",
    imageTone: "red",
    overview: [
      "ONE SEVEN compressed air foam systems deliver high-efficiency fire suppression for industrial, municipal, offshore, and emergency response environments.",
      "The technology produces a stable foam blanket with strong heat absorption, helping teams control hazards faster while reducing water use and collateral damage."
    ],
    features: ["Water Efficient", "Rapid Knockdown", "Foam Proportioning", "Vehicle Integration"],
    applications: ["Offshore", "Defense", "Industrial Facilities", "Oil & Gas"],
    benefits: [
      { value: "90%", label: "Water Reduction" },
      { value: "Fast", label: "Fire Control" },
      { value: "Lower", label: "Response Load" }
    ]
  },
  {
    id: "nardi",
    name: "NARDI",
    category: "Gas Systems",
    imageTone: "amber",
    overview: [
      "NARDI supports compressed air, breathing air, and gas handling requirements for industrial safety and emergency operations.",
      "Its compressor and storage systems are engineered for dependable service in demanding facilities where clean air supply and pressure stability matter."
    ],
    features: ["High Pressure Systems", "Breathing Air Support", "Moisture Filtration", "Industrial Reliability"],
    applications: ["Defense", "Industrial Facilities", "Offshore", "Utilities"],
    benefits: [
      { value: "350", label: "Bar Capability" },
      { value: "Clean", label: "Air Supply" },
      { value: "Ready", label: "Emergency Support" }
    ]
  },
  {
    id: "tgr-solutions",
    name: "TGR SOLUTIONS",
    category: "Infrastructure Monitoring",
    imageTone: "slate",
    overview: [
      "TGR SOLUTIONS monitors the condition of critical infrastructure through sensors and diagnostics for structural movement, acoustic events, and vibration signatures.",
      "The solution helps operators detect degradation in pipelines, foundations, storage assets, and civil infrastructure before small changes become major failures."
    ],
    features: ["Structural Sensing", "Wireless Monitoring", "Vibration Analysis", "Risk Alerts"],
    applications: ["Utilities", "Oil & Gas", "Defense", "Industrial Facilities"],
    benefits: [
      { value: "Real-Time", label: "Monitoring" },
      { value: "Early", label: "Damage Alerts" },
      { value: "Better", label: "Asset Decisions" }
    ]
  }
];

function getEcosystemProductImage(id: string): string {
  switch (id) {
    case "mimes":
      return "/products/gas-detector.png";
    case "xshielder":
      return "/products/xshielder-phone.png";
    case "tridiagonal":
      return "/products/pressure-transmitter.png";
    case "one-seven":
      return "/products/default-fire-fighting-rescue.png";
    case "nardi":
      return "/products/default-respiratory-protection.png";
    case "tgr-solutions":
      return "/products/wireless-converter.png";
    default:
      return "/products/default-explosion-proof-products.png";
  }
}

export default function TechnologyEcosystem() {
  const handleRequestQuote = (item: PortfolioItem) => {
    const contactSection = document.getElementById("contact-us") || document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      const footerContact = document.querySelector("footer");
      if (footerContact) {
        footerContact.scrollIntoView({ behavior: "smooth" });
      } else {
        alert(`Quote requested for ${item.name}. Our engineering team will contact you shortly.`);
      }
    }
  };

  const handleTalkToExpert = (item: PortfolioItem) => {
    const contactSection = document.getElementById("contact-us") || document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      const footerContact = document.querySelector("footer");
      if (footerContact) {
        footerContact.scrollIntoView({ behavior: "smooth" });
      } else {
        alert(`Connecting you with a technical expert for ${item.name}.`);
      }
    }
  };

  return (
    <InteractivePortfolioSection
      sectionId="ecosystem"
      sectionLabel="Technology Portfolio"
      sectionTitle="Technology Portfolio"
      sectionDesc="Explore the technologies powering our industrial intelligence, safety, mobility, and infrastructure solutions."
      items={products}
      backgroundColor="#F8FAFC"
      cta1Label="Request Quote"
      cta1OnClick={handleRequestQuote}
      cta2Label="Talk To Expert"
      cta2OnClick={handleTalkToExpert}
      renderVisual={(item) => {
        const tone = toneStyles[item.imageTone] || toneStyles.blue;
        return (
          <div className="product-visual min-h-[350px] max-sm:min-h-[280px] rounded-[24px] border border-slate-200/80 bg-slate-950 mb-8.5 relative overflow-hidden flex flex-col justify-between p-8 max-sm:p-6 shadow-md">
            {/* Ambient background glow */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[80px] opacity-[0.16] pointer-events-none transition-all duration-700"
              style={{ backgroundColor: tone.base }}
            />
            
            {/* High-tech tech grid overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

            {/* Top Bar Info */}
            <div className="relative z-10 flex justify-between items-center w-full">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-md">
                {item.name} Core Hardware
              </span>
              <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: tone.base }} />
            </div>

            {/* Floating Product Image Visual */}
            <div className="relative z-10 flex-grow flex items-center justify-center my-4">
              <img 
                src={getEcosystemProductImage(item.id)} 
                alt={item.name} 
                className="max-h-[200px] object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:scale-105 pointer-events-none select-none"
              />
            </div>

            {/* Bottom Specifications Bar */}
            <div className="relative z-10 w-full pt-4 border-t border-white/5 flex flex-wrap gap-2">
              {item.features.slice(0, 3).map((feat) => (
                <span key={feat} className="text-[9px] font-bold uppercase tracking-wider text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                  {feat}
                </span>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
