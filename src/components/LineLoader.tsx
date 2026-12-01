import { site } from "@/content/site";

// Static markup for the first-visit Line loader. Animated by BOOT_SCRIPT (src/lib/boot.ts); hidden unless <html data-boot>.
export default function LineLoader() {
  return (
    <div id="om-boot" aria-hidden="true" suppressHydrationWarning>
      <div className="ob-cover ob-top" suppressHydrationWarning />
      <div className="ob-cover ob-bot" suppressHydrationWarning />
      <i className="ob-ln ob-a" suppressHydrationWarning />
      <i className="ob-ln ob-b" suppressHydrationWarning />
      <div className="ob-nw" suppressHydrationWarning>
        <span className="ob-nm" suppressHydrationWarning>
          {site.name}
        </span>
      </div>
    </div>
  );
}