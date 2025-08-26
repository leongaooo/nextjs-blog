import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import testStyles from '../styles/test.module.scss';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p className={testStyles.test} >Hello! I'm Leon Gao, my Chinese name is 高立民.
          Currently, I am focusing on the Web3D field, while also interested in GIS geographic development. In my spare time, I make efforts to learn English and study full-stack development. You can <a className={utilStyles.linkText} href="https://leongao.me">contact me on</a> </p>
        <p className="text-blue-600">
          (This is a sample website - you’ll be building a site like this on{' '}
          <a className={utilStyles.linkText} href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}