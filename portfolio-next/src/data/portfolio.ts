export const profile = {
  name: { ja: '遠藤 洸亮', en: 'Kosuke Endo' },
  short: {ja:'データサイエンスとAIを、実社会の意思決定へ。', en:'Bringing data science and AI into real-world decision-making.'},
  intro: {
    ja:'自然言語処理とマルチモーダルAIの研究を出発点に、現在は金融領域でデータマーケティングに携わっています。データから得られる知見を、ビジネスの課題解決につなげることに関心があります。',
    en:'My background is in natural language processing and multimodal AI research. I now work in data marketing in the financial sector, with an interest in turning evidence from data into better business decisions.'
  },
  interests: [
    {ja:'因果推論・効果検証',en:'Causal inference'},
    {ja:'データマーケティング',en:'Data marketing'},
    {ja:'自然言語処理・LLM',en:'NLP & LLMs'},
    {ja:'マルチモーダルAI',en:'Multimodal AI'},
  ],
  links: [
    {label:'GitHub',url:'https://github.com/immisius'},
    {label:'LinkedIn',url:'https://www.linkedin.com/in/kosuke-endo-075776266/'},
    {label:'Email',url:'mailto:immisius@gmail.com'},
  ]
};
export const publications = [
  {
    year:'2025', tag:'NLP2025', id:'Q3-9', area:'Multimodal AI / Advertising',
    title:{ja:'バナー広告における画像と広告コピーの評価ベンチマーク構築',en:'Building a benchmark for evaluating banner images and advertising copy'},
    authors:'遠藤 洸亮, 脇本 宏平, 宮西 洋輔, 岡崎 直観',
    venue:{ja:'言語処理学会第31回年次大会 (NLP2025), Q3-9, pp. 1225–1230, 出島メッセ長崎, 2025年3月.',en:'31st Annual Meeting of the Association for Natural Language Processing (NLP2025), Q3-9, pp. 1225–1230, Dejima Messe Nagasaki, March 2025.'},
    summary:{ja:'バナー画像と広告コピーが相互に訴求内容を再現しているかを評価するタスクとベンチマークを構築し、視覚と言語のモデルによる評価を検討しました。',en:'Developed a bidirectional benchmark to assess whether banner images and advertising copy express corresponding messages, and investigated vision–language models for this task.'},
    url:'https://www.anlp.jp/proceedings/annual_meeting/2025/pdf_dir/Q3-9.pdf',
  },
  {
    year:'2023', tag:'NLP2023', id:'P2-2', area:'Computer Vision / NLP',
    title:{ja:'画像キャプション生成におけるJPEG圧縮への頑健性の改善',en:'Improving the robustness of image captioning against JPEG compression'},
    authors:'遠藤 洸亮, Zhishen Yang, 岡崎 直観',
    venue:{ja:'言語処理学会第29回年次大会 (NLP2023), P2-2, pp. 419–424, 沖縄コンベンションセンター, 2023年3月.',en:'29th Annual Meeting of the Association for Natural Language Processing (NLP2023), P2-2, pp. 419–424, Okinawa Convention Center, March 2023.'},
    summary:{ja:'JPEG圧縮による画像キャプション生成の性能低下を分析し、圧縮画像を画像エンコーダの学習に加えることで頑健性を改善できることを示しました。',en:'Analyzed the impact of JPEG compression on image captioning and demonstrated that training the image encoder with compressed images improved robustness.'},
    url:'https://anlp.jp/proceedings/annual_meeting/2023/pdf_dir/P2-2.pdf',
  },
];
export const experience = [
  {period:{ja:'2025年4月 – 現在',en:'Apr 2025 – Present'}, name:{ja:'三菱UFJ銀行',en:'MUFG Bank'}, role:{ja:'データマーケティング',en:'Data Marketing'}, description:{ja:'金融領域のデータ分析・マーケティング施策の効果検証などに携わっています。',en:'Working in financial-sector data analytics and marketing effectiveness measurement.'}, current:true},
  {period:{ja:'2021年4月 開始',en:'Started Apr 2021'}, name:{ja:'IPDefine Ltd.',en:'IPDefine Ltd.'}, role:{ja:'ソフトウェアエンジニア インターン',en:'Software Engineer Intern'}, description:{ja:'ソフトウェア開発のインターンシップ。',en:'Software engineering internship.'},current:false},
  {period:{ja:'2019 – 2021',en:'2019 – 2021'}, name:{ja:'家庭教師・塾講師',en:'Private tutoring & teaching'}, role:{ja:'数学・物理などの理数系科目',en:'Mathematics, physics & science'}, description:{ja:'家庭教師、英才個別指導学院、個別指導のトライで中高生を指導。',en:'Tutored secondary-school students privately and at Eisai and Try.'},current:false},
];
export const education = [
  {period:'2023 – 2025',degree:{ja:'修士課程修了',en:'Master’s program completed'}, school:{ja:'東京科学大学（旧 東京工業大学）',en:'Institute of Science Tokyo (formerly Tokyo Tech)'}, detail:{ja:'情報理工学院 情報工学系 知能情報コース / 岡崎研究室',en:'School of Computing, Computer Science, Artificial Intelligence / Okazaki Laboratory'}, subject:{ja:'自然言語処理・マルチモーダルAI・広告画像とコピーの評価',en:'NLP, multimodal AI, and evaluation of advertising images and copy'}},
  {period:'2019 – 2023',degree:{ja:'学士課程卒業',en:'Bachelor’s program completed'}, school:{ja:'東京工業大学',en:'Tokyo Institute of Technology'}, detail:{ja:'情報理工学院 情報工学系 / 岡崎研究室',en:'School of Computing, Computer Science / Okazaki Laboratory'}, subject:{ja:'機械学習・自然言語処理・画像キャプション生成',en:'Machine learning, NLP, and image captioning'}},
];
export const credentials = [
  {name:{ja:'TOEIC L&R',en:'TOEIC L&R'},value:'865',issuer:{ja:'ETS / 公開済みスコア',en:'ETS / Previously reported score'}},
  {name:{ja:'深層生成モデルサマースクール',en:'Deep Generative Models Summer School'},value:{ja:'修了',en:'Completed'},issuer:{ja:'東京大学 松尾研究室',en:'Matsuo Lab, The University of Tokyo'}},
];
export const competition = [
  {label:'AtCoder',url:'https://atcoder.jp/users/immisius'},
  {label:'Kaggle',url:'https://www.kaggle.com/immisius'},
  {label:'SIGNATE',url:'https://signate.jp/users/110232'},
  {label:'Nishika',url:'https://competition.nishika.com/users/YZrBgeo5KRVjqJmx'},
];
export const projects = [
  {title:'Grades2pdfonTitech',tag:'Utility',summary:{ja:'大学の成績表から個人情報等を取り除き、共有しやすい形式に整えるツール。',en:'A utility for preparing university transcripts for sharing by removing selected personal and administrative information.'},url:'https://github.com/immisius/Grades2pdfonTitech'},
  {title:'PrivateOrPublic',tag:'Machine Learning',summary:{ja:'架空の大学名から国立・公立・私立の分類を行う機械学習Webアプリ。',en:'A machine-learning web app that classifies fictional Japanese university names as national, public, or private.'},url:'https://github.com/immisius/PrivateOrPublic'},
  {title:'EnglishWordbook',tag:'Learning Tool',summary:{ja:'登録した英単語を管理し、CSV形式で出力できる英単語帳。',en:'An English vocabulary manager with CSV export.'},url:'https://github.com/immisius/EnglishWordbook'},
  {title:'YouTube Summarizer',tag:'NLP / Prototype',summary:{ja:'動画字幕を利用した要約のプロトタイプ。公開リポジトリで取り組みを紹介。',en:'A prototype exploring summarization from video subtitles.'},url:'https://github.com/immisius/SUtube'},
];
