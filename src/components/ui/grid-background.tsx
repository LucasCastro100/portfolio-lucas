/**
 * Fundo de placa de circuito: máscara de solda verde com uma grade de pads
 * muito sutil e grão. Sem brilhos coloridos — o destaque fica no conteúdo.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, rgba(237,235,224,0.09) 1px, transparent 1.4px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: "url(/noise.svg)", backgroundSize: "180px 180px" }}
      />
    </div>
  );
}
