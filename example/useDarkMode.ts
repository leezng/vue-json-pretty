import { inject, reactive, ref, watch } from 'vue';
import type { InjectionKey } from 'vue';

export const darkModeKey: InjectionKey<{ isDarkMode: boolean }> = Symbol('darkModeState');

export function useDarkMode() {
  const darkModeState = inject(darkModeKey, () => reactive({ isDarkMode: false }), true);
  const globalDarkModeState = ref(darkModeState.isDarkMode);
  const localDarkMode = ref(darkModeState.isDarkMode ? 'dark' : 'light');

  watch(
    () => darkModeState.isDarkMode,
    newVal => {
      localDarkMode.value = newVal ? 'dark' : 'light';
      globalDarkModeState.value = newVal;
    },
  );

  const toggleLocalDarkMode = () => {
    darkModeState.isDarkMode = !darkModeState.isDarkMode;
    localDarkMode.value = darkModeState.isDarkMode ? 'dark' : 'light';
  };

  return { localDarkMode, toggleLocalDarkMode, globalDarkModeState };
}
