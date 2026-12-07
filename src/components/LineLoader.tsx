import { site } from "@/content/site";

// Static markup for the first-visit curtain loader. Animated by BOOT_SCRIPT (src/lib/boot.ts); hidden unless <html data-boot>.
export default function LineLoader() {
  return (
    <div id="om-boot" aria-hidden="true" suppressHydrationWarning>
      <div className="ob-curtain" suppressHydrationWarning>
        <div className="ob-field" suppressHydrationWarning />
        <div className="ob-nm" suppressHydrationWarning>
          {site.name}
        </div>
        <div className="ob-curve" suppressHydrationWarning />
      </div>
    </div>
  );
}