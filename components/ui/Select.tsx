"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

type SelectProps = {
  id: string;
  name: string;
  value: string;
  options: string[];
  onValueChange: (value: string) => void;
  disabled?: boolean;
};

export default function Select({ id, name, value, options, onValueChange, disabled }: SelectProps) {
  return (
    <RadixSelect.Root name={name} value={value} onValueChange={onValueChange} disabled={disabled}>
      <RadixSelect.Trigger
        id={id}
        className="field group flex items-center justify-between gap-3 text-left data-[state=open]:border-accent"
      >
        <RadixSelect.Value />
        <RadixSelect.Icon>
          <ChevronDown
            aria-hidden="true"
            className="size-4 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180"
          />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>

      <RadixSelect.Portal>
        <RadixSelect.Content
          position="popper"
          sideOffset={8}
          className="select-content z-[70] max-h-[min(22rem,var(--radix-select-content-available-height))] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-line bg-paper text-ink shadow-[0_18px_40px_-16px_rgb(31_77_54/0.45)]"
        >
          <RadixSelect.Viewport className="p-1.5">
            {options.map((option) => (
              <RadixSelect.Item
                key={option}
                value={option}
                className="relative flex cursor-pointer items-center rounded-lg py-2.5 pr-3 pl-9 text-sm outline-none select-none data-[highlighted]:bg-brand data-[highlighted]:text-paper data-[state=checked]:font-medium"
              >
                <RadixSelect.ItemIndicator className="absolute left-3 inline-flex">
                  <Check aria-hidden="true" className="size-4 text-accent" />
                </RadixSelect.ItemIndicator>
                <RadixSelect.ItemText>{option}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
