"use client";

import { useEffect, useState } from "react";

/** Ano de referência usado no HTML pré-renderizado. */
const FALLBACK = 2026;

/**
 * O Next 16 recusa `new Date()` durante o prerender de um Client Component,
 * porque o valor congelaria no build. Lendo o ano só depois da montagem, o
 * HTML estático fica estável e o cliente corrige sozinho na virada do ano.
 */
export function Year() {
  const [year, setYear] = useState(FALLBACK);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
