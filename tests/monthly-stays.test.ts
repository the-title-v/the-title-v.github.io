import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bookingExampleLink, monthlyExamples } from '../src/data/monthly-stays.ts';
import { properties } from '../src/data/properties.ts';
import { readBookingSelection } from '../src/lib/booking.ts';
import { calculateQuote } from '../src/lib/pricing.ts';

test('monthly stays include cleaning and keep both deposit levels separate', () => {
  for (const quote of monthlyExamples) {
    assert.equal(quote.adults, 2);
    assert.equal(quote.children, 0);
    assert.equal(quote.baseTotal, quote.nights * quote.nightly[0].rate);
  }
  assert.deepEqual(monthlyExamples.map(quote => [
    quote.nights, quote.baseTotal, quote.discountTotal, quote.cleaningTotal, quote.total, quote.refundableDeposit,
  ]), [
    [28, 92_400, 18_480, 1_500, 75_420, 10_000],
    [31, 62_000, 12_400, 1_500, 51_100, 20_000],
  ]);
});

test('example links reopen the same quote in the booking calculator', () => {
  const propertyIds = properties.map(property => property.slug);
  for (const quote of monthlyExamples) {
    const url = new URL(bookingExampleLink(quote), 'https://example.com');
    assert.equal(url.pathname, '/book/');
    assert.equal(url.searchParams.get('currency'), quote.currency);
    const selection = readBookingSelection(url.searchParams, propertyIds, '2026-12-17');
    assert.equal(selection.guestLinkError, '');
    assert.deepEqual(calculateQuote({ ...selection, propertyId: selection.property }), quote);
  }
});
