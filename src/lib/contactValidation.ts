export interface ContactDraft {
  name: string;
  email: string;
  category: string;
  budget: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactDraft, string>>;

export const CATEGORIES = [
  'Web development',
  'Application development',
  'AI & automation',
  'Product collaboration',
  'Something else',
] as const;

export const BUDGETS = [
  'Not sure yet',
  'Small — under $500',
  'Medium — $500 to $2,000',
  'Large — $2,000+',
  'Open to discussion',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export const emptyDraft: ContactDraft = {
  name: '',
  email: '',
  category: '',
  budget: '',
  message: '',
};

/** Pure validator so it can be unit-tested without the DOM. */
export function validateContact(draft: ContactDraft): ContactErrors {
  const errors: ContactErrors = {};

  const name = draft.name.trim();
  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'That name looks a little short.';

  const email = draft.email.trim();
  if (!email) errors.email = 'Please enter an email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'That email address does not look valid.';

  if (!draft.category) errors.category = 'Choose the closest project category.';

  const message = draft.message.trim();
  if (!message) errors.message = 'Tell me a little about the project.';
  else if (message.length < 20) errors.message = 'A few more details would help — at least 20 characters.';
  else if (message.length > 2000) errors.message = 'Please keep it under 2000 characters.';

  return errors;
}

export const hasErrors = (errors: ContactErrors): boolean => Object.keys(errors).length > 0;
