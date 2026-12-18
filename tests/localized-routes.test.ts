import test from 'node:test';
import assert from 'node:assert/strict';
import { publicRoutes, languagePair } from '../src/lib/routes';
import { russianEnquiryUrl, whatsappUrl } from '../src/data/site';

test('each Russian landing page has one reciprocal English version and two distinct sitemap paths', () => {
  const english = ['/', '/stays/', '/guides/long-stays-in-rawai/'];
  assert.deepEqual(publicRoutes.filter(path => path.startsWith('/ru/')).sort(), english.map(path => '/ru' + path).sort());
  for (const en of english) {
    const ru = '/ru' + en;
    for (const path of [en, ru]) {
      assert.equal(publicRoutes.filter(value => value === path).length, 1);
      assert.deepEqual(languagePair(path), { en, ru });
    }
  }
  for (const page of ['/book/', '/404/', '/ru/booking/', '/guides/']) {
    assert.equal(languagePair(page), undefined);
  }
});

test('Russian enquiry links open the verified contact with an editable draft for the chosen stay', () => {
  const options = [undefined, 'Bright', 'Cozy', 'both', 'monthly'] as const;
  const messages = options.map(option => {
    const link = new URL(russianEnquiryUrl(option));
    assert.equal(link.origin + link.pathname, whatsappUrl);
    assert.deepEqual([...link.searchParams.keys()], ['text']);
    const message = link.searchParams.get('text')!;
    assert.match(message, /[а-яё]/i);
    if (option === 'Bright' || option === 'Cozy') assert.ok(message.includes(option));
    return message;
  });
  assert.equal(new Set(messages).size, options.length);
});
