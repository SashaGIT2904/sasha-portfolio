import type { ReactNode } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-5 font-semibold transition-colors duration-200";

const variants = {
  primary: "bg-filament text-ink hover:bg-paper",
  secondary: "border border-wire text-paper hover:border-soft hover:bg-slab",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  external?: boolean;
  download?: boolean;
};

export function ButtonLink({ href, children, variant = "secondary", external, download }: Props) {
  return (
    <a
      href={href}
      download={download}
      className={`${base} ${variants[variant]}`}
      {...(external && { target: "_blank", rel: "noreferrer" })}
    >
      {children}
    </a>
  );
}

export function Stack({ items }: { items: string[] }) {
  return <p className="text-[0.9375rem] text-mute">{items.join(", ")}</p>;
}
