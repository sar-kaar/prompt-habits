import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toTemplate } from '../src/index.js';

test('a leading v and a prerelease tag belong to the version', () => {
  assert.equal(toTemplate('bump to v1.2.3'), 'bump to {version}');
  assert.equal(toTemplate('bump to V1.2.3.'), 'bump to {version}.');
  assert.equal(toTemplate('release 1.2.3-beta.1 now'), 'release {version} now');
  assert.equal(toTemplate('release v2.0.0-rc1, then test'), 'release {version}, then test');
  assert.equal(toTemplate('try 1.2.3-alpha'), 'try {version}');
  assert.equal(toTemplate('compare v1.2.3 with v1.3.0-beta.2'), 'compare {version} with {version2}');
});

test('text next to a version stays', () => {
  assert.equal(toTemplate('diff 1.2.3-1.3.0'), 'diff {version}-{version2}');
  assert.equal(toTemplate('unpack tool-1.2.3-linux'), 'unpack tool-{version}-linux');
  assert.equal(toTemplate('run the 1.2.3-betatest build'), 'run the {version}-betatest build');
  assert.equal(toTemplate('open rev1.2.3'), 'open rev1.{number}.{number2}');
});

test('IP addresses stay addresses', () => {
  assert.equal(toTemplate('ping 10.0.0.1'), 'ping {ip}');
});
