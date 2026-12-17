import { forwardRef } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';

export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => (
  <svg
    aria-hidden="true"
    className={classes(styles.monogram, className)}
    width="52"
    height="34"
    viewBox="0 0 1352 884"
    ref={ref}
    {...props}
  >
    <path d="M0 884 496 0 742 444H989C1152 444 1152 206 989 206H650L577 76H1028C1318 76 1356 504 1073 566L1352 884H1164L892 573H813L985 884H834L496 279 158 884Z" />
    <path
      className={highlight ? styles.highlight : undefined}
      d="M325 638 369 562 599 507 630 563Z"
    />
  </svg>
));
