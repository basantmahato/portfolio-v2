import { Helmet } from 'react-helmet-async';
import { profile } from '../data/portfolio';

export default function SEO({
  title = `${profile.name} · ${profile.role}`,
  description = 'Basant Kumar Mahato is a Full Stack Developer building scalable web apps, REST APIs and cross-platform mobile apps with React, Next.js, NestJS, Node.js and React Native.',
  path = '/',
}) {
  const url = `${profile.site}${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={profile.name} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${profile.site}/pf1.webp`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          jobTitle: profile.role,
          url: profile.site,
          sameAs: profile.socials.map((s) => s.href),
        })}
      </script>
    </Helmet>
  );
}
