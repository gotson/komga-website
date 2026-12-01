# Read with TapTap

[TapTap](https://nion.kr/en/apps/taptap) is a comic and ebook reader for Android, iOS and iPadOS.
It browses and downloads from Komga over OPDS, and uses the Komga API for book details and read progress sync.

## Features {#features}

- Comics: CBZ, CBR, CBT, CB7, ZIP, RAR, TAR, 7Z and image folders
- Books: PDF, EPUB and TXT
- Two-way read progress sync with Komga for comics (page and read status)
- Stream pages without downloading the whole book
- On-device AI upscaling for comic pages (Real-CUGAN built in, Real-ESRGAN x4plus anime as a download)
- Text-to-speech for EPUB and TXT, with downloadable offline voices
- Other sources: WebDAV, SFTP, FTP, SMB, Dropbox, Google Drive (Android only)
- No ads, no account, no analytics

## Adding your Komga server {#add-server}

1. Open the **Online** tab and tap **+** in the top-right corner, choose **Add account**, then **OPDS**.
2. Fill in the fields:
   - **Display name**: any name
   - **URL**: `http://your-komga-host` (TapTap finds `/opds/v1.2/catalog` on its own; you can also enter the full path. `/opds/v2/catalog` is not supported)
   - **Port**: pick **Komga** from the dropdown to fill in `25600`
   - **Username** / **Password**: your Komga email and password
3. Tap **Connect**, then **Save**.

:::tip
Do not turn on **Connect anonymously** for Komga. TapTap signs in with your Komga email and password (API keys are not supported) and uses them to sync read progress.
:::

:::warning
Use HTTPS when connecting from outside your local network.
:::

## Platform Support {#platform-support}

| Platform | Minimum version |
|---|---|
| Android | 7.0 |
| iOS / iPadOS | 15.0 |

## Pricing {#pricing}

TapTap is free to download with a 7-day trial. After that, a one-time purchase unlocks full access. It is not a subscription.

## Useful Links {#links}

- [Website](https://nion.kr/en/apps/taptap)
- [Manual](https://nion.kr/en/apps/taptap/manual)
- [App Store](https://apps.apple.com/app/id6816148181)
- [Google Play](https://play.google.com/store/apps/details?id=kr.nion.taptap)
