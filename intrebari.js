/* Banca de întrebări grilă pentru „Brăduțul cu surprize” – Istorie & Educație Socială
- Strict conform programei naționale din România pentru Gimnaziu (clasele V–VIII)
- 80 de întrebări (20 per clasă), exclusiv cu 4 variante de răspuns!
- Prima variantă din array-ul `o` (o[0]) este mereu cea corectă – jocul le amestecă aleatoriu.
 */

window.BRADUT_BANK = [
  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A V-A (g: 0) – Istorie antică + Ed. socială (Drepturile copilului)
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 0, c: 'ant',
    q: 'În ce secol se încadrează anul 476 d.Hr., considerat sfârșitul Antichității în Europa Occidentală?',
    o: ['Secolul al V-lea', 'Secolul al IV-lea', 'Secolul al VI-lea', 'Secolul al III-lea'],
    h: 'Adună 1 la cifra sutelor (4 + 1).',
    x: 'Anul 476 d.Hr. aparține secolului al V-lea și marchează căderea Imperiului Roman de Apus.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cum se numesc izvoarele istorice care nu conțin text scris (unelte, arme, podoabe, ceramică)?',
    o: ['Izvoare nescrise (arheologice)', 'Izvoare epigrafice', 'Izvoare narative', 'Izvoare diplomatice'],
    h: 'Sunt descoperite prin săpături în pământ de către arheologi.',
    x: 'Izvoarele nescrise (materiale) sunt esențiale mai ales pentru studierea Preistoriei.'
  },
  {
    g: 0, c: 'ant',
    q: 'Care este cel mai vechi an dintre următoarele variante?',
    o: ['753 î.Hr.', '44 î.Hr.', '106 d.Hr.', '313 d.Hr.'],
    h: 'Anii dinainte de Hristos (î.Hr.) se numără descrescător spre anul 1.',
    x: '753 î.Hr. (anul legendar al întemeierii Romei) este cel mai îndepărtat în timp.'
  },
  {
    g: 0, c: 'ant',
    q: 'Ce fluviu a făcut posibilă dezvoltarea civilizației egiptene antice, fiind numit „darul” său de către Herodot?',
    o: ['Nilul', 'Eufratul', 'Indusul', 'Tigrul'],
    h: 'Este cel mai lung fluviu din Africa și se varsă în Marea Mediterană printr-o deltă.',
    x: 'Revărsările periodice ale Nilului lăsau un mâl fertil, permițând o agricultură bogată.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cum se numea scrierea inventată de sumerieni în Mesopotamia, realizată cu un vârf ascuțit pe tăblițe de lut?',
    o: ['Scrierea cuneiformă', 'Scrierea hieroglifică', 'Alfabetul fenician', 'Scrierea chirilică'],
    h: 'Semnele aveau formă de cuie sau triunghiuri.',
    x: 'Scrierea cuneiformă (în formă de cuie) este considerată cea mai veche scriere din lume.'
  },
  {
    g: 0, c: 'ant',
    q: 'În ce oraș-stat (polis) din Grecia Antică a apărut prima formă de democrație din istorie?',
    o: ['Atena', 'Sparta', 'Corint', 'Teba'],
    h: 'Orașul purta numele zeiței înțelepciunii și avea ca centru civic Agora.',
    x: 'La Atena, cetățenii bărbați liberi participau direct la Adunarea Poporului (Ecclesia).'
  },
  {
    g: 0, c: 'ant',
    q: 'În cinstea cărui zeu se organizau Jocurile Olimpice în Grecia Antică?',
    o: ['Zeus', 'Apollo', 'Poseidon', 'Ares'],
    h: 'Era considerat stăpânul zeilor din Olimp.',
    x: 'Primele Jocuri Olimpice atestate au avut loc la Olympia în anul 776 î.Hr., în cinstea lui Zeus.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cine a fost regele Macedoniei care a cucerit Imperiul Persan și a ajuns până în India?',
    o: ['Alexandru cel Mare', 'Leonidas', 'Pericle', 'Filip al II-lea'],
    h: 'A fost elevul filozofului Aristotel și a întemeiat orașul Alexandria în Egipt.',
    x: 'Alexandru Macedon a creat un vast imperiu euro-asiatic și a răspândit cultura elenistică.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cine a devenit primul împărat al Romei în anul 27 î.Hr., punând bazele Principatului?',
    o: ['Octavian Augustus', 'Iulius Cezar', 'Nero', 'Marcus Aurelius'],
    h: 'A fost fiul adoptiv al lui Iulius Cezar și a inaugurat perioada de pace numită Pax Romana.',
    x: 'Sub Octavian Augustus, Roma a trecut de la Republică la Imperiu.'
  },
  {
    g: 0, c: 'ro',
    q: 'Cine a realizat prima unire a triburilor geto-dacice în secolul I î.Hr.?',
    o: ['Burebista', 'Decebal', 'Dromihete', 'Deceneu'],
    h: 'A fost sprijinit de marele preot Deceneu și a avut centrul puterii în Munții Orăștiei.',
    x: 'Burebista (82–44 î.Hr.) a creat un puternic regat geto-dac, respectat chiar și de Roma.'
  },
  {
    g: 0, c: 'ro',
    q: 'Care a fost capitala regatului dac în timpul lui Decebal?',
    o: ['Sarmizegetusa Regia', 'Tomis', 'Apulum', 'Napoca'],
    h: 'Se afla în Munții Orăștiei și avea un important complex de sanctuare.',
    x: 'Sarmizegetusa Regia a fost centrul politic, militar și religios al dacilor.'
  },
  {
    g: 0, c: 'ro',
    q: 'În ce an a fost transformată cea mai mare parte a Daciei în provincie romană de către împăratul Traian?',
    o: ['106 d.Hr.', '101 d.Hr.', '271 d.Hr.', '44 î.Hr.'],
    h: 'S-a întâmplat la finalul celui de-al doilea război daco-roman.',
    x: 'După cucerirea Sarmizegetusei Regia în 106 d.Hr., Dacia a devenit provincie imperială romană.'
  },
  {
    g: 0, c: 'soc',
    q: 'Potrivit Convenției ONU cu privire la drepturile copilului (1989), până la ce vârstă este considerată o persoană „copil”?',
    o: ['Până la împlinirea vârstei de 18 ani', 'Până la 14 ani', 'Până la 16 ani', 'Până la 12 ani'],
    h: 'Este vârsta la care se dobândește majoratul în România.',
    x: 'Convenția ONU definește copilul ca orice ființă umană sub vârsta de 18 ani.'
  },
  {
    g: 0, c: 'soc',
    q: 'Care dintre următoarele reprezintă un DREPT fundamental al copilului prevăzut în Convenția ONU?',
    o: ['Dreptul la educație, joacă și odihnă', 'Dreptul de a vota la alegerile parlamentare', 'Dreptul de a conduce autovehicule', 'Dreptul de a nu respecta regulamentul școlii'],
    h: 'Acest drept le permite copiilor să se dezvolte armonios și să învețe.',
    x: 'Învățământul general obligatoriu este gratuit și garantează dreptul fiecărui copil la educație.'
  },
  {
    g: 0, c: 'soc',
    q: 'Care este responsabilitatea (îndatorirea) corelativă dreptului copilului la un mediu școlar curat și sigur?',
    o: ['Să păstreze curățenia și să respecte regulile și colegii', 'Să repare singur clădirea școlii', 'Să decidă notele colegilor', 'Să lipsească de la ore când dorește'],
    h: 'Fiecare drept vine însoțit de o responsabilitate față de ceilalți.',
    x: 'Drepturile mele se opresc acolo unde încep drepturile celuilalt.'
  },
  {
    g: 0, c: 'soc',
    q: 'Ce instituție sau persoană are rolul principal de a apăra și promova drepturile copiilor în România, având un departament dedicat?',
    o: ['Avocatul Poporului (Avocatul Copilului)', 'Banca Națională a României', 'Academia Română', 'Ministerul Transporturilor'],
    h: 'Este o instituție independentă care primește sesizări privind încălcarea drepturilor.',
    x: 'Avocatul Copilului acționează pentru protecția și promovarea drepturilor copiilor.'
  },
  {
    g: 0, c: 'soc',
    q: 'La Educație socială (Gândire critică), cum se numește o idee preconcepută, generalizată și adesea greșită despre un grup de oameni?',
    o: ['Stereotip (prejudecată)', 'Argument valid', 'Dovadă științifică', 'Regulament'],
    h: 'De exemplu: „Băieții nu plâng niciodată” sau „Fetele nu se pricep la sport”.',
    x: 'Gândirea critică ne ajută să recunoaștem și să combatem stereotipurile și discriminarea.'
  },
  {
    g: 0, c: 'soc',
    q: 'Ce reprezintă „argumentarea” unei opinii în cadrul unei dezbateri la clasa a V-a?',
    o: ['Susținerea punctului de vedere cu motive logice și exemple', 'Ridicarea tonului pentru a-l acoperi pe coleg', 'Repetarea aceleiași afirmații fără explicații', 'Ignorarea opiniilor celorlalți'],
    h: 'Un argument răspunde la întrebarea „De ce crezi acest lucru?”.',
    x: 'Argumentarea presupune o afirmație (teză) susținută de dovezi și exemple relevante.'
  },
  {
    g: 0, c: 'soc',
    q: 'Cum se numește tratamentul nedrept și diferențiat aplicat unei persoane pe baza vârstei, genului, etniei sau dizabilității?',
    o: ['Discriminare', 'Empatie', 'Solidaritate', 'Cooperare'],
    h: 'Este interzisă atât de Constituția României, cât și de Convenția ONU.',
    x: 'Principiul nediscriminării garantează șanse și drepturi egale pentru toți copiii.'
  },
  {
    g: 0, c: 'soc',
    q: 'Ce înseamnă principiul „interesului superior al copilului”?',
    o: ['Orice decizie care privește un copil trebuie să țină cont în primul rând de binele lui', 'Copilul poate face orice fără reguli', 'Doar adulții au dreptul să își spună părerea', 'Copiii nu au nicio responsabilitate acasă'],
    h: 'Este principiul de bază al Legii nr. 272/2004 privind protecția și promovarea drepturilor copilului.',
    x: 'Toate deciziile luate de părinți, școală sau autorități trebuie să urmărească binele copilului.'
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A VI-A (g: 1) – Istorie universală (sec. XV–XIX) + Ed. interculturală
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 1, c: 'med',
    q: 'Ce navigator aflat în slujba Spaniei a ajuns în America în anul 1492, deschizând epoca Marilor Descoperiri Geografice?',
    o: ['Cristofor Columb', 'Vasco da Gama', 'Fernando Magellan', 'Bartolomeo Diaz'],
    h: 'A plecat din portul Palos cu trei corăbii: Santa Maria, Pinta și Niña.',
    x: 'Debarcarea lui Cristofor Columb din 12 octombrie 1492 a pus în legătură Lumea Veche cu Lumea Nouă.'
  },
  {
    g: 1, c: 'med',
    q: 'Ce expediție (1519–1522) a demonstrat practic că Pământul este rotund, realizând prima călătorie în jurul lumii?',
    o: ['Expediția condusă de Fernando Magellan', 'Expediția lui Vasco da Gama', 'Expediția lui Marco Polo', 'Expediția lui James Cook'],
    h: 'Corabia Victoria s-a întors în Spania după ce a traversat toate oceanele.',
    x: 'Expediția lui Magellan a realizat prima circumnavigație a Pământului.'
  },
  {
    g: 1, c: 'med',
    q: 'Cine a inventat în jurul anului 1450 tiparul cu litere mobile din metal în Europa?',
    o: ['Johannes Gutenberg', 'Leonardo da Vinci', 'Galileo Galilei', 'Nicolaus Copernic'],
    h: 'Prima carte majoră tipărită de el la Mainz a fost Biblia.',
    x: 'Tiparul lui Gutenberg a revoluționat răspândirea cărților și a ideilor Renașterii.'
  },
  {
    g: 1, c: 'med',
    q: 'Cine a pictat celebrele opere renascentiste „Mona Lisa” (Gioconda) și „Cina cea de Taină”?',
    o: ['Leonardo da Vinci', 'Michelangelo Buonarroti', 'Rafael Sanzio', 'Donatello'],
    h: 'A fost un geniu universal al Renașterii italiene: pictor, sculptor, arhitect și inventator.',
    x: 'Leonardo da Vinci întruchipează idealul „omului universal” al Renașterii.'
  },
  {
    g: 1, c: 'med',
    q: 'Cine a declanșat Reforma religioasă în Germania în anul 1517, afișând cele 95 de teze la Wittenberg?',
    o: ['Martin Luther', 'Jean Calvin', 'Henric al VIII-lea', 'Ignatius de Loyola'],
    h: 'A criticat vânzarea indulgențelor de către Biserica Catolică.',
    x: 'Acțiunea lui Martin Luther a dus la apariția protestantismului (luteranismului).'
  },
  {
    g: 1, c: 'med',
    q: 'Sub ce sultan a atins Imperiul Otoman apogeul puterii sale politice, militare și culturale în secolul al XVI-lea (1520–1566)?',
    o: ['Soliman Magnificul (Kanuni)', 'Mahomed al II-lea Cuceritorul', 'Baiazid I', 'Selim I'],
    h: 'A cucerit Belgradul (1521), a învins Ungaria la Mohács (1526) și a asediat Viena.',
    x: 'Domnia lui Soliman Magnificul este considerată „epoca de aur” a Imperiului Otoman.'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce savant italian a perfecționat luneta astronomică și a susținut teoria heliocentrică a lui Copernic în secolul al XVII-lea?',
    o: ['Galileo Galilei', 'Isaac Newton', 'Johannes Kepler', 'Giordano Bruno'],
    h: 'A descoperit cei mai mari sateliți ai planetei Jupiter și a fost judecat de Inchiziție.',
    x: 'Galileo Galilei este unul dintre fondatorii științei moderne și ai metodei experimentale.'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce rege al Franței a rămas în istorie sub numele de „Regele Soare”, simbol al absolutismului monarhic?',
    o: ['Ludovic al XIV-lea', 'Ludovic al XVI-lea', 'Francisc I', 'Henric al IV-lea'],
    h: 'A construit Palatul de la Versailles și i se atribuie deviza „Statul sunt eu”.',
    x: 'Domnia lui Ludovic al XIV-lea (1643–1715) a reprezentat apogeul absolutismului francez.'
  },
  {
    g: 1, c: 'mod',
    q: 'Cine a formulat în secolul al XVIII-lea teoria separării puterilor în stat (legislativă, executivă, judecătorească)?',
    o: ['Montesquieu', 'Voltaire', 'Jean-Jacques Rousseau', 'Denis Diderot'],
    h: 'A scris lucrarea iluministă „Despre spiritul legilor”.',
    x: 'Principiul separării puterilor în stat propus de Montesquieu stă la baza democrațiilor moderne.'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce document celebru a fost adoptat de coloniile americane la 4 iulie 1776?',
    o: ['Declarația de Independență', 'Declarația Drepturilor Omului și ale Cetățeanului', 'Bill of Rights', 'Magna Charta'],
    h: 'A fost redactată în principal de Thomas Jefferson și proclama separarea de Marea Britanie.',
    x: 'La 4 iulie 1776, cele 13 colonii engleze din America de Nord și-au proclamat independența (SUA).'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce eveniment din 14 iulie 1789 a marcat izbucnirea Revoluției Franceze?',
    o: ['Căderea Bastiliei', 'Încoronarea lui Napoleon', 'Convocarea Stărilor Generale', 'Bătălia de la Waterloo'],
    h: 'A fost cucerită o veche fortăreață-închisoare din Paris, simbol al absolutismului.',
    x: '14 iulie a devenit ulterior Ziua Națională a Franței.'
  },
  {
    g: 1, c: 'mod',
    q: 'În ce țară a început Revoluția Industrială în a doua jumătate a secolului al XVIII-lea, impulsionată de motorul cu aburi al lui James Watt?',
    o: ['Marea Britanie (Anglia)', 'Franța', 'Rusia', 'Spania'],
    h: 'Dispunea de bogate resurse de cărbune și fier, precum și de o vastă rețea comercială.',
    x: 'Revoluția Industrială a înlocuit munca manuală din ateliere cu producția mecanizată din fabrici.'
  },
  {
    g: 1, c: 'soc',
    q: 'La Educație interculturală (clasa a VI-a), ce înseamnă „interculturalitatea”?',
    o: ['Dialogul, schimbul de valori și respectul reciproc între culturi diferite', 'Izolarea fiecărei culturi față de celelalte', 'Impunerea unei singure culturi tuturor oamenilor', 'Renunțarea la propriile tradiții'],
    h: 'Prefixul „inter-” arată legătura și interacțiunea dintre culturi.',
    x: 'Interculturalitatea presupune conviețuire pașnică, cunoaștere reciprocă și îmbogățire culturală.'
  },
  {
    g: 1, c: 'soc',
    q: 'Cum se numește un grup de cetățeni ai unui stat care are o limbă, o cultură sau o religie diferită de cea a majorității populației?',
    o: ['Minoritate națională (etnică)', 'Grup profesional', 'Majoritate parlamentară', 'Asociație sportivă'],
    h: 'În România trăiesc maghiari, romi, germani, ucraineni, lipoveni, tătari și alte comunități.',
    x: 'Statul român recunoaște și garantează dreptul minorităților naționale la păstrarea identității lor.'
  },
  {
    g: 1, c: 'soc',
    q: 'Ce atitudine presupune respectarea opiniilor, credințelor și obiceiurilor altor persoane, chiar dacă sunt diferite de ale noastre?',
    o: ['Toleranța', 'Intoleranța', 'Xenofobia', 'Segregarea'],
    h: 'Este o valoare esențială a unei societăți democratice și interculturale.',
    x: 'Toleranța înseamnă acceptare și respect față de diversitatea umană.'
  },
  {
    g: 1, c: 'soc',
    q: 'Cum se numește atitudinea de respingere, teamă sau ostilitate față de persoanele străine sau din alte culturi?',
    o: ['Xenofobie', 'Empatie', 'Filantropie', 'Diplomație'],
    h: 'Cuvântul provine din grecescul „xenos” (străin) și „phobos” (teamă).',
    x: 'Educația interculturală combate xenofobia și rasismul prin cunoaștere și dialog.'
  },
  {
    g: 1, c: 'soc',
    q: 'Care dintre următoarele elemente fac parte din „identitatea culturală” a unei comunități?',
    o: ['Limba, tradițiile, sărbătorile, portul popular și gastronomia', 'Doar codul numeric personal (CNP)', 'Doar înălțimea și culoarea ochilor', 'Numărul de înmatriculare al mașinii'],
    h: 'Aceste elemente se transmit din generație în generație.',
    x: 'Patrimoniul cultural material și imaterial definește identitatea fiecărei comunități.'
  },
  {
    g: 1, c: 'soc',
    q: 'Ce înseamnă „incluziunea socială” într-o clasă de elevi?',
    o: ['Integrarea și valorizarea tuturor elevilor, indiferent de origine sau nevoi speciale', 'Separarea elevilor pe criterii etnice', 'Excluderea celor care au alte tradiții', 'Interzicerea vorbirii limbii materne acasă'],
    h: 'O școală incluzivă oferă șanse egale fiecărui elev.',
    x: 'Incluziunea presupune adaptarea mediului astfel încât fiecare persoană să se simtă acceptată.'
  },
  {
    g: 1, c: 'soc',
    q: 'Ce reprezintă „patrimoniul cultural imaterial” (ex. colindatul de ceată bărbătească, doina, mărțișorul)?',
    o: ['Tradiții, obiceiuri, cântece și meșteșuguri transmise oral din generație în generație', 'Doar clădirile vechi din piatră', 'Doar autostrăzile și podurile moderne', 'Resursele minerale din subsol'],
    h: 'Nu poate fi atins fizic precum o cetate, dar trăiește prin oameni.',
    x: 'Multe tradiții românești sunt incluse în Patrimoniul Cultural Imaterial UNESCO.'
  },
  {
    g: 1, c: 'soc',
    q: 'De ce este diversitatea culturală considerată o bogăție pentru o societate?',
    o: ['Stimulează creativitatea, schimbul de idei și înțelegerea între oameni', 'Produce obligatoriu conflicte', 'Șterge istoria fiecărui popor', 'Împiedică progresul științific'],
    h: 'Gândește-te la împrumuturile lingvistice, culinare și artistice dintre popoare.',
    x: 'Diversitatea culturală lărgește orizontul de cunoaștere și favorizează inovația.'
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A VII-A (g: 2) – Istorie contemporană universală + Cetățenie democratică
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 2, c: 'mod',
    q: 'Ce mare personalitate politică a realizat unificarea Germaniei în anul 1871 prin politica „fierului și sângelui”?',
    o: ['Otto von Bismarck', 'Camillo Cavour', 'Napoleon al III-lea', 'Metternich'],
    h: 'A fost supranumit „Cancelarul de Fier” al Prusiei.',
    x: 'Sub conducerea lui Bismarck, Imperiul German a fost proclamat la Versailles în ianuarie 1871.'
  },
  {
    g: 2, c: 'mod',
    q: 'Cine a fost liderul revoluționar italian care a condus expediția „Cămășilor Roșii” în sudul Italiei (1860)?',
    o: ['Giuseppe Garibaldi', 'Giuseppe Mazzini', 'Victor Emmanuel al II-lea', 'Camillo Cavour'],
    h: 'A cucerit Sicilia și Neapole, predându-le regelui Sardiniei pentru a unifica Italia.',
    x: 'Giuseppe Garibaldi este considerat eroul popular al unificării Italiei (Risorgimento).'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce eveniment din 28 iunie 1914 a servit drept pretext pentru declanșarea Primului Război Mondial?',
    o: ['Atentatul de la Sarajevo', 'Scufundarea vasului Lusitania', 'Atacul de la Pearl Harbor', 'Bătălia de la Verdun'],
    h: 'Arhiducele Franz Ferdinand al Austro-Ungariei a fost asasinat în Bosnia.',
    x: 'Atentatul de la Sarajevo a activat sistemul de alianțe (Antanta și Puterile Centrale).'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce țări formau alianța numită Antanta (Tripla Înțelegere) la începutul Primului Război Mondial?',
    o: ['Franța, Marea Britanie și Rusia', 'Germania, Austro-Ungaria și Italia', 'SUA, Japonia și China', 'Germania, Imperiul Otoman și Bulgaria'],
    h: 'Lor li s-a alăturat și România în august 1916.',
    x: 'Antanta a învins Puterile Centrale în noiembrie 1918.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce organizație internațională a fost creată în 1919, după Primul Război Mondial, pentru a menține pacea mondială?',
    o: ['Societatea Națiilor (Liga Națiilor)', 'Organizația Națiunilor Unite (ONU)', 'NATO', 'Consiliul Europei'],
    h: 'A fost propusă în cele „14 puncte” ale președintelui american Woodrow Wilson.',
    x: 'Societatea Națiilor a avut sediul la Geneva, fiind precursorul ONU de astăzi.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce eveniment din 1 septembrie 1939 a declanșat Al Doilea Război Mondial în Europa?',
    o: ['Atacarea Poloniei de către Germania nazistă', 'Atacul asupra Franței', 'Invadarea URSS', 'Anschluss-ul (anexarea Austriei)'],
    h: 'La două zile după acest atac, Marea Britanie și Franța au declarat război Germaniei.',
    x: 'Invazia Poloniei (1 septembrie 1939) a marcat începutul celui mai distrugător conflict din istorie.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce eveniment din 7 decembrie 1941 a determinat intrarea Statelor Unite ale Americii în Al Doilea Război Mondial?',
    o: ['Atacul japonez de la Pearl Harbor', 'Debarcarea din Normandia', 'Bătălia de la Midway', 'Bombardarea Hiroshimei'],
    h: 'Aviația japoneză a bombardat baza navală americană din insulele Hawaii.',
    x: 'A doua zi după Pearl Harbor, SUA au declarat război Japoniei.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce document fundamental privind demnitatea umană a fost adoptat de Adunarea Generală a ONU la 10 decembrie 1948?',
    o: ['Declarația Universală a Drepturilor Omului', 'Tratatul de la Versailles', 'Carta Atlanticului', 'Declarația Schuman'],
    h: 'A fost redactată după ororile celui de-al Doilea Război Mondial, cu contribuția lui Eleanor Roosevelt.',
    x: '10 decembrie este celebrată anual în întreaga lume drept Ziua Internațională a Drepturilor Omului.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce simbol al Războiului Rece a divizat un mare oraș european între anii 1961 și 1989?',
    o: ['Zidul Berlinului', 'Cortina de Fier de la Viena', 'Linia Maginot', 'Zidul Varșoviei'],
    h: 'Separă partea de vest (democratică) de cea de est (comunistă) a capitalei germane.',
    x: 'Căderea Zidului Berlinului la 9 noiembrie 1989 a simbolizat prăbușirea regimurilor comuniste din Europa.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce alianță militară defensivă a fost înființată în 1949 de SUA și statele democratice din Europa Occidentală?',
    o: ['NATO (Organizația Tratatului Atlanticului de Nord)', 'Pactul de la Varșovia', 'Liga Națiilor', 'Mica Înțelegere'],
    h: 'România a aderat la această alianță în anul 2004.',
    x: 'NATO a fost creată pentru apărarea colectivă în fața expansiunii sovietice.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce tratat semnat în 1957 a pus bazele Comunității Economice Europene (Piața Comună), precursorul UE?',
    o: ['Tratatul de la Roma', 'Tratatul de la Maastricht', 'Tratatul de la Paris', 'Tratatul de la Lisabona'],
    h: 'A fost semnat de 6 state fondatoare (Franța, RFG, Italia, Belgia, Olanda, Luxemburg).',
    x: 'Tratatul de la Roma (25 martie 1957) a lansat integrarea economică europeană.'
  },
  {
    g: 2, c: 'cont',
    q: 'Cine a fost ultimul lider al URSS, inițiatorul reformelor „Perestroika” și „Glasnost”?',
    o: ['Mihail Gorbaciov', 'Nikita Hrușciov', 'Leonid Brejnev', 'Boris Elțîn'],
    h: 'Reformele sale au dus, fără voia lui, la destrămarea URSS în decembrie 1991.',
    x: 'Mihail Gorbaciov a condus URSS între 1985 și 1991.'
  },
  {
    g: 2, c: 'soc',
    q: 'La Educație pentru cetățenie democratică (clasa a VII-a), ce este „Constituția” unui stat?',
    o: ['Legea fundamentală a statului, căreia trebuie să i se supună toate celelalte legi', 'Un regulament intern al unei școli', 'O hotărâre a consiliului local', 'Un tratat comercial între două firme'],
    h: 'În România, actuala lege fundamentală a fost adoptată în 1991 și revizuită în 2003.',
    x: 'Constituția stabilește forma de guvernământ, drepturile cetățenilor și funcționarea instituțiilor statului.'
  },
  {
    g: 2, c: 'soc',
    q: 'Care instituție exercită puterea LEGISLATIVĂ (adoptă legile) în România?',
    o: ['Parlamentul României (Camera Deputaților și Senatul)', 'Guvernul României', 'Înalta Curte de Casație și Justiție', 'Curtea de Conturi'],
    h: 'Este organul reprezentativ suprem al poporului român, ales prin vot universal.',
    x: 'Parlamentul bicameral elaborează și adoptă legile țării.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce înseamnă principiul „statului de drept” într-o democrație?',
    o: ['Nimeni nu este mai presus de lege, inclusiv conducătorii statului', 'Legile se aplică doar cetățenilor obișnuiți', 'Guvernul poate schimba legile fără Parlament', 'Judecătorii primesc ordine de la partide'],
    h: 'Toate autoritățile și cetățenii se supun legii și Constituției.',
    x: 'Statul de drept garantează supremația legii și respectarea drepturilor fundamentale.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce caracteristici are votul în România, conform Constituției?',
    o: ['Universal, egal, direct, secret și liber exprimat', 'Public, obligatoriu și diferențiat după avere', 'Doar pentru bărbații peste 25 de ani', 'Indirect, prin intermediul primarului'],
    h: 'Fiecare cetățean de la 18 ani are un singur vot și îl exprimă în cabina de vot.',
    x: 'Votul universal, egal, direct, secret și liber exprimat este fundamentul democrației reprezentative.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce este „referendumul”?',
    o: ['Consultarea directă a cetățenilor prin vot asupra unei probleme de interes național sau local', 'O ședință a Guvernului', 'Un examen de admitere în administrație', 'O dezbatere televizată între candidați'],
    h: 'Este o formă de democrație directă (ex. pentru revizuirea Constituției).',
    x: 'Prin referendum, poporul își exercită suveranitatea în mod direct.'
  },
  {
    g: 2, c: 'soc',
    q: 'Care este rolul mass-mediei independente (presa liberă) într-o societate democratică?',
    o: ['Informează corect cetățenii și sancționează abuzurile puterii („a patra putere în stat”)', 'Aprobă legile în locul Parlamentului', 'Judecă procesele penale', 'Stabilește taxele și impozitele'],
    h: 'Libertatea de exprimare și absența cenzurii sunt esențiale pentru presă.',
    x: 'O presă liberă și pluralistă asigură transparența deciziilor publice.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce reprezintă „societatea civilă” (ONG-uri, asociații, fundații, sindicate)?',
    o: ['Organizații independente de stat prin care cetățenii se implică voluntar în rezolvarea problemelor comunității', 'Ministerele și agențiile guvernamentale', 'Armata și poliția', 'Partidele aflate la guvernare'],
    h: 'Exemple: asociații ecologiste, umanitare, de protecție a animalelor sau a drepturilor omului.',
    x: 'Societatea civilă reprezintă spiritul civic activ și participarea cetățenească.'
  },
  {
    g: 2, c: 'soc',
    q: 'Cine exercită puterea JUDECĂTOREASCĂ în România?',
    o: ['Instanțele judecătorești (judecătoriile, tribunalele, curțile de apel, ÎCCJ)', 'Parlamentul', 'Guvernul și ministerele', 'Primăriile'],
    h: 'Judecătorii sunt independenți și se supun numai legii.',
    x: 'Puterea judecătorească este separată de cea legislativă și executivă pentru a asigura imparțialitatea.'
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A VIII-A (g: 3) – Istoria Românilor + Ed. economico-financiară
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 3, c: 'ro',
    q: 'Care a fost primul stat medieval românesc care și-a obținut independența în urma bătăliei de la Posada (1330)?',
    o: ['Țara Românească', 'Moldova', 'Dobrogea', 'Transilvania'],
    h: 'Voievodul Basarab I l-a învins pe regele Ungariei, Carol Robert de Anjou.',
    x: 'Victoria de la Posada (nov. 1330) a consfințit independența Țării Românești.'
  },
  {
    g: 3, c: 'ro',
    q: 'Ce domnitor al Moldovei a obținut marea victorie de la Vaslui (Podul Înalt) din 10 ianuarie 1475?',
    o: ['Ștefan cel Mare', 'Petru Rareș', 'Ioan Vodă cel Viteaz', 'Alexandru cel Bun'],
    h: 'Papa Sixt al IV-lea l-a numit „Atletul lui Hristos” după această biruință.',
    x: 'Ștefan cel Mare a învins o armată otomană mult superioară numeric, condusă de Soliman Pașa.'
  },
  {
    g: 3, c: 'ro',
    q: 'Ce domnitor al Țării Românești a fost executat la Constantinopol în 1714 împreună cu cei patru fii ai săi?',
    o: ['Constantin Brâncoveanu', 'Șerban Cantacuzino', 'Matei Basarab', 'Dimitrie Cantemir'],
    h: 'În timpul domniei sale s-a dezvoltat stilul brâncovenesc (ex. Mănăstirea Hurezi).',
    x: 'Constantin Brâncoveanu a domnit 26 de ani (1688–1714), fiind o epocă de mare înflorire culturală.'
  },
  {
    g: 3, c: 'ro',
    q: 'Cine a condus Revoluția din 1821 din Țara Românească, deschizând epoca modernă a istoriei românilor?',
    o: ['Tudor Vladimirescu', 'Nicolae Bălcescu', 'Mihail Kogălniceanu', 'Alexandru Ioan Cuza'],
    h: 'A condus oastea pandurilor din Oltenia și a emis „Proclamația de la Padeș”.',
    x: 'Mișcarea lui Tudor Vladimirescu a dus la înlăturarea domniilor fanariote în 1822.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce zile ale lunii ianuarie 1859 a fost ales Alexandru Ioan Cuza domn al Moldovei și al Țării Românești?',
    o: ['5 ianuarie și 24 ianuarie 1859', '1 decembrie și 24 ianuarie 1859', '9 mai și 10 mai 1859', '11 februarie și 10 mai 1859'],
    h: 'Mai întâi a fost ales la Iași, iar 19 zile mai târziu la București.',
    x: 'Dubla alegere a lui Alexandru Ioan Cuza a realizat Mica Unire, punând bazele statului român modern.'
  },
  {
    g: 3, c: 'ro',
    q: 'La ce dată a fost proclamată în Parlament Independența de Stat a României de către ministrul Mihail Kogălniceanu?',
    o: ['9 mai 1877', '24 ianuarie 1859', '1 decembrie 1918', '10 mai 1881'],
    h: 'A avut loc în timpul Războiului Ruso-Otoman, înaintea luptelor de la Plevna, Grivița și Smârdan.',
    x: 'La 9 mai 1877, România și-a proclamat independența absolută față de Imperiul Otoman.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce vară a Primului Război Mondial a obținut armata română marile victorii de la Mărăști, Mărășești și Oituz?',
    o: ['Vara anului 1917', 'Vara anului 1916', 'Toamna anului 1918', 'Primăvara anului 1915'],
    h: 'Atunci s-a născut celebra deviză „Pe aici nu se trece!”.',
    x: 'Victoriile din iulie–august 1917 au salvat statul român de la dispariție.'
  },
  {
    g: 3, c: 'ro',
    q: 'Care a fost ordinea cronologică a unirilor provinciilor istorice cu România în anul 1918?',
    o: ['Basarabia (27 martie), Bucovina (28 noiembrie), Transilvania (1 decembrie)', 'Transilvania, Basarabia, Bucovina', 'Bucovina, Basarabia, Transilvania', 'Basarabia, Transilvania, Bucovina'],
    h: 'Prima s-a unit provincia dintre Prut și Nistru în primăvară, iar ultima la Alba Iulia pe 1 decembrie.',
    x: 'Cele trei acte din 1918 au desăvârșit Marea Unire și formarea României Mari.'
  },
  {
    g: 3, c: 'ro',
    q: 'Ce s-a întâmplat în România la data de 23 august 1944?',
    o: ['România a ieșit din alianța cu Germania și s-a alăturat Națiunilor Unite', 'A fost proclamată Republica Populară Română', 'A izbucnit Revoluția Română', 'România a intrat în Primul Război Mondial'],
    h: 'Regele Mihai I a ordonat arestarea mareșalului Ion Antonescu.',
    x: 'Actul de la 23 august 1944 a scurtat războiul în Europa și a permis eliberarea nord-vestului Transilvaniei.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce an a fost abolită monarhia și proclamată Republica Populară Română, marcând instaurarea deplină a comunismului?',
    o: ['1947 (30 decembrie)', '1944 (23 august)', '1945 (6 martie)', '1965 (21 august)'],
    h: 'În acea zi, Regele Mihai I a fost silit să semneze actul de abdicare.',
    x: 'La 30 decembrie 1947, România a devenit republică populară sub control sovietic.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce oraș din România a izbucnit Revoluția anticomunistă la 16 decembrie 1989?',
    o: ['Timișoara', 'București', 'Brașov', 'Iași'],
    h: 'Este cel mai mare oraș din Banat, declarat primul oraș liber de comunism pe 20 decembrie 1989.',
    x: 'Revoluția începută la Timișoara s-a extins la București pe 21–22 decembrie 1989.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce an a devenit România membră cu drepturi depline a Uniunii Europene (UE)?',
    o: ['2007 (1 ianuarie)', '2004 (29 martie)', '1999', '2014'],
    h: 'A aderat la 3 ani după intrarea în NATO (2004), împreună cu Bulgaria.',
    x: 'La 1 ianuarie 2007, România a aderat la Uniunea Europeană.'
  },
  {
    g: 3, c: 'soc',
    q: 'La Educație economico-financiară (clasa a VIII-a), ce reprezintă „bugetul personal” sau „bugetul familiei”?',
    o: ['Planul financiar care compară veniturile cu cheltuielile într-o perioadă de timp', 'Lista tuturor magazinelor dintr-un oraș', 'Doar banii cheltuiți pe vacanțe', 'Un împrumut bancar pe 30 de ani'],
    h: 'Un buget echilibrat presupune ca veniturile să fie cel puțin egale cu cheltuielile.',
    x: 'Întocmirea bugetului ne ajută să economisim și să evităm îndatorarea excesivă.'
  },
  {
    g: 3, c: 'soc',
    q: 'Cum se numește creșterea generalizată și susținută a prețurilor bunurilor și serviciilor, care scade puterea de cumpărare a banilor?',
    o: ['Inflație', 'Deflație', 'Investiție', 'Dividende'],
    h: 'Când există acest fenomen, cu aceeași bancnotă cumperi mai puține produse decât anul trecut.',
    x: 'Banca Națională a României (BNR) are ca obiectiv principal asigurarea stabilității prețurilor.'
  },
  {
    g: 3, c: 'soc',
    q: 'Ce se întâmplă de regulă cu prețul unui produs atunci când CEREREA este mult mai mare decât OFERTA?',
    o: ['Prețul crește', 'Prețul scade la zero', 'Produsul devine gratuit', 'Prețul nu se modifică niciodată'],
    h: 'Gândește-te la un produs foarte căutat, dar aflat în cantitate limitată pe piață.',
    x: 'Legea cererii și a ofertei reglează prețurile într-o economie de piață.'
  },
  {
    g: 3, c: 'soc',
    q: 'Care este diferența principală dintre un card de DEBIT și un card de CREDIT?',
    o: ['Cardul de debit folosește banii proprii din cont, iar cel de credit folosește bani împrumutați de la bancă', 'Cardul de debit funcționează doar în străinătate', 'Cardul de credit nu are cod PIN', 'Nu există nicio diferență între ele'],
    h: 'La unul cheltuiești economiile tale, la celălalt apelezi la o linie de credit a băncii.',
    x: 'Folosirea responsabilă a cardurilor presupune cunoașterea comisioanelor și a dobânzilor.'
  },
  {
    g: 3, c: 'soc',
    q: 'Ce instituție din România emite moneda națională (leul) și supraveghează sistemul bancar?',
    o: ['Banca Națională a României (BNR)', 'Ministerul Educației', 'Camera de Comerț', 'Avocatul Poporului'],
    h: 'Este banca centrală a statului român.',
    x: 'BNR gestionează politica monetară și rezervele internaționale ale României.'
  },
  {
    g: 3, c: 'soc',
    q: 'În câte zile calendaristice are dreptul un consumator să returneze un produs cumpărat ONLINE, fără a invoca un motiv?',
    o: ['14 zile calendaristice', '2 zile', '365 de zile', 'Nu se poate returna niciun produs online'],
    h: 'Este un drept garantat la nivelul întregii Uniuni Europene pentru comerțul la distanță.',
    x: 'Dreptul de retragere în 14 zile protejează consumatorii care cumpără pe internet.'
  },
  {
    g: 3, c: 'soc',
    q: 'Care este diferența dintre o NEVOIE și o DORINȚĂ în gestionarea banilor?',
    o: ['Nevoia este esențială pentru trai (hrană, locuință, haine), iar dorința este un lucru plăcut, dar nu indispensabil', 'Dorința este întotdeauna mai importantă decât nevoia', 'Nevoile sunt gratuite, iar dorințele costă', 'Nu există nicio diferență'],
    h: 'Într-un buget responsabil, acoperim mai întâi nevoile și apoi dorințele.',
    x: 'Diferențierea între nevoi și dorințe este primul pas în educația financiară.'
  },
  {
    g: 3, c: 'soc',
    q: 'Ce instituție publică din România apără drepturile consumatorilor atunci când cumpărăm produse defecte sau expirate?',
    o: ['ANPC (Autoritatea Națională pentru Protecția Consumatorilor)', 'INS (Institutul Național de Statistică)', 'CNA (Consiliul Național al Audiovizualului)', 'OSIM'],
    h: 'Pentru a face o sesizare la această instituție este esențial să păstrezi bonul fiscal.',
    x: 'ANPC veghează la respectarea drepturilor consumatorilor și a siguranței produselor.'
  }
];/* Banca de întrebări grilă pentru „Brăduțul cu surprize” – Istorie & Educație Socială
- Strict conform programei naționale din România pentru Gimnaziu (clasele V–VIII)
- 80 de întrebări (20 per clasă), exclusiv cu 4 variante de răspuns!
- Prima variantă din array-ul `o` (o[0]) este mereu cea corectă – jocul le amestecă aleatoriu.
 */

window.BRADUT_BANK = [
  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A V-A (g: 0) – Istorie antică + Ed. socială (Drepturile copilului)
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 0, c: 'ant',
    q: 'În ce secol se încadrează anul 476 d.Hr., considerat sfârșitul Antichității în Europa Occidentală?',
    o: ['Secolul al V-lea', 'Secolul al IV-lea', 'Secolul al VI-lea', 'Secolul al III-lea'],
    h: 'Adună 1 la cifra sutelor (4 + 1).',
    x: 'Anul 476 d.Hr. aparține secolului al V-lea și marchează căderea Imperiului Roman de Apus.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cum se numesc izvoarele istorice care nu conțin text scris (unelte, arme, podoabe, ceramică)?',
    o: ['Izvoare nescrise (arheologice)', 'Izvoare epigrafice', 'Izvoare narative', 'Izvoare diplomatice'],
    h: 'Sunt descoperite prin săpături în pământ de către arheologi.',
    x: 'Izvoarele nescrise (materiale) sunt esențiale mai ales pentru studierea Preistoriei.'
  },
  {
    g: 0, c: 'ant',
    q: 'Care este cel mai vechi an dintre următoarele variante?',
    o: ['753 î.Hr.', '44 î.Hr.', '106 d.Hr.', '313 d.Hr.'],
    h: 'Anii dinainte de Hristos (î.Hr.) se numără descrescător spre anul 1.',
    x: '753 î.Hr. (anul legendar al întemeierii Romei) este cel mai îndepărtat în timp.'
  },
  {
    g: 0, c: 'ant',
    q: 'Ce fluviu a făcut posibilă dezvoltarea civilizației egiptene antice, fiind numit „darul” său de către Herodot?',
    o: ['Nilul', 'Eufratul', 'Indusul', 'Tigrul'],
    h: 'Este cel mai lung fluviu din Africa și se varsă în Marea Mediterană printr-o deltă.',
    x: 'Revărsările periodice ale Nilului lăsau un mâl fertil, permițând o agricultură bogată.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cum se numea scrierea inventată de sumerieni în Mesopotamia, realizată cu un vârf ascuțit pe tăblițe de lut?',
    o: ['Scrierea cuneiformă', 'Scrierea hieroglifică', 'Alfabetul fenician', 'Scrierea chirilică'],
    h: 'Semnele aveau formă de cuie sau triunghiuri.',
    x: 'Scrierea cuneiformă (în formă de cuie) este considerată cea mai veche scriere din lume.'
  },
  {
    g: 0, c: 'ant',
    q: 'În ce oraș-stat (polis) din Grecia Antică a apărut prima formă de democrație din istorie?',
    o: ['Atena', 'Sparta', 'Corint', 'Teba'],
    h: 'Orașul purta numele zeiței înțelepciunii și avea ca centru civic Agora.',
    x: 'La Atena, cetățenii bărbați liberi participau direct la Adunarea Poporului (Ecclesia).'
  },
  {
    g: 0, c: 'ant',
    q: 'În cinstea cărui zeu se organizau Jocurile Olimpice în Grecia Antică?',
    o: ['Zeus', 'Apollo', 'Poseidon', 'Ares'],
    h: 'Era considerat stăpânul zeilor din Olimp.',
    x: 'Primele Jocuri Olimpice atestate au avut loc la Olympia în anul 776 î.Hr., în cinstea lui Zeus.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cine a fost regele Macedoniei care a cucerit Imperiul Persan și a ajuns până în India?',
    o: ['Alexandru cel Mare', 'Leonidas', 'Pericle', 'Filip al II-lea'],
    h: 'A fost elevul filozofului Aristotel și a întemeiat orașul Alexandria în Egipt.',
    x: 'Alexandru Macedon a creat un vast imperiu euro-asiatic și a răspândit cultura elenistică.'
  },
  {
    g: 0, c: 'ant',
    q: 'Cine a devenit primul împărat al Romei în anul 27 î.Hr., punând bazele Principatului?',
    o: ['Octavian Augustus', 'Iulius Cezar', 'Nero', 'Marcus Aurelius'],
    h: 'A fost fiul adoptiv al lui Iulius Cezar și a inaugurat perioada de pace numită Pax Romana.',
    x: 'Sub Octavian Augustus, Roma a trecut de la Republică la Imperiu.'
  },
  {
    g: 0, c: 'ro',
    q: 'Cine a realizat prima unire a triburilor geto-dacice în secolul I î.Hr.?',
    o: ['Burebista', 'Decebal', 'Dromihete', 'Deceneu'],
    h: 'A fost sprijinit de marele preot Deceneu și a avut centrul puterii în Munții Orăștiei.',
    x: 'Burebista (82–44 î.Hr.) a creat un puternic regat geto-dac, respectat chiar și de Roma.'
  },
  {
    g: 0, c: 'ro',
    q: 'Care a fost capitala regatului dac în timpul lui Decebal?',
    o: ['Sarmizegetusa Regia', 'Tomis', 'Apulum', 'Napoca'],
    h: 'Se afla în Munții Orăștiei și avea un important complex de sanctuare.',
    x: 'Sarmizegetusa Regia a fost centrul politic, militar și religios al dacilor.'
  },
  {
    g: 0, c: 'ro',
    q: 'În ce an a fost transformată cea mai mare parte a Daciei în provincie romană de către împăratul Traian?',
    o: ['106 d.Hr.', '101 d.Hr.', '271 d.Hr.', '44 î.Hr.'],
    h: 'S-a întâmplat la finalul celui de-al doilea război daco-roman.',
    x: 'După cucerirea Sarmizegetusei Regia în 106 d.Hr., Dacia a devenit provincie imperială romană.'
  },
  {
    g: 0, c: 'soc',
    q: 'Potrivit Convenției ONU cu privire la drepturile copilului (1989), până la ce vârstă este considerată o persoană „copil”?',
    o: ['Până la împlinirea vârstei de 18 ani', 'Până la 14 ani', 'Până la 16 ani', 'Până la 12 ani'],
    h: 'Este vârsta la care se dobândește majoratul în România.',
    x: 'Convenția ONU definește copilul ca orice ființă umană sub vârsta de 18 ani.'
  },
  {
    g: 0, c: 'soc',
    q: 'Care dintre următoarele reprezintă un DREPT fundamental al copilului prevăzut în Convenția ONU?',
    o: ['Dreptul la educație, joacă și odihnă', 'Dreptul de a vota la alegerile parlamentare', 'Dreptul de a conduce autovehicule', 'Dreptul de a nu respecta regulamentul școlii'],
    h: 'Acest drept le permite copiilor să se dezvolte armonios și să învețe.',
    x: 'Învățământul general obligatoriu este gratuit și garantează dreptul fiecărui copil la educație.'
  },
  {
    g: 0, c: 'soc',
    q: 'Care este responsabilitatea (îndatorirea) corelativă dreptului copilului la un mediu școlar curat și sigur?',
    o: ['Să păstreze curățenia și să respecte regulile și colegii', 'Să repare singur clădirea școlii', 'Să decidă notele colegilor', 'Să lipsească de la ore când dorește'],
    h: 'Fiecare drept vine însoțit de o responsabilitate față de ceilalți.',
    x: 'Drepturile mele se opresc acolo unde încep drepturile celuilalt.'
  },
  {
    g: 0, c: 'soc',
    q: 'Ce instituție sau persoană are rolul principal de a apăra și promova drepturile copiilor în România, având un departament dedicat?',
    o: ['Avocatul Poporului (Avocatul Copilului)', 'Banca Națională a României', 'Academia Română', 'Ministerul Transporturilor'],
    h: 'Este o instituție independentă care primește sesizări privind încălcarea drepturilor.',
    x: 'Avocatul Copilului acționează pentru protecția și promovarea drepturilor copiilor.'
  },
  {
    g: 0, c: 'soc',
    q: 'La Educație socială (Gândire critică), cum se numește o idee preconcepută, generalizată și adesea greșită despre un grup de oameni?',
    o: ['Stereotip (prejudecată)', 'Argument valid', 'Dovadă științifică', 'Regulament'],
    h: 'De exemplu: „Băieții nu plâng niciodată” sau „Fetele nu se pricep la sport”.',
    x: 'Gândirea critică ne ajută să recunoaștem și să combatem stereotipurile și discriminarea.'
  },
  {
    g: 0, c: 'soc',
    q: 'Ce reprezintă „argumentarea” unei opinii în cadrul unei dezbateri la clasa a V-a?',
    o: ['Susținerea punctului de vedere cu motive logice și exemple', 'Ridicarea tonului pentru a-l acoperi pe coleg', 'Repetarea aceleiași afirmații fără explicații', 'Ignorarea opiniilor celorlalți'],
    h: 'Un argument răspunde la întrebarea „De ce crezi acest lucru?”.',
    x: 'Argumentarea presupune o afirmație (teză) susținută de dovezi și exemple relevante.'
  },
  {
    g: 0, c: 'soc',
    q: 'Cum se numește tratamentul nedrept și diferențiat aplicat unei persoane pe baza vârstei, genului, etniei sau dizabilității?',
    o: ['Discriminare', 'Empatie', 'Solidaritate', 'Cooperare'],
    h: 'Este interzisă atât de Constituția României, cât și de Convenția ONU.',
    x: 'Principiul nediscriminării garantează șanse și drepturi egale pentru toți copiii.'
  },
  {
    g: 0, c: 'soc',
    q: 'Ce înseamnă principiul „interesului superior al copilului”?',
    o: ['Orice decizie care privește un copil trebuie să țină cont în primul rând de binele lui', 'Copilul poate face orice fără reguli', 'Doar adulții au dreptul să își spună părerea', 'Copiii nu au nicio responsabilitate acasă'],
    h: 'Este principiul de bază al Legii nr. 272/2004 privind protecția și promovarea drepturilor copilului.',
    x: 'Toate deciziile luate de părinți, școală sau autorități trebuie să urmărească binele copilului.'
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A VI-A (g: 1) – Istorie universală (sec. XV–XIX) + Ed. interculturală
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 1, c: 'med',
    q: 'Ce navigator aflat în slujba Spaniei a ajuns în America în anul 1492, deschizând epoca Marilor Descoperiri Geografice?',
    o: ['Cristofor Columb', 'Vasco da Gama', 'Fernando Magellan', 'Bartolomeo Diaz'],
    h: 'A plecat din portul Palos cu trei corăbii: Santa Maria, Pinta și Niña.',
    x: 'Debarcarea lui Cristofor Columb din 12 octombrie 1492 a pus în legătură Lumea Veche cu Lumea Nouă.'
  },
  {
    g: 1, c: 'med',
    q: 'Ce expediție (1519–1522) a demonstrat practic că Pământul este rotund, realizând prima călătorie în jurul lumii?',
    o: ['Expediția condusă de Fernando Magellan', 'Expediția lui Vasco da Gama', 'Expediția lui Marco Polo', 'Expediția lui James Cook'],
    h: 'Corabia Victoria s-a întors în Spania după ce a traversat toate oceanele.',
    x: 'Expediția lui Magellan a realizat prima circumnavigație a Pământului.'
  },
  {
    g: 1, c: 'med',
    q: 'Cine a inventat în jurul anului 1450 tiparul cu litere mobile din metal în Europa?',
    o: ['Johannes Gutenberg', 'Leonardo da Vinci', 'Galileo Galilei', 'Nicolaus Copernic'],
    h: 'Prima carte majoră tipărită de el la Mainz a fost Biblia.',
    x: 'Tiparul lui Gutenberg a revoluționat răspândirea cărților și a ideilor Renașterii.'
  },
  {
    g: 1, c: 'med',
    q: 'Cine a pictat celebrele opere renascentiste „Mona Lisa” (Gioconda) și „Cina cea de Taină”?',
    o: ['Leonardo da Vinci', 'Michelangelo Buonarroti', 'Rafael Sanzio', 'Donatello'],
    h: 'A fost un geniu universal al Renașterii italiene: pictor, sculptor, arhitect și inventator.',
    x: 'Leonardo da Vinci întruchipează idealul „omului universal” al Renașterii.'
  },
  {
    g: 1, c: 'med',
    q: 'Cine a declanșat Reforma religioasă în Germania în anul 1517, afișând cele 95 de teze la Wittenberg?',
    o: ['Martin Luther', 'Jean Calvin', 'Henric al VIII-lea', 'Ignatius de Loyola'],
    h: 'A criticat vânzarea indulgențelor de către Biserica Catolică.',
    x: 'Acțiunea lui Martin Luther a dus la apariția protestantismului (luteranismului).'
  },
  {
    g: 1, c: 'med',
    q: 'Sub ce sultan a atins Imperiul Otoman apogeul puterii sale politice, militare și culturale în secolul al XVI-lea (1520–1566)?',
    o: ['Soliman Magnificul (Kanuni)', 'Mahomed al II-lea Cuceritorul', 'Baiazid I', 'Selim I'],
    h: 'A cucerit Belgradul (1521), a învins Ungaria la Mohács (1526) și a asediat Viena.',
    x: 'Domnia lui Soliman Magnificul este considerată „epoca de aur” a Imperiului Otoman.'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce savant italian a perfecționat luneta astronomică și a susținut teoria heliocentrică a lui Copernic în secolul al XVII-lea?',
    o: ['Galileo Galilei', 'Isaac Newton', 'Johannes Kepler', 'Giordano Bruno'],
    h: 'A descoperit cei mai mari sateliți ai planetei Jupiter și a fost judecat de Inchiziție.',
    x: 'Galileo Galilei este unul dintre fondatorii științei moderne și ai metodei experimentale.'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce rege al Franței a rămas în istorie sub numele de „Regele Soare”, simbol al absolutismului monarhic?',
    o: ['Ludovic al XIV-lea', 'Ludovic al XVI-lea', 'Francisc I', 'Henric al IV-lea'],
    h: 'A construit Palatul de la Versailles și i se atribuie deviza „Statul sunt eu”.',
    x: 'Domnia lui Ludovic al XIV-lea (1643–1715) a reprezentat apogeul absolutismului francez.'
  },
  {
    g: 1, c: 'mod',
    q: 'Cine a formulat în secolul al XVIII-lea teoria separării puterilor în stat (legislativă, executivă, judecătorească)?',
    o: ['Montesquieu', 'Voltaire', 'Jean-Jacques Rousseau', 'Denis Diderot'],
    h: 'A scris lucrarea iluministă „Despre spiritul legilor”.',
    x: 'Principiul separării puterilor în stat propus de Montesquieu stă la baza democrațiilor moderne.'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce document celebru a fost adoptat de coloniile americane la 4 iulie 1776?',
    o: ['Declarația de Independență', 'Declarația Drepturilor Omului și ale Cetățeanului', 'Bill of Rights', 'Magna Charta'],
    h: 'A fost redactată în principal de Thomas Jefferson și proclama separarea de Marea Britanie.',
    x: 'La 4 iulie 1776, cele 13 colonii engleze din America de Nord și-au proclamat independența (SUA).'
  },
  {
    g: 1, c: 'mod',
    q: 'Ce eveniment din 14 iulie 1789 a marcat izbucnirea Revoluției Franceze?',
    o: ['Căderea Bastiliei', 'Încoronarea lui Napoleon', 'Convocarea Stărilor Generale', 'Bătălia de la Waterloo'],
    h: 'A fost cucerită o veche fortăreață-închisoare din Paris, simbol al absolutismului.',
    x: '14 iulie a devenit ulterior Ziua Națională a Franței.'
  },
  {
    g: 1, c: 'mod',
    q: 'În ce țară a început Revoluția Industrială în a doua jumătate a secolului al XVIII-lea, impulsionată de motorul cu aburi al lui James Watt?',
    o: ['Marea Britanie (Anglia)', 'Franța', 'Rusia', 'Spania'],
    h: 'Dispunea de bogate resurse de cărbune și fier, precum și de o vastă rețea comercială.',
    x: 'Revoluția Industrială a înlocuit munca manuală din ateliere cu producția mecanizată din fabrici.'
  },
  {
    g: 1, c: 'soc',
    q: 'La Educație interculturală (clasa a VI-a), ce înseamnă „interculturalitatea”?',
    o: ['Dialogul, schimbul de valori și respectul reciproc între culturi diferite', 'Izolarea fiecărei culturi față de celelalte', 'Impunerea unei singure culturi tuturor oamenilor', 'Renunțarea la propriile tradiții'],
    h: 'Prefixul „inter-” arată legătura și interacțiunea dintre culturi.',
    x: 'Interculturalitatea presupune conviețuire pașnică, cunoaștere reciprocă și îmbogățire culturală.'
  },
  {
    g: 1, c: 'soc',
    q: 'Cum se numește un grup de cetățeni ai unui stat care are o limbă, o cultură sau o religie diferită de cea a majorității populației?',
    o: ['Minoritate națională (etnică)', 'Grup profesional', 'Majoritate parlamentară', 'Asociație sportivă'],
    h: 'În România trăiesc maghiari, romi, germani, ucraineni, lipoveni, tătari și alte comunități.',
    x: 'Statul român recunoaște și garantează dreptul minorităților naționale la păstrarea identității lor.'
  },
  {
    g: 1, c: 'soc',
    q: 'Ce atitudine presupune respectarea opiniilor, credințelor și obiceiurilor altor persoane, chiar dacă sunt diferite de ale noastre?',
    o: ['Toleranța', 'Intoleranța', 'Xenofobia', 'Segregarea'],
    h: 'Este o valoare esențială a unei societăți democratice și interculturale.',
    x: 'Toleranța înseamnă acceptare și respect față de diversitatea umană.'
  },
  {
    g: 1, c: 'soc',
    q: 'Cum se numește atitudinea de respingere, teamă sau ostilitate față de persoanele străine sau din alte culturi?',
    o: ['Xenofobie', 'Empatie', 'Filantropie', 'Diplomație'],
    h: 'Cuvântul provine din grecescul „xenos” (străin) și „phobos” (teamă).',
    x: 'Educația interculturală combate xenofobia și rasismul prin cunoaștere și dialog.'
  },
  {
    g: 1, c: 'soc',
    q: 'Care dintre următoarele elemente fac parte din „identitatea culturală” a unei comunități?',
    o: ['Limba, tradițiile, sărbătorile, portul popular și gastronomia', 'Doar codul numeric personal (CNP)', 'Doar înălțimea și culoarea ochilor', 'Numărul de înmatriculare al mașinii'],
    h: 'Aceste elemente se transmit din generație în generație.',
    x: 'Patrimoniul cultural material și imaterial definește identitatea fiecărei comunități.'
  },
  {
    g: 1, c: 'soc',
    q: 'Ce înseamnă „incluziunea socială” într-o clasă de elevi?',
    o: ['Integrarea și valorizarea tuturor elevilor, indiferent de origine sau nevoi speciale', 'Separarea elevilor pe criterii etnice', 'Excluderea celor care au alte tradiții', 'Interzicerea vorbirii limbii materne acasă'],
    h: 'O școală incluzivă oferă șanse egale fiecărui elev.',
    x: 'Incluziunea presupune adaptarea mediului astfel încât fiecare persoană să se simtă acceptată.'
  },
  {
    g: 1, c: 'soc',
    q: 'Ce reprezintă „patrimoniul cultural imaterial” (ex. colindatul de ceată bărbătească, doina, mărțișorul)?',
    o: ['Tradiții, obiceiuri, cântece și meșteșuguri transmise oral din generație în generație', 'Doar clădirile vechi din piatră', 'Doar autostrăzile și podurile moderne', 'Resursele minerale din subsol'],
    h: 'Nu poate fi atins fizic precum o cetate, dar trăiește prin oameni.',
    x: 'Multe tradiții românești sunt incluse în Patrimoniul Cultural Imaterial UNESCO.'
  },
  {
    g: 1, c: 'soc',
    q: 'De ce este diversitatea culturală considerată o bogăție pentru o societate?',
    o: ['Stimulează creativitatea, schimbul de idei și înțelegerea între oameni', 'Produce obligatoriu conflicte', 'Șterge istoria fiecărui popor', 'Împiedică progresul științific'],
    h: 'Gândește-te la împrumuturile lingvistice, culinare și artistice dintre popoare.',
    x: 'Diversitatea culturală lărgește orizontul de cunoaștere și favorizează inovația.'
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A VII-A (g: 2) – Istorie contemporană universală + Cetățenie democratică
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 2, c: 'mod',
    q: 'Ce mare personalitate politică a realizat unificarea Germaniei în anul 1871 prin politica „fierului și sângelui”?',
    o: ['Otto von Bismarck', 'Camillo Cavour', 'Napoleon al III-lea', 'Metternich'],
    h: 'A fost supranumit „Cancelarul de Fier” al Prusiei.',
    x: 'Sub conducerea lui Bismarck, Imperiul German a fost proclamat la Versailles în ianuarie 1871.'
  },
  {
    g: 2, c: 'mod',
    q: 'Cine a fost liderul revoluționar italian care a condus expediția „Cămășilor Roșii” în sudul Italiei (1860)?',
    o: ['Giuseppe Garibaldi', 'Giuseppe Mazzini', 'Victor Emmanuel al II-lea', 'Camillo Cavour'],
    h: 'A cucerit Sicilia și Neapole, predându-le regelui Sardiniei pentru a unifica Italia.',
    x: 'Giuseppe Garibaldi este considerat eroul popular al unificării Italiei (Risorgimento).'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce eveniment din 28 iunie 1914 a servit drept pretext pentru declanșarea Primului Război Mondial?',
    o: ['Atentatul de la Sarajevo', 'Scufundarea vasului Lusitania', 'Atacul de la Pearl Harbor', 'Bătălia de la Verdun'],
    h: 'Arhiducele Franz Ferdinand al Austro-Ungariei a fost asasinat în Bosnia.',
    x: 'Atentatul de la Sarajevo a activat sistemul de alianțe (Antanta și Puterile Centrale).'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce țări formau alianța numită Antanta (Tripla Înțelegere) la începutul Primului Război Mondial?',
    o: ['Franța, Marea Britanie și Rusia', 'Germania, Austro-Ungaria și Italia', 'SUA, Japonia și China', 'Germania, Imperiul Otoman și Bulgaria'],
    h: 'Lor li s-a alăturat și România în august 1916.',
    x: 'Antanta a învins Puterile Centrale în noiembrie 1918.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce organizație internațională a fost creată în 1919, după Primul Război Mondial, pentru a menține pacea mondială?',
    o: ['Societatea Națiilor (Liga Națiilor)', 'Organizația Națiunilor Unite (ONU)', 'NATO', 'Consiliul Europei'],
    h: 'A fost propusă în cele „14 puncte” ale președintelui american Woodrow Wilson.',
    x: 'Societatea Națiilor a avut sediul la Geneva, fiind precursorul ONU de astăzi.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce eveniment din 1 septembrie 1939 a declanșat Al Doilea Război Mondial în Europa?',
    o: ['Atacarea Poloniei de către Germania nazistă', 'Atacul asupra Franței', 'Invadarea URSS', 'Anschluss-ul (anexarea Austriei)'],
    h: 'La două zile după acest atac, Marea Britanie și Franța au declarat război Germaniei.',
    x: 'Invazia Poloniei (1 septembrie 1939) a marcat începutul celui mai distrugător conflict din istorie.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce eveniment din 7 decembrie 1941 a determinat intrarea Statelor Unite ale Americii în Al Doilea Război Mondial?',
    o: ['Atacul japonez de la Pearl Harbor', 'Debarcarea din Normandia', 'Bătălia de la Midway', 'Bombardarea Hiroshimei'],
    h: 'Aviația japoneză a bombardat baza navală americană din insulele Hawaii.',
    x: 'A doua zi după Pearl Harbor, SUA au declarat război Japoniei.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce document fundamental privind demnitatea umană a fost adoptat de Adunarea Generală a ONU la 10 decembrie 1948?',
    o: ['Declarația Universală a Drepturilor Omului', 'Tratatul de la Versailles', 'Carta Atlanticului', 'Declarația Schuman'],
    h: 'A fost redactată după ororile celui de-al Doilea Război Mondial, cu contribuția lui Eleanor Roosevelt.',
    x: '10 decembrie este celebrată anual în întreaga lume drept Ziua Internațională a Drepturilor Omului.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce simbol al Războiului Rece a divizat un mare oraș european între anii 1961 și 1989?',
    o: ['Zidul Berlinului', 'Cortina de Fier de la Viena', 'Linia Maginot', 'Zidul Varșoviei'],
    h: 'Separă partea de vest (democratică) de cea de est (comunistă) a capitalei germane.',
    x: 'Căderea Zidului Berlinului la 9 noiembrie 1989 a simbolizat prăbușirea regimurilor comuniste din Europa.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce alianță militară defensivă a fost înființată în 1949 de SUA și statele democratice din Europa Occidentală?',
    o: ['NATO (Organizația Tratatului Atlanticului de Nord)', 'Pactul de la Varșovia', 'Liga Națiilor', 'Mica Înțelegere'],
    h: 'România a aderat la această alianță în anul 2004.',
    x: 'NATO a fost creată pentru apărarea colectivă în fața expansiunii sovietice.'
  },
  {
    g: 2, c: 'cont',
    q: 'Ce tratat semnat în 1957 a pus bazele Comunității Economice Europene (Piața Comună), precursorul UE?',
    o: ['Tratatul de la Roma', 'Tratatul de la Maastricht', 'Tratatul de la Paris', 'Tratatul de la Lisabona'],
    h: 'A fost semnat de 6 state fondatoare (Franța, RFG, Italia, Belgia, Olanda, Luxemburg).',
    x: 'Tratatul de la Roma (25 martie 1957) a lansat integrarea economică europeană.'
  },
  {
    g: 2, c: 'cont',
    q: 'Cine a fost ultimul lider al URSS, inițiatorul reformelor „Perestroika” și „Glasnost”?',
    o: ['Mihail Gorbaciov', 'Nikita Hrușciov', 'Leonid Brejnev', 'Boris Elțîn'],
    h: 'Reformele sale au dus, fără voia lui, la destrămarea URSS în decembrie 1991.',
    x: 'Mihail Gorbaciov a condus URSS între 1985 și 1991.'
  },
  {
    g: 2, c: 'soc',
    q: 'La Educație pentru cetățenie democratică (clasa a VII-a), ce este „Constituția” unui stat?',
    o: ['Legea fundamentală a statului, căreia trebuie să i se supună toate celelalte legi', 'Un regulament intern al unei școli', 'O hotărâre a consiliului local', 'Un tratat comercial între două firme'],
    h: 'În România, actuala lege fundamentală a fost adoptată în 1991 și revizuită în 2003.',
    x: 'Constituția stabilește forma de guvernământ, drepturile cetățenilor și funcționarea instituțiilor statului.'
  },
  {
    g: 2, c: 'soc',
    q: 'Care instituție exercită puterea LEGISLATIVĂ (adoptă legile) în România?',
    o: ['Parlamentul României (Camera Deputaților și Senatul)', 'Guvernul României', 'Înalta Curte de Casație și Justiție', 'Curtea de Conturi'],
    h: 'Este organul reprezentativ suprem al poporului român, ales prin vot universal.',
    x: 'Parlamentul bicameral elaborează și adoptă legile țării.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce înseamnă principiul „statului de drept” într-o democrație?',
    o: ['Nimeni nu este mai presus de lege, inclusiv conducătorii statului', 'Legile se aplică doar cetățenilor obișnuiți', 'Guvernul poate schimba legile fără Parlament', 'Judecătorii primesc ordine de la partide'],
    h: 'Toate autoritățile și cetățenii se supun legii și Constituției.',
    x: 'Statul de drept garantează supremația legii și respectarea drepturilor fundamentale.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce caracteristici are votul în România, conform Constituției?',
    o: ['Universal, egal, direct, secret și liber exprimat', 'Public, obligatoriu și diferențiat după avere', 'Doar pentru bărbații peste 25 de ani', 'Indirect, prin intermediul primarului'],
    h: 'Fiecare cetățean de la 18 ani are un singur vot și îl exprimă în cabina de vot.',
    x: 'Votul universal, egal, direct, secret și liber exprimat este fundamentul democrației reprezentative.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce este „referendumul”?',
    o: ['Consultarea directă a cetățenilor prin vot asupra unei probleme de interes național sau local', 'O ședință a Guvernului', 'Un examen de admitere în administrație', 'O dezbatere televizată între candidați'],
    h: 'Este o formă de democrație directă (ex. pentru revizuirea Constituției).',
    x: 'Prin referendum, poporul își exercită suveranitatea în mod direct.'
  },
  {
    g: 2, c: 'soc',
    q: 'Care este rolul mass-mediei independente (presa liberă) într-o societate democratică?',
    o: ['Informează corect cetățenii și sancționează abuzurile puterii („a patra putere în stat”)', 'Aprobă legile în locul Parlamentului', 'Judecă procesele penale', 'Stabilește taxele și impozitele'],
    h: 'Libertatea de exprimare și absența cenzurii sunt esențiale pentru presă.',
    x: 'O presă liberă și pluralistă asigură transparența deciziilor publice.'
  },
  {
    g: 2, c: 'soc',
    q: 'Ce reprezintă „societatea civilă” (ONG-uri, asociații, fundații, sindicate)?',
    o: ['Organizații independente de stat prin care cetățenii se implică voluntar în rezolvarea problemelor comunității', 'Ministerele și agențiile guvernamentale', 'Armata și poliția', 'Partidele aflate la guvernare'],
    h: 'Exemple: asociații ecologiste, umanitare, de protecție a animalelor sau a drepturilor omului.',
    x: 'Societatea civilă reprezintă spiritul civic activ și participarea cetățenească.'
  },
  {
    g: 2, c: 'soc',
    q: 'Cine exercită puterea JUDECĂTOREASCĂ în România?',
    o: ['Instanțele judecătorești (judecătoriile, tribunalele, curțile de apel, ÎCCJ)', 'Parlamentul', 'Guvernul și ministerele', 'Primăriile'],
    h: 'Judecătorii sunt independenți și se supun numai legii.',
    x: 'Puterea judecătorească este separată de cea legislativă și executivă pentru a asigura imparțialitatea.'
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CLASA A VIII-A (g: 3) – Istoria Românilor + Ed. economico-financiară
  // ══════════════════════════════════════════════════════════════════════════
  {
    g: 3, c: 'ro',
    q: 'Care a fost primul stat medieval românesc care și-a obținut independența în urma bătăliei de la Posada (1330)?',
    o: ['Țara Românească', 'Moldova', 'Dobrogea', 'Transilvania'],
    h: 'Voievodul Basarab I l-a învins pe regele Ungariei, Carol Robert de Anjou.',
    x: 'Victoria de la Posada (nov. 1330) a consfințit independența Țării Românești.'
  },
  {
    g: 3, c: 'ro',
    q: 'Ce domnitor al Moldovei a obținut marea victorie de la Vaslui (Podul Înalt) din 10 ianuarie 1475?',
    o: ['Ștefan cel Mare', 'Petru Rareș', 'Ioan Vodă cel Viteaz', 'Alexandru cel Bun'],
    h: 'Papa Sixt al IV-lea l-a numit „Atletul lui Hristos” după această biruință.',
    x: 'Ștefan cel Mare a învins o armată otomană mult superioară numeric, condusă de Soliman Pașa.'
  },
  {
    g: 3, c: 'ro',
    q: 'Ce domnitor al Țării Românești a fost executat la Constantinopol în 1714 împreună cu cei patru fii ai săi?',
    o: ['Constantin Brâncoveanu', 'Șerban Cantacuzino', 'Matei Basarab', 'Dimitrie Cantemir'],
    h: 'În timpul domniei sale s-a dezvoltat stilul brâncovenesc (ex. Mănăstirea Hurezi).',
    x: 'Constantin Brâncoveanu a domnit 26 de ani (1688–1714), fiind o epocă de mare înflorire culturală.'
  },
  {
    g: 3, c: 'ro',
    q: 'Cine a condus Revoluția din 1821 din Țara Românească, deschizând epoca modernă a istoriei românilor?',
    o: ['Tudor Vladimirescu', 'Nicolae Bălcescu', 'Mihail Kogălniceanu', 'Alexandru Ioan Cuza'],
    h: 'A condus oastea pandurilor din Oltenia și a emis „Proclamația de la Padeș”.',
    x: 'Mișcarea lui Tudor Vladimirescu a dus la înlăturarea domniilor fanariote în 1822.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce zile ale lunii ianuarie 1859 a fost ales Alexandru Ioan Cuza domn al Moldovei și al Țării Românești?',
    o: ['5 ianuarie și 24 ianuarie 1859', '1 decembrie și 24 ianuarie 1859', '9 mai și 10 mai 1859', '11 februarie și 10 mai 1859'],
    h: 'Mai întâi a fost ales la Iași, iar 19 zile mai târziu la București.',
    x: 'Dubla alegere a lui Alexandru Ioan Cuza a realizat Mica Unire, punând bazele statului român modern.'
  },
  {
    g: 3, c: 'ro',
    q: 'La ce dată a fost proclamată în Parlament Independența de Stat a României de către ministrul Mihail Kogălniceanu?',
    o: ['9 mai 1877', '24 ianuarie 1859', '1 decembrie 1918', '10 mai 1881'],
    h: 'A avut loc în timpul Războiului Ruso-Otoman, înaintea luptelor de la Plevna, Grivița și Smârdan.',
    x: 'La 9 mai 1877, România și-a proclamat independența absolută față de Imperiul Otoman.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce vară a Primului Război Mondial a obținut armata română marile victorii de la Mărăști, Mărășești și Oituz?',
    o: ['Vara anului 1917', 'Vara anului 1916', 'Toamna anului 1918', 'Primăvara anului 1915'],
    h: 'Atunci s-a născut celebra deviză „Pe aici nu se trece!”.',
    x: 'Victoriile din iulie–august 1917 au salvat statul român de la dispariție.'
  },
  {
    g: 3, c: 'ro',
    q: 'Care a fost ordinea cronologică a unirilor provinciilor istorice cu România în anul 1918?',
    o: ['Basarabia (27 martie), Bucovina (28 noiembrie), Transilvania (1 decembrie)', 'Transilvania, Basarabia, Bucovina', 'Bucovina, Basarabia, Transilvania', 'Basarabia, Transilvania, Bucovina'],
    h: 'Prima s-a unit provincia dintre Prut și Nistru în primăvară, iar ultima la Alba Iulia pe 1 decembrie.',
    x: 'Cele trei acte din 1918 au desăvârșit Marea Unire și formarea României Mari.'
  },
  {
    g: 3, c: 'ro',
    q: 'Ce s-a întâmplat în România la data de 23 august 1944?',
    o: ['România a ieșit din alianța cu Germania și s-a alăturat Națiunilor Unite', 'A fost proclamată Republica Populară Română', 'A izbucnit Revoluția Română', 'România a intrat în Primul Război Mondial'],
    h: 'Regele Mihai I a ordonat arestarea mareșalului Ion Antonescu.',
    x: 'Actul de la 23 august 1944 a scurtat războiul în Europa și a permis eliberarea nord-vestului Transilvaniei.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce an a fost abolită monarhia și proclamată Republica Populară Română, marcând instaurarea deplină a comunismului?',
    o: ['1947 (30 decembrie)', '1944 (23 august)', '1945 (6 martie)', '1965 (21 august)'],
    h: 'În acea zi, Regele Mihai I a fost silit să semneze actul de abdicare.',
    x: 'La 30 decembrie 1947, România a devenit republică populară sub control sovietic.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce oraș din România a izbucnit Revoluția anticomunistă la 16 decembrie 1989?',
    o: ['Timișoara', 'București', 'Brașov', 'Iași'],
    h: 'Este cel mai mare oraș din Banat, declarat primul oraș liber de comunism pe 20 decembrie 1989.',
    x: 'Revoluția începută la Timișoara s-a extins la București pe 21–22 decembrie 1989.'
  },
  {
    g: 3, c: 'ro',
    q: 'În ce an a devenit România membră cu drepturi depline a Uniunii Europene (UE)?',
    o: ['2007 (1 ianuarie)', '2004 (29 martie)', '1999', '2014'],
    h: 'A aderat la 3 ani după intrarea în NATO (2004), împreună cu Bulgaria.',
    x: 'La 1 ianuarie 2007, România a aderat la Uniunea Europeană.'
  },
  {
    g: 3, c: 'soc',
    q: 'La Educație economico-financiară (clasa a VIII-a), ce reprezintă „bugetul personal” sau „bugetul familiei”?',
    o: ['Planul financiar care compară veniturile cu cheltuielile într-o perioadă de timp', 'Lista tuturor magazinelor dintr-un oraș', 'Doar banii cheltuiți pe vacanțe', 'Un împrumut bancar pe 30 de ani'],
    h: 'Un buget echilibrat presupune ca veniturile să fie cel puțin egale cu cheltuielile.',
    x: 'Întocmirea bugetului ne ajută să economisim și să evităm îndatorarea excesivă.'
  },
  {
    g: 3, c: 'soc',
    q: 'Cum se numește creșterea generalizată și susținută a prețurilor bunurilor și serviciilor, care scade puterea de cumpărare a banilor?',
    o: ['Inflație', 'Deflație', 'Investiție', 'Dividende'],
    h: 'Când există acest fenomen, cu aceeași bancnotă cumperi mai puține produse decât anul trecut.',
    x: 'Banca Națională a României (BNR) are ca obiectiv principal asigurarea stabilității prețurilor.'
  },
  {
    g: 3, c: 'soc',
    q: 'Ce se întâmplă de regulă cu prețul unui produs atunci când CEREREA este mult mai mare decât OFERTA?',
    o: ['Prețul crește', 'Prețul scade la zero', 'Produsul devine gratuit', 'Prețul nu se modifică niciodată'],
    h: 'Gândește-te la un produs foarte căutat, dar aflat în cantitate limitată pe piață.',
    x: 'Legea cererii și a ofertei reglează prețurile într-o economie de piață.'
  },
  {
    g: 3, c: 'soc',
    q: 'Care este diferența principală dintre un card de DEBIT și un card de CREDIT?',
    o: ['Cardul de debit folosește banii proprii din cont, iar cel de credit folosește bani împrumutați de la bancă', 'Cardul de debit funcționează doar în străinătate', 'Cardul de credit nu are cod PIN', 'Nu există nicio diferență între ele'],
    h: 'La unul cheltuiești economiile tale, la celălalt apelezi la o linie de credit a băncii.',
    x: 'Folosirea responsabilă a cardurilor presupune cunoașterea comisioanelor și a dobânzilor.'
  },
  {
    g: 3, c: 'soc',
    q: 'Ce instituție din România emite moneda națională (leul) și supraveghează sistemul bancar?',
    o: ['Banca Națională a României (BNR)', 'Ministerul Educației', 'Camera de Comerț', 'Avocatul Poporului'],
    h: 'Este banca centrală a statului român.',
    x: 'BNR gestionează politica monetară și rezervele internaționale ale României.'
  },
  {
    g: 3, c: 'soc',
    q: 'În câte zile calendaristice are dreptul un consumator să returneze un produs cumpărat ONLINE, fără a invoca un motiv?',
    o: ['14 zile calendaristice', '2 zile', '365 de zile', 'Nu se poate returna niciun produs online'],
    h: 'Este un drept garantat la nivelul întregii Uniuni Europene pentru comerțul la distanță.',
    x: 'Dreptul de retragere în 14 zile protejează consumatorii care cumpără pe internet.'
  },
  {
    g: 3, c: 'soc',
    q: 'Care este diferența dintre o NEVOIE și o DORINȚĂ în gestionarea banilor?',
    o: ['Nevoia este esențială pentru trai (hrană, locuință, haine), iar dorința este un lucru plăcut, dar nu indispensabil', 'Dorința este întotdeauna mai importantă decât nevoia', 'Nevoile sunt gratuite, iar dorințele costă', 'Nu există nicio diferență'],
    h: 'Într-un buget responsabil, acoperim mai întâi nevoile și apoi dorințele.',
    x: 'Diferențierea între nevoi și dorințe este primul pas în educația financiară.'
  },
  {
    g: 3, c: 'soc',
    q: 'Ce instituție publică din România apără drepturile consumatorilor atunci când cumpărăm produse defecte sau expirate?',
    o: ['ANPC (Autoritatea Națională pentru Protecția Consumatorilor)', 'INS (Institutul Național de Statistică)', 'CNA (Consiliul Național al Audiovizualului)', 'OSIM'],
    h: 'Pentru a face o sesizare la această instituție este esențial să păstrezi bonul fiscal.',
    x: 'ANPC veghează la respectarea drepturilor consumatorilor și a siguranței produselor.'
  }
];