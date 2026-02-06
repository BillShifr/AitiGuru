export const ITEMS_PER_PAGE = 20;
export const DEBOUNCE_DELAY = 500;
export const SESSION_EXPIRES_MINS = 43200;
export const DEFAULT_IMAGE_PLACEHOLDER = 'https://via.placeholder.com/40';
export const MIN_PASSWORD_LENGTH = 6;

export const EDITABLE_FIELDS: Array<keyof import('../types').Product> = [
  'title',
  'brand',
  'sku',
  'price',
];

export const NON_EDITABLE_FIELDS: Array<keyof import('../types').Product> = ['rating', 'stock'];
