export const breakpoints = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1440px',
};

export const media = {
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  tablet: `@media (max-width: ${breakpoints.tablet})`,
  desktop: `@media (max-width: ${breakpoints.desktop})`,
  wide: `@media (min-width: ${breakpoints.wide})`,
  minMobile: `@media (min-width: ${breakpoints.mobile})`,
  minTablet: `@media (min-width: ${breakpoints.tablet})`,
  minDesktop: `@media (min-width: ${breakpoints.desktop})`,
};
