import Scaled from "./Scaled";
import Screen from "./Screens";

// A browser frame around an illustrative UI sketch, or around a real screenshot when one is provided.
export default function Frame({
  slug,
  view = 0,
  screenshot,
  label = "Illustrative sketch",
  className = "",
  flat = false,
}: {
  slug: string;
  view?: number;
  screenshot?: string;
  label?: string;
  className?: string;
  flat?: boolean;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink/10 bg-paper ${flat ? "" : "shadow-lift"} ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-ivory px-3">
        <i className="h-2 w-2 rounded-full bg-rose" />
        <i className="h-2 w-2 rounded-full bg-peach" />
        <i className="h-2 w-2 rounded-full bg-sage" />
        <span className="ml-3 truncate rounded-full bg-paper px-3 py-0.5 text-[10px] text-mute">{screenshot ? "Screenshot" : label}</span>
      </div>
      {screenshot ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={screenshot} alt="" className="block w-full" />
      ) : (
        <Scaled>
          <Screen slug={slug} view={view} />
        </Scaled>
      )}
    </div>
  );
}
