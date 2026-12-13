import { validateDonor } from './validate.js';

const ok = { name: 'Asha', age: '22', email: 'a@b.com', phone: '9876543210', group: 'O+', city: 'Mohali' };

test('accepts a valid donor', () => expect(validateDonor(ok)).toBe(''));
test('rejects age under 18', () => expect(validateDonor({ ...ok, age: '17' })).toMatch(/Age/));
test('rejects a short phone', () => expect(validateDonor({ ...ok, phone: '123' })).toMatch(/Phone/));
