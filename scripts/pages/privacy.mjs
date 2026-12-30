// Privacy policy (site information page, linked from the footer and from the app's Privacy dialog).
// Includes the external-transmission notice required in Japan (電気通信事業法の外部送信規律).
// Update `modified` and the dates at the end when the content changes (for example when a service is added).
const ISSUES = "https://github.com/ktkwmr/NoteNamer/issues";
const CLOUDFLARE = "https://www.cloudflare.com/privacypolicy/";
const GOOGLE = "https://policies.google.com/privacy";
const GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites";
const GOOGLE_ADS = "https://policies.google.com/technologies/ads";
const ADS_SETTINGS = "https://adssettings.google.com/";
const ABOUTADS = "https://www.aboutads.info/";

export default {
  slug: "privacy",
  schemaType: "WebPage",
  modified: "2026-11-28",
  langs: ["ko"], // English and Japanese: ktkwmr.com/privacy/ (one page for every app)
  elsewhere: { en: "/privacy/#notenamer", ja: "/ja/privacy/#notenamer" },
  ko: {
    title: "개인정보 처리방침",
    heading: "개인정보 처리방침",
    nav: "개인정보 처리방침",
    description:
      "Note Namer의 정보 처리 방침. 악보는 기기 안에서만 읽고 업로드하지 않는다는 것, 브라우저에 저장하는 데이터, 외부 서비스(Cloudflare)로의 전송, 접속 분석(동의한 경우에만 Google 애널리틱스), 쿠키, 앱 화면의 Google AdSense 광고에 대해.",
    body: () => `
<p class="lead">이 방침은 Note Namer(https://ktkwmr.com/notenamer/, 이하 “이 사이트”)에서 정보를 어떻게 다루는지 설명합니다. 요점은, 여러분이 연 사진·이미지·PDF를 모두 기기 안에서 읽으며 어디에도 보내지 않는다는 것입니다.</p>

<nav class="toc" aria-label="목차"><b>목차</b><ol>
  <li><a href="#app">앱에서 하는 일</a></li>
  <li><a href="#camera">카메라</a></li>
  <li><a href="#storage">브라우저에 저장하는 데이터</a></li>
  <li><a href="#external">외부 서비스로 보내는 정보</a></li>
  <li><a href="#cookies">쿠키와 광고</a></li>
  <li><a href="#analytics">접속 분석</a></li>
  <li><a href="#third-party">제3자 제공</a></li>
  <li><a href="#contact">문의</a></li>
  <li><a href="#changes">개정</a></li>
</ol></nav>

<h2 id="app">1. 앱에서 하는 일</h2>
<p>연 사진·이미지·PDF의 읽기(악보 인식과 템포 표시 인식)는 이 사이트에서 내려받아 여러분의 기기에서 실행되는 인식 엔진으로, 브라우저 안에서만 이루어집니다. 파일, 읽은 음표, 재생하는 소리가 운영자의 서버나 다른 누군가에게 보내지는 일은 없습니다. 이 사이트에는 회원 가입이 없으며, 이름이나 이메일 주소 같은 개인정보를 묻지 않습니다.</p>

<h2 id="camera">2. 카메라</h2>
<p>앱에서 사진을 찍을 때 브라우저가 카메라 사용 허가를 요청합니다. 카메라 영상은 여러분의 화면에만 표시되며, 찍은 사진은 연 파일과 같은 방식으로 기기 안에서 읽습니다. 사진을 저장하거나 어딘가로 보내지 않습니다. 사진을 찍었을 때나 카메라 화면을 닫았을 때 카메라를 끕니다.</p>

<h2 id="storage">3. 브라우저에 저장하는 데이터</h2>
<p>다음 데이터를 여러분의 기기의 브라우저 안에 저장합니다. 운영자에게 보내지지 않습니다.</p>
<ul>
  <li><b>최근 악보:</b> 다시 열 수 있도록 최근에 연 악보를 최대 10곡까지, 읽은 음표(MusicXML 텍스트)·제목·파일 이름·템포·조옮김 설정을 저장합니다. 사진·이미지·PDF 자체는 저장하지 않습니다. “기록 지우기”로 지울 수 있습니다.</li>
  <li><b>앱 파일과 인식 엔진:</b> 빨리 시작되도록, 연 이 사이트의 페이지와 인식 엔진(약 130MB)을 저장합니다.</li>
</ul>
<p>지우려면 브라우저 설정에서 이 사이트(ktkwmr.com)의 데이터(사이트 데이터·쿠키·저장소)를 삭제하세요.</p>

<h2 id="external">4. 외부 서비스로 보내는 정보</h2>
<p>이 사이트를 이용하면 여러분의 브라우저에서 다음 서비스로 정보가 전송됩니다. 이 목록은 일본 전기통신사업법의 외부 전송 규율에 따른 공표를 겸합니다.</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">전송처 (사업자)</th><th scope="col">전송 시점</th><th scope="col">전송되는 정보</th><th scope="col">이용 목적</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a> (Cloudflare, Inc.)</th><td data-label="시점:">모든 페이지·파일을 불러올 때(인식 엔진 내려받기 포함)</td><td data-label="전송되는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 요청한 URL, 일시</td><td data-label="이용 목적:">이 사이트의 제공, 보안 확보, 운영을 위한 접속 기록</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a> (Cloudflare, Inc.)</th><td data-label="시점:">페이지를 열 때</td><td data-label="전송되는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 본 페이지의 URL, 유입 경로, 페이지 로딩 속도. 쿠키는 쓰지 않습니다.</td><td data-label="이용 목적:">페이지 조회 수 집계(“접속 분석” 항목 참고)</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Zaraz</a> (Cloudflare, Inc.)</th><td data-label="시점:">페이지를 열 때, 앱을 조작할 때(버튼을 눌렀을 때 등)</td><td data-label="전송되는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 본 페이지의 URL, 유입 경로, “접속 분석” 항목에 적은 조작 정보</td><td data-label="이용 목적:">쿠키 배너 표시와, 동의한 경우에만 Google 애널리틱스에 조작 정보를 넘기는 것</td></tr>
      <tr><th scope="row"><a href="${GOOGLE}" rel="noopener">Google 애널리틱스</a> (Google LLC)</th><td data-label="시점:">쿠키 배너에서 “Accept all”(모두 동의)을 고른 경우에만. 페이지를 열 때, 앱을 조작할 때. 여러분의 브라우저가 아니라 Cloudflare 서버에서 전송</td><td data-label="전송되는 정보:">브라우저마다의 무작위 ID, 본 페이지의 URL, 유입 경로, 브라우저 정보, 끝자리를 지운 IP 주소로 추정한 대략적인 지역, “접속 분석” 항목에 적은 조작 정보</td><td data-label="이용 목적:">사이트가 어떻게 쓰이는지 알고 개선하는 것(“접속 분석” 항목 참고)</td></tr>
      <tr><th scope="row"><a href="${GOOGLE_ADS}" rel="noopener">Google AdSense</a> (Google LLC)</th><td data-label="시점:">앱 화면을 열 때(가이드 등의 페이지에서는 전송하지 않음)</td><td data-label="전송되는 정보:">쿠키 등의 식별자, IP 주소, 브라우저 정보(사용자 에이전트), 본 페이지의 URL, 유입 경로, 표시·클릭된 광고 정보</td><td data-label="이용 목적:">광고 표시(이 사이트나 다른 사이트의 방문 정보에 기반한 것 포함), 효과 측정, 부정 방지(“쿠키와 광고” 항목 참고)</td></tr>
    </tbody>
  </table>
</div>
<p>어떤 전송에도 악보의 내용은 포함되지 않습니다.</p>

<h2 id="cookies">5. 쿠키와 광고</h2>
<p>이 사이트는 접속 분석과, 앱 화면에서는 광고를 위해 쿠키를 사용합니다.</p>
<ul>
  <li><b>쿠키 배너에서의 선택:</b> 선택할 때 Cloudflare Zaraz가 저장하여 배너가 다시 나오지 않게 합니다. 선택은 ktkwmr.com의 모든 앱에 공통입니다.</li>
  <li><b>광고용 쿠키:</b> 앱 화면에서 Google과 그 파트너가 저장할 수 있습니다(아래 참고).</li>
  <li><b>Google 애널리틱스용 무작위 ID:</b> “Accept all”(모두 동의)을 고른 경우에만. 재방문을 세기 위한 것으로, 이름 같은 개인 정보는 포함하지 않습니다.</li>
</ul>
<p>선택은 각 페이지 아래의 “쿠키 설정”에서 언제든지 바꿀 수 있습니다(이 선택은 접속 분석에 관한 것입니다).</p>
<p><b>광고:</b> 앱 화면(가이드 등의 페이지 제외)에서는 <b>Google AdSense</b> 코드를 불러오며, 광고가 표시될 수 있습니다. 이에 따라 Google과 그 파트너가 광고용 쿠키를 저장할 수 있습니다. Google을 비롯한 제3자 광고 사업자는 쿠키를 사용하여, 사용자가 이 사이트나 다른 사이트를 과거에 방문한 정보를 바탕으로 광고를 게재합니다. Google은 광고 쿠키를 사용하여, Google과 그 파트너가 이 사이트나 인터넷상의 다른 사이트 방문 정보를 바탕으로 적절한 광고를 표시할 수 있게 합니다. 맞춤 광고는 <a href="${ADS_SETTINGS}" rel="noopener">Google 광고 설정</a>에서 끌 수 있습니다. 또 <a href="${ABOUTADS}" rel="noopener">www.aboutads.info</a>에서 제3자 광고 사업자가 맞춤 광고에 쿠키를 쓰는 것을 끌 수 있습니다. <a href="${GOOGLE_ADS}" rel="noopener">Google이 광고에서 쿠키를 사용하는 방식</a>도 참고하세요. EEA·영국·스위스에서는 맞춤 광고를 표시하기 전에 Google의 동의 메시지로 선택을 요청합니다. 악보의 내용이 광고 사업자에게 보내지는 일은 없습니다.</p>

<h2 id="analytics">6. 접속 분석</h2>
<p>이 사이트의 이용 상황을 알기 위해 <b>Cloudflare Web Analytics</b>를 사용합니다. 쿠키를 쓰지 않고 페이지 조회 수를 집계하는 것으로, 개인을 식별하거나 다른 사이트에 걸쳐 추적하지 않습니다.</p>
<p>또 앱과 가이드가 어떻게 쓰이는지 알고 개선하기 위해, 쿠키 배너에서 <b>동의한 경우에만</b> <b>Cloudflare Zaraz</b>를 통해 <b>Google 애널리틱스</b>를 사용합니다. 기록하는 정보는 다음과 같습니다.</p>
<ul>
  <li>본 페이지, 열어 둔 시간, 어디에서 왔는지(유입 경로)</li>
  <li>누른 버튼과 링크, 바꾼 설정(이름과, 설정은 그 값. “계이름: 도레미”, “조옮김: +2” 등)</li>
  <li>재생한 시간</li>
  <li>읽은 파일의 종류·개수·결과(“PDF 2개·3페이지를 40초에 읽음”, 오류의 종류 등), 계이름 표기, 인쇄·저장·공유한 형태(인쇄·이미지·MusicXML)와 페이지 수</li>
</ul>
<p>악보의 제목·파일 이름, 연 사진·이미지·PDF, 읽은 음표는 보내지 않습니다. 데이터는 Cloudflare 서버에서 IP 주소의 끝자리를 지운 뒤 Google로 보내며, 여러분의 브라우저가 Google에 직접 연결되지 않습니다. Google 신호와 광고 기능은 쓰지 않으며, 데이터 보존 기간은 14개월입니다. Google이 데이터를 어떻게 쓰는지는 <a href="${GOOGLE_PARTNERS}" rel="noopener">Google 서비스를 사용하는 사이트나 앱에서 수집한 정보를 Google이 사용하는 방법</a>을 보세요.</p>
<p>“Reject all”(모두 거부)을 고르거나 아무것도 고르지 않은 경우, Google 애널리틱스에는 아무것도 보내지 않습니다.</p>

<h2 id="third-party">7. 제3자 제공</h2>
<p>이 사이트는 개인을 식별할 수 있는 정보를 수집하지 않습니다. 법령에 따른 경우를 제외하고, 개인정보를 제3자에게 판매하거나 제공하지 않습니다.</p>

<h2 id="contact">8. 문의</h2>
<p>이 방침에 관한 질문은 이메일(<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>)이나 <a href="${ISSUES}" rel="noopener">GitHub Issues</a>로 보내 주세요. 운영자에 대해서는 <a href="../about/">운영자 정보</a>를 보세요.</p>

<h2 id="changes">9. 개정</h2>
<p>서비스 추가·종료 등 이 사이트의 변경에 맞춰 이 방침을 개정할 수 있습니다. 개정된 방침은 이 페이지에 게시한 때부터 적용됩니다.</p>
<p>제정일: 2026년 10월 22일 (최종 개정일: 2026년 12월 30일)</p>
`,
  },
};
