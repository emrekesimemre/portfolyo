import Image from "next/image";
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  Video,
  GraduationCap,
} from "lucide-react";

export function ProjectArt({
  id,
  detail = false,
}: {
  id: string;
  detail?: boolean;
}) {
  if (id === "mentor" || id === "bay" || id === "hijyen") {
    const extension = detail ? ".jpg" : ".webp";
    return (
      <div className={"preview site-preview " + id} aria-hidden="true">
        <Image
          className="site-desktop"
          src={"/projects/" + id + extension}
          alt=""
          width={1280}
          height={820}
        />
        <Image
          className="site-mobile"
          src={"/projects/" + id + "-mobile" + extension}
          alt=""
          width={390}
          height={844}
        />
      </div>
    );
  }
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
        {id === "vip" && (
          <>
            <div className="bubble mock">
              <div className="lines" />
            </div>
            <div className="bubble reply mock">
              <div className="lines" />
              <Video />
            </div>
            <div className="typing mock">
              <i />
              <i />
              <i />
            </div>
          </>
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
