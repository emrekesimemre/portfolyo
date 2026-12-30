import Image from "next/image";
import {
  Building2,
  MessagesSquare,
  ShieldCheck,
  Users,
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
  if (id !== "daxap" && id !== "vip") {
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
            <div className="portal-window mock">
              <div className="chrome">
                <i /><i /><i />
                <strong>Bloomlet</strong>
              </div>
              <div className="portal-grid">
                {[GraduationCap, Users, Building2, ShieldCheck].map((Icon, i) => (
                  <div key={i}>
                    <Icon />
                    <div className="lines" />
                  </div>
                ))}
              </div>
            </div>
            <div className="chat-window mock">
              <strong><MessagesSquare />Time4Kids</strong>
              <div className="lines" />
              <div className="lines" />
              <div className="lines" />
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
