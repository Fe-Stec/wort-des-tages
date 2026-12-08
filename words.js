// Seltene, aber echte deutsche Wörter. Bedeutungen und Beispielsätze selbst geschrieben.
// Eine Zeile pro Wort: Wort|Art|Bedeutung|Beispielsatz|Hinweis (optional)
// Art: der / die / das / die (Mz.) für Nomen, sonst Verb, Adjektiv oder Adverb.
// Neue Wörter einfach unten anfügen. Das Wort selbst dient als Kennung: bitte nicht nachträglich umbenennen.
const WORDS_RAW = `
Kummerspeck|der|Gewicht, das man sich aus Frust oder Traurigkeit angefuttert hat|Nach der Trennung hat er sich ordentlich Kummerspeck angegessen.
Fisimatenten|die (Mz.)|Umstände, Ausflüchte, alberne Sperenzchen|Mach keine Fisimatenten und komm endlich ins Bett!
Schlamassel|der|verfahrene, unangenehme Lage|Jetzt sitzen wir schön im Schlamassel.|aus dem Jiddischen
Kladderadatsch|der|Durcheinander, Zusammenbruch mit Getöse; auch Skandal|Als das Regal umkippte, gab es einen ziemlichen Kladderadatsch.
Firlefanz|der|überflüssiger Kram, Tand; auch alberner Unsinn|Lass den Firlefanz weg, ein schlichtes Kleid reicht.
Mumpitz|der|Unsinn, Quatsch|Das ist doch alles Mumpitz, was der erzählt.
Larifari|das|oberflächliches Geschwätz, Unsinn|Die Besprechung war reines Larifari.
Tohuwabohu|das|völliges Durcheinander, Chaos|Nach der Party herrschte in der Küche ein einziges Tohuwabohu.|aus dem Hebräischen
Schabernack|der|Streich, Neckerei|Die Kinder treiben gern Schabernack mit dem Nachbarn.
Klimbim|der|Kram, Krimskrams; auch viel Aufhebens|Wozu der ganze Klimbim? Ein Kuchen hätte gereicht.
Brimborium|das|übertriebener Aufwand, unnötiges Drumherum|Sie heirateten ohne großes Brimborium.
Gedöns|das|übertriebenes Getue; auch Kram|Mach nicht so ein Gedöns um deinen Geburtstag.|norddeutsch
Tamtam|das|großes Aufheben, Lärm um eine Sache|Um die Eröffnung wurde viel Tamtam gemacht.
Lapsus|der|kleiner Fehler, Versehen|Mir ist ein Lapsus unterlaufen: Ich habe deinen Namen falsch geschrieben.|lateinisch
Fauxpas|der|Verstoß gegen die guten Umgangsformen|Mit Turnschuhen zur Hochzeit, das war ein echter Fauxpas.|französisch
Hagestolz|der|älterer, eingefleischter Junggeselle|Der alte Hagestolz wollte nie heiraten.|veraltet
blümerant|Adjektiv|flau, schwindlig, unwohl|Nach der Achterbahn wurde mir ganz blümerant.
Ränkeschmied|der|jemand, der heimlich Intrigen spinnt|Der Ränkeschmied am Hof wartete nur auf seine Chance.
Hasenfuß|der|ängstlicher, feiger Mensch|Sei kein Hasenfuß und spring endlich ins Wasser!
Erbsenzähler|der|kleinlicher, übergenauer Mensch|Der Erbsenzähler hat jeden Cent auf der Rechnung nachgeprüft.
Duckmäuser|der|jemand, der aus Angst nie widerspricht|Im Büro sitzen leider nur Duckmäuser.
Tunichtgut|der|jemand, der nur Unfug anstellt|Ihr Sohn war als Kind ein rechter Tunichtgut.
Naseweis|der|vorlautes, neunmalkluges Kind|Na, du kleiner Naseweis, woher weißt du das denn?
Kleinod|das|Kostbarkeit, kleines Schmuckstück|Der versteckte Garten ist ein wahres Kleinod.
Sammelsurium|das|bunte, ungeordnete Ansammlung|In der Schublade liegt ein Sammelsurium aus Schrauben, Knöpfen und Batterien.
Kokolores|der|Unsinn, Getue|Erzähl mir keinen Kokolores!
Schnapsidee|die|verrückte, unüberlegte Idee|Im Winter zelten zu gehen war eine Schnapsidee.
Wolkenkuckucksheim|das|Fantasiewelt, Reich der unrealistischen Träume|Er lebt in einem Wolkenkuckucksheim und zahlt nie seine Miete.
Weltschmerz|der|Traurigkeit über die Unvollkommenheit der Welt|Im Herbst überkommt sie oft ein leiser Weltschmerz.
Torschlusspanik|die|Angst, im Leben etwas Wichtiges zu verpassen, solange noch Zeit ist|Mit 39 bekam er Torschlusspanik und kaufte ein Motorrad.
verschlimmbessern|Verb|beim Versuch, etwas zu verbessern, es schlechter machen|Ich habe den Text so lange überarbeitet, bis ich ihn verschlimmbessert hatte.
kabbeln|Verb|sich harmlos zanken (meist: sich kabbeln)|Die Geschwister kabbeln sich ständig, mögen sich aber sehr.|norddeutsch
bramarbasieren|Verb|prahlen, großsprecherisch aufschneiden|Am Stammtisch bramarbasiert er über seine Heldentaten.
lavieren|Verb|sich geschickt durch Schwierigkeiten winden, taktieren|Die Ministerin lavierte sich um jede klare Antwort herum.
fabulieren|Verb|fantasievoll erzählen, ausschmücken|Opa fabuliert gern von seinen Abenteuern auf See.
echauffieren|Verb|sich aufregen, sich erhitzen (meist: sich echauffieren)|Sie echauffierte sich über den zu kalten Kaffee.|französisch
mokieren|Verb|sich über jemanden lustig machen (meist: sich mokieren)|Er mokierte sich über ihren Hut.
schwadronieren|Verb|wortreich und prahlerisch daherreden|Er schwadronierte stundenlang über Politik.
lamentieren|Verb|laut jammern, klagen|Hör auf zu lamentieren und pack mit an!
sinnieren|Verb|grübeln, still nachdenken|Sie saß am Fenster und sinnierte über ihr Leben.
flanieren|Verb|gemächlich und genüsslich spazieren|Am Sonntag flanieren wir die Uferpromenade entlang.
kujonieren|Verb|schikanieren, jemanden gängeln|Der Chef kujoniert seine Angestellten.|veraltend
insistieren|Verb|hartnäckig auf etwas bestehen|Sie insistierte darauf, die Rechnung zu bezahlen.
brüskieren|Verb|jemanden schroff vor den Kopf stoßen|Mit seiner Absage hat er die Gastgeber brüskiert.
antichambrieren|Verb|unterwürfig um die Gunst einflussreicher Leute werben|Er musste lange antichambrieren, bis er den Auftrag bekam.|eigentlich: im Vorzimmer warten
bauchpinseln|Verb|jemandem schmeicheln (oft: sich gebauchpinselt fühlen)|Nach dem Lob fühlte sie sich richtig gebauchpinselt.
ramponieren|Verb|beschädigen, übel zurichten|Der Umzug hat das alte Sofa ziemlich ramponiert.
stibitzen|Verb|eine Kleinigkeit heimlich wegnehmen|Wer hat mir die letzte Praline stibitzt?
ausbaldowern|Verb|geschickt auskundschaften, herausfinden|Ich habe ausbaldowert, wo es die beste Pizza gibt.|aus der Gaunersprache
mauscheln|Verb|heimlich Absprachen treffen, schummeln|Bei der Vergabe der Aufträge wurde gemauschelt.
hudeln|Verb|hastig und schlampig arbeiten|Nur nicht hudeln, wir haben genug Zeit.|süddeutsch, österreichisch
fläzen|Verb|sich lässig hinlümmeln (meist: sich fläzen)|Er fläzte sich aufs Sofa und schaltete den Fernseher ein.
bräsig|Adjektiv|behäbig und selbstzufrieden träge|Bräsig saß er im Sessel und ließ die anderen arbeiten.|norddeutsch
behände|Adjektiv|flink und geschickt|Behände kletterte die Katze auf den Baum.
lauschig|Adjektiv|gemütlich, idyllisch und etwas versteckt|Wir fanden ein lauschiges Plätzchen unter der Linde.
kommod|Adjektiv|bequem, angenehm|Mit dem Nachtzug reist man recht kommod.|österreichisch, gehoben
hanebüchen|Adjektiv|haarsträubend, unglaublich (vor allem bei Unsinn)|Das ist eine hanebüchene Ausrede.
fadenscheinig|Adjektiv|leicht zu durchschauen, nicht überzeugend|Seine Begründung war ziemlich fadenscheinig.
verschroben|Adjektiv|seltsam, wunderlich, eigenbrötlerisch|Der verschrobene Nachbar sammelt alte Türklinken.
kauzig|Adjektiv|eigen, schrullig, wunderlich|Der kauzige Professor redete mit seinen Pflanzen.
zappenduster|Adjektiv|stockdunkel; auch: völlig aussichtslos|Wenn wir den Zug verpassen, ist es zappenduster.
bauernschlau|Adjektiv|listig, mit praktischer Lebensklugheit|Bauernschlau handelte er den Preis herunter.
mondän|Adjektiv|weltgewandt-elegant, im Stil der feinen Gesellschaft|Sie verbrachten den Sommer in einem mondänen Badeort.
lakonisch|Adjektiv|kurz, knapp und treffend|„Geht so“, antwortete sie lakonisch.
süffisant|Adjektiv|spöttisch und selbstgefällig|Er lächelte süffisant, als sie sich verrechnete.
jovial|Adjektiv|gönnerhaft-leutselig, betont wohlwollend|Der Direktor klopfte ihm jovial auf die Schulter.
ominös|Adjektiv|bedenklich, verdächtig, unheilvoll|Ein ominöser Brief lag ohne Absender im Kasten.
obsolet|Adjektiv|überholt, nicht mehr nötig|Mit dem neuen Gesetz ist die alte Regel obsolet.
opulent|Adjektiv|üppig, reichlich|Zum Fest gab es ein opulentes Buffet.
larmoyant|Adjektiv|weinerlich, wehleidig|Seine larmoyanten Klagen gingen allen auf die Nerven.|französisch
prätentiös|Adjektiv|anmaßend, sich wichtig gebend|Die Speisekarte war ziemlich prätentiös formuliert.
sakrosankt|Adjektiv|unantastbar, heilig|Sein Mittagsschlaf ist sakrosankt.
ubiquitär|Adjektiv|überall verbreitet|Smartphones sind heute ubiquitär.
pittoresk|Adjektiv|malerisch|Das pittoreske Dorf liegt direkt am See.
Petitesse|die|Kleinigkeit, Nebensache|Um solche Petitessen kümmere ich mich später.
Chuzpe|die|dreiste Unverfrorenheit|Er hatte die Chuzpe, sich vorzudrängeln und dann zu beschweren.|aus dem Jiddischen
Contenance|die|Fassung, Haltung|Trotz der Beleidigung bewahrte sie die Contenance.|französisch
Malesche|die|Unannehmlichkeit, Ärger|Mit dem Vermieter haben wir nur Malesche.|norddeutsch
Bredouille|die|Klemme, Verlegenheit|Ohne Schlüssel waren wir ganz schön in der Bredouille.|französisch
Zinnober|der|Unsinn, unnötiges Getue|Mach nicht so einen Zinnober wegen der paar Kratzer.|eigentlich ein roter Farbstoff
Kinkerlitzchen|die (Mz.)|Kleinigkeiten, Albernheiten, wertloser Kram|Für solche Kinkerlitzchen habe ich keine Zeit.
Trara|das|lautes Aufheben, Rummel|Wegen der Verspätung gab es großes Trara.
Remmidemmi|das|Trubel, lautes, ausgelassenes Feiern|Bei den Nachbarn war bis drei Uhr Remmidemmi.
Klabautermann|der|Schiffskobold aus der Seemannssage|Die Matrosen schworen, den Klabautermann gehört zu haben.
Lindwurm|der|Drache (in Sagen); auch eine lange Menschenschlange|Ein Lindwurm aus Touristen schob sich durch die Gasse.
Dünkel|der|Hochmut, Einbildung|Trotz seines Erfolgs ist er ohne jeden Dünkel geblieben.
Hybris|die|maßlose Selbstüberschätzung|Seine Hybris führte am Ende zum Absturz.|griechisch
Gusto|der|Appetit, Lust auf etwas|Ich hätte jetzt Gusto auf ein Stück Kuchen.|österreichisch, süddeutsch
Muckefuck|der|Ersatzkaffee, zum Beispiel aus Malz oder Getreide|Früher gab es bei Oma nur Muckefuck.
Schmonzes|der|Geschwätz, Unsinn|Red keinen Schmonzes!|aus dem Jiddischen
Gschaftlhuber|der|Wichtigtuer, der sich überall einmischt|Der Gschaftlhuber vom Vereinsvorstand wollte alles selbst bestimmen.|bairisch, österreichisch
Schlawiner|der|gerissener, schlitzohriger Mensch|Der kleine Schlawiner hat sich wieder ein zweites Eis erschwatzt.|süddeutsch
saumselig|Adjektiv|langsam, nachlässig, säumig|Der saumselige Handwerker kam erst nach drei Wochen.|gehoben
Querulant|der|jemand, der ständig nörgelt und Streit sucht|Der Querulant beschwert sich über jede Kleinigkeit.
Pfennigfuchser|der|geiziger, übertrieben sparsamer Mensch|Der Pfennigfuchser rechnet jede Tasse Kaffee einzeln ab.
Eigenbrötler|der|Sonderling, der am liebsten für sich bleibt|Der Eigenbrötler lebt allein am Waldrand.
Hallodri|der|leichtlebiger, unzuverlässiger Mann|Dieser Hallodri hat schon wieder ein Date vergessen.|bairisch, österreichisch
Schwerenöter|der|Frauenheld, Charmeur|Der alte Schwerenöter macht jeder Kellnerin Komplimente.
Sauertopf|der|missmutiger, griesgrämiger Mensch|Sei nicht so ein Sauertopf, lach doch mal!
Fettnäpfchen|das|peinliche Situation (ins Fettnäpfchen treten: sich ungeschickt blamieren)|Mit der Frage nach ihrem Mann ist er voll ins Fettnäpfchen getreten.
Augenwischerei|die|Täuschung, Schönfärberei|Die angebliche Preissenkung ist reine Augenwischerei.
Kuddelmuddel|der|Durcheinander, Wirrwarr|In den Akten herrscht ein heilloses Kuddelmuddel.|norddeutsch
Bagatelle|die|unbedeutende Kleinigkeit|Der Unfall war zum Glück nur eine Bagatelle.
Kotau|der|unterwürfige Verbeugung; Unterwerfung|Vor dem Investor machten alle einen tiefen Kotau.|aus dem Chinesischen
Lappalie|die|Kleinigkeit, Nichtigkeit|Wegen so einer Lappalie musst du nicht weinen.
lustwandeln|Verb|gemächlich und zum Vergnügen spazieren gehen|Im Schlosspark lustwandelten die Gäste zwischen den Beeten.|veraltet, gehoben
frohlocken|Verb|jubeln, triumphieren (oft schadenfroh)|Die Konkurrenz frohlockte über seinen Fehler.
anheischig|Adjektiv|sich anheischig machen: sich anbieten, etwas zu tun|Er machte sich anheischig, das Problem bis morgen zu lösen.|gehoben
Gemach|das|vornehmes Zimmer|Die Königin zog sich in ihre Gemächer zurück.|gehoben
alsbald|Adverb|bald darauf, sogleich|Alsbald kehrte Ruhe ein.|gehoben
mitnichten|Adverb|keineswegs, ganz und gar nicht|Das war mitnichten meine Absicht.
schnurstracks|Adverb|geradewegs, ohne Umweg, sofort|Nach der Schule ging sie schnurstracks nach Hause.
klammheimlich|Adverb|ganz heimlich, ohne dass es jemand merkt|Er hat sich klammheimlich aus dem Staub gemacht.
hinterfotzig|Adjektiv|hinterhältig, falsch|Das war eine hinterfotzige Bemerkung.|derb, süddeutsch
fuchsteufelswild|Adjektiv|äußerst wütend|Als er die Beule sah, wurde er fuchsteufelswild.
mucksmäuschenstill|Adjektiv|ganz still, kein Laut|Während der Geschichte waren die Kinder mucksmäuschenstill.
blauäugig|Adjektiv|naiv, allzu vertrauensselig|Es war blauäugig, ihm das Geld ohne Vertrag zu leihen.
Firnis|der|Schutzlack; übertragen: dünne äußere Schicht|Unter dem Firnis der Höflichkeit brodelte die Wut.
Ägide|die|Schutz, Leitung (unter der Ägide von …)|Das Projekt entstand unter der Ägide des Bürgermeisters.|gehoben
Fanal|das|Zeichen, das einen Umbruch ankündigt|Der Streik war ein Fanal für die ganze Branche.|gehoben
Menetekel|das|unheilvolles Warnzeichen|Die leeren Läden in der Innenstadt sind ein Menetekel.|biblisch
Pyrrhussieg|der|Sieg, der so teuer erkauft ist, dass er fast einer Niederlage gleicht|Der gewonnene Prozess war ein Pyrrhussieg: Die Anwaltskosten ruinierten ihn.|nach König Pyrrhus
Sisyphusarbeit|die|endlose, vergebliche Mühe|Im Herbst Laub zu rechen ist Sisyphusarbeit.|griechische Sage
Danaergeschenk|das|Geschenk, das dem Beschenkten Unheil bringt|Das geerbte Haus entpuppte sich als Danaergeschenk.|griechische Sage
Kassandraruf|der|Warnung vor Unheil, auf die niemand hört|Ihre Kassandrarufe wurden belächelt, bis die Firma pleiteging.|griechische Sage
Kaventsmann|der|Prachtexemplar, riesiges Ding; auch Riesenwelle|Der Angler zog einen Kaventsmann von Karpfen aus dem Teich.|norddeutsch
Trumm|das|großes, klobiges Stück|Was für ein Trumm von einem Schrank!|süddeutsch, österreichisch
Labsal|das|Erfrischung, Wohltat|Nach der Wanderung war das kühle Wasser ein Labsal.|gehoben
Kleinmut|der|Verzagtheit, Mutlosigkeit|Lass dich nicht vom Kleinmut packen!
Wankelmut|der|Unbeständigkeit, wechselnde Meinung|Ihr Wankelmut machte die Planung unmöglich.
Langmut|die|große Geduld und Nachsicht|Die Lehrerin bewies bei der lauten Klasse viel Langmut.
Muße|die|freie Zeit, in der man ohne Pflichten tun kann, was man mag|Endlich habe ich Muße, ein Buch zu lesen.
Habseligkeiten|die (Mz.)|die wenigen Dinge, die jemand besitzt|Er packte seine Habseligkeiten in einen Rucksack.
Firmament|das|Himmelsgewölbe|Am Firmament funkelten tausend Sterne.|gehoben
Dämmerschoppen|der|Glas Wein oder Bier am frühen Abend|Auf einen Dämmerschoppen treffen wir uns im Gasthaus.
Schlummertrunk|der|Getränk vor dem Schlafengehen|Zum Schlummertrunk gab es einen kleinen Kräuterlikör.
Treppenwitz|der|treffende Antwort, die einem erst zu spät einfällt; auch Ironie des Schicksals|Ein Treppenwitz der Geschichte: Der Erfinder starb an seiner eigenen Erfindung.
verballhornen|Verb|ein Wort oder einen Namen entstellen|Die Kinder verballhornten den Namen der Lehrerin.|nach dem Drucker Ballhorn
zaudern|Verb|zögern, unentschlossen sein|Er zauderte zu lange, und die Wohnung war weg.
grämen|Verb|sich kümmern, traurig sein (meist: sich grämen)|Gräm dich nicht, das wird schon wieder.
hadern|Verb|mit etwas unzufrieden sein, sich nicht abfinden können|Sie hadert immer noch mit ihrer Entscheidung.
feixen|Verb|schadenfroh oder spöttisch grinsen|Die Jungs feixten, als er im Matsch ausrutschte.
frotzeln|Verb|necken, gutmütig aufziehen|Die Kollegen frotzeln gern über seine bunten Socken.
nölen|Verb|nörgeln, quengelnd jammern|Hör auf zu nölen, wir sind gleich da.|norddeutsch
mäkeln|Verb|an allem herumkritisieren|Er mäkelt ständig am Essen herum.
tüfteln|Verb|geduldig an etwas herumbasteln oder knobeln|Er tüftelt seit Wochen an seiner Erfindung.
fuchteln|Verb|wild mit den Händen herumfahren|Er fuchtelte mit den Armen, um das Taxi anzuhalten.
schwofen|Verb|tanzen gehen, feiern|Am Samstag gehen wir schwofen.|umgangssprachlich, veraltend
picheln|Verb|gemütlich Alkohol trinken|Abends picheln die beiden gern ein Gläschen Wein.
schnabulieren|Verb|genüsslich essen, naschen|Die Kinder schnabulierten die Plätzchen.
flunkern|Verb|harmlos schwindeln, ein bisschen lügen|Beim Alter hat sie ein wenig geflunkert.
Geplänkel|das|harmloses kleines Wortgefecht|Das Geplänkel zwischen den beiden war eher liebevoll.
lümmeln|Verb|sich unordentlich hinflegeln|Lümmel nicht so auf dem Stuhl herum!
Döspaddel|der|Dummkopf, Trottel (meist gutmütig)|Du Döspaddel hast die Haustür offen gelassen!|norddeutsch
Tranfunzel|die|langsamer, träger Mensch|Beeil dich, du Tranfunzel!|eigentlich: trübe Öllampe
Spökenkieker|der|Hellseher; auch Schwarzseher|Der alte Spökenkieker sagt jedes Jahr einen harten Winter voraus.|norddeutsch
Kiebitz|der|Zuschauer beim Kartenspiel, der ungefragt Ratschläge gibt|Der Kiebitz hinter mir hat mein Blatt verraten.|eigentlich ein Vogel
Hasardeur|der|jemand, der leichtsinnig alles riskiert|An der Börse benahm er sich wie ein Hasardeur.|französisch
Bonvivant|der|Lebemann, Genießer|Der Bonvivant verbrachte die Nächte in Bars und Theatern.|französisch
Parvenü|der|Emporkömmling, der plötzlich reich geworden ist|Die alte Gesellschaft verachtete den Parvenü.|französisch
Ohrenschmaus|der|Genuss für die Ohren|Das Konzert war ein echter Ohrenschmaus.
Augenweide|die|besonders schöner Anblick|Der blühende Garten ist eine Augenweide.
Schnickschnack|der|überflüssiges Zubehör, Kram|Ich brauche ein Handy ohne Schnickschnack.
Kalauer|der|flacher Wortwitz|Opa erzählt beim Essen einen Kalauer nach dem anderen.
Bonmot|das|treffende, geistreiche Bemerkung|Mit einem Bonmot rettete er die angespannte Stimmung.|französisch
Plattitüde|die|nichtssagende, abgedroschene Redensart|Seine Rede bestand nur aus Plattitüden.
Euphemismus|der|beschönigender Ausdruck|„Freisetzen“ ist ein Euphemismus für „entlassen“.
Quintessenz|die|das Wesentliche, der Kern einer Sache|Die Quintessenz des Buches: Weniger ist mehr.
Usus|der|Brauch, Gewohnheit|Bei uns ist es Usus, dass der Neue Kuchen mitbringt.|lateinisch
querbeet|Adverb|kreuz und quer, ohne bestimmte Ordnung|Wir haben querbeet alles probiert, was auf der Karte stand.
holterdiepolter|Adverb|überstürzt und polternd|Holterdiepolter fiel der Koffer die Treppe hinunter.
ratzfatz|Adverb|blitzschnell|Ratzfatz war der Kuchen aufgegessen.
tunlichst|Adverb|möglichst, unbedingt|Diese Gegend solltest du nachts tunlichst meiden.
geflissentlich|Adverb|absichtlich, bewusst (oft: geflissentlich übersehen)|Sie überhörte seine Bemerkung geflissentlich.
weiland|Adverb|einst, früher|Hier stand weiland eine Mühle.|veraltet
dereinst|Adverb|einst, irgendwann (in Zukunft oder Vergangenheit)|Dereinst wirst du an meine Worte denken.|gehoben
Unbill|die|Unrecht, Ungemach|Sie ertrug die Unbill des Wetters ohne Klagen.|gehoben
Ungemach|das|Unannehmlichkeit, Ärger, Übel|Der Streik brachte den Reisenden viel Ungemach.|gehoben
Obacht|die|Achtung, Vorsicht (Obacht geben)|Obacht, die Stufe ist glatt!|süddeutsch
Zwist|der|Streit, Zerwürfnis|Ein alter Zwist trennte die beiden Familien.|gehoben
Fehde|die|lange andauernder, erbitterter Streit|Die Nachbarn führen seit Jahren eine Fehde um die Hecke.
Wonneproppen|der|pausbäckiges, niedliches Kleinkind|Was für ein Wonneproppen, euer Baby!
Racker|der|lebhafter, frecher kleiner Kerl (liebevoll)|Der kleine Racker hat schon wieder die Katze geärgert.
Sperenzchen|die (Mz.)|Umstände, Schwierigkeiten, Ausflüchte|Mach keine Sperenzchen und iss dein Gemüse.
Pipifax|der|unwichtiger Kleinkram, Unsinn|Halt dich nicht mit solchem Pipifax auf.
Hirngespinst|das|Einbildung, wirre Idee|Die Verschwörung ist ein reines Hirngespinst.
Luftschloss|das|schöner, aber unrealistischer Plan|Statt Luftschlösser zu bauen, sollte er sich einen Job suchen.
Zankapfel|der|Gegenstand eines Streits|Die Fernbedienung ist bei uns der ewige Zankapfel.
Steckenpferd|das|Lieblingsbeschäftigung, Hobby|Alte Landkarten sind sein Steckenpferd.
Hemmschuh|der|Hindernis, Bremse|Die Bürokratie ist ein Hemmschuh für neue Ideen.
Achillesferse|die|empfindliche Schwachstelle|Mathe ist meine Achillesferse.|griechische Sage
Damoklesschwert|das|ständig drohende Gefahr|Die Kündigung schwebte wie ein Damoklesschwert über ihm.|griechische Sage
Feigenblatt|das|Tarnung, um etwas Unangenehmes zu verdecken|Das kleine Umweltprojekt ist nur ein Feigenblatt der Firma.
Gretchenfrage|die|heikle Gewissensfrage, die man ungern beantwortet|Und nun die Gretchenfrage: Wer soll das bezahlen?|nach Goethes Faust
Schildbürgerstreich|der|törichte, sinnlose Handlung (meist von Behörden)|Eine Brücke ohne Zufahrt zu bauen ist ein echter Schildbürgerstreich.
Kaffeesatzleserei|die|unseriöse Vorhersage, reines Raten|Wahlprognosen ein Jahr vorher sind Kaffeesatzleserei.
Milchmädchenrechnung|die|naive Rechnung, die nicht aufgeht|Billig kaufen und doppelt kaufen, das ist eine Milchmädchenrechnung.
Rohrkrepierer|der|Vorhaben, das seinem Urheber selbst schadet|Die Werbekampagne wurde zum Rohrkrepierer.
Plumeau|das|dickes Federbett, Daunendecke|Im Winter kuschelt sie sich unter ihr Plumeau.|französisch, regional
Paraplü|der|Regenschirm|Vergiss den Paraplü nicht, es soll regnen!|veraltet, französisch
Trottoir|das|Gehweg, Bürgersteig|Die Kinder spielten auf dem Trottoir.|französisch, süddeutsch, schweizerisch
Kalfaktor|der|jemand, der niedere Hilfsdienste erledigt; im Gefängnis ein Häftling mit Hilfsaufgaben|Er war im Theater eine Art Kalfaktor, der Kulissen schob und Kaffee kochte.|veraltend
Faktotum|das|langjähriger Helfer für alles|Herr Kraus ist seit dreißig Jahren das Faktotum des Hotels.|lateinisch
Famulus|der|Gehilfe eines Gelehrten; heute auch Medizinstudent im Praktikum|Wie ein Famulus trug er dem Professor die Bücher hinterher.|lateinisch
Adlatus|der|Gehilfe, rechte Hand|Der Minister erschien mit seinem Adlatus.|lateinisch, gehoben
Habenichts|der|armer Mensch ohne Besitz|Als Habenichts kam er in die Stadt und wurde reich.
Tausendsassa|der|vielseitig begabter Mensch, der alles kann|Sie malt, kocht und repariert Autos, ein echter Tausendsassa.
Leisetreter|der|jemand, der sich nichts zu sagen traut|In der Sitzung saßen nur Leisetreter, keiner widersprach.
Schmock|der|gesinnungsloser, oberflächlicher Schreiberling|Der Artikel war das Werk eines Schmocks.|nach einer Figur von Gustav Freytag
Hofschranze|die|Höfling, Schmeichler in der Nähe der Mächtigen|Der Chef ist umgeben von Hofschranzen, die ihm nach dem Mund reden.|abwertend
Speichellecker|der|unterwürfiger Schmeichler|Der Speichellecker lobte jede Idee des Direktors.|abwertend
Lackaffe|der|eitler, geschniegelter Mann|Der Lackaffe stand mehr vor dem Spiegel als im Büro.|abwertend
Geck|der|eitler Modenarr|Mit Stock und Monokel wirkte er wie ein Geck aus dem letzten Jahrhundert.
Stutzer|der|übertrieben modisch gekleideter Mann|Der junge Stutzer flanierte im neuen Anzug über den Boulevard.|veraltet
Blaustrumpf|der|gebildete Frau (früher abwertend gemeint)|Weil sie lieber las als tanzte, nannte man sie einen Blaustrumpf.|veraltet
Xanthippe|die|zänkische, streitsüchtige Frau|Die alte Xanthippe von nebenan schimpft über jedes Geräusch.|nach der Frau des Sokrates
Luftikus|der|oberflächlicher, unzuverlässiger Mensch|Verlass dich nicht auf diesen Luftikus.
Windbeutel|der|leichtsinniger, unzuverlässiger Mensch; auch ein Gebäck|Der Windbeutel hat schon wieder Schulden gemacht.
Schaumschläger|der|Angeber, der mehr verspricht, als er hält|Hinter seinen großen Plänen steckt nur ein Schaumschläger.
Maulheld|der|jemand, der groß redet, aber nichts tut|Vor der Prügelei lief der Maulheld als Erster weg.|abwertend
Banause|der|Mensch ohne Sinn für Kunst und Feinheiten|Nur ein Banause trinkt so einen Wein aus dem Zahnputzbecher.
Philister|der|spießiger, engstirniger Mensch|Die Studenten spotteten über die Philister in der Kleinstadt.|gehoben
Spießgeselle|der|Mittäter, Kumpan bei üblen Taten|Der Dieb und seine Spießgesellen wurden gefasst.
Galgenstrick|der|Schlingel, Taugenichts|Du kleiner Galgenstrick hast die Kekse versteckt!|scherzhaft
Halunke|der|Schurke, Gauner|Der Halunke hat uns das Doppelte berechnet.
Tagedieb|der|Faulenzer, der den Tag vertrödelt|Steh endlich auf, du Tagedieb!|veraltend
Müßiggänger|der|jemand, der untätig in den Tag hineinlebt|Als Müßiggänger verbrachte er seine Tage im Café.
Trauerkloß|der|langweiliger, freudloser Mensch|Sei kein Trauerkloß und komm mit tanzen.
Miesepeter|der|ständig schlecht gelaunter Nörgler|Der Miesepeter findet an jedem Ausflug etwas auszusetzen.
Griesgram|der|mürrischer, verdrießlicher Mensch|Der alte Griesgram grüßt nie zurück.
Heißsporn|der|ungestümer, hitzköpfiger Mensch|Der junge Heißsporn wollte sofort zurückschlagen.
Wüterich|der|jähzorniger, gewalttätiger Mensch|Der Wüterich warf vor Zorn den Stuhl um.
Rabauke|der|Rüpel, Raufbold|Ein paar Rabauken haben die Bank im Park beschmiert.
Raufbold|der|jemand, der gern Streit und Prügeleien sucht|Im Dorf war er als Raufbold bekannt.
Stoffel|der|ungehobelter, wortkarger Mensch|So ein Stoffel, nicht mal Danke hat er gesagt.
Tölpel|der|ungeschickter, einfältiger Mensch|Der Tölpel ist über seine eigenen Füße gestolpert.
Trampel|der|plumper, ungeschickter Mensch|Du Trampel, das war mein Fuß!
Einfaltspinsel|der|naiver Dummkopf|Nur ein Einfaltspinsel glaubt diese Werbung.
Dummerjan|der|Dummkopf (meist gutmütig)|Ach, du Dummerjan, das war doch nur ein Scherz.
Pappenheimer|die (Mz.)|Leute, deren Schwächen man gut kennt (ich kenne meine Pappenheimer)|Die Lehrerin kennt ihre Pappenheimer und sammelte die Handys vorher ein.|nach Schillers Wallenstein
Nimmersatt|der|jemand, der nie genug bekommt|Der kleine Nimmersatt will schon das dritte Stück Torte.
Schleckermaul|das|jemand, der gern Süßes nascht|Unser Schleckermaul hat die Schokolade gefunden.
Ingrimm|der|verbissene, nach innen gerichtete Wut|Voller Ingrimm sah er zu, wie der Rivale gewann.|gehoben
Verdruss|der|Ärger, Unzufriedenheit|Zu ihrem Verdruss war der Zug schon wieder verspätet.
Ennui|der|Langeweile, Überdruss|Im Ferienhaus überfiel ihn bald ein tiefer Ennui.|französisch, gehoben
Überdruss|der|Widerwille aus Übersättigung|Bis zum Überdruss wurde das Lied im Radio gespielt.
Schwermut|die|tiefe, anhaltende Traurigkeit|Eine leise Schwermut lag über dem verlassenen Dorf.
Wehmut|die|sanfte Trauer um Vergangenes|Mit Wehmut blätterte sie im alten Fotoalbum.
Gram|der|tiefer, nagender Kummer|Vor Gram konnte die Witwe kaum noch essen.|gehoben
Bangigkeit|die|ängstliche Unruhe|Mit Bangigkeit wartete er auf das Ergebnis.|gehoben
Beklommenheit|die|Gefühl von Enge und Angst|Eine seltsame Beklommenheit erfasste sie im dunklen Flur.
Fracksausen|das|Angst (Fracksausen haben)|Vor der Prüfung hatte ich ganz schön Fracksausen.|umgangssprachlich
Bammel|der|Angst (Bammel haben)|Vor dem Zahnarzt habe ich immer Bammel.|umgangssprachlich
Muffensausen|das|Angst (Muffensausen haben)|Oben auf dem Sprungturm bekam er Muffensausen.|umgangssprachlich
Gleichmut|der|innere Gelassenheit|Mit stoischem Gleichmut ertrug er den Stau.
Seelenruhe|die|völlige, unerschütterliche Gelassenheit|In aller Seelenruhe trank sie ihren Tee, während alle hetzten.
Liederjan|der|liederlicher, unordentlicher Mensch|Der Liederjan hat seine Wohnung völlig verkommen lassen.|veraltend
Schlendrian|der|Schlamperei, nachlässiger Trott|In der Behörde ist der Schlendrian eingezogen.
Schlaraffenland|das|Märchenland, in dem man ohne Arbeit im Überfluss lebt|Das Buffet war ein wahres Schlaraffenland.
Kanaille|die|Schuft, gemeiner Mensch|Diese Kanaille hat mich betrogen!|veraltet, französisch
Mischpoke|die|Familie, Sippschaft (abwertend)|Zur Hochzeit kam die ganze Mischpoke.|aus dem Jiddischen
Sippschaft|die|Verwandtschaft; auch Bande (abwertend)|Mit seiner ganzen Sippschaft stand er vor der Tür.
Bagage|die|Gesindel, Pack|Mit dieser Bagage will ich nichts zu tun haben.|abwertend, französisch
Schickeria|die|Kreis reicher, modebewusster Leute, die sich gern zeigen|In dem Club trifft sich die Münchner Schickeria.
Hautevolee|die|die feine, vornehme Gesellschaft|Zum Ball erschien die gesamte Hautevolee der Stadt.|französisch, oft spöttisch
Bohème|die|Künstlerwelt mit ungebundenem Lebensstil|In jungen Jahren lebte er mitten in der Pariser Bohème.|französisch
Klüngel|der|Vetternwirtschaft, Kreis, der sich Vorteile zuschiebt|Im Stadtrat herrscht ein übler Klüngel.|rheinisch
Kungelei|die|heimliche Absprache zum eigenen Vorteil|Die Vergabe war eine einzige Kungelei.
Schmu|der|kleiner Betrug, Schummelei (Schmu machen)|Beim Kartenspiel hat er Schmu gemacht.|umgangssprachlich
Humbug|der|Schwindel, Unsinn|Das Wundermittel ist doch alles Humbug.
Fez|der|Spaß, Unfug (Fez machen)|Die Kinder haben im Schnee nur Fez gemacht.|umgangssprachlich
Jux|der|Scherz, Spaß|Das war doch nur ein Jux!
Ulk|der|Spaß, Scherz|Aus Ulk zog er sich eine Perücke auf.
Gaudi|die|Spaß, Vergnügen|Die Schlittenfahrt war eine Riesengaudi.|bairisch, österreichisch
Rambazamba|das|lauter Trubel, Krach|Auf dem Stadtfest war bis spät Rambazamba.|umgangssprachlich
Budenzauber|der|ausgelassene Feier in einer Wohnung|Zum Abschluss gab es noch einen Budenzauber im Studentenheim.
Klamauk|der|lauter Ulk, alberne Komik|Der Film ist reiner Klamauk, aber lustig.
Radau|der|Lärm, Krach|Wer macht da oben so einen Radau?
Hokuspokus|der|Zauberei; auch Täuschung, Theater|Lass den Hokuspokus und sag, was los ist.
Plunder|der|wertloser Kram|Den ganzen Plunder auf dem Dachboden werfen wir weg.
Tinnef|der|wertloses Zeug; auch Unsinn|Auf dem Markt gab es nur Tinnef.|aus dem Jiddischen
Ramsch|der|minderwertige Ware|Im Ramsch fand sie eine echte Perle.
Tand|der|wertloser, glänzender Kram|Der Schmuck war nur billiger Tand.|gehoben
Nippes|die (Mz.)|kleine Ziergegenstände, Porzellanfigürchen|Omas Regal ist voller Nippes.
Bimbes|der|Geld|Für die Reise fehlt uns noch der Bimbes.|umgangssprachlich
Moneten|die (Mz.)|Geld|Rück die Moneten raus!|umgangssprachlich
Zaster|der|Geld|Ohne Zaster kein Urlaub.|umgangssprachlich
Mammon|der|Geld, Reichtum (abwertend)|Er hat seine Ideale für den schnöden Mammon verraten.|biblisch
Obolus|der|kleiner Geldbetrag, Beitrag|Für den Kaffee entrichten alle einen kleinen Obolus.|griechisch
Scherflein|das|kleiner Beitrag (sein Scherflein beitragen)|Jeder hat sein Scherflein zum Geschenk beigetragen.
Pinkepinke|die|Geld|Hast du genug Pinkepinke dabei?|umgangssprachlich
Groschengrab|das|Gerät oder Sache, die ständig Geld verschlingt|Das alte Auto ist ein echtes Groschengrab.
Leibchen|das|Unterhemd; Trikot|Die Mannschaft trug grüne Leibchen.|regional
Paletot|der|eleganter, knielanger Herrenmantel|Er schlug den Kragen seines Paletots hoch.|veraltet, französisch
Pelerine|die|ärmelloser Umhang, Regencape|Der Briefträger trug eine Pelerine aus Loden.|veraltet
Kemenate|die|Frauengemach einer Burg; heute scherzhaft: gemütliches Zimmer|Sie zog sich mit ihrem Buch in ihre Kemenate zurück.
Abort|der|Toilette|Der Abort war draußen auf dem Hof.|veraltet
Chaiselongue|die|gepolstertes Liegesofa mit Kopfteil|Nach dem Essen ruhte sie auf der Chaiselongue.|französisch
Kanapee|das|Sofa; auch belegtes Brothäppchen|Zum Empfang gab es Sekt und Kanapees.|französisch
Vertiko|das|kleiner, verzierter Schrank mit Schublade oben|Im Vertiko lag das gute Silberbesteck.|veraltet
Zuber|der|großer, offener Holzbottich|Früher badete man samstags im Zuber.
Schemel|der|Hocker ohne Lehne|Zum Melken setzte sie sich auf den Schemel.
Fidibus|der|gefalteter Papierstreifen zum Feueranzünden|Mit einem Fidibus zündete Großvater seine Pfeife an.|veraltet
Kandare|die|Gebissstange beim Pferd (jemanden an die Kandare nehmen: streng kontrollieren)|Der neue Trainer nimmt die Spieler an die Kandare.
Schlafittchen|das|Kragen (jemanden am Schlafittchen packen)|Der Hausmeister packte den Jungen am Schlafittchen.|umgangssprachlich
Petschaft|das|Stempel zum Siegeln mit Siegellack|Der Brief trug das Petschaft der Familie.|veraltet
Billett|das|Fahrkarte, Eintrittskarte|Bitte die Billetts vorzeigen!|veraltet, schweizerisch
Perron|der|Bahnsteig|Der Zug fährt auf Perron drei ein.|schweizerisch, veraltet
Chaussee|die|befestigte Landstraße, oft mit Bäumen|Die Chaussee führt schnurgerade durch die Felder.|veraltet, französisch
Droschke|die|Mietkutsche; später auch Taxi|Mit der Droschke fuhren sie zum Bahnhof.|veraltet
Velo|das|Fahrrad|Ich fahre mit dem Velo zur Arbeit.|schweizerisch
Schmöker|der|dickes, unterhaltsames Buch|Im Urlaub las sie einen Schmöker nach dem anderen.
Gazette|die|Zeitung (oft abwertend)|Die Klatschgazetten berichten von nichts anderem.|veraltet
Kladde|die|Notizheft für Entwürfe|Er notierte seine Ideen in einer abgegriffenen Kladde.
Pennäler|der|Schüler eines Gymnasiums|Damals, als Pennäler, schwänzte er gern Latein.|veraltend
Steppke|der|kleiner Junge|Na, Steppke, wo willst du denn hin?|berlinisch
Göre|die|freches Kind, vor allem Mädchen|Die Gören vom Hinterhof klingelten an allen Türen.|umgangssprachlich
Lausbub|der|frecher, verschmitzter Junge|Der Lausbub hat die Äpfel vom Nachbarbaum geholt.|süddeutsch
Hosenmatz|der|kleines Kind|Der kleine Hosenmatz läuft schon ganz alleine.
Dreikäsehoch|der|kleines Kind|Schon als Dreikäsehoch wollte sie Pilotin werden.
Knirps|der|kleiner Junge; auch kleiner Taschenschirm|Der Knirps reichte kaum bis an die Theke.
Backfisch|der|junges Mädchen im Teenageralter|Als Backfisch schwärmte sie für Filmstars.|veraltet
Muhme|die|Tante; ältere Verwandte|Die alte Muhme erzählte Märchen am Kamin.|veraltet
Base|die|Cousine|Meine Base aus Hamburg kommt zu Besuch.|veraltet
Vetter|der|Cousin|Mein Vetter hat den Hof übernommen.|veraltend
Schwippschwager|der|Schwager des eigenen Ehepartners oder Ehemann der Schwägerin|Auf der Hochzeit lernte ich meinen Schwippschwager kennen.
Altvordern|die (Mz.)|die Vorfahren|Schon unsere Altvordern feierten dieses Fest.|gehoben, veraltet
Gischt|die|aufschäumendes, sprühendes Wasser von Wellen|Die Gischt spritzte bis auf die Promenade.
Raureif|der|Eiskristalle, die sich bei Frost an Zweigen bilden|Am Morgen waren alle Bäume mit Raureif überzogen.
Graupel|der|kleine, weiche Eiskörnchen als Niederschlag|Plötzlich prasselte Graupel gegen die Scheiben.
Harsch|der|verkrustete, harte Schneedecke|Auf dem Harsch kamen wir mit den Schneeschuhen gut voran.
Firn|der|alter, körniger Schnee im Hochgebirge|Der Gletscher ist mit Firn bedeckt.
Tobel|der|enge Waldschlucht|Ein Bach rauscht unten im Tobel.|süddeutsch, schweizerisch
Klamm|die|enge, tiefe Felsschlucht mit Wasser|Ein Steg führt durch die Klamm.
Aue|die|flaches Land am Fluss|In der Aue grasen die Kühe.
Weiher|der|kleiner Teich|Im Weiher quaken die Frösche.
Hain|der|kleiner, lichter Wald|Im Hain blühen im Frühling die Buschwindröschen.|gehoben
Gestade|das|Ufer, Küste|Sie wanderten an den Gestaden des Meeres entlang.|dichterisch
Wetterleuchten|das|Aufleuchten eines fernen Gewitters ohne hörbaren Donner|Am Horizont sahen wir Wetterleuchten.
Altweibersommer|der|warme, sonnige Tage im Herbst; auch die schwebenden Spinnfäden|Der Altweibersommer lockt noch einmal alle ins Freie.
Hundstage|die (Mz.)|die heißeste Zeit des Sommers (Ende Juli bis August)|In den Hundstagen ist die Stadt wie ausgestorben.
Schneegestöber|das|dichter, wirbelnder Schneefall|Im Schneegestöber sah man kaum die Hand vor Augen.
Schmuddelwetter|das|nasskaltes, trübes Wetter|Bei dem Schmuddelwetter bleiben wir lieber drinnen.
Nieselpriem|der|langweiliger, griesgrämiger Mensch|Der Nieselpriem verdirbt jede Party.|umgangssprachlich
prassen|Verb|verschwenderisch und üppig leben|Die Erben prassten, bis das Vermögen weg war.
schlemmen|Verb|üppig und genussvoll essen|Am Feiertag wird bei uns nach Herzenslust geschlemmt.
darben|Verb|Not leiden, hungern|Im Krieg mussten viele Familien darben.|gehoben
dräuen|Verb|drohend bevorstehen|Am Himmel dräuten schwarze Wolken.|dichterisch
frönen|Verb|sich einer Leidenschaft hingeben|Im Urlaub frönt er seiner Leidenschaft für alte Burgen.|gehoben
obwalten|Verb|herrschen, vorhanden sein|Unter den obwaltenden Umständen sagen wir das Fest ab.|gehoben, amtlich
ersinnen|Verb|ausdenken, erfinden|Sie ersann eine raffinierte Ausrede.|gehoben
erküren|Verb|auswählen, erwählen|Man erkor ihn zum Sprecher der Gruppe.|gehoben, veraltet
gereichen|Verb|zu etwas werden, sich auswirken (zur Ehre gereichen)|Dein Fleiß gereicht dir zur Ehre.|gehoben
gemahnen|Verb|an etwas erinnern|Der Gedenkstein gemahnt an die Opfer des Hochwassers.|gehoben
bezirzen|Verb|mit Charme betören, verführen|Mit ihrem Lächeln bezirzte sie den Türsteher.|nach der Zauberin Kirke
umgarnen|Verb|jemanden schmeichelnd für sich einnehmen|Der Verkäufer umgarnte die Kundin mit Komplimenten.
übertölpeln|Verb|jemanden überlisten, hereinlegen|Der Betrüger hat die alte Dame übertölpelt.
foppen|Verb|necken, zum Narren halten|Die Kinder foppten den Hund mit dem Ball.
uzen|Verb|necken, aufziehen|Die Kollegen uzen ihn wegen seiner Krawatte.
veräppeln|Verb|veralbern, auf den Arm nehmen|Willst du mich veräppeln?|umgangssprachlich
verhohnepipeln|Verb|verspotten, lächerlich machen|Das Kabarett verhohnepipelte die Regierung.|umgangssprachlich
verklickern|Verb|jemandem etwas erklären|Kannst du mir mal verklickern, wie das funktioniert?|umgangssprachlich
spintisieren|Verb|grübeln und dabei wunderliche Gedanken spinnen|Statt zu arbeiten, spintisiert er über Zeitreisen.
schlummern|Verb|sanft, leicht schlafen|Das Baby schlummerte friedlich im Kinderwagen.
ratzen|Verb|tief und fest schlafen|Er hat bis Mittag geratzt.|umgangssprachlich
zechen|Verb|ausgiebig Alkohol trinken|Die Seeleute zechten bis in den Morgen.
schmausen|Verb|genüsslich und reichlich essen|Auf der Hochzeit wurde den ganzen Abend geschmaust.
mampfen|Verb|mit vollem Mund kräftig essen|Er mampfte zufrieden sein Brötchen.|umgangssprachlich
schnorren|Verb|sich etwas erbetteln, ohne zu bezahlen|Er schnorrt ständig Zigaretten bei den Kollegen.|umgangssprachlich
knausern|Verb|geizig sein, übertrieben sparen|Beim Trinkgeld knausert er immer.
kungeln|Verb|heimlich Vorteile aushandeln|Die Parteien kungelten hinter verschlossenen Türen.|umgangssprachlich
anbiedern|Verb|sich jemandem aufdrängen, sich einschmeicheln (sich anbiedern)|Er biedert sich bei jedem neuen Chef an.|abwertend
katzbuckeln|Verb|sich unterwürfig verbeugen und schmeicheln|Vor dem Vorstand katzbuckelt er, bei den Azubis brüllt er.|abwertend
radebrechen|Verb|eine Sprache holprig und fehlerhaft sprechen|Wir radebrechten uns auf Italienisch durch den Urlaub.
faseln|Verb|unüberlegt und wirr daherreden|Was faselst du da von Außerirdischen?
schwafeln|Verb|viel und inhaltslos reden|Er schwafelte eine halbe Stunde, ohne etwas zu sagen.
palavern|Verb|lange und ohne Ergebnis reden|Statt zu entscheiden, wurde stundenlang palavert.
quasseln|Verb|viel und ununterbrochen reden|Die beiden quasseln seit einer Stunde am Telefon.|umgangssprachlich
räsonieren|Verb|sich wortreich beschweren, nörgeln|Der Alte räsonierte über die heutige Jugend.
greinen|Verb|weinerlich jammern|Hör auf zu greinen, es ist doch nichts passiert.|umgangssprachlich
flennen|Verb|heulen, weinen|Der Kleine flennt, weil sein Eis runtergefallen ist.|umgangssprachlich
plärren|Verb|laut und unangenehm schreien oder weinen|Aus dem Radio plärrte Schlagermusik.
zetern|Verb|laut und keifend schimpfen|Die Nachbarin zeterte wegen der Mülltonnen.
erdreisten|Verb|sich frech etwas herausnehmen (sich erdreisten)|Er erdreistete sich, mein Tagebuch zu lesen.
ereifern|Verb|sich in Erregung hineinreden (sich ereifern)|Sie ereiferte sich über die hohen Mieten.
entblöden|Verb|sich nicht entblöden: sich nicht schämen, etwas Dummes zu tun|Er entblödete sich nicht, das Geschenk zurückzufordern.|gehoben
verfranzen|Verb|sich verirren, falsch fahren (sich verfranzen)|Ohne Navi haben wir uns total verfranzt.|umgangssprachlich
verheddern|Verb|sich verwickeln; auch beim Reden durcheinanderkommen (sich verheddern)|Die Katze hat sich in der Wolle verheddert.
tändeln|Verb|spielerisch flirten; auch trödeln|Statt zu arbeiten, tändelte er mit der Kollegin.
poussieren|Verb|flirten, umwerben|Auf dem Ball poussierte er mit allen Damen.|veraltet
turteln|Verb|zärtlich miteinander tun|Das frisch verliebte Paar turtelt auf der Parkbank.
scharwenzeln|Verb|sich dienernd um jemanden herumbewegen|Der Kellner scharwenzelte um die prominenten Gäste.
stromern|Verb|ziellos herumstreifen|Die Jungs stromerten den ganzen Tag durch den Wald.
zuckeln|Verb|langsam und gemächlich fahren oder gehen|Der Bummelzug zuckelte durch die Dörfer.|umgangssprachlich
tingeln|Verb|von Ort zu Ort ziehen und auftreten|Die Band tingelt seit Jahren durch kleine Clubs.
kraxeln|Verb|mühsam klettern|Wir sind auf den Gipfel gekraxelt.|süddeutsch, österreichisch
krakeln|Verb|unordentlich und unleserlich schreiben|Der Arzt krakelte etwas auf das Rezept.
murksen|Verb|schlampig, unfachmännisch arbeiten|Wer hat hier an der Leitung herumgemurkst?|umgangssprachlich
werkeln|Verb|gemütlich basteln, handwerklich arbeiten|Opa werkelt den ganzen Tag in seiner Garage.
frickeln|Verb|mühsam und tüftelnd an etwas basteln|Ich habe zwei Stunden am Computer herumgefrickelt.|umgangssprachlich
kasteien|Verb|sich selbst Entbehrungen auferlegen (sich kasteien)|In der Fastenzeit kasteit er sich mit Wasser und Brot.
jauchzen|Verb|vor Freude laut rufen|Die Kinder jauchzten auf der Rutsche.
grienen|Verb|breit grinsen|Er griente über das ganze Gesicht.|norddeutsch
glucksen|Verb|gedämpft und kehlig lachen; auch: leise blubbern|Das Baby gluckste vor Vergnügen.
prusten|Verb|Luft heftig ausstoßen, oft vor Lachen|Sie prustete vor Lachen in ihren Kaffee.
ächzen|Verb|vor Anstrengung stöhnen; knarren|Die alte Treppe ächzte unter jedem Schritt.
verplempern|Verb|Zeit oder Geld nutzlos vergeuden|Ich habe den ganzen Nachmittag mit Handyspielen verplempert.|umgangssprachlich
verjubeln|Verb|Geld leichtsinnig ausgeben|Er hat sein erstes Gehalt in einer Nacht verjubelt.|umgangssprachlich
verknusen|Verb|jemanden nicht verknusen können: ihn nicht ausstehen können|Die beiden können sich nicht verknusen.|umgangssprachlich
piesacken|Verb|jemanden immer wieder quälen und ärgern|Der große Bruder piesackt die Kleine, wo er kann.|umgangssprachlich
triezen|Verb|jemanden schikanieren, quälen|Der Ausbilder triezte die Rekruten.|umgangssprachlich
vergackeiern|Verb|veralbern, auf den Arm nehmen|Du willst mich wohl vergackeiern!|umgangssprachlich
ausbüxen|Verb|heimlich weglaufen, ausreißen|Unser Hund ist schon wieder ausgebüxt.|umgangssprachlich
türmen|Verb|fliehen, abhauen|Die Einbrecher sind über den Zaun getürmt.|umgangssprachlich
verduften|Verb|unauffällig verschwinden|Als es Ärger gab, war er schon verduftet.|umgangssprachlich
verkrümeln|Verb|sich unauffällig davonmachen (sich verkrümeln)|Nach dem Essen hat er sich vor dem Abwasch verkrümelt.|umgangssprachlich
trollen|Verb|sich langsam und etwas beschämt davonmachen (sich trollen)|Nach der Standpauke trollte sich der Junge.
abkupfern|Verb|abschreiben, nachmachen|Die Konkurrenz hat unser Design einfach abgekupfert.|umgangssprachlich
mopsen|Verb|stehlen, heimlich wegnehmen|Wer hat meinen Kuli gemopst?|umgangssprachlich
klauben|Verb|mühsam einzeln aufsammeln|Sie klaubte die Scherben vom Boden.|süddeutsch, österreichisch
mümmeln|Verb|mit kleinen Bewegungen knabbern|Das Kaninchen mümmelt an einer Möhre.
lukullisch|Adjektiv|üppig und erlesen (beim Essen)|Zum Geburtstag gab es ein lukullisches Mahl.|nach dem Feldherrn Lucullus
leutselig|Adjektiv|umgänglich und freundlich zu einfachen Leuten|Der Fürst gab sich auf dem Volksfest leutselig.
gravitätisch|Adjektiv|würdevoll-steif, feierlich|Gravitätisch schritt der Storch über die Wiese.
bigott|Adjektiv|übertrieben fromm; scheinheilig|Ihre bigotte Tante betet laut und lästert leise.
scheel|Adjektiv|neidisch, misstrauisch (jemanden scheel ansehen)|Die Nachbarn sahen den neuen Wagen scheel an.
schnöde|Adjektiv|verächtlich, gemein; auch: bloß, nichts weiter als|Für schnödes Geld verkaufte er sein Gewissen.|gehoben
garstig|Adjektiv|unfreundlich, böse; auch hässlich|Sei nicht so garstig zu deiner Schwester.
schnurrig|Adjektiv|drollig, komisch|Opa erzählt gern schnurrige Geschichten.
possierlich|Adjektiv|drollig und niedlich (meist bei Tieren)|Das Eichhörnchen sah possierlich aus.
kregel|Adjektiv|munter, lebhaft|Mit 90 ist sie noch erstaunlich kregel.|norddeutsch
fidel|Adjektiv|lustig, gut gelaunt|Die Rentner waren auf dem Ausflug sehr fidel.
keck|Adjektiv|frech, vorwitzig, kühn|Keck setzte sie sich den Hut schief auf.
pampig|Adjektiv|frech und unfreundlich|Werd bloß nicht pampig!|umgangssprachlich
patzig|Adjektiv|unhöflich und schnippisch|Sie gab ihm eine patzige Antwort.
schnippisch|Adjektiv|kurz angebunden und spöttisch|„Na und?“, sagte sie schnippisch.
schnodderig|Adjektiv|respektlos-lässig und vorlaut|Sein schnodderiger Ton kam beim Chef nicht gut an.|umgangssprachlich
flapsig|Adjektiv|albern und etwas respektlos|Er machte eine flapsige Bemerkung über das Essen.
maulfaul|Adjektiv|wortkarg, redet ungern|Morgens ist er ziemlich maulfaul.|umgangssprachlich
verstockt|Adjektiv|starrsinnig, uneinsichtig|Verstockt schwieg er auf alle Fragen.
bockig|Adjektiv|trotzig, widerspenstig|Das Kind wurde bockig und setzte sich auf den Boden.
borniert|Adjektiv|engstirnig und eingebildet|Mit seinen bornierten Ansichten ist er nicht zu überzeugen.
begriffsstutzig|Adjektiv|langsam im Verstehen|Sei nicht so begriffsstutzig, ich meine dich!
dösig|Adjektiv|schläfrig, benommen; auch dümmlich|Nach dem Mittagessen bin ich immer ganz dösig.|umgangssprachlich
tüdelig|Adjektiv|vergesslich, verwirrt|Oma wird langsam ein bisschen tüdelig.|norddeutsch
schusselig|Adjektiv|zerstreut, fahrig|Ich bin so schusselig, ich habe den Schlüssel vergessen.|umgangssprachlich
tapsig|Adjektiv|unbeholfen, ungeschickt in der Bewegung|Der junge Hund lief tapsig über den Rasen.
linkisch|Adjektiv|unbeholfen, ungeschickt im Benehmen|Linkisch überreichte er ihr die Blumen.
tumb|Adjektiv|einfältig, naiv|Der tumbe Held stolpert von einem Abenteuer ins nächste.|veraltet, scherzhaft
dröge|Adjektiv|langweilig, trocken|Der Vortrag war ziemlich dröge.|norddeutsch
schal|Adjektiv|abgestanden; geistlos, fade|Das Bier war schal geworden.
muffig|Adjektiv|abgestanden riechend; auch mürrisch|Im Keller riecht es muffig.
schludrig|Adjektiv|nachlässig, schlampig|Die Hausaufgaben sind sehr schludrig gemacht.|umgangssprachlich
liederlich|Adjektiv|unordentlich, nachlässig; auch sittenlos|Er führt ein liederliches Leben.
verlottert|Adjektiv|verwahrlost, heruntergekommen|Der Garten ist völlig verlottert.
marode|Adjektiv|heruntergekommen, baufällig|Die Brücke ist marode und muss gesperrt werden.
klapprig|Adjektiv|altersschwach, wackelig|Mit dem klapprigen Fahrrad fährt er jeden Tag zur Arbeit.
schummerig|Adjektiv|halbdunkel, dämmrig|In der Bar war es schummerig.|umgangssprachlich
diesig|Adjektiv|dunstig, leicht neblig|An diesigen Tagen sieht man die Berge nicht.
abgebrannt|Adjektiv|pleite, ohne Geld|Am Monatsende bin ich immer abgebrannt.|umgangssprachlich
betucht|Adjektiv|wohlhabend|Er stammt aus einer gut betuchten Familie.
begütert|Adjektiv|reich, vermögend|Der begüterte Onkel bezahlte das Studium.
gediegen|Adjektiv|solide, geschmackvoll und von guter Qualität|Das Hotel ist gediegen eingerichtet.
erlesen|Adjektiv|ausgesucht fein und kostbar|Zum Essen gab es einen erlesenen Wein.
kapriziös|Adjektiv|launenhaft, eigenwillig|Die kapriziöse Diva verlangte nur weiße Rosen.|gehoben
kokett|Adjektiv|gefallsüchtig, mit Reizen spielend|Sie warf ihm einen koketten Blick zu.
affektiert|Adjektiv|gekünstelt, unnatürlich|Ihr affektiertes Lachen ging allen auf die Nerven.
geschraubt|Adjektiv|umständlich und gekünstelt (vor allem Sprache)|Der Brief war in geschraubtem Amtsdeutsch geschrieben.
schwülstig|Adjektiv|überladen und pathetisch (Sprache, Stil)|Die Rede war schwülstig und voller Phrasen.
verquast|Adjektiv|verworren, unklar|Das ist ein verquaster Text, den keiner versteht.
abstrus|Adjektiv|verworren und abwegig|Er hat abstruse Theorien über die Mondlandung.
skurril|Adjektiv|seltsam und komisch zugleich|In dem Museum gibt es skurrile Erfindungen zu sehen.
absonderlich|Adjektiv|seltsam, merkwürdig|Er hat absonderliche Essgewohnheiten.
spleenig|Adjektiv|verschroben, mit einem Tick|Sein spleeniger Onkel trägt nur karierte Hosen.
verquer|Adjektiv|merkwürdig, verkehrt; schief|Heute läuft alles verquer.
vertrackt|Adjektiv|verwickelt, schwierig|Das ist eine vertrackte Situation.
brenzlig|Adjektiv|gefährlich, bedenklich|Als der Hund knurrte, wurde es brenzlig.|umgangssprachlich
prekär|Adjektiv|schwierig, heikel, unsicher|Die finanzielle Lage des Vereins ist prekär.
misslich|Adjektiv|unangenehm, ärgerlich|Wir sind in einer misslichen Lage.
leidig|Adjektiv|lästig, unangenehm|Das leidige Thema Steuern schieben wir auf.
verfänglich|Adjektiv|so, dass man leicht in Schwierigkeiten gerät; peinlich|Das war eine verfängliche Frage.
anrüchig|Adjektiv|von zweifelhaftem Ruf|Er verkehrt in einer anrüchigen Bar.
halbseiden|Adjektiv|zwielichtig, unseriös|Er bewegt sich in halbseidenen Kreisen.
windig|Adjektiv|unseriös, zweifelhaft (bei Personen und Geschäften)|Das ist ein windiger Geschäftsmann.
gewieft|Adjektiv|schlau, erfahren, gerissen|Die gewiefte Händlerin ließ sich nicht herunterhandeln.
ausgebufft|Adjektiv|raffiniert, mit allen Wassern gewaschen|Der ausgebuffte Anwalt fand jede Lücke.|umgangssprachlich
abgefeimt|Adjektiv|durchtrieben, gemein-raffiniert|Er ist ein abgefeimter Betrüger.|gehoben
durchtrieben|Adjektiv|gerissen und hinterhältig|Der Fuchs ist ein durchtriebenes Tier.
verschlagen|Adjektiv|hinterlistig, heimtückisch|Er hatte einen verschlagenen Blick.
gewogen|Adjektiv|wohlgesonnen, freundlich zugeneigt|Das Glück war ihm gewogen.|gehoben
hold|Adjektiv|lieblich, anmutig; auch: wohlgesonnen|Das Glück war uns hold.|dichterisch
grazil|Adjektiv|zierlich und anmutig|Die Tänzerin bewegte sich grazil über die Bühne.
drahtig|Adjektiv|schlank und muskulös|Der drahtige Läufer überholte alle.
feist|Adjektiv|dick, fett (meist abwertend)|Mit feistem Grinsen strich er das Geld ein.
beleibt|Adjektiv|dick, korpulent|Ein beleibter Herr nahm zwei Sitze ein.
hager|Adjektiv|mager und knochig|Der hagere Mann wirkte krank.
spillerig|Adjektiv|dünn und schmächtig|Das spillerige Kerlchen trug einen viel zu großen Mantel.|umgangssprachlich
verhärmt|Adjektiv|von Kummer und Sorgen gezeichnet|Ihr Gesicht war verhärmt.
vergrätzt|Adjektiv|verärgert, verstimmt|Mit seiner Bemerkung hat er die Gastgeberin vergrätzt.|umgangssprachlich
verschnupft|Adjektiv|leicht beleidigt; auch erkältet|Sie reagierte verschnupft auf die Kritik.
pikiert|Adjektiv|leicht gekränkt, beleidigt|Pikiert verließ sie den Raum.
indigniert|Adjektiv|unwillig, peinlich berührt|Indigniert schüttelte er den Kopf.|gehoben
konsterniert|Adjektiv|bestürzt, fassungslos|Konsterniert starrte er auf die Rechnung.|gehoben
perplex|Adjektiv|verblüfft, verwirrt|Ich war völlig perplex, als sie zusagte.
baff|Adjektiv|sprachlos vor Staunen|Da bist du baff, was?|umgangssprachlich
verdattert|Adjektiv|verwirrt, verdutzt|Verdattert sah er dem davonfahrenden Bus nach.|umgangssprachlich
belämmert|Adjektiv|betreten, niedergeschlagen; auch: übel|Belämmert stand er vor dem kaputten Auto.|umgangssprachlich
bedröppelt|Adjektiv|betrübt, kleinlaut|Nach der Niederlage zogen sie bedröppelt ab.|norddeutsch
zerknirscht|Adjektiv|voller Reue|Zerknirscht gab er seinen Fehler zu.
kleinlaut|Adjektiv|plötzlich still und verzagt|Als die Wahrheit herauskam, wurde er ganz kleinlaut.
frugal|Adjektiv|einfach, bescheiden (beim Essen)|Das Abendessen war frugal: Brot und Käse.|gehoben
karg|Adjektiv|spärlich, dürftig|Die Landschaft ist karg und steinig.
spartanisch|Adjektiv|einfach und anspruchslos|Das Zimmer war spartanisch eingerichtet.
feudal|Adjektiv|vornehm und prächtig|Sie feierten in einem feudalen Schloss.|umgangssprachlich
schnieke|Adjektiv|schick, elegant|Du siehst heute aber schnieke aus!|berlinisch
fesch|Adjektiv|flott, schick, gut aussehend|Der fesche Kellner war bei allen beliebt.|österreichisch
adrett|Adjektiv|hübsch und ordentlich gekleidet|Sie trug ein adrettes Kleid.
proper|Adjektiv|sauber, ordentlich, gepflegt|Die Wohnung ist immer proper aufgeräumt.
piekfein|Adjektiv|sehr fein, elegant|Wir aßen in einem piekfeinen Restaurant.|umgangssprachlich
tipptopp|Adjektiv|tadellos, einwandfrei|Das Auto ist tipptopp in Schuss.|umgangssprachlich
dufte|Adjektiv|toll, prima|Das war eine dufte Party!|berlinisch, veraltend
knorke|Adjektiv|großartig, prima|Det is ja knorke!|berlinisch, veraltet
famos|Adjektiv|großartig, prächtig|Das war eine famose Idee!|veraltend
formidabel|Adjektiv|großartig, außergewöhnlich|Sie hielt eine formidable Rede.|französisch, gehoben
exquisit|Adjektiv|ausgesucht, erlesen|Das Restaurant bietet eine exquisite Weinkarte.
apodiktisch|Adjektiv|keinen Widerspruch duldend|Er erklärte apodiktisch, dass es so und nicht anders sei.|gehoben
dezidiert|Adjektiv|entschieden, bestimmt|Sie äußerte eine dezidierte Meinung.|gehoben
lapidar|Adjektiv|kurz und bündig, knapp|„Abgelehnt“, lautete die lapidare Antwort.
gottlob|Adverb|zum Glück, Gott sei Dank|Gottlob ist niemandem etwas passiert.|veraltend
mithin|Adverb|folglich, also|Er war nicht da, mithin kann er es nicht gewesen sein.|gehoben
indes|Adverb|jedoch; auch: unterdessen|Er versprach viel, hielt indes wenig.|gehoben
gleichwohl|Adverb|trotzdem, dennoch|Es regnete, gleichwohl gingen wir spazieren.|gehoben
fürwahr|Adverb|wahrhaftig, wirklich|Das ist fürwahr ein schöner Anblick.|veraltet
allenthalben|Adverb|überall|Allenthalben hörte man Klagen über das Wetter.|gehoben
zuhauf|Adverb|in großer Menge|Im Herbst liegen die Kastanien zuhauf am Boden.
bisweilen|Adverb|manchmal, gelegentlich|Bisweilen besucht er uns am Sonntag.|gehoben
zusehends|Adverb|sichtlich, merklich schnell|Nach der Operation erholte sie sich zusehends.
schleunigst|Adverb|so schnell wie möglich|Du solltest schleunigst zum Arzt gehen.
flugs|Adverb|schnell, sogleich|Flugs war die Katze auf dem Schrank.|veraltend
unversehens|Adverb|plötzlich, unerwartet|Unversehens stand er vor der Tür.
jählings|Adverb|plötzlich, jäh|Jählings brach das Gewitter los.|gehoben
stante pede|Adverb|sofort, auf der Stelle|Nach dem Anruf fuhr sie stante pede ins Krankenhaus.|lateinisch: stehenden Fußes
kurzerhand|Adverb|ohne langes Überlegen|Kurzerhand packte sie die Koffer und fuhr ans Meer.
unumwunden|Adverb|offen, ohne Umschweife|Er gab unumwunden zu, dass er sich geirrt hatte.
rundheraus|Adverb|direkt, ganz offen|Sie sagte ihm rundheraus die Meinung.
schlankweg|Adverb|einfach so, ohne Weiteres|Er hat die Einladung schlankweg abgelehnt.|umgangssprachlich
partout|Adverb|unbedingt, um jeden Preis|Er wollte partout nicht mitkommen.|französisch
justament|Adverb|gerade, ausgerechnet; nun erst recht|Justament heute muss es regnen.|veraltet
vorderhand|Adverb|vorläufig, zunächst einmal|Vorderhand bleibt alles beim Alten.|gehoben
einstweilen|Adverb|vorläufig, inzwischen|Setz dich einstweilen, ich komme gleich.
fortan|Adverb|von nun an|Fortan trank er keinen Tropfen mehr.|gehoben
ehedem|Adverb|früher, einst|Ehedem stand hier eine Kirche.|veraltet
vormals|Adverb|früher, ehemals|Das Café war vormals eine Apotheke.
anno dazumal|Adverb|in alten Zeiten|Wie anno dazumal wurde das Brot im Holzofen gebacken.
unlängst|Adverb|vor kurzer Zeit|Ich habe ihn unlängst im Supermarkt getroffen.
alleweil|Adverb|immer, jederzeit|Der ist alleweil gut gelaunt.|süddeutsch, österreichisch
obendrein|Adverb|zusätzlich, noch dazu|Das Essen war kalt und obendrein teuer.
stracks|Adverb|geradewegs, sofort|Er ging stracks nach Hause.|veraltend
ratzeputz|Adverb|ganz und gar, restlos|Die Kinder haben den Topf ratzeputz leer gegessen.|umgangssprachlich
Gesocks|das|Gesindel, Pack|Mit diesem Gesocks will ich nichts zu tun haben.|abwertend
Mischmasch|der|wildes Durcheinander, Gemisch|Das Album ist ein Mischmasch aus Jazz und Punk.
Chose|die|Sache, Angelegenheit|Lass uns die ganze Chose vergessen.|umgangssprachlich, französisch
Bettschwere|die|die nötige Müdigkeit zum Einschlafen|Nach dem Glas Wein hatte ich die nötige Bettschwere.|umgangssprachlich
Hüftgold|das|Fettpolster an den Hüften (scherzhaft)|Die Weihnachtsplätzchen landen direkt als Hüftgold.
Zinken|der|große Nase|Er hat einen ordentlichen Zinken im Gesicht.|umgangssprachlich
Zapfenstreich|der|Ende des Ausgangs; allgemein Schluss|Um zehn Uhr ist bei uns Zapfenstreich.
Gardinenpredigt|die|Strafpredigt, vor allem der Ehefrau|Als er spät heimkam, gab es eine Gardinenpredigt.
Standpauke|die|lautstarke Strafpredigt|Der Lehrer hielt der Klasse eine Standpauke.|umgangssprachlich
Philippika|die|leidenschaftliche Strafrede, Angriffsrede|Die Oppositionsführerin hielt eine Philippika gegen die Regierung.|griechisch, gehoben
Suada|die|Redeschwall|Ihre Suada war kaum zu unterbrechen.|gehoben
Tirade|die|wortreicher, oft wütender Redeschwall|Er ließ eine Tirade über das Wetter los.
Wortklauberei|die|kleinliches Festhalten an einzelnen Worten|Lass die Wortklauberei, du weißt, was ich meine.
Haarspalterei|die|übertrieben spitzfindiges Unterscheiden|Das ist doch Haarspalterei!
Spiegelfechterei|die|Scheingefecht, Täuschung, Augenwischerei|Die Debatte war reine Spiegelfechterei.
Mätzchen|die (Mz.)|Tricks, Albernheiten, Ausflüchte|Lass die Mätzchen und sag die Wahrheit.|umgangssprachlich
Faxen|die (Mz.)|Unsinn, Grimassen, Albernheiten|Mach keine Faxen, halt still für das Foto!|umgangssprachlich
Allüren|die (Mz.)|launisches, eingebildetes Benehmen|Der Star hat ganz schöne Allüren.
Marotte|die|seltsame Angewohnheit, Schrulle|Seine Marotte ist es, nur ungerade Treppenstufen zu benutzen.|französisch
Schrulle|die|wunderliche Laune, Eigenheit|Das ist so eine Schrulle von ihr.
Spleen|der|Tick, Verrücktheit|Er hat einen Spleen für alte Uhren.|englisch
Fimmel|der|übertriebene Vorliebe, Tick|Sie hat einen Putzfimmel.|umgangssprachlich
Faible|das|Vorliebe, Schwäche für etwas|Ich habe ein Faible für schlechte Filme.|französisch
Jieper|der|Heißhunger, Appetit auf etwas|Ich hab Jieper auf Pommes.|norddeutsch
Kohldampf|der|großer Hunger|Nach der Wanderung hatten alle Kohldampf.|umgangssprachlich
Brotzeit|die|Zwischenmahlzeit, Vesper|Um zehn machen die Handwerker Brotzeit.|süddeutsch
Vesper|das|Zwischenmahlzeit am Nachmittag oder Abend|Zum Vesper gibt es Brot und Wurst.|süddeutsch
Schmankerl|das|Leckerbissen; auch besonderes Extra|Als Schmankerl gab es am Ende noch eine Zugabe.|bairisch, österreichisch
Plörre|die|dünnes, schlechtes Getränk, vor allem Kaffee|Diese Plörre nennt sich Kaffee?|norddeutsch
Fusel|der|billiger, schlechter Schnaps|Von dem Fusel bekommt man Kopfweh.|umgangssprachlich
Absacker|der|letztes Getränk am Abend|Noch einen Absacker, dann gehen wir.|umgangssprachlich
Brummschädel|der|Kopfschmerzen, meist nach zu viel Alkohol|Am Morgen nach der Feier hatte er einen Brummschädel.|umgangssprachlich
Schwips|der|leichter Rausch|Nach zwei Gläsern Sekt hatte sie einen Schwips.
Kaschemme|die|verrufene, schmuddelige Kneipe|In dieser Kaschemme verkehren zwielichtige Gestalten.|abwertend
Spelunke|die|verrufene, schmutzige Kneipe|Die Matrosen tranken in einer Spelunke am Hafen.|abwertend
Beisl|das|einfaches Wirtshaus, Kneipe|Im Beisl ums Eck gibt es das beste Gulasch.|österreichisch
Bruchbude|die|heruntergekommenes Haus|In dieser Bruchbude regnet es durchs Dach.|umgangssprachlich
Absteige|die|billiges, schäbiges Hotel|Wir übernachteten in einer Absteige am Bahnhof.|umgangssprachlich
Kabuff|das|kleiner, enger, oft dunkler Raum|Sein Büro ist ein Kabuff ohne Fenster.|umgangssprachlich
Rumpelkammer|die|Abstellraum für alten Kram|Die alten Skier liegen in der Rumpelkammer.
Krempel|der|Kram, wertloses Zeug|Räum endlich deinen Krempel weg!|umgangssprachlich
Siebensachen|die (Mz.)|alles, was jemand bei sich hat|Pack deine Siebensachen, wir fahren los.
Fron|die|Zwangsarbeit; allgemein mühsame, ungeliebte Arbeit|Die Steuererklärung ist für mich eine jährliche Fron.|gehoben
Plackerei|die|mühsame, anstrengende Arbeit|Der Umzug war eine einzige Plackerei.|umgangssprachlich
Maloche|die|schwere körperliche Arbeit|Nach der Maloche geht er in die Kneipe.|umgangssprachlich, aus dem Jiddischen
Tretmühle|die|eintönige, ermüdende Arbeit oder Routine|Er wollte raus aus der Tretmühle des Alltags.
Müßiggang|der|Nichtstun, Faulenzen|Müßiggang ist aller Laster Anfang, sagt das Sprichwort.
Dolcefarniente|das|süßes Nichtstun|Am Strand genossen wir das Dolcefarniente.|italienisch
Schäferstündchen|das|heimliches Liebestreffen|Das Paar verabredete sich zu einem Schäferstündchen.
Stelldichein|das|Verabredung, Treffen (oft von Verliebten)|Sie gaben sich am Brunnen ein Stelldichein.|veraltend
Techtelmechtel|das|Liebelei, kleine Affäre|Die beiden haben wohl ein Techtelmechtel.|umgangssprachlich
Liebelei|die|flüchtige Liebschaft, Flirt|Es war nur eine Sommerliebelei.
Galan|der|Liebhaber, Verehrer|Ihr Galan brachte jeden Tag Blumen.|veraltet, spöttisch
Gspusi|das|Liebschaft; auch die geliebte Person|Wer ist denn ihr neues Gspusi?|bairisch, österreichisch
Hahnrei|der|betrogener Ehemann|In der Komödie ist der reiche Kaufmann der Hahnrei.|veraltet
Pantoffelheld|der|Mann, der zu Hause nichts zu sagen hat|Zu Hause ist der strenge Chef ein Pantoffelheld.
Strohwitwer|der|Mann, dessen Frau vorübergehend verreist ist|Diese Woche bin ich Strohwitwer und koche selbst.
Ehegespons|das|Ehepartner (scherzhaft)|Sie kam mit ihrem Ehegespons zur Feier.|scherzhaft
Mitgift|die|Vermögen, das eine Braut in die Ehe mitbringt|Zur Mitgift gehörte ein Stück Land.|veraltend
Aphorismus|der|kurzer, geistreicher Gedanke in einem Satz|Lichtenberg schrieb wunderbare Aphorismen.
Sentenz|die|einprägsamer Sinnspruch|Die Rede endete mit einer lateinischen Sentenz.|gehoben
Diktum|das|bedeutsamer Ausspruch|Nach dem berühmten Diktum ist der Weg das Ziel.|gehoben
Credo|das|Glaubensbekenntnis; Grundüberzeugung|Ihr Credo lautet: Erst denken, dann reden.|lateinisch
Maxime|die|Lebensgrundsatz, Leitsatz|Seine Maxime: Nie am Essen sparen.
Kontemplation|die|beschauliche Versenkung, Besinnung|Das Kloster ist ein Ort der Kontemplation.|gehoben
Askese|die|enthaltsame Lebensweise|Die Mönche lebten in strenger Askese.
Hedonismus|der|Haltung, die Genuss zum höchsten Ziel macht|Sein Hedonismus kennt keine Diät.
Misanthrop|der|Menschenfeind|Der alte Misanthrop lebt allein mit seinen Katzen.|griechisch
Philanthrop|der|Menschenfreund, Wohltäter|Der Philanthrop spendete ein Krankenhaus.|griechisch
Hypochonder|der|jemand, der sich ständig krank glaubt|Der Hypochonder hat für jede Krankheit ein Buch.
Pedant|der|übertrieben genauer, kleinlicher Mensch|Der Pedant richtet die Stifte im rechten Winkel aus.
Querkopf|der|eigensinniger Mensch, der immer widerspricht|Er ist ein Querkopf, aber oft hat er recht.
Kauz|der|Sonderling, wunderlicher Mensch|Der Bibliothekar ist ein liebenswerter Kauz.
Renegat|der|Abtrünniger, der seine Partei oder seinen Glauben verlässt|Die alten Genossen nannten ihn einen Renegaten.|gehoben
Wendehals|der|jemand, der seine Meinung je nach Lage ändert|Der Wendehals war plötzlich für das, was er gestern bekämpfte.|abwertend
Scharlatan|der|Schwindler, der Wissen nur vortäuscht|Der Wunderheiler entpuppte sich als Scharlatan.
Quacksalber|der|Kurpfuscher, schlechter Heiler|Der Quacksalber verkaufte Wundertinkturen auf dem Markt.|abwertend
Rosstäuscher|der|betrügerischer Händler|Er preist sein Auto an wie ein Rosstäuscher.|veraltet
Bauernfänger|der|Betrüger, der Gutgläubige hereinlegt|Die Bauernfänger lockten mit einem angeblichen Lottogewinn.
Halsabschneider|der|Wucherer, der andere ausnimmt|Der Vermieter ist ein echter Halsabschneider.|abwertend
Winkeladvokat|der|unseriöser, wenig fähiger Anwalt|Ein Winkeladvokat hat ihm diesen Vertrag aufgeschwatzt.|abwertend
Federfuchser|der|kleinlicher Bürokrat, Pedant|Irgendein Federfuchser im Amt hat den Antrag abgelehnt.|abwertend
Paragrafenreiter|der|jemand, der stur nach Vorschrift handelt|Der Paragrafenreiter bestand auf dem Formular in dreifacher Ausfertigung.|abwertend
Amtsschimmel|der|übertriebene Bürokratie|Der Amtsschimmel wiehert: Für den Antrag brauchen wir sechs Stempel.|scherzhaft
Krämerseele|die|kleinlicher, nur aufs Geld bedachter Mensch|Diese Krämerseele rechnet jeden Cent nach.|abwertend
Knauser|der|Geizhals|Der Knauser hat nicht mal Trinkgeld gegeben.|umgangssprachlich
Schnorrer|der|jemand, der sich ständig etwas schenken lässt|Der Schnorrer hat schon wieder kein Geld dabei.|umgangssprachlich
Nassauer|der|jemand, der auf Kosten anderer lebt|Der Nassauer isst immer mit, zahlt aber nie.|umgangssprachlich
Zechpreller|der|jemand, der in der Gaststätte nicht bezahlt|Der Zechpreller verschwand durch das Toilettenfenster.
Lümmel|der|Flegel, ungezogener Mensch|Der Lümmel hat die Füße auf den Tisch gelegt.
Schnurre|die|lustige, kurze Geschichte|Er erzählte eine Schnurre aus seiner Militärzeit.|veraltend
Posse|die|derbes Lustspiel; auch lächerliches Treiben|Die Debatte im Stadtrat geriet zur Posse.
Schwank|der|lustige Geschichte oder Bühnenstück|Opa gab einen Schwank aus seiner Jugend zum Besten.
Mär|die|Erzählung, Kunde; oft unglaubwürdiges Gerücht|Das ist doch die alte Mär vom billigen Strom.|veraltet, gehoben
Ammenmärchen|das|unglaubwürdige, erfundene Geschichte|Dass Spinat viel Eisen hat, ist ein Ammenmärchen.
Seemannsgarn|das|übertriebene, erfundene Geschichte (Seemannsgarn spinnen)|Der alte Kapitän spinnt gern Seemannsgarn.
Jägerlatein|das|maßlos übertriebene Erzählung|Der Hirsch mit zwanzig Enden? Reines Jägerlatein.
Latrinenparole|die|unverbürgtes Gerücht|Die Latrinenparole von den Entlassungen machte die Runde.|umgangssprachlich
Flurfunk|der|Gerüchte, die im Büro weitergetragen werden|Über den Flurfunk erfuhr ich von meiner Beförderung.|umgangssprachlich
Buschfunk|der|inoffizielle Weitergabe von Neuigkeiten|Über den Buschfunk wusste das ganze Dorf Bescheid.|umgangssprachlich
klamm|Adjektiv|feucht und kalt; steif vor Kälte; auch knapp bei Kasse|Meine Finger waren klamm vor Kälte.
`;

const WORDS = WORDS_RAW.trim().split("\n").filter(l => l.split("|").length >= 4 && l.split("|")[3].trim()).map(l => {
  const [w, art, mean, ex, note = ""] = l.split("|").map(s => s.trim());
  const kind = /^(der|die|das)/.test(art) ? "Nomen" : art;
  return { w, art, kind, mean, ex, note };
});

// Wort des Tages hängt nur vom Datum ab, damit App und Morgen-Nachricht dasselbe Wort zeigen.
// Die Reihenfolge ist fest gemischt; nach dem letzten Wort beginnt sie von vorn.
const WORD_ORDER = (() => {
  const h = s => { let x = 2166136261; for (const c of s) { x ^= c.codePointAt(0); x = Math.imul(x, 16777619); } return x >>> 0; };
  return WORDS.slice().sort((a, b) => h(a.w + "wc-duden") - h(b.w + "wc-duden") || (a.w < b.w ? -1 : 1));
})();
function wordIndexForDate(key) { // key = "JJJJ-MM-TT"
  const [y, m, d] = key.split("-").map(Number);
  const n = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 11, 8)) / 864e5);
  return ((n % WORD_ORDER.length) + WORD_ORDER.length) % WORD_ORDER.length;
}
function wordForDate(key) { return WORD_ORDER[wordIndexForDate(key)]; }
if (typeof module !== "undefined") module.exports = { WORDS, WORD_ORDER, wordForDate };
