import { useState, useCallback } from "react";

function hexToRgb(hex) {
  const result = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : { r: 0, g: 0, b: 0 };
}

function getContrastColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#1a1a2e" : "#ffffff";
}

function Color() {
  const [color, setColor] = useState("#3b82f6");
  const [copied, setCopied] = useState(false);

  const rgb = hexToRgb(color);
  const textColor = getContrastColor(color);
  const hexDisplay = color.toUpperCase();

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(hexDisplay).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [hexDisplay]);

  return (
    <div className="wrapper">
      <div className="card">
        <h1 className="title">Color Picker</h1>

        <div className="color-swatch" style={{ backgroundColor: color }}>
          <span className="swatch-label" style={{ color: textColor }}>
            {hexDisplay}
          </span>
        </div>

        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">HEX</span>
            <span className="info-value">{hexDisplay}</span>
          </div>
          <div className="info-item">
            <span className="info-label">RGB</span>
            <span className="info-value">{rgb.r}, {rgb.g}, {rgb.b}</span>
          </div>
        </div>

        <div className="controls">
          <input
            type="color"
            className="color-input"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <button
            className={`copy-btn${copied ? " copied" : ""}`}
            onClick={handleCopy}
          >
            {copied ? "Copied!" : "Copy HEX"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Color;