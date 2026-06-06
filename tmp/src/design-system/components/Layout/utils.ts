import { Breakpoint, Responsive, BoxStyleProps } from '../../contracts/box.contract';
import * as styles from '../../contracts/box.contract';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Validate that the passed value is a valid token mapped in boxStyles.
 */
export function validateToken<T extends string | number | boolean>(
  propName: string,
  value: T,
  classMap: Record<string, string>
) {
  if (isDev && classMap) {
    const stringKey = String(value);
    if (!(stringKey in classMap)) {
      console.warn(
        `[Box Design System Warning]: Invalid token value "${value}" passed to prop "${propName}". Expected one of: ${Object.keys(
          classMap
        ).join(', ')}`
      );
    }
  }
}

/**
 * Resolves a potentially responsive prop value (object or direct literal) into breakpoint-prefixed Tailwind class strings.
 */
export function resolveResponsiveClass<T extends string | number | boolean>(
  propName: string,
  propValue: Responsive<T> | undefined,
  classMap: Record<string, string>,
  debug?: boolean
): string[] {
  if (propValue === undefined) return [];

  // Handle responsive object map, e.g. { base: 'sm', md: 'lg' }
  if (typeof propValue === 'object' && propValue !== null) {
    const classes: string[] = [];
    const keys = Object.keys(propValue) as Breakpoint[];
    for (const key of keys) {
      const val = propValue[key];
      if (val !== undefined) {
        validateToken(propName, val, classMap);
        const baseClass = classMap[String(val)];
        if (baseClass) {
          const prefixed = key === 'base'
            ? baseClass
            : baseClass.split(' ').map((c) => `${key}:${c}`).join(' ');
          classes.push(prefixed);
          if (debug) {
            console.log(`[Box Debug] Resolved prop "${propName}" at breakpoint "${key}": "${val}" -> "${prefixed}"`);
          }
        }
      }
    }
    return classes;
  }

  // Handle single direct token value
  validateToken(propName, propValue, classMap);
  const baseClass = classMap[String(propValue)];
  if (baseClass) {
    if (debug) {
      console.log(`[Box Debug] Resolved prop "${propName}": "${propValue}" -> "${baseClass}"`);
    }
    return [baseClass];
  }
  return [];
}

/**
 * Main style resolver engine that iterates over all Box style props
 * and outputs a single joined string of resolved Tailwind classes.
 */
export function getBoxClasses(props: BoxStyleProps): string {
  const classes: string[] = [];
  const debug = props.debug;

  // Spacing
  classes.push(...resolveResponsiveClass('p', props.p, styles.pMap, debug));
  classes.push(...resolveResponsiveClass('px', props.px, styles.pxMap, debug));
  classes.push(...resolveResponsiveClass('py', props.py, styles.pyMap, debug));
  classes.push(...resolveResponsiveClass('pt', props.pt, styles.ptMap, debug));
  classes.push(...resolveResponsiveClass('pr', props.pr, styles.prMap, debug));
  classes.push(...resolveResponsiveClass('pb', props.pb, styles.pbMap, debug));
  classes.push(...resolveResponsiveClass('pl', props.pl, styles.plMap, debug));

  classes.push(...resolveResponsiveClass('m', props.m, styles.mMap, debug));
  classes.push(...resolveResponsiveClass('mx', props.mx, styles.mxMap, debug));
  classes.push(...resolveResponsiveClass('my', props.my, styles.myMap, debug));
  classes.push(...resolveResponsiveClass('mt', props.mt, styles.mtMap, debug));
  classes.push(...resolveResponsiveClass('mr', props.mr, styles.mrMap, debug));
  classes.push(...resolveResponsiveClass('mb', props.mb, styles.mbMap, debug));
  classes.push(...resolveResponsiveClass('ml', props.ml, styles.mlMap, debug));

  // Colors
  classes.push(...resolveResponsiveClass('bg', props.bg, styles.bgMap, debug));
  classes.push(...resolveResponsiveClass('color', props.color, styles.colorMap, debug));

  // Visuals
  classes.push(...resolveResponsiveClass('rounded', props.rounded, styles.roundedMap, debug));
  classes.push(...resolveResponsiveClass('shadow', props.shadow, styles.shadowMap, debug));
  classes.push(...resolveResponsiveClass('border', props.border, styles.borderMap, debug));
  classes.push(...resolveResponsiveClass('zIndex', props.zIndex, styles.zIndexMap, debug));

  // Layouts
  classes.push(...resolveResponsiveClass('display', props.display, styles.displayMap, debug));
  classes.push(...resolveResponsiveClass('flexDirection', props.flexDirection, styles.flexDirectionMap, debug));
  classes.push(...resolveResponsiveClass('alignItems', props.alignItems, styles.alignItemsMap, debug));
  classes.push(...resolveResponsiveClass('justifyContent', props.justifyContent, styles.justifyContentMap, debug));
  classes.push(...resolveResponsiveClass('flexWrap', props.flexWrap, styles.flexWrapMap, debug));
  classes.push(...resolveResponsiveClass('gridTemplateColumns', props.gridTemplateColumns, styles.gridTemplateColumnsMap, debug));
  classes.push(...resolveResponsiveClass('gap', props.gap, styles.gapMap, debug));

  return classes.filter(Boolean).join(' ');
}
