interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-12">
      <h1 className="text-midnight mb-4">{title}</h1>
      {subtitle && (
        <p className="text-xl text-midnight/70 font-light max-w-2xl">{subtitle}</p>
      )}
    </header>
  );
}
