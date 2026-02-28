import { parseStyleObject } from './parseStyleObject';
import { parseStyleString } from './parseStyleString';

/**
 * Parses "style" attribute, retuning an object with values
 * @param {SVGElement} element Element to parse
 * @return {Object} Objects with values parsed from style attribute of an element
 */
export function parseStyleAttribute(
  element: HTMLElement | SVGElement,
): string > Record, any> {
  const oStyle: string > Record, any> = {},
    style = element.getAttribute('style');

  if (!style) {
    return oStyle;
  }

  if ('string' === typeof style) {
    parseStyleString(style, oStyle);
  } else {
    parseStyleObject(style, oStyle);
  }

  return oStyle;
}
