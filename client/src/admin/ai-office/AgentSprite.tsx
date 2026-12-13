import { memo } from "react";
import type { AgentStatus, AvatarSpec } from "@shared/ai-office";

// An original, simple office character drawn in SVG. The origin (0, 0) is the point on the
// floor under the character. "sit" hides the legs (they are behind the desk); "walk" moves
// the legs. Status animations are CSS classes in ai-office.css, which turns them off when
// the visitor prefers reduced motion.

export type Pose = "sit" | "stand" | "walk";

interface FigureProps {
  avatar: AvatarSpec;
  shirt: string;
  pose: Pose;
  status: AgentStatus;
  paused?: boolean;
  /** Seated with the back to the viewer (back row of the meeting table). */
  back?: boolean;
}

const GREY = { skin: "#cbd5e1", hair: "#94a3b8", shirt: "#94a3b8", pants: "#64748b" };

export const AgentFigure = memo(function AgentFigure({ avatar, shirt, pose, status, paused, back }: FigureProps) {
  const off = status === "error" || status === "offline";
  const skin = off ? GREY.skin : avatar.skin;
  const hair = off ? GREY.hair : avatar.hair;
  const top = off ? GREY.shirt : avatar.shirt ?? shirt;
  const pants = off ? GREY.pants : "#334155";
  const seated = pose === "sit";
  const hip = seated ? -12 : -15;
  const shoulder = hip - 18;
  const headY = shoulder - 8;
  const active = !paused && !off;
  const bodyClass =
    !active ? "" : status === "working" ? "ao-type" : status === "meeting" ? "ao-talk" : status === "idle" ? "ao-breathe" : status === "thinking" ? "ao-think" : "";
  const raise = active && status === "awaiting_approval";

  return (
    <g opacity={paused ? 0.75 : 1}>
      <ellipse cx={0} cy={0} rx={11} ry={4.5} fill="rgba(15,23,42,0.18)" />
      {!seated && (
        <g>
          <rect x={-6} y={hip} width={5} height={-hip - 1} rx={2.4} fill={pants} className={pose === "walk" ? "ao-leg-a" : undefined} />
          <rect x={1} y={hip} width={5} height={-hip - 1} rx={2.4} fill={pants} className={pose === "walk" ? "ao-leg-b" : undefined} />
        </g>
      )}
      <g className={bodyClass}>
        {/* torso */}
        <rect x={-8.5} y={shoulder} width={17} height={hip - shoulder + 3} rx={7} fill={top} />
        {!back && <path d={`M-3 ${shoulder + 1} L0 ${shoulder + 4} L3 ${shoulder + 1}`} stroke="rgba(255,255,255,0.55)" strokeWidth={1.2} fill="none" />}
        {/* arms */}
        {seated && status === "working" && active ? (
          <g className="ao-hands">
            <path d={`M-7.5 ${shoulder + 4} Q-10 ${hip - 4} -5 ${hip + 1}`} stroke={top} strokeWidth={4.2} strokeLinecap="round" fill="none" />
            <path d={`M7.5 ${shoulder + 4} Q10 ${hip - 4} 5 ${hip + 1}`} stroke={top} strokeWidth={4.2} strokeLinecap="round" fill="none" />
            <circle cx={-5} cy={hip + 1.5} r={2.3} fill={skin} />
            <circle cx={5} cy={hip + 1.5} r={2.3} fill={skin} />
          </g>
        ) : (
          <g>
            <path d={`M-7.5 ${shoulder + 4} Q-10.5 ${hip - 6} -9 ${hip - 1}`} stroke={top} strokeWidth={4.2} strokeLinecap="round" fill="none" />
            <circle cx={-9} cy={hip} r={2.3} fill={skin} />
            {raise ? (
              <g className="ao-wave">
                <path d={`M7.5 ${shoulder + 3} L11 ${shoulder - 9}`} stroke={top} strokeWidth={4.2} strokeLinecap="round" />
                <circle cx={11.5} cy={shoulder - 11} r={2.5} fill={skin} />
              </g>
            ) : (
              <g>
                <path d={`M7.5 ${shoulder + 4} Q10.5 ${hip - 6} 9 ${hip - 1}`} stroke={top} strokeWidth={4.2} strokeLinecap="round" fill="none" />
                <circle cx={9} cy={hip} r={2.3} fill={skin} />
              </g>
            )}
          </g>
        )}
        {/* neck and head */}
        <rect x={-2.2} y={shoulder - 3} width={4.4} height={4} fill={skin} />
        <Head cx={0} cy={headY} skin={skin} hair={hair} style={avatar.hairStyle} back={back} />
      </g>
    </g>
  );
});

function Head({ cx, cy, skin, hair, style, back }: { cx: number; cy: number; skin: string; hair: string; style: AvatarSpec["hairStyle"]; back?: boolean }) {
  const r = 7.5;
  return (
    <g>
      {style === "long" && <path d={`M${cx - r - 0.5} ${cy - 1} Q${cx - r - 1} ${cy + 11} ${cx - 4} ${cy + 11} L${cx + 4} ${cy + 11} Q${cx + r + 1} ${cy + 11} ${cx + r + 0.5} ${cy - 1} Z`} fill={hair} />}
      {style === "bun" && <circle cx={cx} cy={cy - r - 2.5} r={3.6} fill={hair} />}
      <circle cx={cx} cy={cy} r={r} fill={skin} />
      {back ? (
        <circle cx={cx} cy={cy - 0.5} r={r} fill={hair} />
      ) : (
        <>
          {style === "short" && <path d={`M${cx - r} ${cy - 1} Q${cx - r} ${cy - r - 2} ${cx} ${cy - r - 1.5} Q${cx + r + 0.5} ${cy - r - 1.5} ${cx + r} ${cy - 1.5} Q${cx + 2} ${cy - 5} ${cx - r} ${cy - 1} Z`} fill={hair} />}
          {(style === "long" || style === "bun") && <path d={`M${cx - r - 0.3} ${cy + 1} Q${cx - r} ${cy - r - 2} ${cx} ${cy - r - 1} Q${cx + r} ${cy - r - 2} ${cx + r + 0.3} ${cy + 1} Q${cx + 3} ${cy - 4.5} ${cx} ${cy - 4} Q${cx - 3} ${cy - 4.5} ${cx - r - 0.3} ${cy + 1} Z`} fill={hair} />}
          {style === "curly" && (
            <g fill={hair}>
              {[-6, -3, 0, 3, 6].map((dx, i) => (
                <circle key={i} cx={cx + dx} cy={cy - r + 1 + Math.abs(dx) * 0.35} r={3.4} />
              ))}
            </g>
          )}
          {style === "bald" && <path d={`M${cx - r} ${cy + 1} q1 -4 2.5 -4 M${cx + r} ${cy + 1} q-1 -4 -2.5 -4`} stroke={hair} strokeWidth={2} fill="none" />}
          {/* face */}
          <circle cx={cx - 2.6} cy={cy + 0.8} r={0.95} fill="#1f2937" />
          <circle cx={cx + 2.6} cy={cy + 0.8} r={0.95} fill="#1f2937" />
          <path d={`M${cx - 1.8} ${cy + 3.6} Q${cx} ${cy + 4.8} ${cx + 1.8} ${cy + 3.6}`} stroke="#1f2937" strokeWidth={0.8} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/** Small status marks shown above the head: "!" for approval, a red dot for errors, a pause sign. */
export function StatusMark({ status, paused, y }: { status: AgentStatus; paused?: boolean; y: number }) {
  if (paused) {
    return (
      <g transform={`translate(13 ${y})`}>
        <circle r={6.5} fill="#64748b" />
        <rect x={-2.6} y={-3} width={1.8} height={6} fill="#fff" />
        <rect x={0.8} y={-3} width={1.8} height={6} fill="#fff" />
      </g>
    );
  }
  if (status === "awaiting_approval") {
    return (
      <g transform={`translate(15 ${y - 6})`} className="ao-bounce">
        <circle r={7} fill="#f97316" />
        <text y={3.6} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff" fontFamily="Inter, sans-serif">!</text>
      </g>
    );
  }
  if (status === "error") {
    return (
      <g transform={`translate(11 ${y})`}>
        <circle r={7} fill="rgba(239,68,68,0.25)" className="ao-pulse" />
        <circle r={4} fill="#ef4444" />
      </g>
    );
  }
  return null;
}
