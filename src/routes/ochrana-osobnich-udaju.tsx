import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/LegalPage";

const description =
  "Zásady zpracování a ochrany osobních údajů zákazníků, návštěvníků webu a zájemců o zaměstnání PM-servis Eva Morávková. Platné od 1. ledna 2027.";

export const Route = createFileRoute("/ochrana-osobnich-udaju")({
  head: () => ({
    meta: [
      { title: "Ochrana osobních údajů — PM-servis" },
      { name: "description", content: description },
      { property: "og:title", content: "Ochrana osobních údajů — PM-servis" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function CompletionNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-gold/30 bg-gold/10 p-4">
      <strong>K doplnění provozovatelem:</strong> {children}
    </p>
  );
}

function PrivacyPage() {
  return (
    <LegalPage
      title="Ochrana osobních údajů"
      description={description}
      notice={
        <>
          <strong>Platné a účinné od 1. ledna 2027.</strong> Text vychází z dodaných Zásad ochrany
          osobních údajů PM-servis Eva Morávková. Části označené „K doplnění provozovatelem“
          vyžadují potvrzení konkrétních technických a provozních údajů.
        </>
      }
    >
      <div className="space-y-10">
          <section>
          <h2>1. Úvodní ustanovení</h2>
          <p>Tyto zásady ochrany osobních údajů upravují způsob zpracování a ochrany osobních údajů zákazníků, potenciálních zákazníků, návštěvníků webových stránek, zájemců o zaměstnání a dalších osob, jejichž osobní údaje jsou zpracovávány v souvislosti s činností PM-servisu.</p>
          <p>Osobní údaje jsou zpracovávány v souladu s:</p>
          <ul>
          <li>Nařízením Evropského parlamentu a Rady (EU) 2016/679 o ochraně osobních údajů (dále jen „GDPR“).</li>
          <li>Zákonem č. 110/2019 Sb., o zpracování osobních údajů.</li>
          <li>Dalšími příslušnými právními předpisy České republiky a Evropské unie.</li>
          </ul>
          </section>
          <section>
          <h2>2. Identifikace správce osobních údajů</h2>
          <p>Správcem osobních údajů je:</p>
          <ul>
          <li><strong>Jméno a příjmení:</strong> Eva Morávková</li>
          <li><strong>Označení podnikání:</strong> PM-servis</li>
          <li><strong>IČO:</strong> 04325923</li>
          <li><strong>Sídlo:</strong> Libňatov 182, 542 36 Libňatov</li>
          <li><strong>Právní forma:</strong> Fyzická osoba podnikající dle živnostenského zákona</li>
          <li><strong>E-mail:</strong> servis.pm@seznam.cz</li>
          <li><strong>Telefon:</strong> +420 778 204 815</li>
          <li><strong>Webové stránky:</strong> www.pmservis.eu</li>
          </ul>
          <p>Dále jen „správce“.</p>
          <p>Veškeré dotazy týkající se zpracování osobních údajů a žádosti o uplatnění práv lze zasílat na výše uvedenou e-mailovou nebo poštovní adresu.</p>
          </section>
          <section>
          <h2>3. Rozsah zpracovávaných osobních údajů</h2>
          <p>Správce zpracovává osobní údaje v rozsahu nezbytném pro konkrétní účel zpracování.</p>
          <h3>3.1. Kontaktní a poptávkový formulář</h3>
          <p>Při využití kontaktního nebo poptávkového formuláře mohou být zpracovávány zejména následující údaje:</p>
          <ul>
          <li>Jméno a příjmení.</li>
          <li>Telefonní číslo.</li>
          <li>E-mailová adresa.</li>
          <li>Druh požadované služby.</li>
          <li>Informace uvedené v poptávce.</li>
          <li>Další údaje, které osoba dobrovolně poskytne v souvislosti se svou poptávkou.</li>
          </ul>
          <p>Odeslání poptávkového formuláře je nezávazné a nepředstavuje automatické uzavření smlouvy.</p>
          <h3>3.2. Zájemci o zaměstnání</h3>
          <p>Prostřednictvím sekce Kariéra mohou zájemci projevit zájem o nabízenou pracovní pozici.</p>
          <p>V této souvislosti správce zpracovává:</p>
          <ul>
          <li>Jméno a příjmení.</li>
          <li>Telefonní číslo.</li>
          <li>E-mailovou adresu.</li>
          <li>Informaci o pracovní pozici, pokud je součástí odeslaného požadavku.</li>
          </ul>
          <p>Webový formulář neumožňuje přímé nahrávání životopisů ani jiných osobních dokumentů.</p>
          <p>Údaje slouží ke kontaktování zájemce a případnému navázání další komunikace související s pracovním uplatněním.</p>
          <h3>3.3. Zákazníci a obchodní partneři</h3>
          <p>V souvislosti se sjednáváním a poskytováním služeb mohou být zpracovávány zejména:</p>
          <ul>
          <li>Jméno a příjmení.</li>
          <li>Kontaktní údaje.</li>
          <li>Adresa bydliště, sídla nebo místa realizace služby.</li>
          <li>Fakturační údaje.</li>
          <li>IČO a DIČ, pokud jsou relevantní.</li>
          <li>Platební údaje.</li>
          <li>Údaje o objednaných službách.</li>
          <li>Informace o uzavřených smlouvách.</li>
          <li>Údaje o platbách a vystavených dokladech.</li>
          <li>Obsah související komunikace.</li>
          </ul>
          <h3>3.4. Autobusová a nákladní doprava</h3>
          <p>V souvislosti s poskytováním dopravních služeb správce standardně eviduje identifikační a kontaktní údaje objednatele dopravy.</p>
          <p>Správce běžně nevede jmenné seznamy jednotlivých cestujících ani neshromažďuje údaje z jejich cestovních dokladů.</p>
          <p>Pokud by zpracování dalších údajů vyžadoval právní předpis nebo konkrétní charakter přepravy, budou tyto údaje zpracovávány pouze v nezbytném rozsahu a dotčené osoby budou odpovídajícím způsobem informovány.</p>
          <h3>3.5. Technické údaje návštěvníků webových stránek</h3>
          <p>Při návštěvě webových stránek mohou být v souvislosti s jejich provozem a zabezpečením zpracovávány technické údaje, zejména:</p>
          <ul>
          <li>IP adresa.</li>
          <li>Informace o internetovém prohlížeči.</li>
          <li>Informace o používaném zařízení a operačním systému.</li>
          <li>Datum a čas přístupu.</li>
          <li>Technické provozní a bezpečnostní záznamy.</li>
          </ul>
          <p>Konkrétní rozsah těchto údajů závisí na používaných technických službách a nastavení webových stránek.</p>
          </section>
          <section>
          <h2>4. Účely a právní základy zpracování</h2>
          <h3>4.1. Vyřizování poptávek a komunikace</h3>
          <p>Osobní údaje jsou zpracovávány za účelem:</p>
          <ul>
          <li>Vyřizování dotazů a poptávek.</li>
          <li>Kontaktování potenciálních zákazníků.</li>
          <li>Přípravy individuálních cenových nabídek.</li>
          <li>Upřesňování požadavků zákazníků.</li>
          <li>Sjednávání podmínek poskytování služeb.</li>
          </ul>
          <p>Právním základem je čl. 6 odst. 1 písm. b) GDPR, tedy provedení opatření před uzavřením smlouvy na žádost subjektu údajů.</p>
          <p>Při běžné komunikaci, která nesměřuje k uzavření smlouvy se subjektem údajů, nebo při komunikaci se zástupci právnických osob může být právním základem oprávněný zájem správce podle čl. 6 odst. 1 písm. f) GDPR na vyřízení komunikace a zajištění obchodních vztahů.</p>
          <h3>4.2. Uzavírání a plnění smluv</h3>
          <p>Osobní údaje jsou zpracovávány za účelem sjednávání a poskytování služeb, zejména:</p>
          <ul>
          <li>Autobusové dopravy.</li>
          <li>Nákladní dopravy.</li>
          <li>Správy a údržby nemovitostí.</li>
          <li>Pronájmu, dopravy, montáže a demontáže lešení.</li>
          <li>Související administrativy a komunikace.</li>
          </ul>
          <p>Právním základem je plnění smlouvy podle čl. 6 odst. 1 písm. b) GDPR, případně oprávněný zájem na zajištění smluvního vztahu při zpracování kontaktních údajů zástupců smluvních partnerů.</p>
          <h3>4.3. Plnění zákonných povinností</h3>
          <p>Správce zpracovává osobní údaje za účelem plnění povinností vyplývajících z právních předpisů, zejména v oblasti:</p>
          <ul>
          <li>Účetnictví.</li>
          <li>Daní a daňové evidence.</li>
          <li>Archivace dokumentů.</li>
          <li>Silniční dopravy.</li>
          <li>Vyřizování reklamací.</li>
          <li>Součinnosti s příslušnými orgány veřejné moci.</li>
          </ul>
          <p>Právním základem je čl. 6 odst. 1 písm. c) GDPR.</p>
          <h3>4.4. Vyřizování zájmu o zaměstnání</h3>
          <p>Osobní údaje zájemců o zaměstnání jsou zpracovávány za účelem:</p>
          <ul>
          <li>Kontaktování zájemce.</li>
          <li>Posouzení možnosti pracovního uplatnění.</li>
          <li>Sjednání případného pracovního pohovoru.</li>
          <li>Jednání o uzavření pracovněprávního vztahu.</li>
          </ul>
          <p>Právním základem je čl. 6 odst. 1 písm. b) GDPR, tedy provedení opatření před uzavřením smlouvy na žádost subjektu údajů.</p>
          <p>Případné uchovávání údajů pro budoucí pracovní nabídky nad rámec aktuálního náboru vyžaduje samostatný odpovídající právní základ.</p>
          <h3>4.5. Ochrana práv a oprávněných zájmů</h3>
          <p>Osobní údaje mohou být zpracovávány za účelem:</p>
          <ul>
          <li>Ochrany majetku správce.</li>
          <li>Ochrany práv a právních nároků.</li>
          <li>Řešení reklamací a sporů.</li>
          <li>Vymáhání pohledávek.</li>
          <li>Prevence podvodného jednání.</li>
          <li>Zajištění bezpečnosti informačních systémů.</li>
          </ul>
          <p>Právním základem je oprávněný zájem správce podle čl. 6 odst. 1 písm. f) GDPR, pokud nad tímto zájmem nepřevažují práva a svobody dotčených osob.</p>
          <h3>4.6. Marketingová komunikace</h3>
          <p>Správce nepoužívá kontaktní údaje získané prostřednictvím webových formulářů k rozesílání newsletterů, nevyžádaných reklamních sdělení ani k telefonickému marketingu.</p>
          <p>Kontaktní údaje slouží především k vyřízení poptávek, poskytování služeb a související komunikaci.</p>
          </section>
          <section>
          <h2>5. Zdroje osobních údajů</h2>
          <p>Správce získává osobní údaje zejména:</p>
          <ul>
          <li>Přímo od zákazníků a potenciálních zákazníků.</li>
          <li>Prostřednictvím webových formulářů.</li>
          <li>Prostřednictvím e-mailové, telefonické a osobní komunikace.</li>
          <li>Od zájemců o zaměstnání.</li>
          <li>Od objednatelů služeb a jejich oprávněných zástupců.</li>
          <li>Prostřednictvím technických systémů používaných při provozu webu, vozidel a areálu firmy.</li>
          </ul>
          <p>Pokud jsou osobní údaje získány od jiné osoby než přímo od subjektu údajů, správce poskytne příslušné informace v souladu s čl. 14 GDPR, pokud se neuplatní některá ze zákonných výjimek.</p>
          </section>
          <section>
          <h2>6. Kamerový systém v areálu firmy</h2>
          <p>Správce využívá kamerový systém v areálu firmy.</p>
          <h3>6.1. Účel kamerového systému</h3>
          <CompletionNote>Potvrdit skutečné účely kamerového systému, například ochrana majetku, ochrana zdraví osob, zabezpečení areálu a objasňování bezpečnostních incidentů.</CompletionNote>
          <h3>6.2. Rozsah zpracovávaných údajů</h3>
          <p>V rámci kamerového sledování mohou být zpracovávány obrazové údaje osob pohybujících se v monitorovaných prostorách a související časové údaje.</p>
          <CompletionNote>Upřesnit, zda systém pořizuje záznam, nebo pouze živý obraz, zda zaznamenává zvuk a které prostory jsou monitorovány.</CompletionNote>
          <h3>6.3. Právní základ</h3>
          <p>Při využívání kamerového systému k ochraně majetku a bezpečnosti je právním základem oprávněný zájem správce podle čl. 6 odst. 1 písm. f) GDPR, pokud je sledování nezbytné, přiměřené a jsou splněny příslušné zákonné podmínky.</p>
          <h3>6.4. Doba uchovávání kamerových záznamů</h3>
          <CompletionNote>Doplnit skutečnou dobu uchovávání kamerových záznamů a způsob jejich automatického přepisování nebo výmazu.</CompletionNote>
          <p>Záznamy související s konkrétním bezpečnostním incidentem mohou být uchovávány po dobu nezbytnou k jeho vyřešení a ochraně souvisejících právních nároků.</p>
          <h3>6.5. Přístup ke kamerovým záznamům</h3>
          <p>Přístup ke kamerovým záznamům mohou mít pouze oprávněné osoby v rozsahu nezbytném pro plnění příslušného účelu.</p>
          <p>V odůvodněných případech mohou být záznamy předány příslušným orgánům veřejné moci, pojišťovnám nebo dalším oprávněným příjemcům, pokud pro takové předání existuje právní základ.</p>
          <h3>6.6. Informování osob</h3>
          <p>Monitorované prostory musí být odpovídajícím způsobem označeny a osobám vstupujícím do těchto prostor musí být zpřístupněny informace o zpracování jejich osobních údajů.</p>
          </section>
          <section>
          <h2>7. GPS sledování vozidel</h2>
          <p>Správce využívá GPS systémy pro sledování vozidel.</p>
          <h3>7.1. Účel zpracování</h3>
          <CompletionNote>Potvrdit skutečné účely GPS sledování, například organizace dopravy, plánování tras, ochrana vozidel, evidence jízd a koordinace provozu.</CompletionNote>
          <h3>7.2. Rozsah zpracovávaných údajů</h3>
          <p>V závislosti na používaném GPS systému mohou být zpracovávány zejména:</p>
          <ul>
          <li>Aktuální poloha vozidla.</li>
          <li>Historie pohybu vozidla.</li>
          <li>Datum a čas jízdy.</li>
          <li>Ujetá vzdálenost.</li>
          <li>Identifikace vozidla.</li>
          <li>Údaje umožňující přiřazení vozidla ke konkrétnímu řidiči.</li>
          </ul>
          <CompletionNote>Doplnit skutečný rozsah údajů zaznamenávaných GPS systémem.</CompletionNote>
          <h3>7.3. Právní základ</h3>
          <p>Při zpracování údajů za účelem organizace dopravy, zabezpečení vozidel a řízení provozu může být právním základem oprávněný zájem správce podle čl. 6 odst. 1 písm. f) GDPR, pokud jsou splněny podmínky nezbytnosti a přiměřenosti.</p>
          <p>Pokud je zpracování konkrétních údajů vyžadováno právními předpisy, je právním základem čl. 6 odst. 1 písm. c) GDPR.</p>
          <h3>7.4. Doba uchovávání údajů</h3>
          <CompletionNote>Doplnit skutečnou dobu uchovávání GPS údajů, případně odlišné lhůty pro jednotlivé účely zpracování.</CompletionNote>
          <h3>7.5. Informování řidičů</h3>
          <p>Řidiči a další dotčení zaměstnanci musí být samostatně informováni o rozsahu, účelu, způsobu a době trvání GPS sledování.</p>
          <p>Při sledování zaměstnanců se uplatňují rovněž příslušná ustanovení zákona č. 262/2006 Sb., zákoníku práce, zejména § 316, pokud jsou pro dané sledování relevantní.</p>
          </section>
          <section>
          <h2>8. Doba uchovávání osobních údajů</h2>
          <p>Osobní údaje jsou uchovávány pouze po dobu nezbytnou k naplnění příslušného účelu zpracování nebo po dobu stanovenou právními předpisy.</p>
          <h3>8.1. Poptávky a běžná komunikace</h3>
          <p>Údaje související s poptávkami, které nevedly k uzavření smlouvy, jsou uchovávány po dobu jejich vyřizování a následně nejdéle po dobu 12 měsíců od ukončení komunikace, pokud neexistuje jiný oprávněný důvod pro jejich další uchovávání.</p>
          <CompletionNote>Navržená lhůta – před zveřejněním schválit a zavést pravidelné mazání.</CompletionNote>
          <h3>8.2. Smluvní vztahy</h3>
          <p>Údaje související s uzavřenými smlouvami jsou uchovávány po dobu trvání smluvního vztahu a následně po dobu nezbytnou k vypořádání práv a povinností a ochraně případných právních nároků.</p>
          <p>Při stanovení této doby správce zohledňuje příslušné zákonné promlčecí lhůty a charakter konkrétního smluvního vztahu.</p>
          <h3>8.3. Účetní a daňové doklady</h3>
          <p>Účetní a daňové doklady jsou uchovávány po dobu stanovenou příslušnými právními předpisy, zpravidla 5 nebo 10 let podle druhu dokumentu a zákonných požadavků.</p>
          <h3>8.4. Zájemci o zaměstnání</h3>
          <p>Osobní údaje neúspěšných zájemců o zaměstnání jsou uchovávány po dobu vyřizování jejich zájmu a následně nejdéle po dobu 3 měsíců od ukončení náboru nebo komunikace, pokud neexistuje jiný právní důvod pro jejich další uchovávání.</p>
          <CompletionNote>Navržená lhůta – před zveřejněním schválit a zavést pravidelné mazání.</CompletionNote>
          <h3>8.5. Kamerové a GPS údaje</h3>
          <p>Kamerové záznamy a GPS údaje jsou uchovávány po dobu uvedenou v článcích 6 a 7 těchto zásad.</p>
          <h3>8.6. Ukončení zpracování</h3>
          <p>Po uplynutí příslušné doby uchovávání jsou osobní údaje vymazány nebo anonymizovány, pokud jejich další uchovávání nevyžaduje právní předpis nebo jiný platný právní důvod.</p>
          </section>
          <section>
          <h2>9. Příjemci osobních údajů</h2>
          <p>Osobní údaje mohou být v nezbytném rozsahu zpřístupněny zejména:</p>
          <ul>
          <li>Majitelce firmy.</li>
          <li>Oprávněným zaměstnancům správce.</li>
          <li>Správci webových stránek.</li>
          <li>Poskytovatelům webhostingu a technických služeb.</li>
          <li>Poskytovatelům databázových služeb.</li>
          <li>Poskytovatelům e-mailových a komunikačních služeb.</li>
          <li>Poskytovatelům účetních a daňových služeb, pokud jsou využíváni.</li>
          <li>Externím dopravcům a dodavatelům podílejícím se na realizaci sjednaných zakázek.</li>
          <li>Poskytovatelům kamerových a GPS systémů, pokud mají přístup ke zpracovávaným údajům.</li>
          <li>Právním poradcům a pojišťovnám, pokud je to nezbytné.</li>
          <li>Orgánům veřejné moci v případech stanovených právními předpisy.</li>
          </ul>
          <p>Správce neposkytuje osobní údaje třetím stranám za účelem jejich vlastního marketingu.</p>
          <p>Pokud externí subjekt zpracovává osobní údaje jménem správce, musí být jeho činnost upravena v souladu s čl. 28 GDPR.</p>
          </section>
          <section>
          <h2>10. Technické zajištění webových stránek</h2>
          <h3>10.1. Cloudflare</h3>
          <p>Pro technické zajištění, dostupnost a zabezpečení webových stránek správce využívá služby společnosti Cloudflare.</p>
          <p>V souvislosti s poskytováním těchto služeb mohou být zpracovávány technické údaje návštěvníků, zejména IP adresy, informace o připojení a provozní či bezpečnostní záznamy.</p>
          <p>Právním základem zpracování nezbytného pro zabezpečení a provoz webových stránek je oprávněný zájem správce podle čl. 6 odst. 1 písm. f) GDPR.</p>
          <p>Další informace o ochraně osobních údajů společnosti Cloudflare jsou dostupné na:</p>
          <p><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">https://www.cloudflare.com/privacypolicy/</a></p>
          <h3>10.2. Webové formuláře a Discord</h3>
          <p>Údaje odeslané prostřednictvím kontaktního formuláře se předávají do firemního kanálu na službě Discord. Obsah poptávky zpracovává poskytovatel této služby a mohou jej číst osoby s přístupem do daného kanálu. Web ve svém současném provedení neukládá obsah formuláře do vlastní databáze.</p>
          <p>Pravidla služby popisují <a href="https://discord.com/privacy/" target="_blank" rel="noreferrer">zásady ochrany soukromí Discordu</a> a <a href="https://support.discord.com/hc/en-us/articles/5431812448791-How-long-Discord-keeps-your-information" target="_blank" rel="noreferrer">informace o uchovávání údajů</a>.</p>
          <h3>10.3. E-mailové služby</h3>
          <p>Správce využívá pro komunikaci e-mailové služby Seznam.cz.</p>
          <p>Při e-mailové komunikaci mohou být zpracovávány kontaktní údaje, obsah zpráv a související technické údaje.</p>
          <p>Informace o ochraně osobních údajů společnosti Seznam.cz jsou dostupné na:</p>
          <p><a href="https://o-seznam.cz/ochrana-udaju/" target="_blank" rel="noreferrer">https://o-seznam.cz/ochrana-udaju/</a></p>
          <h3>10.4. Statistiky Lovable</h3>
          <p>Na zveřejněném webu používáme statistiky Lovable. Zaznamenáváme kliknutí a další akce každého návštěvníka, pokud jeho prohlížeč nevysílá signál Global Privacy Control.</p>
          <p>Základní statistiky návštěv počítáme u každého návštěvníka: navštívené stránky, čas na stránce, rychlost načítání a chyby. Nepoužívá to cookies a neidentifikuje vás.</p>
          <p>Statistiky zahrnují navštívené stránky, odkud návštěvníci přišli, jejich zemi, prohlížeč, operační systém a typ zařízení, dobu návštěvy, rychlost načítání, chyby a kliknutí na tlačítka a odkazy. Podrobná data se uchovávají 90 dní a denní souhrny jeden rok.</p>
          <p>Analytika Lovable nepoužívá cookies, nic neukládá do zařízení návštěvníka, neuchovává IP adresy a neidentifikuje návštěvníky. Lovable pro nás tato data shromažďuje. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Zásady ochrany soukromí Lovable</a> vysvětlují, jak s nimi nakládá.</p>
          <h3>10.5. Překlad, písmo a vlajky</h3>
          <p>Web načítá překladač Google Translate a písmo Google Fonts ze serverů Google. Při překladu se obsah stránky zpracovává prostřednictvím Google. Vybraný jazyk web ukládá do cookie s platností jednoho roku. Služby Google mohou používat vlastní cookies podle svých pravidel; další informace najdete v <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">zásadách ochrany soukromí Google</a> a <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noreferrer">informacích o cookies Google</a>.</p>
          <p>Obrázky vlajek se načítají ze služby FlagCDN. Při načítání externích souborů obdrží jejich poskytovatel technické údaje potřebné k doručení, například IP adresu a informace o prohlížeči.</p>
          <h3>10.6. WhatsApp</h3>
          <p>Odkaz na WhatsApp na stránce Kariéra otevře externí službu. Obsah komunikace pak zpracovává také její poskytovatel podle vlastních pravidel.</p>
          </section>
          <section>
          <h2>11. Předávání osobních údajů mimo Evropskou unii</h2>
          <p>V souvislosti s využíváním externích technických, hostingových a databázových služeb může docházet ke zpracování osobních údajů mimo Evropskou unii nebo Evropský hospodářský prostor.</p>
          <CompletionNote>Doplnit, zda k předávání skutečně dochází, kterých poskytovatelů a zemí se týká a jaký mechanismus předávání je využíván.</CompletionNote>
          <p>Pokud dochází k předávání osobních údajů do třetích zemí, musí být zajištěny podmínky stanovené kapitolou V GDPR, zejména prostřednictvím příslušného rozhodnutí o odpovídající ochraně nebo vhodných záruk, například standardních smluvních doložek.</p>
          <p>Informace o použitých zárukách a případnou kopii těchto záruk lze získat prostřednictvím kontaktního e-mailu správce.</p>
          </section>
          <section>
          <h2>12. Cookies a obdobné technologie</h2>
          <p>Webové stránky mohou využívat soubory cookies a obdobné technologie.</p>
          <p>Cookies jsou malé datové soubory, které mohou být ukládány do zařízení návštěvníka webových stránek.</p>
          <p>Podle svého účelu se mohou dělit na:</p>
          <ul>
          <li><strong>Nezbytné cookies:</strong> Slouží k zajištění požadovaných funkcí, bezpečnosti a správného fungování webových stránek.</li>
          <li><strong>Analytické cookies:</strong> Slouží k měření návštěvnosti a vyhodnocování používání webových stránek.</li>
          <li><strong>Preferenční cookies:</strong> Slouží k zapamatování nastavení a preferencí návštěvníků.</li>
          <li><strong>Marketingové cookies:</strong> Slouží k reklamním účelům a vyhodnocování reklamních kampaní.</li>
          </ul>
          <p>Tento přehled představuje obecné kategorie cookies a neznamená, že webové stránky využívají všechny uvedené kategorie.</p>
          <p>Cookies a obdobné technologie, které nejsou nezbytné pro poskytnutí služby výslovně požadované návštěvníkem nebo pro přenos komunikace, lze používat pouze po získání příslušného souhlasu, pokud právní předpisy nestanoví jinak.</p>
          <p>Web používá nezbytnou hostingovou cookie, která zajišťuje, aby každá načtená stránka pocházela ze stejné verze webu. Neobsahuje žádné informace o návštěvníkovi a vyprší nejpozději do 7 dnů.</p>
          <p>Při volbě jazyka web ukládá preferenční cookie googtrans s platností jednoho roku. Analytika Lovable nepoužívá cookies. Google Translate a Google Fonts mohou používat vlastní cookies podle pravidel Google.</p>
          </section>
          <section>
          <h2>13. Zabezpečení osobních údajů</h2>
          <p>Správce je povinen přijímat přiměřená technická a organizační opatření k ochraně osobních údajů před:</p>
          <ul>
          <li>Neoprávněným přístupem.</li>
          <li>Ztrátou nebo zničením.</li>
          <li>Zneužitím.</li>
          <li>Neoprávněnou změnou.</li>
          <li>Neoprávněným zpřístupněním.</li>
          </ul>
          <p>Webové stránky využívají zabezpečené připojení prostřednictvím protokolu HTTPS.</p>
          <p>Přístup zaměstnanců k osobním údajům je omezen podle jejich oprávnění a pracovních povinností.</p>
          <p>Rozsah bezpečnostních opatření musí odpovídat povaze zpracovávaných údajů a rizikům spojeným s jejich zpracováním.</p>
          </section>
          <section>
          <h2>14. Dobrovolnost poskytnutí osobních údajů</h2>
          <p>Poskytnutí osobních údajů prostřednictvím kontaktního, poptávkového nebo kariérního formuláře je dobrovolné.</p>
          <p>Bez poskytnutí potřebných kontaktních údajů však nemusí být možné:</p>
          <ul>
          <li>Odpovědět na dotaz.</li>
          <li>Vyřídit poptávku.</li>
          <li>Připravit cenovou nabídku.</li>
          <li>Uzavřít nebo splnit smlouvu.</li>
          <li>Kontaktovat zájemce o zaměstnání.</li>
          </ul>
          <p>V některých případech může být poskytnutí osobních údajů nezbytné pro splnění zákonných nebo smluvních povinností.</p>
          </section>
          <section>
          <h2>15. Automatizované rozhodování a profilování</h2>
          <p>Správce při vyřizování poptávek, poskytování služeb ani při vyřizování zájmu o zaměstnání neprovádí automatizované individuální rozhodování s právními nebo obdobně významnými účinky podle čl. 22 GDPR.</p>
          <p>Správce neprovádí profilování zákazníků pro marketingové účely.</p>
          </section>
          <section>
          <h2>16. Práva subjektů údajů</h2>
          <p>Každá osoba, jejíž osobní údaje správce zpracovává, má za podmínek stanovených GDPR následující práva.</p>
          <h3>16.1. Právo na přístup k osobním údajům</h3>
          <p>Subjekt údajů má právo získat potvrzení, zda jsou jeho osobní údaje zpracovávány, a případně získat přístup k těmto údajům a souvisejícím informacím.</p>
          <h3>16.2. Právo na opravu</h3>
          <p>Subjekt údajů má právo požadovat opravu nepřesných osobních údajů nebo doplnění neúplných údajů.</p>
          <h3>16.3. Právo na výmaz</h3>
          <p>Subjekt údajů má právo požadovat výmaz osobních údajů, pokud jsou splněny podmínky stanovené čl. 17 GDPR.</p>
          <p>Toto právo není absolutní a nemusí být možné mu vyhovět například v případě zákonné povinnosti údaje uchovávat.</p>
          <h3>16.4. Právo na omezení zpracování</h3>
          <p>Subjekt údajů má právo požadovat omezení zpracování osobních údajů v případech stanovených čl. 18 GDPR.</p>
          <h3>16.5. Právo na přenositelnost údajů</h3>
          <p>Pokud jsou splněny zákonné podmínky, má subjekt údajů právo získat osobní údaje, které poskytl správci, ve strukturovaném, běžně používaném a strojově čitelném formátu.</p>
          <h3>16.6. Právo vznést námitku</h3>
          <p>Subjekt údajů má právo z důvodů týkajících se jeho konkrétní situace vznést námitku proti zpracování osobních údajů založenému na oprávněném zájmu správce.</p>
          <p>Správce následně posoudí, zda existují závažné oprávněné důvody pro pokračování zpracování nebo zda je zpracování nezbytné pro určení, výkon nebo obhajobu právních nároků.</p>
          <h3>16.7. Právo odvolat souhlas</h3>
          <p>Pokud je zpracování osobních údajů založeno na souhlasu, má subjekt údajů právo tento souhlas kdykoliv odvolat.</p>
          <p>Odvoláním souhlasu není dotčena zákonnost zpracování provedeného před jeho odvoláním.</p>
          <h3>16.8. Právo podat stížnost</h3>
          <p>Subjekt údajů má právo podat stížnost u příslušného dozorového úřadu, pokud se domnívá, že jeho osobní údaje jsou zpracovávány v rozporu s právními předpisy.</p>
          </section>
          <section>
          <h2>17. Uplatnění práv subjektů údajů</h2>
          <p>Svá práva mohou subjekty údajů uplatnit prostřednictvím:</p>
          <p><strong>E-mailu:</strong> servis.pm@seznam.cz</p>
          <p><strong>Poštovní adresy:</strong></p>
          <p>Eva Morávková – PM-servis</p>
          <p>Libňatov 182</p>
          <p>542 36 Libňatov</p>
          <p>Správce poskytne informace o vyřízení žádosti bez zbytečného odkladu, nejpozději do jednoho měsíce od jejího obdržení.</p>
          <p>V odůvodněných případech může být tato lhůta prodloužena nejvýše o další dva měsíce. Subjekt údajů bude o prodloužení a jeho důvodech informován během prvního měsíce.</p>
          <p>V případě důvodných pochybností o totožnosti žadatele může správce požadovat dodatečné informace nezbytné k jejímu ověření.</p>
          <p>Uplatnění práv je zpravidla bezplatné, s výjimkou případů stanovených GDPR.</p>
          </section>
          <section>
          <h2>18. Dozorový úřad</h2>
          <p>Příslušným dozorovým úřadem v České republice je:</p>
          <p><strong>Úřad pro ochranu osobních údajů</strong></p>
          <p>Pplk. Sochora 27</p>
          <p>170 00 Praha 7</p>
          <p>Webové stránky: <a href="https://uoou.gov.cz/" target="_blank" rel="noreferrer">https://uoou.gov.cz/</a></p>
          <p>Subjekt údajů se může na dozorový úřad obrátit v případě podezření na porušení právních předpisů v oblasti ochrany osobních údajů.</p>
          </section>
          <section>
          <h2>19. Závěrečná ustanovení</h2>
          <p>Správce si vyhrazuje právo tyto zásady ochrany osobních údajů aktualizovat zejména v případě:</p>
          <ul>
          <li>Změny právních předpisů.</li>
          <li>Změny poskytovaných služeb.</li>
          <li>Změny používaných technologií.</li>
          <li>Změny způsobu nebo rozsahu zpracování osobních údajů.</li>
          <li>Změny poskytovatelů externích služeb.</li>
          </ul>
          <p>Aktuální znění zásad ochrany osobních údajů je dostupné na webových stránkách www.pmservis.eu.</p>
          <p>Tyto zásady ochrany osobních údajů nabývají účinnosti dne 1. ledna 2027.</p>
          </section>
          <hr className="border-border" />
          <p>IČO: 04325923</p>
          <p>www.pmservis.eu</p>
          <p>© 2027 PM-servis</p>
      </div>
    </LegalPage>
  );
}
