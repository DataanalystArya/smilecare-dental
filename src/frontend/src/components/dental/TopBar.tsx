import { Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div
      className="py-2 px-6 flex items-center justify-center gap-6 text-xs"
      style={{
        background: "#1d1d1f",
        color: "rgba(255,255,255,0.8)",
      }}
    >
      <a
        href="tel:+15551234567"
        className="flex items-center gap-1.5 hover:text-white transition-colors"
        data-ocid="topbar.phone.link"
      >
        <Phone size={11} />
        <span>(555) 123-4567</span>
      </a>
      <span style={{ color: "rgba(255,255,255,0.3)" }}>•</span>
      <span>123 Main St, Springfield, IL</span>
    </div>
  );
}
