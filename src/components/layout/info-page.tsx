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
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-brand-gradient" />
        {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">{children}</div>
    </Container>
  );
}
