// @ts-check
import { LandscapeSchema } from '@localfirstfm/landscape-schema'

export const data = LandscapeSchema.make({
	Version: 1,
	Id: 'ditto',
	Name: 'Ditto',
	Description: 'Ditto is an edge sync platform and an offline-first document database. Apps can read and write locally, sync directly over a peer-to-peer mesh, and exchange data with existing systems on premises or in the cloud.',
	MaturityLevel: "Production-Ready",
	Website: 'https://www.ditto.com',
	GitHub: "https://github.com/getditto",
	GetStarted: 'https://docs.ditto.live/sdk/latest/quickstarts/quickstarts-landing',
	Deployment: ['Self-hosted', 'Hosted'],
	License: 'Proprietary',
	AppTarget: {
		Platform: {
			data: ['Browser', 'Node', 'iOS', 'Android', 'macOS', 'Linux', 'Windows'],
			comment: 'Supported OS versions, architectures, and transports vary by [SDK](https://docs.ditto.live/sdk/latest/compatibility/compatibility).',
		},
		LanguageSDK: {
			data: ['Swift', 'Kotlin', 'Java', 'Dart', 'JavaScript', 'TypeScript', 'C#', 'Rust', 'C++', 'Go', 'Python'],
			comment: 'JavaScript and TypeScript are supported in browsers, Node.js, and React Native.',
		},
		FrameworkIntegrations: {
			data: ['React Native', 'Flutter'],
			comment: 'Ditto ships SDKs for these frameworks. [Ditto Tools](https://docs.ditto.live/home/tools/ditto-developer-tools) offer diagnostic views for SwiftUI, Jetpack Compose, and .NET MAUI.',
		},
	},
	Networking: {
		Protocol: {
			data: ['WiFi LAN', 'Bluetooth', 'P2P WiFi', 'TCP', 'WebSockets'],
			comment: 'Native transports vary by SDK and platform. The browser SDK syncs over WebSockets.',
		},
		Topology: {
			data: 'P2P',
			comment: 'Supported native SDKs form a mesh. Apps can also use client-server sync with Ditto Server.',
		},
	},
	ServerSideData: {
		PersistenceMechanism: {
			data: ['Custom'],
			comment: 'Ditto Server has its own [distributed document store](https://docs.ditto.live/cloud/backend-architecture).',
		},
		DataModelParadigm: { data: 'Document' },
		ExistingDatabaseSupport: {
			data: 'MongoDB Connector and Kafka-based change data capture',
			comment: 'Ditto offers a [MongoDB Connector](https://docs.ditto.live/cloud/mongodb-connector) and [change data capture](https://docs.ditto.live/cloud/cdc) for Kafka-backed systems.',
		},
	},
	ClientSideData: {
		QueryAPI: { data: ['Async', 'Reactive queries'] },
		PersistenceMechanism: {
			data: ['SQLite'],
			comment: 'Native SDKs and Node.js persist data locally. The [browser SDK](https://docs.ditto.live/sdk/latest/install-guides/js#data-storage-model) keeps data in memory for the current session.',
		},
		PersistenceFeatures: {
			data: 'Indexes',
			comment: 'DQL also supports [transactions](https://docs.ditto.live/sdk/latest/crud/transactions).',
		},
		DataModel: { data: 'Document', comment: 'Use the SQL-like [Ditto Query Language (DQL)](https://docs.ditto.live/dql/dql) to query document collections.' },
		OfflineReads: {
			data: 'Full Support',
			comment: 'Queries run against local data. Browser data is available for the current session.',
		},
		OptimisticUpdates: {
			data: 'Yes',
			comment: 'Writes apply to the local database before syncing to other peers.',
		},
		OfflineWrites: {
			data: 'Local conflict resolution',
			comment: 'Apps can write locally while offline. Peers merge concurrent changes when they sync.',
		},
	},
	SynchronizationStrategy: {
		FullOrPartialReplication: {
			data: ['Full Replication', 'Partial Replication'],
			comment: 'A [sync subscription](https://docs.ditto.live/sdk/latest/sync/syncing-data) can select all documents in a collection or a matching subset, subject to authorization.',
		},
		ConflictHandling: {
			data: 'Automatic via CRDT',
			comment: 'Ditto merges concurrent edits using deterministic CRDT rules.',
		},
		WhereResolutionOccurs: {
			data: 'Client and server',
			comment: 'Each receiving peer merges changes locally, including Ditto Server when deployed.',
		},
		WhatGetsSynced: {
			data: {
				ClientToClient: 'Document deltas',
				ClientToServer: 'Document deltas',
				ServerToClient: 'Document deltas',
			},
			comment: 'Peers exchange matching documents on initial sync and document deltas on updates, including field-level changes for maps.',
		},
		Authority: {
			data: 'Decentralized',
			comment: 'Native peers can accept local writes and synchronize over a mesh. Ditto Server can participate as a peer.',
		},
	},
	AuthIdentity: {
		Encryption: {
			data: 'Yes',
			comment: '[TLS 1.3](https://docs.ditto.live/sdk/latest/security/certificate-based-security) protects data in transit. Native peers use mutual TLS and server sync uses TLS-secured WebSockets.',
		},
		AuthenticationMethod: {
			data: ['JWT Tokens', 'Public keys', 'Shared key'],
			comment: 'Online authentication uses app-provided tokens and signed peer certificates. Ditto also supports [offline shared-key authentication](https://docs.ditto.live/key-concepts/authentication-and-authorization#offline-shared-key).',
		},
		AuthorizationPermissions: {
			data: 'Custom',
			comment: 'App-defined [read and write permissions](https://docs.ditto.live/sdk/latest/security/data-authorization) apply by collection and document ID.',
		},
	},
	DevelopmentWorkflowsDX: {
		DebuggingTools: {
			data: ['DevTools', 'Data Inspector', 'Network Inspector'],
			comment: 'Ditto Tools include the Data Browser and Presence Viewer for inspecting documents, peer connections, and transports.',
		},
	},
})
