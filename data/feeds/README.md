# Partner feeds

Save the export each partner gives you as `usedcars.csv` / `usedcars.json` and `autotrader.csv` / `autotrader.json`, then:

    node scripts/import-feed.mjs
    npm run seed

Then restart the dev server (or rebuild and redeploy): new photo hosts are only allowed after a restart.

Only use files the partner supplied under the affiliate agreement. Do not fill them by scraping the partner's website.

UsedCars.com's own column names (`listing_id`, `listing_url`, `price_usd`, `city`, `dealer_fees` and so on) are read as they are.

| Column | Required | Notes |
|---|---|---|
| id | yes | Partner's stock or advert id. Keeps the page URL stable between imports. |
| url | yes | Your affiliate tracking link for this car (https). |
| year, make, model | yes | |
| price | yes | Whole number. usedcars is read as USD, autotrader as GBP. |
| trim, mileage (miles), body, fuel, transmission, drivetrain, color | no | British terms (Petrol, Saloon, Estate) are converted. |
| description | no | Partner's text, plain or HTML. |
| images | no | https addresses separated by `\|`. JSON feeds may use an array. |

A car that disappears from a partner's file is marked SOLD on the next seed. Do not put seller names, phone numbers or number plates in the feed.
