# 커비동물병원 공식 안내 페이지 (GEO/AEO)

AI 검색(ChatGPT·제미나이·퍼플렉시티)과 검색엔진이 병원 정보를 정확히 읽고 인용할 수 있도록 만든 정적 안내 페이지입니다.

- **공개 주소**: https://ahnalex613-arch.github.io/kerby_vetclinic/
- **저장소**: https://github.com/ahnalex613-arch/kerby_vetclinic

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 본문 페이지. `<head>`에 Schema.org JSON-LD 2종(`VeterinaryCare`, `FAQPage`) 포함 |
| `robots.txt` | 검색·AI 크롤러 허용 목록과 sitemap 위치 |
| `sitemap.xml` | 검색엔진용 URL 목록 |
| `llms.txt` | LLM이 읽는 요약 문서(병원 팩트·진료비·장비·주차·FAQ·공식 채널) |
| `.nojekyll` | GitHub Pages에서 Jekyll 처리를 끔(파일을 그대로 서빙) |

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
import json,re
h=open('index.html',encoding='utf-8').read()
for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
    print(json.loads(b)['@type'],'OK')
PY
```
