export const HELP_CHOOSE_OPEN_EVENT = 'iqraa::help-choose:open';

/** Opens the global 4-step "Help me choose a device" Wizard Modal from anywhere. */
export function openHelpChooseModal(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(HELP_CHOOSE_OPEN_EVENT));
}
