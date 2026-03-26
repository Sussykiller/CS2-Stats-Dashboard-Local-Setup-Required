# CS2 Stats Dashboard

A local personal dashboard for Counter-Strike 2 that pulls live stats and inventory data directly from Steam. No third-party services, no data leaving your machine.

![Dashboard preview](preview.png)

## Features

- K/D ratio, headshot %, win rate, total wins, total kills, accuracy
- Top maps by wins
- Top weapons by kills with accuracy per weapon
- Full inventory with wear, StatTrak detection, Steam Market prices, and total estimated value
- Inventory sorted by price (most expensive first)

## Requirements

- [Node.js](https://nodejs.org) (LTS version)
- A Steam account with CS2
- Steam profile, game details, and inventory set to **Public**
- A free Steam Web API key
- Your SteamID64

## Setup

**1. Get a Steam API key**

Go to [steamcommunity.com/dev/apikey](https://steamcommunity.com/dev/apikey), log in, and register with `localhost` as the domain. You'll get your key instantly.

**2. Find your SteamID64**

Go to [steamid.io](https://steamid.io) and enter your Steam profile URL.

**3. Set your Steam profile to public**

In Steam go to your profile → Edit Profile → Privacy Settings and set Game Details and Inventory to Public.

**4. Run the server**

Open a terminal in the project folder and run:

```bash
node server.js
```

**5. Open the dashboard**

Go to [http://localhost:3000](http://localhost:3000) in your browser, enter your Steam API key and SteamID64, and hit Load Stats.

## Notes

- The local server is required because Steam's API blocks direct browser requests (CORS). Your credentials never leave your machine.
- Inventory prices are fetched one by one from the Steam Market with a delay to avoid rate limiting — this is normal and expected.
- Steam's API only provides lifetime stats, not per-match history.

## License

MIT
