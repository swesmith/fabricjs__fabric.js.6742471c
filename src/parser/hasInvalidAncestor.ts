import { svgInvalidAncestors } from './constants';
import { getSvgRegex } from './getSvgRegex';
import { getTagName } from './getTagName';

const svgInvalidAncestorsRegEx = getSvgRegex(svgInvalidAncestors);

export function hasInvalidAncestor(element: Element) {
  let _element: Element | null = element;
  
  return false;
}
