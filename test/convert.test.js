'use strict';

// Events to and from JSON and XML. The JSON/XML to event functions need
// libvscphelper 16.0.0.326 or later. Set VSCPHELPER_LIB to the helper library.

const assert = require('node:assert/strict');
const helper = require('..');

const PARSING = 62;
// 2026-12-28T13:14:15.123456Z
const NS = 1798463655123456000n;

describe('event JSON and XML conversion', function () {
  let api;

  before(function () {
    if (!process.env.VSCPHELPER_LIB) {
      this.skip();
    }
    api = helper.loadHelper();
  });

  const event = {
    head: 0x0160,
    obid: 77,
    timestampNs: NS,
    vscpClass: 10,
    vscpType: 6,
    guid: Buffer.from('F0F1F2F3F4F5F6F7F8F9FAFBFCFDFEFF', 'hex'),
    data: Buffer.from([0x89, 0x02, 0x00, 0xE6])
  };

  for (const format of ['JSON', 'XML']) {
    it(`writes and reads ${format}`, function () {
      const [status, text] = api['eventExTo' + format](event);
      assert.equal(status, 0);
      assert.match(text, /2026-12-28T13:14:15\.123456000Z/);
      const [readStatus, back] = api['eventExFrom' + format](text);
      assert.equal(readStatus, 0, text);
      assert.equal(back.timestampNs, NS);
      assert.equal(back.head, event.head);
      assert.equal(back.obid, event.obid);
      assert.equal(back.vscpClass, 10);
      assert.equal(back.vscpType, 6);
      assert.deepEqual(back.guid, event.guid);
      assert.deepEqual(back.data, event.data);
      const [, again] = api['eventExTo' + format](back);
      assert.equal(again, text);
    });

    it(`rejects text that is not ${format}`, function () {
      const [status, back] = api['eventExFrom' + format]('not an event');
      assert.equal(status, PARSING);
      assert.equal(back, null);
      assert.throws(() => api['eventExFrom' + format](42), TypeError);
    });
  }
});
