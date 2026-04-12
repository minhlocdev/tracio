import { useCallback, useRef, useState } from 'react';
import type { FlatList, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

type UseOnboardingSwipeParams = {
  pageWidth: number;
  slideCount: number;
};

export const useOnboardingSwipe = <T>({ pageWidth, slideCount }: UseOnboardingSwipeParams) => {
  const listRef = useRef<FlatList<T>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const progress = useSharedValue(0);

  const updateActiveIndex = useCallback((nextIndex: number) => {
    if (activeIndexRef.current === nextIndex) {
      return;
    }

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
  }, []);

  const getIndexFromOffset = useCallback(
    (offsetX: number) => {
      if (slideCount <= 1 || pageWidth <= 0) {
        return 0;
      }

      const rawIndex = Math.round(offsetX / pageWidth);
      return Math.min(Math.max(rawIndex, 0), slideCount - 1);
    },
    [pageWidth, slideCount],
  );

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      if (pageWidth <= 0) {
        return;
      }

      progress.value = event.contentOffset.x / pageWidth;
    },
  });

  const onMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = getIndexFromOffset(event.nativeEvent.contentOffset.x);
      updateActiveIndex(index);
    },
    [getIndexFromOffset, updateActiveIndex],
  );

  const scrollToIndex = useCallback(
    (nextIndex: number) => {
      const boundedIndex = Math.min(Math.max(nextIndex, 0), Math.max(slideCount - 1, 0));

      listRef.current?.scrollToOffset({
        offset: boundedIndex * pageWidth,
        animated: true,
      });

      updateActiveIndex(boundedIndex);
    },
    [pageWidth, slideCount, updateActiveIndex],
  );

  return {
    listRef,
    activeIndex,
    progress,
    onScroll,
    onMomentumScrollEnd,
    scrollToIndex,
  };
};
