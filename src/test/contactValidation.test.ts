import { describe, expect, it } from 'vitest';
import { emptyDraft, hasErrors, validateContact } from '../lib/contactValidation';

const valid = {
  name: 'Sara Khan',
  email: 'sara@example.com',
  category: 'Web development',
  budget: 'Open to discussion',
  message: 'I need a school portal with admissions and notices for our district.',
};

describe('validateContact', () => {
  it('accepts a complete, well-formed submission', () => {
    expect(validateContact(valid)).toEqual({});
    expect(hasErrors(validateContact(valid))).toBe(false);
  });

  it('rejects an empty draft with an error for every required field', () => {
    const errors = validateContact(emptyDraft);
    expect(Object.keys(errors).sort()).toEqual(['category', 'email', 'message', 'name']);
  });

  it('rejects a malformed email address', () => {
    expect(validateContact({ ...valid, email: 'not-an-email' }).email).toMatch(/does not look valid/);
    expect(validateContact({ ...valid, email: 'a@b' }).email).toBeDefined();
  });

  it('rejects a message that is too short or too long', () => {
    expect(validateContact({ ...valid, message: 'too short' }).message).toMatch(/at least 20 characters/);
    expect(validateContact({ ...valid, message: 'x'.repeat(2001) }).message).toMatch(/under 2000/);
  });

  it('rejects a one-character name but accepts a two-character one', () => {
    expect(validateContact({ ...valid, name: 'A' }).name).toBeDefined();
    expect(validateContact({ ...valid, name: 'Al' }).name).toBeUndefined();
  });

  it('treats an optional budget as valid when empty', () => {
    expect(validateContact({ ...valid, budget: '' }).budget).toBeUndefined();
  });

  it('does not require a category outside the provided list to be validated against it', () => {
    // Validation checks presence, not membership — the UI constrains the options.
    expect(validateContact({ ...valid, category: 'Custom' }).category).toBeUndefined();
  });
});
