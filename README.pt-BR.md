# DEM Explorer

[English](README.md)

Inspecione elevação, declividade e relevo sombreado direcional e baixe GeoTIFFs alinhados. O SRTM é a referência da pesquisa. NASADEM e Copernicus GLO-30 são alternativas selecionáveis.

## Executar no Code Editor

Abra um script novo no Code Editor da sua conta pessoal, selecione seu projeto Cloud registrado no Earth Engine, cole todo o conteúdo de [src/app.js](src/app.js) e clique em **Run**. O idioma inicial é inglês. Escolha **Português (Brasil)** no seletor. Confirmar a troca inicia uma nova sessão. Salve antes as amostras e saídas que deseja conservar.

1. Use as coordenadas próximas de Diamantina, desenhe um polígono ou importe um limite em WGS84.
2. Selecione a fonte e o produto. Para o sombreado, ajuste azimute e elevação solar. Clique em **Visualizar / atualizar**.
3. Defina resolução e projeção. Clique em **Preparar download / blocos** e gere os links desejados. Configure -9999 como NoData no SIG.

## Método, resultados e dependências

A declividade em graus e o sombreado são calculados antes do recorte. As estatísticas visuais usam escala nominal de 90 m com bestEffort. O GeoTIFF Float32 mantém os valores do produto. O intervalo de trabalho do original, 56°S a 60°N, vale para as três fontes. Áreas largas podem usar EPSG:6933. O plano aceita até 256 blocos.

O asset de limite é opcional. Os três modelos de elevação pertencem ao catálogo público. A versão original usa somente SRTMGL1 v3. A escolha da fonte é a extensão desta edição.

O NASADEM é um reprocessamento do SRTM, com alturas referidas ao EGM96. O Copernicus é um modelo de superfície referido ao EGM2008. A comparação direta das altitudes exige considerar o referencial vertical e o que cada produto mede. [NASADEM](https://developers.google.com/earth-engine/datasets/catalog/NASA_NASADEM_HGT_001) · [Copernicus](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_DEM_GLO30_2024_1)

## Revisão local

Edição pessoal `0.1.0-dev.1`, derivada da versão 2 do script. O inventário inclui o link do original, sua cópia íntegra e o SHA-256. A comparação local abrangeu grade única e em blocos, dimensões de borda e transformação afim de exportação. O seletor das três fontes foi exercitado localmente. Execute `node --test tests/methods.cjs` nesta pasta. A validação autenticada de mapas e downloads está pendente. [Métodos e procedência](docs/methods.md)

## Autor e citação

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). O aplicativo deriva dos scripts da pesquisa de doutorado no Instituto de Geociências da Universidade de São Paulo. A licença do software e os identificadores de publicação serão definidos na revisão do autor. [Citação do software](CITATION.cff) · [Tese de doutorado](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)
