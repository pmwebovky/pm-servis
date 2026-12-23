import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/site";

const description = "Jak web PM-servis zachází s kontaktními údaji, poptávkami a statistikami návštěvnosti.";

export const Route = createFileRoute("/ochrana-osobnich-udaju")({
  head: () => ({ meta: [
    { title: "Ochrana osobních údajů — PM-servis" },
    { name: "description", content: description },
    { property: "og:title", content: "Ochrana osobních údajů — PM-servis" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Ochrana osobních údajů" description={description}>
      <section>
        <h2>1. Kdo zpracování zajišťuje</h2>
        <p>Provozovatelem webu je {company.name}, {company.address}. S dotazy nebo žádostmi týkajícími se údajů se obraťte na <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        <p>Úplné identifikační údaje správce budou doplněny po potvrzení provozovatelem.</p>
      </section>
      <section>
        <h2>2. Kontaktní formulář a poptávky</h2>
        <p>Formulář zpracovává vaše jméno, e-mail, případně telefon, vybranou službu a text zprávy. Údaje slouží k vyřízení poptávky a komunikaci o požadované službě. Do zprávy nevkládejte citlivé údaje ani údaje dalších osob, které nejsou pro poptávku potřebné.</p>
        <p>Po odeslání se obsah poptávky předává do firemního kanálu na službě Discord. Dostává jej poskytovatel této služby a mohou jej číst osoby s přístupem do daného kanálu. Pravidla služby popisují <a href="https://discord.com/privacy/" target="_blank" rel="noreferrer">zásady ochrany soukromí Discordu</a> a <a href="https://support.discord.com/hc/en-us/articles/5431812448791-How-long-Discord-keeps-your-information" target="_blank" rel="noreferrer">informace o uchovávání údajů</a>.</p>
        <p>Pro jednání o smlouvě na vaši žádost je právním základem čl. 6 odst. 1 písm. b) GDPR. U jiných dotazů musí provozovatel potvrdit příslušný právní základ. Konkrétní dobu uchovávání poptávek, pravidla mazání a okruh oprávněných osob provozovatel dosud nepotvrdil; tyto informace budou doplněny do konečného znění.</p>
      </section>
      <section>
        <h2>3. Statistiky návštěvnosti</h2>
        <p>Na zveřejněném webu používáme statistiky Lovable. Zaznamenáváme kliknutí a další akce každého návštěvníka, pokud jeho prohlížeč nevysílá signál Global Privacy Control.</p>
        <p>Základní statistiky návštěv počítáme u každého návštěvníka: navštívené stránky, čas na stránce, rychlost načítání a chyby. Nepoužívá to cookies a neidentifikuje vás.</p>
        <p>Statistiky zahrnují navštívené stránky, odkud návštěvníci přišli, jejich zemi, prohlížeč, operační systém a typ zařízení, dobu návštěvy, rychlost načítání, chyby a kliknutí na tlačítka a odkazy. Podrobná data se uchovávají 90 dní a denní souhrny jeden rok.</p>
        <p>Analytika Lovable nepoužívá cookies, nic neukládá do zařízení návštěvníka, neuchovává IP adresy a neidentifikuje návštěvníky. Lovable pro nás tato data shromažďuje. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Zásady ochrany soukromí Lovable</a> vysvětlují, jak s nimi nakládá.</p>
      </section>
      <section>
        <h2>4. Hosting a nezbytná cookie</h2>
        <p>Náš poskytovatel hostingu nastavuje jednu nezbytnou cookie. Zajišťuje, aby každá načtená stránka pocházela ze stejné verze webu. Neobsahuje žádné informace o vás a vyprší nejpozději do 7 dnů.</p>
      </section>
      <section>
        <h2>5. Překlad, písmo a vlajky</h2>
        <p>Web načítá překladač Google Translate a písmo Google Fonts ze serverů Google. Při překladu se obsah stránky zpracovává prostřednictvím Google. Vybraný jazyk web ukládá do cookie s platností jednoho roku. Služby Google mohou používat vlastní cookies podle svých pravidel; další informace najdete v <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">zásadách ochrany soukromí Google</a> a <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noreferrer">informacích o cookies Google</a>.</p>
        <p>Obrázky vlajek se načítají ze služby FlagCDN. Při načítání externích souborů obdrží jejich poskytovatel technické údaje potřebné k doručení, například IP adresu a informace o prohlížeči. Konkrétní pravidla uchovávání těchto požadavků službou FlagCDN zatím nebyla ověřena.</p>
      </section>
      <section>
        <h2>6. E-mail a WhatsApp</h2>
        <p>E-mailové odkazy otevírají váš poštovní program. Pokud zprávu odešlete, obdrží ji zvolený adresát a zpracují ji poskytovatelé e-mailu. Odkaz na WhatsApp na stránce Kariéra otevře externí službu; obsah komunikace pak zpracovává také její poskytovatel podle vlastních pravidel.</p>
      </section>
      <section>
        <h2>7. Vaše práva</h2>
        <p>Za podmínek GDPR můžete žádat o přístup k osobním údajům, jejich opravu, výmaz, omezení zpracování a přenositelnost a případně vznést námitku. Žádost zašlete na <a href={`mailto:${company.email}`}>{company.email}</a>. Máte také právo podat stížnost u <a href="https://uoou.gov.cz" target="_blank" rel="noreferrer">Úřadu pro ochranu osobních údajů</a>.</p>
        <p>Konečné znění musí provozovatel ověřit také s ohledem na příjemce údajů a případná předávání mimo Evropský hospodářský prostor.</p>
      </section>
    </LegalPage>
  );
}