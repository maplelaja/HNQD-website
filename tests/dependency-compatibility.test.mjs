import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
import { ESLint } from 'eslint';

const require = createRequire(import.meta.url);
const vinextEntry = fileURLToPath(import.meta.resolve('vinext'));
const vinextRequire = createRequire(vinextEntry);
const ogRequire = createRequire(vinextRequire.resolve('@vercel/og'));
const satoriRequire = createRequire(ogRequire.resolve('satori'));

test('legacy Drizzle TypeScript transformer works with the patched esbuild dependency', async () => {
  const { transform, transformSync } = require('@esbuild-kit/core-utils');
  const input = 'export const answer: number = 6 * 7;';
  const filename = path.resolve('tests/dependency-fixture.ts');
  for (const output of [transformSync(input, filename, { format: 'cjs' }), await transform(input, filename, { format: 'cjs' })]) {
    const module = { exports: {} };
    vm.runInNewContext(output.code, { module, exports: module.exports });
    assert.equal(module.exports.answer, 42);
    assert.ok(output.map);
  }
});

test('updated ESLint TypeScript parser and rules still inspect source files', async () => {
  const eslint = new ESLint();
  const clean = await eslint.lintText('export const answer: number = 42;\n', { filePath: 'worker/dependency-fixture.ts' });
  assert.equal(clean[0].errorCount, 0);
  assert.equal(clean[0].warningCount, 0);
  const unused = await eslint.lintText('const unused: number = 42;\n', { filePath: 'worker/dependency-fixture.ts' });
  assert.ok(unused[0].messages.some(message => message.ruleId === '@typescript-eslint/no-unused-vars'));
});

test('public sharing uses a valid static image and excludes the unsupported dynamic OG runtime', async () => {
  // @vercel/og 1.0.3 fixes Satori's advisory, but its raw Node ESM entry has an
  // upstream HarfBuzz packaging defect. This site does not offer dynamic OG.
  // Keep that boundary explicit: any future dynamic image route requires review.
  const share = JSON.parse(fs.readFileSync(new URL('../lib/share-image.json', import.meta.url), 'utf8'));
  const metadata = await sharp(path.resolve('public', share.url.slice(1))).metadata();
  assert.equal(metadata.format, 'jpeg');
  assert.equal(metadata.width, share.width);
  assert.equal(metadata.height, share.height);
  for (const directory of ['app', 'components', 'lib', 'worker']) {
    for (const file of fs.readdirSync(directory, { recursive: true })) {
      if (!/\.[cm]?[jt]sx?$/.test(file)) continue;
      const source = fs.readFileSync(path.join(directory, file), 'utf8');
      assert.doesNotMatch(source, /(?:from\s*|import\s*\(|require\s*\()\s*["'](?:next\/og|@vercel\/og|satori|vinext\/shims\/og)["']/, file);
    }
  }
  for (const file of fs.readdirSync('dist/server', { recursive: true })) {
    if (!file.endsWith('.js')) continue;
    assert.doesNotMatch(fs.readFileSync(path.join('dist/server', file), 'utf8'), /harfbuzzjs|Satori is not initialized|class ImageResponse/, file);
  }
});

test('Satori compression dependency retains ZIP and deflate functionality', () => {
  const { zipSync, unzipSync, strToU8, strFromU8, zlibSync, unzlibSync } = satoriRequire('fflate');
  const content = strToU8('HNQD 中文 / Tiếng Việt');
  const zip = zipSync({ 'sample.txt': content });
  assert.deepEqual(unzipSync(zip)['sample.txt'], content);
  assert.equal(strFromU8(unzlibSync(zlibSync(content))), 'HNQD 中文 / Tiếng Việt');
});

test('malformed ZIP64 input is rejected without hanging the process', () => {
  const { zipSync, strToU8 } = satoriRequire('fflate');
  const archive = Buffer.from(zipSync({ 'sample.txt': strToU8('HNQD') }));
  const centralDirectory = archive.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
  assert.ok(centralDirectory >= 0);
  // A ZIP64 sentinel without the required extra field caused GHSA-px8p-9vwx-vf98.
  archive.writeUInt32LE(0xffffffff, centralDirectory + 20);
  const endDirectory = archive.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  assert.ok(endDirectory >= 0);
  const end = Buffer.from(archive.subarray(endDirectory));
  end.writeUInt16LE(0xffff, 8);
  end.writeUInt16LE(0xffff, 10);
  end.writeUInt32LE(0xffffffff, 16);
  const zip64End = Buffer.alloc(56);
  zip64End.writeUInt32LE(0x06064b50, 0);
  zip64End.writeBigUInt64LE(44n, 4);
  zip64End.writeUInt16LE(45, 12);
  zip64End.writeUInt16LE(45, 14);
  zip64End.writeBigUInt64LE(1n, 24);
  zip64End.writeBigUInt64LE(1n, 32);
  zip64End.writeBigUInt64LE(BigInt(endDirectory - centralDirectory), 40);
  zip64End.writeBigUInt64LE(BigInt(centralDirectory), 48);
  const locator = Buffer.alloc(20);
  locator.writeUInt32LE(0x07064b50, 0);
  locator.writeBigUInt64LE(BigInt(endDirectory), 8);
  locator.writeUInt32LE(1, 16);
  const malformed = Buffer.concat([archive.subarray(0, endDirectory), zip64End, locator, end]);
  const script = `const { unzipSync } = require(${JSON.stringify(satoriRequire.resolve('fflate'))});
    try { unzipSync(Buffer.from(${JSON.stringify(malformed.toString('base64'))}, 'base64')); process.exit(2); }
    catch (error) { process.exit(error.code === 13 ? 0 : 3); }`;
  const result = spawnSync(process.execPath, ['--input-type=commonjs', '-e', script], { timeout: 5000 });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 0, result.stderr?.toString());
});
