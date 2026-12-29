"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group";

export type StatusFilterOption = {
  value: string;
  label: string;
  count?: number;
};

type StatusFilterProps = {
  label: string;
  options: StatusFilterOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function StatusFilter({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
}: StatusFilterProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? internal;
  return (
    <ToggleGroup
      type="single"
      variant="chip"
      spacing={1.5}
      className="flex-wrap"
      aria-label={label}
      value={current}
      onValueChange={(next) => {
        if (!next) return;
        setInternal(next);
        onValueChange?.(next);
      }}
    >
      {options.map((option) => (
        <ToggleGroupItem key={option.value} value={option.value}>
          {option.count === undefined
            ? option.label
            : `${option.label} (${option.count})`}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
