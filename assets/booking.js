/* =====================================================================
   커비동물병원 · 사전예약 & 사전결제 모달/드로어 (9개 언어 공용)
   - 상품을 고르면 금액이 자동 반영됩니다.
   - 방법 1: 네이버 예약(네이버페이·신용/체크카드 선결제)  ·  방법 2: 병원 계좌 직접 사전결제(수수료 0원)
   - 상품은 건강검진 6종 + 췌장염 패키지 2종, 8개를 카드 그리드로 접지 않고 한 번에 보여줍니다.
   - 방법 3: 보호자·반려동물·희망 일시를 적어 카카오톡/전화로 예약 확정
   ===================================================================== */
(function () {
  'use strict';

  var ACCOUNT = '352-2051-5548-63';
  var NAVER_BOOKING = 'https://m.booking.naver.com/booking/13/bizes/412941';
  var KAKAO_CHAT = 'https://pf.kakao.com/_Txnxixnn/chat';
  var TEL_HREF = 'tel:+8225458952';

  /* ------------------------------------------------------------------
     언어 사전
     ------------------------------------------------------------------ */
  var I18N = {
    ko: {
      btnBook: '사전예약·결제', btnFree: '무료 예약', btnPay: '사전결제 패키지',
      barTitle: '사전예약 · 사전결제 안내',
      barDesc: '일반 진료는 예약금 없이 무료로 예약하고, 건강검진·치료 패키지는 미리 결제한 뒤 방문하시면 진료비 전액에 적용됩니다.',
      barFreeTag: '무료', barFree: '일반 진료 · 예약금 0원 · 진찰료는 내원 시',
      barPayTag: '사전결제', barPay: '검진·치료 패키지 · 방문 1일 전까지 100% 환불·일정 변경',
      barLegal: '비대면 진료가 아닌, 병원에 내원하는 건강검진·치료 사전예약입니다. 표시 금액은 2026년 12월 기준 병원 정가입니다.',
      eyebrow: 'Pre-reservation',
      title: '사전예약 · 사전결제 신청',
      sub: '상품을 고르고 네이버 예약 또는 병원 계좌로 진행하세요. 계좌 사전결제는 수수료가 없습니다.',
      close: '닫기',
      trackFreeK: '트랙 1 · 무료', trackFreeT: '일반 진료 예약', trackFreeD: '예약금 0원 · 진찰료 5,000원은 내원 시',
      trackPayK: '트랙 2 · 사전결제', trackPayT: '검진 · 치료 패키지', trackPayD: '미리 결제 · 내원 시 진료비 전액 적용',
      selectLabel: '상품 선택',
      gFree: '일반 진료 예약 (예약금 0원)', gCheck: '건강검진', gInternal: '내과 · 췌장염', gSkin: '피부 · 귀 · 레이저',
      priceLabel: '결제 금액', priceNote: '내원 시 진료비 전액에 적용됩니다.',
      priceNoteFree: '예약금은 없습니다. 진찰료 5,000원은 내원 시 결제합니다.',
      freePrice: '예약금 0원',
      m1k: '방법 1', m1t: '네이버 예약 · 카드/네이버페이 선결제', m1d: '네이버 예약에서 날짜와 시간을 고르고, 네이버페이는 물론 신용·체크카드로도 그 자리에서 선결제할 수 있습니다. 네이버페이 회원이 아니어도 됩니다.',
      m1btn: '네이버 예약 바로가기',
      bankAmt: '입금 금액', bankMemo: '입금 메모',
      m2k: '방법 2', m2t: '병원 계좌로 직접 사전결제 (수수료 0원)',
      m2d: '아래 계좌로 상품 금액을 입금하고 예약 내용을 보내주세요. 입금자명은 보호자 성함으로 부탁드립니다.',
      bank: 'NH농협은행', holderLabel: '예금주', holder: '커비동물병원(안정근)',
      copyAcct: '계좌번호 복사', copiedAcct: '계좌번호를 복사했습니다.',
      m3k: '방법 3', m3t: '예약 확정 안내 보내기',
      m3d: '보호자 성함과 아이 정보를 적어 카카오톡으로 보내거나 전화로 알려주시면 예약을 확정합니다.',
      fName: '보호자 성함', fPet: '반려동물 이름', fWeight: '체중(kg)', fDate: '희망 날짜', fTime: '희망 시간',
      btnKakao: '카카오톡으로 예약 내용 전송', btnCall: '전화 예약 02-545-8952', btnCopyBooking: '예약 내용 복사',
      toastCopied: '복사되었습니다.', toastBooking: '예약 내용을 복사했습니다. 카카오톡 채널에 붙여넣어 주세요.',
      toastCopyFail: '복사하지 못했습니다. 계좌번호나 내용을 길게 눌러 직접 복사해 주세요.',
      needFields: '보호자 성함과 반려동물 이름을 입력해 주세요.',
      legalTitle: '환불 · 변경 및 안내',
      leg1: '일반 진료 예약은 예약금 없이 무료입니다.',
      leg2: '건강검진 · 치료 패키지 사전결제는 내원 시 진료비 전액에 적용됩니다.',
      leg3: '방문 1일 전까지 100% 환불되고 일정 변경이 가능합니다.',
      leg4: '본 안내는 비대면 진료가 아니며, 병원에 내원하는 건강검진 · 치료 사전예약입니다.',
      leg5: '표시 금액은 2026년 12월 기준 병원 정가입니다. 아이 상태에 따라 추가 검사 · 비용이 필요하면 진행 전에 안내드립니다.',
      sumTitle: '[커비동물병원 사전예약]',
      lProduct: '상품', lGuardian: '보호자', lPet: '반려동물', lWhen: '희망 일시', lPay: '결제',
      lPayBank: '병원 계좌 사전결제', payVisit: '내원 시 결제', none: '미입력',
      rowBtn: '사전예약', unit: '원'
    },
    en: {
      btnBook: 'Pre-book & pay', btnFree: 'Free booking', btnPay: 'Prepay a package',
      barTitle: 'Pre-booking and prepayment',
      barDesc: 'A routine visit is booked free with no deposit. Screening and treatment packages can be paid in advance, and the full amount is applied to your visit bill.',
      barFreeTag: 'Free', barFree: 'Routine visit · no deposit · consultation fee paid at the clinic',
      barPayTag: 'Prepay', barPay: 'Screening/treatment package · 100% refund or reschedule until 1 day before',
      barLegal: 'This is a booking for an in-clinic examination or treatment, not telemedicine. Prices are the clinic standard as of December 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Pre-booking and prepayment',
      sub: 'Choose an item, then book through NAVER Booking or pay the clinic by bank transfer. Bank prepayment carries no fee.',
      close: 'Close',
      trackFreeK: 'Track 1 · Free', trackFreeT: 'Routine visit booking', trackFreeD: 'No deposit · the 5,000 KRW consultation fee is paid at the clinic',
      trackPayK: 'Track 2 · Prepay', trackPayT: 'Screening and treatment package', trackPayD: 'Paid in advance · applied in full to your visit bill',
      selectLabel: 'Choose an item',
      gFree: 'Routine visit booking (no deposit)', gCheck: 'Health screening', gInternal: 'Internal medicine · pancreatitis', gSkin: 'Skin · ears · laser',
      priceLabel: 'Amount', priceNote: 'Applied in full to your visit bill.',
      priceNoteFree: 'There is no deposit. The 5,000 KRW consultation fee is paid at the clinic.',
      freePrice: 'No deposit',
      m1k: 'Option 1', m1t: 'NAVER Booking · card or NAVER Pay checkout', m1d: 'Pick a date and time in NAVER Booking, then pay in advance with NAVER Pay or any credit or debit card. You do not need a NAVER Pay account.',
      m1btn: 'Open NAVER Booking',
      bankAmt: 'Amount to transfer', bankMemo: 'Transfer memo',
      m2k: 'Option 2', m2t: 'Pay the clinic directly by bank transfer (no fee)',
      m2d: 'Transfer the amount to the account below and send us your booking details. Please use the guardian\'s name as the sender.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Account holder', holder: 'Kerby Animal Hospital (Ahn Jeonggeun)',
      copyAcct: 'Copy account number', copiedAcct: 'Account number copied.',
      m3k: 'Option 3', m3t: 'Send your booking details',
      m3d: 'Fill in your name and your pet\'s details, then send them on KakaoTalk or call us to confirm the booking.',
      fName: 'Guardian\'s name', fPet: 'Pet\'s name', fWeight: 'Weight (kg)', fDate: 'Preferred date', fTime: 'Preferred time',
      btnKakao: 'Send booking details on KakaoTalk', btnCall: 'Call +82-2-545-8952', btnCopyBooking: 'Copy booking details',
      toastCopied: 'Copied.', toastBooking: 'Booking details copied. Paste them into the KakaoTalk channel.',
      toastCopyFail: 'Could not copy. Press and hold the text to copy it manually.',
      needFields: 'Please enter the guardian\'s name and the pet\'s name.',
      legalTitle: 'Refunds, changes and notices',
      leg1: 'A routine visit is booked free, with no deposit.',
      leg2: 'A prepaid screening or treatment package is applied in full to your visit bill.',
      leg3: 'Full refund and rescheduling up to 1 day before the visit.',
      leg4: 'This is not telemedicine; it is a pre-booking for an in-clinic examination or treatment.',
      leg5: 'Prices are the clinic standard as of December 2026. If your pet\'s condition calls for extra tests or costs, we tell you before proceeding.',
      sumTitle: '[Kerby Animal Hospital · pre-booking]',
      lProduct: 'Item', lGuardian: 'Guardian', lPet: 'Pet', lWhen: 'Preferred', lPay: 'Payment',
      lPayBank: 'Bank prepayment to the clinic', payVisit: 'paid at the clinic', none: 'not entered',
      rowBtn: 'Pre-book', unit: 'KRW'
    },
    ja: {
      btnBook: '事前予約・お支払い', btnFree: '無料予約', btnPay: 'パッケージ事前決済',
      barTitle: '事前予約・事前決済のご案内',
      barDesc: '一般診療は予約金なしで無料予約、健康診断・治療パッケージは事前にお支払いいただくと来院時の診療費全額に充当されます。',
      barFreeTag: '無料', barFree: '一般診療・予約金0ウォン・診察料は来院時',
      barPayTag: '事前決済', barPay: '健診・治療パッケージ・来院1日前まで100%返金・日程変更可',
      barLegal: 'オンライン診療ではなく、来院での健康診断・治療の事前予約です。表示金額は2026年12月時点の医院の定価です。',
      eyebrow: 'Pre-reservation',
      title: '事前予約・事前決済のお申し込み',
      sub: '項目を選び、NAVER予約または医院口座でお進みください。口座での事前決済は手数料がかかりません。',
      close: '閉じる',
      trackFreeK: 'トラック1・無料', trackFreeT: '一般診療の予約', trackFreeD: '予約金0ウォン・診察料5,000ウォンは来院時',
      trackPayK: 'トラック2・事前決済', trackPayT: '健診・治療パッケージ', trackPayD: '事前のお支払い・来院時の診療費全額に充当',
      selectLabel: '項目を選択',
      gFree: '一般診療の予約（予約金0ウォン）', gCheck: '健康診断', gInternal: '内科・膵炎', gSkin: '皮膚・耳・レーザー',
      priceLabel: 'お支払い金額', priceNote: '来院時の診療費全額に充当されます。',
      priceNoteFree: '予約金はありません。診察料5,000ウォンは来院時にお支払いください。',
      freePrice: '予約金0ウォン',
      m1k: '方法1', m1t: 'NAVER予約・カード／NAVERペイ前払い', m1d: 'NAVER予約で日時を選び、NAVERペイはもちろん、クレジットカード・デビットカードでもそのまま事前決済できます。NAVERペイ会員でなくてもかまいません。',
      m1btn: 'NAVER予約を開く',
      bankAmt: '振込金額', bankMemo: '振込メモ',
      m2k: '方法2', m2t: '医院口座へ直接お振込み（手数料0ウォン）',
      m2d: '下記口座へ金額をお振込みのうえ、予約内容をお送りください。振込名義は保護者さまのお名前でお願いします。',
      bank: 'NH農協銀行', holderLabel: '口座名義', holder: '커비동물병원（アン・ジョングン）',
      copyAcct: '口座番号をコピー', copiedAcct: '口座番号をコピーしました。',
      m3k: '方法3', m3t: '予約確定のご連絡',
      m3d: '保護者さまのお名前とペットの情報を入力し、カカオトークで送るかお電話でお知らせください。予約を確定します。',
      fName: '保護者さまのお名前', fPet: 'ペットのお名前', fWeight: '体重(kg)', fDate: 'ご希望の日付', fTime: 'ご希望の時間',
      btnKakao: 'カカオトークで予約内容を送る', btnCall: '電話予約 +82-2-545-8952', btnCopyBooking: '予約内容をコピー',
      toastCopied: 'コピーしました。', toastBooking: '予約内容をコピーしました。カカオトークのチャンネルに貼り付けてください。',
      toastCopyFail: 'コピーできませんでした。長押しして手動でコピーしてください。',
      needFields: '保護者さまのお名前とペットのお名前をご入力ください。',
      legalTitle: '返金・変更とご案内',
      leg1: '一般診療の予約は予約金なしで無料です。',
      leg2: '健診・パッケージの事前決済は、来院時の診療費全額に充当されます。',
      leg3: '来院1日前までは100%返金し、日程の変更も可能です。',
      leg4: '本画面はオンライン診療ではなく、来院での健康診断・治療の事前予約です。',
      leg5: '表示金額は2026年12月時点の医院の定価です。ペットの状態により追加の検査・費用が必要な場合は、実施前にご案内します。',
      sumTitle: '【커비동물병원 事前予約】',
      lProduct: '項目', lGuardian: '保護者', lPet: 'ペット', lWhen: 'ご希望', lPay: 'お支払い',
      lPayBank: '医院口座へ事前決済', payVisit: '来院時にお支払い', none: '未入力',
      rowBtn: '事前予約', unit: 'ウォン'
    },
    zh: {
      btnBook: '预约与预付', btnFree: '免费预约', btnPay: '套餐预付',
      barTitle: '预约与预付说明',
      barDesc: '普通诊疗免预约金、免费预约；体检·治疗套餐可先行支付，来院时全额抵扣诊疗费。',
      barFreeTag: '免费', barFree: '普通诊疗 · 预约金0韩元 · 诊察费来院支付',
      barPayTag: '预付', barPay: '体检·治疗套餐 · 来院前1天可100%退款·改期',
      barLegal: '本页面为到院体检·治疗预约，并非线上诊疗。标示金额为2026年12月医院定价。',
      eyebrow: 'Pre-reservation',
      title: '预约与预付申请',
      sub: '选择项目后，可通过NAVER预约或医院账户办理。账户预付不收取手续费。',
      close: '关闭',
      trackFreeK: '通道1 · 免费', trackFreeT: '普通诊疗预约', trackFreeD: '预约金0韩元 · 诊察费5,000韩元来院支付',
      trackPayK: '通道2 · 预付', trackPayT: '体检 · 治疗套餐', trackPayD: '先支付 · 来院时全额抵扣诊疗费',
      selectLabel: '选择项目',
      gFree: '普通诊疗预约（预约金0韩元）', gCheck: '健康体检', gInternal: '内科 · 胰腺炎', gSkin: '皮肤 · 耳 · 激光',
      priceLabel: '支付金额', priceNote: '来院时全额抵扣诊疗费。',
      priceNoteFree: '无需预约金。诊察费5,000韩元请于来院时支付。',
      freePrice: '预约金0韩元',
      m1k: '方式1', m1t: 'NAVER预约 · 银行卡/NAVER Pay 预付', m1d: '在NAVER预约中选择日期和时间，可用NAVER Pay，也可直接用信用卡、借记卡预付，无需NAVER Pay会员。',
      m1btn: '打开NAVER预约',
      bankAmt: '转账金额', bankMemo: '转账备注',
      m2k: '方式2', m2t: '直接向医院账户预付（手续费0韩元）',
      m2d: '请将金额转入下方账户，并把预约内容发给我们。汇款人请填写监护人姓名。',
      bank: 'NH农协银行', holderLabel: '户名', holder: '커비동물병원（安贞根）',
      copyAcct: '复制账号', copiedAcct: '已复制账号。',
      m3k: '方式3', m3t: '发送预约确认信息',
      m3d: '填写监护人姓名和宠物信息，通过KakaoTalk发送或来电话告知，我们会为您确认预约。',
      fName: '监护人姓名', fPet: '宠物名字', fWeight: '体重(kg)', fDate: '希望日期', fTime: '希望时间',
      btnKakao: '通过KakaoTalk发送预约内容', btnCall: '电话预约 +82-2-545-8952', btnCopyBooking: '复制预约内容',
      toastCopied: '已复制。', toastBooking: '已复制预约内容。请粘贴到KakaoTalk频道。',
      toastCopyFail: '复制失败。请长按文字手动复制。',
      needFields: '请填写监护人姓名和宠物名字。',
      legalTitle: '退款 · 变更及说明',
      leg1: '普通诊疗预约免预约金，免费。',
      leg2: '体检·套餐预付金额将在来院时全额抵扣诊疗费。',
      leg3: '来院前1天可100%退款并更改日期。',
      leg4: '本页面不是线上诊疗，而是到院体检·治疗的事前预约。',
      leg5: '标示金额为2026年12月医院定价。如宠物状况需要追加检查或费用，我们会在实施前告知。',
      sumTitle: '【커비동물병원 预约】',
      lProduct: '项目', lGuardian: '监护人', lPet: '宠物', lWhen: '希望时间', lPay: '支付方式',
      lPayBank: '医院账户预付', payVisit: '来院时支付', none: '未填写',
      rowBtn: '预约', unit: '韩元'
    },
    'zh-tw': {
      btnBook: '預約與預付', btnFree: '免費預約', btnPay: '套餐預付',
      barTitle: '預約與預付說明',
      barDesc: '一般診療免預約金、免費預約；健檢·治療套餐可先行支付，來院時全額折抵診療費。',
      barFreeTag: '免費', barFree: '一般診療 · 預約金0韓元 · 診察費來院支付',
      barPayTag: '預付', barPay: '健檢·治療套餐 · 來院前1天可100%退款·改期',
      barLegal: '本頁面為到院健檢·治療預約，並非線上診療。標示金額為2026年12月醫院定價。',
      eyebrow: 'Pre-reservation',
      title: '預約與預付申請',
      sub: '選擇項目後，可透過NAVER預約或醫院帳戶辦理。帳戶預付不收取手續費。',
      close: '關閉',
      trackFreeK: '通道1 · 免費', trackFreeT: '一般診療預約', trackFreeD: '預約金0韓元 · 診察費5,000韓元來院支付',
      trackPayK: '通道2 · 預付', trackPayT: '健檢 · 治療套餐', trackPayD: '先支付 · 來院時全額折抵診療費',
      selectLabel: '選擇項目',
      gFree: '一般診療預約（預約金0韓元）', gCheck: '健康檢查', gInternal: '內科 · 胰臟炎', gSkin: '皮膚 · 耳 · 雷射',
      priceLabel: '支付金額', priceNote: '來院時全額折抵診療費。',
      priceNoteFree: '無需預約金。診察費5,000韓元請於來院時支付。',
      freePrice: '預約金0韓元',
      m1k: '方式1', m1t: 'NAVER預約 · 信用卡/NAVER Pay 預付', m1d: '在NAVER預約中選擇日期與時間，可用NAVER Pay，也可直接以信用卡、金融卡預付，無需NAVER Pay會員。',
      m1btn: '開啟NAVER預約',
      bankAmt: '匯款金額', bankMemo: '匯款備註',
      m2k: '方式2', m2t: '直接向醫院帳戶預付（手續費0韓元）',
      m2d: '請將款項匯入下方帳戶，並把預約內容傳給我們。匯款人請填寫監護人姓名。',
      bank: 'NH農協銀行', holderLabel: '戶名', holder: '커비동물병원（安貞根）',
      copyAcct: '複製帳號', copiedAcct: '已複製帳號。',
      m3k: '方式3', m3t: '傳送預約確認資訊',
      m3d: '填寫監護人姓名與寵物資訊，透過KakaoTalk傳送或來電告知，我們會為您確認預約。',
      fName: '監護人姓名', fPet: '寵物名字', fWeight: '體重(kg)', fDate: '希望日期', fTime: '希望時間',
      btnKakao: '透過KakaoTalk傳送預約內容', btnCall: '電話預約 +82-2-545-8952', btnCopyBooking: '複製預約內容',
      toastCopied: '已複製。', toastBooking: '已複製預約內容。請貼到KakaoTalk頻道。',
      toastCopyFail: '複製失敗。請長按文字手動複製。',
      needFields: '請填寫監護人姓名與寵物名字。',
      legalTitle: '退款 · 變更及說明',
      leg1: '一般診療預約免預約金，免費。',
      leg2: '健檢·套餐預付金額將於來院時全額折抵診療費。',
      leg3: '來院前1天可100%退款並更改日期。',
      leg4: '本頁面不是線上診療，而是到院健檢·治療的事前預約。',
      leg5: '標示金額為2026年12月醫院定價。如寵物狀況需要追加檢查或費用，我們會在實施前告知。',
      sumTitle: '【커비동물병원 預約】',
      lProduct: '項目', lGuardian: '監護人', lPet: '寵物', lWhen: '希望時間', lPay: '支付方式',
      lPayBank: '醫院帳戶預付', payVisit: '來院時支付', none: '未填寫',
      rowBtn: '預約', unit: '韓元'
    },
    es: {
      btnBook: 'Reservar y pagar', btnFree: 'Reserva gratuita', btnPay: 'Prepagar un paquete',
      barTitle: 'Reserva anticipada y prepago',
      barDesc: 'La consulta se reserva gratis, sin depósito. Los paquetes de chequeo y tratamiento se pueden prepagar y el importe completo se descuenta de la factura de la visita.',
      barFreeTag: 'Gratis', barFree: 'Consulta · sin depósito · la tarifa se paga en la clínica',
      barPayTag: 'Prepago', barPay: 'Paquete de chequeo/tratamiento · reembolso del 100 % o cambio de fecha hasta 1 día antes',
      barLegal: 'No es telemedicina: es una reserva para un chequeo o tratamiento presencial en la clínica. Precios de la clínica a diciembre de 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Solicitud de reserva y prepago',
      sub: 'Elija un concepto y siga con la reserva de NAVER o una transferencia a la cuenta de la clínica. El prepago por transferencia no tiene comisión.',
      close: 'Cerrar',
      trackFreeK: 'Vía 1 · Gratis', trackFreeT: 'Reserva de consulta', trackFreeD: 'Sin depósito · la tarifa de 5.000 wones se paga en la clínica',
      trackPayK: 'Vía 2 · Prepago', trackPayT: 'Paquete de chequeo y tratamiento', trackPayD: 'Pagado por adelantado · se descuenta completo de la factura',
      selectLabel: 'Elija un concepto',
      gFree: 'Reserva de consulta (sin depósito)', gCheck: 'Chequeo de salud', gInternal: 'Medicina interna · pancreatitis', gSkin: 'Piel · oídos · láser',
      priceLabel: 'Importe', priceNote: 'Se descuenta completo de la factura de la visita.',
      priceNoteFree: 'No hay depósito. La tarifa de consulta de 5.000 wones se paga en la clínica.',
      freePrice: 'Sin depósito',
      m1k: 'Opción 1', m1t: 'Reserva NAVER · pago con tarjeta o NAVER Pay', m1d: 'Elija fecha y hora en la reserva de NAVER y pague por adelantado con NAVER Pay o con cualquier tarjeta de crédito o débito. No hace falta tener cuenta de NAVER Pay.',
      m1btn: 'Abrir la reserva de NAVER',
      bankAmt: 'Importe a transferir', bankMemo: 'Concepto de la transferencia',
      m2k: 'Opción 2', m2t: 'Pago directo a la cuenta de la clínica (sin comisión)',
      m2d: 'Transfiera el importe a la cuenta de abajo y envíenos los datos de la reserva. Indique el nombre del tutor como remitente.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Titular', holder: 'Kerby Animal Hospital (Ahn Jeonggeun)',
      copyAcct: 'Copiar número de cuenta', copiedAcct: 'Número de cuenta copiado.',
      m3k: 'Opción 3', m3t: 'Enviar los datos de la reserva',
      m3d: 'Escriba su nombre y los datos de su mascota, y envíelos por KakaoTalk o llámenos para confirmar la reserva.',
      fName: 'Nombre del tutor', fPet: 'Nombre de la mascota', fWeight: 'Peso (kg)', fDate: 'Fecha deseada', fTime: 'Hora deseada',
      btnKakao: 'Enviar los datos por KakaoTalk', btnCall: 'Llamar +82-2-545-8952', btnCopyBooking: 'Copiar los datos',
      toastCopied: 'Copiado.', toastBooking: 'Datos copiados. Péguelos en el canal de KakaoTalk.',
      toastCopyFail: 'No se pudo copiar. Mantenga pulsado el texto para copiarlo manualmente.',
      needFields: 'Escriba el nombre del tutor y el de la mascota.',
      legalTitle: 'Reembolsos, cambios y avisos',
      leg1: 'La reserva de una consulta es gratuita, sin depósito.',
      leg2: 'El paquete de chequeo o tratamiento prepagado se descuenta completo de la factura de la visita.',
      leg3: 'Reembolso del 100 % y cambio de fecha hasta 1 día antes de la visita.',
      leg4: 'No es telemedicina; es una reserva previa para un chequeo o tratamiento en la clínica.',
      leg5: 'Los precios son las tarifas de la clínica a diciembre de 2026. Si el estado de la mascota requiere pruebas o costes adicionales, se lo indicamos antes de realizarlos.',
      sumTitle: '[Kerby Animal Hospital · reserva]',
      lProduct: 'Concepto', lGuardian: 'Tutor', lPet: 'Mascota', lWhen: 'Preferencia', lPay: 'Pago',
      lPayBank: 'Prepago a la cuenta de la clínica', payVisit: 'se paga en la clínica', none: 'sin indicar',
      rowBtn: 'Reservar', unit: 'wones'
    },
    fr: {
      btnBook: 'Réserver et payer', btnFree: 'Réservation gratuite', btnPay: 'Prépayez un forfait',
      barTitle: 'Réservation et prépaiement',
      barDesc: 'Une consultation se réserve gratuitement, sans acompte. Les forfaits de bilan et de traitement peuvent être prépayés : le montant est intégralement déduit de la facture de la visite.',
      barFreeTag: 'Gratuit', barFree: 'Consultation · sans acompte · honoraires réglés sur place',
      barPayTag: 'Prépayer', barPay: 'Forfait bilan/traitement · remboursement à 100 % ou report jusqu\'à 1 jour avant',
      barLegal: 'Il ne s\'agit pas de téléconsultation, mais d\'une réservation pour un examen ou un traitement à la clinique. Tarifs de la clinique en décembre 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Demande de réservation et de prépaiement',
      sub: 'Choisissez une prestation, puis réservez via NAVER ou réglez par virement sur le compte de la clinique. Le prépaiement par virement est sans frais.',
      close: 'Fermer',
      trackFreeK: 'Volet 1 · Gratuit', trackFreeT: 'Réservation de consultation', trackFreeD: 'Sans acompte · les 5 000 wons d\'honoraires sont réglés sur place',
      trackPayK: 'Volet 2 · Prépayer', trackPayT: 'Forfait bilan et traitement', trackPayD: 'Payé d\'avance · déduit en totalité de la facture',
      selectLabel: 'Choisir une prestation',
      gFree: 'Réservation de consultation (sans acompte)', gCheck: 'Bilan de santé', gInternal: 'Médecine interne · pancréatite', gSkin: 'Peau · oreilles · laser',
      priceLabel: 'Montant', priceNote: 'Déduit en totalité de la facture de la visite.',
      priceNoteFree: 'Aucun acompte. Les 5 000 wons d\'honoraires se règlent sur place.',
      freePrice: 'Sans acompte',
      m1k: 'Option 1', m1t: 'Réservation NAVER · carte bancaire ou NAVER Pay', m1d: 'Choisissez la date et l\'heure dans la réservation NAVER, puis payez d\'avance avec NAVER Pay ou par carte bancaire (crédit ou débit). Aucun compte NAVER Pay n\'est nécessaire.',
      m1btn: 'Ouvrir la réservation NAVER',
      bankAmt: 'Montant à virer', bankMemo: 'Libellé du virement',
      m2k: 'Option 2', m2t: 'Paiement direct sur le compte de la clinique (sans frais)',
      m2d: 'Virez le montant sur le compte ci-dessous et envoyez-nous les détails de la réservation. Indiquez le nom du propriétaire comme donneur d\'ordre.',
      bank: 'NH Nonghyup Bank', holderLabel: 'Titulaire', holder: 'Kerby Animal Hospital (Ahn Jeonggeun)',
      copyAcct: 'Copier le numéro de compte', copiedAcct: 'Numéro de compte copié.',
      m3k: 'Option 3', m3t: 'Envoyer les détails de la réservation',
      m3d: 'Indiquez votre nom et les informations de votre animal, puis envoyez-les par KakaoTalk ou appelez-nous pour confirmer la réservation.',
      fName: 'Nom du propriétaire', fPet: 'Nom de l\'animal', fWeight: 'Poids (kg)', fDate: 'Date souhaitée', fTime: 'Heure souhaitée',
      btnKakao: 'Envoyer les détails par KakaoTalk', btnCall: 'Appeler le +82-2-545-8952', btnCopyBooking: 'Copier les détails',
      toastCopied: 'Copié.', toastBooking: 'Détails copiés. Collez-les dans le canal KakaoTalk.',
      toastCopyFail: 'Copie impossible. Appuyez longuement sur le texte pour le copier.',
      needFields: 'Indiquez le nom du propriétaire et celui de l\'animal.',
      legalTitle: 'Remboursement, modification et informations',
      leg1: 'La réservation d\'une consultation est gratuite, sans acompte.',
      leg2: 'Le forfait de bilan ou de traitement prépayé est déduit en totalité de la facture de la visite.',
      leg3: 'Remboursement à 100 % et report possibles jusqu\'à 1 jour avant la visite.',
      leg4: 'Ce n\'est pas une téléconsultation, mais une réservation préalable pour un examen ou un traitement à la clinique.',
      leg5: 'Les prix sont ceux de la clinique en décembre 2026. Si l\'état de l\'animal nécessite des examens ou des frais supplémentaires, nous vous le signalons avant de les réaliser.',
      sumTitle: '[Kerby Animal Hospital · réservation]',
      lProduct: 'Prestation', lGuardian: 'Propriétaire', lPet: 'Animal', lWhen: 'Souhait', lPay: 'Paiement',
      lPayBank: 'Prépaiement sur le compte de la clinique', payVisit: 'réglé sur place', none: 'non renseigné',
      rowBtn: 'Réserver', unit: 'wons'
    },
    ru: {
      btnBook: 'Запись и оплата', btnFree: 'Бесплатная запись', btnPay: 'Предоплата пакета',
      barTitle: 'Предварительная запись и предоплата',
      barDesc: 'Обычный приём — бесплатная запись без предоплаты. Пакеты обследования и лечения можно оплатить заранее: сумма полностью вычитается из счёта за визит.',
      barFreeTag: 'Бесплатно', barFree: 'Приём · без предоплаты · оплата в клинике',
      barPayTag: 'Предоплата', barPay: 'Пакет обследования/лечения · возврат 100% или перенос до 1 дня',
      barLegal: 'Это не телемедицина, а предварительная запись на обследование или лечение в клинике. Цены — тарифы клиники на декабрь 2026 года.',
      eyebrow: 'Pre-reservation',
      title: 'Заявка на запись и предоплату',
      sub: 'Выберите услугу и запишитесь через NAVER или оплатите переводом на счёт клиники. Предоплата переводом — без комиссии.',
      close: 'Закрыть',
      trackFreeK: 'Вариант 1 · Бесплатно', trackFreeT: 'Запись на приём', trackFreeD: 'Без предоплаты · 5 000 вон оплачиваются в клинике',
      trackPayK: 'Вариант 2 · Предоплата', trackPayT: 'Пакет обследования и лечения', trackPayD: 'Оплачено заранее · полностью вычитается из счёта',
      selectLabel: 'Выберите услугу',
      gFree: 'Запись на приём (без предоплаты)', gCheck: 'Обследование', gInternal: 'Терапия · панкреатит', gSkin: 'Кожа · уши · лазер',
      priceLabel: 'Сумма', priceNote: 'Полностью вычитается из счёта за визит.',
      priceNoteFree: 'Предоплата не нужна. Приём 5 000 вон оплачивается в клинике.',
      freePrice: 'Без предоплаты',
      m1k: 'Способ 1', m1t: 'Запись NAVER · оплата картой или NAVER Pay', m1d: 'Выберите дату и время в записи NAVER и оплатите заранее через NAVER Pay или любой кредитной либо дебетовой картой. Аккаунт NAVER Pay не требуется.',
      m1btn: 'Открыть запись NAVER',
      bankAmt: 'Сумма перевода', bankMemo: 'Назначение платежа',
      m2k: 'Способ 2', m2t: 'Оплата напрямую на счёт клиники (без комиссии)',
      m2d: 'Переведите сумму на счёт ниже и пришлите нам данные записи. В назначении платежа укажите имя владельца.',
      bank: 'NH Nonghyup Bank (농협은행)', holderLabel: 'Владелец счёта', holder: 'Kerby Animal Hospital (안정근)',
      copyAcct: 'Скопировать номер счёта', copiedAcct: 'Номер счёта скопирован.',
      m3k: 'Способ 3', m3t: 'Отправить данные записи',
      m3d: 'Укажите своё имя и данные питомца, отправьте их в KakaoTalk или позвоните нам для подтверждения записи.',
      fName: 'Имя владельца', fPet: 'Кличка питомца', fWeight: 'Вес (кг)', fDate: 'Желаемая дата', fTime: 'Желаемое время',
      btnKakao: 'Отправить данные в KakaoTalk', btnCall: 'Позвонить +82-2-545-8952', btnCopyBooking: 'Скопировать данные',
      toastCopied: 'Скопировано.', toastBooking: 'Данные записи скопированы. Вставьте их в канал KakaoTalk.',
      toastCopyFail: 'Не удалось скопировать. Нажмите и удерживайте текст, чтобы скопировать вручную.',
      needFields: 'Укажите имя владельца и кличку питомца.',
      legalTitle: 'Возврат, изменения и примечания',
      leg1: 'Запись на обычный приём бесплатна и без предоплаты.',
      leg2: 'Предоплата пакета обследования или лечения полностью вычитается из счёта за визит.',
      leg3: 'Возврат 100% и перенос возможны не позднее чем за 1 день до визита.',
      leg4: 'Это не телемедицина, а предварительная запись на обследование или лечение в клинике.',
      leg5: 'Цены — стандартные тарифы клиники на декабрь 2026 года. Если состояние питомца требует дополнительных исследований или расходов, мы сообщаем об этом до их проведения.',
      sumTitle: '[Kerby Animal Hospital · запись]',
      lProduct: 'Услуга', lGuardian: 'Владелец', lPet: 'Питомец', lWhen: 'Пожелание', lPay: 'Оплата',
      lPayBank: 'Предоплата на счёт клиники', payVisit: 'оплата в клинике', none: 'не указано',
      rowBtn: 'Запись', unit: 'вон'
    },
    vi: {
      btnBook: 'Đặt trước & thanh toán', btnFree: 'Đặt lịch miễn phí', btnPay: 'Trả trước gói dịch vụ',
      barTitle: 'Đặt lịch trước và trả trước',
      barDesc: 'Khám thường đặt lịch miễn phí, không cần đặt cọc. Gói khám sức khoẻ và điều trị có thể trả trước; toàn bộ số tiền được trừ vào hoá đơn khi đến khám.',
      barFreeTag: 'Miễn phí', barFree: 'Khám thường · không đặt cọc · phí khám trả tại phòng khám',
      barPayTag: 'Trả trước', barPay: 'Gói khám/điều trị · hoàn 100% hoặc đổi lịch đến 1 ngày trước',
      barLegal: 'Đây không phải khám trực tuyến mà là đặt lịch khám/điều trị tại phòng khám. Giá niêm yết của phòng khám tại tháng 12 năm 2026.',
      eyebrow: 'Pre-reservation',
      title: 'Đăng ký đặt lịch và trả trước',
      sub: 'Chọn dịch vụ rồi đặt qua NAVER hoặc chuyển khoản vào tài khoản phòng khám. Trả trước bằng chuyển khoản không mất phí.',
      close: 'Đóng',
      trackFreeK: 'Nhóm 1 · Miễn phí', trackFreeT: 'Đặt lịch khám thường', trackFreeD: 'Không đặt cọc · phí khám 5.000 won trả tại phòng khám',
      trackPayK: 'Nhóm 2 · Trả trước', trackPayT: 'Gói khám và điều trị', trackPayD: 'Trả trước · trừ toàn bộ vào hoá đơn khi đến khám',
      selectLabel: 'Chọn dịch vụ',
      gFree: 'Đặt lịch khám thường (không đặt cọc)', gCheck: 'Khám sức khoẻ', gInternal: 'Nội khoa · viêm tuỵ', gSkin: 'Da · tai · laser',
      priceLabel: 'Số tiền', priceNote: 'Được trừ toàn bộ vào hoá đơn khi đến khám.',
      priceNoteFree: 'Không cần đặt cọc. Phí khám 5.000 won trả tại phòng khám.',
      freePrice: 'Không đặt cọc',
      m1k: 'Cách 1', m1t: 'Đặt lịch NAVER · thanh toán bằng thẻ hoặc NAVER Pay', m1d: 'Chọn ngày và giờ trong đặt lịch NAVER rồi thanh toán trước bằng NAVER Pay hoặc thẻ tín dụng, thẻ ghi nợ. Không cần tài khoản NAVER Pay.',
      m1btn: 'Mở đặt lịch NAVER',
      bankAmt: 'Số tiền chuyển khoản', bankMemo: 'Nội dung chuyển khoản',
      m2k: 'Cách 2', m2t: 'Trả trực tiếp vào tài khoản phòng khám (không phí)',
      m2d: 'Chuyển số tiền vào tài khoản bên dưới và gửi cho chúng tôi nội dung đặt lịch. Vui lòng ghi tên người giám hộ là người chuyển tiền.',
      bank: 'Ngân hàng NH Nonghyup', holderLabel: 'Chủ tài khoản', holder: 'Kerby Animal Hospital (Ahn Jeonggeun)',
      copyAcct: 'Sao chép số tài khoản', copiedAcct: 'Đã sao chép số tài khoản.',
      m3k: 'Cách 3', m3t: 'Gửi nội dung xác nhận đặt lịch',
      m3d: 'Điền tên người giám hộ và thông tin thú cưng rồi gửi qua KakaoTalk hoặc gọi điện để xác nhận đặt lịch.',
      fName: 'Tên người giám hộ', fPet: 'Tên thú cưng', fWeight: 'Cân nặng (kg)', fDate: 'Ngày mong muốn', fTime: 'Giờ mong muốn',
      btnKakao: 'Gửi nội dung qua KakaoTalk', btnCall: 'Gọi +82-2-545-8952', btnCopyBooking: 'Sao chép nội dung đặt lịch',
      toastCopied: 'Đã sao chép.', toastBooking: 'Đã sao chép nội dung đặt lịch. Hãy dán vào kênh KakaoTalk.',
      toastCopyFail: 'Không sao chép được. Hãy nhấn giữ văn bản để sao chép thủ công.',
      needFields: 'Vui lòng nhập tên người giám hộ và tên thú cưng.',
      legalTitle: 'Hoàn tiền, thay đổi và lưu ý',
      leg1: 'Đặt lịch khám thường miễn phí, không đặt cọc.',
      leg2: 'Gói khám hoặc điều trị trả trước được trừ toàn bộ vào hoá đơn khi đến khám.',
      leg3: 'Hoàn 100% và đổi lịch được đến 1 ngày trước khi đến khám.',
      leg4: 'Đây không phải khám trực tuyến mà là đặt lịch trước để khám hoặc điều trị tại phòng khám.',
      leg5: 'Giá hiển thị là giá niêm yết của phòng khám tại tháng 12 năm 2026. Nếu tình trạng thú cưng cần thêm xét nghiệm hoặc chi phí, chúng tôi thông báo trước khi thực hiện.',
      sumTitle: '[Kerby Animal Hospital · đặt lịch]',
      lProduct: 'Dịch vụ', lGuardian: 'Người giám hộ', lPet: 'Thú cưng', lWhen: 'Mong muốn', lPay: 'Thanh toán',
      lPayBank: 'Trả trước vào tài khoản phòng khám', payVisit: 'trả tại phòng khám', none: 'chưa điền',
      rowBtn: 'Đặt trước', unit: 'won'
    },
    th: {
      btnBook: 'จองและชำระเงิน', btnFree: 'จองฟรี', btnPay: 'ชำระแพ็กเกจล่วงหน้า',
      barTitle: 'การจองล่วงหน้า · การชำระล่วงหน้า',
      barDesc: 'การตรวจปกติจองฟรีโดยไม่มีเงินมัดจำ ส่วนแพ็กเกจตรวจสุขภาพและการรักษาชำระล่วงหน้าได้ และยอดที่ชำระจะหักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      barFreeTag: 'ฟรี', barFree: 'ตรวจปกติ · ไม่มีเงินมัดจำ · ชำระค่าตรวจที่คลินิก',
      barPayTag: 'ชำระล่วงหน้า', barPay: 'แพ็กเกจตรวจ/รักษา · คืนเงิน 100% หรือเลื่อนนัดได้จนถึง 1 วันก่อน',
      barLegal: 'นี่คือการนัดหมายเพื่อเข้ารับการตรวจหรือรักษาที่คลินิก ไม่ใช่การรักษาทางไกล ราคาที่แสดงเป็นราคาปกติของคลินิก ณ เดือนธันวาคม 2026',
      eyebrow: 'Pre-reservation',
      title: 'จองล่วงหน้า · ชำระล่วงหน้า',
      sub: 'เลือกสินค้า แล้วดำเนินการผ่านการจองของ NAVER หรือโอนเงินเข้าบัญชีคลินิก การชำระล่วงหน้าทางบัญชีไม่มีค่าธรรมเนียม',
      close: 'ปิด',
      trackFreeK: 'ช่องทาง 1 · ฟรี', trackFreeT: 'จองตรวจปกติ', trackFreeD: 'ไม่มีเงินมัดจำ · ค่าตรวจ 5,000 วอน ชำระที่คลินิก',
      trackPayK: 'ช่องทาง 2 · ชำระล่วงหน้า', trackPayT: 'แพ็กเกจตรวจ · รักษา', trackPayD: 'ชำระล่วงหน้า · หักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      selectLabel: 'เลือกสินค้า',
      gFree: 'จองตรวจปกติ (ไม่มีเงินมัดจำ)', gCheck: 'ตรวจสุขภาพ', gInternal: 'อายุรกรรม · ตับอ่อนอักเสบ', gSkin: 'ผิวหนัง · หู · เลเซอร์',
      priceLabel: 'ยอดชำระ', priceNote: 'หักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      priceNoteFree: 'ไม่มีเงินมัดจำ ค่าตรวจ 5,000 วอนชำระเมื่อเข้ารับบริการ',
      freePrice: 'ไม่มีเงินมัดจำ',
      m1k: 'วิธีที่ 1', m1t: 'NAVER Booking · ชำระด้วยบัตรหรือ NAVER Pay', m1d: 'เลือกวันและเวลาใน NAVER Booking แล้วชำระล่วงหน้าด้วย NAVER Pay หรือบัตรเครดิต/เดบิตได้ทันที ไม่จำเป็นต้องเป็นสมาชิก NAVER Pay',
      m1btn: 'ไปที่ NAVER Booking',
      bankAmt: 'ยอดโอน', bankMemo: 'บันทึกการโอน',
      m2k: 'วิธีที่ 2', m2t: 'ชำระล่วงหน้าทางบัญชีคลินิก (ไม่มีค่าธรรมเนียม)',
      m2d: 'โอนยอดสินค้าเข้าบัญชีด้านล่างและส่งรายละเอียดการจองมาให้เรา โปรดใช้ชื่อผู้ปกครองเป็นชื่อผู้โอน',
      bank: 'ธนาคาร NH Nonghyup', holderLabel: 'ชื่อบัญชี', holder: 'Kerby Animal Hospital (อัน จองกึน)',
      copyAcct: 'คัดลอกเลขบัญชี', copiedAcct: 'คัดลอกเลขบัญชีแล้ว',
      m3k: 'วิธีที่ 3', m3t: 'ส่งรายละเอียดการจอง',
      m3d: 'กรอกชื่อผู้ปกครองและข้อมูลของสัตว์ แล้วส่งทาง KakaoTalk หรือโทรหาเราเพื่อยืนยันการจอง',
      fName: 'ชื่อผู้ปกครอง', fPet: 'ชื่อสัตว์เลี้ยง', fWeight: 'น้ำหนัก (กก.)', fDate: 'วันที่ต้องการ', fTime: 'เวลาที่ต้องการ',
      btnKakao: 'ส่งรายละเอียดการจองทาง KakaoTalk', btnCall: 'โทร 02-545-8952', btnCopyBooking: 'คัดลอกรายละเอียดการจอง',
      toastCopied: 'คัดลอกแล้ว', toastBooking: 'คัดลอกรายละเอียดการจองแล้ว วางในช่อง KakaoTalk ได้เลย',
      toastCopyFail: 'คัดลอกไม่สำเร็จ โปรดกดข้อความค้างไว้เพื่อคัดลอกเอง',
      needFields: 'โปรดกรอกชื่อผู้ปกครองและชื่อสัตว์เลี้ยง',
      legalTitle: 'การคืนเงิน · การเลื่อนนัด และข้อควรทราบ',
      leg1: 'การจองตรวจปกติไม่มีค่าใช้จ่ายและไม่มีเงินมัดจำ',
      leg2: 'แพ็กเกจตรวจสุขภาพ · รักษาที่ชำระล่วงหน้าจะหักจากค่าบริการทั้งหมดเมื่อเข้ารับบริการ',
      leg3: 'คืนเงิน 100% และเลื่อนนัดได้จนถึง 1 วันก่อนเข้ารับบริการ',
      leg4: 'นี่ไม่ใช่การรักษาทางไกล แต่เป็นการจองล่วงหน้าเพื่อเข้ารับการตรวจ · รักษาที่คลินิก',
      leg5: 'ราคาที่แสดงเป็นราคาปกติของคลินิก ณ เดือนธันวาคม 2026 หากสภาพของสัตว์ต้องตรวจหรือมีค่าใช้จ่ายเพิ่ม เราแจ้งก่อนดำเนินการ',
      sumTitle: '[Kerby Animal Hospital · จองล่วงหน้า]',
      lProduct: 'สินค้า', lGuardian: 'ผู้ปกครอง', lPet: 'สัตว์เลี้ยง', lWhen: 'วันเวลา', lPay: 'การชำระ',
      lPayBank: 'ชำระล่วงหน้าทางบัญชีคลินิก', payVisit: 'ชำระเมื่อเข้ารับบริการ', none: 'ยังไม่กรอก',
      rowBtn: 'จองล่วงหน้า', unit: 'วอน'
    }
  };

  /* ------------------------------------------------------------------
     상품 카탈로그 (가격은 병원 정가 / 마이펫플러스 회원가와 동일)
     n: { 언어: [선택기에 보이는 이름, (표 안에서 매칭할 다른 표기...)] }
     ------------------------------------------------------------------ */
  var PRODUCTS = [
    { key: 'general', group: 'free', price: 0, n: {
      ko: ['일반 진료 예약 (예약금 0원)'],
      en: ['Routine visit booking (no deposit)'],
      ja: ['一般診療の予約（予約金0ウォン）'],
      zh: ['普通诊疗预约（预约金0韩元）'],
      'zh-tw': ['一般診療預約（預約金0韓元）'],
      es: ['Reserva de consulta (sin depósito)'],
      fr: ['Réservation de consultation (sans acompte)'],
      ru: ['Запись на приём (без предоплаты)'],
      vi: ['Đặt lịch khám thường (không đặt cọc)'], th: ['จองตรวจปกติ (ไม่มีเงินมัดจำ)'] } },

    { key: 'check-basic', group: 'check', price: 90000, n: {
      ko: ['일반 건강검진'], en: ['Basic screening'], ja: ['一般健康診断'], zh: ['一般健康体检'], 'zh-tw': ['一般健康檢查'],
      es: ['Chequeo básico'], fr: ['Bilan de base'], ru: ['Базовый осмотр'], vi: ['Khám sức khoẻ cơ bản'], th: ['ตรวจสุขภาพพื้นฐาน'] } },
    { key: 'check-std', group: 'check', price: 132000, n: {
      ko: ['스탠다드 건강검진'], en: ['Standard screening'], ja: ['スタンダード健康診断'], zh: ['标准健康体检'], 'zh-tw': ['標準健康檢查'],
      es: ['Chequeo estándar'], fr: ['Bilan standard'], ru: ['Стандартный осмотр'], vi: ['Khám tiêu chuẩn'], th: ['ตรวจสุขภาพมาตรฐาน'] } },
    { key: 'check-prem', group: 'check', price: 179000, n: {
      ko: ['프리미엄 건강검진'], en: ['Premium screening'], ja: ['プレミアム健康診断'], zh: ['高级健康体检'], 'zh-tw': ['高階健康檢查'],
      es: ['Chequeo premium'], fr: ['Bilan premium'], ru: ['Премиальный осмотр'], vi: ['Khám cao cấp'], th: ['ตรวจสุขภาพพรีเมียม'] } },
    { key: 'check-adv-basic', group: 'check', price: 219000, n: {
      ko: ['일반 정밀 건강검진'], en: ['Advanced basic screening'], ja: ['一般 精密健康診断'], zh: ['一般精密健康体检'], 'zh-tw': ['一般精密健康檢查'],
      es: ['Chequeo avanzado básico'], fr: ['Bilan avancé de base'], ru: ['Расширенный базовый осмотр'], vi: ['Khám chuyên sâu cơ bản'], th: ['ตรวจสุขภาพละเอียดพื้นฐาน'] } },
    { key: 'check-adv-std', group: 'check', price: 279000, n: {
      ko: ['스탠다드 정밀 건강검진'], en: ['Advanced standard screening'], ja: ['スタンダード 精密健康診断'], zh: ['标准精密健康体检'], 'zh-tw': ['標準精密健康檢查'],
      es: ['Chequeo avanzado estándar'], fr: ['Bilan avancé standard'], ru: ['Расширенный стандартный осмотр'], vi: ['Khám chuyên sâu tiêu chuẩn'], th: ['ตรวจสุขภาพละเอียดมาตรฐาน'] } },
    { key: 'check-adv-prem', group: 'check', price: 359000, n: {
      ko: ['프리미엄 정밀 건강검진'], en: ['Advanced premium screening'], ja: ['プレミアム 精密健康診断'], zh: ['高级精密健康体检'], 'zh-tw': ['高階精密健康檢查'],
      es: ['Chequeo avanzado premium'], fr: ['Bilan avancé premium'], ru: ['Расширенный премиальный осмотр'], vi: ['Khám chuyên sâu cao cấp'], th: ['ตรวจสุขภาพละเอียดพรีเมียม'] } },

    { key: 'pancreas', group: 'internal', price: 249000, n: {
      ko: ['췌장염 치료 패키지'], en: ['Pancreatitis care package'], ja: ['膵炎治療パッケージ'], zh: ['胰腺炎治疗套餐'], 'zh-tw': ['胰腺炎治療套餐'],
      es: ['Paquete de tratamiento de pancreatitis'], fr: ['Forfait traitement pancréatite'], ru: ['Пакет лечения панкреатита'], vi: ['Gói điều trị viêm tuỵ'], th: ['แพ็กเกจรักษาตับอ่อนอักเสบ'] } },
    { key: 'pancreas-prem', group: 'internal', price: 599000, n: {
      ko: ['췌장염 프리미엄 패키지'], en: ['Pancreatitis premium package'], ja: ['膵炎プレミアムパッケージ'], zh: ['胰腺炎高级套餐'], 'zh-tw': ['胰腺炎高級套餐'],
      es: ['Paquete premium de pancreatitis'], fr: ['Forfait premium pancréatite'], ru: ['Премиальный пакет при панкреатите'], vi: ['Gói cao cấp viêm tuỵ'], th: ['แพ็กเกจตับอ่อนอักเสบพรีเมียม'] } },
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
    var SEP = { es: '.', fr: '.', ru: '.', vi: '.' };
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

    /* 계좌이체 금액·메모 자동 연동 (무료 예약에서는 숨김) */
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
        : t('payVisit'))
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
