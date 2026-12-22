/**
 * Fundo de editor: colunas de código do dia a dia (Next.js, Laravel, Docker,
 * Python) rolando devagar, bem apagadas, com um brilho neon no topo.
 */
type Token = [text: string, kind?: "k" | "s" | "f" | "c" | "t"];

const snippets: Token[][][] = [
  [
    [["export default ", "k"], ["async function ", "k"], ["ProjectPage", "f"], ["({ params }) {"]],
    [["  const ", "k"], ["{ slug } = "], ["await ", "k"], ["params;"]],
    [["  const ", "k"], ["project = projects."], ["find", "f"], ["(p => p.slug === slug);"]],
    [["  if ", "k"], ["(!project) "], ["notFound", "f"], ["();"]],
    [["  return ", "k"], ["<"], ["CaseStudy", "t"], [" project={project} />;"]],
    [["}"]],
    [[""]],
    [["// cadastro em paralelo, um navegador por aluno", "c"]],
    [["with ", "k"], ["ThreadPoolExecutor", "t"], ["(max_workers=4) "], ["as ", "k"], ["pool:"]],
    [["    pool."], ["map", "f"], ["(register, alunos)"]],
  ],
  [
    [["Route", "t"], ["::"], ["middleware", "f"], ["(["], ["'auth'", "s"], [", "], ["'system:financeiro'", "s"], ["])"]],
    [["    ->"], ["group", "f"], ["("], ["function ", "k"], ["() {"]],
    [["        Route", "t"], ["::"], ["get", "f"], ["("], ["'/lancamentos'", "s"], [", "], ["Index", "t"], ["::"], ["class", "k"], [");"]],
    [["    });"]],
    [[""]],
    [["services:", "k"]],
    [["  app:", "f"]],
    [["    build: ", "k"], [".", "s"]],
    [["    ports: ", "k"], ["[\"3000:3000\"]", "s"]],
    [["    restart: ", "k"], ["unless-stopped", "s"]],
  ],
  [
    [["const ", "k"], ["{ data } = "], ["useQuery", "f"], ["({"]],
    [["  queryKey: ["], ["'agenda'", "s"], [", range],"]],
    [["  queryFn: () => "], ["api", "f"], [".get("], ["'/events'", "s"], [", { range }),"]],
    [["});"]],
    [[""]],
    [["$ ", "c"], ["pnpm build && docker compose up -d", "s"]],
    [["✓ Compiled successfully", "c"]],
    [[""]],
    [["await ", "k"], ["stripe.subscriptions."], ["create", "f"], ["({ customer, items });"]],
  ],
];

const color: Record<string, string> = {
  k: "text-neon-2/70",
  s: "text-neon-3/60",
  f: "text-neon/70",
  c: "text-muted/50",
  t: "text-foreground/70",
};

function Column({ lines, className }: { lines: Token[][]; className?: string }) {
  const block = (
    <div className="pb-16">
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre">
          <span className="mr-5 inline-block w-5 text-right text-muted/30">{i + 1}</span>
          {line.map(([text, kind], j) => (
            <span key={j} className={kind ? color[kind] : "text-foreground/40"}>
              {text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <div className={className}>
      <div className="animate-code-scroll">
        {block}
        {block}
        {block}
        {block}
      </div>
    </div>
  );
}

export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div
        className="absolute inset-0 grid grid-cols-1 gap-16 px-8 font-mono text-[13px] leading-7 opacity-[0.16] md:grid-cols-2 xl:grid-cols-3"
        style={{
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 10%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 10%, transparent 75%)",
        }}
      >
        <Column lines={snippets[0]} />
        <Column lines={snippets[1]} className="hidden pt-40 md:block [&>div]:[animation-duration:70s]" />
        <Column lines={snippets[2]} className="hidden pt-20 xl:block [&>div]:[animation-duration:55s]" />
      </div>
      <div className="absolute -top-64 left-1/2 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-neon/10 blur-[140px]" />
      <div className="absolute -top-40 right-0 h-80 w-[30rem] rounded-full bg-neon-2/8 blur-[140px]" />
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: "url(/noise.svg)", backgroundSize: "180px 180px" }}
      />
    </div>
  );
}
