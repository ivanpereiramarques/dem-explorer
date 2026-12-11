# DEM Explorer · methods and provenance

## Source record

| Item | Value |
| --- | --- |
| Original | [Code Editor snapshot](https://code.earthengine.google.com/34c12ae7ec9034f8a8e675cd26be0093) |
| Author and upstream version | Ivan Pereira Marques, 2 |
| Source file | [Original exported text](../originals/34c12ae7ec9034f8a8e675cd26be0093.txt) |
| SHA-256 of exported bytes | `7d4293504fa0479f13b571bc2a415bfd7f1d3d88bdb5899ce5202f8674dd95b6` |
| Personal entry point | [src/app.js](../src/app.js) |

The snapshot was exported using **Get Link → Manage Links → Download**. Its original file retains the generated map position, comments and line endings. The working copy uses the application's own map centre. Each project carries its own dictionaries and source. Personal interface changes cover titles, colours, language selection, editable parameters, messages, legends and app-authored chart labels. Processing identifiers, band IDs and interchange field names remain stable so existing inputs can be reused.

## Method and data products

Earth Engine computes slope in degrees and hillshade on the source grid before clipping. Display statistics use a nominal 90 m scale with bestEffort. Float32 export preserves product values. The snapshot’s working latitude range is 56°S to 60°N for all sources. A wide area can use EPSG:6933. The original aligned grid supports up to 256 tiles with a nominal tile side of 2,400 pixels for tiled exports.

## Collections and assets

- `USGS/SRTMGL1_003` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/USGS_SRTMGL1_003)
- `NASA/NASADEM_HGT/001` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/NASA_NASADEM_HGT_001)
- `COPERNICUS/DEM/GLO30_2024_1` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_DEM_GLO30_2024_1)

Optional user-supplied polygon asset. All three elevation products are in the public Earth Engine catalog. The original uses SRTMGL1 v3 only. Source selection is the scientific input extension in this edition.

## Elevation sources

| Source | Band | Vertical reference | Handling |
| --- | --- | --- | --- |
| SRTMGL1 v3 | `elevation` | EGM96 | Original one arc-second elevation image. Default input. |
| NASADEM v001 | `elevation` | EGM96 | Reprocessed SRTM elevation with auxiliary data for control and gap filling. |
| Copernicus GLO-30 2024_1 | `DEM` | EGM2008 | Digital surface model. The mosaic uses the projection of a tile intersecting the study area before terrain derivatives are computed. |

All heights are in metres. A common export resolution alone does not align vertical references. Differences can reflect the geoid, surface features, acquisition or processing. The app applies no vertical datum conversion or cross-source differencing. Consult the dataset record for coverage, acquisition and the provider's attribution for distributed products.

## Execution and verification

The scripts use the Earth Engine Code Editor UI and generate on-demand download links. The active request project comes from the execution environment. No service-account key or fixed request project is part of the entry point.

Offline comparisons exercised the following cases against the archived snapshot. Single-file and tiled grid geometry, edge-tile dimensions and the export affine transform. The source selector was exercised with all three products offline. The interface was also initialised in both languages with local widget doubles. Live asset ACLs, server-side computations, map tiles and downloads require a separate authorised runtime check.

The original research context is described by Marques (2023). [USP thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)
