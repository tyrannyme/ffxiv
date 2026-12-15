import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { GamePicture } from "./game-picture";
import { Arena } from "./arena";
import { FitText } from "./fit-text";
import { Bosses, Flip, briefTitle, RoleLine, TimeLeft, useCastStyle, WalkThrough } from "./frame";
import type { Mechanic } from "./glance";
import "./sign.css";
import type { Fight } from "./use-fight";

/** The whole screen is one sign. It floods with colour while the boss casts, so the screen itself is the cast bar. */
export function Sign({ fight }: Readonly<{ fight: Fight }>) {
  return fight.stage === "fight" ? <SignUp fight={fight} /> : <Poster fight={fight} />;
}

function SignUp({ fight }: Readonly<{ fight: Fight }>) {
  const { cast, hot, label, main, next } = fight;
  const castStyle = useCastStyle(cast);
  return (
    <main className={cn("sign", main.scene && "sign-with-picture")}>
      {hot ? <div className="sign-flood" key={cast?.key ?? main.id} style={castStyle} /> : null}
      <p className="sign-label">{label}</p>
      <p className="sign-see">{main.see}</p>
      <FitText className="sign-do" max={420}>
        {main.do}
      </FitText>
      {main.scene ? <Arena className="sign-picture" scene={main.scene} /> : null}
      {hot ? null : (
        <p className="sign-say">
          {main.say} {main.unsure ? <Unsure /> : null}
        </p>
      )}
      <div className="sign-foot">
        {next ? (
          <button className="sign-next" onClick={() => fight.show(next.id)} type="button">
            <span>{fight.nextLabel}</span> {next.do}
          </button>
        ) : null}
        <Flip fight={fight} />
      </div>
    </main>
  );
}

function Poster({ fight }: Readonly<{ fight: Fight }>) {
  const { brief, onTheWay } = fight;
  return (
    <main className="poster">
      <GamePicture className="poster-picture" src={`/game/duty/${fight.duty.cfcId}.png`} />
      <header>
        <p>
          <span translate="no">{fight.duty.name}</span>
          <TimeLeft now={fight.now} />
        </p>
        <h1 style={{ "--letters": fight.bossName.length } as CSSProperties} translate="no">
          {fight.bossName}
        </h1>
      </header>
      <Bosses fight={fight} />
      <div className="poster-words">
        {fight.guide.checkedOn || fight.stage === "cleared" ? null : (
          <p className="rd-unsure poster-unchecked">
            Nobody has checked this guide yet. Some of it can be wrong.
          </p>
        )}
        {onTheWay.map((mechanic) => (
          <Line key={mechanic.id} mechanic={mechanic} quiet />
        ))}
        {brief.main.length > 0 ? <h2>{briefTitle(fight)}</h2> : null}
        {brief.main.map((mechanic) => (
          <Line key={mechanic.id} mechanic={mechanic} />
        ))}
        {brief.mine.length > 0 ? (
          <>
            <h2>
              <RoleLine fight={fight} />
            </h2>
            {brief.mine.map((mechanic) => (
              <Line key={mechanic.id} mechanic={mechanic} />
            ))}
          </>
        ) : null}
        <WalkThrough fight={fight} />
      </div>
    </main>
  );
}

const Line = ({ mechanic, quiet }: Readonly<{ mechanic: Mechanic; quiet?: boolean }>) => (
  <p className={cn("poster-line", quiet && "poster-line-quiet")}>
    <strong>{mechanic.do}</strong>{" "}
    <span>
      {mechanic.see} {mechanic.unsure ? <Unsure /> : null}
    </span>
  </p>
);

const Unsure = () => <em className="rd-unsure">Found on one page only.</em>;
