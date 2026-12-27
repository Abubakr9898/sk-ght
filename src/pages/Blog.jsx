import { Link } from '../router.jsx'
import { POSTS } from '../data/site.js'
import { POST_IMG } from '../data/images.js'
import Icon from '../components/Icon.jsx'
import { CtaBand, PageHead, SectionHead } from '../components/ui.jsx'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="post-card">
      <img src={POST_IMG[post.slug]} alt="" loading="lazy" decoding="async" />
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="more">Read more <Icon name="arrow" size={16} /></span>
    </Link>
  )
}

export default function Blog() {
  return (
    <>
      <PageHead title="Tyre tips" text="Easy tips on tyre sizes, air pressure and safety." crumbs={[{ label: 'Tyre tips' }]} />
      <section className="section section--first">
        <div className="container grid grid--posts">{POSTS.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
      <CtaBand />
    </>
  )
}

export function BlogPost({ slug }) {
  const post = POSTS.find((p) => p.slug === slug)
  return (
    <>
      <PageHead title={post.title} text={`${fmt(post.date)} · ${post.read} read`} crumbs={[{ label: 'Tyre tips', to: '/blog' }, { label: post.title }]} />
      <section className="section section--first">
        <article className="container article">
          <img src={POST_IMG[post.slug]} alt="" />
          <p className="article__lead">{post.excerpt}</p>
          {post.body.map((b) => (b.startsWith('## ') ? <h2 key={b}>{b.slice(3)}</h2> : <p key={b}>{b}</p>))}
        </article>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="More tyre tips" to="/blog" />
          <div className="grid grid--posts">{POSTS.filter((p) => p !== post).slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
