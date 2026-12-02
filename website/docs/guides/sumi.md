# Read with Sumi

[Sumi](https://apps.apple.com/app/apple-store/id6777730252?pt=129005256&ct=komga-docs&mt=8) is a reader for manga, comics and novels on iPhone and iPad. It connects to Komga through the REST API and reads both the comics and the EPUB novels of your libraries. Sumi itself ships no content.

<div class="text--center">

<img src="/assets/media/guides/sumi/logo.png" alt="Sumi logo" style={{maxHeight: '112px', marginBottom: '16px'}}/>

[![Download on the App Store](https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us)](https://apps.apple.com/app/apple-store/id6777730252?pt=129005256&ct=komga-docs&mt=8)

</div>

## Install and connect {#install}

You need iOS or iPadOS 15.1 or later and a Komga server that your device can reach.

1. Download Sumi from the [App Store](https://apps.apple.com/app/apple-store/id6777730252?pt=129005256&ct=komga-docs&mt=8).
2. Open the **Browse** tab and, under **Add a source**, tap **My server**.
3. Under **Komga Server**, enter the server address, such as `https://komga.example.com`, or `192.168.1.10:25600` on your local network. An address typed without a scheme uses https, except on the local network; a public server must use https.
4. Enter your Komga **Email** and **Password**, or tap **API key** and paste an API key created in your account settings in Komga's web interface (Komga 1.20.0 or later). Then tap **Connect**.
5. Your series appear in the **Komga Library**.

The password or API key is kept in the iOS Keychain and is never synced with iCloud.

## Features {#features}

- Paged reading, right-to-left or left-to-right, or vertical scroll; two pages side by side in a wide window, such as an iPad in landscape.
- Comic read progress is sent back to Komga as you read: a finished book is marked as read, a book marked read or unread in Sumi is marked so in Komga, and a book opens at the page reached in another reader when that is more recent. Without a connection, progress waits on the device and is sent later; nothing is sent in incognito mode.
- EPUB novels open in a text reader, Japanese vertical text included, and their position is shared with Komga 1.9.0 and later.
- Also reads your own CBZ, CBR, ZIP, EPUB and PDF files, opened from Files, AirDrop or Mail, and OPDS catalogs.
- Free to read and stream, read progress and API keys included. The Fine Press subscription adds offline downloads, iCloud sync, read aloud and on-device translation for novels, and more themes.

## Useful links {#links}

- [App Store](https://apps.apple.com/app/apple-store/id6777730252?pt=129005256&ct=komga-docs&mt=8) — Download Sumi
- [Komga and OPDS](https://sumi-reader.com/sumi-web/komga) — Sumi with your server
- [Website](https://sumi-reader.com/sumi-web/) — How Sumi works
- [Support](https://sumi-reader.com/sumi-web/support) — Questions and bug reports
