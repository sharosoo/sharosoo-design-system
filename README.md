# Sharosoo 디자인 시스템

제 앱들에 쓰는 디자인을 모아 둔 저장소예요. **참고용**으로 공개했어요.

## 요약

- **바탕**: Meta가 공개한 [Astryx](https://github.com/meta/astryx) 컴포넌트를 그대로 쓰고, 그 위에 테마를 얹었어요. (React 19.3, Astryx 0.7.34)
- **테마 "먹과 인주"**: 종이색 바탕, 흰 카드, 먹색 글자와 버튼. 가장 중요한 표시 하나에만 인주색을 써요. 글꼴은 Pretendard, 다크 모드도 돼요.
- **직접 만든 것**: Astryx에 없거나 자주 같이 쓰는 조합 7개와 폼 연결만 있어요.

<img src="docs/gallery.webp" alt="라이트 모드의 색, 글자, 컴포넌트 전체 화면" width="640">

<img src="docs/dark.png" alt="다크 모드 화면" width="640">

## 어디에 뭐가 있나요

| 위치 | 내용 |
| --- | --- |
| `src/styles/theme.css` | 색, 글자, 모서리, 움직임. 디자인은 거의 여기서 정해져요 |
| `src/components` | 섹션 카드, 멤버 아바타, 날짜 입력, 입력 묶음, 공유 버튼, 하단 버튼 막대, 점수 위치 막대 |
| `src/forms` | TanStack Form과 Astryx 입력창을 잇는 코드 |
| `src/lib` | 금액·날짜 표시, 공유하기, 사람 구분 색 |
| `gallery` | 위 사진의 화면 |

## 직접 띄워 보기

[Bun](https://bun.sh)이 필요해요.

```bash
bun install
bun run dev
```
