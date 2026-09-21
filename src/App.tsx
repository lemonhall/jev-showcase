import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'qrcode'
import Scene from './Scene'
import {
  categories,
  curlSample,
  patterns,
  primitives,
  projects,
  snapshotNote,
  stats,
  type CategoryId,
  type Lang,
} from './data'
import { harvested } from './harvested'
import { categoryOrder } from './taxonomy'
import { starsFor } from './stars'

interface Entry {
  id: string
  name: string
  url: string
  cat: CategoryId
  en: string
  zh: string
  tag?: string
  stars?: number
  curated: boolean
}

const PAGE_SIZE = 48

const copy = {
  en: {
    brand: 'JEV MAP',
    brandSub: 'applications · tools · experiments',
    kicker: 'TypeSafe AI · System One model · jev-latest',
    title: 'A map of what people actually build with Jev',
    sub: 'Jev is not a chat model. It takes messy state plus typed questions and returns typed decisions — a choice, a score, a calibrated yes/no — that code can branch on directly. Here is where that idea has already landed.',
    statLabel: 'measured on the live API',
    statEntries: 'projects, tools and posts on this page',
    primitivesTitle: 'Three primitives, three answer shapes',
    primitivesNote: 'Pick by what the answer means, not by how the question sounds. Every question is one of exactly these three.',
    mapTitle: 'The map',
    mapNote: 'Grouped by what the project is for. Hand-picked entries come first; community entries follow, richest repository first.',
    all: 'All',
    search: 'Search name, description or URL…',
    noHits: 'Nothing matches that search.',
    showMore: 'Show more',
    showing: '{shown} of {total} shown',
    patternsTitle: 'Sixteen patterns it keeps being used for',
    patternsNote: 'Each one is a single request. The tags show which primitives the pattern combines.',
    codeTitle: 'One request, three answers',
    codeNote: 'Three independent questions over the same state, answered in one round trip. Question ids are for your code — they are never sent to the model.',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    caveatTitle: 'Listed is not endorsed',
    caveatBody:
      'Most entries come from the community-curated awesome-jev list, which warns about this itself: projects that arrive in same-day batches, share one scaffold and carry a thin commit history can satisfy every inclusion rule and still be unproven. Before adopting anything here, check three things — does the code really call the Jev API, is there a runnable check, and do the numbers have a source?',
    caveatLink: 'Read the warning in awesome-jev',
    footerBuilt: 'Independent roundup of the Jev ecosystem. Content is editorial, links go to third parties.',
    footerLinks: 'Official: typesafe.ai · docs.typesafe.ai · console.typesafe.ai',
    footerLang: 'Language follows your browser and region on first visit; the switch in the header overrides it.',
    shareTitle: 'Share this page',
    shareSubtitle: 'Scan the code or send the link.',
    shareNative: 'Share…',
    shareCopy: 'Copy link',
    shareClose: 'Close',
    qrAlt: 'QR code for this page',
  },
  zh: {
    brand: 'JEV 地图',
    brandSub: '应用 · 工具 · 实验',
    kicker: 'TypeSafe AI · System One 模型 · jev-latest',
    title: '一张"人们到底用 Jev 做了什么"的地图',
    sub: 'Jev 不是聊天模型。它接收杂乱的状态加类型化的问题，返回类型化的决策——一个选项、一个分数、一个有校准的是/否——代码可以直接对它分支。下面这些地方，它已经落地了。',
    statLabel: '来自线上 API 的实测数字',
    statEntries: '本页收录的项目、工具与讨论',
    primitivesTitle: '三种原语，三种答案形状',
    primitivesNote: '按"答案是什么"来选，而不是按问题听起来像什么。每个问题都只能是这三种之一。',
    mapTitle: '地图',
    mapNote: '按用途分组。手工精选的条目排在最前，社区条目按仓库热度排在后面。',
    all: '全部',
    search: '搜索名称、简介或网址…',
    noHits: '没有匹配的条目。',
    showMore: '显示更多',
    showing: '已显示 {shown} / {total}',
    patternsTitle: '它被反复使用的十六个模式',
    patternsNote: '每一个都只是一次请求。标签表示这个模式组合了哪些原语。',
    codeTitle: '一次请求，三个答案',
    codeNote: '三个互相独立的问题共享同一份 state，一次往返全部返回。问题的 id 只给你自己的代码用，不会发给模型。',
    copyLabel: '复制',
    copiedLabel: '已复制',
    caveatTitle: '被收录 ≠ 被背书',
    caveatBody:
      '本页大部分条目来自社区维护的 awesome-jev 清单，而那份清单自己就在提醒这件事：同一个作者同一天批量发布、共享同一套骨架、commit 历史很薄的仓库，可以满足所有收录规则却依然未被验证。采用之前先核三件事——代码是不是真的调了 Jev API、有没有能跑起来的检查、数字有没有出处。',
    caveatLink: '看 awesome-jev 的原文警告',
    footerBuilt: '本站是 Jev 生态的独立整理，内容属于编辑判断，链接指向第三方。',
    footerLinks: '官方：typesafe.ai · docs.typesafe.ai · console.typesafe.ai',
    footerLang: '首次访问时语言按浏览器与所在地区自动判断，右上角的开关可以覆盖它。',
    shareTitle: '分享这个页面',
    shareSubtitle: '扫码，或直接发送链接。',
    shareNative: '分享…',
    shareCopy: '复制链接',
    shareClose: '关闭',
    qrAlt: '本页二维码',
  },
} as const

const CN_REGIONS = new Set(['CN', 'TW', 'HK', 'MO', 'SG'])
const CN_TIMEZONES = /^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Kashgar|Taipei|Hong_Kong|Macau|Singapore)$/i

/** Saved choice → explicit browser language → timezone → (async) IP region → English. */
function detectLang(): Lang {
  try {
    const saved = window.localStorage.getItem('jev-map-lang')
    if (saved === 'zh' || saved === 'en') return saved
  } catch {
    /* storage can be blocked; detection continues */
  }
  const tags = [navigator.language, ...(navigator.languages ?? [])].filter(Boolean).map((tag) => tag.toLowerCase())
  if (tags.some((tag) => tag.startsWith('zh'))) return 'zh'
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''
    if (CN_TIMEZONES.test(zone)) return 'zh'
  } catch {
    /* ignore */
  }
  return 'en'
}

function useReveal(deps: unknown[]) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )
    nodes.forEach((node) => {
      if (!node.classList.contains('in')) observer.observe(node)
    })
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

function format(template: string, values: Record<string, number | string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [autoDetected, setAutoDetected] = useState(false)
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [copied, setCopied] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [qr, setQr] = useState<string>('')
  const userChose = useRef(false)
  const t = copy[lang]

  // language: detect on first mount, then let an IP lookup break ties
  useEffect(() => {
    if (!userChose.current) setLang(detectLang())
    setAutoDetected(true)
  }, [])

  useEffect(() => {
    if (!autoDetected || lang !== 'en') return
    if (Intl.DateTimeFormat().resolvedOptions().timeZone && CN_TIMEZONES.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) return
    const tags = [navigator.language, ...(navigator.languages ?? [])].filter(Boolean).map((tag) => tag.toLowerCase())
    if (tags.some((tag) => tag.startsWith('zh') || tag.startsWith('en'))) return
    let cancelled = false
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 1500)
    fetch('https://api.country.is/', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { country?: string } | null) => {
        if (!cancelled && data?.country && CN_REGIONS.has(data.country) && !userChose.current) setLang('zh')
      })
      .catch(() => undefined)
      .finally(() => window.clearTimeout(timer))
    return () => {
      cancelled = true
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [autoDetected, lang])

  useEffect(() => {
    try {
      window.localStorage.setItem('jev-map-lang', lang)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title =
      lang === 'zh'
        ? 'JEV 地图 · System One 的应用、工具与实验'
        : 'JEV MAP · System One applications, tools & experiments'
  }, [lang])

  useEffect(() => {
    if (!shareOpen) return
    const url = window.location.href
    QRCode.toDataURL(url, { margin: 1, width: 320, color: { dark: '#05060a', light: '#ffffff' } })
      .then(setQr)
      .catch(() => setQr(''))
  }, [shareOpen])

  useReveal([filter, lang, visibleCount, query])

  const entries = useMemo<Entry[]>(() => {
    const curated: Entry[] = projects.map((project) => ({
      id: `curated-${project.id}`,
      name: project.name,
      url: project.url,
      cat: project.category,
      en: project.en,
      zh: project.zh,
      tag: project.tag,
      stars: project.stars ?? starsFor(project.url),
      curated: true,
    }))
    const community: Entry[] = harvested
      .map((item, index) => ({
        id: `community-${index}-${item.name}`,
        name: item.name,
        url: item.url,
        cat: item.cat,
        en: item.en,
        zh: item.zh,
        stars: starsFor(item.url),
        curated: false,
      }))
      .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0) || a.name.localeCompare(b.name))
    return [...curated, ...community]
  }, [])

  const counts = useMemo(() => {
    const base = {} as Record<CategoryId, number>
    categoryOrder.forEach((id) => {
      base[id] = 0
    })
    entries.forEach((entry) => {
      base[entry.cat] = (base[entry.cat] ?? 0) + 1
    })
    return base
  }, [entries])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return entries.filter((entry) => {
      if (filter !== 'all' && entry.cat !== filter) return false
      if (!needle) return true
      return (
        entry.name.toLowerCase().includes(needle) ||
        entry.url.toLowerCase().includes(needle) ||
        entry.en.toLowerCase().includes(needle) ||
        entry.zh.includes(query.trim())
      )
    })
  }, [entries, filter, query])

  const visible = filtered.slice(0, visibleCount)

  const chooseLang = (next: Lang) => {
    userChose.current = true
    setLang(next)
  }

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }, [])

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(curlSample)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }, [])

  const nativeShare = useCallback(async () => {
    const data = { title: document.title, text: t.sub, url: window.location.href }
    if (navigator.share) {
      try {
        await navigator.share(data)
      } catch {
        /* user cancelled */
      }
    } else {
      void copyLink()
    }
  }, [copyLink, t.sub])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShareOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const shareUrl = typeof window === 'undefined' ? '' : window.location.href

  return (
    <div className="page">
      <Scene />

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" />
          <span className="brand-text">
            <strong>{t.brand}</strong>
            <small>{t.brandSub}</small>
          </span>
        </div>
        <div className="topbar-actions">
          <button className="share-btn" onClick={() => setShareOpen(true)} aria-label={t.shareTitle}>
            <span className="share-icon" aria-hidden="true" />
            <span className="share-label">{t.shareTitle}</span>
          </button>
          <div className="lang-switch" role="group" aria-label="language">
            <button className={lang === 'en' ? 'lang-btn active' : 'lang-btn'} onClick={() => chooseLang('en')}>
              EN
            </button>
            <button className={lang === 'zh' ? 'lang-btn active' : 'lang-btn'} onClick={() => chooseLang('zh')}>
              中文
            </button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <section className="hero" data-reveal>
          <p className="kicker">{t.kicker}</p>
          <h1 className="hero-title">{t.title}</h1>
          <p className="hero-sub">{t.sub}</p>

          <div className="stats">
            <div className="stat stat-count">
              <div className="stat-line">
                <span className="stat-value">{entries.length}</span>
                <span className="stat-unit">entries</span>
              </div>
              <div className="stat-label">{t.statEntries}</div>
            </div>
            {stats.map((item) => (
              <div className="stat" key={item.value}>
                <div className="stat-line">
                  <span className="stat-value">{item.value}</span>
                  <span className="stat-unit">{item.unit}</span>
                </div>
                <div className="stat-label">{lang === 'zh' ? item.zh : item.en}</div>
              </div>
            ))}
            <div className="stat-note">{t.statLabel}</div>
          </div>
        </section>

        <section className="section" data-reveal>
          <div className="section-head">
            <h2 className="section-title">{t.primitivesTitle}</h2>
            <p className="section-note">{t.primitivesNote}</p>
          </div>
          <div className="prims">
            {primitives.map((primitive) => (
              <article className="prim-card" key={primitive.id} style={{ ['--accent' as string]: primitive.accent }}>
                <header className="prim-head">
                  <span className="prim-dot" />
                  <span className="prim-id">{primitive.id}</span>
                </header>
                <p className="prim-text">{lang === 'zh' ? primitive.zh : primitive.en}</p>
                <p className="prim-shape">{lang === 'zh' ? primitive.shape_zh : primitive.shape_en}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" data-reveal>
          <div className="section-head">
            <h2 className="section-title">{t.mapTitle}</h2>
            <p className="section-note">{t.mapNote}</p>
          </div>

          <div className="controls">
            <input
              className="search"
              type="search"
              inputMode="search"
              placeholder={t.search}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setVisibleCount(PAGE_SIZE)
              }}
            />
          </div>

          <div className="chips">
            <button
              className={filter === 'all' ? 'chip active' : 'chip'}
              onClick={() => {
                setFilter('all')
                setVisibleCount(PAGE_SIZE)
              }}
            >
              {t.all}
              <span className="chip-count">{entries.length}</span>
            </button>
            {categoryOrder.map((id) => (
              <button
                key={id}
                className={filter === id ? 'chip active' : 'chip'}
                onClick={() => {
                  setFilter(id)
                  setVisibleCount(PAGE_SIZE)
                }}
              >
                {lang === 'zh' ? categories[id].zh : categories[id].en}
                <span className="chip-count">{counts[id] ?? 0}</span>
              </button>
            ))}
          </div>

          {filter !== 'all' && (
            <p className="filter-note">{lang === 'zh' ? categories[filter].note_zh : categories[filter].note_en}</p>
          )}

          {filtered.length === 0 ? (
            <p className="filter-note">{t.noHits}</p>
          ) : (
            <>
              <div className="grid">
                {visible.map((entry) => (
                  <a
                    className="card"
                    key={entry.id}
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-reveal
                  >
                    <div className="card-top">
                      <span className={`card-cat cat-${entry.cat}`}>
                        {lang === 'zh' ? categories[entry.cat].zh : categories[entry.cat].en}
                      </span>
                      {entry.tag && <span className="card-tag">{entry.tag}</span>}
                      {typeof entry.stars === 'number' && entry.stars > 0 && (
                        <span className="card-stars">★ {entry.stars.toLocaleString()}</span>
                      )}
                    </div>
                    <h3 className="card-name">{entry.name}</h3>
                    <p className="card-desc">{lang === 'zh' ? entry.zh : entry.en}</p>
                    <span className="card-link">{entry.url.replace(/^https?:\/\//, '')} ↗</span>
                  </a>
                ))}
              </div>

              <div className="more-row">
                <span className="more-note">{format(t.showing, { shown: visible.length, total: filtered.length })}</span>
                {visible.length < filtered.length && (
                  <button className="more-btn" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                    {t.showMore}
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        <section className="section" data-reveal>
          <div className="section-head">
            <h2 className="section-title">{t.patternsTitle}</h2>
            <p className="section-note">{t.patternsNote}</p>
          </div>
          <div className="pattern-grid">
            {patterns.map((pattern) => (
              <div className="pattern" key={pattern.id}>
                <span className="pattern-name">{lang === 'zh' ? pattern.zh : pattern.en}</span>
                <span className="pattern-prims">
                  {pattern.primitives.map((primitive) => (
                    <span className={`p-chip p-${primitive}`} key={primitive}>
                      {primitive}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" data-reveal>
          <div className="section-head">
            <h2 className="section-title">{t.codeTitle}</h2>
            <p className="section-note">{t.codeNote}</p>
          </div>
          <div className="codewrap">
            <button className="copy-btn" onClick={copyCode}>
              {copied ? t.copiedLabel : t.copyLabel}
            </button>
            <pre>
              <code>{curlSample}</code>
            </pre>
          </div>
        </section>

        <section className="caveat" data-reveal>
          <h2 className="caveat-title">{t.caveatTitle}</h2>
          <p>{t.caveatBody}</p>
          <a href="https://github.com/yibie/awesome-jev" target="_blank" rel="noreferrer noopener">
            {t.caveatLink} ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>{t.footerBuilt}</p>
        <p className="footer-strong">{t.footerLinks}</p>
        <p className="footer-dim">{t.footerLang}</p>
        <p className="footer-dim">{lang === 'zh' ? snapshotNote.zh : snapshotNote.en}</p>
      </footer>

      {shareOpen && (
        <div className="share-backdrop" onClick={() => setShareOpen(false)}>
          <div className="share-sheet" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="share-head">
              <div>
                <h3>{t.shareTitle}</h3>
                <p>{t.shareSubtitle}</p>
              </div>
              <button className="share-close" onClick={() => setShareOpen(false)} aria-label={t.shareClose}>
                ×
              </button>
            </div>
            <div className="qr-box">
              {qr ? <img src={qr} alt={t.qrAlt} width={220} height={220} /> : <div className="qr-placeholder" />}
            </div>
            <p className="share-url">{shareUrl}</p>
            <div className="share-actions">
              <button className="share-primary" onClick={nativeShare}>
                {t.shareNative}
              </button>
              <button className="share-secondary" onClick={copyLink}>
                {copied ? t.copiedLabel : t.shareCopy}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
