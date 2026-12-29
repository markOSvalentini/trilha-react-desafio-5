import rehypePrism from '@mapbox/rehype-prism';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';

import mockPosts from '../data/mock-posts.json';
import { api } from '../services/api';

export const getPosts = async () => {
  if (!api) return mockPosts;

  const { data } = await api.get('/posts', {
    params: { order: 'created_at.desc' },
  });

  return data ?? [];
};

const findPost = async (id) => {
  if (!api) return mockPosts.find((post) => String(post.id) === id);

  const { data } = await api.get('/posts', { params: { id: `eq.${id}` } });

  return data?.[0];
};

export const getPostBySlug = async (id) => {
  const post = await findPost(id);

  if (!post) return null;

  const source = await serialize(post.body ?? '', {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypePrism],
    },
  });

  return { ...post, source };
};
