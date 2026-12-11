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
