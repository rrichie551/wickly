// Wickly's look: warm paper, ink type, one serif voice, and colour used only where it means
// something (up, down, levels). Quiet by default so the user's own chart is the loudest thing.

export const colors = {
  paper: '#F5F2EA',
  paper2: '#EEE9DD',
  card: '#FBF9F4',
  ink: '#161513',
  ink2: '#57534B',
  ink3: '#8F8A7F',
  line: '#E3DDCF',
  lineStrong: '#CFC7B5',
  sand: '#E8DFCB',
  up: '#2F7A57',
  upSoft: '#DCEBE2',
  down: '#B0503A',
  downSoft: '#F3DFD7',
  gold: '#B98A2F',
  goldSoft: '#F1E6CC',
  white: '#FFFFFF',
};

export const fonts = {
  serif: 'InstrumentSerif_400Regular',
  serifItalic: 'InstrumentSerif_400Regular_Italic',
  sans: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemi: 'Inter_600SemiBold',
};

export const radius = { sm: 10, md: 16, lg: 22, xl: 30, pill: 999 };
export const space = (n: number) => n * 4;

/** Content stays readable on tablets: one comfortable column, centred. */
export const MAX_CONTENT = 620;
export const MAX_WIDE = 980;

export const text = {
  display: { fontFamily: fonts.serif, fontSize: 42, lineHeight: 46, color: colors.ink, letterSpacing: -0.6 },
  title: { fontFamily: fonts.serif, fontSize: 32, lineHeight: 36, color: colors.ink, letterSpacing: -0.3 },
  heading: { fontFamily: fonts.serif, fontSize: 24, lineHeight: 28, color: colors.ink },
  body: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 24, color: colors.ink2 },
  bodyInk: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 24, color: colors.ink },
  label: { fontFamily: fonts.sansMedium, fontSize: 13, lineHeight: 18, color: colors.ink3, letterSpacing: 0.2 },
  small: { fontFamily: fonts.sans, fontSize: 13, lineHeight: 19, color: colors.ink3 },
  button: { fontFamily: fonts.sansSemi, fontSize: 16, lineHeight: 20 },
} as const;
