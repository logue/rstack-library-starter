import { squared } from '@/';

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
