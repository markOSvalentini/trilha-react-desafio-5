import { getGlobalData } from '../../utils/global-data';
import { getPostBySlug } from '../../utils/mdx-utils';
import { formatDate } from '../../utils/format-date';

import { MDXRemote } from 'next-mdx-remote';
import Head from 'next/head';
import Link from 'next/link';
import ArrowIcon from '../../components/ArrowIcon';
import CustomLink from '../../components/CustomLink';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import Layout, { GradientBackground } from '../../components/Layout';
import SEO from '../../components/SEO';


const components = {
  a: CustomLink,
  Head,
};

export default function PostPage({ post, globalData }) {
  return (
    <Layout>
      <SEO
        title={`${post.title} - ${globalData.name}`}
        description={post.description}
      />
      <Header name={globalData.name} />
      <article className="px-6 md:px-0">
        <header>
          {post.created_at && (
            <p className="uppercase text-center mb-3 font-bold opacity-60">
              {formatDate(post.created_at)}
            </p>
          )}
          <h1 className="text-3xl md:text-5xl dark:text-white text-center mb-12">
            {post.title}
          </h1>
          {post.description && (
            <p className="text-xl mb-4">{post.description}</p>
          )}
        </header>
        <main>
          <div className="prose dark:prose-dark">
            <MDXRemote {...post.source} components={components} />
          </div>
        </main>
      </article>
      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="absolute -top-32 opacity-30 dark:opacity-50"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}

export const getServerSideProps = async ({ params }) => {
  const post = await getPostBySlug(params.id);

  if (!post) return { notFound: true };

  return {
    props: {
      globalData: getGlobalData(),
      post,
    },
  };
};
