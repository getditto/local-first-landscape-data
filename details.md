# Ditto

Ditto is an edge sync platform and an offline-first document database. Apps can capture and query data offline and share updates with nearby devices. When they can reach Ditto Server, apps can also sync across sites and exchange data with existing systems on premises or in the cloud.

## Offline-first applications

The Ditto Edge SDK embeds a document database in the app, so it can read and write data locally even when disconnected. Developers can query the local database with [Ditto Query Language (DQL)](https://docs.ditto.live/dql/dql), observe changes, and use [sync subscriptions](https://docs.ditto.live/sdk/latest/sync/syncing-data) to select which documents to receive. Ditto replicates document deltas, including field-level changes for maps, and uses CRDTs to merge concurrent edits.

## Device-to-device and server sync

Supported native SDKs discover nearby devices and form a mesh over Bluetooth LE, peer-to-peer Wi-Fi, or LAN, depending on the platform. Apps on that mesh can share updates without internet access or a central server. See the [SDK compatibility guides](https://docs.ditto.live/sdk/latest/compatibility/compatibility) for transport support by platform.

The browser SDK syncs with Ditto Server over WebSockets and keeps local data in memory for the [browser session](https://docs.ditto.live/sdk/latest/install-guides/js#data-storage-model).

## Connect to existing systems

Ditto Server syncs data across sites and provides authentication, fleet monitoring, and backend integration. Teams can run Ditto Server on their own infrastructure or use the managed [Ditto Cloud Platform](https://docs.ditto.live/cloud/overview). The MongoDB Connector, Kafka-based change data capture, and HTTP Data API connect Ditto data with existing systems. [Ditto Edge Server](https://docs.ditto.live/edge-server/overview), available in preview, can provide a local API at a site and sync with Ditto Server when connectivity is available.

## Get started

- [SDK quickstarts](https://docs.ditto.live/sdk/latest/quickstarts/quickstarts-landing)
- [Ditto Edge Sync Platform](https://www.ditto.com/platform/edge-sync)
- [Ditto on GitHub](https://github.com/getditto)
