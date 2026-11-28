import { Action } from "@/components/ui";
import { SiteChrome } from "@/components/site-chrome";
export default function NotFound() {
  return (
    <SiteChrome>
      <section id="top" className="shell section min-h-[65svh]">
        <p className="eyebrow">404 / Not found</p>
        <h1>This path ends here.</h1>
        <p className="my-6">There’s more to explore from the homepage.</p>
        <Action href="/" primary>
          Back to home
        </Action>
      </section>
    </SiteChrome>
  );
}
