import { colors } from '@stylex/colors.stylex.ts';
import { miscs } from '@stylex/miscs.stylex.ts';
import * as stylex from '@stylexjs/stylex';
import Image from 'next/image';
import type { JSX } from 'react';

const styles = stylex.create({
  base: {
    position: 'relative',
    width: 'min(100%, 20rem)',
    aspectRatio: '1/1',
    marginTop: `calc(${miscs.lineHeight} * 2)`,
    marginInline: 'auto',
    overflow: 'hidden',
    border: 'var(--border-thickness) solid',
    borderColor: colors.text,
    backgroundColor: colors.background,
    color: colors.text,
    fontWeight: 'bold',
  },
  image: {
    objectFit: 'contain',
  },
  text: {
    position: 'absolute',
    marginTop: 0,
    whiteSpace: 'nowrap',
  },
  page: {
    top: '50%',
    left: '1rem',
    display: 'flex',
    flexDirection: 'column',
    transform: 'translateY(-50%)',
    fontSize: '4.5rem',
    lineHeight: 1,
  },
  notFound: {
    top: '2.5rem',
    right: '1rem',
    textAlign: 'center',
  },
  found: {
    fontSize: '1.875rem',
    lineHeight: '2.25rem',
  },
  not: {
    fontSize: '2.25rem',
    lineHeight: '2.5rem',
  },
  forty: {
    bottom: '8rem',
    right: '1rem',
    fontSize: '3.75rem',
    lineHeight: 1,
  },
  four: {
    bottom: '2.5rem',
    right: '0.5rem',
    fontSize: '6rem',
    lineHeight: 1,
  },
});

export default (): JSX.Element => {
  return (
    <main>
      <div {...stylex.props(styles.base)}>
        <Image
          src='/images/patrick.png'
          fill={true}
          unoptimized={true}
          loading='eager'
          alt='Patrick'
          {...stylex.props(styles.image)}
        />
        <div {...stylex.props(styles.text, styles.page)}>
          <span>p</span>
          <span>a</span>
          <span>g</span>
          <span>e</span>
        </div>
        <div {...stylex.props(styles.text, styles.notFound)}>
          <div {...stylex.props(styles.found)}>found</div>
          <div {...stylex.props(styles.not)}>not</div>
        </div>
        <div {...stylex.props(styles.text, styles.forty)}>40</div>
        <div {...stylex.props(styles.text, styles.four)}>4</div>
      </div>
    </main>
  );
};
