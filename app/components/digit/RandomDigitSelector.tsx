"use client";

import { useEffect } from "react";
import { Button } from "@/app/components/ui/Button";
import { useDigitStore } from "@/app/stores/digitStore";
import { getDigits } from "@/app/services/digitService";

export function RandomDigitSelector() {
  const digits = useDigitStore((state) => state.digits);
  const selectedDigitId = useDigitStore((state) => state.selectedDigitId);
  const isLoading = useDigitStore((state) => state.isLoading);
  const error = useDigitStore((state) => state.error);
  const setDigits = useDigitStore((state) => state.setDigits);
  const setSelectedDigit = useDigitStore((state) => state.setSelectedDigit);
  const setLoading = useDigitStore((state) => state.setLoading);
  const setError = useDigitStore((state) => state.setError);

  useEffect(() => {
    setLoading(true);
    getDigits()
      .then((loaded) => {
        setDigits(loaded);
        if (loaded.length > 0 && selectedDigitId === null) {
          setSelectedDigit(loaded[0].id);
        }
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [setDigits, setSelectedDigit, setLoading, setError, selectedDigitId]);

  function selectRandomDigit() {
    if (!digits.length) return;
    const randomIndex = Math.floor(Math.random() * digits.length);
    setSelectedDigit(digits[randomIndex].id);
  }

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={selectRandomDigit} disabled={isLoading || !digits.length}>
        {isLoading ? "Loading digits…" : "Get Random Digit"}
      </Button>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
