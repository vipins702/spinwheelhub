// English copy for the shared tool chrome, plus the shape a translation must fill in.
//
// Every component takes its labels as an optional prop that defaults to these. That way
// the English pages are untouched, and a localised page overrides only what it needs.

export interface NameListLabels {
    import: string
    importAria: string
    tidy: string
    tidyTitle: string
    save: string
    clear: string
    cleared: string
    hint: string
}

export interface WheelLabels {
    settings: string
    fullscreen: string
    exit: string
    exitFullscreenTitle: string
    fullscreenTitle: string
    spin: string
    wheelSettings: string
    duringSpin: string
    sound: string
    soundTicking: string
    soundClick: string
    soundBell: string
    soundNone: string
    volume: string
    appearance: string
    displayDuplicates: string
    spinSlowly: string
    clapping: string
    spinTime: string
    maxNames: string
    maxNamesNote: string
    congratulations: string
    winnerIs: string
    meaning: string
    spinAgain: string
    shareResult: string
    close: string
}

export interface NamePickerLabels {
    allWheels: string
    namesLabel: string
    removeAfter: string
    putBack: string
    pick: string
    pickedSoFar: string
    copy: string
    copied: string
    clear: string
    allPicked: string
    addNames: string
    babyPrompt: string
    babyLink: string
    faqHeading: string
    list: NameListLabels
    wheel: WheelLabels
}

export const EN_NAME_LIST: NameListLabels = {
    import: 'Import',
    importAria: 'Import names from a file',
    tidy: 'Tidy',
    tidyTitle: 'Split names on commas and remove duplicates',
    save: 'Save',
    clear: 'Clear',
    cleared: 'List cleared.',
    hint: 'Import a .txt or .csv file, or paste names separated by commas and press Tidy. Your list stays in this browser.',
}

export const EN_WHEEL: WheelLabels = {
    settings: 'Settings',
    fullscreen: 'Fullscreen',
    exit: 'Exit',
    exitFullscreenTitle: 'Exit fullscreen',
    fullscreenTitle: 'Fullscreen (great for classrooms)',
    spin: 'Spin the Wheel!',
    wheelSettings: 'Wheel Settings',
    duringSpin: 'During spin',
    sound: 'Sound',
    soundTicking: 'Ticking sound',
    soundClick: 'Click sound',
    soundBell: 'Bell sound',
    soundNone: 'None',
    volume: 'Volume',
    appearance: 'Appearance',
    displayDuplicates: 'Display duplicates',
    spinSlowly: 'Spin slowly',
    clapping: 'Clapping sound on result',
    spinTime: 'Spin time (seconds)',
    maxNames: 'Max number of names visible on the wheel',
    maxNamesNote: 'All names in the text-box have the same chance of winning, regardless of this value.',
    congratulations: 'Congratulations!',
    winnerIs: 'The winner is:',
    meaning: 'Meaning:',
    spinAgain: '🎯 Spin Again',
    shareResult: 'Share this result',
    close: 'Close',
}

export const EN_NAME_PICKER: NamePickerLabels = {
    allWheels: 'All Wheels',
    namesLabel: 'Names (one per line)',
    removeAfter: 'Remove names after they are picked',
    putBack: 'Put everyone back',
    pick: 'Pick without spinning',
    pickedSoFar: 'Picked so far',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    allPicked: 'Everyone has been picked.',
    addNames: 'Add some names to start.',
    babyPrompt: 'Looking for baby names? Try the',
    babyLink: 'baby name wheel',
    faqHeading: 'Questions people ask',
    list: EN_NAME_LIST,
    wheel: EN_WHEEL,
}

/** Shallow-merge a partial translation over the English defaults. */
export const mergeLabels = <T extends object>(base: T, override?: Partial<T>): T =>
    override ? { ...base, ...override } : base
