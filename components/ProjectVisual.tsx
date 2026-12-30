import Image from "next/image";
import type { FeaturedProject } from "@/lib/content";

export default function ProjectVisual({
  visual,
  large = false,
}: {
  visual: FeaturedProject["visual"];
  large?: boolean;
}) {
  if (visual.kind === "voice") {
    return (
      <div className="project-art voice-art">
        <Image
          src="/projects/voice-khata-briefing.webp"
          alt="Voice Khata design for the daily spoken summary"
          className="voice-screen voice-screen-back"
          width={390}
          height={874}
        />
        <Image
          src="/projects/voice-khata-home.webp"
          alt="Voice Khata home screen design with a microphone and sample shop balances"
          className="voice-screen voice-screen-front"
          width={390}
          height={874}
          loading={large ? "eager" : undefined}
          fetchPriority={large ? "high" : undefined}
        />
      </div>
    );
  }

  if (visual.kind === "dubloop") {
    return (
      <div className="project-art dubloop-art">
        <Image
          src="/projects/dubloop-studio.webp"
          alt="DubLoop Studio system-health dashboard in offline demonstration mode"
          className="dubloop-studio"
          width={1024}
          height={824}
          loading={large ? "eager" : undefined}
        />
        <Image
          src="/projects/dubloop-play.webp"
          alt="DubLoop Play mobile feed showing a sample trivia game"
          className="dubloop-play"
          width={474}
          height={1024}
          loading={large ? "eager" : undefined}
          fetchPriority={large ? "high" : undefined}
        />
      </div>
    );
  }

  if (visual.kind === "results") {
    return (
      <div className="project-art results-art">
        <p className="eyebrow">{visual.label}</p>
        <dl>
          {visual.metrics.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className={`project-art image-art${visual.framed ? " screenshot-art" : ""}`}>
      {visual.framed ? (
        <Image
          src={visual.source}
          alt={visual.alt}
          width={1440}
          height={684}
          fetchPriority={large ? "high" : undefined}
        />
      ) : (
        <Image
          src={visual.source}
          alt={visual.alt}
          fill
          sizes={large ? "(max-width: 1300px) 94vw, 1240px" : "(max-width: 740px) 90vw, 600px"}
          fetchPriority={large ? "high" : undefined}
        />
      )}
    </div>
  );
}
