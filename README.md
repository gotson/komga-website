# Komga Website

[![Discord](https://img.shields.io/discord/678794935368941569?label=Discord)](https://discord.gg/TdRpkDu)
[![Crowdin](https://badges.crowdin.net/komga-website/localized.svg)](https://crowdin.com/project/komga-website)

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change, or come have a chat on Discord.

### Third-Party Applications

Contributions adding or updating third-party applications are only accepted if the application meets all of the following criteria:

- **Native Komga REST API:** Must integrate directly with the native Komga REST API (OPDS-only clients and OPDS browsing clients are not accepted).
- **Free core functionality:** Paid-only apps without a free tier are not accepted. If the application offers paid or premium features, all browsing and reading features must remain completely free without paywalls or restrictions.

## Repositories

* [Komga](https://github.com/gotson/komga/)
* [Komga.org website](https://github.com/gotson/komga-website)

## Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ npm install
```

### Local Development

```
$ npm -w website run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npm -w website run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.
