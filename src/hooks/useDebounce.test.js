import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useDebounce from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('delays updating the debounced value until after the delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'elec', delay: 300 } }
    );

    expect(result.current).toBe('elec');

    rerender({ value: 'electrician', delay: 300 });
    expect(result.current).toBe('elec');

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('elec');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe('electrician');
  });
});
