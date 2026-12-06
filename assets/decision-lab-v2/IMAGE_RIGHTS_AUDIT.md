# Decision Lab image source and rights audit

Audit date: 2026-12-07

## Finding

No image-source or license manifest is present in the repository for the Decision Lab image assets. The filenames, WebP files, and Git history do not establish who created each image or what reuse rights apply. The repository therefore cannot certify that the current images are free to reuse.

Pinterest is a discovery and saving platform; a Pin being publicly visible or downloadable does not grant permission to republish it. Treat any image whose original creator and license cannot be verified as **unverified**. User-provided files are also marked unverified unless ownership or permission is documented.

## Inventory

| Use | Files | Provenance status |
|---|---|---|
| Case 01 cover and scene images | `assets/decision-lab-v2/northriver/hero.webp`, `meeting.webp`, `diligence.webp`, `integration.webp`, `press.webp` | No source or license recorded |
| Cases 02–20 covers | `asteron-capacity.webp`, `voltedge-financing.webp`, `harborlane-peak.webp`, `verity-credibility.webp`, `stonebridge-refi.webp`, `meridian-run.webp`, `northstar-duration.webp`, `eastbridge-fx.webp`, `ardent-crossborder.webp`, `aurora-grid.webp`, `helixcare-capacity.webp`, `skybridge-fleet.webp`, `atlas-hub.webp`, `nimbus-growth.webp`, `crestline-lending.webp`, `redcanyon-mine.webp`, `horizontel-network.webp`, `valenforge-family.webp`, `novacura-pipeline.webp` | No source or license recorded; user has indicated that many existing images were found on Pinterest, but the specific Pin and original source for each file are not recorded |
| Cases 21–26 covers | `clo-waterfall.webp`, `convertible-clock.webp`, `leveraged-buyout.webp`, `project-finance-toll-road.webp`, `mortgage-securitization.webp`, `credit-basis-trade.webp` | Supplied in chat; original creator and reuse license not independently documented |
| Cases 27–29 covers | `debt-restructuring.webp`, `convertible-capital-stack.webp`, `private-credit-liquidity.webp` | Supplied in chat; original creator and reuse license not independently documented |

All paths above are under `assets/decision-lab-v2/`. “Unverified” is not a finding that a particular image infringes; it means the repository lacks evidence to confirm permission.

## Safer reuse record

Before retaining an image in a public or commercial release, record the original creator, source URL, exact license or written permission, required attribution, and any restrictions. If these cannot be verified, replace the image with artwork created for this project or an image with a clearly documented license. Keep the license text or permission record with the asset.
