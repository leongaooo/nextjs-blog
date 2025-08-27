import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import testStyles from '../styles/test.module.scss';
import { getSortedPostsData } from '../lib/posts';
import Link from 'next/link';
import Date from '../components/date';
import clsx from 'clsx'

// 获取静态生成的数据
export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p className={testStyles.test} >Hello! I'm Leon Gao, my Chinese name is 高立民.
          Currently, I am focusing on the Web3D field, while also interested in GIS geographic development. In my spare time, I make efforts to learn English and study full-stack development. You can <a className={utilStyles.linkText} href="https://leongao.me">contact me on</a> </p>
        <p className="text-gray-600 my-2">
          (This is a sample website - you’ll be building a site like this on{' '}
          <a className={utilStyles.linkText} href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={clsx([
              utilStyles.listItem,
              "text-blue-600"
            ])} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}