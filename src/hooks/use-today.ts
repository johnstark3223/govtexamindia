import { useEffect, useState } from "react";

/** Today's date in the visitor's timezone; null until the page is interactive, so SSR output matches. */
export function useToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    setToday(new Date());
  }, []);
  return today;
}
