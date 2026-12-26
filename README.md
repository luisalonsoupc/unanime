# Unanime

Unanime is a real-time multiplayer word-association game. A game creator chooses Spanish, English, or Catalan and 1–20 rounds (Spanish is the default). Players join with a six-character room code, then each round everyone submits up to eight different words for the same randomly selected topic.

Games can optionally set a per-round writing limit in seconds (60 by default); the server ends the round when it expires, and scores only submitted words and words written in saved drafts. With the optional submission-order bonus enabled, timely submissions rank ahead of drafts saved at the deadline, while drafts saved at the same deadline do not rank ahead of one another. Each player earns one extra point for every matching player who submitted later. Words are normalized to uppercase A–Z with accents and punctuation removed. Round results show each player's words and points, and the live ranking accumulates scores across rounds.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm start
```

Open <http://localhost:3000> in multiple devices or browser windows. Players can enter their name and select an available waiting game from the live list, or join with its six-character room code. The game creator starts a round after at least two players have joined and everyone is online. Each room is held in server memory, so active games are lost when the service restarts or redeploys.

Run the focused game-rule tests with:

```sh
npm test
```

## Deploy on Render

1. Push this folder to a GitHub repository.
2. In Render, choose **New + → Blueprint**, then connect the repository.
3. Render reads `render.yaml`, installs dependencies, and starts the web service. The included health check uses `/healthz`.

The included Blueprint uses Render's free web-service plan. Free instances may spin down after inactivity; because rooms are in memory, a spin-down ends games in progress.
