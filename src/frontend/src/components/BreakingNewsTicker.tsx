import { AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

interface BreakingNewsTickerProps {
  headlines: string[];
}

export function BreakingNewsTicker({ headlines }: BreakingNewsTickerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % headlines.length);
        setVisible(true);
      }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, [headlines.length]);

  if (!headlines.length) return null;

  return (
    <div
      className="bg-[#cc0000] text-white flex items-center overflow-hidden"
      style={{ minHeight: "36px" }}
    >
      {/* Breaking label */}
      <div className="flex items-center gap-1.5 bg-black px-3 py-1.5 shrink-0 h-full self-stretch">
        <AlertCircle size={13} className="text-[#cc0000]" />
        <span className="text-[#cc0000] font-bold text-xs tracking-widest uppercase whitespace-nowrap font-body">
          ব্রেকিং
        </span>
      </div>

      {/* Scrolling ticker */}
      <div className="flex-1 overflow-hidden relative px-4 py-1.5">
        <div
          className="font-bengali text-sm font-medium transition-opacity duration-400"
          style={{ opacity: visible ? 1 : 0 }}
          data-ocid="breaking.ticker"
        >
          <span className="mr-2 text-yellow-300">●</span>
          {headlines[currentIndex]}
        </div>
      </div>

      {/* Counter */}
      <div className="shrink-0 px-3 py-1.5 text-xs opacity-70 font-body">
        {currentIndex + 1}/{headlines.length}
      </div>
    </div>
  );
}
