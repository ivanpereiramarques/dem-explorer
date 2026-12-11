# DEM Explorer

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25077984.svg)](https://doi.org/10.5281/zenodo.25077984)

[Português (Brasil)](README.pt-BR.md)

Inspect elevation, slope and directional hillshade and download aligned GeoTIFF tiles. SRTM is the research baseline. NASADEM and Copernicus GLO-30 are selectable alternatives.

## Run in the Code Editor

Open a new script in your personal Earth Engine Code Editor and select your own registered Cloud project. Paste the complete contents of [src/app.js](src/app.js) and click **Run**. English is the default. The language selector offers Brazilian Portuguese. Confirming a language change starts a fresh session. Save samples and downloads first.

1. Use the example coordinates near Diamantina, draw a polygon or import a WGS84 boundary.
2. Choose an elevation source and product, set the hillshade azimuth and solar elevation if applicable, then click **Preview / update**.
3. Choose pixel size and output projection. Click **Prepare download / tiles** and generate the required links.

For a numeric GeoTIFF with embedded NoData, choose **GeoTIFF with NoData → Drive** for the required file or tile, then start the task under **Tasks → Run** in the Code Editor. The task uses the same Float32 pixels and aligned grid and writes `-9999` into the TIFF metadata. The direct download uses the same missing-pixel value. For an existing direct download, `gdal_translate -a_nodata -9999 input.tif output.tif` writes a tagged copy.

## Methods and outputs

Earth Engine computes slope in degrees and hillshade on the source grid before clipping. Display statistics use a nominal 90 m scale with bestEffort. Float32 export preserves product values. The snapshot’s working latitude range is 56°S to 60°N for all sources. A wide area can use EPSG:6933. The original aligned grid supports up to 256 tiles with a nominal tile side of 2,400 pixels for tiled exports.

Optional user-supplied polygon asset. All three elevation products are in the public Earth Engine catalog. The original uses SRTMGL1 v3 only. Source selection is the scientific input extension in this edition.

## Local review

The personal edition is `0.1.1`. The slope preview runs from light grey on gentle slopes to dark grey on steep slopes. Numeric exports express slope in degrees. If the orange selection covers the preview, open **Geometry Imports** on the map and uncheck **Clip area** to see the raster. The original snapshot identifies itself as version 2. The source archive, its SHA-256 and the dataset inventory are documented in [Methods and provenance](docs/methods.md). To repeat the offline comparison, run `node --test tests/methods.cjs` from this directory. On 11 December 2026 the personal-project test confirmed coordinate selection, previews from the three DEM sources and an SRTM export to Drive. GDAL read NoData -9999 and all 660,815 pixels matched the direct download.

## Author and citation

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). The research scripts originated in his doctorate at the Instituto de Geociências, Universidade de São Paulo. Cite the software and the thesis separately when appropriate. The application code is licensed under the GNU General Public License, version 3 only (SPDX `GPL-3.0-only`). External datasets retain their respective terms of use. [License](LICENSE) [Software citation](CITATION.cff) · [Doctoral thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)

Cite version 0.1.1 using its [Zenodo DOI](https://doi.org/10.5281/zenodo.25078511).
