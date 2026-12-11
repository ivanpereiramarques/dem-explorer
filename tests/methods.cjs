const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');

const root = path.resolve(__dirname, '..');
const reference = fs.readFileSync(path.join(root, 'originals', '34c12ae7ec9034f8a8e675cd26be0093.txt'));
const current = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');

test('original snapshot bytes', () => {
  assert.equal(createHash('sha256').update(reference).digest('hex'),
    '7d4293504fa0479f13b571bc2a415bfd7f1d3d88bdb5899ce5202f8674dd95b6');
});

// Return the hoisted functions before either script can create a map or contact Earth Engine.
function methods(source, original, locale) {
  const exported = 'return {planejarGrade, parametrosBloco};';
  const constants = source.match(/var LADO_BLOCO\s*=\s*\d+\s*,\s*MAX_BLOCOS\s*=\s*\d+;/);
  assert.ok(constants, 'Expected the snapshot tile limits');
  const setup = constants[0] + exported;
  if (original) return vm.runInNewContext('(function(){' + setup + '\n' + source + '\n})()');
  const opening = 'function startApp(locale) {';
  assert.ok(source.includes(opening));
  const program = source.replace(opening, opening + '\n' + setup);
  return vm.runInNewContext(program.replace(/startApp\("en"\);\s*$/, 'startApp(' + JSON.stringify(locale) + ');'));
}

function evaluate(methods) {
  return [
    methods.planejarGrade([[0, 0], [90000, 0], [90000, 90000], [0, 90000]], 30),
    methods.planejarGrade([[2, 7], [123, 500]], 30),
    methods.parametrosBloco({nome: 'SRTM'}, 'EPSG:32723', 30,
      {linha: 1, coluna: 2, x: 60, y: 30, w: 3, h: 2})
  ];
}

test('scientific outputs match the archived snapshot in both languages', () => {
  const expected = JSON.stringify(evaluate(methods(reference.toString('utf8'), true)));
  for (const locale of ['en', 'pt-BR']) {
    assert.equal(JSON.stringify(evaluate(methods(current, false, locale))), expected, locale);
  }
});

test('tagged export preserves the tile grid and embeds the Float32 sentinel', () => {
  const tasks = [];
  const bounds = [];
  const image = {testImage: true};
  const env = {
    ee: {Geometry: {Rectangle: (...args) => { bounds.push(args); return 'tile'; }}},
    ui: {Button: (label, click) => ({label, click})},
    Export: {image: {toDrive: config => tasks.push(config)}}
  };
  const opening = 'function startApp(locale) {';
  const hook = "var resultado = {setValue() {}}; return addNoDataExport;";
  const add = vm.runInNewContext(current.replace(opening, opening + hook), env);
  let button;
  add({add(widget) { button = widget; }}, image, {
    name: 'test_tile', crs: 'EPSG:32723', dimensions: [4, 3],
    crs_transform: [30, 0, 480180, 0, -30, 7970700]
  });
  assert.equal(tasks.length, 0);
  button.click();
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].image, image);
  assert.equal(tasks[0].formatOptions.noData, -9999);
  assert.equal(tasks[0].region, 'tile');
  assert.equal(tasks[0].crs, 'EPSG:32723');
  assert.equal(tasks[0].fileFormat, 'GeoTIFF');
  assert.deepEqual(Array.from(tasks[0].crsTransform), [30, 0, 480180, 0, -30, 7970700]);
  assert.deepEqual(Array.from(bounds[0][0]), [480180, 7970610, 480300, 7970700]);
  assert.deepEqual(bounds[0].slice(1), ['EPSG:32723', false]);
});
