# Read with any OPDS reader

Komga should work with any OPDS reader, whether they use OPDS v1 or v2.

## OPDS v2 {#opds-v2}

You will need to configure the following URL in your OPDS reader: 

```
http(s)://your-server(:25600)(/baseUrl)/opds/v2/catalog
```

## OPDS v1 {#opds-v1}

You will need to configure the following URL in your OPDS reader:

```
http(s)://your-server(:25600)(/baseUrl)/opds/v1.2/catalog
```

The OPDS v1 feed also supports:

- OpenSearch functionality, to search by `Series`
- [OPDS Page Streaming Extension 1.2](https://anansi-project.github.io/docs/opds-pse/intro)
