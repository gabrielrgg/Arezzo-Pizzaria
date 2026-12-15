import { useId } from "react";
import forno from "@/assets/forno-pietro.webp.asset.json";
import montada from "@/assets/preparo-montada.webp.asset.json";
import assada from "@/assets/pizza-assada.webp.asset.json";

/** All coordinates share the photograph's 1000 × 731 space. */
export function OvenScene({ still }: { still?: "entrada" | "dentro" | "saida" }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={still ? "relative aspect-[2/1]" : "oven-scene absolute inset-0 opacity-0"} data-testid="oven-scene">
      <svg
        className="oven-camera h-full w-full overflow-hidden"
        viewBox={still ? "373 125 480 240" : "0 0 1000 731"}
        role="img"
        aria-label="Pizza entrando no forno Pietro e saindo assada"
      >
        <defs>
          <clipPath id={id+"pietro-mouth"}>
            <path d="M0 292 L432 235 L679 202 L1000 159 L1000 731 L0 731 Z" />
          </clipPath>
          <clipPath id={id+"pietro-full-frame"}>
            <rect width="1000" height="731" />
          </clipPath>
          <clipPath id={id+"pietro-exit-frame"}>
            <rect x="210" y="173" width="345" height="125" rx="8" />
          </clipPath>
          <clipPath id={id+"pietro-lip"}>
            <path d="M432 237 L589 274 L807 238 L807 247 L590 286 L590 313 L431 275 Z M590 276 L670 266 L670 259 L894 230 L894 250 L667 300 L591 287 Z" />
          </clipPath>
          <radialGradient id={id+"pietro-heat"}>
            <stop stopColor="#f4a442" stopOpacity=".55" />
            <stop offset="1" stopColor="#f4a442" stopOpacity="0" />
          </radialGradient>
          <filter id={id+"pizza-contact"}>
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <g data-exit-clip={`url(#${id}pietro-exit-frame)`} className="oven-frame" clipPath={`url(#${id}pietro-full-frame)`}>
          <g className="oven-angle" transform="translate(0 0) scale(1 1)">
            <image href={forno.url} width="1000" height="731" />
            <ellipse
              className="oven-heat"
              cx="555"
              cy="211"
              rx="109"
              ry="12"
              transform="rotate(-7.5 555 211)"
              fill={`url(#${id}pietro-heat)`}
              opacity={still === "dentro" ? ".75" : "0"}
            />
            <svg x="0" y="0" width="1000" height="731" aria-hidden="true"><defs><clipPath id={id+"belt-surface"}><path d="M434 235 671 204 800 239 589 271Z"/></clipPath></defs><g clipPath={`url(#${id}belt-surface)`}><path className="oven-mesh" d="M412 226l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48m-165 -52l190 48" stroke="#ecdcc7" opacity=".16" fill="none"/></g></svg>
            <g clipPath={`url(#${id}pietro-mouth)`}>
              <svg
                className="oven-disc"
                data-testid="oven-disc"
                x="575"
                y="220"
                width="164"
                height="47"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                overflow="visible"
              >
                <ellipse
                  cx="50"
                  cy="60"
                  rx="44"
                  ry="32"
                  fill="black"
                  opacity=".5"
                  filter={`url(#${id}pizza-contact)`}
                />
                <image
                  className="oven-raw"
                  visibility={still && still !== "entrada" ? "hidden" : "visible"}
                  href={montada.url}
                  width="100"
                  height="100"
                />
                <image
                  className="oven-baked"
                  href={assada.url}
                  width="100"
                  height="100"
                  visibility={still === "saida" ? "visible" : "hidden"}
                />
              </svg>
            </g>
            <image href={forno.url} width="1000" height="731" clipPath={`url(#${id}pietro-lip)`} />
            <g
              transform="translate(55 0)"
              className="oven-vapor"
              opacity="0"
              fill="none"
              stroke="#fff3dc"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M570 236 Q552 219 568 201 Q581 185 568 169" />
              <path d="M610 236 Q594 215 610 196 Q625 180 612 158" />
              <path d="M650 243 Q634 222 647 207 Q662 190 650 178" />
            </g>
          </g>
        </g>
      </svg>
      {!still && <><p className="oven-shot absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-cream/15 bg-ink/80 px-4 py-2 text-xs uppercase tracking-widest text-cream/70">
        Entrada · sobre a esteira
      </p>
      <p className="oven-exit-shot absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cream/15 bg-ink/80 px-4 py-2 text-xs uppercase tracking-widest text-cream/70 opacity-0">
        Plano fechado · saída
      </p></>}
    </div>
  );
}
