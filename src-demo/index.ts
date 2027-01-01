import { squared } from '@/';

/**
 * Get an element by selector and ensure it is of the expected type.
 * @param selector - The CSS selector to query the element.
 * @param ctor - The constructor of the expected HTMLElement type.
 * @param parent - The parent node to query within (default is document).
 * @returns The found element of the expected type.
 * @throws Error if the element is not found or is not of the expected type.
 */
const getElement = <T extends HTMLElement>(
  selector: string,
  ctor: abstract new (...arguments_: never[]) => T,
  parent: ParentNode = document
): T => {
  const element = parent.querySelector(selector);
  if (!element || !(element instanceof ctor)) {
    throw new Error(`Element not found for selector: ${selector}`);
  }
  return element;
};

const input = getElement('#input', HTMLInputElement);
const output = getElement('#output', HTMLInputElement);

input.addEventListener('input', () => {
  output.value = squared(Number(input.value)).toString();
});
