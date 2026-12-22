<img src="assets/bento-sync-app-icon.png" width="72" height="72" alt="Bento Sync icon">

# Bento Sync

**A low-tech way to keep track of the projects you build with AI.**

**[Try the interactive demo](https://desmetmaxime.github.io/bento-sync-public/demo/)** · [Download the alpha](https://github.com/desmetmaxime/bento-sync-public/releases/tag/v0.11.0-alpha.1) · [Roadmap](docs/roadmap.md) · [MIT license](LICENSE)

Explore five fictional projects and simulate an update by tapping **Actualiser** (Refresh). No account, API key, or installation required.

![A black iPad 2 on an aluminum stand displaying four Bento Sync project cards in an artist’s studio](assets/demo/bento-sync-ipad-2.png)

*AI-generated illustration of Bento Sync on a 2011 iPad 2 with fictional projects.*

I kept losing track of decisions across AI chats. The original plan might be in one thread, feedback in another, and the decision to change course buried halfway down a third. Every time I switched projects, I had to piece the story back together.

So I gave my 2011 iPad 2 a new job. It still had a good screen and a working browser. Now I can glance at Bento Sync on my desk whenever I wonder, *Where did I leave off?*

The idea was to keep the iPad useful with as little software as possible on the device. ChatGPT prepares the updates, the server turns them into a simple web page, and Safari on iOS 9 displays it.

## One card per project

Bento Sync gives each project its own color. Each synced card shows completed milestones, open issues, and one next action. Tap a card to see what changed and which decisions are final.

[![Four project cards with milestones, open issues, and one next action each](assets/demo/bento-overview.png)](assets/demo/bento-dashboard.png)

*These illustrations recreate the French interface of Bento Sync v0.11 with fictional projects. The preview shows four cards. [View all five projects](assets/demo/bento-dashboard.png).*

<details>
<summary>Follow Atlas from a project card to a field test</summary>

Atlas is a hiking journal. Three of its six milestones are complete. The next step is to put the phone in airplane mode and check whether the route stays visible on the trail.

![Atlas project view with the offline test, progress, and two open issues](assets/demo/bento-project.png)

The prototype is ready. The team still needs to confirm access to the trail.

![Atlas summary showing what is done, what is in progress, and what needs attention](assets/demo/bento-brief.png)

The team chose one route and ten hikers for the first test. The map license still needs review.

![Atlas milestone timeline, confirmed decisions, outstanding issue, and dated source](assets/demo/bento-history.png)

</details>

<details>
<summary>View the iPad sign-in screen</summary>

The viewer enters a six-digit PIN. The iPad does not need a ChatGPT session.

![Private sign-in screen with a six-digit PIN field](assets/demo/bento-login.png)

</details>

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
3. Tap **Actualiser** (Refresh) on the iPad to read the latest saved updates. The dashboard can change without a new deployment.

The iPad is a read-only display. The refresh button retrieves saved information. It doesn't start a new AI summary. A recurring update schedule is configured separately from this repository.

## Try Bento Sync

This repository contains the source for Bento Sync v0.11, five fictional sample projects, [design assets](docs/brand.md), and [development notes in French](docs/). The dashboard itself is in French. Live project updates, credentials, and the original deployment ID are excluded.

The examples include a hiking journal, a community garden newsletter, a photo exhibit, a walking club, and a short film. To try the sync workflow, start with the [sample project update](docs/snapshot-example.md) for Atlas. Use a separate bucket for your own data.

### Try it locally without a cloud account

Clone the public repository, then generate and serve the same static demo. You need Node.js 24 and Python 3.

```sh
git clone https://github.com/desmetmaxime/bento-sync-public.git
cd bento-sync-public
node scripts/build-demo.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open [localhost:8080/demo/](http://localhost:8080/demo/) to explore the fictional projects. The demo simulates a saved update and does not connect to ChatGPT or R2.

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

Existing installations can keep their previous environment variables during migration. The Worker checks each `BENTO_SYNC_` setting first. After deploying this version, sign in again with your existing PIN. Project IDs, stored data, and MCP tool names are unchanged.

- Replace the placeholder in the local hosting manifest with your own Sites project ID before building for deployment. Bind an R2 bucket as `BUCKET`.
- Configure `BENTO_SYNC_PASSWORD_SHA256` (the lowercase SHA-256 hex digest of the six-digit viewing PIN) and `BENTO_SYNC_SESSION_KEY` (an independent secret) in the hosting environment.
- For MCP, set `BENTO_SYNC_MCP_OWNER_EMAIL` and optionally `BENTO_SYNC_MCP_OWNER_USER_ID`. The [Worker](worker/index.js) relies on Sites to authenticate requests and supply verified identity headers. Keep `/mcp` behind that trusted gateway.
- Leave `BENTO_SYNC_UPDATE_TOKEN` unset unless you need the legacy Atlas update route. See the [sync notes](docs/mcp-sync-v05.md) and [dashboard design](docs/focus-dashboard-v011.md) for details.

## Roadmap & feedback

See the [public roadmap](docs/roadmap.md) for easier setup, an English interface, configurable projects, and real-device testing. If you have an older iPad, [share your compatibility results](https://github.com/desmetmaxime/bento-sync-public/issues) with the model and OS version.

If Bento Sync is useful to you, consider **starring this repository** to follow the project.

## License

Bento Sync is available under the [MIT License](LICENSE).
