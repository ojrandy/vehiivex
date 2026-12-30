# 11 · Delivery tracking

Approved 2026-12-29. The ideas come from the Cargo Veltrix platform; the code is this repo's own.

## Principles
- Every line a customer sees was posted by staff. Nothing writes updates by itself.
- Between updates the marker may move by schedule. It is then labelled an estimate, never live GPS.
- The public page shows cities, a masked name and the goods. No email, address, price or internal note.

## Pages
| URL | What |
|---|---|
| `/track/` | Enter a tracking number |
| `/track/<number>/` | Status, arrival date, map, stages, updates. `noindex`, refreshes every 45 s |
| `/admin/shipments/` | List, search, status tabs, "no update in 3 days" |
| `/admin/shipments/new/` | From a paid order (`?order=`) or by hand |
| `/admin/shipments/<id>/` | Add update, history, route and customer, link, internal note |

## Rules
- Number: `VX` + 6 characters (no 0, O, 1, I). Wrong numbers are rate limited.
- Stages: Booked, Collected, At port, In transit, Arrived, Customs, Out for delivery, Delivered. At port, Arrived and Customs show for export (ports, sea or air) only. On hold, Delayed and Cancelled are banners at the stage reached.
- Status is always the newest update that was not removed. Removed updates are kept and marked.
- Estimate: only while Collected, In transit or Out for delivery, with an arrival date. It stops short of the end of the current leg until staff confirm the next point.
- Orders: a movement update dispatches a paid order; Delivered delivers it. Unpaid, deposit-only or unpriced-delivery orders refuse the update. "Delivered" or "Cancelled" on the order page is recorded on the shipment. Removing an update does not change the order back.

## Outside services (no keys)
| Service | Used for | When |
|---|---|---|
| Nominatim (OpenStreetMap) | Place to coordinates | When staff save |
| OSRM demo server | Road path | When staff save |
| Esri ArcGIS Online tiles | Ground (satellite) and street view | In the customer's browser |

If a lookup fails, staff type `Name @ lat, lng`. If routing fails, the line is straight. All three are free shared services with light-use rules: check Esri's terms for commercial use, and move to paid plans if traffic grows.

## Not included
Live GPS (driver's phone or hardware tracker), vessel tracking, documents, labels, SMS.
