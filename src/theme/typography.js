// Headline -> Be Vietnam Pro, Body/Label -> Work Sans (per style tile)
export const fonts = {
  headline: 'BeVietnamPro_700Bold',
  headlineSemi: 'BeVietnamPro_600SemiBold',
  headlineMedium: 'BeVietnamPro_500Medium',
  body: 'WorkSans_400Regular',
  bodyMedium: 'WorkSans_500Medium',
  bodySemiBold: 'WorkSans_600SemiBold',
  bodyBold: 'WorkSans_700Bold',
};

export const typography = {
  h1: { fontFamily: fonts.headline, fontSize: 28 },
  h2: { fontFamily: fonts.headline, fontSize: 22 },
  h3: { fontFamily: fonts.headlineSemi, fontSize: 18 },
  body: { fontFamily: fonts.body, fontSize: 15 },
  bodyMedium: { fontFamily: fonts.bodyMedium, fontSize: 15 },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13 },
  caption: { fontFamily: fonts.body, fontSize: 12 },
  button: { fontFamily: fonts.bodySemiBold, fontSize: 16 },
};

export default typography;
