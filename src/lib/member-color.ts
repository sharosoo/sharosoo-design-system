/**
 * 사람을 구분하는 색.
 *
 * 한 화면에서 겹치지 않고, 한 번 정해지면 바뀌지 않아야 한다. 그래서 색 값이 아니라
 * 팔레트 인덱스를 사람마다 저장해 두고 쓴다. 목록 순서나 이름 해시로 고르면 사람이
 * 빠질 때 색이 밀리거나 겹친다.
 *
 * OKLCH 로 적는다. `L` 이 눈이 느끼는 밝기라 색상만 돌려도 밝기와 글자 대비가 고르다.
 */
export const MEMBER_COLOR_COUNT = 20;

/**
 * 색상환을 20칸(18°)으로 나누고 인덱스는 7칸씩 뛰어 돈다. 7과 20이 서로소라
 * 스무 색을 하나도 빠뜨리지 않고 다 쓰면서, 이웃한 인덱스끼리는 126° 떨어진다.
 * 두세 명뿐인 모임에서 비슷한 색이 나란히 붙는 걸 막는다.
 */
const HUE_STEP = 360 / MEMBER_COLOR_COUNT;
const HUE_STRIDE = 7;

export interface MemberColors {
  background: string;
  text: string;
}

export function memberColors(color: number): MemberColors {
  const slot = ((color % MEMBER_COLOR_COUNT) + MEMBER_COLOR_COUNT) % MEMBER_COLOR_COUNT;
  const hue = (slot * HUE_STRIDE * HUE_STEP) % 360;
  return {
    background: `light-dark(oklch(0.9 0.075 ${hue}), oklch(0.8 0.09 ${hue}))`,
    text: `light-dark(oklch(0.42 0.12 ${hue}), oklch(0.3 0.11 ${hue}))`,
  };
}
