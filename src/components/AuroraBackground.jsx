import React from "react";

// Adapted from 21st.dev aurora background concept:
// https://github.com/serafimcloud/21st (apps/web/components/ui/aurora-background.tsx)
export default function AuroraBackground({ children }) {
  return (
    <div className="aurora-shell">
      <div className="aurora-layer" aria-hidden="true" />
      <div className="aurora-content">{children}</div>
    </div>
  );
}

