<img src="assets/project-os-app-icon.png" width="72" height="72" alt="Project OS icon">

# Bento Sync

**A second life for an old iPad.**

I built Bento Sync around a 2011 iPad 2 and a question I kept asking whenever I switched projects: *Where did I leave off?*

The iPad still had a good screen and a browser. That was enough for the job I had in mind. I wanted to set it on my desk, glance over at my projects, and know which one needed my attention without reopening a dozen conversations.

## One card per project

The dashboard, called **Project OS**, gives each project a color and a place on the screen. Each synced card shows completed milestones, open issues, and one next action. Tap a card to see what changed, which decisions are final, and what's still up in the air.

For a photo exhibit, the card might say *Choose the twelve prints for the show.* That's the line I want to see on my desk. The reasoning behind it is one tap away.

## Built for Safari on iOS 9

The biggest design decision was to let the server do the work. Safari receives a complete HTML page with built-in styles. Links open projects, a form handles sign-in, and two independent columns let cards of different heights sit close together. The interface uses system fonts and needs no browser JavaScript, CSS Grid, or App Store download.

The layout was designed for a 1024 × 768 landscape screen and adapts to portrait orientation. It needs a network connection and cookies.

| Device | Compatibility |
| --- | --- |
| iPad 2 Wi-Fi (A1395, 2011) | Original test device. Version 0.4 worked in Safari on iOS 9. The current v0.11 build hasn't been retested on that device. |
| iPad (3rd generation) and iPad mini (1st generation) running iOS 9 | Designed for the same browser capabilities. Neither model has been tested. |

Apple's [iPad model guide](https://support.apple.com/en-us/108043) and [iOS 9 release announcement](https://www.apple.com/newsroom/2015/09/09iOS-9-Available-as-a-Free-Update-for-iPhone-iPad-iPod-touch-Users-September-16/) cover hardware identification and OS eligibility. On older devices, check that Safari can open your deployment over HTTPS before relying on it.

## How updates reach the iPad

1. An authorized ChatGPT workflow summarizes a project and sends the update through the Model Context Protocol (MCP).
2. A Cloudflare Worker validates the update and saves a separate JSON file for each project in Cloudflare R2.
3. Tap **Refresh** on the iPad to read the latest saved updates. The dashboard can change without a new deployment.

The iPad is a read-only display. Refresh retrieves saved information. It doesn't start a new AI summary. A recurring update schedule is configured separately from this repository.

## Try the sample projects

This repository contains the Project OS v0.11 source, five fictional sample projects, design assets, and [development notes in French](docs/). The dashboard itself is in French. Live project updates, credentials, and the original deployment ID are excluded.

The examples include a hiking journal, a community garden newsletter, a photo exhibit, a walking club, and a short film. To try the sync workflow, start with the [sample project update](docs/snapshot-example.md) for Atlas. Use a separate bucket for your own data.

### Run the checks

With Node.js 24 and Bash, run the following from the repository root. No package installation is required.

```sh
npm test
cp .openai/hosting.example.json .openai/hosting.json
npm run build
npm run validate
```

The tests use in-memory storage and temporary test credentials. They exercise sign-in, project isolation, MCP permissions, and refresh behavior. They don't emulate Safari.

### Deployment notes

- Replace the placeholder in the local hosting manifest with your own Sites project ID before building for deployment. Bind an R2 bucket as `BUCKET`.
- Configure `PROJECT_OS_PASSWORD_SHA256` (the lowercase SHA-256 hex digest of the six-digit viewing PIN) and `PROJECT_OS_SESSION_KEY` (an independent secret) in the hosting environment.
- For MCP, set `PROJECT_OS_MCP_OWNER_EMAIL` and optionally `PROJECT_OS_MCP_OWNER_USER_ID`. The [Worker](worker/index.js) relies on Sites to authenticate requests and supply verified identity headers. Keep `/mcp` behind that trusted gateway.
- Leave `PROJECT_OS_UPDATE_TOKEN` unset unless you need the legacy Atlas update route. See the [sync notes](docs/mcp-sync-v05.md) and [dashboard design](docs/focus-dashboard-v011.md) for details.

## License

Bento Sync is available under the [MIT License](LICENSE).
