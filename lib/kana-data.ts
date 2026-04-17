export type KanaType = 'hiragana' | 'katakana';

export interface Kana {
  char: string;
  romaji: string;
  origin: string;
  row: string;
  updatedAt?: string;
}

export const HIRAGANA_DATA: Kana[] = [
  // A-line
  { char: 'あ', romaji: 'a', origin: '安', row: 'あ行' },
  { char: 'い', romaji: 'i', origin: '以', row: 'あ行' },
  { char: 'う', romaji: 'u', origin: '宇', row: 'あ行' },
  { char: 'え', romaji: 'e', origin: '衣', row: 'あ行' },
  { char: 'お', romaji: 'o', origin: '於', row: 'あ行' },
  // Ka-line
  { char: 'か', romaji: 'ka', origin: '加', row: 'か行' },
  { char: 'き', romaji: 'ki', origin: '几', row: 'か行' },
  { char: 'く', romaji: 'ku', origin: '久', row: 'か行' },
  { char: 'け', romaji: 'ke', origin: '计', row: 'か行' },
  { char: 'こ', romaji: 'ko', origin: '己', row: 'か行' },
  // Sa-line
  { char: 'さ', romaji: 'sa', origin: '左', row: 'さ行' },
  { char: 'し', romaji: 'shi', origin: '之', row: 'さ行' },
  { char: 'す', romaji: 'su', origin: '寸', row: 'さ行' },
  { char: 'せ', romaji: 'se', origin: '世', row: 'さ行' },
  { char: 'そ', romaji: 'so', origin: '曾', row: 'さ行' },
  // Ta-line
  { char: 'た', romaji: 'ta', origin: '太', row: 'た行' },
  { char: 'ち', romaji: 'chi', origin: '知', row: 'た行' },
  { char: 'つ', romaji: 'tsu', origin: '州', row: 'た行' },
  { char: 'て', romaji: 'te', origin: '天', row: 'た行' },
  { char: 'と', romaji: 'to', origin: '止', row: 'た行' },
  // Na-line
  { char: 'な', romaji: 'na', origin: '奈', row: 'な行' },
  { char: 'に', romaji: 'ni', origin: '仁', row: 'な行' },
  { char: 'ぬ', romaji: 'nu', origin: '奴', row: 'な行' },
  { char: 'ね', romaji: 'ne', origin: '祢', row: 'な行' },
  { char: 'の', romaji: 'no', origin: '乃', row: 'な行' },
  // Ha-line
  { char: 'は', romaji: 'ha', origin: '波', row: 'は行' },
  { char: 'ひ', romaji: 'hi', origin: '比', row: 'は行' },
  { char: 'ふ', romaji: 'fu', origin: '不', row: 'は行' },
  { char: 'へ', romaji: 'he', origin: '部', row: 'は行' },
  { char: 'ほ', romaji: 'ho', origin: '保', row: 'は行' },
  // Ma-line
  { char: 'ま', romaji: 'ma', origin: '末', row: 'ま行' },
  { char: 'み', romaji: 'mi', origin: '美', row: 'ま行' },
  { char: 'む', romaji: 'mu', origin: '武', row: 'ま行' },
  { char: 'め', romaji: 'me', origin: '女', row: 'ま行' },
  { char: 'も', romaji: 'mo', origin: '毛', row: 'ま行' },
  // Ya-line
  { char: 'や', romaji: 'ya', origin: '也', row: 'や行' },
  { char: '', romaji: '', origin: '', row: 'や行' },
  { char: 'ゆ', romaji: 'yu', origin: '由', row: 'や行' },
  { char: '', romaji: '', origin: '', row: 'や行' },
  { char: 'よ', romaji: 'yo', origin: '与', row: 'や行' },
  // Ra-line
  { char: 'ら', romaji: 'ra', origin: '良', row: 'ら行' },
  { char: 'り', romaji: 'ri', origin: '利', row: 'ら行' },
  { char: 'る', romaji: 'ru', origin: '留', row: 'ら行' },
  { char: 'れ', romaji: 're', origin: '礼', row: 'ら行' },
  { char: 'ろ', romaji: 'ro', origin: '吕', row: 'ら行' },
  // Wa-line
  { char: 'わ', romaji: 'wa', origin: '和', row: 'わ行' },
  { char: '', romaji: '', origin: '', row: 'わ行' },
  { char: '', romaji: '', origin: '', row: 'わ行' },
  { char: 'を', romaji: 'wo', origin: '远', row: 'わ行' },
  { char: 'ん', romaji: 'n', origin: '无', row: 'わ行' },
];

export const KATAKANA_DATA: Kana[] = [
  // A-line
  { char: 'ア', romaji: 'a', origin: '阿', row: 'ア行' },
  { char: 'イ', romaji: 'i', origin: '伊', row: 'ア行' },
  { char: 'ウ', romaji: 'u', origin: '宇', row: 'ア行' },
  { char: 'エ', romaji: 'e', origin: '江', row: 'ア行' },
  { char: 'オ', romaji: 'o', origin: '於', row: 'ア行' },
  // Ka-line
  { char: 'カ', romaji: 'ka', origin: '加', row: 'カ行' },
  { char: 'キ', romaji: 'ki', origin: '幾', row: 'カ行' },
  { char: 'ク', romaji: 'ku', origin: '久', row: 'カ行' },
  { char: 'ケ', romaji: 'ke', origin: '介', row: 'カ行' },
  { char: 'コ', romaji: 'ko', origin: '己', row: 'カ行' },
  // Sa-line
  { char: 'サ', romaji: 'sa', origin: '散', row: 'サ行' },
  { char: 'シ', romaji: 'shi', origin: '之', row: 'サ行' },
  { char: 'ス', romaji: 'su', origin: '须', row: 'サ行' },
  { char: 'セ', romaji: 'se', origin: '世', row: 'サ行' },
  { char: 'ソ', romaji: 'so', origin: '曾', row: 'サ行' },
  // Ta-line
  { char: 'タ', romaji: 'ta', origin: '多', row: 'タ行' },
  { char: 'チ', romaji: 'chi', origin: '千', row: 'タ行' },
  { char: 'ツ', romaji: 'tsu', origin: '川', row: 'タ行' },
  { char: 'テ', romaji: 'te', origin: '天', row: 'タ行' },
  { char: 'ト', romaji: 'to', origin: '止', row: 'タ行' },
  // Na-line
  { char: 'ナ', romaji: 'na', origin: '奈', row: 'ナ行' },
  { char: 'ニ', romaji: 'ni', origin: '仁', row: 'ナ行' },
  { char: 'ヌ', romaji: 'nu', origin: '奴', row: 'ナ行' },
  { char: 'ネ', romaji: 'ne', origin: '祢', row: 'ナ行' },
  { char: 'ノ', romaji: 'no', origin: '乃', row: 'ナ行' },
  // Ha-line
  { char: 'ハ', romaji: 'ha', origin: '八', row: 'ハ行' },
  { char: 'ヒ', romaji: 'hi', origin: '比', row: 'ハ行' },
  { char: 'フ', romaji: 'fu', origin: '不', row: 'ハ行' },
  { char: 'ヘ', romaji: 'he', origin: '部', row: 'ハ行' },
  { char: 'ホ', romaji: 'ho', origin: '保', row: 'ハ行' },
  // Ma-line
  { char: 'マ', romaji: 'ma', origin: '末', row: 'マ行' },
  { char: 'ミ', romaji: 'mi', origin: '三', row: 'マ行' },
  { char: 'ム', romaji: 'mu', origin: '牟', row: 'マ行' },
  { char: 'メ', romaji: 'me', origin: '女', row: 'マ行' },
  { char: 'モ', romaji: 'mo', origin: '毛', row: 'マ行' },
  // Ya-line
  { char: 'ヤ', romaji: 'ya', origin: '也', row: 'ヤ行' },
  { char: '', romaji: '', origin: '', row: 'ヤ行' },
  { char: 'ユ', romaji: 'yu', origin: '由', row: 'ヤ行' },
  { char: '', romaji: '', origin: '', row: 'ヤ行' },
  { char: 'ヨ', romaji: 'yo', origin: '与', row: 'ヤ行' },
  // Ra-line
  { char: 'ラ', romaji: 'ra', origin: '良', row: 'ラ行' },
  { char: 'リ', romaji: 'ri', origin: '利', row: 'ラ行' },
  { char: 'ル', romaji: 'ru', origin: '流', row: 'ラ行' },
  { char: 'レ', romaji: 're', origin: '礼', row: 'ラ行' },
  { char: 'ロ', romaji: 'ro', origin: '吕', row: 'ラ行' },
  // Wa-line
  { char: 'ワ', romaji: 'wa', origin: '和', row: 'ワ行' },
  { char: '', romaji: '', origin: '', row: 'ワ行' },
  { char: '', romaji: '', origin: '', row: 'ワ行' },
  { char: 'ヲ', romaji: 'wo', origin: '乎', row: 'ワ行' },
  { char: 'ン', romaji: 'n', origin: '尔', row: 'ワ行' },
];
