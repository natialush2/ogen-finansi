// Icon set from the design system: 2.6 stroke, round, coin dot. Paths copied from design-system/icons/.
import type { SVGProps } from "react";

export const ICON_PATHS = {
  "book": "<path d=\"M28 14c-5-4-12-5-18-4v32c6-1 13 0 18 4 5-4 12-5 18-4V10c-6-1-13 0-18 4z\"/><path d=\"M28 14v32\"/><circle cx=\"38\" cy=\"24\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "business": "<rect x=\"8\" y=\"20\" width=\"40\" height=\"28\" rx=\"4\"/><path d=\"M20 20v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6\"/><circle cx=\"28\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "call": "<path d=\"M14 9h8l4 10-5 4a24 24 0 0 0 12 12l4-5 10 4v8a4 4 0 0 1-4 4C24 46 10 32 10 13a4 4 0 0 1 4-4z\"/><circle cx=\"40\" cy=\"14\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "cashflow": "<path d=\"M10 20h30l-6-6M46 36H16l6 6\"/><circle cx=\"28\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "documents": "<path d=\"M14 8h20l10 10v30H14z\"/><path d=\"M34 8v10h10M20 28h16M20 36h10\"/><circle cx=\"38\" cy=\"40\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "family": "<path d=\"M8 26 28 10l20 16\"/><path d=\"M13 22v24h30V22\"/><circle cx=\"28\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "financing": "<path d=\"M8 46h40\"/><path d=\"M12 38l10-10 8 6 14-16\"/><circle cx=\"44\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "goal": "<path d=\"M14 48V8\"/><path d=\"M14 10h26l-5 8 5 8H14\"/><circle cx=\"14\" cy=\"48\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "goldflow": "<rect x=\"8\" y=\"10\" width=\"40\" height=\"30\" rx=\"4\"/><path d=\"M20 48h16M14 32l8-8 6 5 10-10\"/><circle cx=\"38\" cy=\"19\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "lecture": "<rect x=\"8\" y=\"10\" width=\"40\" height=\"26\" rx=\"3\"/><path d=\"M22 46l6-10 6 10\"/><circle cx=\"28\" cy=\"23\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "meeting": "<rect x=\"9\" y=\"12\" width=\"38\" height=\"34\" rx=\"4\"/><path d=\"M9 22h38M19 8v8M37 8v8\"/><circle cx=\"28\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
  "privacy": "<path d=\"M28 8l16 6v12c0 10-7 18-16 22-9-4-16-12-16-22V14z\"/><circle cx=\"28\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/>",
} as const;
export type IconName = keyof typeof ICON_PATHS;

export function Icon({ name, size = 40, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth={2.6}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"
      // doctor-ok: security.inner-html - ICON_PATHS are constants copied from design-system/icons, never user input
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] }} {...rest} />
  );
}
