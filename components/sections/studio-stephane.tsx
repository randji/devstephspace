import "./studio-stephane.css";

export default function StudioStephane() {
  return (
    <section className="ds-bio" id="stephane" tabIndex={-1} aria-labelledby="ds-bio-title">
      <div className="ds-bio__inner">
        <h2 id="ds-bio-title">Derrière DS Studio, <span>il y a <em>Stéphane<svg aria-hidden="true" viewBox="0 0 220 18" fill="none">
          <path pathLength="1" d="M4 13 Q83 -1 214 6 Q158 5 100 15" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg></em></span></h2>
        <p className="ds-bio__intro">Je crée des sites et des applications. Ma façon de les concevoir, je la dois autant à la scène qu’à l’atelier.</p>
        <div className="ds-bio__chapters">
          <div className="ds-bio__chapter ds-bio__scene">
            <div className="ds-bio__photo" aria-hidden="true"></div>
            <h3>Un regard d’artiste.</h3>
            <p>J’ai été danseur professionnel de hip-hop. Sur scène, j’ai appris qu’un arrêt peut avoir autant de force qu’un mouvement. Quand je crée un portfolio, je retrouve ce rythme en choisissant quand animer une image et quand la laisser respirer.</p>
          </div>
          <div className="ds-bio__chapter ds-bio__atelier">
            <div className="ds-bio__photo" aria-hidden="true"></div>
            <h3>La rigueur d’un artisan.</h3>
            <p>En plus de quinze ans de menuiserie et d’agencement, j’ai appris à penser chaque détail en fonction de son usage. Pour votre application, je pars de vos gestes quotidiens pour vous épargner des clics et des saisies inutiles.</p>
          </div>
          <div className="ds-bio__chapter ds-bio__studio">
            <div className="ds-bio__photo" aria-hidden="true"></div>
            <h3>Le savoir-faire d’un développeur.</h3>
            <p>Le numérique m’a toujours attiré. J’ai dessiné des plans sur AutoCAD, travaillé l’image sur Photoshop, puis appris à coder. Aujourd’hui, je vous accompagne du premier croquis à la mise en ligne de votre site ou de votre application.</p>
          </div>
          <svg className="ds-bio__line" viewBox="0 0 1200 260" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path pathLength="1" d="M -40 220 C 140 70 245 290 421 169 S 605 116 616 145 C 627 183 554 215 543 171 C 530 114 642 90 714 153 C 792 222 861 238 948 140 C 1067 5 943 61 994 160 C 1033 236 1145 197 1240 85" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </div>
        <div className="ds-bio__outro">
          <p>De la scène à l’atelier, de l’atelier au numérique, <br />un même fil conducteur m’anime depuis toujours.</p>
          <p className="ds-bio__motto">Donner vie aux idées.</p>
          <p className="ds-bio__credit">Stéphane, fondateur de DS Studio</p>
        </div>
      </div>
    </section>
  );
}
