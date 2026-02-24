"use client";

import { TemplateType, ColorTheme, colorThemes, useTemplateStore } from "@/lib/templateStore";
import { Check } from "lucide-react";

const templates: { id: TemplateType; name: string; description: string }[] = [
  { id: "classic", name: "Classic", description: "Traditional single-column" },
  { id: "modern", name: "Modern", description: "Two-column with sidebar" },
  { id: "minimal", name: "Minimal", description: "Clean, generous whitespace" },
];

// Template thumbnail sketches
function TemplateThumbnail({ type, color }: { type: TemplateType; color: string }) {
  if (type === "classic") {
    return (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect fill="white" width="120" height="160" />
        <rect x="20" y="20" width="80" height="8" fill={color} />
        <rect x="20" y="35" width="60" height="4" fill="#999" />
        <rect x="20" y="55" width="80" height="1" fill="#ccc" />
        <rect x="20" y="65" width="40" height="4" fill="#333" />
        <rect x="20" y="75" width="80" height="3" fill="#666" />
        <rect x="20" y="95" width="80" height="1" fill="#ccc" />
        <rect x="20" y="105" width="40" height="4" fill="#333" />
        <rect x="20" y="115" width="80" height="3" fill="#666" />
      </svg>
    );
  }

  if (type === "modern") {
    return (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect fill="white" width="120" height="160" />
        <rect x="0" y="0" width="40" height="160" fill={color} opacity="0.9" />
        <rect x="8" y="20" width="24" height="4" fill="white" />
        <rect x="8" y="30" width="20" height="2" fill="white" opacity="0.7" />
        <rect x="8" y="50" width="24" height="2" fill="white" opacity="0.5" />
        <rect x="8" y="60" width="16" height="2" fill="white" opacity="0.5" />
        <rect x="50" y="20" width="60" height="4" fill="#333" />
        <rect x="50" y="30" width="50" height="3" fill="#666" />
        <rect x="50" y="50" width="60" height="1" fill="#ccc" />
        <rect x="50" y="60" width="40" height="3" fill="#333" />
        <rect x="50" y="70" width="60" height="2" fill="#666" />
      </svg>
    );
  }

  // Minimal
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full">
      <rect fill="white" width="120" height="160" />
      <rect x="20" y="25" width="80" height="6" fill="#333" />
      <rect x="20" y="38" width="50" height="2" fill="#999" />
      <rect x="20" y="60" width="30" height="3" fill="#333" />
      <rect x="20" y="70" width="80" height="2" fill="#666" />
      <rect x="20" y="95" width="30" height="3" fill="#333" />
      <rect x="20" y="105" width="80" height="2" fill="#666" />
    </svg>
  );
}

export function TemplatePicker() {
  const { template, colorTheme, setTemplate, setColorTheme } = useTemplateStore();
  const currentColor = colorThemes[colorTheme].hex;

  return (
    <div className="space-y-6">
      {/* Template Thumbnails */}
      <div>
        <p className="text-sm font-medium text-[#111111] mb-3">Template</p>
        <div className="flex gap-3">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              className={`relative w-[120px] h-[160px] rounded-[6px] overflow-hidden border-2 transition-all ${
                template === t.id
                  ? "border-blue-500 ring-2 ring-blue-200"
                  : "border-[#E5E4E1] hover:border-[#999]"
              }`}
            >
              <TemplateThumbnail type={t.id} color={currentColor} />
              {template === t.id && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-white/95 py-1.5 px-2 text-center">
                <p className="text-xs font-medium text-[#111111]">{t.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Color Theme Picker */}
      <div>
        <p className="text-sm font-medium text-[#111111] mb-3">Accent Color</p>
        <div className="flex gap-3">
          {(Object.keys(colorThemes) as ColorTheme[]).map((color) => (
            <button
              key={color}
              onClick={() => setColorTheme(color)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                colorTheme === color
                  ? "border-[#111111] scale-110"
                  : "border-transparent hover:scale-105"
              }`}
              style={{ backgroundColor: colorThemes[color].hex }}
              title={colorThemes[color].name}
            >
              {colorTheme === color && (
                <Check className="w-5 h-5 text-white mx-auto" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
