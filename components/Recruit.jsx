const Recruit = () => {
  return (
    <section className="sec-recruit" id="recruit">
      <div className="container">
        <div className="recruit-grid">
          <div>
            <div className="sec-eyebrow">
              <span className="sec-eyebrow-num">04</span>
              <span className="sec-eyebrow-bar"/>
              <span>RECRUIT</span>
            </div>
            <h2 className="big-jp-title" style={{fontSize:36, margin:'0 0 32px'}}>
              <span className="mark">募集</span>要項
            </h2>

            <table className="recruit-table">
              <tbody>
                <tr>
                  <th>応募資格</th>
                  <td>大学1年生以上、35歳くらいまで。未経験でもOK。</td>
                </tr>
                <tr>
                  <th>勤務内容</th>
                  <td>個別学習指導塾の講師</td>
                </tr>
                <tr>
                  <th>勤務地</th>
                  <td>お近くの各校舎（希望地域のご相談可）</td>
                </tr>
                <tr>
                  <th>指導対象</th>
                  <td>小学生・中学生・高校生</td>
                </tr>
                <tr>
                  <th>指導科目</th>
                  <td>
                    主要五科目（英・数・国・理・社）
                    <small>※得意科目を担当。一科目から可能です。</small>
                  </td>
                </tr>
                <tr>
                  <th>勤務時間</th>
                  <td>
                    (a) 15:00〜16:30 ／ (b) 16:40〜18:10<br/>
                    (c) 18:20〜19:50 ／ (d) 20:00〜21:30
                    <small>※曜日・時間は選択可。週1日からOK。</small>
                  </td>
                </tr>
                <tr>
                  <th>交通費</th>
                  <td>全額支給</td>
                </tr>
                <tr>
                  <th>研修制度</th>
                  <td>Visionary研修（新人研修）、Stage別研修など充実した研修制度をご用意しています。</td>
                </tr>
              </tbody>
            </table>

            <div className="welcome-band">
              <div>
                <div className="welcome-title">アルバイト・未経験の方も大歓迎</div>
                <div className="welcome-desc">
                  教えることが初めてでも安心。研修とサポート体制が整っているので、着実に成長できます。
                </div>
              </div>
            </div>
          </div>

          <aside className="recruit-side">
            <h3>
              未来を育てる仕事を、<br/>
              はじめてみませんか？
            </h3>
            <p>
              子どもたちの「わかった！」の瞬間が、<br/>
              あなたのやりがいに変わります。<br/>
              一緒に、学びの未来をつくっていきましょう。
            </p>
            <div className="recruit-side-photo">
              <img src="assets/recruit-cta.webp" alt=""/>
            </div>
            <div className="recruit-side-actions">
              <a href="#entry" className="btn btn-primary">エントリーする<span className="btn-arrow"/></a>
              <a href="#contact" className="btn btn-outline">よくある質問<span className="btn-arrow"/></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

window.Recruit = Recruit;
