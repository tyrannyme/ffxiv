import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import type { GuideScene, SceneMark, SceneShape } from "./types";
import "./arena.css";

const point = (x: number, y: number, r: number, angle: number) => {
  const turn = (angle * Math.PI) / 180;
  return `${(x + r * Math.sin(turn)).toFixed(2)} ${(y - r * Math.cos(turn)).toFixed(2)}`;
};

const ringPath = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;

function outline(shape: SceneShape): string {
  switch (shape.shape) {
    case "all":
      return "M0 0H100V100H0z";
    case "circle":
      return ringPath(shape.x, shape.y, shape.r);
    case "ring":
      return ringPath(shape.x, shape.y, shape.r) + ringPath(shape.x, shape.y, shape.inner);
    case "rect":
      return `M${shape.x} ${shape.y}h${shape.w}v${shape.h}h${-shape.w}z`;
    case "cone":
      return `M${shape.x} ${shape.y}L${point(shape.x, shape.y, shape.r, shape.angle - shape.width / 2)}A${shape.r} ${shape.r} 0 ${shape.width > 180 ? 1 : 0} 1 ${point(shape.x, shape.y, shape.r, shape.angle + shape.width / 2)}z`;
    default:
      return `M${shape.points.map((corner) => corner.join(" ")).join("L")}z`;
  }
}

const Shapes = ({
  className,
  shapes,
}: Readonly<{ className: string; shapes?: readonly SceneShape[] }>) =>
  shapes?.map((shape) => (
    <path className={className} d={outline(shape)} fillRule="evenodd" key={outline(shape)} />
  ));

function Mark({ mark }: Readonly<{ mark: SceneMark }>) {
  const { facing, kind, label, tone, x, y } = mark;
  const name = label ?? (kind === "you" ? "You" : undefined);
  if (kind === "wall")
    return (
      <g className="arena-wall">
        <path d={`M18 ${y - 6}H82V${y + 6}H18z`} />
        <text x={x} y={y + 1.9}>
          {label}
        </text>
      </g>
    );
  const size = { boss: 8, you: 4.2, tank: 4.2, ally: 3.2, thing: 5.5 }[kind];
  return (
    <g className={cn("arena-mark", `arena-${kind}`, tone && "arena-mark-danger")}>
      {kind === "thing" && !tone ? (
        <rect height={size * 2} width={size * 2} x={x - size} y={y - size} />
      ) : (
        <circle cx={x} cy={y} r={size} />
      )}
      {kind === "boss" ? <circle className="arena-boss-core" cx={x} cy={y} r={2.4} /> : null}
      {facing === undefined ? null : (
        <path
          d={`M${x - 2.6} ${y - 5}L${x} ${y - 9}L${x + 2.6} ${y - 5}z`}
          transform={`rotate(${facing} ${x} ${y})`}
        />
      )}
      {name ? (
        <text x={x} y={kind === "boss" || kind === "thing" ? y - size - 2.4 : y + size + 5.6}>
          {name}
        </text>
      ) : null}
    </g>
  );
}

/** The floor from above, the way the game marks it: orange is about to hurt, and blue is you. */
export function Arena({
  castKey,
  className,
  scene,
  style,
}: Readonly<{ castKey?: string; className?: string; scene?: GuideScene; style?: CSSProperties }>) {
  const floor = scene?.floor ?? "round";
  const path = scene?.path;
  const end = path?.at(-1);
  const before = path?.at(-2);
  const angle =
    end && before ? (Math.atan2(end[0] - before[0], before[1] - end[1]) * 180) / Math.PI : 0;
  return (
    <svg
      aria-label={scene ? `Picture of the floor. ${scene.note}` : undefined}
      aria-hidden={scene ? undefined : true}
      className={cn("arena", `arena-floor-${floor}`, className)}
      role={scene ? "img" : undefined}
      style={style}
      viewBox="0 0 100 100"
    >
      <defs>
        <clipPath id={`arena-clip-${floor}`}>
          {floor === "hall" ? (
            <path d="M22 4H78V98H22z" />
          ) : (
            <circle cx="50" cy="50" r={floor === "round" ? 46 : 50} />
          )}
        </clipPath>
      </defs>
      <g clipPath={`url(#arena-clip-${floor})`}>
        <path className="arena-ground" d="M0 0H100V100H0z" />
        {floor === "hall" ? (
          <path className="arena-lines" d="M22 27H78M22 50H78M22 73H78M50 4V98" />
        ) : (
          <path
            className="arena-lines"
            d={`${ringPath(50, 50, 15)}${ringPath(50, 50, 31)}M50 0V100M0 50H100`}
          />
        )}
        <Shapes className="arena-soft" shapes={scene?.soft} />
        <Shapes className="arena-danger" shapes={scene?.danger} />
        <g className="arena-filling" key={castKey}>
          <Shapes className="arena-danger-fill" shapes={scene?.danger} />
        </g>
        <Shapes className="arena-safe" shapes={scene?.safe} />
      </g>
      {floor === "round" ? <circle className="arena-edge" cx="50" cy="50" r="46" /> : null}
      {floor === "hall" ? <path className="arena-edge" d="M22 4V98H78V4" /> : null}
      {path && end ? (
        <g className="arena-path">
          <path d={`M${path.map((corner) => corner.join(" ")).join("L")}`} />
          {scene.marks.some(
            (mark) => mark.kind === "you" && mark.x === end[0] && mark.y === end[1],
          ) ? null : (
            <path
              className="arena-arrow"
              d={`M${end[0] - 4} ${end[1] + 1}L${end[0]} ${end[1] - 6}L${end[0] + 4} ${end[1] + 1}z`}
              transform={`rotate(${angle} ${end[0]} ${end[1]})`}
            />
          )}
        </g>
      ) : null}
      {scene?.marks.map((mark) => (
        <Mark key={`${mark.kind}${mark.x},${mark.y}`} mark={mark} />
      ))}
    </svg>
  );
}
