# Read with any OPDS reader

Komga should work with any OPDS reader, whether they use OPDS v1 or v2.

## OPDS v2 {#opds-v2}

You will need to configure the following URL in your OPDS reader: 

```
http(s)://your-server(:25600)(/baseUrl)/opds/v2/catalog
```

Here is a list of reader applications that have been tested:


| OS            | App name                                                                                                                                                             |             Status              | Sync read progress | Streaming |
|---------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------:|:------------------:|:---------:|
| Android / iOS | Cantook by Aldiko ([Android](https://play.google.com/store/apps/details?id=com.aldiko.android), [iOS](https://apps.apple.com/us/app/cantook-by-aldiko/id1476410111)) | Covers are not showing properly |        Yes         |    No     |
| Android / iOS | [TritonPanels](https://tritonpanels.tritonapps.com/komga-app) ([Android](https://play.google.com/store/apps/details?id=com.tritonapps.tritonpanels), [iOS](https://apps.apple.com/ie/app/tritonpanels-comic-book-reader/id6782908043)) |       :heavy_check_mark:        |         No         |    No     |
| iOS           | [ComicVerse](https://guides.comicverse.ai/reading-content/intro#from-an-opds-server)                                                                                     |       :heavy_check_mark:        |        Yes         |    Yes    |
| Multiple      | [KOReader](https://koreader.rocks/)                                                                                                                                  |       :heavy_check_mark:        |         No         |    No     |


## OPDS v1 {#opds-v1}

You will need to configure the following URL in your OPDS reader:

```
http(s)://your-server(:25600)(/baseUrl)/opds/v1.2/catalog
```

Here is a list of reader applications that have been tested:

| OS       | App name                                                                                                             |                                                  Status                                                  |   OpenSearch support   |                  Page streaming support                   |
|----------|----------------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------------------------------------------------------:|:----------------------:|:---------------------------------------------------------:|
| Android  | [FBReader: Favorite Book Reader](https://play.google.com/store/apps/details?id=org.geometerplus.zlibrary.ui.android) | :x: Can't download CBR/CBZ, only PDF. PDF only supported in Premium version. Does not remember password. |           No           |                            No                             |
| Android  | [Moon+ Reader](https://play.google.com/store/apps/details?id=com.flyersoft.moonreader)                               |                                            :heavy_check_mark:                                            |           No           |                            No                             |
| Android  | [Librera](https://play.google.com/store/apps/details?id=com.foobnix.pdf.reader)                                      |                                            :heavy_check_mark:                                            |           No           |                            No                             |
| Android  | [PocketBook](https://play.google.com/store/apps/details?id=com.obreey.reader)                                        |                                         :x: Doesn't show CBR/CBZ                                         |           No           |                            No                             |
| Android  | [TritonPanels](https://tritonpanels.tritonapps.com/komga-app)                                                        |                                            :heavy_check_mark:                                            |        **Yes**         |                            No                             |
| Android  | [Easemic](/docs/guides/easemic)                                                                                      |                                            :heavy_check_mark:                                            |        **Yes**         |                    **OPDS PSE 1.2**                       |
| iOS      | [ComicVerse](https://guides.comicverse.ai/reading-content/intro#from-an-opds-server)                                     |                                            :heavy_check_mark:                                            |        **Yes**         |                    **OPDS PSE 1.2**                       |
| iOS      | [Duomanga](https://apps.apple.com/app/id6832225730)                                                                  |                                            :heavy_check_mark:                                            |        **Yes**         |                      **OPDS PSE 1.1**                     |
| iOS      | [Gutter](https://apps.apple.com/us/app/gutter-comic-reader/id6831270255)                                                         |                                            :heavy_check_mark:                                            |           No           |                     **OPDS PSE 1.0**                      |
| iOS      | [JustRead](https://apps.apple.com/us/app/id6757948605)                                                               |                                            :heavy_check_mark:                                            |        **Yes**         |                            No                             |
| iOS      | [KyBook 3](http://kybook-reader.com/)                                                                                |                                            :heavy_check_mark:                                            |        **Yes**         |                            No                             |
| iOS      | [Longbox](https://apps.apple.com/us/app/id6794874811)                                                                |                                            :heavy_check_mark:                                            |           No           |                     **OPDS PSE 1.0**                      |
| iOS      | [Panels](https://panels.app/)                                                                                        |                                            :heavy_check_mark:                                            | **Yes** <br/>(v3.0.0+) | **OPDS PSE 1.0** (v2.8.0+)<br/>**OPDS PSE 1.1** (v2.9.7+) |
| iOS      | [TritonPanels](https://tritonpanels.tritonapps.com/komga-app)                                                        |                                            :heavy_check_mark:                                            |        **Yes**         |                            No                             |
| iPadOS   | [Chunky Comic Reader](https://apps.apple.com/us/app/chunky-comic-reader/id663567628)                                 |                               :x: Does not work anymore with Komga 1.4.0+                                |           No           |                     **OPDS PSE 1.0**                      |
| Multiple | [KOReader](https://koreader.rocks/)                                                                                  |                                            :heavy_check_mark:                                            |          Yes           |                            Yes                            |


The OPDS v1 feed also supports:

- OpenSearch functionality, to search by `Series`
- [OPDS Page Streaming Extension 1.2](https://anansi-project.github.io/docs/opds-pse/intro)
