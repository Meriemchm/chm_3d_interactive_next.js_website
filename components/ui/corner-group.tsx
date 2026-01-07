import React from "react";
import Corner from "./corner";

export const CornerGroup = () => {
  return (
    <div className="pointer-events-none absolute inset-0">
      <Corner className="absolute top-0 left-0 -rotate-90" />
      <Corner className="absolute top-0 right-0 -rotate-360" />
      <Corner className="absolute bottom-0 left-0 rotate-180" />
      <Corner className="absolute bottom-0 right-0 rotate-90" />
    </div>
  );
};
