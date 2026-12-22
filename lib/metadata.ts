// Společný základ náhledu při sdílení. Next.js objekt `openGraph` z layoutu a stránky
// neslučuje, ale celý nahrazuje — proto ho každá stránka skládá z tohoto základu.
export const openGraphBase = { siteName: "umbraskills", locale: "cs_CZ", type: "website" } as const;
