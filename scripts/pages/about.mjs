// Operator information (site information page, linked from the footer)
const ISSUES = "https://github.com/ktkwmr/NoteNamer/issues";
const REPO = "https://github.com/ktkwmr/NoteNamer";
const HOMR = "https://github.com/liebharc/homr";

export default {
  slug: "about",
  schemaType: "AboutPage",
  modified: "2026-10-22",
  langs: ["ko"], // English and Japanese: ktkwmr.com/about/ (one page for every app)
  elsewhere: { en: "/about/", ja: "/ja/about/" },
  ko: {
    title: "운영자 정보",
    heading: "운영자 정보",
    nav: "운영자 정보",
    description: "Note Namer 운영자 정보. 운영자, 문의처, 면책 사항, 저작권에 대해.",
    body: () => `
<div class="table-wrap">
  <table class="text stack">
    <tbody>
      <tr><th scope="row">사이트 이름</th><td>Note Namer</td></tr>
      <tr><th scope="row">URL</th><td><a href="/notenamer/ko/">https://ktkwmr.com/notenamer/ko/</a></td></tr>
      <tr><th scope="row">운영자</th><td>ktkwmr (개인 개발자)</td></tr>
      <tr><th scope="row">내용</th><td>악보 사진·이미지·PDF를 읽어 모든 음표 아래에 계이름(도레미·C D E·ドレミ 등)을 적고, 인쇄·공유할 수 있는 무료 웹 앱</td></tr>
      <tr><th scope="row">문의</th><td><a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> / <a href="${ISSUES}" rel="noopener">GitHub Issues</a></td></tr>
    </tbody>
  </table>
</div>

<h2 id="contact">문의</h2>
<p>질문·버그 신고·요청은 이메일(<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>)이나 <a href="${ISSUES}" rel="noopener">GitHub Issues</a>로 보내 주세요(Issues에 글을 쓰려면 GitHub 계정(무료)이 필요합니다).</p>
<p>Issues의 내용은 공개됩니다. 개인정보는 적지 마세요. 악보를 첨부할 때는 공개해도 되는 것(저작권이 만료된 곡이나 직접 만든 곡 등)만 첨부해 주세요. 읽기가 잘 안 되었을 때는 브라우저와 기기 종류, 악보에 대한 간단한 설명(예: <code>피아노·큰보표·3페이지</code>)이 있으면 도움이 됩니다.</p>

<h2 id="disclaimer">면책 사항</h2>
<ul>
  <li>앱은 악보를 자동으로 읽습니다. 읽은 음표·리듬·템포 등이나 이 사이트의 정보가 정확하고 완전하다고 보장하지 않습니다. 결과는 확인한 뒤에 사용해 주세요.</li>
  <li>악보는 사용이 허락된 것만 사용해 주세요. 앱이 악보를 어딘가로 보내는 일은 없지만, 읽은 결과(저장한 MusicXML 등)의 이용은 본인의 책임입니다.</li>
  <li>이 사이트의 이용으로 생긴 손해에 대해 운영자는 책임지지 않습니다.</li>
  <li>이 사이트에서 링크한 외부 사이트의 내용에 대해 운영자는 책임지지 않습니다.</li>
  <li>이 사이트의 내용은 예고 없이 바뀌거나 삭제될 수 있으며, 서비스가 종료될 수 있습니다.</li>
</ul>

<h2 id="copyright">저작권</h2>
<ul>
  <li>악보 인식에는 오픈 소스 광학 악보 인식 프로그램 <a href="${HOMR}" rel="noopener">homr</a>(GNU Affero General Public License v3, AGPL-3.0)를 사용합니다. 앱의 소스 코드도 같은 <a href="${REPO}/blob/main/LICENSE" rel="noopener">AGPL-3.0</a>으로 <a href="${REPO}" rel="noopener">GitHub</a>에 공개하고 있습니다.</li>
  <li>그 밖에 앱이 사용하는 라이브러리는 앱의 “설정 → 앱 정보”에 실려 있습니다.</li>
  <li>이 사이트의 글과 이미지의 저작권은 ktkwmr에게 있습니다(© 2026 ktkwmr).</li>
</ul>

<h2 id="privacy">개인정보</h2>
<p>이 사이트에서의 정보 처리에 대해서는 <a href="../privacy/">개인정보 처리방침</a>을 보세요.</p>
`,
  },
};
