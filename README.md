# Network Protocol Visualizer

A clean animated networking study app for visualizing common protocols.

## Features

- Select networking topics:
  - TCP handshake
  - DNS lookup
  - HTTP request
  - OSPF
  - EIGRP
  - ARP
  - DHCP
- SVG animated client-server and router diagrams
- Simple step explanations
- Exam-style answer
- Short quiz with feedback
- Dark/light mode
- Responsive layout

## Run Locally

```bash
npm install
npm run dev
```

## Test

```bash
npm test
```

Checks the lesson data in `src/protocols.js`: every protocol has valid steps, packet directions and a quiz whose answer exists.

## Build

```bash
npm run build
```

## Tech Stack

- React
- Vite
- SVG/CSS animations
- Lucide React
- Vitest (unit tests)
