// DEM Explorer | Ivan Pereira Marques | Google Earth Engine Code Editor
// Paste this complete file into a new personal script. No external modules are required.
var ENGLISH = {
  "GeoTIFF com NoData → Drive": "GeoTIFF with NoData → Drive",
  "Abra Tasks e clique em Run para gravar o GeoTIFF no seu Drive.": "Open Tasks and click Run to save the GeoTIFF to your Drive.",
  "Falha ao preparar a exportação: ": "Could not prepare the export: ",
  "Selecione uma área para começar.": "Select an area to begin.",
  "Elevação, declividade e sombreados direcionais\nIvan Pereira Marques • Exploração Mineral": "Elevation, slope and directional hillshade\nIvan Pereira Marques • Mineral exploration",
  "1. Escolha a área": "1. Choose the study area",
  "Desenhe uma única área. No polígono, dê duplo clique para terminar.": "Draw one area. Double-click to finish a polygon.",
  "Clique em Visualizar / atualizar.": "Click Preview / update.",
  "Área de recorte": "Clip area",
  "Desenhe no mapa e depois clique em Visualizar / atualizar.": "Draw on the map, then click Preview / update.",
  "Área desenhada selecionada.": "Drawn area selected.",
  "Retângulo": "Rectangle",
  "Polígono": "Polygon",
  "Ou informe os limites em WGS84: oeste < leste e sul < norte. Use sinal negativo para oeste/sul.": "Or enter WGS84 bounds. West must be less than east and south less than north. Use negative coordinates for west and south.",
  "Longitude oeste": "Western longitude",
  "Longitude leste": "Eastern longitude",
  "Latitude sul": "Southern latitude",
  "Latitude norte": "Northern latitude",
  "Campos alterados: clique em Usar coordenadas.": "Coordinates changed. Click Use coordinates.",
  "Oeste / Leste (longitude)": "West / east (longitude)",
  "Sul / Norte (latitude)": "South / north (latitude)",
  "Usar coordenadas": "Use coordinates",
  "Confira as coordenadas: oeste < leste; sul < norte. Esta versão aceita latitudes entre 56°S e 60°N, sem cruzar o antimeridiano.": "Check the coordinates. West must be less than east and south less than north. The area must lie between 56°S and 60°N and stay on one side of the antimeridian.",
  "Retângulo por coordenadas selecionado.": "Rectangle selected from coordinates.",
  "Anel inválido.": "Invalid polygon ring.",
  "Use longitude/latitude em WGS84, com latitude entre -56 e 60. Exporte o arquivo para EPSG:4326 no QGIS.": "Use WGS84 longitude/latitude between 56°S and 60°N. In QGIS, export the file to EPSG:4326.",
  "Limite de 10.000 vértices nesta entrada. Simplifique uma cópia no QGIS ou use um Asset.": "This input accepts up to 10,000 vertices. Simplify a copy in QGIS or use an asset.",
  "Cada anel precisa de pelo menos três vértices distintos.": "Each ring needs at least three distinct vertices.",
  "Polígono vazio.": "Empty polygon.",
  "GeoJSON vazio ou inválido.": "Empty or invalid GeoJSON.",
  "GeoJSON com CRS diferente de WGS84. Reexporte para EPSG:4326.": "The GeoJSON uses a CRS other than WGS84. Export it again in EPSG:4326.",
  "FeatureCollection sem features.": "The FeatureCollection contains no features.",
  "MultiPolygon inválido.": "Invalid MultiPolygon.",
  "Aceitos apenas Polygon/MultiPolygon, em geometria, Feature ou FeatureCollection. Pontos e linhas não delimitam um recorte.": "Use a Polygon or MultiPolygon as a geometry, Feature or FeatureCollection. Points and lines cannot define a clip area.",
  "Nenhum polígono encontrado.": "No polygons found.",
  "Esta versão não aceita áreas que cruzam o antimeridiano.": "Select an area on one side of the antimeridian.",
  "Informe pares longitude,latitude. São necessários pelo menos três vértices.": "Enter longitude,latitude pairs with at least three vertices.",
  "Lista inválida. Use apenas duas colunas, sem ID, altitude ou graus/minutos/segundos.": "Invalid list. Use two columns of decimal degrees. Omit IDs and elevations.",
  "Validando ": "Checking ",
  "Importação não concluída.": "Import incomplete.",
  "Não foi possível usar o limite: ": "Could not use the boundary: ",
  "área vazia ou inválida": "empty or invalid area",
  ". Confira a geometria e, para Assets, as permissões.": ". Check the geometry and the asset permissions.",
  "Limite importado": "Imported boundary",
  "Limite carregado. Confira no mapa e clique em Visualizar / atualizar.": "Boundary loaded. Check the map and click Preview / update.",
  "Entrada alterada: clique no botão de importar correspondente.": "Input changed. Click the corresponding import button.",
  "Importar limite: GeoJSON, vértices ou Asset": "Import a boundary from GeoJSON, vertices or an asset",
  "GeoJSON: no QGIS, Export > Save Features As… > GeoJSON, CRS EPSG:4326. Abra o arquivo como texto, copie tudo e cole abaixo. Aceita várias feições e buracos.": "In QGIS, choose Export → Save Features As… → GeoJSON, CRS EPSG:4326. Open the file as text and paste it below. Multiple features and holes are supported.",
  "Cole o conteúdo do GeoJSON aqui": "Paste GeoJSON here",
  "Importar GeoJSON": "Import GeoJSON",
  "Texto muito grande. Use um Asset ou simplifique uma cópia.": "Text exceeds the size limit. Use an asset or simplify a copy.",
  "GeoJSON não importado: ": "Could not import GeoJSON: ",
  "Vértices em ordem ao redor do contorno: longitude,latitude; longitude,latitude. Use ponto decimal. Apenas um contorno, sem buracos; para buracos, use GeoJSON.": "Enter vertices in boundary order as longitude,latitude pairs separated by semicolons. Use decimal points. Use GeoJSON for polygons with holes.",
  "Pode colar duas colunas de uma planilha (longitude e latitude). Se as quebras de linha forem removidas pelo navegador, separe os pares com ponto e vírgula. O polígono é fechado automaticamente.": "You can paste two spreadsheet columns (longitude and latitude). If the browser removes line breaks, separate pairs with semicolons. The ring closes automatically.",
  "Importar vértices": "Import vertices",
  "Lista de vértices": "Vertex list",
  "Lista não importada: ": "Could not import the list: ",
  "SHP já enviado aos Assets: informe o ID da tabela de polígonos. No App publicado, compartilhe o Asset com o App ou torne-o público somente se isso for apropriado.": "For a shapefile already uploaded to Earth Engine, enter its polygon table asset ID. A published app needs read access to that asset.",
  "projects/seu-projeto/assets/seu_limite": "projects/your-project/assets/boundary",
  "Usar Asset de polígonos": "Use polygon asset",
  "Informe o ID do Asset, não o link do navegador nem o caminho do arquivo no computador.": "Enter the asset ID. Browser URLs and local file paths are unsupported here.",
  "Verificando a tabela do Asset…": "Checking the table asset…",
  "Asset indisponível: ": "Asset unavailable: ",
  "Use uma tabela não vazia contendo apenas Polygon/MultiPolygon.": "Use a nonempty table containing only Polygon or MultiPolygon geometries.",
  "Asset de polígonos": "Polygon asset",
  "Não há upload direto de .shp/.zip nesta interface: converta para GeoJSON ou importe o SHP nos Assets.": "To use a .shp or .zip file, convert it to GeoJSON or import the shapefile into Earth Engine Assets.",
  "2. Produto e contraste": "2. Product and contrast",
  "SRTM da pesquisa · ~30 m · EGM96.": "Research baseline: SRTM · ~30 m · EGM96.",
  "NASADEM · ~30 m · EGM96. Reprocessamento do SRTM.": "NASADEM · ~30 m · EGM96. Reprocessed SRTM observations.",
  "Copernicus DEM GLO-30 · ~30 m · EGM2008. Modelo de superfície que inclui vegetação e construções.": "Copernicus DEM GLO-30 · ~30 m · EGM2008. Surface heights include vegetation and buildings.",
  "Ficha do produto e atribuição": "Dataset information and attribution",
  "Fonte de elevação": "Elevation source",
  "Elevação": "Elevation",
  "Declividade": "Slope",
  "Sombreado": "Hillshade",
  "Percentis 2–98%": "2nd–98th percentiles",
  "Mínimo–máximo": "Minimum–maximum",
  "Azimute (graus, somente sombreado)": "Azimuth (degrees, hillshade only)",
  "Elevação solar (graus, somente sombreado)": "Solar elevation (degrees, hillshade only)",
  "Contraste automático na área escolhida": "Automatic contrast within the selected area",
  "graus": "degrees",
  "Sombreado ": "Hillshade ",
  "intensidade (0–255)": "intensity (0–255)",
  "Primeiro desenhe uma área ou clique em Usar coordenadas.": "First draw an area or click Use coordinates.",
  "Calculando o contraste na área selecionada…": "Calculating contrast in the selected area…",
  "Erro ao calcular contraste: ": "Error calculating contrast: ",
  "Sem valores de elevação válidos nessa área para a fonte escolhida.": "No valid elevation values in this area for the selected source.",
  "Contraste: ": "Contrast: ",
  " a ": " to ",
  "\nEstatística visual aproximada; valores do GeoTIFF são preservados.": "\nApproximate display statistics. The GeoTIFF preserves the data values.",
  "Visualização pronta. Você já pode gerar o download.": "Preview ready. You can now prepare the download.",
  "Visualizar / atualizar": "Preview / update",
  "3. Baixar GeoTIFF": "3. Download GeoTIFF",
  "Áreas pequenas: arquivo único. Áreas grandes: blocos na mesma grade, para unir no QGIS.": "Small areas use a single file. Larger areas use aligned tiles that can be merged in QGIS.",
  "Tamanho do pixel de saída (metros)": "Output pixel size (metres)",
  "Automática — UTM local / global extensa": "Automatic — local UTM / global for wide areas",
  "UTM automática — recortes locais": "Automatic UTM — local areas",
  "Global equivalente — EPSG:6933": "Global equal-area — EPSG:6933",
  "Projeção de saída": "Output projection",
  "Automática: UTM até 6° de extensão em longitude; EPSG:6933 em áreas mais largas. A projeção global preserva áreas, mas distorce formas e distâncias, especialmente em latitudes altas. Pixels em metros da projeção; não são uma garantia de dimensões iguais no terreno.": "Automatic uses UTM for areas up to 6° wide and EPSG:6933 for wider areas. The global projection preserves area and distorts shape and distance, especially at high latitudes. Projected pixel dimensions can differ from ground dimensions.",
  "Fora do polígono / sem cobertura: -9999. Uma camada por arquivo. Dividir em blocos mantém a resolução escolhida; não reduz o processamento total.": "Outside the polygon or coverage, the value is -9999. Each file contains one layer. Tiling preserves the chosen resolution and the total processing workload.",
  "Limites ou resolução inválidos.": "Invalid bounds or resolution.",
  "Recorte vazio.": "Empty clip area.",
  "Esta área precisaria de ": "This area would require ",
  " blocos. Limite desta interface: ": " tiles. The interface limit is ",
  ". Escolha pixel maior ou divida a área.": ". Choose a larger pixel size or split the area.",
  " arquivo(s); aproximadamente ": " file(s), approximately ",
  " MB no total, sem compressão.": " MB total before compression.",
  "Clique em Gerar link apenas nos blocos que deseja baixar. L = linha de norte para sul; C = coluna de oeste para leste. Os blocos cobrem o retângulo envolvente; alguns podem conter apenas -9999.": "Generate links for the tiles you need. L numbers rows from north to south and C numbers columns from west to east. Tiles cover the bounding rectangle, so some may contain only -9999.",
  "No QGIS: Raster > Miscellaneous > Build Virtual Raster ou Merge. Para downloads diretos, informe -9999 como NoData. Os GeoTIFFs têm a mesma projeção, resolução e alinhamento.": "In QGIS use Raster → Miscellaneous → Build Virtual Raster or Merge. For direct downloads, set NoData to -9999. All tiles share the same projection, resolution and alignment.",
  "Gerar link · L": "Generate link · L",
  "Aguarde a geração do link atual antes de pedir outro.": "Wait for the current link before requesting another.",
  "Gerando ": "Generating ",
  "Falha: ": "Error: ",
  "sem URL": "no URL",
  ". Clique novamente para tentar.": ". Click again to retry.",
  "Não foi possível gerar este bloco.": "Could not generate this tile.",
  "BAIXAR ": "DOWNLOAD ",
  "Renovar link · L": "Renew link · L",
  "Link pronto. Se o navegador sugerir outro nome, use o nome indicado no link. Links expirados podem ser renovados.": "Link ready. If the browser suggests another filename, use the name displayed on the link. Expired links can be renewed.",
  "Plano pronto: ": "Plan ready: ",
  " arquivo(s). Gere e baixe os blocos desejados.": " file(s). Generate and download the tiles you need.",
  "Clique em Visualizar / atualizar primeiro.": "Click Preview / update first.",
  "Medindo a área e preparando a grade…": "Measuring the area and preparing the grid…",
  "Erro ao medir a área: ": "Error measuring the area: ",
  "limites vazios": "empty bounds",
  "Use uma área entre 56°S e 60°N, sem cruzar o antimeridiano.": "Use an area between 56°S and 60°N on one side of the antimeridian.",
  "Área larga demais para UTM local. Escolha Automática ou Global equivalente.": "Area too wide for local UTM. Choose Automatic or Global equal-area.",
  "Erro ao projetar a área: ": "Error projecting the area: ",
  "Preparar download / blocos": "Prepare download / tiles",
  "Limpar área": "Clear area",
  "Selecione uma nova área.": "Select a new area.",
  "Elevação em metros e declividade em graus. Para um SHP local, converta o limite para GeoJSON ou use um Asset.": "Elevation is in metres and slope in degrees. Convert a local shapefile to GeoJSON or use a boundary asset."
};

function addHeader(panel, name, locale) {
  var isEnglish = locale === 'en';
  panel.add(ui.Label(name, {
    fontSize: '23px', fontWeight: 'bold', color: '#275c4d', margin: '4px 0 8px 0'
  }));
  var confirmation = ui.Panel();
  var language = ui.Select({
    items: [{label: 'English', value: 'en'}, {label: 'Português (Brasil)', value: 'pt-BR'}],
    value: locale,
    onChange: function(next) {
      confirmation.clear();
      if (next === locale) return;
      var warning = isEnglish
        ? 'Switching language starts a new session. Save any results or samples first.'
        : 'A troca de idioma inicia uma nova sessão. Salve antes seus resultados ou amostras.';
      confirmation.add(ui.Label(warning, {whiteSpace: 'pre-wrap'}));
      confirmation.add(ui.Button(isEnglish ? 'Switch language' : 'Trocar idioma', function() {
        startApp(next);
      }));
      confirmation.add(ui.Button(isEnglish ? 'Keep this session' : 'Manter esta sessão', function() {
        language.setValue(locale, false);
        confirmation.clear();
      }));
    }
  });
  panel.add(ui.Label(isEnglish ? 'Language' : 'Idioma', {color: '#20312e', margin: '0'}));
  panel.add(language);
  panel.add(confirmation);
}


function startApp(locale) {
  function translated(value) {
    return locale === "en" && Object.prototype.hasOwnProperty.call(ENGLISH, value) ? ENGLISH[value] : value;
  }
  function addNoDataExport(panel, image, grid) {
    if (typeof Export === 'undefined' || !Export.image || !Export.image.toDrive) return;
    var button = ui.Button(translated('GeoTIFF com NoData → Drive'), function() {
      var transform = grid.crs_transform;
      var left = transform[2], top = transform[5];
      var right = left + grid.dimensions[0] * transform[0];
      var bottom = top + grid.dimensions[1] * transform[4];
      try {
        Export.image.toDrive({
          image: image,
          description: grid.name,
          fileNamePrefix: grid.name,
          region: ee.Geometry.Rectangle([left, bottom, right, top], grid.crs, false),
          crs: grid.crs,
          crsTransform: transform,
          fileFormat: 'GeoTIFF',
          formatOptions: {noData: -9999}
        });
        resultado.setValue(translated('Abra Tasks e clique em Run para gravar o GeoTIFF no seu Drive.'));
      } catch (error) {
        resultado.setValue(translated('Falha ao preparar a exportação: ') + error.message);
      }
    });
    panel.add(button);
  }

  function localizedSelect(options) {
    options.items = options.items.map(function(value) {
      var label = locale === "pt-BR" && value === "validacao" ? "validação" : translated(value);
      return {label: label, value: value};
    });
    return ui.Select(options);
  }

  var mapa = ui.Map();
  mapa.setOptions('TERRAIN');
  mapa.setCenter(-43.6, -18.25, 10);
  var painel = ui.Panel({style:{width:'410px', padding:'12px', backgroundColor:'#f8f8f4'}});
  ui.root.widgets().reset([painel, mapa]);
  ui.root.setLayout(ui.Panel.Layout.flow('horizontal'));
  mapa.style().set('stretch', 'both');

  function texto(t) { return ui.Label(t,{fontSize:'12px',whiteSpace:'pre-wrap'}); }
  function titulo(t) { return ui.Label(t,{fontWeight:'bold',margin:'14px 0 5px 0'}); }
  function numero(s) {
    s = String(s).trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
  }
  var areaAtual = null;
  var produtoAtual = null;
  var versao = 0;
  var resultado = ui.Label(translated('Selecione uma área para começar.'),{whiteSpace:'pre-wrap'});
  var legenda = ui.Panel();
  var downloads = ui.Panel();
  var infoArea = texto('');
  var dt = mapa.drawingTools();
  dt.setLinked(false);
  dt.setShown(true);
  dt.setDrawModes(['rectangle','polygon']);

  addHeader(painel, 'DEM Explorer', locale);
  painel.add(texto(translated('Elevação, declividade e sombreados direcionais\nIvan Pereira Marques • Exploração Mineral')));
  painel.add(titulo(translated('1. Escolha a área')));
  painel.add(texto(translated('Desenhe uma única área. No polígono, dê duplo clique para terminar.')));

  function invalidar() {
    versao++;
    produtoAtual = null;
    downloads.clear(); legenda.clear();
    mapa.layers().reset([]);
    resultado.setValue(translated('Clique em Visualizar / atualizar.'));
  }
  function limparDesenho() {
    dt.stop();
    while(dt.layers().length() > 0) { dt.layers().remove(dt.layers().get(0)); }
  }
  function desenhar(tipo) {
    invalidar(); areaAtual = null; infoArea.setValue(''); limparDesenho();
    dt.layers().add(ui.Map.GeometryLayer({geometries:[],name:translated('Área de recorte'),color:'ff6600'}));
    dt.setShape(tipo); dt.draw();
    resultado.setValue(translated('Desenhe no mapa e depois clique em Visualizar / atualizar.'));
  }
  function lerDesenho() {
    invalidar(); areaAtual = null;
    if(dt.layers().length() && dt.layers().get(0).geometries().length()) {
      areaAtual = ee.Geometry(dt.layers().get(0).geometries().get(0));
      infoArea.setValue(translated('Área desenhada selecionada.'));
    }
  }
  dt.onDraw(function() { dt.stop(); lerDesenho(); });
  dt.onEdit(lerDesenho);
  dt.onErase(lerDesenho);
  painel.add(ui.Panel([
    ui.Button(translated('Retângulo'),function(){desenhar('rectangle');}),
    ui.Button(translated('Polígono'),function(){desenhar('polygon');})
  ],ui.Panel.Layout.flow('horizontal')));

  painel.add(texto(translated('Ou informe os limites em WGS84: oeste < leste e sul < norte. Use sinal negativo para oeste/sul.')));
  var oeste=ui.Textbox({placeholder:translated('Longitude oeste'),value:'-43.75'});
  var leste=ui.Textbox({placeholder:translated('Longitude leste'),value:'-43.50'});
  var sul=ui.Textbox({placeholder:translated('Latitude sul'),value:'-18.35'});
  var norte=ui.Textbox({placeholder:translated('Latitude norte'),value:'-18.15'});
  // Alterar os campos invalida a seleção anterior até clicar em Usar coordenadas.
  function coordenadaAlterada() {
    invalidar(); areaAtual=null; infoArea.setValue(translated('Campos alterados: clique em Usar coordenadas.'));
  }
  [oeste,leste,sul,norte].forEach(function(w){w.onChange(coordenadaAlterada);});
  painel.add(texto(translated('Oeste / Leste (longitude)'))); painel.add(oeste); painel.add(leste);
  painel.add(texto(translated('Sul / Norte (latitude)'))); painel.add(sul); painel.add(norte);
  painel.add(ui.Button(translated('Usar coordenadas'),function(){
    var w=numero(oeste.getValue()), e=numero(leste.getValue());
    var s=numero(sul.getValue()), n=numero(norte.getValue());
    if(![w,e,s,n].every(isFinite) || w>=e || s>=n || w< -180 || e>180 || s< -56 || n>60) {
      resultado.setValue(translated('Confira as coordenadas: oeste < leste; sul < norte. Esta versão aceita latitudes entre 56°S e 60°N, sem cruzar o antimeridiano.'));
      return;
    }
    invalidar(); limparDesenho();
    areaAtual = ee.Geometry.BBox(w, s, e, n);
    dt.layers().add(ui.Map.GeometryLayer({geometries:[areaAtual],name:translated('Área de recorte'),color:'ff6600'}));
    infoArea.setValue(translated('Retângulo por coordenadas selecionado.'));
    mapa.centerObject(areaAtual);
  }));
  painel.add(infoArea);

  // ===== Entrada de limites: GeoJSON, vértices e Asset =====
  // Parsers locais: preservam anéis internos; não corrigem topologia inválida.
  function normalizarGeoJSON(obj) {
    var poligonos=[], total=0, longitudes=[];
    function anel(coords) {
      if(!Array.isArray(coords)) throw new Error(translated('Anel inválido.'));
      var r=coords.map(function(p){
        if(!Array.isArray(p) || p.length<2 || typeof p[0]!=='number' || typeof p[1]!=='number' ||
          !isFinite(p[0]) || !isFinite(p[1]) || p[0]<-180 || p[0]>180 || p[1]<-56 || p[1]>60)
          throw new Error(translated('Use longitude/latitude em WGS84, com latitude entre -56 e 60. Exporte o arquivo para EPSG:4326 no QGIS.'));
        total++;longitudes.push(p[0]);
        if(total>10000) throw new Error(translated('Limite de 10.000 vértices nesta entrada. Simplifique uma cópia no QGIS ou use um Asset.'));
        return [p[0],p[1]];
      });
      var unicos={};r.forEach(function(p){unicos[p.join(',')]=true;});
      if(Object.keys(unicos).length<3) throw new Error(translated('Cada anel precisa de pelo menos três vértices distintos.'));
      if(r[0][0]!==r[r.length-1][0] || r[0][1]!==r[r.length-1][1]) r.push(r[0].slice());
      return r;
    }
    function poligono(coords) {
      if(!Array.isArray(coords) || !coords.length) throw new Error(translated('Polígono vazio.'));
      poligonos.push({type:'Polygon',coordinates:coords.map(anel)});
    }
    function visitar(o) {
      if(!o || typeof o!=='object') throw new Error(translated('GeoJSON vazio ou inválido.'));
      if(o.crs) {
        var nome=o.crs.properties && o.crs.properties.name;
        if(!nome || !/(4326|CRS84)$/i.test(nome)) throw new Error(translated('GeoJSON com CRS diferente de WGS84. Reexporte para EPSG:4326.'));
      }
      if(o.type==='FeatureCollection') {
        if(!Array.isArray(o.features)) throw new Error(translated('FeatureCollection sem features.'));
        o.features.forEach(visitar);
      } else if(o.type==='Feature') visitar(o.geometry);
      else if(o.type==='Polygon') poligono(o.coordinates);
      else if(o.type==='MultiPolygon') {
        if(!Array.isArray(o.coordinates)) throw new Error(translated('MultiPolygon inválido.'));
        o.coordinates.forEach(poligono);
      } else throw new Error(translated('Aceitos apenas Polygon/MultiPolygon, em geometria, Feature ou FeatureCollection. Pontos e linhas não delimitam um recorte.'));
    }
    visitar(obj);
    if(!poligonos.length) throw new Error(translated('Nenhum polígono encontrado.'));
    if(Math.max.apply(null,longitudes)-Math.min.apply(null,longitudes)>180)
      throw new Error(translated('Esta versão não aceita áreas que cruzam o antimeridiano.'));
    return poligonos;
  }
  function lerVertices(textoVertices) {
    var t=String(textoVertices).trim();
    // Aceita cabeçalho opcional longitude,latitude ou lon,lat.
    t=t.replace(/^(longitude|lon)\s*[,;\t ]\s*(latitude|lat)\s*/i,'');
    // Separar linhas por ; evita perda de separador ao colar em caixa de linha única.
    var tokens=t.split(/[\s,;]+/).filter(function(x){return x!=='';});
    if(tokens.length<6 || tokens.length%2!==0) throw new Error(translated('Informe pares longitude,latitude. São necessários pelo menos três vértices.'));
    var pts=[];
    for(var i=0;i<tokens.length;i+=2) {
      var x=Number(tokens[i]),y=Number(tokens[i+1]);
      if(!isFinite(x)||!isFinite(y)) throw new Error(translated('Lista inválida. Use apenas duas colunas, sem ID, altitude ou graus/minutos/segundos.'));
      pts.push([x,y]);
    }
    return normalizarGeoJSON({type:'Polygon',coordinates:[pts]});
  }
  function geometriaDosPoligonos(poligonos) {
    return ee.FeatureCollection(poligonos.map(function(g){
      return ee.Feature(ee.Geometry(g,'EPSG:4326',false));
    })).geometry(1); // união das feições; preserva buracos não cobertos por outra feição
  }
  function receberArea(geometria,descricao) {
    invalidar();areaAtual=null;infoArea.setValue(translated('Validando ')+descricao+'…');
    limparDesenho();
    var id=versao;
    geometria.area(1).evaluate(function(m2,erro){
      if(id!==versao)return;
      if(erro || !m2 || m2<=0) {
        infoArea.setValue(translated('Importação não concluída.'));
        resultado.setValue(translated('Não foi possível usar o limite: ')+(erro||translated('área vazia ou inválida'))+translated('. Confira a geometria e, para Assets, as permissões.'));return;
      }
      areaAtual=geometria;
      dt.layers().add(ui.Map.GeometryLayer({geometries:[areaAtual],name:translated('Limite importado'),color:'ff6600'}));
      mapa.centerObject(areaAtual);
      infoArea.setValue(descricao+' | '+(m2/1e6).toFixed(2)+' km²');
      resultado.setValue(translated('Limite carregado. Confira no mapa e clique em Visualizar / atualizar.'));
    });
  }
  function entradaModificada() {
    invalidar();areaAtual=null;infoArea.setValue(translated('Entrada alterada: clique no botão de importar correspondente.'));
  }
  var extras=ui.Panel({style:{shown:false}});
  painel.add(ui.Checkbox({label:translated('Importar limite: GeoJSON, vértices ou Asset'),value:false,
    onChange:function(v){extras.style().set('shown',v);}}));
  painel.add(extras);
  extras.add(texto(translated('GeoJSON: no QGIS, Export > Save Features As… > GeoJSON, CRS EPSG:4326. Abra o arquivo como texto, copie tudo e cole abaixo. Aceita várias feições e buracos.')));
  var campoJSON=ui.Textbox({placeholder:translated('Cole o conteúdo do GeoJSON aqui'),onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoJSON);
  extras.add(ui.Button(translated('Importar GeoJSON'),function(){
    try {
      var t=campoJSON.getValue().trim().replace(/^\uFEFF/,'');
      if(t.length>2000000)throw new Error(translated('Texto muito grande. Use um Asset ou simplifique uma cópia.'));
      receberArea(geometriaDosPoligonos(normalizarGeoJSON(JSON.parse(t))),'GeoJSON');
    } catch(e){resultado.setValue(translated('GeoJSON não importado: ')+e.message);}
  }));
  extras.add(texto(translated('Vértices em ordem ao redor do contorno: longitude,latitude; longitude,latitude. Use ponto decimal. Apenas um contorno, sem buracos; para buracos, use GeoJSON.')));
  var campoVertices=ui.Textbox({placeholder:'-43.75,-18.35; -43.50,-18.35; -43.55,-18.15',onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoVertices);
  extras.add(texto(translated('Pode colar duas colunas de uma planilha (longitude e latitude). Se as quebras de linha forem removidas pelo navegador, separe os pares com ponto e vírgula. O polígono é fechado automaticamente.')));
  extras.add(ui.Button(translated('Importar vértices'),function(){
    try {receberArea(geometriaDosPoligonos(lerVertices(campoVertices.getValue())),translated('Lista de vértices'));}
    catch(e){resultado.setValue(translated('Lista não importada: ')+e.message);}
  }));
  extras.add(texto(translated('SHP já enviado aos Assets: informe o ID da tabela de polígonos. No App publicado, compartilhe o Asset com o App ou torne-o público somente se isso for apropriado.')));
  var campoAsset=ui.Textbox({placeholder:translated('projects/seu-projeto/assets/seu_limite'),onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoAsset);
  extras.add(ui.Button(translated('Usar Asset de polígonos'),function(){
    var caminho=campoAsset.getValue().trim();
    if(!/^(projects\/[^/]+\/assets\/|users\/[^/]+\/).+/.test(caminho)) {
      resultado.setValue(translated('Informe o ID do Asset, não o link do navegador nem o caminho do arquivo no computador.'));return;
    }
    invalidar();areaAtual=null;
    var id=versao;
    resultado.setValue(translated('Verificando a tabela do Asset…'));
    var fc=ee.FeatureCollection(caminho);
    fc.map(function(f){return f.set('_tipo_recorte',f.geometry().type());})
      .aggregate_histogram('_tipo_recorte').evaluate(function(tipos,erro){
        if(id!==versao)return;
        if(erro){resultado.setValue(translated('Asset indisponível: ')+erro);return;}
        var nomes=Object.keys(tipos||{});
        if(!nomes.length || nomes.some(function(t){return t!=='Polygon' && t!=='MultiPolygon';})) {
          resultado.setValue(translated('Use uma tabela não vazia contendo apenas Polygon/MultiPolygon.'));return;
        }
        receberArea(fc.geometry(1),translated('Asset de polígonos'));
      });
  }));
  extras.add(texto(translated('Não há upload direto de .shp/.zip nesta interface: converta para GeoJSON ou importe o SHP nos Assets.')));

  painel.add(titulo(translated('2. Produto e contraste')));
  var DEM_SOURCES = {
    'SRTM': {id:'USGS/SRTMGL1_003', band:'elevation', file:'SRTM', info:translated('SRTM da pesquisa · ~30 m · EGM96.'), catalog:'USGS_SRTMGL1_003'},
    'NASADEM': {id:'NASA/NASADEM_HGT/001', band:'elevation', file:'NASADEM', info:translated('NASADEM · ~30 m · EGM96. Reprocessamento do SRTM.'), catalog:'NASA_NASADEM_HGT_001'},
    'Copernicus GLO-30 (2024_1)': {id:'COPERNICUS/DEM/GLO30_2024_1', band:'DEM', file:'Copernicus_GLO30_2024_1', info:translated('Copernicus DEM GLO-30 · ~30 m · EGM2008. Modelo de superfície que inclui vegetação e construções.'), catalog:'COPERNICUS_DEM_GLO30_2024_1'}
  };
  function elevationImage(name, area) {
    var source = DEM_SOURCES[name];
    if (source.band === 'elevation') return ee.Image(source.id).select(source.band);
    var tiles = ee.ImageCollection(source.id).select(source.band);
    // Prefer the grid of a tile in the study area. An ocean-only extent still has a defined grid.
    var reference = ee.Image(tiles.filterBounds(area).merge(tiles.limit(1)).first());
    return tiles.mosaic().setDefaultProjection(reference.projection()).rename('elevation');
  }
  var sourceDetails = ui.Panel();
  function showSource(name) {
    var source = DEM_SOURCES[name];
    sourceDetails.clear();
    sourceDetails.add(texto(source.info));
    sourceDetails.add(ui.Label({value:translated('Ficha do produto e atribuição'),
      targetUrl:'https://developers.google.com/earth-engine/datasets/catalog/'+source.catalog,
      style:{color:'#275c4d'}}));
  }
  var elevationSource = localizedSelect({items:Object.keys(DEM_SOURCES),value:'SRTM',onChange:function(name){
    invalidar();
    showSource(name);
  }});
  painel.add(texto(translated('Fonte de elevação')));
  painel.add(elevationSource);
  painel.add(sourceDetails);
  showSource('SRTM');

  var produto=localizedSelect({items:['Elevação','Declividade','Sombreado'],value:'Elevação',onChange:invalidar});
  var azimute=localizedSelect({items:['315','0','45','90','135','180','225','270'],value:'315',onChange:invalidar});
  var sol=ui.Slider({min:5,max:90,value:45,step:5,onChange:invalidar,style:{stretch:'horizontal'}});
  var contraste=localizedSelect({items:['Percentis 2–98%','Mínimo–máximo'],value:'Percentis 2–98%',onChange:invalidar});
  painel.add(produto);
  painel.add(texto(translated('Azimute (graus, somente sombreado)'))); painel.add(azimute);
  painel.add(texto(translated('Elevação solar (graus, somente sombreado)'))); painel.add(sol);
  painel.add(texto(translated('Contraste automático na área escolhida'))); painel.add(contraste);

  function selecionarProduto() {
    var source = elevationSource.getValue();
    var dem = elevationImage(source, areaAtual);
    var declividade = ee.Terrain.slope(dem);
    var nome=produto.getValue();
    if(nome==='Declividade') return {imagem:declividade.rename('valor'),nome:translated('Declividade')+' · '+source,unidade:translated('graus'),arquivo:source==='SRTM'?'Declividade':DEM_SOURCES[source].file+'_Slope',palette:['fff7bc','fec44f','d95f0e','7f0000']};
    if(nome==='Sombreado') return {imagem:ee.Terrain.hillshade(dem,Number(azimute.getValue()),sol.getValue()).rename('valor'),
      nome:translated('Sombreado ')+azimute.getValue()+'° · '+source,unidade:translated('intensidade (0–255)'),
      arquivo:(source==='SRTM'?'Sombreado_':DEM_SOURCES[source].file+'_Hillshade_')+azimute.getValue(),palette:['000000','ffffff']};
    return {imagem:dem.rename('valor'),nome:translated('Elevação')+' · '+source,unidade:'m',arquivo:DEM_SOURCES[source].file,palette:['145a32','8dbd68','e8dfa5','b58a62','f5f5f5']};
  }
  function visualizar() {
    if(!areaAtual) {resultado.setValue(translated('Primeiro desenhe uma área ou clique em Usar coordenadas.'));return;}
    invalidar();
    var id=versao, area=areaAtual, p=selecionarProduto();
    resultado.setValue(translated('Calculando o contraste na área selecionada…'));
    var percentis=contraste.getValue()==='Percentis 2–98%';
    var reducer=percentis ? ee.Reducer.percentile([2,98]) : ee.Reducer.minMax();
    var stats=p.imagem.reduceRegion({reducer:reducer,geometry:area,scale:90,
      bestEffort:true,maxPixels:1000000,tileScale:4});
    stats.evaluate(function(val,erro){
      if(id!==versao) return;
      if(erro) {resultado.setValue(translated('Erro ao calcular contraste: ')+erro);return;}
      var lo=val[percentis?'valor_p2':'valor_min'];
      var hi=val[percentis?'valor_p98':'valor_max'];
      if(lo===null || hi===null || lo===undefined || hi===undefined) {
        resultado.setValue(translated('Sem valores de elevação válidos nessa área para a fonte escolhida.'));return;
      }
      if(hi<=lo) hi=lo+1;
      mapa.layers().reset([]);
      mapa.addLayer(p.imagem.clip(area),{min:lo,max:hi,palette:p.palette},p.nome);
      legenda.clear();
      legenda.add(texto(p.nome+' | '+p.unidade));
      legenda.add(texto(translated('Contraste: ')+lo.toFixed(2)+translated(' a ')+hi.toFixed(2)+translated('\nEstatística visual aproximada; valores do GeoTIFF são preservados.')));
      produtoAtual={imagem:p.imagem.clip(area),area:area,nome:p.arquivo};
      resultado.setValue(translated('Visualização pronta. Você já pode gerar o download.'));
    });
  }
  painel.add(ui.Button({label:translated('Visualizar / atualizar'),onClick:visualizar,style:{stretch:'horizontal'}}));
  painel.add(legenda);
  painel.add(titulo(translated('3. Baixar GeoTIFF')));
  painel.add(texto(translated('Áreas pequenas: arquivo único. Áreas grandes: blocos na mesma grade, para unir no QGIS.')));
  function limparDownloads(){versao++;downloads.clear();}
  var resolucao=localizedSelect({items:['30','60','90','120','250','500'],value:'30',onChange:limparDownloads});
  painel.add(texto(translated('Tamanho do pixel de saída (metros)')));painel.add(resolucao);
  var projecaoSaida=localizedSelect({
   items:['Automática — UTM local / global extensa','UTM automática — recortes locais','Global equivalente — EPSG:6933'],
   value:'Automática — UTM local / global extensa',onChange:limparDownloads,style:{stretch:'horizontal'}
  });
  painel.add(texto(translated('Projeção de saída')));painel.add(projecaoSaida);
  painel.add(texto(translated('Automática: UTM até 6° de extensão em longitude; EPSG:6933 em áreas mais largas. A projeção global preserva áreas, mas distorce formas e distâncias, especialmente em latitudes altas. Pixels em metros da projeção; não são uma garantia de dimensões iguais no terreno.')));
  painel.add(texto(translated('Fora do polígono / sem cobertura: -9999. Uma camada por arquivo. Dividir em blocos mantém a resolução escolhida; não reduz o processamento total.')));

  var LADO_BLOCO=2400,MAX_BLOCOS=256;
  function planejarGrade(ring,escala){
   var xs=ring.map(function(a){return a[0];}),ys=ring.map(function(a){return a[1];});
   if(!xs.length||!xs.concat(ys).every(isFinite)||!isFinite(escala)||escala<=0)throw new Error(translated('Limites ou resolução inválidos.'));
   var x0=Math.floor(Math.min.apply(null,xs)/escala)*escala;
   var y0=Math.ceil(Math.max.apply(null,ys)/escala)*escala;
   var w=Math.ceil((Math.max.apply(null,xs)-x0)/escala);
   var h=Math.ceil((y0-Math.min.apply(null,ys))/escala);
   if(w<=0||h<=0)throw new Error(translated('Recorte vazio.'));
   var unico=w<=9500&&h<=9500&&w*h*4<=28000000;
   var cols=unico?1:Math.ceil(w/LADO_BLOCO),rows=unico?1:Math.ceil(h/LADO_BLOCO);
   if(cols*rows>MAX_BLOCOS)throw new Error(translated('Esta área precisaria de ')+(cols*rows)+translated(' blocos. Limite desta interface: ')+MAX_BLOCOS+translated('. Escolha pixel maior ou divida a área.'));
   var blocos=[];
   for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
    var dx=unico?0:c*LADO_BLOCO,dy=unico?0:r*LADO_BLOCO;
    blocos.push({linha:r+1,coluna:c+1,w:unico?w:Math.min(LADO_BLOCO,w-dx),
     h:unico?h:Math.min(LADO_BLOCO,h-dy),x:x0+dx*escala,y:y0-dy*escala});
   }
   return {w:w,h:h,mb:w*h*4/1e6,blocos:blocos};
  }
  function parametrosBloco(p,crs,escala,b){
   return {name:p.nome+'_'+escala+'m_L'+b.linha+'_C'+b.coluna,crs:crs,
    crs_transform:[escala,0,b.x,0,-escala,b.y],dimensions:[b.w,b.h],
    format:'GEO_TIFF',filePerBand:false};
  }
  function mostrarPlano(p,crs,escala,grade,id){
   if(id!==versao)return;
   downloads.clear();
   downloads.add(texto(crs+' | '+escala+' m | '+grade.w+' × '+grade.h+' pixels\n'+grade.blocos.length+translated(' arquivo(s); aproximadamente ')+grade.mb.toFixed(1)+translated(' MB no total, sem compressão.')));
   downloads.add(texto(translated('Clique em Gerar link apenas nos blocos que deseja baixar. L = linha de norte para sul; C = coluna de oeste para leste. Os blocos cobrem o retângulo envolvente; alguns podem conter apenas -9999.')));
   downloads.add(texto(translated('No QGIS: Raster > Miscellaneous > Build Virtual Raster ou Merge. Para downloads diretos, informe -9999 como NoData. Os GeoTIFFs têm a mesma projeção, resolução e alinhamento.')));
   var imagem=p.imagem.toFloat().unmask(-9999,false),ocupado=false;
   grade.blocos.forEach(function(b){
    var nome=p.nome+'_'+escala+'m_L'+b.linha+'_C'+b.coluna;
    var grid=parametrosBloco(p,crs,escala,b);
    var linha=ui.Panel(),link=ui.Panel();
    var botao=ui.Button({label:translated('Gerar link · L')+b.linha+' C'+b.coluna+' ('+b.w+' × '+b.h+')',onClick:function(){
     if(id!==versao)return;
     if(ocupado){resultado.setValue(translated('Aguarde a geração do link atual antes de pedir outro.'));return;}
     ocupado=true;botao.setDisabled(true);link.clear();
     resultado.setValue(translated('Gerando ')+nome+'…');
     function concluir(url,erro){
      ocupado=false;
      if(id!==versao)return;
      botao.setDisabled(false);
      if(erro||!url){link.add(texto(translated('Falha: ')+(erro||translated('sem URL'))+translated('. Clique novamente para tentar.')));resultado.setValue(translated('Não foi possível gerar este bloco.'));return;}
      link.add(ui.Label({value:translated('BAIXAR ')+nome+'.tif',targetUrl:url,style:{color:'#1565c0',fontWeight:'bold'}}));
      botao.setLabel(translated('Renovar link · L')+b.linha+' C'+b.coluna);
      resultado.setValue(translated('Link pronto. Se o navegador sugerir outro nome, use o nome indicado no link. Links expirados podem ser renovados.'));
     }
     try{imagem.getDownloadURL(grid,concluir);}catch(e){concluir(null,e.message);}
    }});
    linha.add(botao);
    addNoDataExport(linha,imagem,grid);
    linha.add(link);downloads.add(linha);
   });
   resultado.setValue(translated('Plano pronto: ')+grade.blocos.length+translated(' arquivo(s). Gere e baixe os blocos desejados.'));
  }
  function baixar(){
   if(!produtoAtual){resultado.setValue(translated('Clique em Visualizar / atualizar primeiro.'));return;}
   var id=++versao,p=produtoAtual,escala=Number(resolucao.getValue()),modoProj=projecaoSaida.getValue();
   downloads.clear();resultado.setValue(translated('Medindo a área e preparando a grade…'));
   p.area.bounds(10,ee.Projection('EPSG:4326')).coordinates().evaluate(function(coords,erro){
    if(id!==versao)return;
    if(erro||!coords||!coords.length){resultado.setValue(translated('Erro ao medir a área: ')+(erro||translated('limites vazios')));return;}
    var ring=coords[0],xs=ring.map(function(v){return v[0];}),ys=ring.map(function(v){return v[1];});
    var w=Math.min.apply(null,xs),e=Math.max.apply(null,xs),s=Math.min.apply(null,ys),n=Math.max.apply(null,ys);
    if(e-w>180||s< -56||n>60){resultado.setValue(translated('Use uma área entre 56°S e 60°N, sem cruzar o antimeridiano.'));return;}
    if(modoProj.indexOf('UTM')===0&&e-w>6){resultado.setValue(translated('Área larga demais para UTM local. Escolha Automática ou Global equivalente.'));return;}
    var lon=(w+e)/2,lat=(s+n)/2,zona=Math.max(1,Math.min(60,Math.floor((lon+180)/6)+1));
    var global=modoProj.indexOf('Global')===0||(modoProj.indexOf('Automática')===0&&e-w>6);
    var crs=global?'EPSG:6933':'EPSG:'+((lat>=0?32600:32700)+zona);
    p.area.bounds(10,ee.Projection(crs)).coordinates().evaluate(function(limites,erro2){
     if(id!==versao)return;
     if(erro2||!limites){resultado.setValue(translated('Erro ao projetar a área: ')+(erro2||translated('limites vazios')));return;}
     try{mostrarPlano(p,crs,escala,planejarGrade(limites[0],escala),id);}
     catch(ex){resultado.setValue(ex.message);}
    });
   });
  }
  painel.add(ui.Button({label:translated('Preparar download / blocos'),onClick:baixar,style:{stretch:'horizontal'}}));
  painel.add(downloads);
  painel.add(resultado);
  painel.add(ui.Button(translated('Limpar área'),function(){
    invalidar();areaAtual=null;limparDesenho();infoArea.setValue('');resultado.setValue(translated('Selecione uma nova área.'));
  }));
  painel.add(texto(translated('Elevação em metros e declividade em graus. Para um SHP local, converta o limite para GeoJSON ou use um Asset.')));
  // Os valores iniciais dos campos são apenas um exemplo próximo de Diamantina.
  // Clique em Usar coordenadas, depois Visualizar / atualizar para experimentá-lo.
}

startApp("en");
