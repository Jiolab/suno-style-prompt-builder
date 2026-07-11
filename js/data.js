// Suno Style プロンプト用の選択肢定義
// 各カテゴリは複数選択可否(multi)とオプション一覧を持つ
const CATEGORIES = [
  {
    id: "genre",
    label: "ジャンル",
    multi: true,
    options: [
      "City Pop", "J-Pop", "K-Pop", "Pop", "Rock", "Punk Rock",
      "Hip Hop", "R&B", "EDM", "House", "Synthwave", "Lo-fi",
      "Jazz", "Funk", "Soul", "Folk", "Acoustic", "Ballad",
      "Metal", "Ambient", "Classical", "Anime", "Video Game Music"
    ]
  },
  {
    id: "mood",
    label: "ムード / 雰囲気",
    multi: true,
    options: [
      "Energetic", "Uplifting", "Chill", "Relaxing", "Melancholic",
      "Nostalgic", "Dreamy", "Dark", "Epic", "Romantic",
      "Aggressive", "Playful", "Emotional", "Hopeful"
    ]
  },
  {
    id: "vocal",
    label: "ボーカル",
    multi: false,
    options: [
      "Female Vocal", "Male Vocal", "Duet", "Choir",
      "Whispered Vocal", "Rap Vocal", "Auto-tuned Vocal", "Instrumental (No Vocal)"
    ]
  },
  {
    id: "tempo",
    label: "テンポ",
    multi: false,
    options: [
      "Slow Tempo", "Mid Tempo", "Upbeat", "Fast Tempo", "Ballad Tempo"
    ]
  },
  {
    id: "instrument",
    label: "楽器 / サウンド",
    multi: true,
    options: [
      "Piano", "Acoustic Guitar", "Electric Guitar", "Synth",
      "Strings", "Saxophone", "Violin", "808 Bass", "Drum Machine",
      "Live Drums", "Bass Guitar", "Brass Section"
    ]
  },
  {
    id: "era",
    label: "時代 / 質感",
    multi: false,
    options: [
      "80s", "90s", "2000s", "Retro", "Modern", "Vintage", "Lo-fi Tape", "Vinyl Crackle"
    ]
  }
];
