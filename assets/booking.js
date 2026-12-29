/* =====================================================================
   커비동물병원 · 사전예약 & 사전결제 모달/드로어 (12개 언어 공용)
   - 상품을 고르면 금액이 자동 반영됩니다.
   - 방법 1: 네이버 예약 접수 시 기본 진찰료 5,000원 선결제(내원 시 진료비 차감)  ·  방법 2: 패키지 전액 병원 계좌 사전결제(수수료 0원)
   - 상품은 건강검진 6종 + 췌장염 패키지 2종, 8개를 카드 그리드로 접지 않고 한 번에 보여줍니다.
   - 방법 3: 보호자·반려동물·희망 일시를 적어 카카오톡/전화로 예약 확정
   ===================================================================== */
(function () {
  'use strict';

  var ACCOUNT = '352-2051-5518-63';
  var NAVER_BOOKING = 'https://m.booking.naver.com/booking/13/bizes/412941';
  var KAKAO_CHAT = 'https://pf.kakao.com/_Txnxixnn/chat';
  var TEL_HREF = 'tel:+8225458952';

  /* ------------------------------------------------------------------
     언어 사전
     ------------------------------------------------------------------ */
  var I18N = {
    ko: {
      btnBook: '사전예약·결제', btnFree: '예약 신청', btnPay: '사전결제 패키지',
      barTitle: '사전예약 · 사전결제 안내',
      barDesc: '네이버 예약 상품은 일반 진료와 예방접종 · 분양 후 첫 검진 2종이며, 예약 시 기본 진찰료 5,000원을 선결제하고 내원 시 진료비에서 차감합니다. 노쇼방지금은 일반·내과·피부과 진료 3,000원, 예방접종·분양 후 첫 검사 0원이고, 당일 취소·변경 시 환불되지 않습니다. 검진·치료 패키지는 전액 미리 결제하실 수도 있습니다.',
      barFreeTag: '예약 접수', barFree: '일반 진료 · 기본 진찰료 5,000원 선결제 · 노쇼방지금 3,000원(예방접종·첫 검진 0원)',
      barPayTag: '패키지 사전결제', barPay: '검진·치료 패키지 전액 선결제 · 방문 1일 전까지 전액 환불·일정 변경',
      barLegal: '비대면 진료가 아닌, 병원에 내원하는 건강검진·치료 사전예약입니다. 표시 금액은 2026년 12월 기준 병원 정가입니다.',
      eyebrow: 'Pre-reservation',
      title: '사전예약 · 사전결제 신청',
      sub: '네이버 예약에서 상품을 고르고 날짜·시간을 접수하면서 기본 진찰료 5,000원을 선결제하시면 예약이 확정됩니다. 선결제 금액은 내원 시 진료비에서 차감됩니다.',
      close: '닫기',
      trackFreeK: '트랙 1 · 예약 접수', trackFreeT: '일반 진료 · 예방접종 예약', trackFreeD: '기본 진찰료 5,000원 선결제 · 내원 시 차감 · 노쇼방지금 3,000원(예방접종·첫 검진 0원)',
      trackPayK: '트랙 2 · 패키지 사전결제', trackPayT: '검진 · 치료 패키지', trackPayD: '전액 미리 결제 · 내원 시 진료비 전액 적용',
      selectLabel: '상품 선택',
      gFree: '일반 진료 예약 (기본 진찰료 5,000원 선결제)', gCheck: '건강검진', gInternal: '내과 · 췌장염', gSkin: '피부 · 귀 · 레이저',
      priceLabel: '결제 금액', priceNote: '내원 시 진료비 전액에 적용됩니다.',
      priceNoteFree: '네이버 예약에서 기본 진찰료 5,000원을 선결제하며 내원 시 진료비에서 차감됩니다. 노쇼방지금은 일반·내과·피부과 진료 3,000원, 예방접종·분양 후 첫 검사 0원이고, 당일 취소·변경·노쇼 시 환불되지 않습니다.',
      freePrice: '기본 진찰료 5,000원 선결제',
      m1k: '방법 1', m1t: '네이버 예약으로 접수 · 기본 진찰료 5,000원 선결제', m1d: '네이버 예약에서 날짜와 시간을 고르고 기본 진찰료 5,000원을 선결제하시면 예약이 확정됩니다. 선결제 금액은 내원 시 진료비에서 차감됩니다. 일반·내과·피부과 진료는 노쇼방지금 3,000원, 예방접종·분양 후 첫 검사는 0원이며, 당일 취소·변경·노쇼 시 노쇼방지금은 환불되지 않습니다.',
      m1btn: '네이버 예약 바로가기',
      bankAmt: '입금 금액', bankMemo: '입금 메모',
      m2k: '방법 2', m2t: '병원 계좌로 직접 사전결제 (수수료 0원)',
      m2d: '아래 계좌로 상품 금액을 입금하고 예약 내용을 보내주세요. 입금자명은 보호자 성함으로 부탁드립니다.',
      bank: 'NH농협은행', holderLabel: '예금주', holder: '안정근',
      copyAcct: '계좌번호 복사', copiedAcct: '계좌번호를 복사했습니다.',
      m3k: '방법 3', m3t: '예약 확정 안내 보내기',
      m3d: '보호자 성함과 아이 정보를 적어 카카오톡으로 보내거나 전화로 알려주시면 예약을 확정합니다.',
      fName: '보호자 성함', fPet: '반려동물 이름', fWeight: '체중(kg)', fDate: '희망 날짜', fTime: '희망 시간',
      btnKakao: '카카오톡으로 예약 내용 전송', btnCall: '전화 예약 02-545-8952', btnCopyBooking: '예약 내용 복사',
      toastCopied: '복사되었습니다.', toastBooking: '예약 내용을 복사했습니다. 카카오톡 채널에 붙여넣어 주세요.',
      toastCopyFail: '복사하지 못했습니다. 계좌번호나 내용을 길게 눌러 직접 복사해 주세요.',
      needFields: '보호자 성함과 반려동물 이름을 입력해 주세요.',
      legalTitle: '환불 · 변경 및 안내',
      leg1: '예약은 네이버 예약에서 접수하며, 예약 시 기본 진찰료 5,000원을 선결제합니다. 선결제 금액은 내원 시 진료비에서 차감됩니다.',
      leg2: '건강검진 · 치료 패키지 사전결제는 내원 시 진료비 전액에 적용됩니다.',
      leg3: '변경·취소는 방문 1일 전까지 가능하며, 당일 취소·당일 변경·노쇼 시에는 노쇼방지금(일반·내과·피부과 3,000원, 예방접종·분양 후 첫 검사 0원)이 환불되지 않습니다. 패키지 전액 사전결제는 방문 1일 전까지 전액 환불·일정 변경이 가능합니다.',
      leg4: '본 안내는 비대면 진료가 아니며, 병원에 내원하는 건강검진 · 치료 사전예약입니다.',
      leg5: '표시 금액은 2026년 12월 기준 병원 정가입니다. 아이 상태에 따라 추가 검사 · 비용이 필요하면 진행 전에 안내드립니다.',
      sumTitle: '[커비동물병원 사전예약]',
      lProduct: '상품', lGuardian: '보호자', lPet: '반려동물', lWhen: '희망 일시', lPay: '결제',
      lPayBank: '병원 계좌 사전결제', lPayNaver: '네이버 예약 선결제 (기본 진찰료 5,000원, 내원 시 차감)', payVisit: '내원 시 결제', none: '미입력',
      rowBtn: '사전예약', unit: '원'
    },
    en: {
      btnBook: 'Pre-book & pay', btnFree: 'Request a booking', btnPay: 'Prepay a package',
      barTitle: 'Pre-booking and prepayment',
      barDesc: 'NAVER Booking has two items, General visit and Vaccination · First checkup after adoption. A basic consultation fee of 5,000 KRW is prepaid when you book and deducted from your visit bill. The no-show fee is 3,000 KRW for general, internal medicine and dermatology visits, and 0 KRW for vaccination and first post-adoption checkups; it is not refunded for a same-day cancellation or change. Screening and treatment packages can also be paid in full in advance.',
      barFreeTag: 'Booking', barFree: 'General visit · 5,000 KRW consultation fee prepaid · 3,000 KRW no-show fee (0 KRW for vaccination / first checkup)',
      barPayTag: 'Package prepay', barPay: 'Screening/treatment package in full · full refund or reschedule until 1 day before',
      barLegal: 'This is a booking for an in-clinic examination or treatment, not telemedicine. Prices are the clinic standard as of December 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Pre-booking and prepayment',
      sub: 'Choose an item and a date in NAVER Booking; the 5,000 KRW basic consultation fee is prepaid when you book and deducted from your visit bill.',
      close: 'Close',
      trackFreeK: 'Track 1 · Booking', trackFreeT: 'General visit · vaccination booking', trackFreeD: '5,000 KRW consultation fee prepaid · deducted from your visit bill · 3,000 KRW no-show fee (0 KRW vaccination / first checkup)',
      trackPayK: 'Track 2 · Package prepay', trackPayT: 'Screening and treatment package', trackPayD: 'Paid in full in advance · applied in full to your visit bill',
      selectLabel: 'Choose an item',
      gFree: 'General visit booking (5,000 KRW consultation fee prepaid)', gCheck: 'Health screening', gInternal: 'Internal medicine · pancreatitis', gSkin: 'Skin · ears · laser',
      priceLabel: 'Amount', priceNote: 'Applied in full to your visit bill.',
      priceNoteFree: 'The 5,000 KRW basic consultation fee is prepaid through NAVER Booking and deducted from your visit bill. The no-show fee is 3,000 KRW for general, internal medicine and dermatology visits and 0 KRW for vaccination and first post-adoption checkups; it is not refunded for a same-day cancellation, change or no-show.',
      freePrice: '5,000 KRW prepaid consultation fee',
      m1k: 'Option 1', m1t: 'Book on NAVER Booking · prepay the 5,000 KRW consultation fee', m1d: 'Pick a date and time in NAVER Booking and prepay the 5,000 KRW basic consultation fee; the booking is confirmed and the amount is deducted from your visit bill. The no-show fee is 3,000 KRW for general, internal medicine and dermatology visits and 0 KRW for vaccination and first post-adoption checkups; it is not refunded for a same-day cancellation, change or no-show.',
      m1btn: 'Open NAVER Booking',
      bankAmt: 'Amount to transfer', bankMemo: 'Transfer memo',
      m2k: 'Option 2', m2t: 'Pay the clinic directly by bank transfer (no fee)',
      m2d: 'Transfer the amount to the account below and send us your booking details. Please use the guardian\'s name as the sender.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Account holder', holder: 'Ahn Jeonggeun',
      copyAcct: 'Copy account number', copiedAcct: 'Account number copied.',
      m3k: 'Option 3', m3t: 'Send your booking details',
      m3d: 'Fill in your name and your pet\'s details, then send them on KakaoTalk or call us to confirm the booking.',
      fName: 'Guardian\'s name', fPet: 'Pet\'s name', fWeight: 'Weight (kg)', fDate: 'Preferred date', fTime: 'Preferred time',
      btnKakao: 'Send booking details on KakaoTalk', btnCall: 'Call +82-2-545-8952', btnCopyBooking: 'Copy booking details',
      toastCopied: 'Copied.', toastBooking: 'Booking details copied. Paste them into the KakaoTalk channel.',
      toastCopyFail: 'Could not copy. Press and hold the text to copy it manually.',
      needFields: 'Please enter the guardian\'s name and the pet\'s name.',
      legalTitle: 'Refunds, changes and notices',
      leg1: 'Bookings are made through NAVER Booking, with the 5,000 KRW basic consultation fee prepaid at booking. The prepaid amount is deducted from your visit bill.',
      leg2: 'A prepaid screening or treatment package is applied in full to your visit bill.',
      leg3: 'Changes and cancellations are accepted until 1 day before the visit; a same-day cancellation or change, or a no-show, forfeits the no-show fee (3,000 KRW for general, internal medicine and dermatology visits; 0 KRW for vaccination and first post-adoption checkups). A package paid in full is refunded in full or rescheduled until 1 day before.',
      leg4: 'This is not telemedicine; it is a pre-booking for an in-clinic examination or treatment.',
      leg5: 'Prices are the clinic standard as of December 2026. If your pet\'s condition calls for extra tests or costs, we tell you before proceeding.',
      sumTitle: '[Kerby Animal Hospital · pre-booking]',
      lProduct: 'Item', lGuardian: 'Guardian', lPet: 'Pet', lWhen: 'Preferred', lPay: 'Payment',
      lPayBank: 'Bank prepayment to the clinic', lPayNaver: 'NAVER Booking prepaid consultation fee (5,000 KRW, deducted at visit)', payVisit: 'paid at the clinic', none: 'not entered',
      rowBtn: 'Pre-book', unit: 'KRW'
    },
    ja: {
      btnBook: '事前予約・お支払い', btnFree: '予約を申し込む', btnPay: 'パッケージ事前決済',
      barTitle: '事前予約・事前決済のご案内',
      barDesc: 'NAVER予約の商品は「一般診療」と「予防接種・譲渡後の初回検診」の2種類です。ご予約時に基本診察料5,000ウォンを事前決済し、来院時の診療費から差し引きます。ノーショー防止金は一般・内科・皮膚科の診療が3,000ウォン、予防接種・譲渡後の初回検査が0ウォンで、当日のキャンセル・変更時は返金されません。健診・治療パッケージは全額を事前にお支払いいただくこともできます。',
      barFreeTag: '予約受付', barFree: '一般診療・基本診察料5,000ウォン事前決済・ノーショー防止金3,000ウォン（予防接種・初回検診は0ウォン）',
      barPayTag: 'パッケージ事前決済', barPay: '健診・治療パッケージを全額事前決済・来院1日前まで全額返金・日程変更可',
      barLegal: 'オンライン診療ではなく、来院での健康診断・治療の事前予約です。表示金額は2026年12月時点の医院の定価です。',
      eyebrow: 'Pre-reservation',
      title: '事前予約・事前決済のお申し込み',
      sub: 'NAVER予約で商品と日時を選び、基本診察料5,000ウォンを事前決済すると予約が確定します。事前決済分は来院時の診療費から差し引かれます。',
      close: '閉じる',
      trackFreeK: 'トラック1・予約受付', trackFreeT: '一般診療・予防接種の予約', trackFreeD: '基本診察料5,000ウォン事前決済・来院時に充当・ノーショー防止金3,000ウォン（予防接種・初回検診0ウォン）',
      trackPayK: 'トラック2・パッケージ事前決済', trackPayT: '健診・治療パッケージ', trackPayD: '全額を事前にお支払い・来院時の診療費全額に充当',
      selectLabel: '項目を選択',
      gFree: '一般診療の予約（基本診察料5,000ウォン事前決済）', gCheck: '健康診断', gInternal: '内科・膵炎', gSkin: '皮膚・耳・レーザー',
      priceLabel: 'お支払い金額', priceNote: '来院時の診療費全額に充当されます。',
      priceNoteFree: 'NAVER予約で基本診察料5,000ウォンを事前決済し、来院時の診療費から差し引きます。ノーショー防止金は一般・内科・皮膚科の診療が3,000ウォン、予防接種・譲渡後の初回検査が0ウォンで、当日のキャンセル・変更・不来院の場合は返金されません。',
      freePrice: '基本診察料5,000ウォン事前決済',
      m1k: '方法1', m1t: 'NAVER予約で受付・基本診察料5,000ウォン事前決済', m1d: 'NAVER予約で日時を選び、基本診察料5,000ウォンを事前決済すると予約が確定します。事前決済分は来院時の診療費から差し引かれます。一般・内科・皮膚科の診療はノーショー防止金3,000ウォン、予防接種・譲渡後の初回検査は0ウォンで、当日のキャンセル・変更・不来院の場合は返金されません。',
      m1btn: 'NAVER予約を開く',
      bankAmt: '振込金額', bankMemo: '振込メモ',
      m2k: '方法2', m2t: '医院口座へ直接お振込み（手数料0ウォン）',
      m2d: '下記口座へ金額をお振込みのうえ、予約内容をお送りください。振込名義は保護者さまのお名前でお願いします。',
      bank: 'NH農協銀行', holderLabel: '口座名義', holder: 'アン・ジョングン',
      copyAcct: '口座番号をコピー', copiedAcct: '口座番号をコピーしました。',
      m3k: '方法3', m3t: '予約確定のご連絡',
      m3d: '保護者さまのお名前とペットの情報を入力し、カカオトークで送るかお電話でお知らせください。予約を確定します。',
      fName: '保護者さまのお名前', fPet: 'ペットのお名前', fWeight: '体重(kg)', fDate: 'ご希望の日付', fTime: 'ご希望の時間',
      btnKakao: 'カカオトークで予約内容を送る', btnCall: '電話予約 +82-2-545-8952', btnCopyBooking: '予約内容をコピー',
      toastCopied: 'コピーしました。', toastBooking: '予約内容をコピーしました。カカオトークのチャンネルに貼り付けてください。',
      toastCopyFail: 'コピーできませんでした。長押しして手動でコピーしてください。',
      needFields: '保護者さまのお名前とペットのお名前をご入力ください。',
      legalTitle: '返金・変更とご案内',
      leg1: '予約はNAVER予約で受け付け、ご予約時に基本診察料5,000ウォンを事前決済していただきます。事前決済分は来院時の診療費から差し引かれます。',
      leg2: '健診・パッケージの事前決済は、来院時の診療費全額に充当されます。',
      leg3: '変更・キャンセルは来院1日前まで承ります。当日のキャンセル・変更、ご連絡なしの不来院の場合、ノーショー防止金（一般・内科・皮膚科の診療3,000ウォン、予防接種・譲渡後の初回検査0ウォン）は返金されません。パッケージ全額の事前決済は来院1日前まで全額返金・日程変更が可能です。',
      leg4: '本画面はオンライン診療ではなく、来院での健康診断・治療の事前予約です。',
      leg5: '表示金額は2026年12月時点の医院の定価です。ペットの状態により追加の検査・費用が必要な場合は、実施前にご案内します。',
      sumTitle: '【커비동물병원 事前予約】',
      lProduct: '項目', lGuardian: '保護者', lPet: 'ペット', lWhen: 'ご希望', lPay: 'お支払い',
      lPayBank: '医院口座へ事前決済', lPayNaver: 'NAVER予約での事前決済（基本診察料5,000ウォン・来院時に充当）', payVisit: '来院時にお支払い', none: '未入力',
      rowBtn: '事前予約', unit: 'ウォン'
    },
    zh: {
      btnBook: '预约与预付', btnFree: '申请预约', btnPay: '套餐预付',
      barTitle: '预约与预付说明',
      barDesc: 'NAVER预约共有两个项目：“普通诊疗”和“预防接种·领养后首次检查”。预约时需预支付基本诊疗费5,000韩元，来院时从诊疗费中扣除。爽约金为普通·内科·皮肤科诊疗3,000韩元，预防接种·领养后首次检查0韩元，当天取消或更改时不予退还。体检·治疗套餐也可全额预付。',
      barFreeTag: '预约受理', barFree: '普通诊疗 · 基本诊疗费5,000韩元预支付 · 爽约金3,000韩元（预防接种·首次检查0韩元）',
      barPayTag: '套餐预付', barPay: '体检·治疗套餐全额预付 · 来院前1天可全额退款·改期',
      barLegal: '本页面为到院体检·治疗预约，并非线上诊疗。标示金额为2026年12月医院定价。',
      eyebrow: 'Pre-reservation',
      title: '预约与预付申请',
      sub: '在NAVER预约中选择项目和日期时间，并预支付基本诊疗费5,000韩元即可确认预约。预支付金额在来院时从诊疗费中扣除。',
      close: '关闭',
      trackFreeK: '通道1 · 预约受理', trackFreeT: '普通诊疗 · 预防接种预约', trackFreeD: '基本诊疗费5,000韩元预支付 · 来院时扣除 · 爽约金3,000韩元（预防接种·首次检查0韩元）',
      trackPayK: '通道2 · 套餐预付', trackPayT: '体检 · 治疗套餐', trackPayD: '全额先支付 · 来院时全额抵扣诊疗费',
      selectLabel: '选择项目',
      gFree: '普通诊疗预约（基本诊疗费5,000韩元预支付）', gCheck: '健康体检', gInternal: '内科 · 胰腺炎', gSkin: '皮肤 · 耳 · 激光',
      priceLabel: '支付金额', priceNote: '来院时全额抵扣诊疗费。',
      priceNoteFree: '通过NAVER预约预支付基本诊疗费5,000韩元，来院时从诊疗费中扣除。爽约金为普通·内科·皮肤科诊疗3,000韩元，预防接种·领养后首次检查0韩元，当天取消、更改或未到院时不予退还。',
      freePrice: '基本诊疗费5,000韩元预支付',
      m1k: '方式1', m1t: 'NAVER预约受理 · 预支付基本诊疗费5,000韩元', m1d: '在NAVER预约中选择日期和时间并预支付基本诊疗费5,000韩元，预约即确认。预支付金额在来院时从诊疗费中扣除。普通·内科·皮肤科诊疗的爽约金为3,000韩元，预防接种·领养后首次检查为0韩元，当天取消、更改或未到院时不予退还。',
      m1btn: '打开NAVER预约',
      bankAmt: '转账金额', bankMemo: '转账备注',
      m2k: '方式2', m2t: '直接向医院账户预付（手续费0韩元）',
      m2d: '请将金额转入下方账户，并把预约内容发给我们。汇款人请填写监护人姓名。',
      bank: 'NH农协银行', holderLabel: '户名', holder: '安贞根',
      copyAcct: '复制账号', copiedAcct: '已复制账号。',
      m3k: '方式3', m3t: '发送预约确认信息',
      m3d: '填写监护人姓名和宠物信息，通过KakaoTalk发送或来电话告知，我们会为您确认预约。',
      fName: '监护人姓名', fPet: '宠物名字', fWeight: '体重(kg)', fDate: '希望日期', fTime: '希望时间',
      btnKakao: '通过KakaoTalk发送预约内容', btnCall: '电话预约 +82-2-545-8952', btnCopyBooking: '复制预约内容',
      toastCopied: '已复制。', toastBooking: '已复制预约内容。请粘贴到KakaoTalk频道。',
      toastCopyFail: '复制失败。请长按文字手动复制。',
      needFields: '请填写监护人姓名和宠物名字。',
      legalTitle: '退款 · 变更及说明',
      leg1: '预约通过NAVER预约受理，预约时预支付基本诊疗费5,000韩元。预支付金额在来院时从诊疗费中扣除。',
      leg2: '体检·套餐预付金额将在来院时全额抵扣诊疗费。',
      leg3: '变更、取消请于来院前1天之前办理；当天取消、当天变更或未到院时，爽约金（普通·内科·皮肤科诊疗3,000韩元，预防接种·领养后首次检查0韩元）不予退还。套餐全额预付可于来院前1天之前全额退款并改期。',
      leg4: '本页面不是线上诊疗，而是到院体检·治疗的事前预约。',
      leg5: '标示金额为2026年12月医院定价。如宠物状况需要追加检查或费用，我们会在实施前告知。',
      sumTitle: '【커비동물병원 预约】',
      lProduct: '项目', lGuardian: '监护人', lPet: '宠物', lWhen: '希望时间', lPay: '支付方式',
      lPayBank: '医院账户预付', lPayNaver: 'NAVER预约预支付（基本诊疗费5,000韩元，来院时扣除）', payVisit: '来院时支付', none: '未填写',
      rowBtn: '预约', unit: '韩元'
    },
    'zh-tw': {
      btnBook: '預約與預付', btnFree: '申請預約', btnPay: '套餐預付',
      barTitle: '預約與預付說明',
      barDesc: 'NAVER預約共有兩個項目：「一般診療」與「預防接種·領養後首次檢查」。預約時需預先支付基本診察費5,000韓元，來院時從診療費中扣除。爽約金為一般·內科·皮膚科診療3,000韓元，預防接種·領養後首次檢查0韓元，當天取消或更改時不予退還。健檢·治療套餐也可全額預付。',
      barFreeTag: '預約受理', barFree: '一般診療 · 基本診察費5,000韓元預先支付 · 爽約金3,000韓元（預防接種·首次檢查0韓元）',
      barPayTag: '套餐預付', barPay: '健檢·治療套餐全額預付 · 來院前1天可全額退款·改期',
      barLegal: '本頁面為到院健檢·治療預約，並非線上診療。標示金額為2026年12月醫院定價。',
      eyebrow: 'Pre-reservation',
      title: '預約與預付申請',
      sub: '在NAVER預約中選擇項目與日期時間，並預先支付基本診察費5,000韓元即可確認預約。預先支付金額於來院時從診療費中扣除。',
      close: '關閉',
      trackFreeK: '通道1 · 預約受理', trackFreeT: '一般診療 · 預防接種預約', trackFreeD: '基本診察費5,000韓元預先支付 · 來院時折抵 · 爽約金3,000韓元（預防接種·首次檢查0韓元）',
      trackPayK: '通道2 · 套餐預付', trackPayT: '健檢 · 治療套餐', trackPayD: '全額先支付 · 來院時全額折抵診療費',
      selectLabel: '選擇項目',
      gFree: '一般診療預約（基本診察費5,000韓元預先支付）', gCheck: '健康檢查', gInternal: '內科 · 胰臟炎', gSkin: '皮膚 · 耳 · 雷射',
      priceLabel: '支付金額', priceNote: '來院時全額折抵診療費。',
      priceNoteFree: '透過NAVER預約預先支付基本診察費5,000韓元，來院時從診療費中扣除。爽約金為一般·內科·皮膚科診療3,000韓元，預防接種·領養後首次檢查0韓元，當天取消、更改或未到院時不予退還。',
      freePrice: '基本診察費5,000韓元預先支付',
      m1k: '方式1', m1t: 'NAVER預約受理 · 預先支付基本診察費5,000韓元', m1d: '在NAVER預約中選擇日期與時間並預先支付基本診察費5,000韓元，預約即確認。預先支付金額於來院時從診療費中扣除。一般·內科·皮膚科診療的爽約金為3,000韓元，預防接種·領養後首次檢查為0韓元，當天取消、更改或未到院時不予退還。',
      m1btn: '開啟NAVER預約',
      bankAmt: '匯款金額', bankMemo: '匯款備註',
      m2k: '方式2', m2t: '直接向醫院帳戶預付（手續費0韓元）',
      m2d: '請將款項匯入下方帳戶，並把預約內容傳給我們。匯款人請填寫監護人姓名。',
      bank: 'NH農協銀行', holderLabel: '戶名', holder: '安貞根',
      copyAcct: '複製帳號', copiedAcct: '已複製帳號。',
      m3k: '方式3', m3t: '傳送預約確認資訊',
      m3d: '填寫監護人姓名與寵物資訊，透過KakaoTalk傳送或來電告知，我們會為您確認預約。',
      fName: '監護人姓名', fPet: '寵物名字', fWeight: '體重(kg)', fDate: '希望日期', fTime: '希望時間',
      btnKakao: '透過KakaoTalk傳送預約內容', btnCall: '電話預約 +82-2-545-8952', btnCopyBooking: '複製預約內容',
      toastCopied: '已複製。', toastBooking: '已複製預約內容。請貼到KakaoTalk頻道。',
      toastCopyFail: '複製失敗。請長按文字手動複製。',
      needFields: '請填寫監護人姓名與寵物名字。',
      legalTitle: '退款 · 變更及說明',
      leg1: '預約透過NAVER預約受理，預約時預先支付基本診察費5,000韓元。預先支付金額於來院時從診療費中扣除。',
      leg2: '健檢·套餐預付金額將於來院時全額折抵診療費。',
      leg3: '變更、取消請於來院前1天之前辦理；當天取消、當天變更或未到院時，爽約金（一般·內科·皮膚科診療3,000韓元，預防接種·領養後首次檢查0韓元）不予退還。套餐全額預付可於來院前1天之前全額退款並改期。',
      leg4: '本頁面不是線上診療，而是到院健檢·治療的事前預約。',
      leg5: '標示金額為2026年12月醫院定價。如寵物狀況需要追加檢查或費用，我們會在實施前告知。',
      sumTitle: '【커비동물병원 預約】',
      lProduct: '項目', lGuardian: '監護人', lPet: '寵物', lWhen: '希望時間', lPay: '支付方式',
      lPayBank: '醫院帳戶預付', lPayNaver: 'NAVER預約預先支付（基本診察費5,000韓元，來院時扣除）', payVisit: '來院時支付', none: '未填寫',
      rowBtn: '預約', unit: '韓元'
    },
    es: {
      btnBook: 'Reservar y pagar', btnFree: 'Solicitar reserva', btnPay: 'Prepagar un paquete',
      barTitle: 'Reserva anticipada y prepago',
      barDesc: 'NAVER Booking ofrece dos opciones: Consulta general y Vacunación · Primer chequeo tras la adopción. Al reservar se prepaga la tarifa básica de consulta de 5.000 wones, que se descuenta de la factura de la visita. La penalización por no presentación es de 3.000 wones en consulta general, medicina interna y dermatología, y de 0 wones en vacunación y primer chequeo tras la adopción; no se reembolsa si se cancela o cambia el mismo día. Los paquetes de chequeo y tratamiento también se pueden prepagar en su totalidad.',
      barFreeTag: 'Solicitud', barFree: 'Consulta general · tarifa básica de 5.000 wones prepagada · penalización de 3.000 wones (0 wones en vacunación / primer chequeo)',
      barPayTag: 'Prepago del paquete', barPay: 'Paquete completo prepagado · reembolso íntegro o cambio de fecha hasta 1 día antes',
      barLegal: 'No es telemedicina: es una reserva para un chequeo o tratamiento presencial en la clínica. Precios de la clínica a diciembre de 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Solicitud de reserva y prepago',
      sub: 'Elija la opción y la fecha en NAVER Booking; la tarifa básica de consulta de 5.000 wones se prepaga al reservar y se descuenta de la factura de la visita.',
      close: 'Cerrar',
      trackFreeK: 'Vía 1 · Solicitud', trackFreeT: 'Reserva de consulta general · vacunación', trackFreeD: 'Tarifa básica de 5.000 wones prepagada · se descuenta en la visita · penalización de 3.000 wones (0 wones vacunación / primer chequeo)',
      trackPayK: 'Vía 2 · Prepago del paquete', trackPayT: 'Paquete de chequeo y tratamiento', trackPayD: 'Pagado por adelantado en su totalidad · descontado íntegro de la factura',
      selectLabel: 'Elija un concepto',
      gFree: 'Reserva de consulta general (tarifa básica de 5.000 wones prepagada)', gCheck: 'Chequeo de salud', gInternal: 'Medicina interna · pancreatitis', gSkin: 'Piel · oídos · láser',
      priceLabel: 'Importe', priceNote: 'Se descuenta completo de la factura de la visita.',
      priceNoteFree: 'La tarifa básica de consulta de 5.000 wones se prepaga mediante NAVER Booking y se descuenta de la factura de la visita. La penalización es de 3.000 wones en consulta general, medicina interna y dermatología, y de 0 wones en vacunación y primer chequeo tras la adopción; no se reembolsa si se cancela, cambia o no se presenta el mismo día.',
      freePrice: 'Tarifa básica de 5.000 wones prepagada',
      m1k: 'Opción 1', m1t: 'Reserva en NAVER Booking · tarifa básica de 5.000 wones prepagada', m1d: 'Elija fecha y hora en NAVER Booking y prepague la tarifa básica de consulta de 5.000 wones; la reserva queda confirmada y el importe se descuenta de la factura de la visita. La penalización por no presentación es de 3.000 wones en consulta general, medicina interna y dermatología, y de 0 wones en vacunación y primer chequeo tras la adopción; no se reembolsa si se cancela, cambia o no se presenta el mismo día.',
      m1btn: 'Abrir la reserva de NAVER',
      bankAmt: 'Importe a transferir', bankMemo: 'Concepto de la transferencia',
      m2k: 'Opción 2', m2t: 'Pago directo a la cuenta de la clínica (sin comisión)',
      m2d: 'Transfiera el importe a la cuenta de abajo y envíenos los datos de la reserva. Indique el nombre del tutor como remitente.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Titular', holder: 'Ahn Jeonggeun',
      copyAcct: 'Copiar número de cuenta', copiedAcct: 'Número de cuenta copiado.',
      m3k: 'Opción 3', m3t: 'Enviar los datos de la reserva',
      m3d: 'Escriba su nombre y los datos de su mascota, y envíelos por KakaoTalk o llámenos para confirmar la reserva.',
      fName: 'Nombre del tutor', fPet: 'Nombre de la mascota', fWeight: 'Peso (kg)', fDate: 'Fecha deseada', fTime: 'Hora deseada',
      btnKakao: 'Enviar los datos por KakaoTalk', btnCall: 'Llamar +82-2-545-8952', btnCopyBooking: 'Copiar los datos',
      toastCopied: 'Copiado.', toastBooking: 'Datos copiados. Péguelos en el canal de KakaoTalk.',
      toastCopyFail: 'No se pudo copiar. Mantenga pulsado el texto para copiarlo manualmente.',
      needFields: 'Escriba el nombre del tutor y el de la mascota.',
      legalTitle: 'Reembolsos, cambios y avisos',
      leg1: 'La reserva se realiza por NAVER Booking, con la tarifa básica de consulta de 5.000 wones prepagada al reservar. El importe prepagado se descuenta de la factura de la visita.',
      leg2: 'El paquete de chequeo o tratamiento prepagado se descuenta completo de la factura de la visita.',
      leg3: 'Los cambios y cancelaciones se aceptan hasta 1 día antes de la visita; la cancelación o el cambio el mismo día, o la ausencia, no reembolsan la penalización por no presentación (3.000 wones en consulta general, medicina interna y dermatología; 0 wones en vacunación y primer chequeo tras la adopción). Un paquete prepagado se reembolsa íntegramente o se cambia de fecha hasta 1 día antes.',
      leg4: 'No es telemedicina; es una reserva previa para un chequeo o tratamiento en la clínica.',
      leg5: 'Los precios son las tarifas de la clínica a diciembre de 2026. Si el estado de la mascota requiere pruebas o costes adicionales, se lo indicamos antes de realizarlos.',
      sumTitle: '[Kerby Animal Hospital · reserva]',
      lProduct: 'Concepto', lGuardian: 'Tutor', lPet: 'Mascota', lWhen: 'Preferencia', lPay: 'Pago',
      lPayBank: 'Prepago a la cuenta de la clínica', lPayNaver: 'Prepago por NAVER Booking (tarifa básica de 5.000 wones, se descuenta en la visita)', payVisit: 'se paga en la clínica', none: 'sin indicar',
      rowBtn: 'Reservar', unit: 'wones'
    },
    fr: {
      btnBook: 'Réserver et payer', btnFree: 'Demander une réservation', btnPay: 'Prépayez un forfait',
      barTitle: 'Réservation et prépaiement',
      barDesc: 'NAVER Booking propose deux prestations : Consultation générale et Vaccination · Premier bilan après adoption. Au moment de la réservation, la consultation de base de 5 000 wons est prépayée et déduite de la facture de la visite. La pénalité de non-présentation est de 3 000 wons en consultation générale, médecine interne et dermatologie, et de 0 won en vaccination et premier bilan après adoption ; elle n\'est pas remboursée en cas d\'annulation ou de modification le jour même. Les forfaits bilan et traitement peuvent aussi être réglés en totalité à l\'avance.',
      barFreeTag: 'Demande', barFree: 'Consultation générale · consultation de base de 5 000 wons prépayée · pénalité de 3 000 wons (0 won vaccination / premier bilan)',
      barPayTag: 'Forfait prépayé', barPay: 'Forfait complet prépayé · remboursement intégral ou report jusqu\'à 1 jour avant',
      barLegal: 'Il ne s\'agit pas de téléconsultation, mais d\'une réservation pour un examen ou un traitement à la clinique. Tarifs de la clinique en décembre 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Demande de réservation et de prépaiement',
      sub: 'Choisissez la prestation et la date sur NAVER Booking ; la consultation de base de 5 000 wons est prépayée à la réservation et déduite de la facture de la visite.',
      close: 'Fermer',
      trackFreeK: 'Volet 1 · Demande', trackFreeT: 'Réservation consultation générale · vaccination', trackFreeD: 'Consultation de base de 5 000 wons prépayée · déduite lors de la visite · pénalité de 3 000 wons (0 won vaccination / premier bilan)',
      trackPayK: 'Volet 2 · Forfait prépayé', trackPayT: 'Forfait bilan et traitement', trackPayD: 'Payé d\'avance en totalité · déduit en totalité de la facture',
      selectLabel: 'Choisir une prestation',
      gFree: 'Réservation de consultation générale (consultation de base de 5 000 wons prépayée)', gCheck: 'Bilan de santé', gInternal: 'Médecine interne · pancréatite', gSkin: 'Peau · oreilles · laser',
      priceLabel: 'Montant', priceNote: 'Déduit en totalité de la facture de la visite.',
      priceNoteFree: 'La consultation de base de 5 000 wons est prépayée via NAVER Booking et déduite de la facture de la visite. La pénalité de non-présentation est de 3 000 wons en consultation générale, médecine interne et dermatologie, et de 0 won en vaccination et premier bilan après adoption ; elle n\'est pas remboursée en cas d\'annulation, de modification ou d\'absence le jour même.',
      freePrice: 'Consultation de base de 5 000 wons prépayée',
      m1k: 'Option 1', m1t: 'Réserver sur NAVER Booking · consultation de base de 5 000 wons prépayée', m1d: 'Choisissez la date et l\'heure sur NAVER Booking et prépayez la consultation de base de 5 000 wons ; la réservation est confirmée et le montant est déduit de la facture de la visite. La pénalité de non-présentation est de 3 000 wons en consultation générale, médecine interne et dermatologie, et de 0 won en vaccination et premier bilan après adoption ; elle n\'est pas remboursée en cas d\'annulation, de modification ou d\'absence le jour même.',
      m1btn: 'Ouvrir la réservation NAVER',
      bankAmt: 'Montant à virer', bankMemo: 'Libellé du virement',
      m2k: 'Option 2', m2t: 'Paiement direct sur le compte de la clinique (sans frais)',
      m2d: 'Virez le montant sur le compte ci-dessous et envoyez-nous les détails de la réservation. Indiquez le nom du propriétaire comme donneur d\'ordre.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Titulaire', holder: 'Ahn Jeonggeun',
      copyAcct: 'Copier le numéro de compte', copiedAcct: 'Numéro de compte copié.',
      m3k: 'Option 3', m3t: 'Envoyer les détails de la réservation',
      m3d: 'Indiquez votre nom et les informations de votre animal, puis envoyez-les par KakaoTalk ou appelez-nous pour confirmer la réservation.',
      fName: 'Nom du propriétaire', fPet: 'Nom de l\'animal', fWeight: 'Poids (kg)', fDate: 'Date souhaitée', fTime: 'Heure souhaitée',
      btnKakao: 'Envoyer les détails par KakaoTalk', btnCall: 'Appeler le +82-2-545-8952', btnCopyBooking: 'Copier les détails',
      toastCopied: 'Copié.', toastBooking: 'Détails copiés. Collez-les dans le canal KakaoTalk.',
      toastCopyFail: 'Copie impossible. Appuyez longuement sur le texte pour le copier.',
      needFields: 'Indiquez le nom du propriétaire et celui de l\'animal.',
      legalTitle: 'Remboursement, modification et informations',
      leg1: 'La réservation se fait via NAVER Booking, avec la consultation de base de 5 000 wons prépayée à la réservation. Le montant prépayé est déduit de la facture de la visite.',
      leg2: 'Le forfait de bilan ou de traitement prépayé est déduit en totalité de la facture de la visite.',
      leg3: 'Modifications et annulations jusqu\'à 1 jour avant la visite ; une annulation ou un changement le jour même, ou une absence, ne donne pas lieu au remboursement de la pénalité de non-présentation (3 000 wons en consultation générale, médecine interne et dermatologie ; 0 won en vaccination et premier bilan après adoption). Un forfait prépayé est remboursé intégralement ou reporté jusqu\'à 1 jour avant.',
      leg4: 'Ce n\'est pas une téléconsultation, mais une réservation préalable pour un examen ou un traitement à la clinique.',
      leg5: 'Les prix sont ceux de la clinique en décembre 2026. Si l\'état de l\'animal nécessite des examens ou des frais supplémentaires, nous vous le signalons avant de les réaliser.',
      sumTitle: '[Kerby Animal Hospital · réservation]',
      lProduct: 'Prestation', lGuardian: 'Propriétaire', lPet: 'Animal', lWhen: 'Souhait', lPay: 'Paiement',
      lPayBank: 'Prépaiement sur le compte de la clinique', lPayNaver: 'Prépaiement NAVER Booking (consultation de base de 5 000 wons, déduite lors de la visite)', payVisit: 'réglé sur place', none: 'non renseigné',
      rowBtn: 'Réserver', unit: 'wons'
    },
    ru: {
      btnBook: 'Запись и оплата', btnFree: 'Оставить заявку', btnPay: 'Предоплата пакета',
      barTitle: 'Предварительная запись и предоплата',
      barDesc: 'В NAVER Booking два варианта: «Общий приём» и «Вакцинация · Первичный осмотр после пристройства». При записи предоплачивается базовый приём 5 000 вон, эта сумма вычитается из счёта за визит. Плата за неявку — 3 000 вон на общем приёме, приёме терапевта и дерматолога и 0 вон на вакцинации и первичном осмотре после пристройства; при отмене или изменении в день визита она не возвращается. Пакеты обследования и лечения можно также оплатить полностью заранее.',
      barFreeTag: 'Заявка', barFree: 'Общий приём · базовый приём 5 000 вон предоплата · плата за неявку 3 000 вон (вакцинация / первичный осмотр — 0 вон)',
      barPayTag: 'Предоплата пакета', barPay: 'Пакет оплачен полностью заранее · полный возврат или перенос до 1 дня',
      barLegal: 'Это не телемедицина, а предварительная запись на обследование или лечение в клинике. Цены — тарифы клиники на декабрь 2026 года.',
      eyebrow: 'Pre-reservation',
      title: 'Заявка на запись и предоплату',
      sub: 'Выберите вариант и дату в NAVER Booking; базовый приём 5 000 вон предоплачивается при записи и вычитается из счёта за визит.',
      close: 'Закрыть',
      trackFreeK: 'Вариант 1 · Заявка', trackFreeT: 'Запись на общий приём · вакцинацию', trackFreeD: 'Базовый приём 5 000 вон предоплата · вычитается при визите · плата за неявку 3 000 вон (вакцинация / первичный осмотр — 0 вон)',
      trackPayK: 'Вариант 2 · Предоплата пакета', trackPayT: 'Пакет обследования и лечения', trackPayD: 'Оплачено полностью заранее · вычитается из счёта целиком',
      selectLabel: 'Выберите услугу',
      gFree: 'Запись на общий приём (базовый приём 5 000 вон предоплата)', gCheck: 'Обследование', gInternal: 'Терапия · панкреатит', gSkin: 'Кожа · уши · лазер',
      priceLabel: 'Сумма', priceNote: 'Полностью вычитается из счёта за визит.',
      priceNoteFree: 'Базовый приём 5 000 вон предоплачивается через NAVER Booking и вычитается из счёта за визит. Плата за неявку — 3 000 вон на общем приёме, приёме терапевта и дерматолога и 0 вон на вакцинации и первичном осмотре после пристройства; при отмене, изменении или неявке в день визита она не возвращается.',
      freePrice: 'Базовый приём 5 000 вон предоплата',
      m1k: 'Способ 1', m1t: 'Запись через NAVER Booking · предоплата базового приёма 5 000 вон', m1d: 'Выберите дату и время в NAVER Booking и предоплатите базовый приём 5 000 вон — запись подтверждается, а сумма вычитается из счёта за визит. Плата за неявку — 3 000 вон на общем приёме, приёме терапевта и дерматолога и 0 вон на вакцинации и первичном осмотре после пристройства; при отмене, изменении или неявке в день визита она не возвращается.',
      m1btn: 'Открыть запись NAVER',
      bankAmt: 'Сумма перевода', bankMemo: 'Назначение платежа',
      m2k: 'Способ 2', m2t: 'Оплата напрямую на счёт клиники (без комиссии)',
      m2d: 'Переведите сумму на счёт ниже и пришлите нам данные записи. В назначении платежа укажите имя владельца.',
      bank: 'NH Nonghyup Bank (농협은행)', holderLabel: 'Владелец счёта', holder: 'Ан Джонгын',
      copyAcct: 'Скопировать номер счёта', copiedAcct: 'Номер счёта скопирован.',
      m3k: 'Способ 3', m3t: 'Отправить данные записи',
      m3d: 'Укажите своё имя и данные питомца, отправьте их в KakaoTalk или позвоните нам для подтверждения записи.',
      fName: 'Имя владельца', fPet: 'Кличка питомца', fWeight: 'Вес (кг)', fDate: 'Желаемая дата', fTime: 'Желаемое время',
      btnKakao: 'Отправить данные в KakaoTalk', btnCall: 'Позвонить +82-2-545-8952', btnCopyBooking: 'Скопировать данные',
      toastCopied: 'Скопировано.', toastBooking: 'Данные записи скопированы. Вставьте их в канал KakaoTalk.',
      toastCopyFail: 'Не удалось скопировать. Нажмите и удерживайте текст, чтобы скопировать вручную.',
      needFields: 'Укажите имя владельца и кличку питомца.',
      legalTitle: 'Возврат, изменения и примечания',
      leg1: 'Запись ведётся через NAVER Booking, при записи предоплачивается базовый приём 5 000 вон. Предоплаченная сумма вычитается из счёта за визит.',
      leg2: 'Предоплата пакета обследования или лечения полностью вычитается из счёта за визит.',
      leg3: 'Изменение и отмена — не позднее чем за 1 день до визита; при отмене или изменении в день визита и при неявке плата за неявку не возвращается (3 000 вон на общем приёме, приёме терапевта и дерматолога; 0 вон на вакцинации и первичном осмотре после пристройства). Пакет, оплаченный полностью, возвращается в полном объёме или переносится не позднее чем за 1 день до визита.',
      leg4: 'Это не телемедицина, а предварительная запись на обследование или лечение в клинике.',
      leg5: 'Цены — стандартные тарифы клиники на декабрь 2026 года. Если состояние питомца требует дополнительных исследований или расходов, мы сообщаем об этом до их проведения.',
      sumTitle: '[Kerby Animal Hospital · запись]',
      lProduct: 'Услуга', lGuardian: 'Владелец', lPet: 'Питомец', lWhen: 'Пожелание', lPay: 'Оплата',
      lPayBank: 'Предоплата на счёт клиники', lPayNaver: 'Предоплата через NAVER Booking (базовый приём 5 000 вон, вычитается при визите)', payVisit: 'оплата в клинике', none: 'не указано',
      rowBtn: 'Запись', unit: 'вон'
    },
    vi: {
      btnBook: 'Đặt trước & thanh toán', btnFree: 'Gửi yêu cầu đặt lịch', btnPay: 'Trả trước gói dịch vụ',
      barTitle: 'Đặt lịch trước và trả trước',
      barDesc: 'NAVER Booking có hai dịch vụ: Khám tổng quát và Tiêm phòng · Khám lần đầu sau nhận nuôi. Khi đặt lịch, phí khám cơ bản 5.000 won được thanh toán trước và trừ vào hoá đơn khi đến khám. Phí vắng mặt là 3.000 won cho khám tổng quát, nội khoa và da liễu, và 0 won cho tiêm phòng và khám lần đầu sau nhận nuôi; không được hoàn nếu huỷ hoặc đổi trong ngày. Gói khám và điều trị cũng có thể trả trước toàn bộ.',
      barFreeTag: 'Nhận yêu cầu', barFree: 'Khám tổng quát · phí khám cơ bản 5.000 won trả trước · phí vắng mặt 3.000 won (tiêm phòng / khám lần đầu 0 won)',
      barPayTag: 'Trả trước gói', barPay: 'Gói khám/điều trị trả trước toàn bộ · hoàn toàn bộ hoặc đổi lịch đến 1 ngày trước',
      barLegal: 'Đây không phải khám trực tuyến mà là đặt lịch khám/điều trị tại phòng khám. Giá niêm yết của phòng khám tại tháng 12 năm 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Đăng ký đặt lịch và trả trước',
      sub: 'Chọn dịch vụ và ngày giờ trên NAVER Booking; phí khám cơ bản 5.000 won được trả trước khi đặt lịch và trừ vào hoá đơn khi đến khám.',
      close: 'Đóng',
      trackFreeK: 'Nhóm 1 · Nhận yêu cầu', trackFreeT: 'Đặt lịch khám tổng quát · tiêm phòng', trackFreeD: 'Phí khám cơ bản 5.000 won trả trước · trừ khi đến khám · phí vắng mặt 3.000 won (tiêm phòng / khám lần đầu 0 won)',
      trackPayK: 'Nhóm 2 · Trả trước gói', trackPayT: 'Gói khám và điều trị', trackPayD: 'Trả toàn bộ trước · trừ toàn bộ vào hoá đơn khi đến khám',
      selectLabel: 'Chọn dịch vụ',
      gFree: 'Đặt lịch khám tổng quát (phí khám cơ bản 5.000 won trả trước)', gCheck: 'Khám sức khoẻ', gInternal: 'Nội khoa · viêm tuỵ', gSkin: 'Da · tai · laser',
      priceLabel: 'Số tiền', priceNote: 'Được trừ toàn bộ vào hoá đơn khi đến khám.',
      priceNoteFree: 'Phí khám cơ bản 5.000 won được trả trước qua NAVER Booking và trừ vào hoá đơn khi đến khám. Phí vắng mặt là 3.000 won cho khám tổng quát, nội khoa và da liễu, và 0 won cho tiêm phòng và khám lần đầu sau nhận nuôi; không được hoàn nếu huỷ, đổi hoặc vắng mặt trong ngày.',
      freePrice: 'Phí khám cơ bản 5.000 won trả trước',
      m1k: 'Cách 1', m1t: 'Đặt lịch qua NAVER Booking · trả trước phí khám cơ bản 5.000 won', m1d: 'Chọn ngày và giờ trên NAVER Booking và trả trước phí khám cơ bản 5.000 won; lịch hẹn được xác nhận và số tiền được trừ vào hoá đơn khi đến khám. Phí vắng mặt là 3.000 won cho khám tổng quát, nội khoa và da liễu, và 0 won cho tiêm phòng và khám lần đầu sau nhận nuôi; không được hoàn nếu huỷ, đổi hoặc vắng mặt trong ngày.',
      m1btn: 'Mở đặt lịch NAVER',
      bankAmt: 'Số tiền chuyển khoản', bankMemo: 'Nội dung chuyển khoản',
      m2k: 'Cách 2', m2t: 'Trả trực tiếp vào tài khoản phòng khám (không phí)',
      m2d: 'Chuyển số tiền vào tài khoản bên dưới và gửi cho chúng tôi nội dung đặt lịch. Vui lòng ghi tên người giám hộ là người chuyển tiền.',
      bank: 'Ngân hàng NH Nonghyup', holderLabel: 'Chủ tài khoản', holder: 'Ahn Jeonggeun',
      copyAcct: 'Sao chép số tài khoản', copiedAcct: 'Đã sao chép số tài khoản.',
      m3k: 'Cách 3', m3t: 'Gửi nội dung xác nhận đặt lịch',
      m3d: 'Điền tên người giám hộ và thông tin thú cưng rồi gửi qua KakaoTalk hoặc gọi điện để xác nhận đặt lịch.',
      fName: 'Tên người giám hộ', fPet: 'Tên thú cưng', fWeight: 'Cân nặng (kg)', fDate: 'Ngày mong muốn', fTime: 'Giờ mong muốn',
      btnKakao: 'Gửi nội dung qua KakaoTalk', btnCall: 'Gọi +82-2-545-8952', btnCopyBooking: 'Sao chép nội dung đặt lịch',
      toastCopied: 'Đã sao chép.', toastBooking: 'Đã sao chép nội dung đặt lịch. Hãy dán vào kênh KakaoTalk.',
      toastCopyFail: 'Không sao chép được. Hãy nhấn giữ văn bản để sao chép thủ công.',
      needFields: 'Vui lòng nhập tên người giám hộ và tên thú cưng.',
      legalTitle: 'Hoàn tiền, thay đổi và lưu ý',
      leg1: 'Đặt lịch qua NAVER Booking, trả trước phí khám cơ bản 5.000 won khi đặt. Số tiền trả trước được trừ vào hoá đơn khi đến khám.',
      leg2: 'Gói khám hoặc điều trị trả trước được trừ toàn bộ vào hoá đơn khi đến khám.',
      leg3: 'Thay đổi và huỷ lịch được chấp nhận đến 1 ngày trước khi đến khám; huỷ hoặc đổi trong ngày và vắng mặt sẽ không được hoàn phí vắng mặt (3.000 won cho khám tổng quát, nội khoa và da liễu; 0 won cho tiêm phòng và khám lần đầu sau nhận nuôi). Gói trả trước toàn bộ được hoàn toàn bộ hoặc đổi lịch đến 1 ngày trước.',
      leg4: 'Đây không phải khám trực tuyến mà là đặt lịch trước để khám hoặc điều trị tại phòng khám.',
      leg5: 'Giá hiển thị là giá niêm yết của phòng khám tại tháng 12 năm 2026. Nếu tình trạng thú cưng cần thêm xét nghiệm hoặc chi phí, chúng tôi thông báo trước khi thực hiện.',
      sumTitle: '[Kerby Animal Hospital · đặt lịch]',
      lProduct: 'Dịch vụ', lGuardian: 'Người giám hộ', lPet: 'Thú cưng', lWhen: 'Mong muốn', lPay: 'Thanh toán',
      lPayBank: 'Trả trước vào tài khoản phòng khám', lPayNaver: 'Trả trước qua NAVER Booking (phí khám cơ bản 5.000 won, trừ khi đến khám)', payVisit: 'trả tại phòng khám', none: 'chưa điền',
      rowBtn: 'Đặt trước', unit: 'won'
    },
    th: {
      btnBook: 'จองและชำระเงิน', btnFree: 'ส่งคำขอจอง', btnPay: 'ชำระแพ็กเกจล่วงหน้า',
      barTitle: 'การจองล่วงหน้า · การชำระล่วงหน้า',
      barDesc: 'NAVER Booking มี 2 รายการ คือ ตรวจรักษาทั่วไป และ วัคซีน · ตรวจครั้งแรกหลังรับเลี้ยง เมื่อจองจะชำระค่าตรวจพื้นฐาน 5,000 วอนล่วงหน้า และหักจากค่าบริการเมื่อเข้ารับบริการ ค่าปรับไม่มาตามนัดเป็น 3,000 วอนสำหรับตรวจทั่วไป อายุรกรรม และผิวหนัง และ 0 วอนสำหรับวัคซีนและตรวจครั้งแรกหลังรับเลี้ยง ไม่คืนเงินหากยกเลิกหรือเปลี่ยนในวันเดียวกัน แพ็กเกจตรวจสุขภาพและการรักษาสามารถชำระล่วงหน้าเต็มจำนวนได้เช่นกัน',
      barFreeTag: 'รับคำขอจอง', barFree: 'ตรวจทั่วไป · ค่าตรวจพื้นฐาน 5,000 วอนชำระล่วงหน้า · ค่าปรับไม่มาตามนัด 3,000 วอน (วัคซีน / ตรวจครั้งแรก 0 วอน)',
      barPayTag: 'ชำระแพ็กเกจล่วงหน้า', barPay: 'แพ็กเกจตรวจรักษาเต็มจำนวน · คืนเงินเต็มจำนวนหรือเลื่อนนัดได้จนถึง 1 วันก่อน',
      barLegal: 'นี่คือการนัดหมายเพื่อเข้ารับการตรวจหรือรักษาที่คลินิก ไม่ใช่การรักษาทางไกล ราคาที่แสดงเป็นราคาปกติของคลินิก ณ เดือนธันวาคม 2026',
      eyebrow: 'Pre-reservation',
      title: 'จองล่วงหน้า · ชำระล่วงหน้า',
      sub: 'เลือกบริการและวันเวลาผ่าน NAVER Booking ค่าตรวจพื้นฐาน 5,000 วอนจะชำระล่วงหน้าเมื่อจอง และหักจากค่าบริการเมื่อเข้ารับบริการ',
      close: 'ปิด',
      trackFreeK: 'ช่องทาง 1 · รับคำขอจอง', trackFreeT: 'จองตรวจทั่วไป · วัคซีน', trackFreeD: 'ค่าตรวจพื้นฐาน 5,000 วอนชำระล่วงหน้า · หักเมื่อเข้ารับบริการ · ค่าปรับไม่มาตามนัด 3,000 วอน (วัคซีน / ตรวจครั้งแรก 0 วอน)',
      trackPayK: 'ช่องทาง 2 · ชำระแพ็กเกจล่วงหน้า', trackPayT: 'แพ็กเกจตรวจ · รักษา', trackPayD: 'ชำระล่วงหน้าเต็มจำนวน · หักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      selectLabel: 'เลือกสินค้า',
      gFree: 'จองตรวจทั่วไป (ค่าตรวจพื้นฐาน 5,000 วอนชำระล่วงหน้า)', gCheck: 'ตรวจสุขภาพ', gInternal: 'อายุรกรรม · ตับอ่อนอักเสบ', gSkin: 'ผิวหนัง · หู · เลเซอร์',
      priceLabel: 'ยอดชำระ', priceNote: 'หักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      priceNoteFree: 'ชำระค่าตรวจพื้นฐาน 5,000 วอนล่วงหน้าผ่าน NAVER Booking และหักจากค่าบริการเมื่อเข้ารับบริการ ค่าปรับไม่มาตามนัดเป็น 3,000 วอนสำหรับตรวจทั่วไป อายุรกรรม และผิวหนัง และ 0 วอนสำหรับวัคซีนและตรวจครั้งแรกหลังรับเลี้ยง ไม่คืนเงินหากยกเลิก เปลี่ยน หรือไม่มาตามนัดในวันเดียวกัน',
      freePrice: 'ค่าตรวจพื้นฐาน 5,000 วอนชำระล่วงหน้า',
      m1k: 'วิธีที่ 1', m1t: 'จองผ่าน NAVER Booking · ชำระค่าตรวจพื้นฐาน 5,000 วอนล่วงหน้า', m1d: 'เลือกวันและเวลาผ่าน NAVER Booking และชำระค่าตรวจพื้นฐาน 5,000 วอนล่วงหน้า การจองจะได้รับการยืนยันและยอดนี้จะถูกหักจากค่าบริการเมื่อเข้ารับบริการ ค่าปรับไม่มาตามนัดเป็น 3,000 วอนสำหรับตรวจทั่วไป อายุรกรรม และผิวหนัง และ 0 วอนสำหรับวัคซีนและตรวจครั้งแรกหลังรับเลี้ยง ไม่คืนเงินหากยกเลิก เปลี่ยน หรือไม่มาตามนัดในวันเดียวกัน',
      m1btn: 'ไปที่ NAVER Booking',
      bankAmt: 'ยอดโอน', bankMemo: 'บันทึกการโอน',
      m2k: 'วิธีที่ 2', m2t: 'ชำระล่วงหน้าทางบัญชีคลินิก (ไม่มีค่าธรรมเนียม)',
      m2d: 'โอนยอดสินค้าเข้าบัญชีด้านล่างและส่งรายละเอียดการจองมาให้เรา โปรดใช้ชื่อผู้ปกครองเป็นชื่อผู้โอน',
      bank: 'ธนาคาร NH Nonghyup', holderLabel: 'ชื่อบัญชี', holder: 'อัน จองกึน',
      copyAcct: 'คัดลอกเลขบัญชี', copiedAcct: 'คัดลอกเลขบัญชีแล้ว',
      m3k: 'วิธีที่ 3', m3t: 'ส่งรายละเอียดการจอง',
      m3d: 'กรอกชื่อผู้ปกครองและข้อมูลของสัตว์ แล้วส่งทาง KakaoTalk หรือโทรหาเราเพื่อยืนยันการจอง',
      fName: 'ชื่อผู้ปกครอง', fPet: 'ชื่อสัตว์เลี้ยง', fWeight: 'น้ำหนัก (กก.)', fDate: 'วันที่ต้องการ', fTime: 'เวลาที่ต้องการ',
      btnKakao: 'ส่งรายละเอียดการจองทาง KakaoTalk', btnCall: 'โทร 02-545-8952', btnCopyBooking: 'คัดลอกรายละเอียดการจอง',
      toastCopied: 'คัดลอกแล้ว', toastBooking: 'คัดลอกรายละเอียดการจองแล้ว วางในช่อง KakaoTalk ได้เลย',
      toastCopyFail: 'คัดลอกไม่สำเร็จ โปรดกดข้อความค้างไว้เพื่อคัดลอกเอง',
      needFields: 'โปรดกรอกชื่อผู้ปกครองและชื่อสัตว์เลี้ยง',
      legalTitle: 'การคืนเงิน · การเลื่อนนัด และข้อควรทราบ',
      leg1: 'การจองทำผ่าน NAVER Booking และชำระค่าตรวจพื้นฐาน 5,000 วอนล่วงหน้าเมื่อจอง ยอดที่ชำระล่วงหน้าจะถูกหักจากค่าบริการเมื่อเข้ารับบริการ',
      leg2: 'แพ็กเกจตรวจสุขภาพ · รักษาที่ชำระล่วงหน้าจะหักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      leg3: 'เปลี่ยนหรือยกเลิกได้จนถึง 1 วันก่อนเข้ารับบริการ การยกเลิกหรือเปลี่ยนในวันเดียวกันและการไม่มาตามนัดจะไม่คืนค่าปรับไม่มาตามนัด (ตรวจทั่วไป อายุรกรรม และผิวหนัง 3,000 วอน, วัคซีนและตรวจครั้งแรกหลังรับเลี้ยง 0 วอน) แพ็กเกจที่ชำระเต็มจำนวนล่วงหน้าคืนเงินเต็มจำนวนหรือเลื่อนนัดได้จนถึง 1 วันก่อน',
      leg4: 'นี่ไม่ใช่การรักษาทางไกล แต่เป็นการจองล่วงหน้าเพื่อเข้ารับการตรวจ · รักษาที่คลินิก',
      leg5: 'ราคาที่แสดงเป็นราคาปกติของคลินิก ณ เดือนธันวาคม 2026 หากสภาพของสัตว์ต้องตรวจหรือมีค่าใช้จ่ายเพิ่ม เราแจ้งก่อนดำเนินการ',
      sumTitle: '[Kerby Animal Hospital · จองล่วงหน้า]',
      lProduct: 'สินค้า', lGuardian: 'ผู้ปกครอง', lPet: 'สัตว์เลี้ยง', lWhen: 'วันเวลา', lPay: 'การชำระ',
      lPayBank: 'ชำระล่วงหน้าทางบัญชีคลินิก', lPayNaver: 'ชำระล่วงหน้าผ่าน NAVER Booking (ค่าตรวจพื้นฐาน 5,000 วอน หักเมื่อเข้ารับบริการ)', payVisit: 'ชำระเมื่อเข้ารับบริการ', none: 'ยังไม่กรอก',
      rowBtn: 'Попередній запис', unit: 'KRW'
    },
    uk: {
      btnBook: 'Записатися · оплатити', btnFree: 'Подати заявку на запис', btnPay: 'Сплатити пакет наперед',
      barTitle: 'Попередній запис і передоплата',
      barDesc: 'У NAVER Booking є два пункти: загальний візит та вакцинація · перший огляд після адопції. Базовий прийом 5 000 KRW сплачується наперед під час запису й вираховується з рахунку візиту. Плата за неявку — 3 000 KRW для загальних, терапевтичних і дерматологічних візитів та 0 KRW для вакцинації й першого огляду після адопції; при скасуванні або зміні того самого дня вона не повертається. Пакети обстеження й лікування також можна сплатити повністю наперед.',
      barFreeTag: 'Запис', barFree: 'Загальний візит · прийом 5 000 KRW сплачено наперед · плата за неявку 3 000 KRW (0 KRW вакцинація / перший огляд)',
      barPayTag: 'Передоплата пакета', barPay: 'Пакет обстеження/лікування повністю · повне повернення або перенесення до 1 дня до візиту',
      barLegal: 'Це запис на огляд або лікування в клініці, а не телемедицина. Ціни — стандарт клініки станом на грудень 2026 року.',
      eyebrow: 'Попередній запис',
      title: 'Попередній запис і передоплата',
      sub: 'Виберіть послугу й дату в NAVER Booking; базовий прийом 5 000 KRW сплачується наперед під час запису й вираховується з рахунку візиту.',
      close: 'Закрити',
      trackFreeK: 'Шлях 1 · Запис', trackFreeT: 'Запис на загальний прийом · вакцинацію', trackFreeD: 'Базовий прийом 5 000 KRW сплачено наперед · вираховується під час візиту · плата за неявку 3 000 KRW (0 KRW вакцинація / перший огляд)',
      trackPayK: 'Шлях 2 · Передоплата пакета', trackPayT: 'Пакет обстеження й лікування', trackPayD: 'Сплачено повністю наперед · повністю зараховується в рахунок візиту',
      selectLabel: 'Вибір послуги',
      gFree: 'Запис на загальний прийом (базовий прийом 5 000 KRW передоплатою)', gCheck: 'Профілактичне обстеження', gInternal: 'Внутрішня медицина · панкреатит', gSkin: 'Шкіра · вуха · лазер',
      priceLabel: 'Сума до сплати', priceNote: 'Повністю зараховується в рахунок візиту.',
      priceNoteFree: 'Базовий прийом 5 000 KRW сплачується наперед через NAVER Booking і вираховується з рахунку візиту. Плата за неявку — 3 000 KRW для загальних, терапевтичних і дерматологічних візитів та 0 KRW для вакцинації й першого огляду після адопції; при скасуванні, зміні або неявці того самого дня вона не повертається.',
      freePrice: 'Базовий прийом 5 000 KRW сплачено наперед',
      m1k: 'Варіант 1', m1t: 'Запис через NAVER Booking · базовий прийом 5 000 KRW передоплатою', m1d: 'Виберіть дату й час у NAVER Booking і сплатіть наперед базовий прийом 5 000 KRW; запис підтверджується, а сума вираховується з рахунку візиту. Плата за неявку — 3 000 KRW для загальних, терапевтичних і дерматологічних візитів та 0 KRW для вакцинації й першого огляду після адопції; при скасуванні, зміні або неявці того самого дня вона не повертається.',
      m1btn: 'Відкрити NAVER Booking',
      bankAmt: 'Сума до переказу', bankMemo: 'Примітка до переказу',
      m2k: 'Варіант 2', m2t: 'Пряма передоплата на рахунок клініки (без комісії)',
      m2d: 'Перекажіть суму на рахунок нижче й надішліть нам деталі запису. У полі платника вкажіть ім’я власника тварини.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Отримувач', holder: 'Ahn Jeonggeun',
      copyAcct: 'Скопіювати номер рахунку', copiedAcct: 'Номер рахунку скопійовано.',
      m3k: 'Варіант 3', m3t: 'Надіслати деталі запису',
      m3d: 'Впишіть своє ім’я та дані улюбленця й надішліть їх у KakaoTalk або зателефонуйте нам для підтвердження запису.',
      fName: 'Ім’я власника', fPet: 'Кличка улюбленця', fWeight: 'Вага (кг)', fDate: 'Бажана дата', fTime: 'Бажаний час',
      btnKakao: 'Надіслати деталі запису в KakaoTalk', btnCall: 'Подзвонити +82-2-545-8952', btnCopyBooking: 'Скопіювати деталі запису',
      toastCopied: 'Скопійовано.', toastBooking: 'Деталі запису скопійовано. Вставте їх у канал KakaoTalk.',
      toastCopyFail: 'Не вдалося скопіювати. Натисніть і утримуйте текст, щоб скопіювати вручну.',
      needFields: 'Впишіть ім’я власника й кличку улюбленця.',
      legalTitle: 'Повернення, зміни та примітки',
      leg1: 'Запис здійснюється через NAVER Booking, базовий прийом 5 000 KRW сплачується наперед під час запису. Сплачена сума вираховується з рахунку візиту.',
      leg2: 'Передоплачений пакет обстеження або лікування повністю зараховується в рахунок візиту.',
      leg3: 'Зміни й скасування приймаються до 1 дня до візиту; скасування або зміна того самого дня чи неявка означає втрату плати за неявку (3 000 KRW для загальних, терапевтичних і дерматологічних візитів; 0 KRW для вакцинації й першого огляду після адопції). Пакет, сплачений повністю, повертається в повному обсязі або переноситься до 1 дня до візиту.',
      leg4: 'Це не телемедицина, а попередній запис на огляд або лікування в клініці.',
      leg5: 'Ціни — стандарт клініки станом на грудень 2026 року. Якщо стан улюбленця потребує додаткових аналізів чи витрат, ми повідомляємо до початку.',
      sumTitle: '[Kerby Animal Hospital · попередній запис]',
      lProduct: 'Послуга', lGuardian: 'Власник', lPet: 'Улюбленець', lWhen: 'Бажано', lPay: 'Оплата',
      lPayBank: 'Передоплата на рахунок клініки', lPayNaver: 'Передоплата через NAVER Booking (базовий прийом 5 000 KRW, вираховується під час візиту)', payVisit: 'сплата під час візиту', none: 'не вказано',
      rowBtn: 'Попередній запис', unit: 'KRW'
    },
    de: {
      btnBook: 'Voranmelden & bezahlen', btnFree: 'Termin anfragen', btnPay: 'Paket vorausbezahlen',
      barTitle: 'Voranmeldung und Vorauszahlung',
      barDesc: 'NAVER Booking hat zwei Punkte: Allgemeiner Besuch sowie Impfung · Erster Check nach der Adoption. Eine Grunduntersuchung von 5.000 KRW wird bei der Buchung im Voraus bezahlt und von Ihrer Rechnung abgezogen. Die No-Show-Gebühr beträgt 3.000 KRW bei allgemeinen, internistischen und dermatologischen Terminen und 0 KRW bei Impfungen und ersten Check-ups nach der Adoption; bei einer Absage oder Änderung am selben Tag wird sie nicht erstattet. Check- und Behandlungspakete können auch vollständig im Voraus bezahlt werden.',
      barFreeTag: 'Buchung', barFree: 'Allgemeiner Besuch · 5.000 KRW Untersuchung vorausbezahlt · 3.000 KRW No-Show-Gebühr (0 KRW Impfung / erster Check-up)',
      barPayTag: 'Paket-Vorauszahlung', barPay: 'Check-/Behandlungspaket vollständig · volle Erstattung oder Verschiebung bis 1 Tag vorher',
      barLegal: 'Dies ist eine Buchung für eine Untersuchung oder Behandlung in der Praxis, keine Telemedizin. Preise sind der Praxisstandard Stand Dezember 2026.',
      eyebrow: 'Voranmeldung',
      title: 'Voranmeldung und Vorauszahlung',
      sub: 'Wählen Sie eine Leistung und ein Datum in NAVER Booking; die Grunduntersuchung von 5.000 KRW wird bei der Buchung im Voraus bezahlt und von Ihrer Rechnung abgezogen.',
      close: 'Schließen',
      trackFreeK: 'Weg 1 · Buchung', trackFreeT: 'Buchung allgemeiner Besuch · Impfung', trackFreeD: 'Grunduntersuchung 5.000 KRW vorausbezahlt · Abzug beim Besuch · 3.000 KRW No-Show-Gebühr (0 KRW Impfung / erster Check-up)',
      trackPayK: 'Weg 2 · Paket-Vorauszahlung', trackPayT: 'Check- und Behandlungspaket', trackPayD: 'Vollständig im Voraus bezahlt · vollständige Anrechnung auf die Besuchsrechnung',
      selectLabel: 'Leistung wählen',
      gFree: 'Buchung allgemeiner Besuch (5.000 KRW Grunduntersuchung im Voraus bezahlt)', gCheck: 'Vorsorge-Check', gInternal: 'Innere Medizin · Pankreatitis', gSkin: 'Haut · Ohren · Laser',
      priceLabel: 'Betrag', priceNote: 'Wird vollständig auf Ihre Besuchsrechnung angerechnet.',
      priceNoteFree: 'Die Grunduntersuchung von 5.000 KRW wird über NAVER Booking im Voraus bezahlt und von Ihrer Rechnung abgezogen. Die No-Show-Gebühr beträgt 3.000 KRW bei allgemeinen, internistischen und dermatologischen Terminen und 0 KRW bei Impfungen und ersten Check-ups nach der Adoption; bei Absage, Änderung oder Nichterscheinen am selben Tag wird sie nicht erstattet.',
      freePrice: 'Grunduntersuchung 5.000 KRW vorausbezahlt',
      m1k: 'Option 1', m1t: 'Über NAVER Booking buchen · Grunduntersuchung 5.000 KRW im Voraus bezahlen', m1d: 'Wählen Sie Datum und Uhrzeit in NAVER Booking und zahlen Sie die Grunduntersuchung von 5.000 KRW im Voraus; die Buchung ist bestätigt und der Betrag wird von Ihrer Rechnung abgezogen. Die No-Show-Gebühr beträgt 3.000 KRW bei allgemeinen, internistischen und dermatologischen Terminen und 0 KRW bei Impfungen und ersten Check-ups nach der Adoption; bei Absage, Änderung oder Nichterscheinen am selben Tag wird sie nicht erstattet.',
      m1btn: 'NAVER Booking öffnen',
      bankAmt: 'Zu überweisender Betrag', bankMemo: 'Verwendungszweck',
      m2k: 'Option 2', m2t: 'Direkt per Banküberweisung an die Praxis zahlen (ohne Gebühr)',
      m2d: 'Überweisen Sie den Betrag auf das untenstehende Konto und senden Sie uns Ihre Buchungsdaten. Bitte tragen Sie den Namen des Besitzers als Absender ein.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Kontoinhaber', holder: 'Ahn Jeonggeun',
      copyAcct: 'Kontonummer kopieren', copiedAcct: 'Kontonummer kopiert.',
      m3k: 'Option 3', m3t: 'Buchungsdaten senden',
      m3d: 'Tragen Sie Ihren Namen und die Daten Ihres Tieres ein und senden Sie sie per KakaoTalk oder rufen Sie uns an, um die Buchung zu bestätigen.',
      fName: 'Name des Besitzers', fPet: 'Name des Tieres', fWeight: 'Gewicht (kg)', fDate: 'Wunschdatum', fTime: 'Wunschzeit',
      btnKakao: 'Buchungsdaten per KakaoTalk senden', btnCall: 'Anrufen +82-2-545-8952', btnCopyBooking: 'Buchungsdaten kopieren',
      toastCopied: 'Kopiert.', toastBooking: 'Buchungsdaten kopiert. Fügen Sie sie in den KakaoTalk-Kanal ein.',
      toastCopyFail: 'Kopieren nicht möglich. Halten Sie den Text gedrückt, um ihn von Hand zu kopieren.',
      needFields: 'Bitte tragen Sie den Namen des Besitzers und des Tieres ein.',
      legalTitle: 'Erstattung, Änderungen und Hinweise',
      leg1: 'Buchungen erfolgen über NAVER Booking; die Grunduntersuchung von 5.000 KRW wird bei der Buchung im Voraus bezahlt. Der vorausbezahlte Betrag wird von Ihrer Besuchsrechnung abgezogen.',
      leg2: 'Ein vorausbezahltes Check- oder Behandlungspaket wird vollständig auf Ihre Besuchsrechnung angerechnet.',
      leg3: 'Änderungen und Absagen werden bis 1 Tag vor dem Besuch angenommen; eine Absage oder Änderung am selben Tag oder ein Nichterscheinen verwirkt die No-Show-Gebühr (3.000 KRW bei allgemeinen, internistischen und dermatologischen Terminen; 0 KRW bei Impfungen und ersten Check-ups nach der Adoption). Ein vollständig bezahltes Paket wird bis 1 Tag vorher voll erstattet oder verschoben.',
      leg4: 'Dies ist keine Telemedizin, sondern eine Voranmeldung für eine Untersuchung oder Behandlung in der Praxis.',
      leg5: 'Die Preise sind der Praxisstandard Stand Dezember 2026. Wenn der Zustand Ihres Tieres zusätzliche Untersuchungen oder Kosten erfordert, sagen wir es vorher.',
      sumTitle: '[Kerby Animal Hospital · Voranmeldung]',
      lProduct: 'Leistung', lGuardian: 'Besitzer', lPet: 'Tier', lWhen: 'Wunschtermin', lPay: 'Zahlung',
      lPayBank: 'Bank-Vorauszahlung an die Praxis', lPayNaver: 'NAVER-Booking-Vorauszahlung (Grunduntersuchung 5.000 KRW, Abzug beim Besuch)', payVisit: 'Zahlung in der Praxis', none: 'nicht angegeben',
      rowBtn: 'Voranmelden', unit: 'KRW'
    }
  };

  /* ------------------------------------------------------------------
     상품 카탈로그 (가격은 병원 정가 / 마이펫플러스 회원가와 동일)
     n: { 언어: [선택기에 보이는 이름, (표 안에서 매칭할 다른 표기...)] }
     ------------------------------------------------------------------ */
  var PRODUCTS = [
    { key: 'general', group: 'free', price: 0, n: {
      ko: ['일반 진료 예약 (기본 진찰료 5,000원 선결제)'],
      en: ['General visit booking (5,000 KRW consultation fee prepaid)'],
      ja: ['一般診療の予約（基本診察料5,000ウォン事前決済）'],
      zh: ['普通诊疗预约（基本诊疗费5,000韩元预支付）'],
      'zh-tw': ['一般診療預約（基本診察費5,000韓元預先支付）'],
      es: ['Reserva de consulta general (tarifa básica de 5.000 wones prepagada)'],
      fr: ['Réservation de consultation générale (consultation de base de 5 000 wons prépayée)'],
      ru: ['Запись на общий приём (базовый приём 5 000 вон предоплата)'],
      vi: ['Đặt lịch khám tổng quát (phí khám cơ bản 5.000 won trả trước)'], th: ['จองตรวจทั่วไป (ค่าตรวจพื้นฐาน 5,000 วอนชำระล่วงหน้า)'] ,
      uk: ['Запис на загальний прийом (базовий прийом 5 000 KRW передоплатою)'], de: ['Termin Allgemeiner Besuch (Grunduntersuchung 5.000 KRW im Voraus)'] } },

    { key: 'check-basic', group: 'check', price: 90000, n: {
      ko: ['일반 건강검진'], en: ['Basic screening'], ja: ['一般健康診断'], zh: ['一般健康体检'], 'zh-tw': ['一般健康檢查'],
      es: ['Chequeo básico'], fr: ['Bilan de base'], ru: ['Базовый осмотр'], vi: ['Khám sức khoẻ cơ bản'], th: ['ตรวจสุขภาพพื้นฐาน'] ,
      uk: ['Базове обстеження'], de: ['Basis-Check'] } },
    { key: 'check-std', group: 'check', price: 132000, n: {
      ko: ['스탠다드 건강검진'], en: ['Standard screening'], ja: ['スタンダード健康診断'], zh: ['标准健康体检'], 'zh-tw': ['標準健康檢查'],
      es: ['Chequeo estándar'], fr: ['Bilan standard'], ru: ['Стандартный осмотр'], vi: ['Khám tiêu chuẩn'], th: ['ตรวจสุขภาพมาตรฐาน'] ,
      uk: ['Стандартне обстеження'], de: ['Standard-Check'] } },
    { key: 'check-prem', group: 'check', price: 179000, n: {
      ko: ['프리미엄 건강검진'], en: ['Premium screening'], ja: ['プレミアム健康診断'], zh: ['高级健康体检'], 'zh-tw': ['高階健康檢查'],
      es: ['Chequeo premium'], fr: ['Bilan premium'], ru: ['Премиальный осмотр'], vi: ['Khám cao cấp'], th: ['ตรวจสุขภาพพรีเมียม'] ,
      uk: ['Преміум-обстеження'], de: ['Premium-Check'] } },
    { key: 'check-adv-basic', group: 'check', price: 219000, n: {
      ko: ['일반 정밀 건강검진'], en: ['Advanced basic screening'], ja: ['一般 精密健康診断'], zh: ['一般精密健康体检'], 'zh-tw': ['一般精密健康檢查'],
      es: ['Chequeo avanzado básico'], fr: ['Bilan avancé de base'], ru: ['Расширенный базовый осмотр'], vi: ['Khám chuyên sâu cơ bản'], th: ['ตรวจสุขภาพละเอียดพื้นฐาน'] ,
      uk: ['Розширене базове обстеження'], de: ['Erweiterter Basis-Check'] } },
    { key: 'check-adv-std', group: 'check', price: 279000, n: {
      ko: ['스탠다드 정밀 건강검진'], en: ['Advanced standard screening'], ja: ['スタンダード 精密健康診断'], zh: ['标准精密健康体检'], 'zh-tw': ['標準精密健康檢查'],
      es: ['Chequeo avanzado estándar'], fr: ['Bilan avancé standard'], ru: ['Расширенный стандартный осмотр'], vi: ['Khám chuyên sâu tiêu chuẩn'], th: ['ตรวจสุขภาพละเอียดมาตรฐาน'] ,
      uk: ['Розширене стандартне обстеження'], de: ['Erweiterter Standard-Check'] } },
    { key: 'check-adv-prem', group: 'check', price: 359000, n: {
      ko: ['프리미엄 정밀 건강검진'], en: ['Advanced premium screening'], ja: ['プレミアム 精密健康診断'], zh: ['高级精密健康体检'], 'zh-tw': ['高階精密健康檢查'],
      es: ['Chequeo avanzado premium'], fr: ['Bilan avancé premium'], ru: ['Расширенный премиальный осмотр'], vi: ['Khám chuyên sâu cao cấp'], th: ['ตรวจสุขภาพละเอียดพรีเมียม'] ,
      uk: ['Розширене преміум-обстеження'], de: ['Erweiterter Premium-Check'] } },

    { key: 'pancreas', group: 'internal', price: 249000, n: {
      ko: ['췌장염 치료 패키지'], en: ['Pancreatitis care package'], ja: ['膵炎治療パッケージ'], zh: ['胰腺炎治疗套餐'], 'zh-tw': ['胰腺炎治療套餐'],
      es: ['Paquete de tratamiento de pancreatitis'], fr: ['Forfait traitement pancréatite'], ru: ['Пакет лечения панкреатита'], vi: ['Gói điều trị viêm tuỵ'], th: ['แพ็กเกจรักษาตับอ่อนอักเสบ'] ,
      uk: ['Пакет лікування панкреатиту'], de: ['Pankreatitis-Pflegepaket'] } },
    { key: 'pancreas-prem', group: 'internal', price: 599000, n: {
      ko: ['췌장염 프리미엄 패키지'], en: ['Pancreatitis premium package'], ja: ['膵炎プレミアムパッケージ'], zh: ['胰腺炎高级套餐'], 'zh-tw': ['胰腺炎高級套餐'],
      es: ['Paquete premium de pancreatitis'], fr: ['Forfait premium pancréatite'], ru: ['Премиальный пакет при панкреатите'], vi: ['Gói cao cấp viêm tuỵ'], th: ['แพ็กเกจตับอ่อนอักเสบพรีเมียม'] ,
      uk: ['Преміум-пакет лікування панкреатиту'], de: ['Pankreatitis-Premiumpaket'] } },
  ];

  var GROUP_ORDER = [
    { id: 'free', label: 'gFree' },
    { id: 'check', label: 'gCheck' },
    { id: 'internal', label: 'gInternal' },
    { id: 'skin', label: 'gSkin' }
  ];

  /* ------------------------------------------------------------------
     언어 · 숫자
     ------------------------------------------------------------------ */
  var rawLang = (document.documentElement.lang || 'ko').toLowerCase();
  var LANG = rawLang.indexOf('zh-hant') === 0 ? 'zh-tw'
           : rawLang.indexOf('zh') === 0 ? 'zh'
           : rawLang.split('-')[0];
  if (!I18N[LANG]) LANG = 'ko';

  function t(k) {
    var s = (I18N[LANG] && I18N[LANG][k]);
    if (s === undefined) s = I18N.ko[k];
    return s === undefined ? k : s;
  }
  function money(n) {
    if (!n) return t('freePrice');
    /* 페이지 표의 숫자 표기와 같게: es/fr/ru/vi는 천 단위 마침표, 나머지는 쉼표 */
    var SEP = { es: '.', fr: '.', ru: '.', vi: '.', de: '.', uk: ' ' };
    var sep = SEP[LANG] || ',';
    var s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return LANG === 'ko' ? s + '원' : s + ' ' + (I18N[LANG] && I18N[LANG].unit || 'KRW');
  }
  function pname(p) {
    var arr = p.n[LANG] || p.n.ko;
    return (arr && arr[0]) || p.n.ko[0];
  }
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\s\u00a0\u3000\[\]［］()（）{}｛｝·・.,:;'"’”‘“]/g, '');
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* 이름 → 상품 인덱스 (표 안의 행 버튼 매칭용) */
  var BY_NAME = {};
  PRODUCTS.forEach(function (p) {
    (p.n[LANG] || p.n.ko).forEach(function (nm) { BY_NAME[norm(nm)] = p; });
  });

  /* ------------------------------------------------------------------
     상태
     ------------------------------------------------------------------ */
  var cur = PRODUCTS[1];        /* 기본값: 일반 건강검진 */
  var lastPay = PRODUCTS[1];    /* 마지막으로 고른 사전결제 상품 (트랙 2 버튼이 기억) */
  var lastFocus = null;
  var els = {};

  /* ------------------------------------------------------------------
     상품 선택 — 8개 상품을 접지 않고 카드 그리드로 한 번에 보여줍니다.
     ------------------------------------------------------------------ */
  function buildPicker() {
    var html = GROUP_ORDER.map(function (g) {
      var items = PRODUCTS.filter(function (p) { return p.group === g.id && p.price; });
      if (!items.length) return '';
      return '<p class="bk-grid__gh">' + esc(t(g.label)) + '</p>' +
        items.map(function (p) {
          return '<button type="button" class="bk-item" role="radio" aria-checked="false"' +
                 ' tabindex="-1" data-p="' + p.key + '">' +
                   '<span class="bk-item__nm">' + esc(pname(p)) + '</span>' +
                   '<span class="bk-item__pr">' + money(p.price) + '</span>' +
                 '</button>';
        }).join('');
    }).join('');
    return '<div class="bk-grid" role="radiogroup" aria-labelledby="bk-pick-label">' + html + '</div>';
  }

  /* ------------------------------------------------------------------
     마크업
     ------------------------------------------------------------------ */
  function buildOverlay() {

    var html =
      '<div class="bk-modal" role="dialog" aria-modal="true" aria-labelledby="bk-title" aria-describedby="bk-sub">' +
        '<button type="button" class="bk-close" data-act="close" aria-label="' + esc(t('close')) + '">&times;</button>' +
        '<div class="bk-head">' +
          '<p class="bk-eyebrow">' + esc(t('eyebrow')) + '</p>' +
          '<h2 id="bk-title">' + esc(t('title')) + '</h2>' +
          '<p class="bk-sub" id="bk-sub">' + esc(t('sub')) + '</p>' +
        '</div>' +
        '<div class="bk-tracks">' +
          '<button type="button" class="bk-track" data-track="free">' +
            '<span class="k">' + esc(t('trackFreeK')) + '</span>' +
            '<strong>' + esc(t('trackFreeT')) + '</strong>' +
            '<span class="d">' + esc(t('trackFreeD')) + '</span>' +
          '</button>' +
          '<button type="button" class="bk-track" data-track="pay">' +
            '<span class="k">' + esc(t('trackPayK')) + '</span>' +
            '<strong>' + esc(t('trackPayT')) + '</strong>' +
            '<span class="d">' + esc(t('trackPayD')) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="bk-pick">' +
          '<span class="bk-label" id="bk-pick-label">' + esc(t('selectLabel')) + '</span>' +
          buildPicker() +
        '</div>' +
        '<div class="bk-summary">' +
          '<div class="bk-sum-l">' +
            '<span class="lbl">' + esc(t('priceLabel')) + '</span>' +
            '<span class="pname" id="bk-pname"></span>' +
          '</div>' +
          '<strong class="bk-price" id="bk-price"></strong>' +
          '<p class="bk-sum-note" id="bk-note"></p>' +
        '</div>' +
        '<ol class="bk-methods">' +
          '<li class="bk-method">' +
            '<span class="bk-method__k">' + esc(t('m1k')) + '</span>' +
            '<h3>' + esc(t('m1t')) + '</h3>' +
            '<p>' + esc(t('m1d')) + '</p>' +
            '<a class="bk-btn bk-btn--navy bk-btn--wide" href="' + NAVER_BOOKING + '" target="_blank" rel="noopener">' +
              esc(t('m1btn')) + ' <span aria-hidden="true">&rarr;</span></a>' +
          '</li>' +
          '<li class="bk-method">' +
            '<span class="bk-method__k">' + esc(t('m2k')) + '</span>' +
            '<h3>' + esc(t('m2t')) + '</h3>' +
            '<p>' + esc(t('m2d')) + '</p>' +
            '<div class="bk-account">' +
              '<div>' +
                '<span class="bk-account__holder"><b>' + esc(t('bank')) + '</b>' +
                  esc(t('holderLabel')) + ' · ' + esc(t('holder')) + '</span>' +
                '<span class="bk-account__num" id="bk-acct">' + ACCOUNT + '</span>' +
              '</div>' +
              '<button type="button" class="bk-copy" data-act="copy-account">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/>' +
                '<path d="M15 5H5a2 2 0 0 0-2 2v10"/></svg>' +
                '<span>' + esc(t('copyAcct')) + '</span>' +
              '</button>' +
            '</div>' +
            '<div class="bk-transfer" id="bk-transfer">' +
              '<div><span class="k">' + esc(t('bankAmt')) + '</span>' +
                '<strong id="bk-amt"></strong></div>' +
              '<div><span class="k">' + esc(t('bankMemo')) + '</span>' +
                '<span class="v" id="bk-memo"></span></div>' +
            '</div>' +
          '</li>' +
          '<li class="bk-method">' +
            '<span class="bk-method__k">' + esc(t('m3k')) + '</span>' +
            '<h3>' + esc(t('m3t')) + '</h3>' +
            '<p>' + esc(t('m3d')) + '</p>' +
            '<div class="bk-form">' +
              '<div class="bk-field"><label for="bk-f-name">' + esc(t('fName')) + '</label>' +
                '<input type="text" id="bk-f-name" autocomplete="name" data-f="name"></div>' +
              '<div class="bk-field"><label for="bk-f-pet">' + esc(t('fPet')) + '</label>' +
                '<input type="text" id="bk-f-pet" data-f="pet"></div>' +
              '<div class="bk-field"><label for="bk-f-weight">' + esc(t('fWeight')) + '</label>' +
                '<input type="text" id="bk-f-weight" inputmode="decimal" data-f="weight"></div>' +
              '<div class="bk-field"><label for="bk-f-date">' + esc(t('fDate')) + '</label>' +
                '<input type="date" id="bk-f-date" data-f="date"></div>' +
              '<div class="bk-field bk-field--full"><label for="bk-f-time">' + esc(t('fTime')) + '</label>' +
                '<input type="time" id="bk-f-time" data-f="time"></div>' +
            '</div>' +
            '<div class="bk-actions">' +
              '<button type="button" class="bk-btn bk-btn--kakao" data-act="kakao">' + esc(t('btnKakao')) + '</button>' +
              '<a class="bk-btn bk-btn--line" href="' + TEL_HREF + '">' + esc(t('btnCall')) + '</a>' +
              '<button type="button" class="bk-btn bk-btn--line" data-act="copy-booking">' + esc(t('btnCopyBooking')) + '</button>' +
            '</div>' +
          '</li>' +
        '</ol>' +
        '<div class="bk-legal">' +
          '<h3>' + esc(t('legalTitle')) + '</h3>' +
          '<ul>' +
            '<li>' + esc(t('leg1')) + '</li>' +
            '<li>' + esc(t('leg2')) + '</li>' +
            '<li>' + esc(t('leg3')) + '</li>' +
            '<li>' + esc(t('leg4')) + '</li>' +
            '<li>' + esc(t('leg5')) + '</li>' +
          '</ul>' +
        '</div>' +
      '</div>';

    var ov = document.createElement('div');
    ov.className = 'bk-overlay';
    ov.setAttribute('role', 'presentation');
    ov.innerHTML = html;
    document.body.appendChild(ov);

    var toast = document.createElement('div');
    toast.className = 'bk-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);

    els.overlay = ov;
    els.modal = ov.querySelector('.bk-modal');
    els.grid = ov.querySelector('.bk-grid');
    els.items = ov.querySelectorAll('.bk-item');
    els.transfer = ov.querySelector('#bk-transfer');
    els.amt = ov.querySelector('#bk-amt');
    els.memo = ov.querySelector('#bk-memo');
    els.pname = ov.querySelector('#bk-pname');
    els.price = ov.querySelector('#bk-price');
    els.note = ov.querySelector('#bk-note');
    els.toast = toast;
    els.tracks = ov.querySelectorAll('.bk-track');
  }

  /* ------------------------------------------------------------------
     토스트
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function toast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('is-on'); }, 3200);
  }

  /* ------------------------------------------------------------------
     클립보드
     ------------------------------------------------------------------ */
  function copyText(text, doneMsg) {
    function ok() { toast(doneMsg || t('toastCopied')); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var okc = false;
      try { okc = document.execCommand('copy'); } catch (e) { okc = false; }
      document.body.removeChild(ta);
      if (okc) ok(); else toast(t('toastCopyFail'));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else {
      fallback();
    }
  }

  /* ------------------------------------------------------------------
     화면 갱신
     ------------------------------------------------------------------ */
  function sync() {
    if (!els.overlay) return;
    els.pname.textContent = pname(cur);
    els.price.textContent = money(cur.price);
    els.note.textContent = cur.price ? t('priceNote') : t('priceNoteFree');

    /* 8개 카드: 선택된 하나만 테두리 강조 + 키보드 탭 정지점 */
    var anyOn = false;
    Array.prototype.forEach.call(els.items, function (b) {
      var on = b.getAttribute('data-p') === cur.key;
      if (on) anyOn = true;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    if (!anyOn && els.grid) {
      var first = els.grid.querySelector('.bk-item');
      if (first) first.tabIndex = 0;
    }

    /* 계좌이체 금액·메모 자동 연동 (일반 진료 예약은 선결제로 처리되어 숨김) */
    if (els.transfer) {
      var free = !cur.price;
      els.transfer.hidden = free;
      if (!free) {
        els.amt.textContent = money(cur.price);
        els.memo.textContent = pname(cur);
      }
    }

    Array.prototype.forEach.call(els.tracks, function (b) {
      var isFree = b.getAttribute('data-track') === 'free';
      b.classList.toggle('is-on', isFree ? cur.price === 0 : cur.price > 0);
    });
  }
  function setProduct(p) {
    if (!p) return;
    cur = p;
    if (p.price) lastPay = p;
    sync();
  }
  function findByKey(k) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].key === k) return PRODUCTS[i];
    return null;
  }

  /* ------------------------------------------------------------------
     열기 / 닫기
     ------------------------------------------------------------------ */
  function open(key) {
    if (!els.overlay) return;
    var p = findByKey(key);
    cur = p || lastPay;
    sync();
    lastFocus = document.activeElement;
    els.overlay.classList.add('is-on');
    document.body.classList.add('bk-lock');
    setTimeout(function () {
      var c = els.overlay.querySelector('.bk-close');
      if (c) c.focus();
    }, 30);
  }
  function close() {
    if (!els.overlay) return;
    els.overlay.classList.remove('is-on');
    document.body.classList.remove('bk-lock');
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus(); } catch (e) {}
    }
  }

  /* ------------------------------------------------------------------
     예약 내용 문자열
     ------------------------------------------------------------------ */
  function fieldVal(k) {
    var el = els.modal.querySelector('[data-f="' + k + '"]');
    return el ? el.value.trim() : '';
  }
  function bookingText() {
    var name = fieldVal('name'), pet = fieldVal('pet'), w = fieldVal('weight');
    var d = fieldVal('date'), h = fieldVal('time');
    var when = (d || '') + (h ? ' ' + h : '');
    var lines = [
      t('sumTitle'),
      t('lProduct') + ': ' + pname(cur) + ' (' + money(cur.price) + ')',
      t('lGuardian') + ': ' + (name || t('none')),
      t('lPet') + ': ' + (pet || t('none')) + (w ? ' / ' + w + 'kg' : ''),
      t('lWhen') + ': ' + (when.trim() || t('none')),
      t('lPay') + ': ' + (cur.price
        ? t('lPayBank') + ' (' + t('bank') + ' ' + ACCOUNT + ')'
        : (cur.key === 'general' ? t('lPayNaver') : t('payVisit')))
    ];
    return lines.join('\n');
  }
  function requireNames() {
    var miss = [];
    ['name', 'pet'].forEach(function (k) {
      var el = els.modal.querySelector('[data-f="' + k + '"]');
      if (!el) return;
      if (!el.value.trim()) { el.classList.add('is-missing'); miss.push(el); }
      else el.classList.remove('is-missing');
    });
    if (miss.length) {
      toast(t('needFields'));
      miss[0].focus();
      return false;
    }
    return true;
  }

  /* ------------------------------------------------------------------
     진료비 표 안의 '사전예약' 버튼 자동 삽입
     ------------------------------------------------------------------ */
  function injectRowButtons() {
    var rows = document.querySelectorAll('table.price-table tbody tr');
    Array.prototype.forEach.call(rows, function (tr) {
      var th = tr.querySelector('th[scope="row"]');
      var cell = tr.querySelector('td.amount');
      if (!th || !cell || cell.querySelector('.book-mini')) return;
      var p = BY_NAME[norm(th.textContent)];
      if (!p || !p.price) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'book-mini';
      b.setAttribute('data-book', p.key);
      b.setAttribute('aria-label', t('rowBtn') + ' · ' + pname(p) + ' · ' + money(p.price));
      b.textContent = t('rowBtn');
      cell.appendChild(document.createElement('br'));
      cell.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------
     이벤트
     ------------------------------------------------------------------ */
  function bind() {
    /* 열기: 페이지 어디서든 [data-book] */
    document.addEventListener('click', function (e) {
      var trg = e.target.closest ? e.target.closest('[data-book]') : null;
      if (trg) {
        e.preventDefault();
        open(trg.getAttribute('data-book') || '');
        return;
      }
      if (!els.overlay) return;
      if (e.target === els.overlay) { close(); return; }
      var act = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!act || !els.modal.contains(act)) return;
      var a = act.getAttribute('data-act');
      if (a === 'close') { close(); }
      else if (a === 'copy-account') {
        copyText(ACCOUNT, t('copiedAcct'));
      } else if (a === 'copy-booking') {
        copyText(bookingText(), t('toastCopied'));
      } else if (a === 'kakao') {
        if (!requireNames()) return;
        copyText(bookingText(), t('toastBooking'));
        window.open(KAKAO_CHAT, '_blank', 'noopener');
      }
    });

    if (!els.overlay) return;

    els.grid.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('.bk-item') : null;
      if (!item) return;
      setProduct(findByKey(item.getAttribute('data-p')));
    });

    /* 카드 사이를 방향키로 옮겨 다니기 */
    els.grid.addEventListener('keydown', function (e) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      var list = Array.prototype.slice.call(els.items);
      if (!list.length) return;
      var i = list.indexOf(document.activeElement);
      if (i < 0) i = 0;
      var next = (i + step + list.length) % list.length;
      e.preventDefault();
      setProduct(findByKey(list[next].getAttribute('data-p')));
      list[next].focus();
    });

    Array.prototype.forEach.call(els.tracks, function (b) {
      b.addEventListener('click', function () {
        var free = b.getAttribute('data-track') === 'free';
        setProduct(free ? findByKey('general') : lastPay);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!els.overlay.classList.contains('is-on')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = els.modal.querySelectorAll('a[href],button:not([disabled]),select,input,[tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* 입력값 오류 표시 해제 */
    els.modal.addEventListener('input', function (e) {
      if (e.target.classList && e.target.classList.contains('is-missing') && e.target.value.trim()) {
        e.target.classList.remove('is-missing');
      }
    });
  }

  /* ------------------------------------------------------------------
     시작
     ------------------------------------------------------------------ */
  function init() {
    buildOverlay();
    bind();
    injectRowButtons();

    /* 딥링크: #book · #book-<key> · ?book=<key> */
    var hash = (location.hash || '').replace('#', '');
    var q = (location.search || '').replace('?', '');
    var key = '';
    if (hash.indexOf('book-') === 0) key = hash.slice(5);
    else if (hash === 'book') key = '';
    else if (q) {
      q.split('&').forEach(function (kv) {
        var p = kv.split('=');
        if (p[0] === 'book') key = decodeURIComponent(p[1] || '');
      });
    }
    if (key || hash === 'book') {
      setTimeout(function () { open(key); }, 120);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* 다른 스크립트에서 열 수 있도록 */
  window.KerbyBooking = { open: open, close: close };
})();
