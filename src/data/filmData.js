/**
 * UK Photography — Original Wedding & Ceremony Films Data
 *
 * STRICT MEDIA POLICY:
 * All entries below correspond strictly to verified original UK Photography video files
 * hosted in the official Google Drive highlight folders linked from
 * https://sites.google.com/view/uk-photography/home:
 * - Traditional Highlights: 1Z1mVYsh-EE7DGwBP7g4EfUviNZkKPZqZ
 * - Cinematic Highlights:   1DE7kyRYwLQp1jDSmwJxk0NLYMHK35muD
 *
 * Poster thumbnails use verified local UK Photography photographs from `public/images/`.
 */

export const FILM_ENTRIES = [
  {
    id: 'dr-rajitha-highlights',
    title: 'Dr. Rajitha — Cinematic Highlights',
    category: 'featured',
    categoryLabel: 'Cinematic Highlights',
    sourceFilename: 'HIGHLIGHTS_Dr. Rajitha.mp4',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1YIjEvWsKRrHh-rFEtGaEclOq648GsHjD/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1YIjEvWsKRrHh-rFEtGaEclOq648GsHjD/view',
    thumbnail: '/images/wedding/DSC_5813.JPG',
    alt: 'Cinematic wedding highlights film for Dr. Rajitha by UK Photography',
    description:
      'A cinematic highlight reel weaving traditional South Indian wedding moments, emotions, and celebratory visuals.',
  },
  {
    id: 'kamala-lakshmi-sunil-highlights',
    title: 'Kamala Lakshmi & Sunil — Wedding Highlights',
    category: 'featured',
    categoryLabel: 'Cinematic Highlights',
    sourceFilename: 'Wedding Highlights_Kamala Lakshmi + Sunil.mpg',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1AHqgSF-mbmrsbtfN0uCd8eQHl8BzZKDW/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1AHqgSF-mbmrsbtfN0uCd8eQHl8BzZKDW/view',
    thumbnail: '/images/wedding/DSC_5164.JPG',
    alt: 'Cinematic wedding highlights for Kamala Lakshmi and Sunil by UK Photography',
    description:
      'Cinematic wedding storytelling capturing sacred South Indian rituals and joyful family togetherness.',
  },
  {
    id: 'deviprasad-sharanya-wedding',
    title: 'Deviprasad & Sharanya — Wedding Highlights',
    category: 'wedding',
    categoryLabel: 'Traditional Wedding Film',
    sourceFilename: '4) Deviprasad+Sharanya=Highlight.mp4',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1PD6WZ3CSunvu_FY9Wmh62Ph_DNQZxZdv/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1PD6WZ3CSunvu_FY9Wmh62Ph_DNQZxZdv/view',
    thumbnail: '/images/wedding/DSC_4596.JPG',
    alt: 'Traditional South Indian wedding film for Deviprasad and Sharanya by UK Photography',
    description:
      'Traditional South Indian wedding highlight film preserving sacred vows, blessings, and family celebrations.',
  },
  {
    id: 'vrinda-wedding',
    title: 'Vrinda — Traditional Wedding Film',
    category: 'wedding',
    categoryLabel: 'Traditional Wedding Film',
    sourceFilename: 'Vrinda Wedding U K.mp4',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1h3C8i65fl-yRISmyj-qvSB3tYV4axxSK/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1h3C8i65fl-yRISmyj-qvSB3tYV4axxSK/view',
    thumbnail: '/images/wedding/DSC_5537.JPG',
    alt: 'Traditional South Indian wedding film for Vrinda by UK Photography',
    description:
      'Authentic coverage of traditional wedding rituals, attire, and cherished moments with loved ones.',
  },
  {
    id: 'wedding-highlights',
    title: 'Traditional South Indian Wedding Highlights',
    category: 'wedding',
    categoryLabel: 'Traditional Wedding Film',
    sourceFilename: 'Wedding_Highlights.mpg',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1a4BGa1ZE01g6ZbAa1P5IfPW_vML2nCky/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1a4BGa1ZE01g6ZbAa1P5IfPW_vML2nCky/view',
    thumbnail: '/images/wedding/DSC_5990.JPG',
    alt: 'Traditional South Indian wedding highlights film by UK Photography',
    description:
      'Classic traditional wedding highlight edit preserving Muhurtham rituals and ceremonial warmth.',
  },
  {
    id: 'pavithra-sharath-engagement',
    title: 'Pavithra & Sharath — Engagement Highlights',
    category: 'celebration',
    categoryLabel: 'Engagement Film',
    sourceFilename: 'Pavithra+Sharath=Engagement Highlight.mp4',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1KwI8DfAdDMK4q7-8PpRM1eEQCYOHbImT/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1KwI8DfAdDMK4q7-8PpRM1eEQCYOHbImT/view',
    thumbnail: '/images/engagement/DSC_0020.JPG',
    alt: 'South Indian engagement highlights film for Pavithra and Sharath by UK Photography',
    description:
      'Engagement ceremony highlights celebrating Nishchitartham traditions and warm family blessings.',
  },
  {
    id: 'brahmopadesha-highlight',
    title: 'Brahmopadesha — Traditional Ceremony Highlights',
    category: 'ceremony',
    categoryLabel: 'Brahmopadesha',
    sourceFilename: '3 Brahmopadesha Highlight.mpg',
    type: 'drive',
    videoUrl: 'https://drive.google.com/file/d/1D0dD_2184j9Dyj33tTplQXH_DlRh8TPN/preview',
    driveViewUrl: 'https://drive.google.com/file/d/1D0dD_2184j9Dyj33tTplQXH_DlRh8TPN/view',
    thumbnail: '/images/brahmopadesha/DSC_8579.JPG',
    alt: 'Traditional Brahmopadesha Vedic ceremony highlights film by UK Photography',
    description:
      'Respectful traditional video highlights documenting sacred Brahmopadesha (Upanayanam) Vedic rituals.',
  },
];

export function getFilmsByCategory(category) {
  return FILM_ENTRIES.filter((film) => film.category === category);
}
