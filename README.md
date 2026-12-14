# 커비동물병원 공식 안내 페이지 (GEO/AEO)

AI 검색(ChatGPT·제미나이·퍼플렉시티)과 검색엔진이 병원 정보를 정확히 읽고 인용할 수 있도록 만든 정적 안내 페이지입니다.

- **공개 주소**: https://ahnalex613-arch.github.io/kerby_vetclinic/
- **저장소**: https://github.com/ahnalex613-arch/kerby_vetclinic

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 한국어 본문 페이지(2026-12-14 1페이지 에디토리얼 디자인). `<head>`에 Schema.org JSON-LD `@graph` 1블록 — `VeterinaryCare` · `Person`(안정근) · `OfferCatalog`(검진 6·췌장염 2) · `WebSite` · `FAQPage`(8문항) |
| `en.html` | 영어 전용 페이지 (같은 디자인·같은 진료비, 영어 JSON-LD 2종) |
| `ja.html` | 일본어 전용 페이지 (같은 디자인·같은 진료비, 일본어 JSON-LD 2종) |
| `zh.html` | 중국어 간체 전용 페이지 (같은 디자인·같은 진료비, 간체 JSON-LD 2종) |
| `zh-tw.html` | 대만 번체 중국어 전용 페이지 (같은 디자인·같은 진료비, 번체 JSON-LD 2종) |
| `es.html` | 스페인어 전용 페이지 (같은 디자인·같은 진료비, 스페인어 JSON-LD 2종) |
| `fr.html` | 프랑스어 전용 페이지 (같은 디자인·같은 진료비, 프랑스어 JSON-LD 2종) |
| `robots.txt` | 검색·AI 크롤러 허용 목록과 sitemap 위치 |
| `sitemap.xml` | 검색엔진용 URL 목록 (7개 언어 URL + 상호 `hreflang` alternate) |
| `llms.txt` | LLM이 읽는 요약 문서(병원 팩트·진료비·장비·주차·FAQ·공식 채널·언어별 페이지) |
| `assets/img/` | 한국어 페이지 이미지. `hero.jpg`(히어로) · `doctor.jpg`(원장) · `s01-skin`·`s02-ear`·`s03-check`·`s04-senior`·`s05-room`(진료 01~05) · `facade.jpg`(외관) · `og.jpg`(SNS 공유 1200×630) |
| `assets/booking.css` · `assets/booking.js` | 9개 언어 공용 사전예약·사전결제 모달(상품 8종 카드 그리드, 네이버 예약·계좌·카톡/전화) |
| `assets/kerby_linktree_qr.png` | 링크트리 QR PNG(1000×1000). 이전 디자인 언어 페이지 예약 섹션 카드가 쓴다(한국어 index는 사전예약 모달로 대체) |
| `.nojekyll` | GitHub Pages에서 Jekyll 처리를 끔(파일을 그대로 서빙) |

## 한국어 페이지 디자인 (2026-12-14)

- 크림(`#fbf7f0`) 바탕 + 세리프 제목(Noto Serif KR) + 본문 Pretendard, 딥네이비(`#16283c`) 버튼 조합의 1페이지 구성. 순서: 히어로 → 병원 소개·원장 → 진료 01~05 → 장비 → 진료비(기존 표 그대로 재사용) → FAQ 8 → 오시는 길 → 예약.
- 이미지는 **실제 병원 사진**(원장 증명사진·고양이 귀 진료·진료실·외관)과 **연출 컷**(히어로·피부 01·검진 03·노령견 04, `images` 명령으로 생성)을 함께 쓴다. 다른 사이트의 이미지·문구는 쓰지 않는다. 바꿀 때는 `assets/img/` 파일만 같은 이름으로 교체하면 된다.
- 진료비 표는 이전 페이지의 표 마크업(`table.price-table`, `td.amount`)을 그대로 쓰므로 `booking.js`가 행마다 `+사전예약` 버튼을 자동 삽입한다. 표를 고칠 때 클래스 이름을 바꾸지 않는다.

## 다국어 페이지 (9개 언어)

`index.html`(KR) · `en.html` · `ja.html` · `zh.html`(CN) · `zh-tw.html`(TW) · `es.html` · `fr.html` 일곱 장은 **같은 `<style>` 블록과 같은 팩트**를 쓰고 본문만 각 언어로 번역한 페이지입니다. 헤더 우측 `KR EN JP CN TW ES FR` 전환기와 `<head>`의 `hreflang`(ko·en·ja·zh-Hans·zh-Hant·es·fr·x-default)이 서로 연결되어 있고, `sitemap.xml`에도 7개 URL이 모두 등록되어 있습니다.

- **외국어 응대 안내**(원내 실시간 번역기·서면 번역, 영어·일본어·중국어 간체·번체·스페인어·프랑스어)는 7개 페이지 본문(clinic-card 언어 행·핵심 요약·FAQ 1건)과 `VeterinaryCare` JSON-LD의 `availableLanguage`·`knowsLanguage`·`additionalProperty`, `FAQPage` JSON-LD 질문 1건, `llms.txt`에 함께 들어 있다. 문구를 고칠 때도 7개 페이지를 같이 고친다.
- **진료비·시간·주소를 고칠 때는 7개 HTML + `sitemap.xml` + `llms.txt`를 함께 고친다.** 숫자는 각 언어 표기만 다르고(예: 5,000원 / ₩5,000 / 5 000 wons) 값은 같아야 한다.
- **한국어 index는 2026-12-14 새 디자인으로 분리**되어 언어 페이지와 CSS를 공유하지 않는다(index의 `<style>`은 index 전용). 언어 페이지(en·ja·zh·zh-tw·es·fr·ru·vi)는 이전 디자인을 유지하며, 아래 주입 명령은 **그 언어 페이지들끼리** 쓸 때만 유효하다. 한국어와 같은 디자인으로 언어 페이지를 맞추려면 각 페이지 본문 구조를 새 마크업으로 옮겨야 한다.

```bash
python3 - <<'PY'
import re
css = re.search(r'<style>(.*?)</style>', open('index.html', encoding='utf-8').read(), re.S).group(1).strip()
for f in ['en.html','ja.html','zh.html','zh-tw.html','es.html','fr.html']:
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'/\*__SHARED_CSS_START__\*/.*?/\*__SHARED_CSS_END__\*/',
               lambda m: '/*__SHARED_CSS_START__*/\n' + css + '\n/*__SHARED_CSS_END__*/', s, flags=re.S)
    open(f, 'w', encoding='utf-8').write(s)
PY
```

- 한 페이지의 `hreflang` 목록을 바꾸면 7개 페이지 모두 같은 목록을 갖도록 함께 바꾼다.

## 모바일 바로가기 QR (이전 디자인 언어 페이지)

한국어 index는 하단 고정 바(전화·사전예약)와 사전예약 모달로 대체했다. 언어 페이지에는 PC 방문자가 스마트폰으로 스캔하도록 **예약 섹션(`.contact`)의 채널 링크 격자(`.links`) 바로 아래**에 QR 카드(`.qr-card`)를 둔다.

- 이미지: `assets/kerby_linktree_qr.png` → `https://linktr.ee/kerby_vetclinic` (QR 자체를 탭하면 링크트리가 열려 모바일에서도 쓸 수 있다)
- 문구: `Mobile` 라벨 + 각 언어 제목·설명 1줄 + `linktr.ee/kerby_vetclinic` 링크. 페이지를 추가하면 같은 카드와 그 언어 문구를 함께 넣는다.
- QR을 새로 만들면(링크트리 주소가 바뀌면) 같은 파일 이름으로 덮어쓰고 9개 페이지는 그대로 둔다.

## 수정하고 다시 올리는 방법

GitHub Pages가 **`gh-pages` 브랜치**를 바라보고 있으므로, 수정한 내용은 `main`과 `gh-pages` 양쪽에 올려야 실제 사이트에 반영됩니다.

```bash
cd documents/커비동물병원-GEO웹
# 파일 수정 후
git add -A
git commit -m "수정 내용"
git push origin main
git push origin main:gh-pages
```

## 꼭 지킬 것

- **진료비·진료시간·주소·전화가 바뀌면 한 곳만 고치지 말고 함께 고친다**: 화면 본문, `index.html`의 JSON-LD(`priceRange`, `makesOffer`, `openingHoursSpecification`), `sitemap.xml`의 `lastmod`, `llms.txt`.
- **URL을 바꾸면**(저장소 이름 변경·사용자 지정 도메인) `index.html`의 `canonical`·`og:url`·JSON-LD `@id`, `sitemap.xml`, `robots.txt`의 `Sitemap`, `llms.txt`의 링크를 함께 바꾼다.
- **수의사법상 쓰지 않는 표현**: 최고·최초·유일·1위·최저가·가장 저렴한·전문병원·전문의·완치·100%·무료치료·발모 보장, 타 병원 비방. (`특화` 대신 `중심·집중`을 쓴다)
- 입원·응급·중증 수술 미진행 고지와 비대면 진료 미시행 문구는 지우지 않는다.
- 사업자등록번호·주소·전화는 공개 정보만 쓴다. 개인 휴대폰·자택 주소는 넣지 않는다.

## 검증

```bash
python3 - <<'PY'
import json, re
for f in ['index.html','en.html','ja.html','zh.html','zh-tw.html','es.html','fr.html','ru.html','vi.html']:
    h = open(f, encoding='utf-8').read()
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        d = json.loads(b)
        print(f, d.get('@type') or [n['@type'] for n in d.get('@graph', [])], 'OK')
PY
```
