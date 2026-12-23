import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/site";

const description = "Informace k poptávkám a sjednání služeb PM-servis Eva Morávková.";

export const Route = createFileRoute("/obchodni-podminky")({
  head: () => ({ meta: [
    { title: "Obchodní podmínky — PM-servis" },
    { name: "description", content: description },
    { property: "og:title", content: "Obchodní podmínky — PM-servis" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Obchodní podmínky" description={description}>
      <section>
        <h2>1. Poskytovatel služeb</h2>
        <p>{company.name}<br />{company.address}<br />E-mail: <a href={`mailto:${company.email}`}>{company.email}</a><br />Telefon: <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a></p>
        <p>Úplné identifikační údaje podnikatele, zejména IČO a údaje o zápisu do příslušného rejstříku, budou doplněny po potvrzení provozovatelem.</p>
      </section>
      <section>
        <h2>2. Poptávka služeb</h2>
        <p>Na webu lze zaslat nezávaznou poptávku autobusové dopravy, technické správy a údržby nemovitostí nebo pronájmu pojízdného hliníkového lešení. Samotné odeslání formuláře není objednávkou ani uzavřením smlouvy.</p>
        <p>Pro zpracování nabídky uveďte požadovanou službu, termín, rozsah a kontaktní údaje. U dopravy doplňte zejména trasu a počet cestujících.</p>
      </section>
      <section>
        <h2>3. Nabídka a sjednání služby</h2>
        <p>Konkrétní rozsah služby, dostupnost, cena a způsob potvrzení objednávky se řeší individuálně s poskytovatelem. Před sjednáním služby si nechte potvrdit všechny náležitosti nabídky.</p>
        <p>Přesná pravidla uzavření smlouvy, platnosti nabídky a změn objednávky budou doplněna podle schválených podmínek poskytovatele.</p>
      </section>
      <section>
        <h2>4. Cena, platba a zrušení objednávky</h2>
        <p>Pro konkrétní zakázku si vyžádejte konečnou kalkulaci včetně případných souvisejících nákladů. Platební podmínky, zálohy, splatnost a pravidla zrušení objednávky musí být uvedeny v nabídce nebo smlouvě.</p>
        <p>Tento návrh neurčuje storno poplatky ani platební lhůty; jejich znění čeká na potvrzení provozovatelem.</p>
      </section>
      <section>
        <h2>5. Dotazy a reklamace</h2>
        <p>Dotazy nebo výhrady k poskytnuté službě směřujte na <a href={`mailto:${company.email}`}>{company.email}</a>. Uveďte své kontaktní údaje, identifikaci zakázky a popis situace.</p>
        <p>Podrobná pravidla reklamací, odpovědnosti a informace o řešení spotřebitelských sporů budou doplněny v konečném znění. Zákonná práva zákazníka tím nejsou dotčena.</p>
      </section>
      <section>
        <h2>6. Osobní údaje</h2>
        <p>Informace o zpracování údajů při používání webu a odeslání poptávky najdete na stránce <Link to="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link>.</p>
      </section>
    </LegalPage>
  );
}