"use client";
import { useState } from "react";

export default function CopyButton({ text }) {
  const [label, setLabel] = useState("Copy");
  const flash = (t) => { setLabel(t); setTimeout(() => setLabel("Copy"), 1400); };
  return (
    <button
      className="copy"
      onClick={() => {
        try { navigator.clipboard.writeText(text).then(() => flash("Copied"), () => flash("Select it")); }
        catch { flash("Select it"); }
      }}
    >
      {label}
    </button>
  );
}
