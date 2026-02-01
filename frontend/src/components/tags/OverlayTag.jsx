export default function OverlayTag({ type, label }) {
    // Station-type tags (red)
    if (type === "station") {
      return (
        <span className="inline-flex items-center gap-2 bg-[#DA291C] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {label}
        </span>
      );
    }
  
    // Audience-type tags (color-coded)
    if (label === "Residential") {
      return (
        <span className="inline-flex items-center gap-2 text-[#1B5E20] bg-[#E8F5E9] px-3 py-1 rounded-full shadow-sm text-xs font-semibold">
          Residential
        </span>
      );
    }
  
    if (label === "Business") {
      return (
        <span className="inline-flex items-center gap-2 text-[#0D47A1] bg-[#E3F2FD] px-3 py-1 rounded-full shadow-sm text-xs font-semibold">
          Business
        </span>
      );
    }
  
    // Shopping (default)
    return (
      <span className="inline-flex items-center gap-2 text-[#6A1B9A] bg-[#F3E5F5] px-3 py-1 rounded-full shadow-sm text-xs font-semibold">
        Shopping
      </span>
    );
  }
  