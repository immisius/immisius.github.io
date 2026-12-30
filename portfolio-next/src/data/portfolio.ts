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
  {period:{ja:'2025年4月 – 現在',en:'Apr 2025 – Present'}, name:{ja:'三菱UFJ銀行',en:'MUFG Bank'}, role:{ja:'データマーケティング',en:'Data Marketing'}, description:{ja:"金融領域において、データに基づくマーケティング戦略・施策の企画から効果検証、改善まで携わっています。",en:"Working across data-driven marketing strategy, campaign planning, effectiveness measurement, and improvement in the financial sector."}, current:true, duties:[
    {ja:"エビデンスに基づくマーケティング（EBM）の考え方を活用した戦略立案",en:"Marketing strategy development informed by evidence-based marketing (EBM)"},
    {ja:"事業KPI向上に向けたキャンペーンの設計・効果検証および改善提案",en:"Campaign design, effectiveness measurement, and improvement recommendations aligned with business KPIs"},
    {ja:"統計モデルに基づく顧客生涯価値（LTV）の算出、LTVを指標とした効果測定およびLTV向上に向けた戦略立案",en:"Estimating customer lifetime value (LTV) using statistical models, measuring effectiveness using LTV, and developing strategies to increase LTV"},
    {ja:"因果推論・統計モデリングを活用したマーケティング施策の増分効果推定",en:"Estimating incremental marketing impact using causal inference and statistical modeling"},
    {ja:"顧客特性や施策への反応を踏まえた配信戦略最適化アルゴリズムの設計",en:"Designing algorithms to optimize campaign delivery strategies based on customer characteristics and campaign response"},
    {ja:"時系列分析・要因分析によるKPIの変動把握と意思決定支援",en:"Time-series and driver analysis to interpret KPI changes and support decision-making"},
    {ja:"データ分析基盤・BIを活用したKPIモニタリングと可視化",en:"KPI monitoring and visualization using analytics platforms and business intelligence tools"},
  ]},
];
export const skills = [
  {name:{ja:"マーケティングサイエンス",en:"Marketing Science"},items:[{ja:"EBM",en:"EBM"},{ja:"LTV",en:"LTV"},{ja:"MMM",en:"MMM"},{ja:"マーケティング効果測定",en:"Marketing effectiveness measurement"},{ja:"配信最適化",en:"Campaign delivery optimization"}]},
  {name:{ja:"統計・データサイエンス",en:"Statistics & Data Science"},items:[{ja:"因果推論",en:"Causal inference"},{ja:"実験設計",en:"Experimental design"},{ja:"時系列分析",en:"Time-series analysis"},{ja:"統計モデリング",en:"Statistical modeling"},{ja:"機械学習",en:"Machine learning"}]},
  {name:{ja:"人工知能",en:"Artificial Intelligence"},items:[{ja:"NLP",en:"NLP"},{ja:"LLM",en:"LLM"},{ja:"マルチモーダルAI",en:"Multimodal AI"},{ja:"深層学習",en:"Deep learning"}]},
  {name:{ja:"データエンジニアリング・分析",en:"Data Engineering & Analytics"},items:[{ja:"Python",en:"Python"},{ja:"SQL",en:"SQL"},{ja:"BI",en:"BI"},{ja:"データ可視化",en:"Data visualization"}]},
];
export const education = [
  {period:'2023 – 2025',degree:{ja:'修士（工学）',en:'Master of Engineering'}, school:{ja:'東京科学大学（旧 東京工業大学）',en:'Institute of Science Tokyo (formerly Tokyo Tech)'}, detail:{ja:'情報理工学院 情報工学系 知能情報コース / 岡崎研究室',en:'School of Computing, Computer Science, Artificial Intelligence / Okazaki Laboratory'}, subject:{ja:'自然言語処理・マルチモーダルAI・広告画像とコピーの評価',en:'NLP, multimodal AI, and evaluation of advertising images and copy'}},
  {period:'2019 – 2023',degree:{ja:'学士（工学）',en:'Bachelor of Engineering'}, school:{ja:'東京工業大学',en:'Tokyo Institute of Technology'}, detail:{ja:'情報理工学院 情報工学系 / 岡崎研究室',en:'School of Computing, Computer Science / Okazaki Laboratory'}, subject:{ja:'機械学習・自然言語処理・画像キャプション生成',en:'Machine learning, NLP, and image captioning'}},
];
export const credentials = [
  {name:{ja:"統計検定 準1級",en:"Statistics Certification, Grade Pre-1"},issuer:{ja:"統計検定",en:"Japan Statistical Society Certificate"}},
  {name:{ja:"統計検定 データサイエンスエキスパート（DSエキスパート）",en:"Statistics Certification – Data Science Expert"},issuer:{ja:"統計検定",en:"Japan Statistical Society Certificate"}},
  {name:{ja:"G検定",en:"JDLA Deep Learning for GENERAL"},issuer:{ja:"日本ディープラーニング協会 / 2025年第6回",en:"JDLA / 2025, Session 6"}},
  {name:{ja:'応用情報技術者試験（AP）',en:'Applied Information Technology Engineer Examination (AP)'},issuer:{ja:'情報処理推進機構（IPA）',en:'Information-technology Promotion Agency, Japan (IPA)'}},
  {name:{ja:'TOEIC L&R',en:'TOEIC L&R'},value:'865',issuer:{ja:'ETS / 公開済みスコア',en:'ETS / Previously reported score'}},
  {name:{ja:'深層生成モデルサマースクール',en:'Deep Generative Models Summer School'},value:{ja:'修了',en:'Completed'},issuer:{ja:'東京大学 松尾研究室',en:'Matsuo Lab, The University of Tokyo'}},
];
export const competition = [
  {label:'AtCoder',url:'https://atcoder.jp/users/immisius'},
  {label:'Kaggle',url:'https://www.kaggle.com/immisius'},
];

export const hobbies = {
  hero: {ja:'大宮アルディージャ サポーター',en:'Omiya Ardija supporter'},
  club: {ja:'大宮アルディージャ',en:'Omiya Ardija'},
  fanDescription: {ja:'大宮アルディージャを応援しています。サッカー観戦は、仕事や研究とはまた違う大切な楽しみです。',en:'I support Omiya Ardija. Watching football is an important part of my life beyond work and research.'},
  other: [
    {name:{ja:'サッカー・フットサル',en:'Football & futsal'},description:{ja:'観るだけでなく、自分でもプレーするのが好きです。',en:'I enjoy playing as well as watching the game.'}},
    {name:{ja:'F1観戦',en:'Formula 1'},description:{ja:'モータースポーツ観戦も趣味の一つです。',en:'I also enjoy watching motorsport.'}},
  ],
};

// Add only materials explicitly approved for public distribution.
export type StudyMaterial = {
  date: string;
  title: { ja: string; en: string };
  description?: { ja: string; en: string };
  url: string;
  format?: string;
};
export const studyMaterials: StudyMaterial[] = [];
