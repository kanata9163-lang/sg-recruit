const Mission = () => {
  return (
    <section className="sec-mission" id="about">
      <div className="mission-side-num">
        <span className="num">01</span>
        <span>OUR&nbsp;MISSION</span>
      </div>
      <div className="container">
        <div className="mission-head">
          <div className="sec-eyebrow">
            <span className="sec-eyebrow-num">01</span>
            <span className="sec-eyebrow-bar"/>
            <span>OUR&nbsp;MISSION</span>
          </div>
          <h2 className="big-jp-title" style={{fontSize:'46px'}}>
            生徒からの「<span className="mark">ありがとう</span>」が、<br/>
            私たちのやりがい。
          </h2>
          <p className="lead" style={{fontSize:14, lineHeight:2.1, color:'var(--ink-700)', letterSpacing:'0.04em', margin:0}}>
            「<strong>正しい努力を積み重ねることで夢を実現できる人間を育てる</strong>」<br/>
            正学館は、受験を通過点として捉え、生徒が自分の力で未来を選び取れる状態をつくる「学習リテラシー」を育てる塾です。<br/>
            ここでは、私たちが大切にしている想いと、求める人物像をご紹介します。
          </p>
        </div>

        {/* Team / classroom photo strip — adds warmth and visual context */}
        <div className="mission-photos">
          <div className="mission-photo mission-photo-main">
            <img src="assets/team-ceremony.webp" alt="正学館の社員・講師チーム" loading="lazy" style={{objectPosition:'center 35%'}}/>
            <div className="mission-photo-caption">
              <span className="mission-photo-tag">OUR&nbsp;TEAM</span>
              <span className="mission-photo-text">「ありがとう」を支える、ひとり一人の力。</span>
            </div>
          </div>
          <div className="mission-photo-sub">
            <div className="mission-photo">
              <img src="assets/classroom-booths.webp" alt="正学館の教室" loading="lazy"/>
            </div>
            <div className="mission-photo">
              <img src="assets/teacher-explaining.webp" alt="講師による指導" loading="lazy"/>
            </div>
          </div>
        </div>

        <div className="values-grid">
          <div className="value-circle">
            <span className="value-num">01</span>
            <div className="value-name">一緒に楽しむ</div>
            <div className="value-desc">
              生徒の「できた！」を自分の喜びにできる。<br/>
              共に笑い、共に成長する関係を大切にします。
            </div>
          </div>
          <div className="value-circle">
            <span className="value-num">02</span>
            <div className="value-name">憧れの存在になる</div>
            <div className="value-desc">
              生徒が目標を持つきっかけに。<br/>
              「この先生のようになりたい」と<br/>
              思ってもらえる存在を目指します。
            </div>
          </div>
          <div className="value-circle">
            <span className="value-num">03</span>
            <div className="value-name">正学館を通じて、<br/>社会人として成長する</div>
            <div className="value-desc">
              挑戦や経験を通して、自分の可能性を広げる。<br/>
              仕事を通じて、未来の自分を育てていきます。
            </div>
          </div>
        </div>

        <div className="quote-card">
          <div className="quote-mark">“</div>
          <div className="quote-inner">
            <div className="quote-text">
              素直に学び、周囲と向き合い、<br/>
              主体的に動ける人へ。
            </div>
            <div className="quote-body">
              正学館が求めているのは、肩書きや経験よりも、「素直さ」と「人を想う気持ち」を持った人です。仲間と学び合いながら、生徒や社会に貢献できる人を、私たちは待っています。
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Mission = Mission;
