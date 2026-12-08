import { defined } from '@/_internal';
import { disassembleCompleteCharacter } from '@/core/disassembleCompleteCharacter';
import { transformNLAssimilation } from './transformNLAssimilation';

describe('transformNLAssimilation', () => {
  it('받침이 "ㄱ, ㄴ, ㄷ, ㅁ, ㅂ, ㅇ"이고 다음 음절이 "야, 여, 요, 유, 이, 얘, 예"로 이어지는 경우', () => {
    const current = defined(disassembleCompleteCharacter('맨'));
    const next = defined(disassembleCompleteCharacter('입'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㅁ',
        jungseong: 'ㅐ',
        jongseong: 'ㄴ',
      },
      next: {
        choseong: 'ㄴ',
        jungseong: 'ㅣ',
        jongseong: 'ㅂ',
      },
    });
  });

  it('받침이 "ㄹ"이고 다음 음절이 "야, 여, 요, 유, 이, 얘, 예"로 이어지는 경우', () => {
    const current = defined(disassembleCompleteCharacter('알'));
    const next = defined(disassembleCompleteCharacter('약'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㅇ',
        jungseong: 'ㅏ',
        jongseong: 'ㄹ',
      },
      next: {
        choseong: 'ㄹ',
        jungseong: 'ㅑ',
        jongseong: 'ㄱ',
      },
    });
  });

  it('ㄴ/ㄹ이 되기 위한 조건이지만 다음 음절이 받침이 없는 "이"로 이어지는 경우', () => {
    const current = defined(disassembleCompleteCharacter('랑'));
    const next = defined(disassembleCompleteCharacter('이'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㄹ',
        jungseong: 'ㅏ',
        jongseong: 'ㅇ',
      },
      next: {
        choseong: 'ㅇ',
        jungseong: 'ㅣ',
        jongseong: '',
      },
    });
  });

  it('예외사항 - ㄴ/ㄹ이 되기 위한 조건이지만 현재 음절의 중성의 ∙(아래아)가 하나가 아닐 경우에는 덧나지 않고 연음규칙이 적용된다', () => {
    const current = defined(disassembleCompleteCharacter('양'));
    const next = defined(disassembleCompleteCharacter('이'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㅇ',
        jungseong: 'ㅑ',
        jongseong: 'ㅇ',
      },
      next: {
        choseong: 'ㅇ',
        jungseong: 'ㅣ',
        jongseong: '',
      },
    });
  });

  it('예외사항 - ㄴ/ㄹ이 되기 위한 조건이면서 현재 음절의 중성의 ∙(아래아)가 하나가 아닐 경우지만, 현재 종성이 "자음군 단순화"의 대상이라면 연음규칙이 적용되지 않고 둘 중 하나의 자음만 남고 나머지 자음은 탈락한다', () => {
    const current = defined(disassembleCompleteCharacter('듦'));
    const next = defined(disassembleCompleteCharacter('이'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㄷ',
        jungseong: 'ㅡ',
        jongseong: 'ㅁ',
      },
      next: {
        choseong: 'ㅇ',
        jungseong: 'ㅣ',
        jongseong: '',
      },
    });
  });

  it('예외사항 - 중성이 ㄴ/ㄹ 덧나는 모음이 아니고 받침이 ㄴ·ㄹ인 경우 기존 동작을 유지한다', () => {
    const current = defined(disassembleCompleteCharacter('윤'));
    const next = defined(disassembleCompleteCharacter('여'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㅇ',
        jungseong: 'ㅠ',
        jongseong: 'ㄴ',
      },
      next: {
        choseong: 'ㄴ',
        jungseong: 'ㅕ',
        jongseong: '',
      },
    });
  });

  it('예외사항 - 중성이 ㄴ/ㄹ 덧나는 모음이 아니고 받침이 자음군 단순화나 ㄴ·ㄹ이 아닌 경우 후속 규칙에서 처리되도록 그대로 반환한다', () => {
    const current = defined(disassembleCompleteCharacter('식'));
    const next = defined(disassembleCompleteCharacter('용'));

    expect(transformNLAssimilation(current, next)).toEqual({
      current: {
        choseong: 'ㅅ',
        jungseong: 'ㅣ',
        jongseong: 'ㄱ',
      },
      next: {
        choseong: 'ㅇ',
        jungseong: 'ㅛ',
        jongseong: 'ㅇ',
      },
    });
  });
});
