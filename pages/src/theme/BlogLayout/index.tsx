import React from 'react';
import BlogLayout from '@theme-original/BlogLayout';
import type BlogLayoutType from '@theme/BlogLayout';
import type {WrapperProps} from '@docusaurus/types';
import styles from './styles.module.css';

type Props = React.PropsWithChildren<WrapperProps<typeof BlogLayoutType>>;

function BlogHeader() {
  return (
    <div className={styles.blogHeader}>
      <div className={styles.blogHeaderContent}>
        <img
          src="/ai-design-components/img/logo.png"
          alt="AI Design Components"
          className={styles.blogLogo}
        />
        <p className={styles.blogTagline}>
          Updates, releases, and insights about AI Design Components
        </p>
      </div>
    </div>
  );
}

export default function BlogLayoutWrapper(props: Props): React.JSX.Element {
  const {children, ...restProps} = props;
  return (
    <BlogLayout {...restProps}>
      <BlogHeader />
      {children}
    </BlogLayout>
  );
}
