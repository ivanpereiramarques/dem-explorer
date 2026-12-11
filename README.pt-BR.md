# DEM Explorer

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25077984.svg)](https://doi.org/10.5281/zenodo.25077984)

[English](README.md)

Inspecione elevação, declividade e relevo sombreado direcional e baixe GeoTIFFs alinhados. O SRTM é a referência da pesquisa. NASADEM e Copernicus GLO-30 são alternativas selecionáveis.

## Executar no Code Editor

Abra um script novo no Code Editor da sua conta pessoal, selecione seu projeto Cloud registrado no Earth Engine, cole todo o conteúdo de [src/app.js](src/app.js) e clique em **Run**. O idioma inicial é inglês. Escolha **Português (Brasil)** no seletor. Confirmar a troca inicia uma nova sessão. Salve antes as amostras e saídas que deseja conservar.

1. Use as coordenadas próximas de Diamantina, desenhe um polígono ou importe um limite em WGS84.
2. Selecione a fonte e o produto. Para o sombreado, ajuste azimute e elevação solar. Clique em **Visualizar / atualizar**.
3. Defina resolução e projeção. Clique em **Preparar download / blocos** e gere os links desejados.

Para gerar um GeoTIFF numérico com NoData gravado no arquivo, escolha **GeoTIFF com NoData → Drive** para o arquivo ou bloco desejado e inicie a tarefa em **Tasks → Run** no Code Editor. A tarefa usa os mesmos pixels Float32 e a mesma grade alinhada e grava `-9999` nos metadados do TIFF. O download direto usa o mesmo valor para pixels sem dados. Para um download direto já existente, `gdal_translate -a_nodata -9999 entrada.tif saida.tif` grava uma cópia com NoData.

## Método, resultados e dependências

A declividade em graus e o sombreado são calculados antes do recorte. As estatísticas visuais usam escala nominal de 90 m com bestEffort. O GeoTIFF Float32 mantém os valores do produto. O intervalo de trabalho do original, 56°S a 60°N, vale para as três fontes. Áreas largas podem usar EPSG:6933. O plano aceita até 256 blocos.

O asset de limite é opcional. Os três modelos de elevação pertencem ao catálogo público. A versão original usa somente SRTMGL1 v3. A escolha da fonte é a extensão desta edição.

O NASADEM é um reprocessamento do SRTM, com alturas referidas ao EGM96. O Copernicus é um modelo de superfície referido ao EGM2008. A comparação direta das altitudes exige considerar o referencial vertical e o que cada produto mede. [NASADEM](https://developers.google.com/earth-engine/datasets/catalog/NASA_NASADEM_HGT_001) · [Copernicus](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_DEM_GLO30_2024_1)

## Revisão local

Edição pessoal `0.1.1`, derivada da versão 2 do script. A prévia de declividade vai do cinza-claro nas áreas planas ao cinza-escuro nas encostas íngremes. Os arquivos numéricos expressam a declividade em graus. Se a seleção laranja cobrir a prévia, abra **Geometry Imports** no mapa e desmarque **Área de recorte** para ver o raster. O inventário inclui o link do original, sua cópia íntegra e o SHA-256. A comparação local abrangeu grade única e em blocos, dimensões de borda e transformação afim de exportação. O seletor das três fontes foi exercitado localmente. Execute `node --test tests/methods.cjs` nesta pasta. No teste em projeto pessoal de 11 de dezembro de 2026, o botão de coordenadas funcionou, as três fontes de elevação geraram prévias e o SRTM foi exportado para o Drive. O GDAL reconheceu NoData -9999 e os 660.815 pixels coincidiram com o download direto. [Métodos e procedência](docs/methods.md)

## Autor e citação

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). O aplicativo deriva dos scripts da pesquisa de doutorado no Instituto de Geociências da Universidade de São Paulo. O código do aplicativo está sob a Licença Pública Geral GNU, somente versão 3 (SPDX `GPL-3.0-only`). Os dados externos mantêm suas respectivas condições de uso. [Licença](LICENSE) [Citação do software](CITATION.cff) · [Tese de doutorado](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)

Para citar a versão 0.1.1, use o [DOI da versão no Zenodo](https://doi.org/10.5281/zenodo.25078511).
