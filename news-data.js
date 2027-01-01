/* 벤츠 동향 데이터 — 매일 아침 '오늘의 벤츠 소식' 작업에서 맨 위에 새 항목을 추가합니다.
   항목 형식:
   { date:'YYYY-MM-DD', cat:'신차|국내|기술|브랜드|안전|관리 팁', title:'제목',
     points:['요약 1','요약 2','요약 3'], local:'포항 고객 포인트 (선택)',
     img:'images/...(선택)', imgFit:'contain|cover', imgCap:'사진 설명(선택)',
     sources:[{name:'매체명 날짜', url:'https://...'}], links:[{name:'관련 페이지', url:'...'}] }
*/
window.BENZ_NEWS = [
  {
    date: '2027-01-02', cat: '신차',
    title: '2027년에 기다려지는 벤츠 3대 — 오픈톱 G-클래스, 신형 C-클래스, 전기 C-클래스',
    points: [
      '지붕이 열리는 G-클래스 카브리올레가 돌아옵니다. 벤츠 회장이 2026년 4월 16일 주주총회에서 2027년에 다시 선보인다고 예고했고, 시험차는 오스트리아에서 달리고 있습니다. 이전 모델은 2013년에 단종됐으며, 엔진과 가격은 아직 공개되지 않았습니다.',
      '부분변경된 신형 C-클래스는 2026년 8월 공개와 함께 독일에서 주문을 받기 시작했습니다. 별 모양 주간주행등과 조명 그릴, 새 MBUX와 AI 음성 비서가 더해졌고, 미국에서는 2027년 상반기에 판매될 예정입니다. 사양은 시장마다 다릅니다.',
      '2026년 4월 서울에서 세계 최초로 공개된 전기 C-클래스는 국내에 2027년 상반기 출시될 예정으로 보도됐습니다. 주행거리는 유럽 기준(WLTP) 최대 762km, 급속충전은 10%에서 80%까지 22분입니다.'
    ],
    local: '세 차종 모두 국내 가격은 아직 정해지지 않았고, G-클래스 카브리올레와 신형 C-클래스는 국내 출시 시기도 미정입니다. 지금은 현행 C-클래스와 G-클래스, 전기 CLA와 전기 GLC를 포항전시장에서 상담하실 수 있습니다.',
    img: 'images/news/20270102.jpg', imgFit: 'contain',
    sources: [
      { name: '벤츠 그룹 주주총회 연설 2026.4.16', url: 'https://group.mercedes-benz.com/documents/investors/annual-meeting/mercedes-benz-ir-am-2026-speech-ceo-ola-kaellenius.pdf' },
      { name: '오토뷰 2025.12.3', url: 'https://www.autoview.co.kr/ko-kr/articles/98239' },
      { name: 'BMWBLOG 2026.8.18', url: 'https://www.bmwblog.com/2026/08/18/2027-mercedes-c-class-revealed-bmw-3-series-rival/' },
      { name: '오토가이드 2026.8.17', url: 'https://www.autoguide.com/auto/manufacturers/mercedes-benz/mercedes-benz-overhauls-2027-c-class-with-ai-tech-44636812' },
      { name: '탑라이더 2026.4.21', url: 'https://www.top-rider.com/article/view/trd202604210001' },
      { name: '서울파이낸스 2026.4.20', url: 'https://www.seoulfn.com/news/articleView.html?idxno=626964' }
    ],
    links: [{ name: '전 차종 보기', url: 'models.html' }, { name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2027-01-01', cat: '관리 팁',
    title: '전기차 고속도로 통행료 할인, 오늘부터 20% — 하이패스 등록 방법까지',
    points: [
      '전기차·수소차의 고속도로 통행료 할인율이 1월 1일부터 30%에서 20%로 바뀌었습니다. 정상 요금이 1만 원인 구간이면 7,000원에서 8,000원이 됩니다. 민자고속도로에도 적용되고, 안내된 기간은 2027년 12월 31일까지입니다.',
      '할인을 받으려면 하이패스 단말기에 전기차 할인코드를 등록하고 하이패스로 지나야 합니다. 외장형 단말기는 구입처나 고속도로 통행료 홈페이지에서, 룸미러형 같은 내장형은 고속도로 영업소를 방문해 등록합니다.',
      '이미 할인코드를 등록한 차는 새로 등록하지 않아도 됩니다. 등록하기 전에 낸 통행료는 돌려받을 수 없고, 하이브리드와 플러그인 하이브리드는 할인 대상이 아닙니다.'
    ],
    local: '전기 CLA와 전기 GLC 같은 벤츠 전기차도 할인코드를 등록하면 할인을 받을 수 있습니다. 전기차 상담과 시승은 포항전시장에서 안내해 드립니다.',
    img: 'images/news/20270101.jpg', imgFit: 'contain',
    sources: [
      { name: '경수고속도로 공지 2024.12.31', url: 'https://www.yseway.com/notc/notice/detail?bno=13566' },
      { name: '에스콰이어 2026.12.28', url: 'https://www.esquirekorea.co.kr/article/1915610' },
      { name: '겟차 2026.12.24', url: 'https://web.getcha.kr/blog/electric-vehicle-highway-discount-guide-2026' },
      { name: '해치저널 2026.12.24', url: 'https://hcjournal.com/hybrid-ev-excise-tax-cut-2027/' }
    ],
    links: [{ name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-31', cat: '신차',
    title: '신형 GLA 하이브리드 유럽 주문 시작 — 5개 모델, 합산 156~211마력',
    points: [
      '벤츠가 11월 26일 유럽에서 신형 GLA 하이브리드 주문을 받기 시작했습니다. 7월에 공개된 3세대 GLA는 전기차가 먼저 나왔고, 이번에 1.5L 터보 엔진과 48V 전기모터를 함께 쓰는 하이브리드가 더해졌습니다.',
      '모델은 GLA 180, GLA 200, GLA 220과 사륜구동인 GLA 200 4MATIC, GLA 220 4MATIC까지 5개입니다. 엔진과 모터를 합한 출력은 156~211마력, 연료 소비량은 유럽 인증(WLTP) 기준 100km당 5.5~6.4L입니다. 더 강한 모델 1개가 2027년 중반에 추가될 예정입니다.',
      '벤츠 발표 기준으로 조건이 맞으면 최고 110km/h까지 전기로만 달릴 수 있고, 속도를 줄일 때 최대 25kW까지 에너지를 회수합니다. 배터리 용량은 최대 1.3kWh입니다.'
    ],
    local: '신형 GLA는 하이브리드와 전기차 모두 국내 출시 시기와 가격이 아직 정해지지 않았습니다. 지금은 현행 GLA 250 4MATIC AMG 라인을 포항전시장에서 상담하실 수 있습니다.',
    img: 'images/news/20261231.jpg', imgFit: 'contain',
    sources: [
      { name: '벤츠 미디어 2026.11.26', url: 'https://media.mercedes-benz.com/article/450adc09-353c-4bb6-b108-1ee0ebbbdfcc' },
      { name: '벤츠 미디어 2026.7.29', url: 'https://media.mercedes-benz.com/en/article/22b96b64-a441-4fad-a22a-bc41718aded7' },
      { name: 'auto motor und sport 2026.11.27', url: 'https://www.auto-motor-und-sport.de/neuheiten/mercedes-gla-hybrid-bestellstart-hybrid-zum-elektro-preis/' }
    ],
    links: [{ name: '전기 GLA 미리보기', url: 'https://kim-benz.github.io/GLA_EV/' }, { name: '전 차종 보기', url: 'models.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-30', cat: '신차',
    title: '전기 C-클래스, 겨울 시승에서 계산상 약 510km — 국내는 2027년 상반기 판매 전망',
    points: [
      '독일 전기차 매체 electrive가 전기 C 400 4MATIC을 0~10℃ 날씨에 겨울용 타이어로 2주 동안 시승했습니다. 차량에 표시된 평균 전비는 100km당 18.3kWh였고, 94kWh 배터리로 계산하면 한 번 충전에 약 510km입니다.',
      '고속도로를 빠르게 달리면 약 490km, 더 속도를 내면 약 430km로 줄었습니다. 모두 표시 전비로 나눈 계산값이며, 유럽 인증(WLTP) 주행거리는 594~762km입니다.',
      '800V 급속충전으로 10%에서 80%까지 22분이 걸려 벤츠가 밝힌 시간과 같았습니다. 벤츠 발표 기준으로 10분 충전에 최대 325km(WLTP)를 더 달릴 수 있습니다.'
    ],
    local: '국내에서는 2027년 상반기 중 판매가 시작될 것으로 보도됐고, 가격과 국내 인증 주행거리는 아직 정해지지 않았습니다. 지금은 전기 CLA와 전기 GLC를 포항전시장에서 상담하실 수 있습니다.',
    img: 'images/news/20261230-2.jpg', imgFit: 'contain',
    sources: [
      { name: 'electrive 2026.12.29', url: 'https://electrive.com/2026/12/29/electric-mercedes-c-class-review-510-kilometre-range-in-winter' },
      { name: '한국아이닷컴 2026.12.29', url: 'https://www.hankooki.com/news/articleView.html?idxno=351763' },
      { name: '벤츠 미디어 2026.5.6', url: 'https://media.mercedes-benz.com/en/article/7c3224df-0fd6-49bf-92fd-b6b7dbd0a5dd' }
    ],
    links: [{ name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-29', cat: '국내',
    title: 'E-클래스·GLC 쿠페 24개월 무이자 — 2027년식 4개 모델, 12월 31일까지',
    points: [
      '2027년식 E 200·E 300 익스클루시브와 GLC 300 쿠페, GLC 300 쿠페 AMG 라인을 24개월 무이자 할부로 살 수 있습니다. 선수금은 모델에 따라 차값의 63.05~74.17%이고, 이용 고객은 2년간 신차 교환 서비스를 받습니다. 기간은 12월 말까지입니다.',
      '같은 4개 모델에 36개월 안심보장할부도 있습니다. 모델에 따라 권장소비자가격의 12~18%를 할인받고, 선수금 30%·연간 주행거리 2만km 기준으로 3년간 신차 교환과 타이어 교환 서비스가 포함됩니다. 금리는 전시장에서 확인해야 합니다.',
      '신차 구매일을 포함해 최근 3개월 이내에 벤츠를 보유한 이력이 있으면 차종별 재구매 혜택이 있습니다. 타던 차를 벤츠 인증중고차로 팔면 조건에 따라 1%가 추가됩니다.'
    ],
    local: '무이자와 안심보장할부는 별도 상품이라 선수금과 총비용을 함께 비교해 보시는 것이 좋습니다. 모델별 조건과 재고는 포항전시장으로 문의해 주시면 확인해 안내해 드립니다.',
    img: 'images/news/20261229.jpg', imgFit: 'contain',
    sources: [
      { name: '서울경제TV 2026.12.28', url: 'https://www.sentv.co.kr/article/view/sentv202612280082' },
      { name: '아이뉴스24 2026.12.28', url: 'https://www.inews24.com/view/9992345' }
    ],
    links: [{ name: '이달의 프로모션', url: 'promotion.html' }, { name: '견적 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-28', cat: '기술',
    title: '충전 카드도 앱도 없이, 꽂으면 충전 — 벤츠 플러그 앤 차지 2027년 1분기 도입 목표',
    points: [
      '벤츠 코리아가 케이블만 연결하면 인증과 충전, 결제가 차례로 자동 처리되는 플러그 앤 차지(PnC)를 2027년 1분기 국내에 도입할 계획입니다. 지난 10월 1일에는 정부 시연 행사에서 전기 CLA로 기술을 선보였습니다.',
      '처음 한 번 회원 가입, 결제수단 등록, 차량 인증서 설치를 마치면 다음부터는 카드 태그나 앱 실행이 필요 없습니다. 전기 CLA·GLC 등 신규 전기차가 대상이며, 실제 이용 시점은 모델과 연식에 따라 다를 수 있습니다.',
      '2026년식 순수전기차 구매 고객에게는 MB.CHARGE Public PLUS 요금제를 최대 1년 무상 제공합니다. GS차지비와 로밍 파트너 충전소에서 월 400kWh까지 1kWh당 완속 199원, 급속 299원이 적용됩니다.'
    ],
    local: '전기 CLA와 GLC는 10월 국내에 출시됐습니다. 충전 요금제 적용 조건과 전시·시승 가능 여부는 포항전시장으로 문의해 주시면 확인해 안내해 드립니다.',
    img: 'images/news/20261228.jpg', imgFit: 'contain',
    sources: [
      { name: '뉴데일리 2026.12.22', url: 'https://biz.newdaily.co.kr/site/data/html/2026/12/22/2026122250047.html' },
      { name: '디지털데일리 2026.10.2', url: 'https://www.ddaily.co.kr/page/view/2026100210511950588' },
      { name: '지피코리아 2026.10.2', url: 'https://www.gpkorea.com/news/articleView.html?idxno=147255' },
      { name: 'GS차지비 MB.CHARGE 요금 안내 (2026.8 기준)', url: 'https://mbcharge.gschargev.co.kr/' }
    ],
    links: [{ name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-27', cat: '브랜드',
    title: 'M-클래스에서 GLE로, 2027년이면 30년 — 벤츠가 꼽은 새해 기념일',
    points: [
      '벤츠가 2027년에 맞는 주요 기념일을 12월 17일 발표했습니다. 1997년 5월 21일 미국 터스컬루사에서 공장 개소와 함께 공개된 M-클래스가 30주년을 맞습니다. 이 차는 2015년 부분변경 때 GLE로 이름이 바뀌었습니다.',
      '사고 위험을 감지하면 안전벨트를 미리 조이는 등 탑승자 보호를 준비하는 프리세이프(PRE-SAFE)도 25주년입니다. 2002년 가을 S-클래스와 CL-클래스 부분변경 모델에서 처음 선보였습니다.',
      'A-클래스는 데뷔 30년(1997년 3월), E-클래스 W211은 25년(2002년 1월), C-클래스 W204는 20년(2007년 1월)이 됩니다.'
    ],
    local: 'M-클래스의 뒤를 잇는 GLE는 올해 11월 부분변경 모델이 국내에 출시됐습니다. 전시·시승 가능 여부는 포항전시장으로 문의해 주시면 확인해 안내해 드립니다.',
    img: 'images/news/20261227.jpg', imgFit: 'contain',
    sources: [
      { name: '벤츠 미디어 2026.12.17 (2027년 기념일)', url: 'https://media.mercedes-benz.com/article/36f4930d-c54d-4abf-9ef8-7abf00953bc3' },
      { name: '벤츠 미디어 2026.12.16 (E-클래스 W211)', url: 'https://media.mercedes-benz.com/article/38b5cae8-1c4e-447f-a728-f011ccf84df3' },
      { name: '오토모티브월드 2017.5.9', url: 'https://www.automotiveworld.com/news/20-years-luxury-suv-mercedes-benz-roader-day-day-driving-adventure/' },
      { name: '유로 NCAP 2010 (PRE-SAFE)', url: 'https://cdn.euroncap.com/media/2067/2010-mercedes-benz-pre-safe.pdf' },
      { name: '지디넷코리아 2026.11.16', url: 'https://zdnet.co.kr/view/?no=20261116143259' }
    ],
    links: [{ name: 'GLE·GLS 안내', url: 'https://kim-benz.github.io/GLE_GLS/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-26', cat: '국내',
    title: '영하 7도에도 얼마나 갈까 — 전기 GLC 395km, CLA 250+ 374km 저온 인증 비교',
    points: [
      '국내 인증 저온 복합 주행거리는 전기 GLC 300 4MATIC이 395km, CLA 250+가 374km, CLA 200이 263km입니다. 상온 복합(448km·474km·342km)과 비교하면 각각 88.2%, 78.9%, 76.9% 수준입니다.',
      '저온 주행거리는 영하 7도에서 히터를 최대로 켠 조건으로 잽니다. 실내 난방에 배터리 전력을 쓰기 때문에 상온보다 짧게 나옵니다. GLC 300 4MATIC과 CLA 250+에는 구동장치·배터리·외부 공기의 열을 난방에 쓰는 히트펌프가 들어갑니다.',
      '줄어드는 폭은 도심에서 더 큽니다. GLC는 도심 467km→378km, 고속 424km→415km이고, CLA 250+는 도심 488km→324km, 고속 458km→434km입니다. 인증값이므로 실제 거리는 기온·난방·운전 습관에 따라 달라집니다.'
    ],
    local: '출퇴근 거리와 충전 환경에 맞는 전기차가 궁금하시면 포항전시장으로 문의해 주세요. 전시·시승 가능 여부도 확인해 안내해 드립니다.',
    img: 'images/news/20261226.jpg', imgFit: 'contain',
    sources: [
      { name: '메트로신문 2026.9.27', url: 'https://www.metroseoul.co.kr/article/20260927500198' },
      { name: '모빌리티그라운드 2026.9.29 (GLC)', url: 'https://mobilityground.com/news/%EC%A0%80%EC%98%A8-%EA%B0%90%EC%86%8C-53km%EB%BF%90-%EC%9D%BC%EB%A0%89%ED%8A%B8%EB%A6%AD-glc%EA%B0%80-%EA%B2%A8%EC%9A%B8-%EC%A0%84%EA%B8%B0-suv-%EA%B8%B0%EC%A4%80%EC%9D%84-%EB%8B%A4%EC%8B%9C/' },
      { name: '블로터 2026.9.29', url: 'https://www.bloter.net/news/articleView.html?idxno=674606' },
      { name: '아주경제 2024.2.3 (저온 측정 조건)', url: 'https://www.ajunews.com/view/20240123165601279' }
    ],
    links: [{ name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-25', cat: '브랜드',
    title: '산타가 썰매 대신 전기 CLA를 탔다 — 벤츠 × 코카콜라 140주년 연말 캠페인',
    points: [
      '벤츠와 코카콜라가 나란히 맞은 140주년을 기념해 연말 캠페인을 함께 선보였습니다. 30초 영상에서 배달을 마친 산타가 썰매를 두고 새 전기 CLA로 눈 덮인 길을 달리며 유리병 코카콜라를 즐깁니다.',
      '두 브랜드의 출발점은 모두 1886년입니다. 카를 벤츠가 자동차 특허를 낸 해에 코카콜라도 미국 애틀랜타에서 처음 판매됐습니다.',
      '영상 속 차는 2027년형 전기 CLA 350 4MATIC입니다. 국내에서는 전기 CLA 200과 CLA 250+가 판매 중이며, 국내 인증 1회 충전 주행거리는 각각 342km와 474km입니다.'
    ],
    local: '전기 CLA의 트림별 차이와 전시·시승 가능 여부는 포항전시장으로 문의해 주시면 확인해 안내해 드립니다.',
    img: 'images/news/20261225.jpg', imgFit: 'contain',
    sources: [
      { name: '벤츠 미국 보도자료 2026.12.14', url: 'https://media.mbusa.com/news/mercedes-benz-and-coca-cola-celebrate-140-year-milestones-with-global-holiday-campaign' },
      { name: '벤츠 글로벌 보도자료 2026.12.15 (Auto Press Hub)', url: 'https://autopresshub.co.uk/news/mercedes-benz/mercedes-benz-and-coca-cola-celebrate-140-year-milestones-with-global-holiday-ca' },
      { name: '캠페인 인사이트 2026.12.17', url: 'https://www.campaigninsight.co.kr/news/articleView.html?idxno=7924' },
      { name: 'M포스트 2026.10.19', url: 'https://www.mobilitypost.co.kr/news/articleView.html?idxno=4557' }
    ],
    links: [{ name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-24', cat: '관리 팁',
    title: '벤츠 스마트키가 반응이 없다면 — 문 열기부터 비상 시동까지 3단계',
    points: [
      '먼저 키 버튼을 누르고 키의 작은 램프를 확인합니다. 잠깐 켜지면 정상이고, 켜지지 않으면 키 배터리가 약하거나 방전된 상태입니다. 휴대전화나 금속 물건과 함께 있으면 신호가 방해받을 수 있으니 떨어뜨려 놓고 다시 눌러 보세요.',
      '문은 스마트키 안에 든 금속 비상키로 엽니다. 해제 버튼을 눌러 비상키를 빼고 운전석 손잡이의 열쇠 구멍에 넣어 돌립니다. 손잡이가 차체 안으로 들어가 있는 플러시 도어는 손잡이를 먼저 꺼낸 뒤 비상키를 넣어야 합니다. 문을 열 때 도난 경보가 울릴 수 있습니다.',
      '시동이 걸리지 않고 키를 표시된 자리에 두라는 안내가 뜨면, 열쇠고리에서 키만 빼서 그 자리에 놓고 브레이크를 밟은 뒤 시동 버튼을 누릅니다. 키를 놓는 위치와 방법은 차종·연식에 따라 다르니 내 차 취급설명서를 확인하세요.'
    ],
    local: '내 차의 비상키 사용법이나 키를 놓는 위치가 궁금하시면 포항전시장으로 편하게 문의해 주세요.',
    img: 'images/news/20261224-2.jpg', imgFit: 'contain',
    sources: [
      { name: '벤츠 E-클래스 취급설명서 2022.7', url: 'https://static.oneweb.mercedes-benz.com/css-oom-assets/en-qa/pdf/mercedes-e-class-saloon-2022-july-w213-mbux-owners-manual-1.pdf' },
      { name: '벤츠 C-클래스 취급설명서 2018', url: 'https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2018/operators/MY18_C-Class_Sedan_Operator.pdf' },
      { name: 'S-클래스 2023 도어 설명서 (Auto User Guide)', url: 'https://www.autouserguide.com/mercedes-benz/s-class-mercedes-benz/mercedes-benz-s-class-sedan-2023-doors-user-manual/' },
      { name: 'E-클래스 2023 설명서 (Auto User Guide)', url: 'https://www.autouserguide.com/mercedes-benz/e-class/mercedes-benz-e-class-sedan-2023-driving-user-manual/' }
    ],
    links: [{ name: '서비스 안내', url: 'service.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-23', cat: '국내',
    title: '2027 대한민국 올해의 차 후보에 벤츠 5개 모델 — CLA·V-클래스·GLS 63·GT 43·S-클래스',
    points: [
      '한국자동차전문기자협회가 뽑는 \'2027 대한민국 올해의 차\' 12개 부문 가운데 5개 부문에 벤츠 모델이 후보로 올랐습니다. 세단 CLA, MPV V-클래스, 럭셔리카 AMG GLS 63 4MATIC+, 퍼포먼스 AMG GT 43, 진화 S-클래스입니다.',
      '2차 실차 평가는 12월 21~22일 일정으로 강원도 횡성 e-모빌리티 캠퍼스에서 열렸습니다. 전문기자 31명이 후보 차량 38대로 슬라럼·경사로·자동주차·긴급제동·주행 보조 기능을 살펴보고 일반도로도 달리는 방식입니다.',
      '아직은 후보 단계이며 수상 결과는 발표 전입니다. 실차 평가를 거쳐 부문별 수상차를 정하고, 그 가운데 \'올해의 차\'를 선정합니다.'
    ],
    local: '후보에 오른 차종의 전시·시승 가능 여부는 포항전시장으로 문의해 주시면 확인해 안내해 드립니다.',
    img: 'images/news/20261223.jpg', imgFit: 'contain',
    sources: [
      { name: '지피코리아 2026.12.21', url: 'https://www.gpkorea.com/news/articleView.html?idxno=149852' },
      { name: '강원도민일보 2026.12.21', url: 'https://www.kado.net/news/articleView.html?idxno=2092815' },
      { name: '스포츠경향 2026.12.16', url: 'https://sports.khan.co.kr/article/202612161541003/' },
      { name: 'M포스트 2026.12.10', url: 'https://www.mobilitypost.co.kr/news/articleView.html?idxno=4907' }
    ],
    links: [{ name: 'CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: 'V-클래스 안내', url: 'https://kim-benz.github.io/V_CLASS/' }, { name: 'S-클래스 안내', url: 'https://kim-benz.github.io/S-CLASS/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-22', cat: '관리 팁',
    title: '연말연시 장거리 운전 전 5분 점검 — 타이어 공기압·배터리·냉각수·등화부터',
    points: [
      '타이어 공기압은 달리기 전 타이어가 식은 상태에서 재고, 차량에 붙은 권장 공기압 표나 취급설명서 수치에 맞춥니다. 홈이 많이 닳았는지, 옆면이 갈라지거나 이물질이 박히지 않았는지도 함께 살펴보세요.',
      '추운 날에는 배터리 성능이 떨어져 시동이 걸리지 않는 일이 생길 수 있어 배터리와 케이블 상태를 미리 확인하는 것이 좋습니다. 전기차도 구동 배터리와 별도로 저전압 배터리가 있어 방전되면 시동이 안 될 수 있습니다.',
      '냉각수(부동액)와 워셔액은 취급설명서의 규격·농도를 따르고 임의로 섞지 않습니다. 출발 전 전조등·브레이크등·방향지시등을 확인하고, 유리와 지붕의 눈을 치운 뒤 과속하지 않고 전 좌석 안전띠를 매는 것이 기본입니다.'
    ],
    local: '연휴 장거리 운행 전 내 차 점검 항목이나 서비스 예약이 궁금하시면 포항전시장으로 편하게 문의해 주세요.',
    img: 'images/news/20261222.jpg', imgFit: 'contain',
    sources: [
      { name: '비건뉴스 2026.10.5', url: 'https://www.vegannews.co.kr/news/article.html?no=391353' },
      { name: '파이낸셜뉴스 2026.3.9', url: 'https://www.fnnews.com/news/202603090927129049' }
    ],
    links: [{ name: '서비스 안내', url: 'service.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-21', cat: '관리 팁',
    title: '겨울 아침 앞유리 성에, 뜨거운 물 대신 히터 바람부터 — 안전하게 녹이는 순서',
    points: [
      '얼어붙은 앞유리에 뜨거운 물을 부으면 유리 온도가 갑자기 바뀌어 금이 갈 수 있습니다. 카드나 금속 도구로 긁으면 얼음 알갱이에 유리가 긁히고, 세제 푼 물은 고무 부품을 상하게 하고 다시 얼 수 있습니다.',
      '도로교통공단 안내처럼 성에 제거(디프로스트) 기능으로 따뜻한 바람을 앞유리에 천천히 보내 먼저 녹이는 것이 기본입니다. 시동은 환기가 되는 야외에서 걸고, 녹는 동안 사이드미러와 지붕의 눈·얼음을 먼저 치워 주세요.',
      '플라스틱 스크레이퍼나 부드러운 솔로 가장자리부터 밀어내고, 옆유리·전조등까지 비운 뒤 출발합니다. 전날 밤 앞유리 덮개를 씌우거나 와이퍼를 세워 두면 아침이 수월하고(출발 전 와이퍼는 원위치), 워셔액은 겨울용인지 확인해 두는 것이 좋습니다.'
    ],
    local: '차종별 성에 제거 버튼 위치나 워셔액·와이퍼 점검이 궁금하시면 포항전시장으로 편하게 문의해 주세요.',
    img: 'images/news/20261221.jpg', imgFit: 'contain', imgCap: '사진: Pexels · Osama Muslih',
    sources: [
      { name: '위키트리 2026.11.15', url: 'https://www.wikitree.co.kr/articles/1174812' },
      { name: 'GQ KOREA 2025.12.27', url: 'https://www.gqkorea.co.kr/2025/12/27/%ea%b2%a8%ec%9a%b8%ec%b2%a0-%ec%9a%b4%ec%a0%84%ed%95%a0-%eb%95%8c-%ec%9d%b4%ea%b2%83%eb%a7%8c%ec%9d%80-%ed%94%bc%ed%95%a0-%ea%b2%83-%ec%b6%94%ec%9a%b4-%eb%82%a0-%ec%9a%b4%ec%a0%84/' }
    ],
    links: [{ name: '서비스 안내', url: 'service.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-20', cat: '국내',
    title: '인천공항 제2터미널에 \'메르세데스-벤츠 에어포트 스튜디오\' 개관 — 첫 전시차는 전기 GLC',
    points: [
      '벤츠 코리아가 12월 16일 인천국제공항 제2터미널 면세구역 269번 게이트 근처에 \'메르세데스-벤츠 에어포트 스튜디오\'를 열었습니다. 공항 면세구역에 들어선 국내 첫 상설 자동차 브랜드 공간입니다.',
      '차량 전시 공간은 24시간 연중무휴로 운영되고, 오전 9시부터 오후 9시까지는 여행객 누구나 차를 가까이서 볼 수 있습니다. 첫 전시 차량은 \'디 올-뉴 일렉트릭 GLC\'이며, 앞으로 최신 모델을 차례로 바꿔 전시할 예정입니다.',
      '안쪽 라운지는 구매 고객 멤버십 \'메르세데스-벤츠 서클\' 회원 전용으로 매일 오전 9시~오후 9시에 운영됩니다. 칸막이 개별 좌석(45석)에 안마의자 좌석과 업무용 테이블이 있고, 커피·음료·스낵과 태블릿 음악·오디오북을 이용할 수 있습니다.'
    ],
    local: '공항에서 본 전기 GLC가 궁금하시면 포항전시장에서 전시차 확인과 시승 상담을 받으실 수 있습니다.',
    img: 'images/news/20261220.jpg', imgFit: 'contain',
    sources: [
      { name: '아시아경제 2026.12.16', url: 'https://view.asiae.co.kr/en/article/2026121608222095641' },
      { name: '글로벌이코노믹 2026.12.16', url: 'https://www.g-enews.com/article/Economy/2026/12/2026121622354595731a5c2dd38_1' },
      { name: '헤럴드경제 2026.12.16', url: 'https://biz.heraldcorp.com/article/10969824' }
    ],
    links: [{ name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-19', cat: '브랜드',
    title: '벤츠 \'산타데이\' — 임직원이 전국 아동복지시설을 찾아 연말 나눔',
    points: [
      '메르세데스-벤츠 사회공헌위원회가 12월 1일부터 17일까지 \'메르세데스-벤츠와 함께하는 산타데이\'를 진행했다고 12월 18일 밝혔습니다.',
      '경기 용인 윈바지역아동센터와 인천 씨앗지역아동센터에 교육환경 개선비 500만 원씩, 모두 1,000만 원을 지원했습니다. 12월 17일에는 서울 용산구 아동양육시설 혜심원을 직접 찾아 주방 작업대와 생활용품 등 약 300만 원어치를 전달했습니다.',
      '벤츠 코리아와 11개 파트너사 임직원이 참여했고, 벤츠 파이낸셜 서비스 코리아와 파트너사는 서울·부산·창원·광주·전주·대구의 시설 6곳을 방문했습니다. 산타데이는 2014년 시작한 임직원 참여 프로그램 \'올투게더\'의 연말 활동입니다.'
    ],
    local: '포항전시장은 연말에도 정상적으로 상담과 시승을 안내해 드립니다. 이번 달 프로모션은 사이트에서 확인하실 수 있습니다.',
    img: 'images/news/20261219.jpg', imgFit: 'contain',
    sources: [
      { name: '파이낸셜뉴스 2026.12.18', url: 'https://www.fnnews.com/news/202612180936595874' }
    ],
    links: [{ name: '이번 달 프로모션', url: 'promotion.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-19', cat: '안전',
    title: '전기 밴 VLE, 유로 NCAP 별 5개 — 충돌 회피 91%로 새 기준 최고 점수',
    points: [
      '유로 NCAP이 12월 9일 발표한 결과에서 메르세데스-벤츠의 순수 전기 밴 VLE가 종합 별 5개를 받았습니다. 시험 차량은 VLE 300 후륜구동 모델입니다.',
      '단계별 점수는 안전 운전 77%, 충돌 회피 91%, 충돌 보호 91%, 사고 후 안전 95%입니다. 충돌 회피 91%는 2026년 이 항목이 새로 도입된 뒤 가장 높은 점수라고 유로 NCAP이 밝혔습니다.',
      '올해 처음 생긴 주행 보조 평가에서도 최고 등급인 \'Very Good\'을 받았습니다. 벤츠 발표 기준으로 충돌 회피 15개 시험 상황 가운데 12개에서 90%를 넘겼고, 새 기준으로 시험한 첫 순수 전기 벤츠입니다.'
    ],
    local: 'VLE의 국내 도입 시기와 가격은 아직 정해지지 않았습니다. 지금 국내에서 판매 중인 V-클래스는 포항전시장에서 상담과 시승을 안내해 드립니다.',
    img: 'images/news/20261219-2.jpg', imgFit: 'contain', imgCap: '사진: Euro NCAP',
    sources: [
      { name: 'Euro NCAP 2026.12.9', url: 'https://news.euroncap.com/all-brands/new-mercedes-vle-achieves-highest-score-ever-in-crash-avoidance-tests/s/e0309ebe-0b8e-435b-9ce2-7b7346d30f00' },
      { name: 'EVXL(벤츠 보도자료) 2026.12.11', url: 'https://evxl.co/2026/12/11/mercedes-vle-euro-ncap-five-stars/' },
      { name: 'autoevolution 2026.12.15', url: 'https://www.autoevolution.com/news/new-mercedes-vle-full-electric-minivan-outscores-every-vehicle-in-euro-ncap-s-crash-avoidance-tests-279934.html' }
    ],
    links: [{ name: 'V-클래스 안내', url: 'https://kim-benz.github.io/V_CLASS/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-18', cat: '신차',
    title: 'AMG G 63 다크 나이트 에디션 국내 출시 — 국내 첫 투톤 G-클래스, 3억 2,730만 원',
    points: [
      '메르세데스-벤츠 코리아가 12월 17일 2027년형 메르세데스-AMG G 63 마누팍투어 다크 나이트 에디션을 국내에 내놓았습니다. 마누팍투어 투톤 마감이 들어간 국내 첫 G-클래스입니다.',
      '겉은 유광과 무광 나이트 블랙 마그노를 조합했고, 범퍼·언더가드는 무광 블랙, 그릴은 다크 크롬 AMG 그릴입니다. 22인치 블랙 마그노 AMG 단조 휠과 AMG 나이트 패키지 II가 들어가며, 실내는 벵갈 레드·블랙 마누팍투어 나파 가죽으로 꾸몄습니다.',
      '파워트레인은 4.0ℓ V8 바이터보 가솔린(585마력, 86.7kg·m)과 AMG 스피드시프트 TCT 9단, 48V 마일드 하이브리드로 기존 AMG G 63과 같습니다.',
      '국내 판매가는 개별소비세 5%와 부가세를 포함해 3억 2,730만 원입니다.'
    ],
    local: '다크 나이트 에디션과 AMG G 63 구매 상담·견적은 포항전시장에서 받으실 수 있습니다. 배정 가능 여부와 출고 일정은 전화로 확인해 드립니다.',
    img: 'images/news/20261218.jpg', imgFit: 'contain',
    sources: [
      { name: '아시아경제 2026.12.17', url: 'https://www.asiae.co.kr/article/2026121708082868229' },
      { name: '이데일리 2026.12.17', url: 'https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=04860966645679504' },
      { name: '아시아투데이 2026.12.17', url: 'https://www.asiatoday.co.kr/kn/view.php?key=20261217010007088' }
    ],
    links: [{ name: '이번 달 프로모션', url: 'promotion.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-17', cat: '신차',
    title: '전기 AMG GLC 53 첫 공개 — 680마력·0→100km/h 3.3초, 800V 급속 충전',
    points: [
      '메르세데스-AMG가 12월 15일 전기 GLC의 고성능 모델인 AMG GLC 53 4MATIC을 공개했습니다. 일주일 전 나온 전기 AMG C 53에 이은 두 번째 전기 53 모델입니다.',
      '앞뒤 차축에 전기모터를 하나씩 둔 AMG 퍼포먼스 4MATIC 사륜구동으로 최고출력 500kW(680마력)를 내고, 0→100km/h 가속은 3.3초입니다. AMGFORCE S+ 모드에서는 가상 변속감과 6기통 엔진 같은 사운드를 연출합니다.',
      '94kWh 배터리와 800V 시스템을 쓰며, 최대 330kW 급속 충전으로 10→80%를 약 22분에 채웁니다. 주행거리는 WLTP 기준 600km 이상(벤츠 발표 예비 수치)입니다.',
      '독일 시작가는 세금 포함 87,346유로로 공개됐습니다. 국내 출시 일정과 가격은 아직 정해지지 않았습니다.'
    ],
    local: '전기 AMG GLC 53의 국내 출시는 미정이지만, 같은 전기 GLC(일반 모델)는 포항전시장에서 지금 직접 보고 시승하실 수 있습니다.',
    img: 'images/news/20261217.jpg', imgFit: 'contain',
    sources: [
      { name: 'electrive 2026.12.16', url: 'https://www.electrive.com/2026/12/16/electric-amg-glc-53-performance-suv-is-priced-at-e87346/' },
      { name: 'Carscoops 2026.12.15', url: 'https://www.carscoops.com/2347174/electric-mercedes-amg-glc-53-debut/' },
      { name: 'CarExpert 2026.12.15', url: 'https://www.carexpert.com.au/car-news/2027-mercedes-amg-glc53-electric-suvs-performance-variant-revealed' }
    ],
    links: [{ name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-16', cat: '국내',
    title: '인천공항에 벤츠 에어포트 스튜디오 오픈 — 위치·라운지 입장 방법·Circle 등급',
    points: [
      '인천국제공항 제2여객터미널 출국장 동편(269번 게이트 근처)에 메르세데스-벤츠 에어포트 스튜디오가 문을 열었습니다. 출국심사와 보안검색을 마친 뒤 이용할 수 있습니다.',
      '브랜드 전시 공간은 24시간 운영되며 현재 The all-new Electric GLC가 전시되어 있습니다. 고객 전용 라운지는 오전 9시~오후 9시 Mercedes-Benz Circle 멤버 전용으로, 휴식·업무 좌석과 웰니스 식음료를 제공합니다.',
      '라운지는 현장에서 Circle 입장 티켓을 확인·사용하면 들어갈 수 있습니다. 티켓은 오팔라이트 화이트 등급 이상에게 등급별로 차등 제공되고 매년 1월 1일 갱신되며, 티켓을 추가로 쓰면 동반 입장도 가능합니다.',
      'Circle 등급은 신차 구매 시 권장소비자가 기준 마일리지 5년 합산으로 정해집니다. 신차를 사서 앱에 차량을 등록하면 오팔라이트 화이트, 1.5억 원 이상 하이테크 실버, 3억 원 이상 칼라하리 골드, 6억 원 이상 나이트 블랙이며, 차량이 없는 회원은 프렌즈(혜택 없음)입니다.'
    ],
    local: '포항전시장에서도 전기 GLC를 직접 보고 시승하실 수 있습니다. 내 Circle 등급이나 앱 차량 등록이 궁금하시면 편하게 문의해 주세요.',
    img: 'images/news/20261216-2.jpg', imgFit: 'contain',
    sources: [
      { name: '메르세데스-벤츠 코리아 에어포트 스튜디오', url: 'https://www.mercedes-benz.co.kr/passengercars/campaigns/airport-studio.html' },
      { name: 'Mercedes-Benz Circle 앱 가이드 2026.5', url: 'https://mercedes-benz-financial.co.kr/wp-content/uploads/2026/05/Mercedes-Benz-Korea-CircleApp-Manual_V6_260515.pdf' },
      { name: '전자신문 2026.5.15', url: 'https://www.etnews.com/20260515000221' }
    ],
    links: [{ name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-16', cat: '관리 팁',
    title: '겨울 염화칼슘, 하부 세차로 부식 막기 — 언제·어떻게 씻을까',
    points: [
      '눈길에 뿌리는 염화칼슘은 차체 부식을 최대 6배까지 앞당길 수 있다고 알려져 있습니다. 하부·휠하우스·서스펜션 틈처럼 잘 안 보이는 곳에 오래 남는 것이 문제입니다.',
      '세차는 기온이 영상인 따뜻한 낮에 하는 것이 좋습니다. 5도 이하나 영하에서는 물기가 바로 얼 수 있으니 미루고, 본세차 전에 고압수로 하부와 휠하우스부터 헹궈 주세요. 전기차는 하부 배터리 쪽에 고압 노즐을 바짝 대지 않는 것이 좋습니다.',
      '세차 뒤에는 문틈·손잡이·사이드미러 주변 물기를 닦아 얼어붙지 않게 하고, 5~10분 가볍게 달리며 브레이크를 살살 밟아 남은 물기를 말려 주세요. 세차 용품은 트렁크보다 실내에 두는 편이 안전합니다.'
    ],
    local: '바닷바람에 겨울 제설제까지 더해지는 포항에서는 하부 관리가 더 중요합니다. 정기점검이나 하부 상태가 궁금하시면 포항전시장으로 편하게 문의해 주세요.',
    img: 'images/news/20261216.jpg', imgFit: 'contain',
    sources: [
      { name: '현대자동차그룹 2024.1.10', url: 'https://www.hyundaimotorgroup.com/ko/story/CONT0000000000129744' },
      { name: 'GQ코리아 2026.3.1', url: 'https://www.gqkorea.co.kr/2026/03/01/%eb%b0%a9%ec%b9%98%ed%95%98%eb%a9%b4-%ec%82%ac%ea%b3%a0-%ec%9e%90%eb%8f%99%ec%b0%a8-%ed%95%98%eb%b6%80-%ec%97%bc%ed%99%94%ec%b9%bc%ec%8a%98%ec%9d%84-%ec%a0%9c%ea%b1%b0%ed%95%b4%ec%95%bc-%ed%95%98/' },
      { name: 'GQ코리아 2025.12.4', url: 'https://www.gqkorea.co.kr/2025/12/04/%EA%B2%A8%EC%9A%B8-%EC%84%B8%EC%B0%A8-%EC%A0%88%EB%8C%80-%ED%95%98%EB%A9%B4-%EC%95%88-%EB%90%98%EB%8A%94-%EA%B2%83-3/' }
    ],
    links: [{ name: '보증·긴급출동·케어 서비스', url: 'service.html' }, { name: '상담 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-15', cat: '국내',
    title: '벤츠 윈터 라운지, 평창 모나 용평에 문 열어 — 2027년 2월 14일까지',
    points: [
      '메르세데스-벤츠 코리아가 12월 14일 강원 평창 모나 용평 스키리조트에 독일 산장 문화를 모티브로 한 고객 전용 \'윈터 라운지\'를 열었습니다. 2027년 2월 14일까지 매일 오전 11시~오후 6시 운영합니다.',
      '벤츠 차량 키를 보여 주거나 \'메르세데스-벤츠 서클\' 앱으로 인증하면 들어갈 수 있고, 액세서리·컬렉션 숍과 보드게임·LP·식음료, 퍼퓸 오너먼트·엽서 만들기 DIY를 즐길 수 있습니다.',
      '라운지에는 더 뉴 GLS와 더 뉴 V-클래스가, 발왕산 슬로프 정상에는 G-클래스가 전시됩니다. 12월 24·31일과 1~2월 토요일(1월 2일·2월 13일 제외) 칵테일 나이트, 12월 25일 가족 고객 산타 이벤트도 열립니다.'
    ],
    local: '라운지에 전시된 GLS·V-클래스가 궁금하시면 포항전시장에서 상담과 시승 문의를 하실 수 있습니다.',
    img: 'images/news/20261215.jpg', imgFit: 'contain',
    sources: [
      { name: '오토뷰 2026.12.14', url: 'https://www.autoview.co.kr/ko-kr/articles/102914' },
      { name: '모터그래프 2026.12.14', url: 'https://www.motorgraph.com/news/articleView.html?idxno=45143' },
      { name: '데일리안 2026.12.14', url: 'https://www.dailian.co.kr/news/view/1726858/%EC%B0%A8-%ED%82%A4%EA%B0%80-%EC%9E%85%EC%9E%A5%EA%B6%8C%EB%B2%A4%EC%B8%A0-%EC%9A%A9%ED%8F%89-%EB%8F%85%EC%9D%BC%EC%8B%9D-%EA%B2%A8%EC%9A%B8-2026' }
    ],
    links: [{ name: 'GLE·GLS 자세히 보기', url: 'https://kim-benz.github.io/GLE_GLS/' }, { name: 'V-클래스 자세히 보기', url: 'https://kim-benz.github.io/V_CLASS/' }, { name: '시승·견적 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-14', cat: '기술',
    title: '벤츠 DCAS 승인 — 목적지만 찍으면 도와주는 주행 보조, 테슬라 FSD와 비교',
    points: [
      '벤츠 MB.DRIVE ASSIST PRO가 독일 연방자동차청(KBA)에서 출발지부터 목적지까지 돕는 지점 간 주행 보조로 처음 승인을 받았습니다.',
      'DCAS(유엔 규정 제171호)는 운전자가 지켜보는 레벨 2 주행 보조의 국제 안전 기준으로, 01은 고속도로, 02는 고속도로 밖까지 보조 범위를 넓혔습니다.',
      '테슬라 FSD(감독형)와 같은 레벨 2이며 운전 책임은 운전자에게 있습니다. 벤츠는 카메라에 레이더·초음파 센서를 함께 씁니다.'
    ],
    local: '독일·미국은 2027년 도입 예정이고 국내 일정은 아직 미정입니다. 지금 벤츠의 주행 보조는 포항전시장 시승으로 경험하실 수 있습니다.',
    img: 'images/news/20261214_dcas.jpg', imgFit: 'contain',
    sources: [
      { name: 'electrive 2026.11.23', url: 'https://electrive.com/2026/11/23/mercedes-receives-kba-approval-for-door-to-door-driving-assistant' },
      { name: '지디넷코리아 2026.11.24', url: 'https://zdnet.co.kr/view?no=20261124133740' }
    ],
    links: [{ name: '블로그에서 자세히 보기', url: 'https://blog.naver.com/asuka2121/224515299465' }, { name: '시승·견적 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-14', cat: '신차',
    title: '독일 11월 전기차 등록 순위 — 전기 GLC 2위, 전기 CLA 4위',
    points: [
      '독일 연방자동차청(KBA) 집계로 11월 독일 전기차 신규 등록은 99,389대로, 1년 전(55,741대)보다 78.3% 늘었고 신차 중 비중은 38.0%였습니다.',
      '모델별로는 테슬라 모델 Y(4,583대)에 이어 전기 GLC가 4,080대로 2위, 전기 CLA가 3,381대로 4위에 올랐습니다. 전기 GLB는 2,008대로 13위였습니다.',
      '11월 독일에서 등록된 벤츠 순수 전기차는 11,564대로, 1~11월 누적은 64,662대입니다.',
      'MBpassion 집계로 같은 달 벤츠 전체 신규 등록은 28,613대로 전년 같은 달보다 15.2% 늘었습니다.'
    ],
    local: '전기 GLC와 전기 CLA·전기 GLB는 국내에도 출시된 모델입니다. 실물 확인과 시승 상담은 포항전시장으로 문의해 주세요.',
    img: 'images/news/20261214.jpg', imgFit: 'contain',
    sources: [
      { name: 'electrive 2026.12.7 (KBA 기준)', url: 'https://www.electrive.net/2026/12/07/fast-100-000-neue-elektroautos-in-deutschland-im-november/' },
      { name: 'MBpassion 2026.12.7', url: 'https://mbpassion.de/2026/12/mercedes-elektroauto-neuzulassungen-stuttgarter-hersteller-liegt-im-november-fast-gleichauf-mit-vw/' }
    ],
    links: [{ name: '전기 GLC 안내', url: 'https://kim-benz.github.io/GLC_EV/' }, { name: '전기 CLA 안내', url: 'https://kim-benz.github.io/CLA/' }, { name: '시승·견적 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-13', cat: '관리 팁',
    title: '겨울 출근길 빙판길 주의보 — 결빙 사고 78%가 12월·1월에',
    points: [
      '도로교통공단 TAAS 통계로 2021~2025년 서리·결빙 노면 교통사고는 4,620건, 사망자는 81명이었습니다.',
      '월별로는 12월 1,948건, 1월 1,658건으로 두 달에 약 78%가 몰렸고, 오전 6~10시에만 1,606건(약 35%)이 났습니다.',
      '다리·고가도로·터널 입구·그늘진 길에서는 미리 속도를 줄이고, 급제동·급가속·급차선변경을 피하며 앞차와 거리를 넉넉히 두는 것이 기본입니다.',
      '한국타이어는 영상 7도 이하에서 겨울용 타이어를 네 바퀴 모두 장착하고, 공기압은 권장값을 지키며 홈 깊이 1.6mm 전에 교체하라고 안내합니다(눈길 40km/h 제동 18.49m vs 사계절 37.84m, 자체 시험).'
    ],
    local: 'E 200 일부 타이어(EcoContact 6 Q 225/55 R18, DOT 0122~2426)는 2027년 1월 4일부터 벤츠코리아 무상 교환이 시행됩니다. 대상 여부와 겨울철 점검은 포항전시장으로 문의해 주세요.',
    img: 'images/news/20261213.jpg', imgFit: 'contain',
    sources: [
      { name: '세계일보 2026.11.28 (도로교통공단 TAAS)', url: 'https://www.segye.com/newsView/20261127508420' },
      { name: '한국타이어 2026.11.25', url: 'https://www.hankooktire.com/global/ko/company/media-list/media-detail.634191.html' }
    ],
    links: [{ name: '이달의 프로모션·타이어 무상교환 안내', url: 'promotion.html' }, { name: '서비스 안내', url: 'service.html' }]
  },
  {
    date: '2026-12-12', cat: '브랜드',
    title: '벤츠, 독일 생산거점 모두 유지 — 70억 유로 이상 투자 노사 합의 최종 승인',
    points: [
      '메르세데스-벤츠가 독일 공장을 모두 유지하는 노사 합의안이 노사 양측 기구의 승인을 받았다고 12월 10일(현지시간) 발표했습니다.',
      '완성차·부품 공장에 70억 유로(약 10조 원) 이상을 투자하며, 검토되던 공장 폐쇄 없이 생산을 이어갑니다.',
      '주 35시간 근무자는 추가 보수 없이 매주 2시간 30분을 더 일하고 일부 수당도 줄어들며, 이 조치는 늦어도 2031년 말까지 적용됩니다.',
      '그룹 경영이사회는 2026년 성과급의 20%를 받지 않기로 했습니다.'
    ],
    local: '이번 발표와 관련한 국내 판매 가격·조건 변경 소식은 없습니다. 모델별 상담과 시승은 포항전시장에서 언제든 가능합니다.',
    img: 'images/news/20261212.jpg', imgFit: 'contain',
    sources: [
      { name: '오토트리뷴 2026.12.11', url: 'https://www.autotribune.co.kr/news/articleView.html?idxno=48188' },
      { name: '로이터(TimesLIVE) 2026.12.10', url: 'https://www.timeslive.co.za/motoring/2026-12-10-mercedes-labour-pact-clears-final-hurdle-as-managers-accept-bonus-cuts/' },
      { name: '아시아투데이 2026.12.7', url: 'https://www.asiatoday.co.kr/kn/view.php?key=20261207010002386' }
    ],
    links: [{ name: '전체 모델 보기', url: 'models.html' }, { name: '견적 문의', url: 'quote.html' }]
  },
  {
    date: '2026-12-11', cat: '신차',
    title: '전기 AMG C 53 공개 — 671마력·WLTP 최대 666km',
    points: [
      '메르세데스-AMG가 새 전기 C-클래스의 첫 AMG 모델인 C 53 4MATIC을 공개했습니다(2026년 12월 9일 보도).',
      '앞·뒤 모터로 최고 500kW(671마력), 최대토크 1,080Nm를 내며, 발표 기준 0→100km/h 약 3.2초입니다.',
      '94kWh 배터리와 800V 시스템으로 WLTP 591~666km를 달리고, 최대 330kW 급속충전 시 10→80%가 약 22분 걸립니다.',
      'AMGFORCE Sport+ 모드는 가상 변속감과 AMG 6기통 사운드를 재현하며, 리어 액슬 스티어링은 선택 사양입니다.'
    ],
    local: '국내 출시 일정과 가격은 아직 발표되지 않았습니다. 소식이 나오면 포항전시장에서 바로 안내해 드리고, 현재 판매 중인 AMG 모델 상담·시승은 언제든 가능합니다.',
    img: 'images/news/20261211.jpg', imgFit: 'contain',
    sources: [
      { name: 'Electrek 2026.12.9', url: 'https://electrek.co/2026/12/09/mercedes-amg-c-53-electric-671-hp-414-mile-range/' },
      { name: '디지털포커스 2026.12.10', url: 'https://www.digitalfocus.news/news/articleView.html?idxno=26131' },
      { name: 'Jalopnik 2026.12.8', url: 'https://www.jalopnik.com/2340241/2028-mercedes-amg-c53-electric-reveal-specs-details/' }
    ],
    links: [{ name: '전체 모델 보기', url: 'models.html' }, { name: '이달의 프로모션', url: 'promotion.html' }]
  },
  {
    date: '2026-12-10', cat: '신차',
    title: '신형 EQS, 연말 국내 출시 예정 — 800V·WLTP 최대 926km',
    points: [
      '벤츠코리아가 올해 신차 11종의 마지막으로 부분변경 신형 EQS를 연말에 내놓을 예정이라고 보도됐습니다.',
      '해외 발표 기준 800V 시스템으로 바뀌었고, 배터리는 122kWh(EQS 450+ 등)로 늘었습니다. 주행거리는 EQS 450+가 유럽 WLTP 최대 926km입니다.',
      '800V 충전기에서 최대 350kW로 충전해 10분에 최대 320km(EQS 450+, WLTP)를 더 달릴 수 있고, 요크형 스티어 바이 와이어는 선택 사양으로 나중에 추가됩니다.'
    ],
    local: '국내 인증 주행거리와 가격은 아직 발표 전입니다. 출시 일정이 확정되면 포항전시장에서 바로 안내해 드립니다.',
    img: 'images/news/20261210.jpg', imgFit: 'contain',
    sources: [
      { name: '글로벌이코노믹 2026.11.26', url: 'https://www.g-enews.com/article/Industry/2026/11/20261126160500490631a5c2dd38_1' },
      { name: '브릿지경제 2026.11.25', url: 'https://www.viva100.com/article/20261125501353' },
      { name: 'paultan.org 2026.4.14', url: 'https://paultan.org/2026/04/14/2026-mercedes-benz-eqs-facelift-debuts/' }
    ],
    links: [{ name: '전체 모델 보기', url: 'models.html' }, { name: '견적 내보기', url: 'quote.html' }]
  },
  {
    date: '2026-12-09', cat: '국내',
    title: 'E-클래스 vs BMW 5시리즈, 올해 수입 세단 1위는 12월에 결정',
    points: [
      '1~11월 누적 등록 E-클래스 2만 2,371대, 5시리즈 2만 1,103대로 E-클래스가 1,268대 앞서 있습니다.',
      '11월 한 달은 5시리즈 2,186대, E-클래스 1,338대로 BMW가 격차를 좁혔습니다.',
      '연간 1위는 12월 등록 실적으로 갈릴 전망입니다. (KAIDA 등록 자료, 고성능·순수전기 모델 제외 기준)'
    ],
    local: '12월 E 200(27년식)은 최종 18%, 권장가 인상은 12월까지 유보 중입니다. 포항전시장에서 재고와 견적을 바로 확인해 드립니다.',
    img: 'images/models/e-class.webp', imgFit: 'contain',
    sources: [{ name: '오토뷰 2026.12.5', url: 'https://www.autoview.co.kr/ko-kr/articles/102820' }],
    links: [{ name: '12월 프로모션', url: 'promotion.html' }, { name: '견적 내보기', url: 'quote.html' }]
  },
  {
    date: '2026-12-08', cat: '브랜드',
    title: '메르세데스 F1, 드라이버·컨스트럭터 두 타이틀 모두 차지',
    points: [
      '키미 안토넬리가 멕시코 GP에서 20세 68일의 나이로 F1 역대 최연소 월드 챔피언에 올랐습니다.',
      '메르세데스-AMG 페트로나스 F1팀은 브라질(상파울루) GP에서 통산 9번째 컨스트럭터 챔피언십을 확정했습니다.',
      '팀이 컨스트럭터 타이틀을 다시 가져온 것은 2021년 이후 처음입니다.'
    ],
    local: 'F1 기술은 AMG 모델로 이어집니다. AMG 시승·견적은 포항전시장으로 문의 주세요.',
    sources: [
      { name: '오토뷰 2026.11.3', url: 'https://www.autoview.co.kr/ko-kr/articles/102328' },
      { name: 'Formula1.com', url: 'https://www.formula1.com/en/latest/article/mercedes-incredible-success-through-formula-1-history.7yLliKc36ZI9pd7xzNYFwq' }
    ]
  },
  {
    date: '2026-12-07', cat: '안전',
    title: '신형 GLE, 2026 유로 NCAP 최고 등급 별 5개',
    points: [
      '강화된 2026년 기준으로 평가한 유로 NCAP에서 부분변경 GLE가 별 5개를 받았습니다.',
      '항목별로 안전운전 74%, 사고회피 87%, 충돌보호 90%, 사고 후 안전 92%를 기록했습니다.',
      '유로 NCAP은 GLE가 올해 평가 차량 가운데 처음으로 2027년 별 5개 기준까지 충족했다고 밝혔습니다.'
    ],
    local: '신형 GLE는 포항전시장에서 상담 가능합니다. 12월 GLE 450은 최종 17%, GLE 450 d 쿠페는 최종 19%입니다.',
    img: 'images/models/gle.webp', imgFit: 'contain',
    sources: [
      { name: 'Mercedes-Benz Group 2026.11.30', url: 'https://group.mercedes-benz.com/technology/innovation/development/euro-ncap-gle.html' },
      { name: '오토뷰', url: 'https://www.autoview.co.kr/ko-kr/articles/102769' }
    ],
    links: [{ name: '신형 GLE 안내', url: 'https://kim-benz.github.io/GLE_GLS/' }]
  },
  {
    date: '2026-12-06', cat: '기술',
    title: '벤츠 × 메타, AI 글래스를 차량과 연동',
    points: [
      '메르세데스-벤츠가 메타와 협업해 운전자가 쓴 AI 글래스와 차량 오디오를 연동합니다. 자동차 회사로는 처음입니다.',
      '내비게이션 안내, MBUX 버추얼 어시스턴트, 메시지, 전화 통화를 글래스로 따로 들을 수 있습니다.',
      '음악은 차량 스피커로 계속 나오고, 통화 중에도 글래스와 차량 오디오를 오갈 수 있습니다.'
    ],
    local: 'MB.OS 탑재 모델부터 적용될 예정이며, 국내 적용 시기는 아직 발표되지 않았습니다.',
    sources: [
      { name: 'Mercedes-Benz Group 2026.12.1', url: 'https://group.mercedes-benz.com/technology/innovation/collaboration/ai-glasses.html' },
      { name: '오토뷰', url: 'https://www.autoview.co.kr/ko-kr/articles/102796' }
    ]
  },
  {
    date: '2026-12-06', cat: '국내',
    title: '벤츠코리아 직판제 안착, 10월 6,744대로 반등',
    points: [
      '벤츠코리아의 10월 국내 신규 등록은 6,744대로 전월보다 23.1%, 전년 같은 달보다 15.5% 늘었습니다.',
      '7월 3,959대에서 8월, 9월을 거쳐 10월까지 매달 증가했습니다.',
      '10월에는 올해 처음으로 월간 판매에서 BMW를 앞섰습니다. (KAIDA 기준)'
    ],
    local: '직판제로 전국 어디서나 같은 가격·조건이 적용됩니다. 포항에서도 서울과 똑같은 조건으로 구매하실 수 있습니다.',
    img: 'images/showroom-pohang.jpg', imgFit: 'cover', imgCap: '메르세데스-벤츠 포항전시장',
    sources: [
      { name: '이코노미스트 2026.11.4', url: 'https://economist.co.kr/article/view/ecn202611040009' },
      { name: '더팩트', url: 'https://news.tf.co.kr/read/car/2387368.htm' }
    ]
  },
  {
    date: '2026-12-06', cat: '관리 팁',
    title: '겨울철 전기차 관리 팁',
    points: [
      '추운 날엔 출발 전 앱으로 실내와 배터리를 미리 데우면 주행거리 손실을 줄일 수 있습니다.',
      '가능하면 실내·지하 주차장에 세우고, 충전은 주행 직후 배터리가 따뜻할 때 하는 것이 좋습니다.',
      '타이어 공기압은 기온이 내려가면 낮아지니 한 달에 한 번은 확인해 주세요.'
    ],
    local: '전기차 겨울 점검이나 사용법이 궁금하시면 포항전시장으로 편하게 연락 주세요.',
    img: 'images/glc-hero.jpg', imgFit: 'cover', imgCap: 'The All-New Electric GLC'
  },
  {
    date: '2026-12-05', cat: '신차',
    title: '디 올-뉴 일렉트릭 GLB 국내 출시',
    points: [
      '국내에는 GLB 250+ 일렉트릭이 먼저 나왔고, 가격은 6,990만원입니다.',
      '국내 인증 주행거리는 최대 435km입니다. 휠베이스가 60mm 길어져 트렁크는 최대 1,715리터까지 늘어납니다.',
      'MB.OS와 4세대 MBUX가 들어가고, 티맵 오토 내비게이션 등 국내 서비스를 지원합니다.'
    ],
    local: '포항전시장에서 GLB 전기차 상담과 재고 확인이 가능합니다.',
    img: 'images/models/the-all-new-electric-glb.webp', imgFit: 'contain',
    sources: [
      { name: '오토뷰', url: 'https://www.autoview.co.kr/ko-kr/articles/102570' },
      { name: '연합뉴스 2026.11.19', url: 'https://www.koreancenter.or.kr/news/articleView.html?idxno=1441858' }
    ],
    links: [{ name: 'Electric GLB 안내', url: 'https://kim-benz.github.io/GLB_EV/' }]
  },
  {
    date: '2026-12-05', cat: '신차',
    title: '2026년 벤츠 신차 총정리',
    points: [
      '새 플랫폼 기반 신차: 디 올-뉴 일렉트릭 CLA·CLA 하이브리드, 일렉트릭 GLC, 일렉트릭 GLB',
      '부분변경: S-클래스·마이바흐 S, GLE·GLE 쿠페, GLS 등 최상위 차량과 SUV 라인업',
      '올해 벤츠코리아가 밝힌 계획은 새 플랫폼 4종과 부분변경 6종이며, 새 V-클래스도 사전계약을 받고 있습니다.'
    ],
    local: '차종별 안내 페이지에서 사양과 12월 조건을 한눈에 보실 수 있습니다.',
    img: 'images/models/the-all-new-electric-cla.webp', imgFit: 'contain',
    sources: [{ name: 'OSEN', url: 'https://osen.co.kr/article/G1112732337' }],
    links: [{ name: '전 차종 제원', url: 'models.html' }]
  }
];
