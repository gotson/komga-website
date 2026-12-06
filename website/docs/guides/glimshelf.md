# Read with Glimshelf

[Glimshelf](https://glimshelf.com) is an independent comic and manga reader for iPhone and iPad that connects directly to your Komga server through Komga’s native REST API. It requires iOS or iPadOS 18 or later and Komga 1.20 or later. Glimshelf supports iPhone Duo starting with version 1.0.1, with an optional two-page spread for comics (not EPUB) when the phone is open and held wide.

## Adding your Komga server {#add-server}

1. Download Glimshelf from the [App Store](https://apps.apple.com/app/id6802456311).
2. Open **Settings** → **Manage Servers**, tap **+**, and choose **Komga**.
3. Enter the base address you use to open Komga in a browser, including the scheme and any path prefix. Use an address reachable from your device, not a link to a book, library, or OPDS feed.
4. If you use single sign-on, open **Account settings** → **API keys** in the Komga web interface and create a key for Glimshelf. Choose **API Key** in Glimshelf and paste the key. You can also connect with your Komga username and password.
5. Tap **Save**. Connection Doctor checks the connection before adding the server. If a check fails, it shows which step needs attention.

## Reading and offline use {#reading}

Browse and search your libraries, follow Komga read lists, and stream books or download them before going offline. Glimshelf syncs reading progress with Komga, including progress made offline once your server is reachable again. Your Komga account's library and download permissions still apply.

## Free and Pro {#pricing}

You can connect to Komga, browse and search your libraries, read books online, and sync reading progress without a purchase or subscription. There is no limit on how many Komga books you can read online.

The free plan can keep up to five downloaded server books on the device at once. You can remove a download to make room for another without losing your saved reading progress. This limit does not affect online reading or locally imported files. Optional Glimshelf Pro removes the download limit and adds extras such as bookmarks with notes and page appearance controls.

## Help and feedback {#feedback}

See [Glimshelf's Komga setup guide](https://glimshelf.com/komga) or use the [support options in the Glimshelf guide](https://glimshelf.com/guide#feedback) for help with the app. Include your Glimshelf and Komga versions and the steps needed to reproduce the issue. Don't include passwords or API keys.
