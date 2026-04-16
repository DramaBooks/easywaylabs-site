export default function EasyWayAppLanding() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black tracking-tight">easywaylabs.app</div>
            <div className="text-sm text-slate-600">Desktop software, inclusivo sul serio. — easyway è un progetto di easywaylabs</div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="/en" className="hover:text-black">EN</a>
            <a href="#progetto" className="hover:text-black">Progetto</a>
            <a href="#servizi" className="hover:text-black">Servizi</a>
            <a href="#perche" className="hover:text-black">Perché easyway</a>
            <a href="#chi" className="hover:text-black">Chi sono</a>
            <a href="#contatti" className="hover:text-black">Contatti</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-sm font-medium mb-6">
                Startup per software desktop inclusivo
              </p>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Applicazioni desktop pensate per tutti, non adattate all’ultimo minuto.
              </h1>
              <p className="mt-6 text-lg md:text-xl text-slate-700 leading-8 max-w-2xl">
                easyway crea applicazioni desktop altamente inclusive: accessibili, usabili, solide e progettate fin dall’inizio per persone con esigenze diverse. Non facciamo software “per pochi”. Facciamo software migliore per tutti.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contatti"
                  className="rounded-2xl bg-slate-900 text-white px-6 py-3 font-semibold shadow-sm hover:translate-y-[-1px] transition"
                >
                  Parliamo del tuo progetto
                </a>
                <a
                  href="#servizi"
                  className="rounded-2xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-50 transition"
                >
                  Scopri i servizi
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
                <div className="text-sm font-semibold text-slate-500">Visione</div>
                <div className="mt-2 text-2xl font-bold">L’accessibilità non è un extra.</div>
                <p className="mt-3 text-slate-700 leading-7">
                  È qualità del prodotto, esperienza utente, reputazione del brand e possibilità concreta di raggiungere più persone.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
                  <div className="text-3xl font-black">Desktop first</div>
                  <p className="mt-2 text-slate-700 leading-7">
                    Progettiamo strumenti desktop curati, efficienti e davvero utilizzabili nel lavoro quotidiano.
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
                  <div className="text-3xl font-black">Inclusive by design</div>
                  <p className="mt-2 text-slate-700 leading-7">
                    Pensiamo l’interazione, la navigazione e la lettura del contenuto fin dalle fondamenta.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="progetto" className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Che cos’è easyway</h2>
              <p className="mt-6 text-lg text-slate-700 leading-8">
                easyway è una startup che sviluppa applicazioni desktop altamente inclusive, progettate per essere accessibili a persone con disabilità visive, motorie o cognitive, ma anche semplici, efficienti e piacevoli da usare da chiunque.
              </p>
              <p className="mt-4 text-lg text-slate-700 leading-8">
                L’obiettivo è superare l’idea di software accessibile come categoria separata o prodotto di nicchia. Un’interfaccia chiara, una navigazione coerente, scorciatoie ben pensate, compatibilità con tecnologie assistive e una struttura logica robusta migliorano l’esperienza di tutti gli utenti. Sempre.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="text-xl font-bold">Accessibilità reale</h3>
                <p className="mt-3 text-slate-700 leading-7">
                  Screen reader, tastiera, focus, semantica, leggibilità, flussi comprensibili e interazione prevedibile.
                </p>
              </div>
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="text-xl font-bold">Design utile</h3>
                <p className="mt-3 text-slate-700 leading-7">
                  Meno attrito, meno confusione, meno funzioni buttate a caso. Un prodotto chiaro fa risparmiare tempo e fatica.
                </p>
              </div>
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="text-xl font-bold">Visione ampia</h3>
                <p className="mt-3 text-slate-700 leading-7">
                  Non solo conformità tecnica: esperienza, produttività, inclusione e qualità percepita dal cliente finale.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="servizi" className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">Cosa offriamo</h2>
            <p className="mt-5 text-lg text-slate-700 leading-8">
              easyway non sviluppa solo i propri prodotti. Affianca anche aziende, team e professionisti che vogliono creare software accessibile o migliorare applicazioni già esistenti.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-12">
            <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold">Sviluppo di applicazioni desktop inclusive</h3>
              <p className="mt-4 text-slate-700 leading-7">
                Progettiamo e realizziamo software desktop mettendo al centro usabilità, accessibilità e produttività. L’accessibilità non viene aggiunta dopo: entra nel progetto dall’inizio.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold">Audit di accessibilità</h3>
              <p className="mt-4 text-slate-700 leading-7">
                Analizziamo applicazioni esistenti, identifichiamo barriere concrete e segnaliamo criticità tecniche e di esperienza utente, con indicazioni pratiche per correggerle davvero.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold">Consulenza per team e aziende</h3>
              <p className="mt-4 text-slate-700 leading-7">
                Supportiamo chi vuole integrare l’accessibilità nei propri processi di design e sviluppo, evitando il classico disastro del “ce ne occupiamo alla fine”.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold">Formazione pratica</h3>
              <p className="mt-4 text-slate-700 leading-7">
                Offriamo formazione su buone pratiche, progettazione inclusiva, navigazione da tastiera, compatibilità con tecnologie assistive e test con casi d’uso reali.
              </p>
            </div>
          </div>
        </section>

        <section id="perche" className="bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Perché scegliere easyway</h2>
              <p className="mt-6 text-lg text-slate-300 leading-8">
                Perché l’accessibilità fatta male è cosmetica. Quella fatta bene cambia davvero il modo in cui un prodotto viene usato, percepito e consigliato.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
              <div className="rounded-3xl border border-white/15 p-6 bg-white/5">
                <div className="text-xl font-bold">Più utenti</div>
                <p className="mt-3 text-slate-300 leading-7">
                  Un software accessibile raggiunge persone che altrimenti resterebbero escluse.
                </p>
              </div>
              <div className="rounded-3xl border border-white/15 p-6 bg-white/5">
                <div className="text-xl font-bold">Meno attrito</div>
                <p className="mt-3 text-slate-300 leading-7">
                  Interfacce più chiare e coerenti riducono errori, supporto richiesto e frustrazione.
                </p>
              </div>
              <div className="rounded-3xl border border-white/15 p-6 bg-white/5">
                <div className="text-xl font-bold">Più qualità</div>
                <p className="mt-3 text-slate-300 leading-7">
                  L’attenzione all’accessibilità obbliga a progettare meglio. E si vede subito.
                </p>
              </div>
              <div className="rounded-3xl border border-white/15 p-6 bg-white/5">
                <div className="text-xl font-bold">Più credibilità</div>
                <p className="mt-3 text-slate-300 leading-7">
                  Un’azienda inclusiva comunica serietà, visione e rispetto per chi usa davvero il prodotto.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="chi" className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Chi sono</h2>
              <p className="mt-6 text-lg text-slate-700 leading-8">
                Mi occupo di accessibilità e sviluppo software da oltre 20 anni. Non dal punto di vista teorico, ma pratico: interfacce reali, problemi reali, utenti reali.
              </p>
              <p className="mt-4 text-lg text-slate-700 leading-8">
                Ho lavorato su compatibilità con screen reader, progettazione da tastiera, struttura logica delle interfacce e sviluppo di controlli accessibili. So cosa funziona e cosa no, perché lo uso ogni giorno.
              </p>
              <p className="mt-4 text-lg text-slate-700 leading-8">
                easyway nasce da qui: dall’idea che l’accessibilità non sia una checklist da spuntare, ma una competenza tecnica che migliora davvero il prodotto.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-500">Esperienza</div>
              <ul className="mt-4 space-y-3 text-slate-700 leading-7">
                <li>Oltre 20 anni nello sviluppo software</li>
                <li>Accessibilità reale, non teorica</li>
                <li>Compatibilità con screen reader e tastiera</li>
                <li>Progettazione di interfacce inclusive</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contatti" className="max-w-7xl mx-auto px-6 py-20">
          <div className="rounded-[2rem] border border-slate-200 p-8 md:p-12 shadow-sm bg-slate-50">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight">Hai un software da migliorare o un progetto da far nascere bene?</h2>
                <p className="mt-5 text-lg text-slate-700 leading-8">
                  easyway aiuta aziende e professionisti a progettare, sviluppare e correggere applicazioni accessibili e inclusive. Prima che diventino un labirinto con pulsanti decorativi e focus disperso nell’universo.
                </p>
              </div>

              <div className="rounded-3xl bg-white border border-slate-200 p-6">
                <div className="text-sm font-semibold text-slate-500">Contatti</div>
                <div className="mt-4 space-y-3 text-lg">
                  <p><span className="font-semibold">Email:</span> hello@easywaylabs.app</p>
                  <p><span className="font-semibold">Sito:</span> easywaylabs.app</p>
                  <p><span className="font-semibold">Servizi:</span> sviluppo, audit, consulenza, formazione</p>
                </div>
                <a
                  href="mailto:hello@easywaylabs.app"
                  className="inline-block mt-6 rounded-2xl bg-slate-900 text-white px-5 py-3 font-semibold hover:translate-y-[-1px] transition"
                >
                  Scrivici
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-slate-600 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p>© 2026 easywaylabs.app — Applicazioni desktop inclusive e consulenza per l’accessibilità.</p>
          <p>Accessibilità, usabilità, progettazione inclusiva.</p>
        </div>
      </footer>
    </div>
  );
}
