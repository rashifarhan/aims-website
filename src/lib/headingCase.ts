/**
 * An imported heading in capitals ("KEY FEATURES") reads in sentence case (Design Doc 5: sentence case). Anything
 * with a lowercase letter is AIMS's own casing and stays as written, acronyms included, and so does a heading with no
 * word of four letters or more ("12V / 24V"), which is a code rather than shouting.
 */
export function headingCase(text: string): string {
  if (/\p{Ll}/u.test(text) || !/\p{Lu}{4}/u.test(text)) return text;
  const lower = text.toLocaleLowerCase("en");
  return lower.charAt(0).toLocaleUpperCase("en") + lower.slice(1);
}
