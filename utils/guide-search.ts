import type { GuidePostSummary } from '../data/guide-posts'

const normalized = (text: string) => text.normalize('NFKC').toLowerCase().trim()
const compact = (text: string) => normalized(text).replace(/\s+/gu, '')
const synonyms = (text: string) => text
  .replaceAll('웨딩링', '결혼반지').replaceAll('한돈', '1돈')
  .replace(/그[램람]/g, 'g').replaceAll('재는방법', '재는법')

// Alternate names for a specific subject. Only match complete expressions so
// searches for unrelated materials, prices or brands never inherit a suggestion.
const subjects: Record<string, string[]> = {
  'ring-size-measuring-method': ['반지 사이즈', '반지 호수', '반지 사이즈 재는 법'],
  'jongno-ring-size-repair': ['반지 늘리기', '반지 줄이기', '반지 사이즈 조절', '반지 사이즈 줄이기', '반지 크기 수리'],
  'gold-one-don-gram': ['금 무게', '금 1돈', '1돈 몇 g', '1돈 무게', '1돈', '금 1돈 무게', '금 한돈 몇 그램'],
  'white-gold-discoloration-care': ['화이트 골드', '화이트 골드 변색'],
  'plated-jewelry-discoloration-care-guide': ['도금 변색', '금도금 변색'],
  'ring-finger-meaning-guide': ['오른손 약지 반지', '반지 손가락 의미', '왼손 약지 반지'],
  'jongno-14k-couple-ring-quote-checklist': ['커플링 14K', '14K 커플링'],
  'wedding-ring-vs-couple-ring-choice': ['결혼 반지', '웨딩링', '웨딩 밴드'],
  'wedding-ring-production-time': ['결혼반지 제작 기간', '웨딩밴드 제작 기간'],
  'wedding-paemul-yesul-difference': ['결혼 폐물', '패물 뜻', '패물', '예물 뜻'],
  'jongno-baby-gold-ring-purchase-checklist': ['돌 반지', '아기 돌반지', '종로3가 돌반지', '종로 금은방 돌반지', '말띠 돌반지', '말 돌반지'],
  'baby-ring-half-don-one-don-selection': ['반돈 돌반지', '돌반지 반돈'],
  'necklace-bracelet-chain-repair': ['체인 수리', '끊어진 목걸이', '목걸이 체인 수리', '목걸이 잠금장치 교체', '목걸이 수리'],
  'necklace-untangling-guide': ['목걸이 엉킨거 빼는법', '목걸이 머리카락 빼는법', '목걸이 엉킴'],
  'pearl-necklace-restringing': ['진주 목걸이', '진주 목걸이 줄 교체'],
  'pearl-value-factors': ['진주 등급 비교', '무핵진주 뜻'],
  'gold-jewelry-remodeling-cost': ['금 리폼', '리폼 비용', '금 리모델링'],
  'bracelet-size-measuring-guide': ['손목둘레 재는법', '팔찌 사이즈', '손목 둘레'],
  'gold-price-how-to-check': ['금 매입', '금 시세', '오늘 금값', '금 팔 때'],
  'earring-types-guide': ['드롭 귀걸이', '귀걸이 종류'],
  'gold-585-vs-750-selection': ['14K', '18K', '585', '750'],
  'jongno-custom-couple-ring-order': ['금반지 주문제작', '커플링 주문제작'],
  'gold-filled-vermeil-plated-difference': ['버메일 뜻', '골드버메일 뜻'],
}
const subjectIndex = new Map(Object.entries(subjects).flatMap(([slug, terms]) =>
  terms.map(term => [synonyms(compact(term)), slug] as const)))

const shortcuts = [
  { terms: ['금매입', '금팔때', '은매입', '금시세', '오늘금값'], to: '/buy-gold', label: '금·은 매입 상담 안내' },
  { terms: ['말띠돌반지', '말돌반지'], to: '/gallery/pure-gold-horse-baby-ring', label: '말띠 돌반지 디자인 보기' },
  { terms: ['아기돌반지', '돌반지', '종로3가돌반지', '종로금은방돌반지'], to: '/baby-gold', label: '돌반지 디자인과 주문 안내' },
  { terms: ['금반지주문제작', '주문제작', '금리폼', '목걸이제작', '종로목걸이제작'], to: '/custom', label: '참고 사진으로 주문제작 상담' },
  { terms: ['귀족', '종로귀족', '귀족종로', '귀족귀금속', '종로귀족주얼리', '종로귀족귀금속'], to: '/contact', label: '귀족 위치와 영업시간 확인' },
  { terms: ['수리', '목걸이수리', '목걸이끊어짐', '체인수리', '반지늘리기', '반지사이즈조절'], to: '/repair', label: '수리 접수와 준비할 사진' },
  { terms: ['커플링', '커플링14k', '14k커플링'], to: '/couple-ring', label: '커플링 디자인과 주문 안내' },
  { terms: ['웨딩링', '결혼반지', '결혼예물', '예물'], to: '/wedding', label: '결혼예물 구성과 일정 안내' },
]
export const guideShortcut = (query: string) => shortcuts.find(link => link.terms.includes(compact(query)))

export function searchGuidePosts(posts: GuidePostSummary[], query: string) {
  const raw = normalized(query).slice(0, 100)
  if (!raw) return posts
  const phrase = compact(raw)
  const alternate = synonyms(phrase)
  const subject = subjectIndex.get(alternate)
  const words = raw.split(/\s+/u).map(synonyms)
  const results: { post: GuidePostSummary; score: number }[] = []
  for (const post of posts) {
    const original = normalized([post.title, post.description, post.keyword].join(' '))
    const text = compact(original)
    // Keep original editorial order for equal matches, including pagination.
    const score = post.slug === subject ? 5
      : original.includes(raw) ? 4
        : text.includes(phrase) ? 3
          : phrase !== alternate && synonyms(text).includes(alternate) ? 2
            : words.length > 1 && words.every(word => text.includes(word)) ? 1
              : 0
    if (score) results.push({ post, score })
  }
  return results.sort((a, b) => b.score - a.score).map(item => item.post)
}
