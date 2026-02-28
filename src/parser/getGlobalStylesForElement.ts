import { elementMatchesRule } from './elementMatchesRule';
import type { CSSRules } from './typedefs';

/**
 * @private
 */

export function getGlobalStylesForElement(
  element: HTMLElement | SVGElement,
  cssRules: CSSRules = {},
) {
  let styles: Record<string, string> = {};
  
  return styles;
}
