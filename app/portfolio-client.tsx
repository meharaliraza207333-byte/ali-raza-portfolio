"use client";

import { useEffect, useRef } from "react";

export default function PortfolioClient({ markup }: { markup: string }) {
  const scriptLoaded = useRef(false);

  useEffect(() => {
    if (scriptLoaded.current) return;

    const script = document.createElement("script");
    script.src = "/Assets/JS/script.js";
    script.async = false;
    script.onload = () => {
      scriptLoaded.current = true;
    };
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
