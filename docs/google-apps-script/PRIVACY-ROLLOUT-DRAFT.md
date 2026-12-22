# Teilnahmeformular – Datenschutz-/Release-Entwurf (nicht live)

Stand: 22.12.2026. **Erst nach Prüfung und Freigabe veröffentlichen.** Die Website nutzt bis dahin das bestehende 123FormBuilder-Formular. GitHub-Entwurfszweig enthält einen öffentlich erreichbaren, ausschließlich synthetische Testfälle akzeptierenden Apps-Script-Endpunkt. Keine echten personenbezogenen Teilnahmedaten in Testbetrieb eingeben.

## Vor Veröffentlichung zu bestätigen

- Google: passender Geschäftstarif, Vertragspartei, Art. 28-AVV/CDPA einschließlich Apps Script, Drive und Versanddienst; Drittlandtransfermechanismus und Dokumentation; kein pauschaler Ausschluss bei vorhandenen Dateien. Anfrage an Google vom 22.12. läuft. Keine Tarifänderung oder Datenmigration ohne Entscheidung.
- Cloudflare: kostenloser Turnstile-Schlüssel (Managed, nur Elements-Hostnamen, Pre-Clearance aus); vertragliche Rolle, AVV und Drittlandmechanismus dokumentieren. Secret ausschließlich in Script Properties. Keine DNS- oder CDN-Umstellung erforderlich.
- Zugriff auf Archiv und Team-Mailbox nur befugte Personen, Zwei-Faktor-Authentifizierung, keine öffentliche Freigabe. Die organisatorische Berechtigung aller Empfänger regelmäßig prüfen; ein verifizierter Archiv-Ordner ist keine Berechtigung für alle anderen EOS-Daten.
- Löschkonzept: Teilnahmeerklärung und E-Mail-Kopie koordinieren. Vorschlag regulär bis Ende des dritten Kalenderjahres nach letzter relevanter Teilnahme soweit zur Anspruchsabwehr erforderlich; bei Unfall, Streit oder anderen konkret belegten Ansprüchen gesondert notwendige Dauer und Sperrung prüfen. Gesetzliche Fristen, insbesondere §§ 195, 199 BGB, nicht pauschal als Speicherpflicht behandeln. Herkunft/Empfehlung nur auswerten, solange für Herkunftsanalyse und Prämienzuordnung nötig; personenbezogene Auswertung separat begrenzen. Vor Festlegung fachlich prüfen und in Verzeichnis der Verarbeitungstätigkeiten dokumentieren.
- Gesundheitsdaten werden nicht als eigene Formularfelder abgefragt; keine medizinischen Freitextdaten erbitten. Bei Kindern: Vertretungsberechtigte Person unterschreibt vor Ort.

## Vorgeschlagener Ersatz der 123FormBuilder-Abschnitte in /datenschutz

**Digitale Teilnahmeerklärung / Haftungshinweise**

Zur Dokumentation der Teilnahme am Training stellen wir ein direkt auf unserer Website eingebundenes Formular bereit. Verarbeitet werden Vor- und Nachname, Geburtsdatum, Kontakt- und Adressdaten, Standort und Sportart, Bestätigungen, Unterschrift sowie Datum, Uhrzeit und Vorgangskennung. Bei Minderjährigen werden zusätzlich Name und Bestätigung der gesetzlich vertretungsberechtigten Person verarbeitet. Angaben dazu, wie Sie von uns erfahren haben bzw. wer Sie geworben hat, können Sie freiwillig machen (Auswahl „Keine Angabe“ möglich).

Wir verwenden die Daten zur Organisation und Dokumentation der Teilnahme, zur Überprüfung der Teilnahmevoraussetzungen und zur Geltendmachung, Ausübung oder Abwehr von Rechtsansprüchen. Rechtsgrundlagen sind, soweit einschlägig, Art. 6 Abs. 1 lit. b und lit. f DSGVO. Auswertungen zur Herkunft und Zuordnung möglicher Empfehlungsprämien stützen sich auf unser berechtigtes Interesse an Organisation und Verbesserung unseres Angebots (Art. 6 Abs. 1 lit. f DSGVO; freiwillige Angaben).

Die Formularangaben werden über eine serverseitige Schnittstelle verarbeitet, in eine PDF-Datei umgewandelt und in einem zugriffsbeschränkten geschäftlichen Google-Drive-Ordner gespeichert. Das zuständige Team erhält die Erklärung per E-Mail. Empfänger sind ausschließlich die für die Abwicklung und Dokumentation berechtigten Personen sowie unsere beauftragten IT-Dienstleister.

[Ergänzung nach vertraglicher Prüfung: konkret Google-Vertragspartei und Anschrift, AVV, Drittlandübermittlungsgrundlage, Link zum maßgeblichen Datenschutz-/Sicherheitsdokument sowie bestätigte Speicherdauer bzw. Kriterien.]

**Schutz vor automatisierten Eingaben**

Zur Abwehr von Spam und automatisierten Eingaben verwenden wir auf der Formularseite Cloudflare Turnstile (Cloudflare, Inc.). Bei der Sicherheitsprüfung werden technische Signale wie IP-Adresse, Browserinformationen, Ursprung der Website und technische Verbindungsmerkmale verarbeitet. Als Schutzdienst dient die Prüfung der Sicherheit und Funktionsfähigkeit des Formulars; die eigentlichen Formularfelder und Unterschrift werden nicht an Turnstile gesendet. Rechtsgrundlage nach Prüfung: Art. 6 Abs. 1 lit. f DSGVO, für technisch unbedingt erforderliche Endgerätezugriffe ggf. § 25 Abs. 2 Nr. 2 TDDDG. Die Einordnung ist anhand der tatsächlich eingesetzten Konfiguration und Verhältnismäßigkeit zu bestätigen. Weitere Informationen: https://www.cloudflare.com/de-de/turnstile-privacy-policy/.

[Ergänzung nach vertraglicher Prüfung: Anbieterrolle, Übermittlungsgrundlage und Datenschutzvertrag.] Falls eine digitale Teilnahmeerklärung nicht möglich ist, kann das Team vor Ort helfen.

## Weitere Website-Textänderungen bei Freigabe

- Allgemeiner Abschnitt Datenerfassung: 123FormBuilder als aktuelles Haftungsformular durch „unser direkt eingebundenes Formular für Teilnahmeerklärungen“ ersetzen.
- Cookie-Hinweis: MATOOL externe Inhalte unverändert, aber 123FormBuilder im Hinweis entfernen; technisch nötige Sicherheitsprüfung des Teilnahmeformulars getrennt erläutern (nach tatsächlicher Prüfung).
- Prüfen, ob ein früher eingesetzter Dienst weiterhin Daten archiviert. Historische Verarbeitung nicht als aktuelle Einbindung darstellen.
- Freigegebene Datenschutzhinweise mit gleichem Release wie Formular veröffentlichen. Kein heimlicher Wechsel der rechtlichen Grundlage oder der Speicherfristen.

Quellen:
https://eur-lex.europa.eu/eli/reg/2016/679/oj
https://www.gesetze-im-internet.de/bgb/__195.html
https://www.gesetze-im-internet.de/bgb/__199.html
https://workspace.google.com/terms/user_features/
https://support.google.com/policies/answer/9581826
https://developers.cloudflare.com/turnstile/reference/turnstile-privacy-addendum/
