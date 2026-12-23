import { isPlaceholder } from "@/lib/site";

/** A phone or email link, or plain text while the value is still a placeholder. */
export function ContactLink({ kind, value }: { kind: "tel" | "mailto"; value: string }) {
  if (isPlaceholder(value)) return <span>{value}</span>;
  const target = kind === "tel" ? value.replace(/[^\d+]/g, "") : value;
  return (
    <a href={`${kind}:${target}`} className="hover:underline">
      {value}
    </a>
  );
}
