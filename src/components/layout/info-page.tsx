import { Container } from "@/components/ui/container";

export function InfoPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="py-14">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{title}</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">{children}</div>
    </Container>
  );
}
