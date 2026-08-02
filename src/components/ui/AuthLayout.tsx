export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">{children}</div>
      </div>
      <div className="relative hidden overflow-hidden bg-navy-500 lg:block">
        <div className="absolute inset-0 bg-ruled-paper opacity-30" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <blockquote className="font-display text-2xl font-semibold leading-snug">
            « Depuis que je suis les rapports après chaque cours, je sais exactement où en est
            mon fils. »
          </blockquote>
          <p className="mt-4 text-sm text-white/60">— Une maman utilisatrice de Fanni&apos;s Education</p>
        </div>
      </div>
    </div>
  );
}
