import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

const description =
  "Všeobecné obchodní podmínky PM-servis Eva Morávková. Platné a účinné od 1. ledna 2027.";

export const Route = createFileRoute("/obchodni-podminky")({
  head: () => ({
    meta: [
      { title: "Obchodní podmínky — PM-servis" },
      { name: "description", content: description },
      { property: "og:title", content: "Obchodní podmínky — PM-servis" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function Field({ label }: { label: string }) {
  return (
    <div>
      <p className="mb-2 font-medium text-foreground">{label}</p>
      <div className="h-6 border-b border-dashed border-border" />
    </div>
  );
}

function TermsPage() {
  return (
    <LegalPage
      title="Obchodní podmínky"
      description={description}
      notice={
        <>
          <strong>Platné a účinné od 1. ledna 2027.</strong> Tyto všeobecné obchodní podmínky
          upravují práva a povinnosti mezi poskytovatelem PM-servis Eva Morávková a zákazníkem.
        </>
      }
    >
      <section>
        <h2>1. Úvodní ustanovení</h2>
        <p>
          1.1. Tyto všeobecné obchodní podmínky (dále jen „obchodní podmínky“) upravují práva a
          povinnosti mezi poskytovatelem služeb PM-servis Eva Morávková (dále jen „poskytovatel“) a
          jeho zákazníky (dále jen „zákazník“).
        </p>
        <p>
          1.2. Obchodní podmínky se vztahují na sjednávání a poskytování služeb prezentovaných na
          webových stránkách{" "}
          <a href="https://www.pmservis.eu" target="_blank" rel="noreferrer">
            www.pmservis.eu
          </a>
          , jakož i na služby sjednané prostřednictvím e-mailové, telefonické nebo osobní
          komunikace, pokud byly zahrnuty do příslušné smlouvy.
        </p>
        <p>
          1.3. Právní vztahy mezi poskytovatelem a zákazníkem se řídí zejména zákonem č. 89/2012
          Sb., občanským zákoníkem, zákonem č. 634/1992 Sb., o ochraně spotřebitele, a dalšími
          příslušnými českými a evropskými právními předpisy.
        </p>
        <p>
          1.4. Individuálně sjednané smluvní podmínky mají přednost před těmito obchodními
          podmínkami. Tím nejsou dotčena ustanovení právních předpisů, od kterých se nelze smluvně
          odchýlit.
        </p>
      </section>

      <section>
        <h2>2. Identifikace poskytovatele</h2>
        <ul>
          <li>
            <strong>Jméno a příjmení:</strong> Eva Morávková
          </li>
          <li>
            <strong>Označení podnikání:</strong> PM-servis
          </li>
          <li>
            <strong>IČO:</strong> 04325923
          </li>
          <li>
            <strong>Sídlo:</strong> Libňatov 182, 542 36 Libňatov
          </li>
          <li>
            <strong>Právní forma:</strong> Fyzická osoba podnikající dle živnostenského zákona
          </li>
          <li>
            <strong>DPH:</strong> Poskytovatel je plátcem DPH.
          </li>
          <li>
            <strong>Telefon:</strong>{" "}
            <a href="tel:+420778204815">+420 778 204 815</a>
          </li>
          <li>
            <strong>E-mail:</strong>{" "}
            <a href="mailto:servis.pm@seznam.cz">servis.pm@seznam.cz</a>
          </li>
          <li>
            <strong>Webové stránky:</strong>{" "}
            <a href="https://www.pmservis.eu" target="_blank" rel="noreferrer">
              www.pmservis.eu
            </a>
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Předmět poskytovaných služeb</h2>
        <p>3.1. Poskytovatel nabízí zejména následující služby:</p>
        <h3>Autobusová doprava</h3>
        <ul>
          <li>Zájezdová a příležitostná autobusová doprava.</li>
          <li>Doprava pro školní výlety, školy a školky.</li>
          <li>Svoz zaměstnanců.</li>
          <li>Pravidelná linková doprava.</li>
          <li>Vnitrostátní a mezinárodní autobusová doprava.</li>
        </ul>
        <h3>Nákladní doprava</h3>
        <ul>
          <li>Silniční nákladní doprava.</li>
          <li>Přeprava zboží a materiálu dle individuálních požadavků zákazníka.</li>
        </ul>
        <h3>Správa a údržba nemovitostí</h3>
        <ul>
          <li>Správa nemovitostí.</li>
          <li>Údržba objektů a související služby dle sjednaného rozsahu.</li>
        </ul>
        <h3>Pronájem lešení</h3>
        <ul>
          <li>Pronájem lešení.</li>
          <li>Doprava lešení na místo realizace.</li>
          <li>Montáž a demontáž lešení.</li>
        </ul>
        <p>
          3.2. Služby jsou poskytovány primárně na území České republiky. Mezinárodní autobusová
          doprava může být poskytována na základě individuální dohody a v souladu s příslušnými
          právními předpisy a oprávněními poskytovatele.
        </p>
        <p>
          3.3. Poskytovatel poskytuje služby fyzickým osobám, podnikatelům, právnickým osobám,
          školám, školkám, obcím a dalším organizacím.
        </p>
        <p>
          3.4. Konkrétní rozsah, termín, místo, cena a další podmínky poskytování služeb jsou
          sjednávány individuálně.
        </p>
      </section>

      <section>
        <h2>4. Poptávka a uzavření smlouvy</h2>
        <p>4.1. Zákazník může projevit zájem o služby poskytovatele prostřednictvím:</p>
        <ul>
          <li>Kontaktního nebo poptávkového formuláře na webových stránkách.</li>
          <li>E-mailové komunikace.</li>
          <li>Telefonické komunikace.</li>
          <li>Osobního jednání.</li>
        </ul>
        <p>
          4.2. Odeslání poptávkového formuláře je nezávazné a nepředstavuje závaznou objednávku,
          rezervaci služby ani uzavření smlouvy.
        </p>
        <p>
          4.3. Na základě obdržené poptávky může poskytovatel zákazníka kontaktovat za účelem
          upřesnění požadavků, ověření dostupnosti služby a vypracování individuální cenové nabídky.
        </p>
        <p>
          4.4. Smlouva vzniká okamžikem, kdy se poskytovatel a zákazník závazně dohodnou na
          podstatných podmínkách zakázky, zejména na předmětu služby, ceně nebo způsobu jejího
          určení a termínu realizace.
        </p>
        <p>
          4.5. Smlouva může být uzavřena písemně, elektronicky, telefonicky nebo jiným zákonem
          přípustným způsobem. Při uzavírání smluv se spotřebiteli prostřednictvím telefonu budou
          dodrženy zvláštní zákonné požadavky na potvrzení nabídky a její přijetí.
        </p>
        <p>
          4.6. Tyto obchodní podmínky se stávají součástí smlouvy, pokud byly zákazníkovi
          zpřístupněny před jejím uzavřením a byly do smlouvy řádně zahrnuty.
        </p>
        <p>
          4.7. Informace o službách uvedené na webových stránkách mají informativní charakter a
          samy o sobě nepředstavují závaznou nabídku na uzavření smlouvy.
        </p>
      </section>

      <section>
        <h2>5. Ceny služeb</h2>
        <p>5.1. Poskytovatel je plátcem daně z přidané hodnoty (DPH).</p>
        <p>5.2. Ceny uvedené na webových stránkách jsou orientační, není-li výslovně uvedeno jinak.</p>
        <p>5.3. Konečná cena služby se stanovuje individuálně, zejména s ohledem na:</p>
        <ul>
          <li>Druh a rozsah požadované služby.</li>
          <li>Vzdálenost a časovou náročnost.</li>
          <li>Termín a místo realizace.</li>
          <li>Použitá vozidla, vybavení nebo materiál.</li>
          <li>Požadavky zákazníka.</li>
          <li>Související náklady, například mýtné, parkovné nebo jiné poplatky.</li>
        </ul>
        <p>5.4. Zákazník bude před uzavřením smlouvy informován o ceně služby nebo způsobu jejího výpočtu.</p>
        <p>
          5.5. Ceny sdělované spotřebitelům jsou uváděny včetně DPH a dalších předem určitelných
          povinných poplatků. U podnikatelů může být cena uvedena bez DPH, pokud je tato skutečnost
          výslovně označena.
        </p>
        <p>
          5.6. Dodatečné práce, služby nebo náklady nad rámec sjednané zakázky mohou být zákazníkovi
          účtovány na základě předchozí dohody nebo jiného zákonného důvodu.
        </p>
        <p>
          5.7. Již sjednanou cenu nelze jednostranně měnit pouze z důvodu aktualizace ceníku na
          webových stránkách.
        </p>
      </section>

      <section>
        <h2>6. Platební podmínky</h2>
        <p>6.1. Zákazník může sjednanou cenu uhradit následujícími způsoby:</p>
        <ul>
          <li>Hotově.</li>
          <li>Bezhotovostním bankovním převodem.</li>
        </ul>
        <p>6.2. Konkrétní způsob úhrady a splatnost jsou sjednávány individuálně podle charakteru zakázky.</p>
        <p>
          6.3. Poskytovatel může v závislosti na rozsahu, charakteru nebo náročnosti zakázky
          požadovat úhradu zálohy před zahájením poskytování služby.
        </p>
        <p>
          6.4. Výše zálohy, termín její splatnosti a podmínky jejího vypořádání budou zákazníkovi
          sděleny před uzavřením příslušné dohody.
        </p>
        <p>
          6.5. V případě bezhotovostní platby se úhrada považuje za provedenou okamžikem připsání
          příslušné částky na účet poskytovatele.
        </p>
        <p>
          6.6. Poskytovatel vystaví zákazníkovi příslušný účetní nebo daňový doklad v souladu s
          platnými právními předpisy.
        </p>
        <p>
          6.7. V případě prodlení zákazníka s úhradou může poskytovatel požadovat zákonný úrok z
          prodlení a další zákonem přípustné nároky.
        </p>
      </section>

      <section>
        <h2>7. Práva a povinnosti zákazníka</h2>
        <p>
          7.1. Zákazník je povinen poskytovat pravdivé, úplné a aktuální informace potřebné k
          řádnému poskytnutí služby.
        </p>
        <p>7.2. Zákazník je povinen zejména:</p>
        <ul>
          <li>Poskytnout potřebnou součinnost při realizaci zakázky.</li>
          <li>Dodržovat sjednané termíny a podmínky.</li>
          <li>Včas informovat poskytovatele o změnách svých požadavků.</li>
          <li>Dodržovat bezpečnostní a provozní pokyny.</li>
          <li>Zacházet šetrně s majetkem a vybavením poskytovatele.</li>
          <li>Uhradit sjednanou cenu ve stanoveném termínu.</li>
        </ul>
        <p>
          7.3. Zákazník odpovídá za škodu způsobenou porušením svých povinností v rozsahu stanoveném
          platnými právními předpisy.
        </p>
      </section>

      <section>
        <h2>8. Práva a povinnosti poskytovatele</h2>
        <p>
          8.1. Poskytovatel se zavazuje poskytovat sjednané služby řádně, s odbornou péčí a v souladu
          s platnými právními předpisy.
        </p>
        <p>
          8.2. Poskytovatel je oprávněn odmítnout nezávaznou poptávku zejména z kapacitních,
          technických, provozních, bezpečnostních nebo právních důvodů.
        </p>
        <p>
          8.3. Poskytovatel může při realizaci zakázky využít služeb externích dodavatelů, dopravců
          nebo jiných spolupracujících subjektů, pokud to umožňuje povaha zakázky, sjednané podmínky
          a příslušné právní předpisy.
        </p>
        <p>
          8.4. Využitím externího dodavatele není dotčena odpovědnost poskytovatele za plnění jeho
          smluvních povinností v rozsahu stanoveném právními předpisy.
        </p>
        <p>
          8.5. Poskytovatel bude zákazníka bez zbytečného odkladu informovat o okolnostech, které
          mohou podstatně ovlivnit realizaci sjednané služby.
        </p>
      </section>

      <section>
        <h2>9. Změna a zrušení zakázky</h2>
        <p>
          9.1. Zákazník může požádat o změnu nebo zrušení sjednané zakázky prostřednictvím e-mailové,
          telefonické nebo jiné dohodnuté komunikace.
        </p>
        <p>
          9.2. Změna termínu, rozsahu nebo jiných podmínek již sjednané zakázky podléhá dohodě mezi
          poskytovatelem a zákazníkem, pokud právní předpisy nestanoví jinak.
        </p>
        <p>
          9.3. Podmínky zrušení zakázky a případné storno poplatky jsou sjednávány individuálně s
          ohledem na charakter služby, termín realizace a rozsah příprav.
        </p>
        <p>
          9.4. Případné storno poplatky musí být zákazníkovi sděleny a sjednány před uzavřením
          smlouvy. Jejich výše nesmí být v rozporu s platnými právními předpisy.
        </p>
        <p>
          9.5. Pokud byla uhrazena záloha, její vypořádání při zrušení zakázky se řídí sjednanými
          podmínkami a příslušnými právními předpisy.
        </p>
        <p>
          9.6. Těmito ustanoveními nejsou dotčena zákonná práva spotřebitele na odstoupení od
          smlouvy ani další zákonné nároky zákazníka.
        </p>
      </section>

      <section>
        <h2>10. Zvláštní podmínky autobusové dopravy</h2>
        <p>10.1. Konkrétní podmínky autobusové dopravy jsou sjednávány individuálně, zejména:</p>
        <ul>
          <li>Datum a čas přepravy.</li>
          <li>Místo přistavení vozidla.</li>
          <li>Trasa a cílová destinace.</li>
          <li>Počet cestujících.</li>
          <li>Předpokládaná doba přepravy.</li>
          <li>Požadavky na přepravu zavazadel.</li>
          <li>Případné další služby.</li>
        </ul>
        <p>
          10.2. Objednatel dopravy je povinen poskytnout poskytovateli správné informace nezbytné k
          zajištění přepravy.
        </p>
        <p>
          10.3. Cestující jsou povinni dodržovat bezpečnostní pokyny řidiče, používat bezpečnostní
          pásy v případech stanovených právními předpisy a chovat se způsobem, který neohrožuje
          bezpečnost přepravy ani ostatních cestujících.
        </p>
        <p>
          10.4. Cestující nesmí poškozovat vozidlo, jeho vybavení ani majetek ostatních osob.
          Odpovědnost za způsobenou škodu se řídí příslušnými právními předpisy.
        </p>
        <p>
          10.5. Přeprava zavazadel a jiných předmětů podléhá kapacitním, technickým a bezpečnostním
          možnostem vozidla a příslušným přepravním podmínkám.
        </p>
        <p>
          10.6. Změny trasy, dodatečné zastávky nebo prodloužení sjednané přepravy mohou být
          realizovány po dohodě s poskytovatelem, pokud to umožňují provozní možnosti a právní
          předpisy, zejména pravidla týkající se pracovní doby, doby řízení a odpočinku řidičů.
        </p>
        <p>
          10.7. Při pravidelné linkové dopravě se uplatňují příslušné jízdní řády, tarify, smluvní
          přepravní podmínky a zvláštní právní předpisy.
        </p>
        <p>
          10.8. Práva cestujících se řídí zejména zákonem č. 111/1994 Sb., o silniční dopravě,
          příslušnými přepravními předpisy a nařízením Evropského parlamentu a Rady (EU) č. 181/2011
          o právech cestujících v autobusové a autokarové dopravě, pokud se na danou přepravu
          vztahují.
        </p>
      </section>

      <section>
        <h2>11. Zvláštní podmínky nákladní dopravy</h2>
        <p>
          11.1. Rozsah nákladní dopravy je sjednáván individuálně podle druhu přepravovaného nákladu,
          jeho množství, hmotnosti, rozměrů, místa nakládky a vykládky a dalších požadavků zákazníka.
        </p>
        <p>
          11.2. Zákazník je povinen poskytovat pravdivé a úplné informace o přepravovaném nákladu,
          včetně jeho případných zvláštních vlastností a požadavků na manipulaci.
        </p>
        <p>
          11.3. Zákazník zajistí odpovídající přípravu a balení nákladu, pokud nebylo sjednáno jinak
          nebo pokud tato povinnost podle právních předpisů nepřísluší poskytovateli.
        </p>
        <p>
          11.4. Nakládka, vykládka a další související činnosti jsou zajišťovány podle individuálně
          sjednaných podmínek.
        </p>
        <p>
          11.5. Poskytovatel je oprávněn odmítnout převzetí nákladu, jehož přeprava by byla v rozporu
          s právními předpisy, bezpečnostními požadavky nebo technickými možnostmi vozidla.
        </p>
        <p>
          11.6. Odpovědnost za přepravovaný náklad, jeho poškození, ztrátu nebo prodlení při přepravě
          se řídí příslušnými právními předpisy a sjednanými smluvními podmínkami.
        </p>
      </section>

      <section>
        <h2>12. Zvláštní podmínky správy a údržby nemovitostí</h2>
        <p>
          12.1. Rozsah správy a údržby nemovitostí, četnost prováděných prací, termíny realizace a
          cena jsou sjednávány individuálně.
        </p>
        <p>
          12.2. Zákazník je povinen umožnit poskytovateli přístup do prostor nezbytných k realizaci
          sjednaných služeb a informovat jej o okolnostech, které mohou ovlivnit bezpečnost nebo
          průběh prací.
        </p>
        <p>
          12.3. Poskytovatel provádí sjednané práce s odbornou péčí a v rozsahu odpovídajícím
          uzavřené smlouvě.
        </p>
        <p>
          12.4. Práce nad rámec původně sjednaného rozsahu mohou být provedeny na základě dodatečné
          dohody se zákazníkem nebo jiného zákonného důvodu.
        </p>
        <p>
          12.5. Pokud poskytovatel zjistí překážky bránící řádnému nebo bezpečnému provedení služby,
          informuje o této skutečnosti zákazníka a dohodne s ním další postup, pokud to okolnosti
          umožňují.
        </p>
      </section>

      <section>
        <h2>13. Zvláštní podmínky pronájmu lešení</h2>
        <p>
          13.1. Pronájem lešení může zahrnovat samotný pronájem, dopravu, montáž a demontáž podle
          individuálně sjednaného rozsahu.
        </p>
        <p>
          13.2. Cena pronájmu, doba pronájmu, rozsah vybavení a podmínky předání a vrácení jsou
          sjednávány individuálně.
        </p>
        <p>
          13.3. Zákazník je povinen užívat pronajaté lešení řádně, v souladu s jeho určením,
          technickými požadavky, bezpečnostními pokyny a platnými právními předpisy.
        </p>
        <p>
          13.4. Zákazník nesmí provádět neodborné zásahy, změny konstrukce nebo jiné úpravy, které
          by mohly ohrozit stabilitu, bezpečnost nebo funkčnost lešení.
        </p>
        <p>
          13.5. Pokud je součástí sjednané služby montáž a demontáž lešení, zákazník poskytne
          potřebnou součinnost a zajistí přístup na místo realizace v rozsahu svých povinností.
        </p>
        <p>
          13.6. Poskytovatel zajistí sjednanou montáž a demontáž v souladu s příslušnými technickými
          a bezpečnostními požadavky.
        </p>
        <p>
          13.7. Zákazník je povinen bez zbytečného odkladu informovat poskytovatele o zjištěném
          poškození, ztrátě nebo závadě pronajatého vybavení.
        </p>
        <p>
          13.8. Po skončení sjednané doby pronájmu je zákazník povinen umožnit převzetí nebo demontáž
          lešení, případně vrátit pronajaté vybavení podle sjednaných podmínek, s přihlédnutím k
          jeho běžnému opotřebení.
        </p>
        <p>
          13.9. Odpovědnost za poškození, ztrátu nebo zničení pronajatého vybavení se řídí
          příslušnými právními předpisy.
        </p>
        <p>13.10. Prodloužení doby pronájmu podléhá dohodě mezi poskytovatelem a zákazníkem.</p>
      </section>

      <section>
        <h2>14. Odstoupení od smlouvy spotřebitelem</h2>
        <p>
          14.1. Spotřebitelem je fyzická osoba, která mimo rámec své podnikatelské činnosti nebo
          samostatného výkonu povolání uzavírá smlouvu s poskytovatelem nebo s ním jinak jedná.
        </p>
        <p>
          14.2. Pokud byla smlouva uzavřena prostřednictvím prostředků komunikace na dálku nebo mimo
          obchodní prostory poskytovatele, má spotřebitel v případech stanovených zákonem právo
          odstoupit od smlouvy bez uvedení důvodu.
        </p>
        <p>
          14.3. Základní lhůta pro odstoupení od smlouvy o poskytování služeb činí 14 dnů ode dne
          uzavření smlouvy. Ve zvláštních případech stanovených zákonem může činit 30 dnů.
        </p>
        <p>
          14.4. Právo na odstoupení se neuplatní v případech, kdy jej zákon vylučuje nebo kdy se
          příslušná ustanovení o odstoupení na daný typ smlouvy nevztahují. Zvláštní pravidla se
          uplatňují zejména u smluv o přepravě osob a přepravě zboží sjednané na konkrétní datum nebo
          období.
        </p>
        <p>
          14.5. Pokud spotřebitel výslovně požádá o zahájení poskytování služby před uplynutím lhůty
          pro odstoupení a následně od smlouvy oprávněně odstoupí, může být povinen uhradit poměrnou
          část ceny za již poskytnuté plnění, jsou-li splněny zákonné podmínky.
        </p>
        <p>
          14.6. U služeb, na které se právo na odstoupení vztahuje, může toto právo zaniknout po
          úplném poskytnutí služby, pokud byly splněny příslušné zákonné podmínky, zejména požadavky
          na předchozí výslovný souhlas a poučení spotřebitele.
        </p>
        <p>
          14.7. Odstoupení od smlouvy může spotřebitel oznámit jednoznačným prohlášením, například
          prostřednictvím e-mailu{" "}
          <a href="mailto:servis.pm@seznam.cz">servis.pm@seznam.cz</a> nebo písemně na adresu sídla
          poskytovatele.
        </p>
        <p>
          14.8. V případě oprávněného odstoupení budou přijaté peněžní prostředky vráceny v zákonné
          lhůtě a způsobem stanoveným příslušnými právními předpisy.
        </p>
        <p>
          14.9. Poskytovatel před uzavřením smlouvy poskytne spotřebiteli příslušné zákonné informace
          o právu na odstoupení a vzorový formulář, pokud se tato povinnost na danou smlouvu vztahuje.
        </p>
      </section>

      <section>
        <h2>15. Reklamace a odpovědnost za vady</h2>
        <p>
          15.1. Zákazník má právo uplatnit reklamaci v případě, že sjednaná služba nebyla poskytnuta
          řádně nebo vykazuje vady.
        </p>
        <p>15.2. Reklamaci lze uplatnit zejména prostřednictvím:</p>
        <ul>
          <li>
            <strong>E-mailu:</strong>{" "}
            <a href="mailto:servis.pm@seznam.cz">servis.pm@seznam.cz</a>
          </li>
          <li>
            <strong>Telefonu:</strong>{" "}
            <a href="tel:+420778204815">+420 778 204 815</a>
          </li>
          <li>
            <strong>Písemně:</strong> Libňatov 182, 542 36 Libňatov
          </li>
        </ul>
        <p>15.3. Pro usnadnění vyřízení reklamace je vhodné uvést:</p>
        <ul>
          <li>Identifikační a kontaktní údaje zákazníka.</li>
          <li>Identifikaci reklamované služby nebo zakázky.</li>
          <li>Popis zjištěné vady.</li>
          <li>Požadovaný způsob vyřízení reklamace.</li>
          <li>Případnou související dokumentaci.</li>
        </ul>
        <p>
          15.4. Poskytovatel vydá spotřebiteli písemné potvrzení o uplatnění reklamace v rozsahu
          stanoveném zákonem.
        </p>
        <p>
          15.5. Reklamace spotřebitele bude včetně odstranění vady vyřízena a spotřebitel o jejím
          vyřízení informován bez zbytečného odkladu, nejpozději do 30 dnů ode dne jejího uplatnění,
          pokud se strany nedohodnou na delší lhůtě nebo pokud zvláštní právní předpis nestanoví
          jinak.
        </p>
        <p>
          15.6. Poskytovatel vydá spotřebiteli potvrzení o datu a způsobu vyřízení reklamace,
          případně písemné odůvodnění jejího zamítnutí.
        </p>
        <p>
          15.7. Práva zákazníka z vadného plnění a odpovědnost poskytovatele za vady se řídí platnými
          právními předpisy.
        </p>
        <p>
          15.8. U služeb podléhajících zvláštním přepravním předpisům se při vyřizování reklamací a
          stížností uplatní rovněž příslušná zvláštní pravidla.
        </p>
      </section>

      <section>
        <h2>16. Odpovědnost za škodu a mimořádné okolnosti</h2>
        <p>16.1. Odpovědnost poskytovatele a zákazníka za škodu se řídí platnými právními předpisy.</p>
        <p>
          16.2. Pokud nastanou mimořádné okolnosti, které mohou ovlivnit realizaci sjednané služby,
          zejména:
        </p>
        <ul>
          <li>Přírodní katastrofy.</li>
          <li>Mimořádné povětrnostní podmínky.</li>
          <li>Dopravní nehody, uzavírky nebo závažná dopravní omezení.</li>
          <li>Zásahy orgánů veřejné moci.</li>
          <li>Jiné mimořádné a nepřekonatelné překážky.</li>
        </ul>
        <p>
          Poskytovatel bude zákazníka bez zbytečného odkladu informovat, pokud to okolnosti umožňují.
        </p>
        <p>
          16.3. Další postup, případná změna termínu nebo ukončení smlouvy se řídí sjednanými
          smluvními podmínkami a příslušnými právními předpisy.
        </p>
        <p>
          16.4. Případné zproštění odpovědnosti za škodu v důsledku mimořádné překážky se posuzuje
          podle zákonných podmínek.
        </p>
        <p>
          16.5. Žádné ustanovení těchto obchodních podmínek nevylučuje ani neomezuje odpovědnost
          poskytovatele v případech, kdy takové omezení nebo vyloučení právní předpisy nepřipouštějí.
        </p>
      </section>

      <section>
        <h2>17. Ochrana osobních údajů</h2>
        <p>
          17.1. Poskytovatel zpracovává osobní údaje zákazníků v souladu s nařízením Evropského
          parlamentu a Rady (EU) 2016/679 (GDPR) a dalšími příslušnými právními předpisy.
        </p>
        <p>17.2. Osobní údaje mohou být zpracovávány zejména za účelem:</p>
        <ul>
          <li>Vyřizování poptávek.</li>
          <li>Přípravy cenových nabídek.</li>
          <li>Uzavírání a plnění smluv.</li>
          <li>Komunikace se zákazníky.</li>
          <li>Vedení účetnictví a plnění zákonných povinností.</li>
          <li>Ochrany práv a právních nároků poskytovatele.</li>
        </ul>
        <p>
          17.3. Podrobné informace o zpracování osobních údajů, době jejich uchovávání a právech
          subjektů údajů jsou uvedeny v samostatném dokumentu „Zásady ochrany osobních údajů“,
          dostupném na webových stránkách{" "}
          <Link to="/ochrana-osobnich-udaju">www.pmservis.eu</Link>.
        </p>
      </section>

      <section>
        <h2>18. Mimosoudní řešení spotřebitelských sporů</h2>
        <p>
          18.1. V případě vzniku sporu mezi poskytovatelem a zákazníkem mohou strany usilovat o jeho
          smírné vyřešení.
        </p>
        <p>
          18.2. Pokud se spotřebitelský spor nepodaří vyřešit vzájemnou dohodou, má spotřebitel
          právo obrátit se na příslušný subjekt mimosoudního řešení spotřebitelských sporů.
        </p>
        <p>18.3. Pro spotřebitelské spory spadající do její působnosti je příslušným subjektem:</p>
        <p>
          <strong>Česká obchodní inspekce</strong>
          <br />
          Štěpánská 567/15
          <br />
          120 00 Praha 2
          <br />
          Webové stránky:{" "}
          <a href="https://www.coi.cz" target="_blank" rel="noreferrer">
            https://www.coi.cz
          </a>
          <br />
          Mimosoudní řešení spotřebitelských sporů:{" "}
          <a href="https://adr.coi.cz" target="_blank" rel="noreferrer">
            https://adr.coi.cz
          </a>
        </p>
        <p>
          18.4. Návrh na zahájení mimosoudního řešení spotřebitelského sporu lze podat nejpozději do
          jednoho roku ode dne, kdy spotřebitel uplatnil své právo, které je předmětem sporu, u
          poskytovatele poprvé.
        </p>
        <p>
          18.5. Tímto ustanovením není dotčeno právo zákazníka obrátit se na příslušný soud nebo
          jiný příslušný orgán.
        </p>
      </section>

      <section>
        <h2>19. Závěrečná ustanovení</h2>
        <p>
          19.1. Právní vztahy mezi poskytovatelem a zákazníkem se řídí právním řádem České
          republiky, aniž by tím byla dotčena kogentní práva spotřebitelů podle příslušných právních
          předpisů.
        </p>
        <p>
          19.2. Pokud se některé ustanovení těchto obchodních podmínek stane neplatným nebo
          neúčinným, není tím dotčena platnost a účinnost ostatních ustanovení, pokud to povaha
          daného ustanovení umožňuje.
        </p>
        <p>19.3. Poskytovatel si vyhrazuje právo tyto obchodní podmínky měnit nebo aktualizovat.</p>
        <p>
          19.4. Změny obchodních podmínek nemají zpětný vliv na již uzavřené smlouvy, pokud není v
          souladu s právními předpisy sjednáno jinak.
        </p>
        <p>
          19.5. Aktuální znění obchodních podmínek je dostupné na webových stránkách{" "}
          <a href="https://www.pmservis.eu" target="_blank" rel="noreferrer">
            www.pmservis.eu
          </a>
          .
        </p>
        <p>19.6. Tyto obchodní podmínky nabývají platnosti a účinnosti dne 16. ledna 2027.</p>
      </section>

      <section>
        <h2>Příloha č. 1 – Vzorový formulář pro odstoupení od smlouvy</h2>
        <p>
          Tento formulář vyplňte a odešlete pouze v případě, že si přejete odstoupit od smlouvy a
          máte na odstoupení zákonné právo.
        </p>
        <div className="mt-6 space-y-6 rounded-xl border border-border bg-muted/40 p-6">
          <div>
            <p className="mb-1 font-semibold text-foreground">Adresát:</p>
            <p>
              Eva Morávková – PM-servis
              <br />
              Libňatov 182, 542 36 Libňatov
              <br />
              IČO: 04325923
              <br />
              E-mail:{" "}
              <a href="mailto:servis.pm@seznam.cz">servis.pm@seznam.cz</a>
            </p>
          </div>
          <Field label="Oznamuji, že tímto odstupuji od smlouvy o poskytnutí následující služby:" />
          <Field label="Datum objednání nebo uzavření smlouvy:" />
          <Field label="Jméno a příjmení spotřebitele:" />
          <Field label="Adresa spotřebitele:" />
          <Field label="Podpis spotřebitele (pouze pokud je formulář zasílán v listinné podobě):" />
          <Field label="Datum:" />
        </div>
      </section>
    </LegalPage>
  );
}
