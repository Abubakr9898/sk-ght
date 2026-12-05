import { useState } from 'react'
import { Link } from '../router.jsx'
import { POSTS } from '../data/site.js'
import { IMG, POST_IMG } from '../data/images.js'
import Icon from '../components/Icon.jsx'
import { CtaBand, PageHero, Photo } from '../components/ui.jsx'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function PostCard({ post, delay = 0, big = false }) {
  return (
    <Link to={`/blog/${post.slug}`} className={`post-card ${big ? 'post-card--big' : ''}`} data-reveal style={{ '--delay': `${delay}s` }}>
      <Photo src={POST_IMG[post.slug]} alt="" className="post-card__media">
        <span className="post-card__cat">{post.category}</span>
      </Photo>
      <div className="post-card__body">
        <span className="post-card__meta">{fmt(post.date)} · {post.read} read</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="post-card__more">Read more <Icon name="arrow" size={16} /></span>
      </div>
    </Link>
  )
}

export default function Blog() {
  const cats = ['All', ...new Set(POSTS.map((p) => p.category))]
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? POSTS : POSTS.filter((p) => p.category === cat)
  const [first, ...rest] = list
  return (
    <>
      <PageHero eyebrow="Tyre talk" title="The SK Ellahi Blog" text="Straight-talking guides on tyre sizes, safety, maintenance and choosing the right tyre for Pakistani roads." crumbs={[{ label: 'Blog' }]} image={IMG.treadMacro} />
      <section className="section">
        <div className="container">
          <div className="chips" data-reveal>
            {cats.map((c) => (
              <button key={c} className={`chip ${cat === c ? 'is-active' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          {first && <div className="post-feature"><PostCard post={first} big /></div>}
          <div className="post-grid">
            {rest.map((p, i) => <PostCard key={p.slug} post={p} delay={i * 0.06} />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function BlogPost({ slug }) {
  const post = POSTS.find((p) => p.slug === slug)
  if (!post) return null
  const others = POSTS.filter((p) => p.slug !== slug).slice(0, 3)
  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]} image={POST_IMG[post.slug]}>
        <p className="post-meta">{fmt(post.date)} · {post.read} read · By SK Ellahi Team</p>
      </PageHero>
      <section className="section section--tight">
        <div className="container article-wrap">
          <article className="article" data-reveal>
            <p className="article__lead">{post.excerpt}</p>
            {post.body.map((b, i) =>
              b.startsWith('## ') ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>,
            )}
          </article>
          <aside className="article-aside" data-reveal>
            <div className="aside-card">
              <Photo src={IMG.shopMechanic} alt="" className="aside-card__photo" />
              <h4>Need help choosing?</h4>
              <p>Send us your tyre size or vehicle model and we will suggest the best options.</p>
              <Link to="/contact" className="btn btn--primary btn--sm"><span>Ask an expert</span></Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container">
          <h2 className="h3 more-title">Keep reading</h2>
          <div className="post-grid">
            {others.map((p, i) => <PostCard key={p.slug} post={p} delay={i * 0.06} />)}
          </div>
        </div>
      </section>
    </>
  )
}
