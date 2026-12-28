import Link from "next/link";

export const metadata = {
  title: "Datenschutz | Marcus Hartmann",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main lang="de" className="flex-1 mx-auto max-w-360 px-6 pt-32 pb-24">
      <Link
        href="/"
        lang="en"
        className="inline-flex items-center gap-2 text-sm text-neutral-400
                   hover:text-white transition-colors duration-200 mb-10 group"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
        >
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Back
      </Link>
      <h1 className="font-mono text-2xl font-bold tracking-tight text-white mb-8">
        Datenschutzerklärung
      </h1>
      <div className="text-sm text-neutral-400 space-y-8 max-w-2xl">
        <section className="space-y-2">
          <h2 className="font-medium text-white">1. Verantwortlicher</h2>
          <p>
            Marcus Hartmann
            <br />
            Chodowieckistr. 25
            <br />
            10405 Berlin
            <br />
            E-Mail:{" "}
            <a
              href="mailto:info@marcus-hartmann.net"
              className="text-white underline underline-offset-2 hover:opacity-70 transition-opacity"
            >
              info@marcus-hartmann.net
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">2. Hosting</h2>
          <p>
            Diese Website wird auf einem Server der Hetzner Online GmbH,
            Industriestr.&nbsp;25, 91710 Gunzenhausen, in einem Rechenzentrum in
            Deutschland betrieben. Hetzner stellt dabei nur die
            Server-Infrastruktur bereit; den Server selbst betreibe ich. Mit
            Hetzner besteht ein Vertrag zur Auftragsverarbeitung nach
            Art.&nbsp;28 DSGVO. Beim Aufruf der Website wird deine IP-Adresse
            technisch verarbeitet, damit die Seite an deinen Browser
            ausgeliefert werden kann. Zugriffs-Logfiles werden dabei nicht
            gespeichert. Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f
            DSGVO (berechtigtes Interesse an der Bereitstellung und dem stabilen
            Betrieb der Website). Die Datenschutzhinweise von Hetzner findest du
            unter{" "}
            <a
              href="https://www.hetzner.com/de/legal/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-2 hover:opacity-70 transition-opacity"
            >
              hetzner.com/de/legal/privacy-policy
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">3. Kontaktformular</h2>
          <p>
            Wenn du das Kontaktformular nutzt, werden dein Name, deine
            E-Mail-Adresse und deine Nachricht per verschlüsselter
            HTTPS-Verbindung an den Server dieser Website übermittelt und von
            dort verschlüsselt als E-Mail an mein Postfach weitergeleitet, das
            ebenfalls bei der Hetzner Online GmbH in Deutschland liegt. Die
            Daten werden ausschließlich zur Bearbeitung deiner Anfrage
            verwendet, nicht an Dritte weitergegeben und nach Abschluss der
            Kommunikation gelöscht, sofern keine gesetzlichen
            Aufbewahrungspflichten bestehen. Rechtsgrundlage ist Art.&nbsp;6
            Abs.&nbsp;1 lit.&nbsp;b DSGVO (Vertragsanbahnung) bzw. Art.&nbsp;6
            Abs.&nbsp;1 lit.&nbsp;f DSGVO (berechtigtes Interesse an der
            Beantwortung von Anfragen).
          </p>
          <p>
            Zum Schutz vor Missbrauch wird deine IP-Adresse beim Absenden für
            höchstens 15&nbsp;Minuten im Arbeitsspeicher des Servers
            vorgehalten, um die Anzahl der Nachrichten pro Absender zu
            begrenzen. Sie wird nicht dauerhaft gespeichert und danach
            automatisch verworfen. Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1
            lit.&nbsp;f DSGVO (berechtigtes Interesse an der Abwehr von Spam).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">
            4. Chat-Widget & KI-Verarbeitung
          </h2>
          <p>
            Diese Website enthält ein Chat-Widget, über das du Fragen zu meiner
            Person stellen kannst. Deine Eingaben werden per verschlüsselter
            HTTPS-Verbindung an einen Automatisierungsserver (n8n) übermittelt,
            der auf einem Hetzner-Server in Nürnberg, Deutschland betrieben
            wird. Die Verarbeitung deiner Nachricht erfolgt durch das
            KI-Sprachmodell Mistral (Mistral AI, Frankreich). Es werden keine
            Nachrichten dauerhaft gespeichert; der Gesprächsverlauf wird
            ausschließlich für die Dauer der Sitzung im Arbeitsspeicher
            vorgehalten und anschließend verworfen. Zum Schutz vor Missbrauch
            wird deine IP-Adresse in pseudonymisierter Form (gesalzener
            SHA-256-Hash) zusammen mit einem Nachrichtenzähler gespeichert und
            spätestens nach zwei Stunden automatisch gelöscht; die IP-Adresse
            selbst wird nicht gespeichert. Rechtsgrundlage ist Art.&nbsp;6
            Abs.&nbsp;1 lit.&nbsp;f DSGVO (berechtigtes Interesse an der
            Beantwortung von Anfragen). Die Nutzung des Chat-Widgets ist
            freiwillig.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">5. Cookies & Tracking</h2>
          <p>
            Diese Website verwendet keine Cookies und es werden keine
            Nutzungsprofile erstellt.
          </p>
          <p>
            Zur anonymen Reichweitenmessung nutze ich das Open-Source-Tool
            Umami, das ich selbst auf einem Server bei der Hetzner Online GmbH
            in Deutschland betreibe. Umami setzt keine Cookies und speichert
            keine IP-Adressen. Erfasst werden nur aggregierte Daten wie
            aufgerufene Seite, Referrer, Browser, Betriebssystem, Gerätetyp und
            Land. Zur Zählung eindeutiger Besuche wird ein täglich wechselnder,
            gesalzener Hash gebildet, der keinen Rückschluss auf deine Person
            zulässt. Die Daten werden nicht an Dritte weitergegeben.
            Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO
            (berechtigtes Interesse an der Analyse der Reichweite meiner
            Website). Die erfassten Daten werden nach spätestens zwei Jahren
            gelöscht.
          </p>
          <p>
            Es werden keine Informationen auf deinem Endgerät gespeichert. Das
            Tracking-Script prüft lediglich, ob du die Messung deaktiviert hast.
            Du kannst der Reichweitenmessung jederzeit widersprechen, indem du
            in deinem Browser die Einstellung „Do Not Track“ aktivierst. Dann
            werden deine Besuche nicht erfasst. Alternativ verhindern gängige
            Content-Blocker das Laden des Scripts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">6. Schriftarten</h2>
          <p>
            Diese Website verwendet die Schriftart „Geist“ von Vercel. Die
            Schriftdateien werden beim Build-Prozess heruntergeladen und auf dem
            eigenen Server ausgeliefert. Für die Schriftarten findet keine
            Verbindung zu externen Servern statt.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">7. Externe Links</h2>
          <p>
            Diese Website enthält Links zu externen Diensten (GitHub, LinkedIn).
            Sobald du diese Links aufrufst, gelten die Datenschutzbestimmungen
            der jeweiligen Anbieter.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium text-white">8. Deine Rechte</h2>
          <p>
            Du hast nach der DSGVO das Recht auf Auskunft (Art.&nbsp;15),
            Berichtigung (Art.&nbsp;16), Löschung (Art.&nbsp;17), Einschränkung
            der Verarbeitung (Art.&nbsp;18), Datenübertragbarkeit (Art.&nbsp;20)
            sowie Widerspruch (Art.&nbsp;21). Zur Ausübung deiner Rechte wende
            dich an{" "}
            <a
              href="mailto:info@marcus-hartmann.net"
              className="text-white underline underline-offset-2 hover:opacity-70 transition-opacity"
            >
              info@marcus-hartmann.net
            </a>
            . Außerdem steht dir ein Beschwerderecht bei der zuständigen
            Datenschutzaufsichtsbehörde zu.
          </p>
        </section>
      </div>
    </main>
  );
}
