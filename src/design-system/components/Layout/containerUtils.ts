import { resolveResponsiveClass } from './utils';
import {
  ContainerStyleProps,
  sizeMap,
  paddingMap,
  centerContentMap,
  debugMap,
} from '../../contracts/container.contract';

/**
 * Centered styles resolver for Container components.
 * Combines max-width restraints, horizontal padding tokens, and utility classes.
 */
export function getContainerClasses(props: ContainerStyleProps): string {
  const classes: string[] = ['mx-auto w-full'];
  const debug = props.debug;

  // Fluid mode spans full-width unconditionally, otherwise maps to max-width sizing constraints
  if (props.fluid) {
    classes.push('max-w-full');
  } else {
    classes.push(...resolveResponsiveClass('size', props.size, sizeMap, debug));
  }

  // Horizontal paddings mapping
  classes.push(...resolveResponsiveClass('padding', props.padding, paddingMap, debug));

  // Vertical + horizontal flex-based alignment
  if (props.centerContent) {
    classes.push(centerContentMap.true);
  }

  // Debug visual outline mode
  if (props.debug) {
    classes.push(debugMap.true);
  }

  return classes.filter(Boolean).join(' ');
}
