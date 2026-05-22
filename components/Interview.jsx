// Wantedly company URL (1次情報: research agent調査結果)
const WANTEDLY_COMPANY = 'https://www.wantedly.com/companies/company_4315459';
const WANTEDLY_STORY_FURUSAWA = 'https://www.wantedly.com/companies/company_4315459/post_articles/1058554';
const SG_OFFICIAL_ABOUT = 'https://www.sg-seigaku.co.jp/aboutus/';

const Interview = () => {
  return (
    <section className="sec-interview" id="interview">
      <img className="interview-bg-shodo" src="assets/sg_shodo_h.webp" alt="" aria-hidden/>
      <div className="container">
        <div className="interview-head-grid">
          <div className="interview-head-left">
            <div className="sec-eyebrow">
              <span className="sec-eyebrow-num">03</span>
              <span className="sec-eyebrow-bar"/>
              <span>PEOPLE</span>
            </div>
            <h2 className="interview-giant">
              <span className="mark" style={{color:'var(--green-700)'}}>人</span>を<br/>知る。
            </h2>
            <div className="interview-sub">社員インタビュー</div>
          </div>
          <div className="interview-head-right">
            <h3>人の成長が、<br/>自分の成長になる。</h3>
            <p>
              生徒一人ひとりの未来に向き合う仕事には、やりがいと学びがあふれています。
              現場で活躍する先輩たちの言葉から、仕事のリアルや成長の環境をご紹介します。
            </p>
          </div>
        </div>

        <div className="interview-cards-grid">
          <a className="person-card" href={WANTEDLY_STORY_FURUSAWA} target="_blank" rel="noopener noreferrer">
            <div className="person-photo">
              <img src="assets/portrait-interview-m2.webp" alt=""/>
              <div className="person-tag">営業部長 兼 校長</div>
            </div>
            <div className="person-body">
              <div className="person-quote">
                正解のないことに立ち向かう、<br/>
                自分からやる人と働きたい。
              </div>
              <div className="person-arrow">→</div>
            </div>
          </a>

          <a className="person-card" href={WANTEDLY_COMPANY} target="_blank" rel="noopener noreferrer">
            <div className="person-photo">
              <img src="assets/portrait-interview-f1.webp" alt=""/>
              <div className="person-tag">副校長</div>
            </div>
            <div className="person-body">
              <div className="person-quote">
                生徒の「できた！」の瞬間が、<br/>
                何よりのやりがいです。
              </div>
              <div className="person-arrow">→</div>
            </div>
          </a>

          <a className="person-card" href={WANTEDLY_STORY_FURUSAWA} target="_blank" rel="noopener noreferrer">
            <div className="person-photo">
              <img src="assets/portrait-interview-m1.webp" alt=""/>
              <div className="person-tag">校長</div>
            </div>
            <div className="person-body">
              <div className="person-quote">
                人生を良い方向に導きたい、<br/>
                そう思える人と働きたい。
              </div>
              <div className="person-arrow">→</div>
            </div>
          </a>

          <div className="stats-card">
            <div className="stats-title">数字で見る、正学館</div>
            <div className="stat-row">
              <div className="stat-icon-wrap"><Icons.Book/></div>
              <div className="stat-label">
                創業から
                <small>千葉で育てる学び</small>
              </div>
              <div className="stat-value">25<small>年</small></div>
            </div>
            <div className="stat-row">
              <div className="stat-icon-wrap"><Icons.Home/></div>
              <div className="stat-label">
                展開校舎数
                <small>市川・船橋・柏エリア</small>
              </div>
              <div className="stat-value">12<small>校舎</small></div>
            </div>
            <div className="stat-row">
              <div className="stat-icon-wrap"><Icons.ChartUp/></div>
              <div className="stat-label">
                2035年目標
                <small>経営者を育てるパス</small>
              </div>
              <div className="stat-value">50<small>校舎</small></div>
            </div>
            <a className="stats-link" href={SG_OFFICIAL_ABOUT} target="_blank" rel="noopener noreferrer">事業の全体像を見る →</a>
          </div>
        </div>

        <div className="interview-more">
          <a href={WANTEDLY_COMPANY} target="_blank" rel="noopener noreferrer">すべての社員インタビューを見る（Wantedly）　→</a>
        </div>
      </div>
    </section>
  );
};

window.Interview = Interview;
