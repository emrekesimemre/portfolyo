import {
  ArrowLeftRight,
  BookOpen,
  Check,
  FileText,
  Leaf,
  MapPin,
  Send,
  Signal,
  Sparkles,
  Wifi,
  GraduationCap,
} from "lucide-react";

// TODO: Gerçek ekran görüntüsü eklenebilir. Bunlar yalnızca şematik çizimler.
export function ProjectArt({ id, name }: { id: string; name: string }) {
  return (
    <div className={"preview " + id} aria-hidden="true">
      <div className="drawing">
        {id === "daxap" && (
          <>
            {[BookOpen, GraduationCap].map((Icon, i) => (
              <div className={"browser mock pane" + i} key={i}>
                <div className="chrome">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="lesson">
                  <Icon />
                  <div className="lines" />
                  <div className="progress" />
                </div>
                <Check className="tick" />
              </div>
            ))}
            <div className="sync-link" />
            <div className="sync-icon">
              <ArrowLeftRight />
            </div>
          </>
        )}
        {id === "mentor" && (
          <>
            <div className="report mock">
              <FileText />
              <b>PDF</b>
              <div className="lines" />
              <div className="lines" />
            </div>
            <div className="chart mock">
              <Sparkles />
              <div className="lines" />
              <svg viewBox="0 0 180 76">
                <path
                  d="M1 66Q17 63 30 47T56 44T84 34T114 24T144 14T176 6V76H1Z"
                  fill="#ffeddf"
                />
                <path
                  d="M1 66Q17 63 30 47T56 44T84 34T114 24T144 14T176 6"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="3"
                />
                <circle
                  cx="144"
                  cy="14"
                  r="5"
                  fill="white"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
            </div>
          </>
        )}
        {id === "bay" && (
          <div className="editorial mock">
            <Leaf />
            <em>{name}</em>
            <svg viewBox="0 0 300 100" preserveAspectRatio="none">
              <path d="M0 0Q70 80 170 36T300 22V100H0Z" fill="#b1c3a7" />
              <path d="M300 6Q177 79 102 60T0 50V100H300Z" fill="#65866f" />
              <path d="M0 100Q50 38 148 72T300 60V100Z" fill="#365b4c" />
            </svg>
          </div>
        )}
        {id === "vip" && (
          <>
            <div className="bubble mock">
              <div className="lines" />
            </div>
            <div className="bubble reply mock">
              <div className="lines" />
              <Send />
            </div>
            <div className="typing mock">
              <i />
              <i />
              <i />
            </div>
          </>
        )}
        {id === "pin" && (
          <>
            <svg className="path" viewBox="0 0 400 210">
              <path
                d="M37 150C114 220 240 94 158 82S134 210 274 134S304 28 365 54"
                fill="none"
                stroke="#3176d9"
                strokeDasharray="6 6"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <circle
                cx="37"
                cy="150"
                r="8"
                fill="#3176d9"
                stroke="white"
                strokeWidth="3"
              />
            </svg>
            <MapPin className="pin-icon" />
            <div className="pin-label mock">{name}</div>
          </>
        )}
        {id === "hijyen" && (
          <div className="phone mock">
            <Signal />
            <Wifi />
            <div className="dial" />
            <div className="lines" />
          </div>
        )}
      </div>
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" lang="en">
      {items.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
