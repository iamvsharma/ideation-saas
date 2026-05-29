export * from './colors';
export * from './typography';
export * from './spacing';
export * from './elevation';
export * from './border';
export * from './motion';

import { colorThemeMappings } from './colors';
import { typographyThemeMappings } from './typography';
import { spacingThemeMappings } from './spacing';
import { elevationThemeMappings } from './elevation';
import { borderThemeMappings } from './border';
import { motionThemeMappings } from './motion';

/**
 * Combined, aggregated CSS variable key-value mappings.
 * Ready for programmatic injection in root provider layouts or compiling.
 */
export const semanticThemeMappings = {
  light: {
    ...colorThemeMappings.light,
    ...typographyThemeMappings.default,
    ...spacingThemeMappings.default,
    ...elevationThemeMappings.default,
    ...borderThemeMappings.default,
    ...motionThemeMappings.default,
  },
  dark: {
    ...colorThemeMappings.dark,
    ...typographyThemeMappings.default,
    ...spacingThemeMappings.default,
    ...elevationThemeMappings.default,
    ...borderThemeMappings.default,
    ...motionThemeMappings.default,
  },
} as const;
