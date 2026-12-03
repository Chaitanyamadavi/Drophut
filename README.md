# DropHut

DropHut sends files and short text messages directly between browsers. Open it on both devices, share a six-digit code, and start the transfer. Files travel over WebRTC without a server upload or cloud storage, and neither device needs an account.

**[Open DropHut](https://drophut0.onrender.com/)**

## Send a file

1. On the sending device, select **Send Files**, add your files, and click **Create Pipe**.
2. On the receiving device, select **Receive Files**, enter the six-digit code, and join the pipe.
3. Start the transfer on the sender. Keep both browsers open until the receiver finishes.

## How it works

```mermaid
flowchart LR
  Sender["Sender browser"] <-->|"WebRTC DataChannel"| Receiver["Receiver browser"]
  Sender <-->|"WebSocket signaling"| Server["Node.js signaling server"]
  Receiver <-->|"WebSocket signaling"| Server
```

The signaling server pairs browsers using the pipe code and exchanges WebRTC connection details. Once the DataChannel opens, the sender streams files in 16 KiB chunks and pauses when the browser's send buffer fills. The receiver acknowledges saved batches, giving both sides a checkpoint from which to resume.

### Transfer recovery

The server holds a disconnected participant's place for 90 seconds by default. The receiver saves checkpoints in IndexedDB. If the sender reloads, reselect the original file to resume. A signaling server restart clears active pipes because their state is held in memory.

### Network requirements

DropHut uses STUN to find a direct path. Some networks require a TURN relay, which the current deployment does not provide, so a valid code can still fail to connect.

### Usage counters

The public counters use anonymous browser IDs and completed transfer IDs to deduplicate reports. The file total includes a one-time estimate of 1,000 earlier transfers. Statistics are stored separately from the in-memory pipe sessions, so a stats outage leaves transfers available.

## Run locally

Use Node.js 22.13+ within the 22.x release line, or Node.js 24 LTS.

```sh
git clone https://github.com/Chaitanyamadavi/Drophut.git
cd Drophut
npm ci
npm run dev
```

In a second terminal, run this from the repository root to start signaling with local SQLite statistics.

```sh
STATS_DB_PATH=./drophut-stats.sqlite node server/server.js
```

Open the Vite URL in two tabs and send a small file between them. The frontend connects to `ws://localhost:8080` in development. Leave out `STATS_DB_PATH` if you only need signaling.

## Deploy

Build the frontend with `npm run build` and serve `dist/` over HTTPS. Run the backend as a Node.js web service with `node server/server.js`. Deploy compatible frontend and backend versions together so both sides use the same signaling and resume protocol.

### Environment variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SIGNALING_URL` | Frontend build | Public WebSocket address, such as `wss://your-backend.example.com`. |
| `VITE_STATS_URL` | Frontend build | Optional HTTP origin for stats. Defaults to the HTTP equivalent of the signaling address. |
| `PORT` | Backend | Listen port. Defaults to `8080`. |
| `PIPE_RECONNECT_MS` | Backend | Reconnect window in milliseconds. Defaults to `90000`. |
| `DATABASE_URL` | Backend | Postgres connection URI for persistent statistics. Takes precedence over SQLite. |
| `SUPABASE_DB_CA` | Backend | PEM CA certificate for verified TLS when the database requires a private CA. |
| `STATS_DB_PATH` | Backend | SQLite file path when running without Postgres. Use a persistent disk and a single backend instance. |
| `STATS_VISITORS_SINCE` | Backend | Visitor counter's start date in `YYYY-MM-DD` format. |

### Supabase setup

Apply the [Postgres migration](server/migrations/postgres/001-homepage-stats.sql) in the SQL Editor. Use the Session pooler URI on port `5432` as `DATABASE_URL`. Percent-encode special characters in the password and omit the URI's `sslmode` parameter so the backend can apply its TLS configuration. Keep database credentials in the backend environment.

### Verify the stats endpoint

```sh
curl -fsS http://localhost:8080/api/stats
```

A fresh database returns a file total of 1,000 and a visitor total of zero before any browser visits. For a deployed backend, use its HTTPS origin.

## Tests

```sh
npm run build
npm test
```

`npm test` covers signaling recovery, SQLite counters, and Postgres outage handling. To also run the live Postgres integration test, set `TEST_POSTGRES_URL` to a fresh, disposable database named `drophut_test` or `drophut_test_<suffix>`. The test writes sample records to that database.

To test disconnect and reload recovery end to end with Chrome installed, run `node tests/browser-recovery.mjs`. Set `CHROME_BIN` if the Chrome executable has a different name.
