import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Eye,
  FileText,
  Infinity,
  Layers,
  Mail,
  Menu,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { categories, samples, type Sample } from './samples'

const BG_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_230229_7c9bc431-46cf-489a-948d-e8144d8eb5d4.mp4'

// Thay bằng thông tin thật của Elena
const CONTACT_EMAIL = 'elenahooks.media@gmail.com'

const navLinks = [
  { label: 'Trang chủ', href: '#hero', active: true },
  { label: 'Dịch vụ', href: '#services', dropdown: true },
  { label: 'Bài mẫu', href: '#samples' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Hỏi đáp', href: '#faq' },
]

const services = [
  { name: 'Email bán hàng lẻ', inc: 'Một email, tiêu đề và đoạn xem trước, hai phương án tiêu đề để thử.', fit: 'Ra mắt sản phẩm, khuyến mãi, nhắc quay lại.', time: '2 đến 3 ngày làm việc' },
  { name: 'Chuỗi email', inc: '3 đến 8 email có kế hoạch từng email, mục tiêu và lịch gửi.', fit: 'Chào mừng khách mới, ra mắt khóa học, chiến dịch dịp lễ.', time: '5 đến 10 ngày làm việc' },
  { name: 'Landing page', inc: 'Toàn bộ chữ cho một trang: tiêu đề, lợi ích, bằng chứng, hỏi đáp, nút kêu gọi.', fit: 'Khóa học, dịch vụ, chương trình đăng ký.', time: '5 đến 7 ngày làm việc' },
  { name: 'Quảng cáo Facebook', inc: '3 đến 5 bản quảng cáo với tiêu đề, nội dung chính, mô tả và nút.', fit: 'Thử nhiều góc tiếp cận cho cùng một sản phẩm.', time: '3 đến 4 ngày làm việc' },
  { name: 'Bài blog', inc: 'Một bài 700 đến 1.200 chữ, có dàn ý và mô tả meta.', fit: 'Phễu nội dung và trả lời câu hỏi khách hay hỏi.', time: '4 đến 5 ngày làm việc' },
  { name: 'Nội dung website', inc: 'Trang chủ và trang giới thiệu.', fit: 'Doanh nghiệp nhỏ mới làm website.', time: '5 đến 8 ngày làm việc' },
]

const steps = [
  ['01. Nhận brief', 'Điền biểu mẫu ngắn 5 câu hoặc gọi 20 phút. Xác nhận mục tiêu, người đọc, hạn giao.'],
  ['02. Nghiên cứu', 'Đọc đánh giá, bình luận và trang đối thủ, ghi lại những câu khách hàng hay dùng.'],
  ['03. Ý tưởng', 'Gửi 1–2 góc tiếp cận kèm tiêu đề nháp để bạn chọn trước khi viết dài.'],
  ['04. Bản nháp', 'Gửi bản đầy đủ kèm vài dòng giải thích vì sao viết như vậy.'],
  ['05. Chỉnh sửa và bàn giao', 'Sửa theo góp ý và giao bản cuối trên Google Docs.'],
]

const reasons = [
  ['Nghiên cứu trước khi viết', 'Mình đọc đánh giá và bình luận thật của khách hàng trong ngành của bạn.'],
  ['Bản nháp có giải thích', 'Mỗi bài kèm vài dòng về ý tưởng và lý do chọn tiêu đề.'],
  ['Đúng giọng thương hiệu', 'Mình xin 3 bài bạn thích trước khi viết, không áp giọng của mình lên bạn.'],
  ['Không hứa điều không kiểm chứng được', 'Mình tránh cam kết công dụng không có bằng chứng, nhất là ở ngành mỹ phẩm và sức khỏe.'],
  ['Rõ ràng về tiến độ', 'Mình báo ngày giao bản nháp ngay từ đầu và báo sớm nếu có vướng.'],
  ['Rủi ro thấp cho bạn', 'Mình viết thử một email mẫu trước khi bạn quyết định.'],
]

const commitments = [
  'Trả lời mọi tin nhắn trong vòng 24 giờ làm việc',
  'Giao bản nháp đúng ngày đã hẹn, hoặc báo sớm trước ít nhất một ngày',
  '2 vòng chỉnh sửa nằm trong giá',
]

const quickInfo = [
  ['Mảng chính', 'Email bán hàng, landing page'],
  ['Ngành', 'Mỹ phẩm, giáo dục, sức khỏe'],
  ['Giọng văn', 'Thân thiện và chuyên nghiệp'],
  ['Cách làm việc', 'Từ xa, trao đổi qua email và tin nhắn'],
]

// Bản nháp câu trả lời: Elena hãy kiểm tra lại cho đúng thực tế của mình.
const faqs = [
  ['Bạn nhận những loại dự án nào?', 'Email bán hàng (lẻ và chuỗi), landing page, quảng cáo Facebook, bài blog và nội dung website. Mảng mình làm kỹ nhất là email và landing page, trong ba ngành: mỹ phẩm, giáo dục, sức khỏe.'],
  ['Bạn mới bắt đầu, vậy tôi phải tin bạn thế nào?', 'Mình không giấu việc mình đang ở đầu con đường copywriting. Vì vậy mình để bạn tự kiểm chứng: xem 6 bộ bài mẫu, hoặc nhận một email mẫu miễn phí trước khi quyết định. Ưng thì làm tiếp, không ưng thì bạn không mất gì.'],
  ['Thời gian giao bài là bao lâu?', 'Tùy loại: email lẻ 2 đến 3 ngày làm việc, landing page 5 đến 7 ngày, chuỗi email 5 đến 10 ngày. Ngày giao bản nháp được chốt ngay từ đầu, nếu có vướng mình báo sớm.'],
  ['Giá như thế nào?', 'Giá phụ thuộc phạm vi công việc (số email, độ dài trang, mức độ nghiên cứu). Bạn gửi brief, mình báo giá cụ thể trong vòng 24 giờ làm việc.'],
  ['Bạn sửa bài mấy lần?', '2 vòng chỉnh sửa nằm trong giá. Nếu cần thêm, mình báo trước phần chi phí phát sinh, không tự tính.'],
  ['Bạn có dùng AI để viết không?', 'Mình dùng AI như công cụ hỗ trợ (gợi ý góc tiếp cận, rà lỗi), còn nghiên cứu khách hàng, chọn ý và chịu trách nhiệm cho từng câu chữ là việc của mình. Nếu bạn muốn không dùng AI trong dự án, cứ nói ở bước brief.'],
  ['Bạn có bảo mật thông tin khách hàng không?', 'Có. Thông tin bạn gửi chỉ dùng cho dự án của bạn. Nếu cần, mình sẵn sàng ký thỏa thuận bảo mật đơn giản.'],
  ['Nếu tôi không hài lòng với bản nháp thì sao?', 'Mình gửi ý tưởng và tiêu đề nháp trước khi viết dài, nên lệch hướng thường được bắt sớm. Nếu bản nháp vẫn chưa đúng ý, bạn nói rõ chỗ nào chưa ổn, mình sửa trong 2 vòng đã cam kết.'],
  ['Có nhận viết bằng tiếng Anh không?', 'Hiện mình tập trung viết tiếng Việt. Với tiếng Anh, bạn nhắn mình trước để mình xem dự án có phù hợp không.'],
]

const needs = ['Email bán hàng', 'Landing page', 'Quảng cáo Facebook', 'Blog', 'Website', 'Email mẫu miễn phí']

const portraits = [
  { src: '/images/gracy-1.jpg', caption: 'Elena, khi làm việc với khách hàng.' },
  { src: '/images/gracy-2.jpg', caption: 'Elena Nguyễn, copywriter.' },
  { src: '/images/gracy-3.jpg', caption: 'Elena, ngoài giờ viết.' },
]

const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl sm:text-4xl font-medium tracking-tight mb-3">{title}</h2>
      {sub && <p className="text-white/60 text-sm sm:text-base">{sub}</p>}
    </div>
  )
}

function Portrait({ src, caption }: { src: string; caption: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="liquid-glass p-3 rounded-2xl">
      <div className="aspect-[4/5] rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
        {failed ? (
          <span className="text-white/40 text-xs px-4 text-center">Thêm ảnh vào public{src}</span>
        ) : (
          <img src={src} alt={caption} className="w-full h-full object-cover" onError={() => setFailed(true)} />
        )}
      </div>
      <figcaption className="text-xs text-white/60 mt-3 px-1">{caption}</figcaption>
    </figure>
  )
}

function SampleBody({ text }: { text: string }) {
  return (
    <div className="space-y-1.5 text-sm text-white/80 leading-relaxed">
      {text.split('\n').map((line, i) =>
        line.startsWith('## ') ? (
          <h4 key={i} className="text-white font-medium text-base pt-4">{line.slice(3)}</h4>
        ) : line.trim() === '' ? (
          <div key={i} className="h-2" />
        ) : (
          <p key={i}>{line}</p>
        ),
      )}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedSample, setSelectedSample] = useState<Sample | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>('Tất cả')
  const [showMore, setShowMore] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [activeNav, setActiveNav] = useState('#hero')
  const [pastHero, setPastHero] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', what: '', need: needs[0], deadline: '', email: '' })

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveNav('#' + e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = selectedSample ? 'hidden' : ''
  }, [selectedSample])

  const nav = (href: string) => {
    setMenuOpen(false)
    go(href)
  }

  const filtered = samples.filter((s) => activeCategory === 'Tất cả' || s.category === activeCategory)
  const featured = filtered.filter((s) => s.featured)
  const extra = filtered.filter((s) => !s.featured)
  const visible = showMore || activeCategory !== 'Tất cả' ? [...featured, ...extra] : featured

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const body = `1. Tên và thương hiệu: ${form.name}\n2. Bán gì, cho ai: ${form.what}\n3. Cần viết: ${form.need}\n4. Hạn nhận bản nháp: ${form.deadline}\n5. Email liên hệ: ${form.email}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Brief cho Elena')}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  const input = 'w-full bg-white/5 text-white placeholder-white/30 text-sm rounded-lg px-4 py-3 outline-none focus:bg-white/10 transition-colors'

  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-x-hidden">
      <video className="fixed inset-0 w-full h-full object-cover z-0" src={BG_VIDEO} autoPlay muted loop playsInline />
      <div className={`fixed inset-0 z-0 bg-black/45 pointer-events-none transition-opacity duration-500 ${pastHero ? 'opacity-100' : 'opacity-0'}`} />

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-5 sm:px-8 py-5">
        <a href="#hero" onClick={(e) => { e.preventDefault(); nav('#hero') }} className="flex items-center gap-2 text-white font-medium text-base">
          <Infinity size={22} strokeWidth={1.5} />
          <span>Elena Nguyễn</span>
        </a>
        <nav className="hidden md:flex liquid-glass items-center gap-1 rounded-xl px-2 py-2">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={(e) => { e.preventDefault(); nav(l.href) }}
              className={`flex items-center gap-0.5 px-3 py-1.5 rounded-md text-sm transition-colors ${activeNav === l.href ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'}`}>
              {l.label}
              {l.dropdown && <ChevronDown size={13} className="mt-px" />}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => nav('#contact')} className="liquid-glass text-white text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/5 transition-colors">Email mẫu miễn phí</button>
          <button onClick={() => nav('#contact')} className="bg-white text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors">Gửi brief</button>
        </div>
        <button className="md:hidden liquid-glass text-white p-2 rounded-lg" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {menuOpen && (
        <div className="fixed top-[72px] left-4 right-4 z-40 md:hidden liquid-glass rounded-2xl p-4 flex flex-col gap-1 bg-black/40">
          {navLinks.map((l) => (
            <button key={l.label} onClick={() => nav(l.href)}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm ${activeNav === l.href ? 'bg-white/15 text-white' : 'text-white/70'}`}>
              {l.label}
              {l.dropdown && <ChevronDown size={13} />}
            </button>
          ))}
          <div className="flex gap-2 mt-2 pt-3 border-t border-white/10">
            <button onClick={() => nav('#contact')} className="flex-1 liquid-glass text-white text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/5 transition-colors">Email mẫu miễn phí</button>
            <button onClick={() => nav('#contact')} className="flex-1 bg-white text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors">Gửi brief</button>
          </div>
        </div>
      )}

      {/* 1. Hero */}
      <section id="hero" className="relative w-full min-h-screen sm:h-screen overflow-hidden">
        <div className="absolute bottom-0 left-0 z-20 px-6 sm:px-12 pb-10 sm:pb-16 pt-28 max-w-3xl">
          <span className="inline-block liquid-glass px-3.5 py-1.5 rounded-full text-xs text-white/80 mb-4">
            Copywriter email, landing page và quảng cáo · Nhận dự án mới
          </span>
          <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight tracking-tight mb-4">
            Viết đúng điều khách hàng đang nghĩ, để họ bấm mua.
          </h1>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-7 max-w-xl">
            Mình là Elena Nguyễn, copywriter viết email bán hàng, landing page và quảng cáo. Mình tìm hiểu kỹ khách hàng của bạn rồi mới viết chữ đầu tiên, để mỗi bài dễ đọc, đúng giọng thương hiệu và dẫn người đọc tới một hành động cụ thể.
          </p>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <button onClick={() => go('#samples')} className="bg-white text-black text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full hover:bg-white/90 transition-colors">Xem 6 bộ bài mẫu</button>
            <button onClick={() => go('#contact')} className="liquid-glass text-white text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full hover:bg-white/5 transition-colors">Nhận một email mẫu miễn phí</button>
          </div>
          <p className="text-xs text-white/50">Trả lời mọi brief trong vòng 24 giờ làm việc.</p>
          <div className="border-t border-white/10 pt-4 mt-6 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/50">
            {['Email bán hàng', 'Landing page', 'Sales page', 'Quảng cáo Facebook', 'Blog', 'Nội dung website'].map((t, i) => (
              <span key={t}>{i > 0 && '· '}{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Services */}
      <section id="services" className="relative z-10 max-w-6xl mx-auto px-6 sm:px-12 py-20">
        <SectionHead title="Dịch vụ & Phạm vi công việc" sub="Liên hệ để nhận báo giá theo phạm vi công việc." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <article key={s.name} className="liquid-glass rounded-2xl p-6 flex flex-col gap-3">
              <h3 className="text-lg font-medium">{s.name}</h3>
              <p className="text-sm text-white/70"><span className="text-white">Gồm:</span> {s.inc}</p>
              <p className="text-sm text-white/70"><span className="text-white">Phù hợp với:</span> {s.fit}</p>
              <p className="text-sm text-white/70 flex items-center gap-1.5 mt-auto pt-2"><Clock size={14} /> {s.time}</p>
            </article>
          ))}
        </div>
        <div className="liquid-glass rounded-2xl p-6 sm:p-8 mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <h3 className="text-xl font-medium mb-2 flex items-center gap-2"><Sparkles size={18} /> Gói dành cho khách đầu tiên: Email mẫu miễn phí</h3>
            <p className="text-sm text-white/70">Bạn gửi tên thương hiệu và sản phẩm, mình viết một email hoàn chỉnh trong 3 ngày làm việc. Ưng ý thì mình bàn tiếp dự án có phí, không ưng thì thôi.</p>
          </div>
          <button onClick={() => go('#contact')} className="bg-white text-black text-sm font-medium px-5 py-3 rounded-full hover:bg-white/90 transition-colors shrink-0">Nhận email mẫu miễn phí</button>
        </div>
      </section>

      {/* 3. Samples */}
      <section id="samples" className="relative z-10 max-w-6xl mx-auto px-6 sm:px-12 py-20">
        <SectionHead title="6 Bộ Bài Mẫu Chọn Lọc" />
        <span className="inline-block liquid-glass px-3.5 py-1.5 rounded-full text-xs text-white/80 -mt-6 mb-6">
          Tất cả là bài mẫu giả định · Kết quả: Bài mẫu, chưa đo
        </span>
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${activeCategory === c ? 'bg-white text-black' : 'liquid-glass text-white/80 hover:bg-white/5'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((s) => (
            <article key={s.id} className="liquid-glass rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="bg-white/15 text-white text-xs px-2.5 py-1 rounded-full">Bài mẫu</span>
                  <span className="text-white/60 text-xs">{s.industry}</span>
                </div>
                <h3 className="text-lg font-medium mb-2 leading-snug">{s.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{s.summary}</p>
              </div>
              <button onClick={() => setSelectedSample(s)} className="flex items-center gap-2 text-sm text-white hover:text-white/70 transition-colors self-start">
                <Eye size={15} /> Đọc toàn văn bài mẫu <ArrowUpRight size={14} />
              </button>
            </article>
          ))}
        </div>
        {activeCategory === 'Tất cả' && extra.length > 0 && (
          <div className="mt-8 flex justify-center">
            <button onClick={() => setShowMore(!showMore)} className="liquid-glass text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-white/5 transition-colors flex items-center gap-2">
              <Layers size={15} /> {showMore ? 'Thu gọn' : 'Xem thêm bài mẫu'}
            </button>
          </div>
        )}
      </section>

      {/* 4. Process */}
      <section id="process" className="relative z-10 max-w-6xl mx-auto px-6 sm:px-12 py-20">
        <SectionHead title="Quy trình 5 bước" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
          {steps.map(([t, d]) => (
            <div key={t} className="liquid-glass rounded-2xl p-5">
              <h3 className="font-medium mb-2">{t}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <SectionHead title="Sáu lý do nên thuê mình" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {reasons.map(([t, d]) => (
            <div key={t} className="liquid-glass rounded-2xl p-6">
              <Check size={18} className="mb-3" />
              <h3 className="font-medium mb-2">{t}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="liquid-glass rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-medium mb-4">Ba cam kết</h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-white/80">
            {commitments.map((c) => (
              <li key={c} className="flex gap-2"><Check size={16} className="shrink-0 mt-0.5" /> {c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. About */}
      <section id="about" className="relative z-10 max-w-6xl mx-auto px-6 sm:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight mb-6">Mình viết để khách hàng của bạn hiểu ngay, tin được và biết bước tiếp theo.</h2>
            <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed">
              <p>Chào bạn, mình là Elena Nguyễn. Mình viết email bán hàng, landing page và quảng cáo cho các thương hiệu muốn nói chuyện với khách như nói với một người quen: rõ ràng, dễ nghe và có lý do để làm theo.</p>
              <p>Mình không bắt đầu bằng việc viết. Mình bắt đầu bằng việc đọc: đánh giá của khách, bình luận dưới bài của đối thủ, những câu hỏi lặp đi lặp lại trong hộp thư. Những chữ khách tự nói ra thường hay hơn mọi khẩu hiệu mình nghĩ được, nên mình lấy chúng làm nguyên liệu.</p>
              <p>Mình đang ở đầu con đường copywriting và mình không giấu điều đó. Đổi lại, mình làm kỹ: mỗi bản nháp đến tay bạn đều kèm vài dòng giải thích vì sao mình viết như vậy, để bạn đồng ý hay phản biện đều có cơ sở. Sáu bộ bài mẫu trên trang này là cách mình luyện tay trên ba ngành mình quan tâm: mỹ phẩm, giáo dục và sức khỏe.</p>
              <p>Nếu bạn cần một email, một trang đăng ký hay một chuỗi quảng cáo, hãy kể mình nghe về sản phẩm của bạn. Mình sẽ viết thử một email mẫu trước. Bạn thấy hợp thì mình làm tiếp, không hợp thì bạn không mất gì.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-8">
              {quickInfo.map(([k, v]) => (
                <div key={k} className="liquid-glass rounded-xl p-4">
                  <div className="text-xs text-white/50 mb-1">{k}</div>
                  <div className="text-sm">{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 content-start">
            <div className="col-span-2"><Portrait {...portraits[0]} /></div>
            <Portrait {...portraits[1]} />
            <Portrait {...portraits[2]} />
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="relative z-10 max-w-4xl mx-auto px-6 sm:px-12 py-20">
        <SectionHead title="Hỏi đáp" />
        <div className="flex flex-col gap-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="liquid-glass rounded-xl">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}
                className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 text-sm sm:text-base font-medium">
                {q}
                <ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && <p className="px-5 pb-5 text-sm text-white/70 leading-relaxed">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Contact */}
      <section id="contact" className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight mb-4">Bạn có một dự án cần viết? Kể mình nghe.</h2>
            <p className="text-white/70 text-sm sm:text-base mb-6">Gửi vài dòng về thương hiệu và điều bạn cần. Mình trả lời trong vòng 24 giờ làm việc.</p>
            <blockquote className="liquid-glass p-5 rounded-2xl text-sm text-white/80 leading-relaxed mb-6">
              “Nếu bạn muốn làm việc với một copywriter hỏi kỹ trước khi viết, giải thích vì sao mỗi câu nằm ở đó và sửa cùng bạn cho đến khi bản copy đúng ý, hãy nhắn mình, kể cả khi cuối cùng chúng ta không làm việc cùng nhau.”
            </blockquote>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2"><Clock size={15} /> Giờ làm việc: Thứ hai đến thứ sáu, múi giờ Việt Nam</li>
              <li className="flex items-center gap-2"><Mail size={15} /> Email: {CONTACT_EMAIL}</li>
              <li className="flex items-center gap-2"><FileText size={15} /> Zalo/Điện thoại: [thêm số của bạn]</li>
              <li className="flex items-center gap-2"><Send size={15} /> LinkedIn/Facebook: [thêm liên kết của bạn]</li>
            </ul>
          </div>
          <form onSubmit={submit} className="liquid-glass rounded-2xl p-6 sm:p-8 flex flex-col gap-5">
            <label className="text-sm">1. Tên bạn và tên thương hiệu
              <input required className={`${input} mt-2`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ví dụ: Lan, thương hiệu Lúa Dịu" />
            </label>
            <label className="text-sm">2. Bạn bán gì, cho ai?
              <textarea required rows={3} className={`${input} mt-2 resize-none`} value={form.what} onChange={(e) => setForm({ ...form, what: e.target.value })} placeholder="Sản phẩm/dịch vụ và khách hàng chính" />
            </label>
            <div className="text-sm">3. Bạn cần viết gì?
              <div className="flex flex-wrap gap-2 mt-2">
                {needs.map((n) => (
                  <button type="button" key={n} onClick={() => setForm({ ...form, need: n })}
                    className={`px-3.5 py-2 rounded-full text-xs transition-colors ${form.need === n ? 'bg-white text-black' : 'bg-white/5 text-white/70 hover:bg-white/10'}`}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <label className="text-sm">4. Hạn bạn cần nhận bản nháp
              <input className={`${input} mt-2`} value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} placeholder="Ví dụ: trước ngày 20/12" />
            </label>
            <label className="text-sm">5. Email để mình liên hệ
              <input required type="email" className={`${input} mt-2`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="ban@email.com" />
            </label>
            <button type="submit" className="bg-white text-black font-medium w-full py-3 rounded-full hover:bg-white/90 transition-colors">Gửi brief cho Elena</button>
            <p className="text-xs text-white/50 text-center -mt-2">Hoặc <button type="button" onClick={() => setForm({ ...form, need: 'Email mẫu miễn phí' })} className="underline">nhận một email mẫu miễn phí</button> trước.</p>
            {submitted && <p className="text-xs text-white/70 text-center flex items-center justify-center gap-1.5"><Check size={14} /> Ứng dụng email của bạn sẽ mở với nội dung brief, bạn chỉ cần bấm gửi.</p>}
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 px-6 text-center text-xs text-white/50 relative z-10">
        © Elena Nguyễn. Tất cả bài mẫu là bài viết giả định cho thương hiệu tưởng tượng.
      </footer>

      {/* Modal */}
      {selectedSample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={() => setSelectedSample(null)}>
          <div role="dialog" aria-modal="true" className="liquid-glass rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="bg-black/60 flex flex-col min-h-0 max-h-[85vh]">
              <div className="flex items-start justify-between gap-4 p-6 border-b border-white/10">
                <div>
                  <span className="text-xs text-white/60">Bài mẫu · {selectedSample.industry}</span>
                  <h3 className="text-xl font-medium mt-1">{selectedSample.title}</h3>
                </div>
                <button onClick={() => setSelectedSample(null)} className="liquid-glass p-2 rounded-lg" aria-label="Đóng"><X size={16} /></button>
              </div>
              <div className="p-6 overflow-y-auto">
                <SampleBody text={selectedSample.body} />
                <div className="liquid-glass rounded-xl p-4 mt-6">
                  <h4 className="text-sm font-medium mb-1">Lý do viết</h4>
                  <p className="text-sm text-white/70 leading-relaxed">{selectedSample.why}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

