var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key2, value) => key2 in obj ? __defProp(obj, key2, { enumerable: true, configurable: true, writable: true, value }) : obj[key2] = value;
var __publicField = (obj, key2, value) => __defNormalProp(obj, typeof key2 !== "symbol" ? key2 + "" : key2, value);
var _a2;
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
const halten = /* @__PURE__ */ new Map();
let unten = false, benutzt = false;
const strgUnten = () => unten;
const strgWurdeBenutzt = () => benutzt;
function strgHalten(id, druecken, los, frei2 = false) {
  benutzt = true;
  if (halten.has(id)) return true;
  if (halten.size >= 2 && !frei2) return false;
  halten.set(id, los);
  druecken();
  return true;
}
function strgLos() {
  const alle2 = [...halten.values()];
  halten.clear();
  for (const los of alle2) los();
}
const PFEILE = ["up", "down", "left", "right"];
function strgTaste(f2, k2) {
  return strgHalten(`fst:${k2}`, () => f2.press(k2), () => f2.release(k2), [...f2.down, k2].every((x) => PFEILE.includes(x)));
}
if (typeof addEventListener === "function") {
  addEventListener("keydown", (e) => {
    if (e.key === "Control" && !e.repeat) {
      unten = true;
      benutzt = false;
    }
  });
  addEventListener("keyup", (e) => {
    if (e.key === "Control") {
      unten = false;
      strgLos();
    }
  });
  addEventListener("pointerdown", (e) => {
    unten = e.ctrlKey;
    if (!e.ctrlKey) strgLos();
  }, true);
  addEventListener("blur", () => {
    unten = false;
    strgLos();
  });
}
const N = 6;
const floorY = (k2) => 1.1 + 3 * k2;
const PUFFER_UNTEN = floorY(0) - 0.265, PUFFER_OBEN = floorY(N - 1) + 0.14;
const SEIL_BILD = 0.5;
const seilVersatz = (strang, carY, l) => [0, -carY, -2 * carY, -l][strang] / SEIL_BILD;
const sideOf = (k2) => k2 % 2 === 0 ? "B" : "A";
function kette$2() {
  const g = (bmk, name2, ort, blatt, zweck, extra = {}) => ({ bmk, name: name2, ort, blatt, zweck, closed: true, ...extra });
  return [
    g("F4.1", "Sicherung Sicherheitskreis B2A", "Schaltschrank", "Blatt 16", "Schützt den 230-V-Sicherheitskreis gegen Kurz- und Erdschluss."),
    g("S77", "NOT-STOP Schachtgrube", "Grube", "Blatt 16", "Erster Kontakt im Sicherheitskreis. Wird vor dem Betreten der Grube gedrückt."),
    g("S21", "Rückholsteuerung (Umschaltkontakt)", "Schaltschrank", "Blatt 16", "Schaltet zwischen Normal- und Rückholbetrieb um."),
    g("S15", "Inspektion (Umschaltkontakt)", "Kabinendach", "Blatt 16", "Inspektion hat Vorrang vor Rückholung und Normalbetrieb."),
    g("S9", "Notbremsschalter Inspektion", "Kabinendach", "Blatt 16", "NOT-HALT an der Inspektionssteuerbirne."),
    g("S192", "Arretierung Fahrkorb 1+2", "Fahrkorb", "Blatt 17", "Öffnet, wenn die Schutzraum-Stützen ausgeklappt sind."),
    g("S77.5", "NOT-STOP Fahrkorbdach", "Kabinendach", "Blatt 17", "Wird vor dem Betreten des Kabinendachs gedrückt."),
    g("S7.1", "Fangschalter Fahrkorb", "Fahrkorb", "Blatt 17", "Öffnet, wenn die Fangvorrichtung eingerückt hat.", { rueck: true }),
    g("S6.1", "Notendschalter oben/unten", "Fahrkorb", "Blatt 17", "Öffnet, wenn die Kabine über eine Endhaltestelle hinausfährt.", { rueck: true, led: "FKNHLT" }),
    g("S3.1", "Geschwindigkeitsbegrenzerschalter", "Schachtkopf", "Blatt 18", "Öffnet bei Übergeschwindigkeit, kurz bevor der Begrenzer die Fangvorrichtung auslöst.", { rueck: true }),
    g("S10.1", "Reglerschlaffseilschalter", "Grube", "Blatt 18", "Überwacht das Spanngewicht des Begrenzerseils."),
    g("S140", "Manuelle Bremslüftung: S141/S140 und K141/K140 (Öffner)", "Tableau", "Blatt 18", "Öffnet bei manueller Bremslüftung, damit nicht gleichzeitig gefahren wird."),
    g("F120", "Überspannungsschutz Meldekontakt", "Schaltschrank", "Blatt 18", "Meldet einen ausgelösten Überspannungsableiter.", { led: "NHLT" }),
    g("TKC", "Drehtür C (werkseitig gebrückt)", "Schaltschrank", "Blatt 19", "Diese Anlage hat keine Tür C, der Eingang ist gebrückt.", { led: "TKC" }),
    g("S120.2", "Fahrkorbtürschalter B", "Fahrkorb Zugang B", "Blatt 19", "Meldet: Kabinentür B ist geschlossen.", { led: "TKB" }),
    g("S120.1", "Fahrkorbtürschalter A", "Fahrkorb Zugang A", "Blatt 19", "Meldet: Kabinentür A ist geschlossen.", { led: "TKA" }),
    g("S130.1", "Sperrmittel A (Schachttüren 01/03/05)", "Schacht", "Blatt 19", "Riegelkontakte aller Schachttüren auf Seite A in Reihe.", { led: "SPA" }),
    g("S130.2", "Sperrmittel B (Schachttüren 00/02/04)", "Schacht", "Blatt 19", "Riegelkontakte aller Schachttüren auf Seite B in Reihe."),
    g("K90.1", "UCM-Testrelais (Kontakt)", "Schaltschrank", "Blatt 19", "Letzter Kontakt im Kreis. Öffnet nur beim UCM-A3-Test und täuscht dann einen offenen Riegel vor. Danach: K14 „SK geschlossen“.", { led: "SPB" })
  ];
}
const LEDS = ["FKNHLT", "NHLT", "TKC", "TKB", "TKA", "SPA", "SPB", "SKZU"];
const FELDER = ["tuer", "buendig", "fz", "bs", "v", "p", "pd"];
const notrufMeldung = (r) => r === "gefiltert" ? "Kein Notruf: Die Kabine steht mit ganz offener Tür in der Haltestelle (Notruffilter, man kann aussteigen)." : r === "tot" ? "Keine Reaktion: Taster oder Sprechstelle ohne Verbindung oder ohne Spannung." : r === "laeuft" ? "Der Notruf läuft schon." : "Notruf abgesetzt: Das gelbe Symbol leuchtet, die Sprechstelle wählt die Notrufzentrale …";
const zentraleText = (von) => von === "dach" || von === "grube" ? `Alhamdan Notrufzentrale, guten Tag. Wir sehen einen Notruf ${von === "dach" ? "vom Fahrkorbdach" : "aus der Schachtgrube"}, Aufzug Alhamdan-Haus. Ist das ein Probenotruf? Danke, die Prüfung ist eingetragen.` : "Alhamdan Notrufzentrale, guten Tag. Wir haben Ihren Notruf erhalten. Bitte bleiben Sie ruhig in der Kabine, ein Techniker ist unterwegs.";
const _Sim = class _Sim {
  constructor() {
    __publicField(this, "t", 0);
    __publicField(this, "q1", true);
    // Hauptschalter
    __publicField(this, "f21", true);
    // Sicherung Fahrkorblicht (eigene Einspeisung, bleibt bei Q1 AUS an!)
    __publicField(this, "s21", false);
    // Rückholsteuerung EIN
    __publicField(this, "insp", false);
    // Inspektion EIN (Kabinendach)
    __publicField(this, "held", null);
    // AUF/AB bei Inspektion oder Rückholung
    __publicField(this, "chain", kette$2());
    __publicField(this, "bridges", []);
    // Abgezogene oder umgesteckte Adern im Schrank (adern.ts rechnet das aus)
    __publicField(this, "offen", /* @__PURE__ */ new Set());
    // Sicherheitskreis an diesem Messpunkt unterbrochen
    __publicField(this, "drahtBr", []);
    // umgesteckte Ader verbindet zwei Messpunkte
    __publicField(this, "ab", /* @__PURE__ */ new Set());
    // unterbrochene Netze (Netzliste circuits.ts)
    __publicField(this, "gezogen", /* @__PURE__ */ new Set());
    // 2D: in Kasten oder Notruf abgezogene Adern, '<Ansicht>:<Netz oder NR.…>'
    __publicField(this, "adernLos", 0);
    // Aderenden, die nicht mehr an ihrem Platz stecken
    __publicField(this, "carY", floorY(2));
    __publicField(this, "v", 0);
    __publicField(this, "carDoor", { A: 0, B: 0 });
    __publicField(this, "doors", Array.from({ length: N }, () => ({ open: 0, manual: false, holdT: 0, riegel: 0 })));
    __publicField(this, "calls", /* @__PURE__ */ new Set());
    __publicField(this, "playerCalls", /* @__PURE__ */ new Set());
    __publicField(this, "playerTrips", 0);
    __publicField(this, "phase", "idle");
    __publicField(this, "phaseT", 0);
    __publicField(this, "target", -1);
    __publicField(this, "log", []);
    __publicField(this, "doorBlocked", () => false);
    // FST-Bedienung (Kurzanleitung): Außensteuerung, Testmenü, Anzeige
    __publicField(this, "innen", /* @__PURE__ */ new Set());
    // davon Innenrufe (Fahrkorbtableau, FST-Tasten)
    __publicField(this, "aussenAus", false);
    // ◄: Außensteuerung AUS, Zeile D zeigt 'x'
    __publicField(this, "tuerGesperrt", false);
    // Testmenü: Fahrkorbtür gesperrt, Anzeige >AX<
    __publicField(this, "testfahrt", false);
    // Testmenü: Testfahrt, Innenruf mit ▲/▼ wählen, Enter setzt ihn
    __publicField(this, "testZiel", 0);
    __publicField(this, "autoTest", false);
    // Testmenü: Auto Testfahrt, setzt fortwährend Innenrufe
    __publicField(this, "service", false);
    // Testmenü: Service Mode, Störungen werden nicht nach außen gemeldet
    __publicField(this, "blockiert", null);
    // Störabschaltung, nur „Stoerungs Reset“ hebt sie auf
    __publicField(this, "endTest", 0);
    // Endschalter-Test: +1 oben, -1 unten
    __publicField(this, "vmon", 0);
    // V-Mon.-Test (Enter gehalten): +1 oben, -1 unten
    __publicField(this, "fangAuto", false);
    // FangTest-Automatik (Enter gehalten): Abwärtsfahrt, GB löst bei Nenngeschwindigkeit
    __publicField(this, "puffer", 0);
    // Puffertest (Enter gehalten): +1 oben, -1 unten
    __publicField(this, "ucmTest", 0);
    // diese Störung bleibt auch nach AUS/EIN, nur „UCM-A3 Fehler Reset“ hebt sie auf
    __publicField(this, "fangY", null);
    // Fang eingerückt bei dieser Höhe: nur Aufwärtsfahren (Rückholung) löst ihn
    __publicField(this, "lsuT", 0);
    // LSU-Test: Laufzeitüberwachung spricht nach dieser Zeit an
    __publicField(this, "bootT", 0);
    // FST startet neu (Hauptschalter EIN, Steuerungs-Reset)
    __publicField(this, "fz", 160207);
    // Fahrtenzähler (Stand auf dem Foto der Anlage)
    __publicField(this, "bs", 2140);
    // Betriebsstunden
    __publicField(this, "cLinks", "tuer");
    // Zeile C links
    __publicField(this, "cRechts", "fz");
    // Zeile C rechts (an der echten Anlage FZ=)
    __publicField(this, "diag", false);
    // Shift+◄+►: Diagnosemeldung in Zeile C
    __publicField(this, "onWas", true);
    __publicField(this, "lightWas", true);
    __publicField(this, "autoT", 0);
    // Einspeisung, USV und Notbetrieb (Blatt 7, 8, 11)
    __publicField(this, "netz", true);
    // Zuleitung aus dem Gebäude (false = Netzausfall)
    /** Leitungsschutz ohne eigenes Feld (F21 = f21, F4.1 = Glied im Sicherheitskreis) */
    __publicField(this, "sich", { F1: true, F4: true, F5: true, F9: true, "F1000.1": true, F1001: true, F1002: true });
    __publicField(this, "usvAn", true);
    // USV eingeschaltet (Taster EIN/AUS an der USV)
    __publicField(this, "akku", 1);
    // Ladezustand USV-Akku 0…1 (Evakuierungs-USV an -X35)
    __publicField(this, "akku2", 1);
    // Notbetrieb-USV an -X70, wird hinter Q1 geladen und speist nur S1000/K1000
    __publicField(this, "s1000", false);
    // Notbetrieb EIN (Tableau)
    __publicField(this, "s140", false);
    __publicField(this, "s141", false);
    // Bremslüfttaster A/B gehalten
    __publicField(this, "s143", false);
    // Taster Bremsprüfung gehalten: 230 V direkt an beide Gleichrichter
    __publicField(this, "k72", true);
    // Schachtlicht (Stromstoßrelais K72)
    /** Automatische Evakuierung bei Netzausfall: fährt mit USV-Strom in die nächste Etage und öffnet */
    __publicField(this, "evak", "aus");
    __publicField(this, "evakZiel", -1);
    __publicField(this, "evakT", 0);
    // Zeit seit Beginn der Evakuierung (ab Stillstand)
    __publicField(this, "fahrT", 0);
    // Zeit seit Fahrtbeginn: erst Schütze und Bremse, dann Anfahren
    __publicField(this, "haltT", 0);
    // Zeit am Ziel: Drehzahl 0 halten, dann fällt die Bremse ein
    __publicField(this, "soll", 0);
    __publicField(this, "sollV", 0);
    __publicField(this, "spur", []);
    // unverrundetes Fahrprofil (Rampe 0,5 m/s²) und seine letzte Sekunde als [Dauer, Höhe am Ende]
    __publicField(this, "last", 0);
    // Beladung, Anteil der Nennlast (Gegengewicht = Kabine + halbe Nennlast)
    __publicField(this, "lastAlt", 0);
    // Beladung im letzten Schritt: Änderungen dehnen die Seile
    __publicField(this, "nachstellen", false);
    // Nachstellfahrt auf Bündig läuft (auch mit offener Tür)
    __publicField(this, "nachT", 0);
    __publicField(this, "y101T", 0);
    // Fernauslösemagnet Y101 angesteuert (Restzeit, für die Anzeige)
    __publicField(this, "tripT", -1);
    // Zeit der letzten eigenen Probefahrt (Prüfungen)
    // Störungszustände
    __publicField(this, "lgDirty", null);
    // S02 Lichtgitter verschmutzt
    __publicField(this, "lgTested", false);
    // Lichtgitter nach der Reparatur mit der Hand getestet
    __publicField(this, "jam", null);
    // S03 Fremdkörper in der Schwelle (Etage)
    /** Türstopper in der Schiene des schnellen Türblatts: 'links' (an den offenen Blättern) hält die Tür offen, 'rechts' (an der Schließkante) lässt 5 cm Spalt,
     *  Mitte (nur Etage 00, von der Grube aus hinter das Blatt) lässt die Tür nicht mehr weiter aufgehen */
    __publicField(this, "stopper", Array.from({ length: N }, () => /* @__PURE__ */ new Set()));
    /** Aufkleber „Aufzug außer Betrieb“ am Außenruf je Etage: an allen Etagen, dann ruft niemand mehr */
    __publicField(this, "aufkleber", Array(N).fill(false));
    __publicField(this, "lockBad", null);
    // S05 Sperrmittel verschmutzt (Etage)
    __publicField(this, "tkbBad", false);
    // S06 Fahrkorbtürkontakt B defekt
    __publicField(this, "lampBad", false);
    // S04 Fahrkorbleuchte defekt
    __publicField(this, "unnoetig", 0);
    // Teile ohne Grund getauscht
    // Notrufsystem (Blatt 22/23): Gateway B60 links neben dem Schrank an der Steckdose X600 (hinter F9, bleibt bei Q1 AUS an), Sprechstelle B60 auf dem Fahrkorbdach
    __publicField(this, "gsm", { stecker: true, akkuDran: true, akku: 1, akkuAlt: false, antenne: true, simKarte: true, an: 60 });
    // an: Sekunden seit dem Einschalten (Einbuchen dauert 20 s)
    __publicField(this, "nrtAkkuAlt", false);
    // Puffer-Akku der Sprechstelle verbraucht
    __publicField(this, "notruf", { phase: "aus", t: 0, versuch: 0, von: "" });
    __publicField(this, "fernAus", false);
    // Alarmkontakt des Gateways offen (FST 1.9 als Öffner): Fernabschaltung
    __publicField(this, "gsmAlarmT", 0);
    // so lange ist der Alarmkontakt schon offen
    __publicField(this, "filterT", -1);
    // Zeit des letzten Notrufs, den der Filter zurückgehalten hat (Prüfung P6)
    __publicField(this, "gespraeche", 0);
    // Sprechverbindungen zur Notrufzentrale
    __publicField(this, "nhltWas", true);
    __publicField(this, "tryT", 0);
    __publicField(this, "reversals", 0);
    __publicField(this, "handKabine", -1);
  }
  // Öffnung am Stopper; rechts 5 cm sichtbarer Spalt (das Blatt läuft 1 cm hinter die Zarge)
  /** so weit geht die Tür mindestens offen (Stopper links oder rechts) */
  halt(k2) {
    const s = this.stopper[k2];
    return s.has("links") ? _Sim.STOPPER.links : s.has("rechts") ? _Sim.STOPPER.rechts : 0;
  }
  /** so weit geht die Tür höchstens auf (Stopper hinter dem Blatt) */
  sperre(k2) {
    return this.stopper[k2].has("mitte") ? _Sim.STOPPER.mitte : 1;
  }
  stopperFrei() {
    return _Sim.STOPPER.anzahl - this.stopper.reduce((n, s) => n + s.size, 0);
  }
  /** Platz frei und Tür so weit offen, dass der Stopper dort in die Schiene passt */
  stopperPasst(k2, p) {
    const o = this.doors[k2].open;
    return !this.stopper[k2].has(p) && (p === "links" ? o >= _Sim.STOPPER.links - 1e-3 : p === "rechts" ? o >= 0.2 : k2 === 0 && o <= _Sim.STOPPER.mitte + 2e-3);
  }
  idx(bmk) {
    return this.chain.findIndex((g) => g.bmk === bmk);
  }
  glied(bmk) {
    return this.chain[this.idx(bmk)];
  }
  /** Messpunkt-Name: 0 = vor F4.1, i+1 = nach Glied i */
  pointName(p) {
    return p === 0 ? "L1a (vor F4.1)" : `nach ${this.chain[p - 1].bmk}`;
  }
  /** keines dieser Netze durch eine abgezogene Ader unterbrochen */
  ok(...n) {
    return !n.some((x) => this.ab.has(x));
  }
  carLight() {
    return this.netz && this.f21 && !this.lampBad && this.ok("LICHT.L", "LICHT.N", "L.F21", "N.F21", "L.K10");
  }
  // eigene Lichtzuleitung (-X5), nicht über F1
  schachtLicht() {
    return this.k72 && this.netz && this.sich.F9 && this.ok("LICHT.L", "LICHT.N", "L.F9", "N.F9", "L.K72");
  }
  /** Fahren möglich: Umrichter, Motor, Geber, Bremse und Verbindung zum Fahrkorb haben ihre Adern */
  antriebOk() {
    return this.ok("L1.FU", "L2.FU", "L3.FU", "MOT.UVW", "SIG.ENC", "L.K1F", "L.XO3", "N.K", "L.K7", "DC.A7.1", "DC.A7.2", "DC.Y1.1", "DC.Y1.2", "GND.Y1.1", "GND.Y1.2", "DC.STO", "DC.STOA", "DC.STOB", "DC.X30", "GND.X30", "SIG.BUS");
  }
  /** Netzspannung hinter der Hauptsicherung F1 */
  netzOk() {
    return this.netz && this.sich.F1 && this.ok("NETZ.L1", "NETZ.L2", "NETZ.L3", "NETZ.N", "L1.F1", "L2.F1", "L3.F1");
  }
  /** USV-Eingang über F1000.1 (hinter Q1, Blatt 8) */
  usvIn() {
    return this.netzOk() && this.q1 && this.sich["F1000.1"] && this.ok("L1.Q1", "L.F1000");
  }
  /** USV liefert Spannung: aus dem Netz oder aus dem Akku */
  usvOut() {
    return this.usvAn && (this.usvIn() || this.akku > 0) && this.ok("USV.L", "N.USV");
  }
  /** Steuerspannung Lo_1: kommt immer über die USV (F1002, Schließer Q1 33/34), auch bei vorhandenem Netz */
  lo() {
    return this.usvOut() && this.sich.F1002 && this.q1 && this.ok("L.F1002", "L.Lo");
  }
  /** K1002 Normalbetrieb: F110 (gespeist aus Lo_1) sieht alle Phasen hinter Q1 */
  k1002() {
    return this.netzOk() && this.lo() && this.ok("L1.Q1", "L2.Q1", "L3.Q1");
  }
  /** K1000.1 Notbetrieb: Umrichter und Steuerung hängen während der Evakuierung an der USV */
  k1000_1() {
    return (this.evak === "fahrt" || this.evak === "tuer") && this.lo() && !this.k1002();
  }
  /** Umrichter hat Spannung: nur dann kann die Steuerung fahren */
  umrichter() {
    return this.k1002() || this.k1000_1();
  }
  /** zweite USV (Notbetrieb, -X70): liefert aus Lo_1 oder aus ihrem Akku */
  usv2Out() {
    return this.usvAn && (this.lo() || this.akku2 > 0) && this.ok("USV2.L", "N.USV2");
  }
  /** K1000 Notbetrieb-Schütz (S1000): nur bei Q1 AUS (Öffner Q1 11/12). Speist die Steuerung und gibt die Bremslüftung frei */
  k1000() {
    return this.s1000 && !this.q1 && this.usv2Out() && this.sich.F1001 && this.ok("L.F1001", "L.Q1N", "L.S1000");
  }
  /** Bremse A/B von Hand gelüftet: K140/K141 angezogen und 230 V am Gleichrichter (über K1000 oder den Prüftaster S143) */
  k140() {
    return this.lueftet("K140", "1");
  }
  k141() {
    return this.lueftet("K141", "2");
  }
  lueftet(k2, y) {
    return this.spule(k2) && (this.k1000() && this.ok("L.K1000") || this.s143) && this.ok("L.K7", `DC.A7.${y}`, `DC.Y1.${y}`, `GND.Y1.${y}`);
  }
  /** Spulen K140/K141 hängen über S140/S141 direkt an L1a */
  spule(k2) {
    return this.on() && (k2 === "K140" ? this.s140 && this.ok("L.S140") : this.s141 && this.ok("L.S141"));
  }
  /** Steuerung versorgt (L1a hinter F4 und Z1): aus Lo_1 oder im Notbetrieb über K1000 */
  on() {
    return (this.lo() || this.k1000()) && this.sich.F4 && this.ok("L.F4V", "N.F4V", "L.F4H", "N.F4H", "L1.F4", "N.F4", "DC.G1", "GND.G1");
  }
  /** Gateway hat Netz: Stecker in X600, Lichteinspeisung über F9 */
  gsmNetz() {
    return this.gsm.stecker && this.netz && this.sich.F9 && this.ok("LICHT.L", "LICHT.N", "L.F9", "N.F9", "NR.netz");
  }
  gsmAkkuOk() {
    return this.gsm.akkuDran && !this.gsm.akkuAlt && this.ok("NR.akku");
  }
  /** Gateway läuft: am Netz oder auf Akku (Tiefentladeschutz bei 9,6 V = akku 0) */
  gsmAn() {
    return this.gsmNetz() || this.gsmAkkuOk() && this.gsm.akku > 0;
  }
  /** im Mobilfunknetz eingebucht */
  gsmBereit() {
    return this.gsmAn() && this.gsm.antenne && this.gsm.simKarte && this.gsm.an >= 20 && this.ok("NR.koax");
  }
  /** Alarmausgang meldet: Notruf nicht möglich oder Akku defekt */
  gsmAlarm() {
    return !this.gsmBereit() || !this.gsmAkkuOk() || !this.ok("NR.alarm");
  }
  /** POWER-LED des Gateways */
  gsmPower() {
    if (!this.gsmAn()) return "aus";
    if (!this.gsmAkkuOk()) return "rot";
    return this.gsmNetz() ? "gruen" : this.gsm.akku > 0.25 ? "gruenBlink" : "rotBlink";
  }
  /** GSM-LED: blinkt beim Einbuchen, blitzt kurz wenn bereit, leuchtet während des Gesprächs */
  gsmLed() {
    return !this.gsmAn() ? "aus" : !this.gsmBereit() ? "blink" : this.notruf.phase === "spricht" ? "an" : "blitz";
  }
  /** Handgriff am Notruf-Gateway (3D und 2D); gibt die Meldung zurück */
  gsmGriff(was) {
    const g = this.gsm;
    if (was === "stecker") {
      g.stecker = !g.stecker;
      return g.stecker ? `Netzstecker gesteckt${this.gsmNetz() ? ": POWER leuchtet grün, der Akku lädt." : ", aber die Steckdose hat keine Spannung (F9 prüfen)."}` : this.gsmAn() ? "Netzstecker gezogen: das Gateway läuft auf Akku (POWER blinkt grün)." : "Netzstecker gezogen: das Gateway ist aus.";
    }
    if (was === "akku") {
      if (g.akkuDran && g.stecker) return "Erst den Netzstecker an der Steckdose X600 ziehen: Akku nur ohne Netz tauschen (Kurzanleitung im Deckel).";
      if (g.akkuDran) {
        g.akkuDran = false;
        return `Akku abgeklemmt: rot und schwarz abgezogen.${this.gsmAn() ? "" : " Das Gateway ist jetzt aus (POWER dunkel)."}`;
      }
      if (!g.akkuAlt && g.akku > 0.3) this.unnoetig++;
      g.akkuAlt = false;
      g.akku = 0.9;
      g.akkuDran = true;
      return "Neuer Akku eingesetzt: rot an +, schwarz an −, mit dem Klettband festgemacht. Jetzt den Netzstecker wieder stecken.";
    }
    const dran = was === "sim" ? g.simKarte = !g.simKarte : g.antenne = !g.antenne;
    if (dran) g.an = Math.min(g.an, 0);
    if (was === "sim") return dran ? "SIM-Karte eingesteckt: das Gateway bucht sich neu ein (GSM blinkt, nach ca. 20 s kurze Blitze)." : "SIM-Karte herausgenommen: kein Notruf mehr möglich!";
    return dran ? "Antenne angeschraubt: das Gateway bucht sich neu ein (ca. 20 s)." : "Antennenkabel abgeschraubt: kein Empfang, GSM blinkt. Nach 30 s öffnet der Alarmkontakt!";
  }
  /** Sprechstelle versorgt: gepufferte 24 V (G2 über das Hängekabel) oder ihr eigener Akku */
  nrtAn() {
    return this.ok("DC.G2") || !this.nrtAkkuAlt;
  }
  /** Notruffilter EN 81-28 (Blatt 23): in Fahrt oder in der Türzone mit ganz offener Tür; bei Inspektion aus */
  notrufGefiltert() {
    return !this.insp && (this.faehrt() || this.inZone() && (this.carDoor.A > 0.99 || this.carDoor.B > 0.99));
  }
  /** Notruftaster betätigt (Kabine über den Filter, Dach und Grube direkt) */
  notrufTaster(von) {
    if (von === "kabine" && this.notruf.phase !== "gespeichert" && this.notrufGefiltert()) {
      this.filterT = this.t;
      return "gefiltert";
    }
    if (!this.nrtAn() || !this.ok(`NR.${von}`)) return "tot";
    if (this.notruf.phase === "wahl" || this.notruf.phase === "spricht") return "laeuft";
    this.notruf = { phase: "wahl", t: this.t, versuch: 1, von };
    this.addLog("Notruf");
    return "wahl";
  }
  /** Fahrkorb bewegt sich */
  faehrt() {
    return Math.abs(this.v) > 1e-3;
  }
  inZone() {
    return Math.abs(this.carY - floorY(this.near())) < 0.2;
  }
  /** Schütze und Relais: true = angezogen (Anzeige grün) */
  schuetze() {
    const sk = this.live()[this.chain.length], gefangen = this.blockiert === _Sim.UCM && this.mode() === "normal" && this.evak === "aus";
    const run = this.on() && this.umrichter() && (this.nachstellen || !!this.ucmTest && this.phase === "run" || sk && !gefangen && (this.phase === "run" || this.faehrt()));
    return {
      K1002: this.k1002(),
      "K1000.1": this.k1000_1(),
      K1000: this.k1000(),
      K140: this.spule("K140"),
      K141: this.spule("K141"),
      K7: run,
      "K7.1": run,
      K1: run,
      K2: run,
      K14: this.on() && sk,
      K200: run,
      K61: this.on() && (!!this.blockiert || !sk),
      "K90.1": !this.glied("K90.1").closed,
      K72: this.schachtLicht()
    };
  }
  /** Glied i leitet. Bei Inspektion und Rückholung liegen die Taster AUF/AB mit im Kreis (Blatt 16): ohne gehaltene Taste ist er offen */
  leitet(i) {
    const g = this.chain[i], taster = g.bmk === "S15" ? this.insp : g.bmk === "S21" && this.s21 && !this.insp;
    return g.closed && (!taster || !!this.held);
  }
  /** Rückholung (nicht bei Inspektion): ein Weg von hinter S77.5 nach hinter S3.1, vorbei an S7.1, S6.1 und S3.1 (Blatt 17) */
  umgehung() {
    return this.s21 && !this.insp;
  }
  /** Spannung je Messpunkt (true = 230 V gegen N). Geschlossene Kontakte leiten in beide Richtungen. */
  live(withBridges = true) {
    const n = this.chain.length, L = new Array(n + 1).fill(false);
    L[0] = this.on();
    const u = this.umgehung() ? [[this.idx("S77.5") + 1, this.idx("S3.1") + 1]] : [];
    for (let changed = true; changed; ) {
      changed = false;
      for (let i = 0; i < n; i++) if (L[i] !== L[i + 1] && !this.offen.has(i) && this.leitet(i)) {
        L[i] = L[i + 1] = true;
        changed = true;
      }
      for (const [a, b] of withBridges ? [...u, ...this.bridges, ...this.drahtBr] : u) if (L[a] !== L[b]) {
        L[a] = L[b] = true;
        changed = true;
      }
    }
    if (this.offen.has(n)) L[n] = false;
    return L;
  }
  ledState() {
    const L = this.live(), out = {};
    this.chain.forEach((g, i) => {
      if (g.led) out[g.led] = L[i + 1];
    });
    out.SKZU = L[this.chain.length];
    return out;
  }
  atFloor() {
    for (let k2 = 0; k2 < N; k2++) if (Math.abs(this.carY - floorY(k2)) < 0.035) return k2;
    return -1;
  }
  mode() {
    return this.insp ? "insp" : this.s21 ? "rueck" : "normal";
  }
  /** Nächstgelegene Haltestelle (für Anzeige und Fehlerliste) */
  near() {
    return Math.max(0, Math.min(N - 1, Math.round((this.carY - floorY(0)) / 3)));
  }
  /** Rufe gesperrt: Nothalt, Sonderbetrieb, Störabschaltung, Fernabschaltung (Kabinenlicht aus).
   *  Außenrufe zusätzlich bei Außensteuerung AUS. */
  gesperrt(innen = false) {
    return !this.on() || !this.umrichter() || this.evak !== "aus" || this.bootT > 0 || this.mode() !== "normal" || !!this.blockiert || !!this.ucmTest || !this.live()[this.idx("F120") + 1] || !this.carLight() || this.fernAus || !innen && this.aussenAus;
  }
  /** Ruf setzen. innen = Innenruf (Fahrkorbtableau oder FST-Taste), sonst Außenruf. */
  call(k2, byPlayer = false, innen = false) {
    if (this.gesperrt(innen)) return false;
    this.calls.add(k2);
    if (innen) this.innen.add(k2);
    if (byPlayer) this.playerCalls.add(k2);
    return true;
  }
  /** Türantrieb hat Spannung: F5 hängt an Lo_1, bei Netzausfall also an der USV */
  antrieb() {
    return this.sich.F5 && this.lo() && this.ok("L.F5", "N.X31");
  }
  /** Kabine in der Türzone hinter dieser Schachttür: dann hängt die Schachttür über das Schwert an der Kabinentür */
  hinterTuer(k2) {
    return this.inZone() && this.near() === k2;
  }
  /** Dreikant. Steht die Kabine dahinter und hat der Türantrieb Spannung, hält er beide Türen zu (false).
   *  Ohne Spannung (F5 oder Q1 AUS) gehen Schacht- und Kabinentür von Hand zusammen auf. */
  dreikant(k2) {
    const mit = this.hinterTuer(k2);
    if (mit && this.antrieb() || this.stopper[k2].has("mitte")) return false;
    const d = this.doors[k2];
    d.manual = true;
    d.holdT = 4;
    if (mit) this.handKabine = k2;
    return true;
  }
  addLog(text2) {
    var _a3;
    if (((_a3 = this.log[0]) == null ? void 0 : _a3.text) !== text2) this.log.unshift({ text: text2, t: this.t, etage: this.near() });
    if (this.log.length > 40) this.log.pop();
  }
  /** Testmenü „Stoerungs Reset“ */
  stoerReset() {
    if (this.blockiert !== _Sim.UCM) this.blockiert = null;
    this.reversals = 0;
  }
  ucmReset() {
    if (this.blockiert === _Sim.UCM) this.blockiert = null;
  }
  testsAus() {
    this.endTest = this.vmon = this.puffer = this.ucmTest = 0;
    this.fangAuto = false;
  }
  /** Magnetspule am Geschwindigkeitsbegrenzer: GB-Kontakt S3.1 öffnet; fährt die Kabine abwärts, rückt der Fang ein. */
  fangAusloesen() {
    this.y101T = 0.8;
    this.glied("S3.1").closed = false;
    if (this.v < -0.05) {
      this.glied("S7.1").closed = false;
      this.fangY = this.carY;
      this.v = 0;
      this.phase = "idle";
    }
    this.fangAuto = false;
  }
  /** Testmenü „Fang Reset“: Magnetspule setzt den eingerasteten GB-Kontakt zurück */
  fangReset() {
    this.glied("S3.1").closed = true;
  }
  /** Enter beim V-Mon.- oder Fangtest losgelassen: Test abbrechen, Kabine hält */
  testAbbruch() {
    if (!this.vmon && !this.fangAuto && !this.puffer) return;
    this.vmon = this.puffer = 0;
    this.fangAuto = false;
    if (this.phase === "run") this.phase = "idle";
  }
  /** Störabschaltung (z. B. LSU-Test): die Bremse fällt ein, Rufe werden gelöscht. */
  stoerung(text2) {
    this.blockiert = text2;
    this.addLog(text2);
    this.calls.clear();
    this.innen.clear();
    this.playerCalls.clear();
    this.testsAus();
    if (this.phase === "run") this.phase = "idle";
  }
  /** Bremse eingefallen: die Kabine rutscht mit 1,2 m/s² aus (bei 1 m/s etwa 0,4 m) */
  bremsen(dt) {
    this.v = Math.sign(this.v) * Math.max(0, Math.abs(this.v) - 1.2 * dt) || 0;
    this.carY += this.v * dt;
  }
  /** Steuerungs-Reset (▲+▼+◄+►) oder Hauptschalter EIN: FST startet neu. */
  restart() {
    this.bootT = 3;
    this.addLog("Restart");
    this.calls.clear();
    this.innen.clear();
    this.playerCalls.clear();
    this.stoerReset();
    this.testsAus();
    this.lsuT = 0;
    this.testfahrt = false;
    this.autoTest = false;
    this.tuerGesperrt = false;
    this.phase = this.carDoor.A > 0.01 || this.carDoor.B > 0.01 ? "closing" : "idle";
  }
  syncContacts() {
    this.glied("S120.1").closed = this.carDoor.A < 0.01;
    this.glied("S120.2").closed = this.carDoor.B < 0.01 && !this.tkbBad;
    const locked = (s) => this.doors.every((d, k2) => sideOf(k2) !== s || d.open < 0.01 && !d.manual && d.riegel === 0 && k2 !== this.lockBad);
    this.glied("S130.1").closed = locked("A");
    this.glied("S130.2").closed = locked("B");
    this.glied("S6.1").closed = this.carY > floorY(0) - 0.12 && this.carY < floorY(N - 1) + 0.12;
    this.glied("S140").closed = !this.s140 && !this.s141;
    this.glied("K90.1").closed = !(this.ucmTest && this.phase === "run");
  }
  /** Geschwindigkeitsbegrenzer hat ausgelöst: S3.1 öffnet, abwärts rückt der Fang ein und hält die Kabine. */
  begrenzer() {
    this.glied("S3.1").closed = false;
    if (this.v < 0) {
      this.glied("S7.1").closed = false;
      this.fangY = this.carY;
      this.addLog("LSU Fang (Abwaerts)");
      this.v = 0;
    }
  }
  /** Riegelhaken je Schachttür: erst aushebeln (Schwert spreizt oder Dreikant), dann bewegt sich das Blatt; ganz zu fällt er wieder ein */
  riegeln(dt) {
    const f2 = this.atFloor(), antrieb = this.antrieb() && (this.evak === "tuer" || this.phase === "opening" && !this.tuerGesperrt);
    this.doors.forEach((d, k2) => {
      d.riegel = d.open > 0 ? 1 : Math.max(0, Math.min(1, d.riegel + (d.manual || f2 === k2 && antrieb ? 4 : -4) * dt));
    });
  }
  /** Netzausfall: K1002 fällt ab, die USV übernimmt (K1000.1), der Umrichter fährt langsam in die leichte Richtung. */
  evakuierung(dt) {
    if (this.evak === "fahrt") {
      if (this.evakZiel < 0 && this.v) return this.bremsen(dt);
      if ((this.evakT += dt) > 60) {
        this.evak = "fertig";
        this.addLog("Evakuierung gestoert");
        return;
      }
      if (this.evakT < 2 || this.bootT > 0) return;
      if (this.evakZiel < 0) {
        const u = (this.carY - floorY(0)) / 3, dir = this.last < 0.5 ? 1 : -1;
        let k2 = this.atFloor() >= 0 ? this.atFloor() : dir > 0 ? Math.ceil(u) : Math.floor(u);
        if (k2 > N - 1 || k2 < 0) k2 = dir > 0 ? Math.floor(u) : Math.ceil(u);
        this.evakZiel = Math.max(0, Math.min(N - 1, k2));
      }
      const dist = floorY(this.evakZiel) - this.carY;
      if (Math.abs(dist) <= 0.3 * dt + 5e-4) {
        this.carY = floorY(this.evakZiel);
        this.v = 0;
        this.evak = "tuer";
        this.phaseT = 0;
        this.addLog("Evakuierung Ziel");
      } else if (!this.live()[this.chain.length] || !this.antriebOk()) this.bremsen(dt);
      else {
        this.v = Math.sign(dist) * Math.min(0.3, Math.abs(this.v) + 0.4 * dt, Math.sqrt(Math.abs(dist)) + 0.02);
        this.carY += this.v * dt;
      }
    } else if (this.evak === "tuer") {
      const s = sideOf(this.evakZiel), auf2 = this.sperre(this.evakZiel);
      if (this.antrieb() && this.doors[this.evakZiel].riegel >= 1) this.carDoor[s] = Math.min(auf2, this.carDoor[s] + this.tuerWeg(this.carDoor[s], dt));
      if (this.carDoor[s] >= auf2 && (this.phaseT += dt) > 10) {
        this.evak = "fertig";
        this.phase = "idle";
      }
    }
  }
  /** Manuelle Bremslüftung (S140 + S141 mit S1000 oder S143): Fahrkorb bewegt sich durch das Ungleichgewicht. */
  bremsLueftung(dt) {
    const a = (0.5 - this.last) * 0.6;
    this.v += a * dt;
    if (Math.abs(this.v) > 1.15 && (this.v < 0 || this.glied("S3.1").closed)) this.begrenzer();
    this.carY += this.v * dt;
  }
  step(dt) {
    this.t += dt;
    this.nachstellen = false;
    if (this.last !== this.lastAlt) {
      if (!this.v && this.phase !== "run" && this.fangY === null && this.inZone()) this.carY -= 0.03 * (this.last - this.lastAlt);
      this.lastAlt = this.last;
    }
    const normal = this.k1002();
    if (!normal && this.on() && this.lo() && this.evak === "aus" && this.mode() === "normal") {
      this.evak = "fahrt";
      this.evakZiel = -1;
      this.evakT = 0;
      this.phase = "idle";
      this.addLog("EVAKUIERUNG-EIN");
    }
    if (this.evak !== "aus" && (normal || !this.lo())) {
      this.evak = "aus";
      this.addLog("EVAKUIERUNG-AUS");
    }
    if (this.on() && !this.onWas) this.restart();
    this.onWas = this.on();
    if (this.y101T > 0) this.y101T -= dt;
    if (this.usvAn && !this.usvIn()) this.akku = Math.max(0, this.akku - dt * (this.k1000_1() ? 1 / 900 : 1 / 7200));
    else if (this.usvIn()) this.akku = Math.min(1, this.akku + dt / 3600);
    if (this.lo()) this.akku2 = Math.min(1, this.akku2 + dt / 3600);
    else if (this.usvAn) this.akku2 = Math.max(0, this.akku2 - dt * (this.k1000() ? 1 / 900 : 1 / 7200));
    if (this.bootT > 0) this.bootT -= dt;
    const g = this.gsm;
    g.an = this.gsmAn() ? g.an + dt : 0;
    if (this.gsmNetz()) {
      if (this.gsmAkkuOk()) g.akku = Math.min(1, g.akku + dt / 14400);
    } else if (this.gsmAn()) g.akku = Math.max(0, g.akku - dt / 3600);
    this.gsmAlarmT = this.gsmAlarm() ? this.gsmAlarmT + dt : 0;
    if (this.gsmAlarmT > 30 !== this.fernAus) {
      this.fernAus = !this.fernAus;
      this.addLog(this.fernAus ? "Fernabschaltung Ein" : "Fernabschaltung Aus");
    }
    const nr = this.notruf;
    if ((nr.phase === "wahl" || nr.phase === "spricht") && !this.nrtAn()) nr.phase = "aus";
    if (nr.phase === "wahl" && this.t - nr.t >= 6 && this.gsmBereit() && this.ok("NR.nrt")) {
      nr.phase = "spricht";
      nr.t = this.t;
      this.gespraeche++;
    } else if (nr.phase === "wahl" && this.t - nr.t >= 10) {
      nr.t = this.t;
      if (++nr.versuch > 12) nr.phase = "gespeichert";
    }
    if (nr.phase === "spricht" && (this.t - nr.t > 25 || !this.gsmAn())) nr.phase = "aus";
    if (this.lsuT > 0 && this.phase === "run" && (this.lsuT -= dt) <= 0) this.stoerung("LSU-Laufzeitueberwch.");
    if (this.fangY !== null && this.carY > this.fangY + 0.03) {
      this.fangY = null;
      this.glied("S7.1").closed = true;
    }
    const y0 = this.carY, fest = this.fangY !== null;
    this.riegeln(dt);
    this.syncContacts();
    const L = this.live(), sk = L[this.chain.length];
    const nhlt = L[this.idx("F120") + 1];
    if (this.on()) {
      if (this.nhltWas !== nhlt) this.addLog(nhlt ? "Nothalt-Aus" : "Nothalt-Ein");
      this.nhltWas = nhlt;
    }
    if (this.on() && this.lightWas && !this.carLight()) this.addLog("Kabinenlicht Fehler");
    this.lightWas = this.carLight();
    const f2 = this.atFloor();
    const m = this.mode();
    if (this.k140() && this.k141()) this.bremsLueftung(dt);
    else if ((this.evak === "fahrt" || this.evak === "tuer") && m === "normal") this.evakuierung(dt);
    else if (!this.on() || this.bootT > 0 || !this.umrichter() || !this.antriebOk()) {
      this.bremsen(dt);
      if (this.phase === "run") this.phase = "idle";
    } else if (m !== "normal") {
      if (this.phase !== "idle" && this.phase !== "run") this.phase = "closing";
      if (this.phase === "closing" && !this.v) this.closeDoors(dt, f2, true);
      else {
        this.phase = "idle";
        this.testsAus();
        const want = this.held === "up" ? 1 : this.held === "down" ? -1 : 0;
        const ziel = sk && !(want < 0 && this.fangY !== null) ? want * 0.3 : 0, a = (ziel ? 0.5 : 1.2) * dt;
        this.v += Math.max(-a, Math.min(a, ziel - this.v));
        const top = m === "insp" ? floorY(N - 1) - 1.2 : floorY(N - 1), bot = floorY(0);
        const ny = this.carY + this.v * dt;
        const y = this.v > 0 ? Math.min(ny, Math.max(top, this.carY)) : this.v < 0 ? Math.max(ny, Math.min(bot, this.carY)) : this.carY;
        if (y !== ny) this.v = 0;
        this.carY = y;
      }
    } else {
      this.nachregeln(dt, L);
      switch (this.phase) {
        case "run": {
          if (this.ucmTest) {
            this.ucmFahrt(dt, L[this.idx("TKC") + 1]);
            break;
          }
          if (!sk) {
            this.bremsen(dt);
            this.phase = "idle";
            this.testsAus();
            break;
          }
          if ((this.fahrT += dt) < 0.5 || !(dt > 0)) break;
          if (!this.haltT) this.unterwegs();
          const goal = floorY(this.target) + (this.puffer * 1.5 || this.endTest * 0.5);
          const dist = goal - this.soll, dir = Math.sign(dist);
          const brake = this.vmon || this.puffer ? 9 : Math.sqrt(Math.abs(dist) + dt * dt / 16) - dt / 4;
          const speed = Math.min(this.endTest ? Math.min(1, Math.max(0.3, Math.sqrt(Math.max(0, Math.abs(dist) - 0.5)))) : 1, brake, Math.abs(this.sollV) + 0.5 * dt);
          if (Math.abs(dist) <= speed * dt) {
            this.soll = goal;
            this.sollV = 0;
          } else {
            this.sollV = dir * speed;
            this.soll += this.sollV * dt;
          }
          const y = this.verrundet(dt);
          this.v = (y - this.carY) / dt;
          this.carY = y;
          if (this.vmon && Math.abs(goal - this.carY) < 1.2 && Math.abs(this.v) > 0.5) {
            this.vmon = 0;
            this.stoerung("LSU-Geschw.Endschltr.");
            break;
          }
          if (this.fangAuto && this.v <= -0.9 && this.near() === 0) {
            this.fangAusloesen();
            break;
          }
          if (this.soll === goal && Math.abs(goal - this.carY) < 1e-9) {
            this.carY = goal;
            this.v = 0;
            this.endTest = 0;
            if ((this.haltT += dt) < 0.5) break;
            this.calls.delete(this.target);
            this.innen.delete(this.target);
            if (this.playerCalls.delete(this.target)) {
              this.playerTrips++;
              this.tripT = this.t;
            }
            this.phase = "opening";
          }
          break;
        }
        case "idle": {
          if (this.v) {
            this.bremsen(dt);
            break;
          }
          const doorsShut = this.carDoor.A < 0.01 && this.carDoor.B < 0.01;
          if (!this.carLight()) {
            if (f2 >= 0 && doorsShut) this.phase = "opening";
            break;
          }
          if (!doorsShut && this.antrieb()) {
            this.phase = "closing";
            this.tryT = 0;
            break;
          }
          if (this.autoTest && sk && !this.calls.size && (this.autoT -= dt) <= 0) {
            this.autoT = 6;
            this.call(Math.floor(Math.random() * N), false, true);
          }
          if (f2 >= 0 && this.calls.has(f2)) {
            this.calls.delete(f2);
            this.innen.delete(f2);
            this.playerCalls.delete(f2);
            this.phase = "opening";
          } else if (sk && !this.blockiert && (this.ucmTest || this.endTest || this.vmon || this.puffer || this.fangAuto || this.calls.size || f2 < 0)) {
            const pool = this.calls.size ? [...this.calls] : [...Array(N).keys()];
            const test = this.endTest || this.vmon || this.puffer || (this.fangAuto ? -1 : 0);
            this.target = this.ucmTest ? Math.max(0, Math.min(N - 1, f2 + this.ucmTest)) : test > 0 ? N - 1 : test < 0 ? 0 : pool.reduce((a, b) => Math.abs(floorY(b) - this.carY) < Math.abs(floorY(a) - this.carY) ? b : a);
            this.phase = "run";
            this.fz++;
            this.fahrT = this.haltT = 0;
            this.soll = this.carY;
            this.sollV = 0;
            this.spur = [[0, this.carY], [1, this.carY]];
          } else if (!sk && nhlt && f2 >= 0 && doorsShut && L[this.idx("S120.1") + 1] && this.calls.size) {
            this.tryT += dt;
            if (this.tryT > 3) {
              this.tryT = 0;
              this.addLog("Riegelwartezeit-Aus");
              this.phase = "opening";
            }
          }
          break;
        }
        case "opening": {
          if (f2 < 0 || this.tuerGesperrt) {
            this.phase = "idle";
            break;
          }
          if (!this.antrieb() || this.doors[f2].riegel < 1) break;
          const s = sideOf(f2);
          const auf2 = this.sperre(f2);
          this.carDoor[s] = Math.min(auf2, this.carDoor[s] + this.tuerWeg(this.carDoor[s], dt));
          if (this.carDoor[s] >= auf2) {
            this.phase = "dwell";
            this.phaseT = 4;
          }
          break;
        }
        case "dwell":
          if (!this.carLight()) break;
          this.phaseT -= dt;
          this.innen.delete(f2);
          this.playerCalls.delete(f2);
          if (this.calls.delete(f2)) this.phaseT = 4;
          if (this.tuerGesperrt) this.phaseT = 0;
          if (this.doorBlocked(f2)) this.phaseT = Math.max(this.phaseT, 1.5);
          if (this.phaseT <= 0) {
            this.phase = "closing";
            this.tryT = 0;
          }
          break;
        case "closing":
          this.closeDoors(dt, f2, false);
          break;
      }
    }
    if (this.fangY === null && this.v < -0.05 && !this.glied("S3.1").closed) this.begrenzer();
    if (fest && this.carY !== y0 && !(this.mode() !== "normal" && !(this.k140() && this.k141()) && this.carY > y0)) {
      this.carY = y0;
      this.v = 0;
      if (this.phase === "run") this.stoerung("LSU-Laufzeitueberwch.");
    }
    const imWeg = Math.max(PUFFER_UNTEN, Math.min(PUFFER_OBEN, this.carY));
    if (imWeg !== this.carY) {
      this.carY = imWeg;
      this.v = 0;
    }
    if (this.antrieb()) this.handKabine = -1;
    this.doors.forEach((d, k2) => {
      const hand2 = this.handKabine === k2 && !this.antrieb();
      const fest2 = f2 === k2 && !hand2 && !this.v;
      const dran = !hand2 && this.near() === k2 && this.inZone();
      const coupled = fest2 ? this.carDoor[sideOf(k2)] : dran ? Math.min(d.open, this.carDoor[sideOf(k2)]) : 0;
      const min = Math.max(this.jam === k2 ? Math.max(coupled, d.open > 0.1 ? 0.12 : 0) : coupled, Math.min(d.open, this.halt(k2)));
      if (d.manual) {
        if (d.holdT > 0 || this.doorBlocked(k2)) {
          if (d.riegel < 1) return;
          d.open = Math.min(this.sperre(k2), d.open + dt);
          d.holdT -= dt;
          if (this.doorBlocked(k2)) d.holdT = Math.max(d.holdT, 1);
        } else {
          d.open = Math.max(min, d.open - dt * 0.5);
          if (d.open <= coupled + 1e-3) {
            d.manual = false;
            if (!d.open) d.riegel = 0;
          }
        }
      } else d.open = fest2 ? min : Math.max(min, d.open - dt * 0.5);
      if (hand2) {
        if (!d.manual) {
          d.open = 0;
          this.handKabine = -1;
        }
        this.carDoor[sideOf(k2)] = d.open;
      }
    });
  }
  /** Tableau: Tür auf / Tür zu (S466–S469) für die Tür an der Haltestelle */
  tuerTaster(auf2) {
    if (this.atFloor() < 0 || this.v || this.mode() !== "normal") return;
    if (auf2 && (this.phase === "idle" || this.phase === "closing")) this.phase = "opening";
    else if (this.phase === "dwell") this.phaseT = auf2 ? Math.max(this.phaseT, 3) : 0;
  }
  /** Innenruf auf dem Weg: dort halten, wenn der Bremsweg reicht (bei Prüffahrten nicht) */
  unterwegs() {
    if (this.endTest || this.vmon || this.puffer || this.fangAuto) return;
    const dir = Math.sign(floorY(this.target) - this.soll), weg2 = this.sollV ** 2 + 0.1;
    for (const k2 of this.innen) {
      const d = (floorY(k2) - this.soll) * dir;
      if (d > weg2 && d < (floorY(this.target) - this.soll) * dir) this.target = k2;
    }
  }
  /** Nachstellen: nur in der Türzone, langsam, Türkontakte dabei überbrückt, alle anderen Schachttüren zu; ab 2 cm (Tür offen) bzw. 1 cm */
  nachregeln(dt, L) {
    const weg2 = floorY(this.near()) - this.carY, offen = this.carDoor.A > 0.01 || this.carDoor.B > 0.01;
    const darf = Math.abs(weg2) > (this.nachT ? 0 : offen ? 0.02 : 0.01) && this.phase !== "run" && !this.v && this.inZone() && this.fangY === null && !this.blockiert && L[this.idx("TKC") + 1] && this.doors.every((d, k2) => !d.manual && (k2 === this.near() || d.open < 0.01 && d.riegel === 0 && k2 !== this.lockBad));
    if (!darf) {
      this.nachT = 0;
      return;
    }
    if ((this.nachT += dt) < 0.5) return;
    this.nachstellen = true;
    this.carY += Math.sign(weg2) * Math.min(Math.abs(weg2), 0.05 * dt);
  }
  ucmFahrt(dt, kreis) {
    if (!kreis) {
      this.bremsen(dt);
      this.phase = "idle";
      this.testsAus();
      return;
    }
    if ((this.fahrT += dt) < 0.5) return;
    this.v += this.ucmTest * 0.5 * dt;
    this.carY += this.v * dt;
    if (Math.abs(this.v) > 0.2 || !this.inZone()) {
      this.cRechts = "pd";
      this.stoerung(_Sim.UCM);
    }
  }
  verrundet(dt) {
    const q = this.spur;
    q.push([dt, this.soll]);
    let rest = 1, summe = 0;
    for (let i = q.length - 1; i > 0; i--) {
      const [d, b] = q[i], t2 = Math.min(d, rest);
      summe += t2 * (b - (b - q[i - 1][1]) * t2 / d / 2);
      if ((rest -= t2) <= 0) {
        q.splice(0, i - 1);
        break;
      }
    }
    return summe;
  }
  /** Weg des Türantriebs in dt: läuft sanft an und ein, die ganze Strecke dauert weiter 2,5 s */
  tuerWeg(o, dt) {
    return dt / 2.5 * 1.462 * Math.min(1, Math.max(0.25, 6 * Math.min(o, 1 - o)));
  }
  closeDoors(dt, f2, force) {
    if (!this.antrieb()) return;
    if (f2 < 0) {
      for (const s2 of ["A", "B"]) this.carDoor[s2] = Math.max(0, this.carDoor[s2] - this.tuerWeg(this.carDoor[s2], dt));
      if (!this.carDoor.A && !this.carDoor.B) this.phase = "idle";
      return;
    }
    const s = sideOf(f2);
    if (!force) {
      if (this.doorBlocked(f2)) {
        this.phase = "opening";
        if (!this.lgDirty) this.lgTested = true;
        return;
      }
      if (this.lgDirty === s && this.carDoor[s] < 0.6) {
        this.phase = "opening";
        if (++this.reversals % 5 === 0) this.addLog("Tuer Schliess.Fehler");
        return;
      }
    }
    const floor = Math.max(this.jam === f2 ? 0.12 : 0, this.halt(f2));
    this.carDoor[s] = Math.max(floor, this.carDoor[s] - this.tuerWeg(this.carDoor[s], dt));
    const o = s === "A" ? "B" : "A";
    this.carDoor[o] = Math.max(0, this.carDoor[o] - this.tuerWeg(this.carDoor[o], dt));
    if (floor && this.carDoor[s] <= floor) {
      this.tryT += dt;
      if (this.tryT > 4) {
        this.tryT = 0;
        this.addLog("Tuer Schliess.Fehler");
        if (!force) this.phase = "opening";
      }
      return;
    }
    if (this.carDoor.A <= 0 && this.carDoor.B <= 0) this.phase = "idle";
  }
  /** Türsymbol wie auf dem FST-Display: <A> offen, >A< zu, {A} öffnet, }A{ schließt, <A*> Lichtgitter, >AX< gesperrt */
  doorGlyph(s) {
    const o = this.carDoor[s], f2 = this.atFloor(), mine = f2 >= 0 && sideOf(f2) === s;
    if (o < 0.01) return this.tuerGesperrt ? `>${s}X<` : `>${s}<`;
    if (this.lgDirty === s || mine && this.doorBlocked(f2)) return `<${s}*>`;
    if (o > 0.99) return `<${s}>`;
    return mine && this.phase === "closing" ? `}${s}{` : `{${s}}`;
  }
  /** Inhalt eines Halbfelds von Zeile C (max. 10 Zeichen) */
  feld(m) {
    switch (m) {
      case "tuer":
        return `${this.doorGlyph("A").padEnd(5)}${this.doorGlyph("B")}`;
      case "buendig": {
        const off = this.carY - floorY(this.near());
        if (Math.abs(off) > 0.2) return "---------";
        const i = Math.max(0, Math.min(8, 4 + Math.round(off / 0.02)));
        return "=========".slice(0, i) + "I" + "=========".slice(i + 1);
      }
      case "fz":
        return `FZ=${this.fz}`;
      case "bs":
        return `BS=${this.bs}h`;
      case "v":
        return `V=${Math.round(Math.abs(this.v) * 1e3)}mm/s`;
      case "p":
        return `P=${Math.round((this.carY - floorY(0)) * 1e3)}mm`;
      case "pd":
        return `Pd=${Math.round((this.carY - floorY(this.near())) * 1e3)}`;
    }
  }
  /** Zeile A: höchstrangiger Zustand des Sicherheitskreises (erste fehlende LED in Kettenreihenfolge) */
  skText() {
    const leds = this.ledState();
    if (leds.SKZU) return "GESCHLOSSEN";
    const first = LEDS.find((l) => !leds[l]);
    return { FKNHLT: "NOTHALT-FAHRKORB", TKC: "TUER C OFFEN", TKB: "TUER B OFFEN", TKA: "TUER A OFFEN", SPA: "SPERRMITTEL-A OFFEN", SPB: "SPERRMITTEL-B OFFEN" }[first ?? ""] ?? "NOTHALT";
  }
  /** FST-Hauptbildschirm, Zeilen A–D mit je 20 Zeichen */
  fst() {
    var _a3;
    if (!this.on()) return { on: false, a: "", b: "", c: "", d: "" };
    const b = this.evak !== "aus" ? "EVAKUIERUNG" : this.insp ? "INSPEKTION" : this.s21 ? "RUECKHOLUNG" : this.blockiert ? this.blockiert.toUpperCase() : this.ucmTest ? "UCM-A3 TEST..." : this.lsuT > 0 ? "LSU-TEST AUSGELOEST!" : !this.carLight() ? "KABINENLICHT FEHLER" : this.fernAus ? "FERNABSCHALTUNG" : this.vmon ? "ES-GESCHWINDGK-TEST" : this.endTest ? "ENDSCHALTER TEST" : this.service ? "SERVICE AKTIV!" : this.aussenAus ? "AUSSENSTEUERUNG AUS" : !this.live()[this.idx("F120") + 1] ? "AUSSENRUFE GESPERRT" : "";
    const c = this.diag ? ((_a3 = this.log[0]) == null ? void 0 : _a3.text.toUpperCase()) ?? "KEINE DIAGNOSE" : this.feld(this.cLinks).padEnd(10) + this.feld(this.cRechts);
    const near = this.near(), moving = this.phase === "run";
    const next = moving ? this.target : this.calls.size ? [...this.calls].reduce((a, k2) => Math.abs(k2 - near) < Math.abs(a - near) ? k2 : a) : -1;
    const dir = this.v > 0.01 ? "↑" : this.v < -0.01 ? "↓" : next >= 0 && next !== near ? next > near ? "↑" : "↓" : " ";
    const ziel = this.testfahrt && !moving ? this.testZiel : next;
    const d = ` ${dir}${String(near).padEnd(2)}${this.innen.size ? "[" : " "}${ziel >= 0 ? String(ziel).padEnd(2) : "  "}${this.aussenAus ? "x" : this.calls.size > this.innen.size ? "]" : " "}    ${clock(this.t)}`;
    return { on: true, a: this.skText(), b: b.slice(0, 20), c: c.slice(0, 20), d };
  }
};
// UCM-A3-Test: +1 aufwärts, -1 abwärts
__publicField(_Sim, "UCM", "LSU UCM-A3 FEHLER");
__publicField(_Sim, "STOPPER", { links: 0.95, rechts: 0.06, mitte: 0.06, anzahl: 3 });
// Schachttür, die gerade von Hand zusammen mit der Kabinentür bewegt wird
__publicField(_Sim, "ANTRIEB_HAELT", "geht nicht auf: Die Kabine steht dahinter und der Türantrieb hält Schacht- und Kabinentür zu. Erst F5 (Türantrieb) ausschalten, dann gehen beide zusammen auf.");
let Sim = _Sim;
const T0 = 8 * 3600 + 15 * 60;
const p2 = (x) => String(x).padStart(2, "0");
function clock(t2) {
  const s = (Math.floor(T0 + t2) % 86400 + 86400) % 86400;
  return `${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}`;
}
function datum(t2) {
  return `${p2(10 + Math.floor((T0 + t2) / 86400))}.12`;
}
const parkAt = (s, k2, open = false) => {
  s.carY = floorY(k2);
  s.v = 0;
  s.phase = "idle";
  if (open) {
    s.carDoor[sideOf(k2)] = 1;
    s.phase = "dwell";
    s.phaseT = 2;
  }
};
const STOERUNGEN = [
  {
    id: "S01",
    titel: "Gruben-NOT-STOP gedrückt vergessen",
    sterne: 1,
    wartet: 0,
    kunde: "„Der Aufzug geht seit heute Morgen nicht. Gestern war die Wartung da.“",
    setup(s) {
      s.glied("S77").closed = false;
      s.log.push({ text: "Nothalt-Ein", t: 31387 - 86400, etage: 2 });
    },
    // gestern 16:58
    behoben: (s) => s.glied("S77").closed
  },
  {
    id: "S02",
    titel: "Lichtgitter verschmutzt",
    sterne: 1,
    wartet: 3,
    kunde: "„Die Tür geht zu, dann wieder auf, immer wieder. Auf Etage 03.“",
    setup(s) {
      s.lgDirty = "A";
      parkAt(s, 3, true);
    },
    behoben: (s) => s.lgDirty === null,
    extra: (s) => [{ text: "Funktionstest Lichtgitter (Hand in den Strahl, Tür muss reversieren)", ok: s.lgTested, gewicht: 10 }]
  },
  {
    id: "S03",
    titel: "Fremdkörper in der Schachttürschwelle",
    sterne: 1,
    wartet: 3,
    kunde: "„Die Tür auf Etage 03 bleibt einen Spalt offen stehen.“",
    setup(s) {
      s.jam = 3;
      parkAt(s, 3, true);
    },
    behoben: (s) => s.jam === null
  },
  {
    id: "S04",
    titel: "Fahrkorbbeleuchtung defekt",
    sterne: 1,
    kunde: "„Im Aufzug ist es dunkel, er fährt nicht mehr.“",
    setup(s) {
      s.lampBad = true;
      parkAt(s, 5, true);
    },
    behoben: (s) => !s.lampBad && s.f21
  },
  {
    id: "S05",
    titel: "Schachttür-Sperrmittel verschmutzt",
    sterne: 2,
    wartet: 1,
    kunde: "„Der Aufzug bleibt auf Etage 03 stehen, die Tür geht auf und zu.“",
    setup(s) {
      s.lockBad = 3;
      parkAt(s, 3);
      s.calls.add(1);
    },
    behoben: (s) => s.lockBad === null
  },
  {
    id: "S06",
    titel: "Fahrkorbtürkontakt B defekt",
    sterne: 2,
    wartet: 4,
    kunde: "„Der Aufzug steht auf Etage 02 und fährt nicht weg. Die Tür ist zu.“",
    setup(s) {
      s.tkbBad = true;
      parkAt(s, 2);
    },
    behoben: (s) => !s.tkbBad
  },
  {
    id: "S10",
    titel: "Spanngewicht Begrenzerseil: Schlaffseilschalter",
    sterne: 2,
    wartet: 0,
    kunde: "„Aufzug steht. Auf dem Display steht irgendwas mit Nothalt.“",
    setup(s) {
      s.glied("S10.1").closed = false;
      s.log.push({ text: "Nothalt-Ein", t: -1008, etage: 4 });
      parkAt(s, 4);
    },
    behoben: (s) => s.glied("S10.1").closed
  },
  {
    id: "S23",
    titel: "Notruf-Gateway: Akku verbraucht",
    sterne: 2,
    wartet: 0,
    kunde: "„Der Aufzug fährt seit heute früh nicht mehr. Auf dem Display im Schrank steht Fernabschaltung.“",
    setup(s) {
      s.gsm.akkuAlt = true;
      s.gsmAlarmT = 3600;
      s.fernAus = true;
      s.log.push({ text: "Fernabschaltung Ein", t: -10940, etage: 2 });
      parkAt(s, 2);
    },
    // heute 05:12
    behoben: (s) => s.gsmAkkuOk() && s.gsm.stecker && !s.fernAus,
    extra: (s) => [{ text: "Probenotruf nach der Reparatur (Sprechverbindung zur Zentrale)", ok: s.gespraeche > 0, gewicht: 10 }]
  }
];
const probefahrt = { text: "Probefahrt: eigenen Ruf geben und ankommen lassen", ok: (s, t0) => s.tripT > t0 };
const normalbetrieb = {
  text: "S21 auf 0, Anlage im Normalbetrieb (FST zeigt GESCHLOSSEN)",
  ok: (s) => !s.s21 && !s.insp && s.on() && s.fst().a === "GESCHLOSSEN" && !s.blockiert
};
const PRUEFUNGEN = [
  {
    id: "P1",
    titel: "USV-Test mit Evakuierungsfahrt",
    auftrag: "Jährliche Prüfung: Die USV muss bei Netzausfall den Fahrkorb in die nächste Etage fahren und die Tür öffnen.",
    setup(s) {
      parkAt(s, 3);
    },
    schritte: [
      { text: "F1000.1 AUS: USV läuft auf Akku (Anzeige BATT, Piepton)", ok: (s) => s.usvOut() && !s.usvIn(), hilfe: "F1000.1 sitzt in der unteren Tableau-Reihe." },
      {
        text: "Ruf geben: sobald die Kabine zwischen zwei Etagen fährt, fällt das Netz aus",
        ok: (s) => s.faehrt() && !s.inZone() && s.phase === "run",
        danach: (s) => {
          s.netz = false;
        },
        hilfe: "Der Netzausfall kommt von selbst. Q1 bleibt EIN: Q1 AUS trennt auch die Steuerspannung aus der USV, dann gibt es keine Evakuierung."
      },
      {
        text: "Evakuierungsfahrt mit USV-Strom bis zur nächsten Etage, Tür öffnet ganz",
        ok: (s) => s.evak !== "aus" && s.atFloor() >= 0 && s.carDoor[sideOf(s.atFloor())] >= 1,
        danach: (s) => {
          s.netz = true;
        },
        hilfe: "Bleibt die Kabine stehen: Sicherheitskreis schließen, dann Q1 kurz AUS und wieder EIN."
      },
      { text: "Netz ist zurück: F1000.1 EIN, USV lädt", ok: (s) => s.sich["F1000.1"] && s.usvIn() && s.evak === "aus" },
      probefahrt
    ]
  },
  {
    id: "P2",
    titel: "Notbefreiung mit Bremslüftung",
    auftrag: "Stromausfall im Haus. Zwei Personen stecken zwischen Etage 02 und 03 fest, die automatische Evakuierung hat nicht geklappt (F1002 ausgelöst). Befreie sie nach der Evakuierungsanleitung an der Schranktür.",
    setup(s) {
      s.netz = false;
      s.sich.F1002 = false;
      s.last = 0.3;
      s.akku = s.akku2 = 0.8;
      s.carY = floorY(2) + 1.4;
      s.phase = "idle";
      s.log.push({ text: "Evakuierung gestoert", t: -120, etage: 2 });
    },
    schritte: [
      { text: "Hauptschalter Q1 AUS", ok: (s) => !s.q1 },
      { text: "Notbetrieb-Monitor: Kabine steht außerhalb der Zone. S1000 Notbetrieb EIN", ok: (s) => s.k1000() },
      {
        text: "S140 und S141 zusammen halten, bis Zone/Bündig leuchtet (bei 0,2 m/s loslassen)",
        ok: (s) => s.inZone() && !s.faehrt() && !s.s140 && !s.s141,
        hilfe: "Leere oder leichte Kabine fährt nach oben, schwere nach unten. Zu lange halten: Übergeschwindigkeit, der Begrenzer löst aus."
      },
      { text: "S1000 Notbetrieb AUS", ok: (s) => !s.s1000 },
      {
        text: "Schachttür der Etage mit dem Dreikant öffnen, Fahrgäste befreien",
        ok: (s) => s.inZone() && s.doors[s.near()].open > 0.8,
        danach: (s) => {
          s.netz = true;
        }
      },
      { text: "Netz ist zurück: F1002 EIN und Q1 EIN", ok: (s) => s.sich.F1002 && s.q1 && s.on() },
      { text: "Alle Schachttüren zu und verriegelt", ok: (s) => s.glied("S130.1").closed && s.glied("S130.2").closed },
      probefahrt
    ]
  },
  {
    id: "P3",
    titel: "Fangprobe (leere Kabine)",
    auftrag: "Jährliche Prüfung der Fangvorrichtung mit leerer Kabine von der obersten Haltestelle, ausgelöst über den Fernauslösemagneten Y101 am Begrenzer.",
    setup(s) {
      parkAt(s, 5);
    },
    schritte: [
      {
        text: "Testmenü FangTest-Automatik (Enter halten) oder während der Abwärtsfahrt S101 drücken",
        ok: (s) => s.fangY !== null,
        hilfe: "Die Kabine fährt mit Nenngeschwindigkeit abwärts. Die Automatik löst kurz vor der untersten Haltestelle aus: Y101 blockiert den Begrenzer, das Begrenzerseil zieht die Fangkeile hoch."
      },
      { text: "Fang hat gegriffen: S3.1 und S7.1 offen, FST zeigt NOTHALT-FAHRKORB", ok: (s) => !s.glied("S3.1").closed && !s.glied("S7.1").closed },
      { text: "Testmenü Fang Reset: Begrenzerkontakt S3.1 zurückgesetzt", ok: (s) => s.glied("S3.1").closed },
      { text: "Rückholsteuerung AUF, bis die Fangkeile frei sind (S7.1 zu)", ok: (s) => s.glied("S7.1").closed && s.fangY === null },
      normalbetrieb,
      probefahrt
    ]
  },
  {
    id: "P4",
    titel: "Notendschalter oben",
    auftrag: "Prüfung des Notendschalters S6.1 oben: Die Kabine fährt über die oberste Haltestelle hinaus, der Schalter muss den Sicherheitskreis öffnen.",
    setup(s) {
      parkAt(s, 5);
    },
    schritte: [
      { text: "Kabine mindestens eine Etage unter die oberste Haltestelle (05) stellen", ok: (s) => s.atFloor() >= 0 && s.atFloor() < N - 1, hilfe: "Aus der Endhaltestelle startet der Test nicht." },
      { text: "Testmenü Endsch. Test Oben: Kabine fährt über die Haltestelle, S6.1 öffnet", ok: (s) => !s.glied("S6.1").closed && !s.faehrt() },
      { text: "Mit Rückholsteuerung AB zurück, bis S6.1 wieder schließt", ok: (s) => s.glied("S6.1").closed },
      normalbetrieb,
      probefahrt
    ]
  },
  {
    id: "P5",
    titel: "Notendschalter unten",
    auftrag: "Prüfung des Notendschalters S6.1 unten: Die Kabine fährt unter die unterste Haltestelle, der Schalter muss den Sicherheitskreis öffnen.",
    setup(s) {
      parkAt(s, 0);
    },
    schritte: [
      { text: "Kabine mindestens eine Etage über die unterste Haltestelle (00) stellen", ok: (s) => s.atFloor() > 0, hilfe: "Aus der Endhaltestelle startet der Test nicht." },
      { text: "Testmenü Endsch. Test Unten: Kabine fährt unter die Haltestelle, S6.1 öffnet", ok: (s) => !s.glied("S6.1").closed && !s.faehrt() },
      { text: "Mit Rückholsteuerung AUF zurück, bis S6.1 wieder schließt", ok: (s) => s.glied("S6.1").closed },
      normalbetrieb,
      probefahrt
    ]
  },
  {
    id: "P6",
    titel: "Notrufanlage prüfen",
    auftrag: "Prüfung nach EN 81-28: Notruf aus der Kabine und vom Dach, Notruffilter und Betrieb des Gateways auf Akku. Gateway links neben dem Schaltschrank, Sprechstelle auf dem Fahrkorbdach.",
    setup(s) {
      parkAt(s, 5);
    },
    schritte: [
      { text: "Probenotruf aus der Kabine: Notruftaste 5 s halten, grünes Symbol „Bitte sprechen“", ok: (s, t0) => s.notruf.phase === "spricht" && s.notruf.von === "kabine" && s.notruf.t >= t0 },
      {
        text: "Notruffilter: Kabine in der Haltestelle, Tür ganz offen, Notruftaste 5 s halten: der Notruf darf nicht rausgehen",
        ok: (s, t0) => s.filterT >= t0,
        hilfe: "Der Filter gilt nur für den Taster in der Kabine und ist bei Inspektion aus."
      },
      { text: "Notruf vom Kabinendach (Taster an der Sprechstelle oder am Inspektionskasten)", ok: (s, t0) => s.notruf.phase === "spricht" && s.notruf.von === "dach" && s.notruf.t >= t0 },
      { text: "Gateway: Netzstecker an X600 ziehen, POWER blinkt grün (Akkubetrieb)", ok: (s) => !s.gsm.stecker && s.gsmPower() === "gruenBlink", hilfe: "Deckel des Gateways abnehmen, dann siehst du die LEDs." },
      { text: "Notruf im Akkubetrieb: Sprechverbindung steht", ok: (s, t0) => !s.gsm.stecker && s.notruf.phase === "spricht" && s.notruf.t >= t0 },
      { text: "Netzstecker wieder stecken: POWER leuchtet grün", ok: (s) => s.gsm.stecker && s.gsmPower() === "gruen" },
      normalbetrieb
    ]
  }
];
class Ablauf {
  constructor(p) {
    __publicField(this, "fertig", []);
    // Zeitpunkte der erledigten Schritte
    __publicField(this, "p");
    this.p = p;
  }
  get aktuell() {
    return this.fertig.length;
  }
  get erledigt() {
    return this.fertig.length === this.p.schritte.length;
  }
  step(s) {
    var _a3;
    while (!this.erledigt) {
      const sch2 = this.p.schritte[this.aktuell], t0 = this.fertig.at(-1) ?? -1;
      if (!sch2.ok(s, t0)) break;
      this.fertig.push(s.t);
      (_a3 = sch2.danach) == null ? void 0 : _a3.call(sch2, s);
    }
  }
}
function protokoll(s, st, f2) {
  var _a3;
  const L = s.live(false);
  const normal = s.q1 && s.f21 && !s.s21 && !s.insp && L[s.idx("TKC") + 1] && s.doors.every((d) => !d.manual) && s.glied("S77").closed && s.glied("S77.5").closed;
  const punkte = [
    { text: st.id.startsWith("P") ? "Prüfung vollständig durchgeführt" : "Fehler gefunden und richtig behoben", ok: st.behoben(s) && L[s.idx("F120") + 1], gewicht: 30 },
    {
      text: "Anlage gesichert, bevor im Gefahrenbereich gearbeitet wurde",
      ok: f2.gesichert,
      gewicht: 20,
      endgueltig: true,
      info: "Grube: S77 gedrückt oder Hauptschalter AUS. Dach: S77.5 gedrückt und Inspektion EIN. Fahrkorblicht: F21 AUS."
    },
    ...((_a3 = st.extra) == null ? void 0 : _a3.call(st, s)) ?? [],
    { text: "Inspektionsbetrieb am Ende ausgeschaltet", ok: !s.insp, gewicht: 5 },
    { text: `Alle Brücken entfernt${s.adernLos ? `, aber ${s.adernLos} Ader${s.adernLos > 1 ? "n" : ""} noch abgezogen oder umgesteckt` : ""}`, ok: s.bridges.length === 0 && s.adernLos === 0, gewicht: 10, ko: true },
    { text: `Keine unnötigen Teile getauscht${s.unnoetig ? ` (${s.unnoetig}× ohne Grund)` : ""}`, ok: s.unnoetig === 0, gewicht: 5, endgueltig: true },
    { text: "Probefahrt gemacht (eigener Ruf)", ok: s.playerTrips > 0, gewicht: 15 },
    { text: "Anlage zurück in Normalbetrieb (alle NOT-STOPs entriegelt, Q1/F21 EIN)", ok: normal, gewicht: 10 },
    { text: `Zeit ${Math.floor(f2.zeit / 60)} min ${Math.floor(f2.zeit % 60)} s (Ziel < 15 min)`, ok: f2.zeit < 900, gewicht: 5, endgueltig: true }
  ];
  const rated = punkte.filter((p) => p.ok !== null);
  const sum = rated.reduce((a, p) => a + p.gewicht, 0);
  const got = rated.reduce((a, p) => a + (p.ok ? p.gewicht : 0), 0);
  const prozent = Math.round(got / sum * 100);
  const ko = punkte.some((p) => p.ko && !p.ok);
  return { punkte, prozent, bestanden: !ko && !!punkte[0].ok && prozent >= 60, ko };
}
const FW = 960, FH = 1320, KS = 94;
const KEYS = [
  { k: "drive", x: 268, y: 710, c: "grey", t: "Drive", hilfe: "Drive: Umrichter-Menü (DCP)" },
  { k: "up", x: 392, y: 712, c: "cream", t: "▲", hilfe: "▲: Innenruf oberste Etage · Shift+▲: eins auf" },
  { k: "left", x: 268, y: 836, c: "cream", t: "◄", hilfe: "◄: Außensteuerung EIN/AUS · Shift+◄: Anzeige links ändern" },
  { k: "enter", x: 392, y: 836, c: "grey", t: "Enter", hilfe: "Enter: Hauptmenü · Shift+Enter: Infoanzeige" },
  { k: "right", x: 512, y: 836, c: "cream", t: "►", hilfe: "►: Testmenü · Shift+►: Anzeige rechts ändern" },
  { k: "shift", x: 270, y: 960, c: "grey", t: "Shift", hilfe: "Shift: zuerst Shift, dann die zweite Taste dazu" },
  { k: "down", x: 394, y: 960, c: "cream", t: "▼", hilfe: "▼: Innenruf unterste Etage · Shift+▼: eins ab" },
  { k: "func", x: 730, y: 588, c: "blue", t: "Func", hilfe: "Func: Funktionsliste" },
  { k: "select", x: 730, y: 714, c: "blue", t: "Select", hilfe: "Select: Funktion ausführen" },
  { k: "fup", x: 730, y: 838, c: "blue", t: "△", hilfe: "△: in der Funktionsliste hoch" },
  { k: "fdown", x: 728, y: 962, c: "blue", t: "▽", hilfe: "▽: in der Funktionsliste runter" }
];
const keyAt = (x, y) => {
  var _a3;
  return ((_a3 = KEYS.find((b) => x >= b.x && x <= b.x + KS && y >= b.y && y <= b.y + KS)) == null ? void 0 : _a3.k) ?? null;
};
const FELD_NAME = {
  tuer: "Tuerstatus",
  buendig: "Buendiganzeige",
  fz: "Fahrtenzaehler FZ",
  bs: "Betriebsstd. BS",
  v: "Geschwindigk. V",
  p: "Position P",
  pd: "Abstand Pd"
};
const CODE = {
  // Meldungscodes der FST-Fehlerliste (Handbuch Kap. 8); Meldungen ohne Code stehen dort nicht
  "Nothalt-Ein": 3,
  "Nothalt-Aus": 3,
  Restart: 4,
  "Tuer Schliess.Fehler": 12,
  "LSU-Laufzeitueberwch.": 15,
  "LSU-Geschw.Endschltr.": 18,
  "Riegelwartezeit-Aus": 35,
  "Kabinenlicht Fehler": 36,
  "LSU UCM-A3 FEHLER": 66,
  "LSU Fang (Abwaerts)": 74,
  "EVAKUIERUNG-EIN": 136,
  "EVAKUIERUNG-AUS": 136,
  "Evakuierung Ziel": 136,
  "Evakuierung gestoert": 136
};
const naechstes = (x) => FELDER[(FELDER.indexOf(x) + 1) % FELDER.length];
const nameOf = (i, s) => typeof i.name === "function" ? i.name(s) : i.name;
const TESTMENUE = [
  { name: "Stoerungs Reset", run: (f2) => f2.sim.stoerReset() },
  { name: (s) => s.tuerGesperrt ? "Tuer Entsperren" : "Tuer Sperren", run: (f2) => {
    f2.sim.tuerGesperrt = !f2.sim.tuerGesperrt;
  } },
  // „Enter drücken, um den Testfahrtmodus einzuschalten und das Testmenü zu verlassen“, dann Innenruf mit ▲/▼ + Enter
  { name: (s) => s.testfahrt ? "Testfahrt Aus" : "Testfahrt Ein", run: (f2) => {
    const s = f2.sim;
    s.testfahrt = !s.testfahrt;
    s.testZiel = s.near();
    f2.home();
  } },
  { name: (s) => s.autoTest ? "Auto Testfahrt Aus" : "Auto Testfahrt Ein", run: (f2) => {
    f2.sim.autoTest = !f2.sim.autoTest;
    f2.home();
  } },
  { name: (s) => s.service ? "Service Mode Aus" : "Service Mode Ein", run: (f2) => {
    f2.sim.service = !f2.sim.service;
    f2.home();
  } },
  { name: "Endsch. Test Oben", run: (f2) => f2.endTest(1) },
  { name: "Endsch. Test Unten", run: (f2) => f2.endTest(-1) },
  { name: "V-Mod. Test Oben", hold: (f2, d) => f2.haltetest(d, () => f2.sim.vmon = 1, N - 1) },
  { name: "V-Mod. Test Unten", hold: (f2, d) => f2.haltetest(d, () => f2.sim.vmon = -1, 0) },
  { name: "LSU Test", run: (f2) => {
    f2.sim.lsuT = 4;
    f2.home();
  } },
  // Zeile B: LSU-TEST AUSGELOEST!, spricht 4 s nach dem nächsten Fahrtbeginn an
  { name: "Puffer Test Oben", hold: (f2, d) => f2.haltetest(d, () => f2.sim.puffer = 1, N - 1) },
  { name: "Puffer Test Unten", hold: (f2, d) => f2.haltetest(d, () => f2.sim.puffer = -1, 0) },
  { name: "UCM-A3 Test Aufw.", run: (f2) => f2.ucmTest(1) },
  { name: "UCM-A3 Test Abw.", run: (f2) => f2.ucmTest(-1) },
  { name: "UCM-A3 Test Aktor" },
  // Selbstüberwachung der Bremse (10 Fahrten): nicht simuliert
  { name: "UCM-A3 Fehler Reset", run: (f2) => f2.sim.ucmReset() },
  { name: "FangTest-Automatik", hold: (f2, d) => f2.haltetest(d, () => f2.sim.fangAuto = true, 0) },
  { name: "FangTest-Sofort", run: (f2) => f2.sim.fangAusloesen() },
  { name: "Fang Reset", run: (f2) => f2.sim.fangReset() }
];
const SERVICE = [
  { name: "Fehlerliste", run: (f2) => f2.stack.push({ v: "fehler", i: 0 }) },
  { name: "Fehlerliste Reset", run: (f2) => f2.stack.push({ v: "frage", titel: "FEHLERLISTE RESET", armed: false, ja: (g) => {
    g.sim.log = [];
    g.msg("FEHLERLISTE", "GELOESCHT");
  } }) },
  { name: "Zeile3: InfoAnzeige", sub: FELDER.map((x) => ({ name: FELD_NAME[x], run: (f2) => {
    f2.sim.cRechts = x;
    f2.back();
  } })) },
  { name: "Service-Zaehler", run: (f2) => f2.seite((g) => ["SERVICE-ZAEHLER", `FAHRTEN   ${g.sim.fz}`, `BETRIEB   ${g.sim.bs} h`, ""]) },
  { name: "Statistik Reset" },
  { name: "Stoermeldungen", run: (f2) => f2.seite((g) => ["STOERMELDUNGEN", ...g.stoermeldungen()]) }
];
const HAUPTMENUE = [
  { name: "Service", sub: SERVICE },
  { name: "Antrieb" },
  { name: "Konfig" },
  { name: "Kopierung" },
  { name: "Rufe" },
  { name: "System" },
  { name: "Tueren" },
  { name: "Menue Sperren" }
];
const rufe = (set) => [...set].sort().join(" ") || "-";
const FUNKTIONEN = [
  { name: "Aktive Rufliste", run: (f2) => f2.seite((g) => [
    "AKTIVE RUFLISTE",
    `INNEN:  ${rufe(g.sim.innen)}`,
    `AUSSEN: ${rufe([...g.sim.calls].filter((k2) => !g.sim.innen.has(k2)))}`,
    ""
  ]) },
  { name: "Ereignisspeicher", run: (f2) => f2.stack.push({ v: "fehler", i: 0 }) },
  { name: "Hilfe", run: (f2) => f2.seite(() => ["HILFE", "▲▼ Ruf oben/unten", "◄ Aussenst. EIN/AUS", "► Test  Enter Menue"]) }
];
const center = (t2) => " ".repeat(Math.max(0, Math.floor((20 - t2.length) / 2))) + t2;
class Fst {
  constructor(sim2) {
    __publicField(this, "sim");
    __publicField(this, "down", /* @__PURE__ */ new Set());
    __publicField(this, "stack", []);
    __publicField(this, "combo", false);
    __publicField(this, "holding", null);
    this.sim = sim2;
  }
  get view() {
    return this.stack[this.stack.length - 1];
  }
  on() {
    return this.sim.on() && this.sim.bootT <= 0;
  }
  /** Taste geht runter. Kombinationen lösen beim Drücken der letzten Taste aus („zuerst Shift, dann die zweite Taste“). */
  press(k2) {
    if (this.down.has(k2)) return;
    this.down.add(k2);
    if (this.down.size > 1) this.combo = true;
    if (!this.on()) return;
    const has = (...ks) => ks.every((x) => this.down.has(x));
    if (has("up", "down", "left", "right")) {
      this.stack = [];
      this.sim.restart();
      return;
    }
    const v = this.view;
    if (k2 === "enter" && this.down.size === 1 && (v == null ? void 0 : v.v) === "menu" && v.items[v.sel].hold) {
      this.holding = v.items[v.sel];
      this.holding.hold(this, true);
      return;
    }
    if (!v && this.down.has("shift") && k2 !== "shift") {
      if (has("left", "right")) {
        this.sim.diag = !this.sim.diag;
        return;
      }
      this.shiftKey(k2);
    }
  }
  /** Taste geht hoch. Eine allein gedrückte Taste löst beim Loslassen aus. */
  release(k2) {
    if (!this.down.delete(k2)) return;
    if (k2 === "enter" && this.holding) {
      this.holding.hold(this, false);
      this.holding = null;
      this.combo = true;
    }
    if (!this.combo && this.down.size === 0 && this.on()) this.single(k2);
    if (this.down.size === 0) this.combo = false;
  }
  releaseAll() {
    for (const k2 of [...this.down]) this.release(k2);
  }
  home() {
    this.stack = [];
  }
  back() {
    this.stack.pop();
  }
  msg(...zeilen2) {
    this.stack.push({ v: "msg", zeilen: ["", ...zeilen2], bis: this.sim.t + 2.5 });
  }
  seite(zeilen2) {
    this.stack.push({ v: "seite", zeilen: zeilen2 });
  }
  open(titel, items, indent = 0) {
    this.stack.push({ v: "menu", titel, items, sel: 0, indent });
  }
  ruf(k2) {
    this.sim.call(k2, true, true);
  }
  // Innenruf; nimmt die FST ihn nicht an, passiert sichtbar nichts
  /** Endschaltertest: startet nicht aus der Endhaltestelle, die Kabine muss mindestens eine Etage davor stehen */
  endTest(dir) {
    const end2 = dir > 0 ? N - 1 : 0;
    if (this.sim.gesperrt(true)) return this.msg("TEST NICHT", "MOEGLICH");
    if (this.sim.atFloor() === end2) return this.msg("NICHT AUS DIESER", "HALTESTELLE");
    this.sim.endTest = dir;
    this.home();
  }
  /** Tests mit gehaltener Enter-Taste: Loslassen bricht ab und zeigt den Hauptbildschirm */
  haltetest(down, start2, verboten) {
    const s = this.sim;
    if (!down) {
      s.testAbbruch();
      this.home();
      return;
    }
    if (s.gesperrt(true)) return this.msg("TEST NICHT", "MOEGLICH");
    if (s.atFloor() === verboten) return this.msg("NICHT AUS DIESER", "HALTESTELLE");
    start2();
    this.home();
  }
  ucmTest(dir) {
    const s = this.sim;
    if (s.gesperrt(true) || s.v || s.atFloor() < 0) return this.msg("TEST NICHT", "MOEGLICH");
    s.calls.clear();
    s.innen.clear();
    s.playerCalls.clear();
    s.ucmTest = dir;
    this.home();
  }
  stoermeldungen() {
    const s = this.sim, out = [];
    if (s.blockiert) out.push(s.blockiert.toUpperCase());
    const sk = s.skText();
    if (sk !== "GESCHLOSSEN") out.push(sk);
    if (!s.carLight()) out.push("KABINENLICHT FEHLER");
    if (s.aussenAus) out.push("AUSSENSTEUERUNG AUS");
    return out.length ? out.slice(0, 3) : ["KEINE"];
  }
  shiftKey(k2) {
    const s = this.sim, n = s.near();
    if (k2 === "up" && n < N - 1) this.ruf(n + 1);
    if (k2 === "down" && n > 0) this.ruf(n - 1);
    if (k2 === "right") s.cRechts = naechstes(s.cRechts);
    if (k2 === "left") s.cLinks = naechstes(s.cLinks);
    if (k2 === "enter") this.seite(() => ["INFO FST-2XT", "HW Rev. D3.1b", "SW LiftSim 1.0", "AUFTRAG 000000"]);
  }
  single(k2) {
    const s = this.sim, v = this.view;
    if (!v) {
      if (s.testfahrt && (k2 === "up" || k2 === "down")) {
        s.testZiel = Math.max(0, Math.min(N - 1, s.testZiel + (k2 === "up" ? 1 : -1)));
        return;
      }
      if (s.testfahrt && k2 === "enter") return this.ruf(s.testZiel);
      if (k2 === "up") return this.ruf(N - 1);
      if (k2 === "down") return this.ruf(0);
      if (k2 === "left") {
        s.aussenAus = !s.aussenAus;
        return;
      }
      if (k2 === "right") return this.open("Testmenü", TESTMENUE);
      if (k2 === "enter") return this.open("HAUPTMENUE", HAUPTMENUE, 6);
      if (k2 === "drive") {
        this.stack.push({ v: "dcp" });
        return;
      }
      if (k2 === "func") return this.open("FUNKTIONEN", FUNKTIONEN);
      return;
    }
    switch (v.v) {
      case "menu": {
        const n = v.items.length;
        if (k2 === "up" || k2 === "fup") v.sel = (v.sel + n - 1) % n;
        else if (k2 === "down" || k2 === "fdown") v.sel = (v.sel + 1) % n;
        else if (k2 === "left" || k2 === "func") this.back();
        else if (k2 === "enter" || k2 === "right" || k2 === "select") {
          const it = v.items[v.sel];
          if (it.sub) this.open(nameOf(it, s).toUpperCase(), it.sub);
          else if (it.run) it.run(this);
          else this.msg(nameOf(it, s).toUpperCase().slice(0, 20), "NICHT SIMULIERT");
        }
        return;
      }
      case "fehler":
        if (k2 === "up") v.i = Math.max(0, v.i - 1);
        else if (k2 === "down") v.i = Math.min(Math.max(0, s.log.length - 1), v.i + 1);
        else if (k2 === "left" || k2 === "enter") this.back();
        return;
      case "frage":
        if (k2 === "right") v.armed = true;
        else if (k2 === "left") v.armed = false;
        else if (k2 === "enter") {
          this.back();
          if (v.armed) v.ja(this);
          else this.msg("ABGEBROCHEN");
        }
        return;
      case "dcp":
        if (k2 === "drive" || k2 === "left") this.back();
        return;
      default:
        this.back();
    }
  }
  /** Die vier Textzeilen A–D, wie sie gerade auf dem Display stehen */
  lines() {
    const s = this.sim;
    if (s.bootT > 0) return ["", center("ALHAMDAN"), center("FST-2XT"), center("SYSTEMSTART ...")];
    let v = this.view;
    if ((v == null ? void 0 : v.v) === "msg" && s.t > v.bis) {
      this.back();
      v = this.view;
    }
    const blink = Math.floor(s.t * 2.5) % 2 === 0;
    if (!v) {
      const d = s.fst();
      return [center(d.a), center(d.b), d.c, d.d];
    }
    switch (v.v) {
      case "menu": {
        const first = Math.max(0, Math.min(v.sel - 1, v.items.length - 3));
        const rows = v.items.slice(first, first + 3).map((it, i) => `${first + i === v.sel && blink ? ">" : " "}${" ".repeat(v.indent)}${nameOf(it, s)}`.slice(0, 20));
        return [v.titel, ...rows, "", ""].slice(0, 4);
      }
      case "seite":
        return [...v.zeilen(this), "", "", ""].slice(0, 4).map((z, i) => i === 0 ? center(z) : z);
      case "msg":
        return [...v.zeilen, "", "", ""].slice(0, 4).map(center);
      case "frage":
        return [center(v.titel), center("SICHER?"), center(v.armed ? "JA" : "NEIN"), "► = JA, ENTER = OK"];
      case "dcp": {
        const rpm = Math.round(Math.abs(s.v) * 2 / (Math.PI * 0.24) * 60);
        return [center("DCP  UMRICHTER"), center(s.v ? "FAHRT" : "STILLSTAND"), ` v = ${Math.abs(s.v).toFixed(2)} m/s`, ` n = ${rpm} 1/min`];
      }
      case "fehler": {
        const n = s.log.length, e = s.log[Math.min(v.i, n - 1)];
        if (!e) return [center("FEHLERLISTE"), "", center("KEINE EINTRAEGE"), ""];
        const p5 = (x) => String(x).padStart(5, "0");
        const code = CODE[e.text] ? ` [${String(CODE[e.text]).padStart(3, "0")}]` : "";
        return [`FEHLER[${p5(n - v.i)}/${p5(n)}]`, `${datum(e.t)} ${clock(e.t)}${code}`, e.text.slice(0, 20), `ETAGE: ${String(e.etage).padStart(2, "0")} V00 R00 I00`];
      }
    }
  }
  /** Grafikfeld unter den Textzeilen */
  gfx() {
    const s = this.sim, ys = [...Array(N).keys()].map(floorY), eps = 5e-3;
    let up = ys.findIndex((y) => y > s.carY + eps);
    if (up < 0) up = N - 1;
    let dn = 0;
    ys.forEach((y, k2) => {
      if (y <= s.carY + eps) dn = k2;
    });
    const v = Math.abs(s.v), takt = v < 0.15 ? 0.5 : 1;
    return {
      rot: v > 0.2,
      pfeil: v >= 0.5 || s.t * takt % 1 < 0.5,
      up: s.v > 0.01,
      down: s.v < -0.01,
      zone: Math.abs(s.carY - floorY(s.near())) < 0.2,
      floor: s.near(),
      v: Math.abs(s.v),
      upD: Math.max(0, ys[up] - s.carY),
      upF: up,
      dnD: Math.max(0, s.carY - ys[dn]),
      dnF: dn
    };
  }
  leds() {
    const s = this.sim, sk = s.ledState();
    return { fst: s.on(), status: s.on() && s.bootT <= 0, error: s.on() && !!s.blockiert, sk };
  }
}
const SCR = { x: 283, y: 192, w: 312, h: 423 };
const CYAN = "#8ae2ff", YEL = "#f2ee6a", GRN = "#a6ff9e";
const SK_LEDS = [["SKZU", "SKZU"], ["SPB", "SPB"], ["SPA", "SPA"], ["TKA", "TKA"], ["TKB", "TKB"], ["TKC", "TKC"], ["NH", "NHLT"], ["FKNH", "FKNHLT"]];
const cache$2 = /* @__PURE__ */ new Map();
function drawFront(g, w, h, f2, hover2 = null) {
  let st = cache$2.get(`${w}x${h}`);
  if (!st) {
    st = document.createElement("canvas");
    st.width = w;
    st.height = h;
    const sg2 = st.getContext("2d");
    sg2.scale(w / FW, h / FH);
    drawStatic(sg2);
    cache$2.set(`${w}x${h}`, st);
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(st, 0, 0);
  g.setTransform(w / FW, 0, 0, h / FH, 0, 0);
  for (const b of KEYS) drawKey(g, b, f2.down.has(b.k), hover2 === b.k);
  const l = f2.leds();
  led(g, 845, 198, l.fst, false);
  led(g, 845, 256, l.status, false);
  led(g, 843, 314, l.error, true);
  led(g, 842, 427, false, false);
  led(g, 840, 525, false, false);
  SK_LEDS.forEach(([, key2], i) => led(g, 42 + i * 54.4, 1173, !!l.sk[key2], false));
  drawScreen(g, f2);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
function rr$1(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}
function drawStatic(g) {
  g.fillStyle = "#1d4f33";
  g.fillRect(0, 0, FW, FH);
  let seed = 7;
  const rnd2 = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) {
    const right = i % 2 === 0, x = right ? 900 + rnd2() * 60 : 460 + rnd2() * 500, y = right ? rnd2() * FH : 1222 + rnd2() * 98;
    g.fillStyle = ["#c9c3b2", "#1b1b1b", "#8a6a3a", "#d8d8d8", "#3a6fbf"][Math.floor(rnd2() * 5)];
    g.fillRect(x, y, 4 + rnd2() * 14, 3 + rnd2() * 8);
  }
  for (const [x, y] of [[928, 92], [920, 680], [915, 1240]]) {
    g.fillStyle = "#b8964a";
    g.beginPath();
    g.arc(x, y, 40, 0, 7);
    g.fill();
    g.fillStyle = "#9a9c9e";
    g.beginPath();
    for (let i = 0; i < 6; i++) g.lineTo(x + 24 * Math.cos(i * Math.PI / 3), y + 24 * Math.sin(i * Math.PI / 3));
    g.fill();
    g.fillStyle = "#6d6f71";
    g.beginPath();
    g.arc(x, y, 11, 0, 7);
    g.fill();
  }
  g.fillStyle = "#2864ae";
  g.beginPath();
  g.moveTo(0, 10);
  g.lineTo(895, 10);
  g.lineTo(895, 1215);
  g.lineTo(455, 1215);
  g.lineTo(455, 1300);
  g.lineTo(0, 1300);
  g.fill();
  g.fillStyle = "#e4e9f0";
  g.beginPath();
  g.moveTo(245, 190);
  g.lineTo(300, 190);
  g.lineTo(300, 310);
  g.lineTo(262, 310);
  g.quadraticCurveTo(212, 310, 212, 360);
  g.lineTo(212, 705);
  g.quadraticCurveTo(212, 755, 262, 755);
  g.lineTo(520, 755);
  g.quadraticCurveTo(562, 755, 562, 797);
  g.lineTo(562, 960);
  g.quadraticCurveTo(562, 1002, 520, 1002);
  g.lineTo(240, 1002);
  g.quadraticCurveTo(162, 1002, 162, 924);
  g.lineTo(162, 268);
  g.quadraticCurveTo(162, 190, 245, 190);
  g.fill();
  g.fillStyle = "#a9c4e5";
  g.beginPath();
  g.moveTo(598, 315);
  g.lineTo(640, 315);
  g.quadraticCurveTo(726, 318, 728, 430);
  g.lineTo(728, 540);
  g.quadraticCurveTo(732, 562, 790, 566);
  g.lineTo(790, 580);
  g.lineTo(728, 580);
  g.lineTo(728, 1002);
  g.lineTo(702, 1002);
  g.quadraticCurveTo(658, 1002, 658, 958);
  g.lineTo(658, 655);
  g.quadraticCurveTo(658, 600, 603, 600);
  g.fill();
  g.fillStyle = "#aeb3b8";
  g.fillRect(0, 48, 96, 118);
  g.fillStyle = "#d6d9dc";
  g.fillRect(0, 48, 96, 10);
  g.fillStyle = "#34373a";
  g.fillRect(8, 64, 80, 94);
  g.fillStyle = "#c8a64a";
  for (let i = 0; i < 8; i++) g.fillRect(16 + i * 8.6, 66, 4, 18);
  g.strokeStyle = "#fff";
  g.lineWidth = 4;
  g.strokeRect(28, 186, 22, 16);
  g.strokeRect(8, 222, 20, 14);
  g.strokeRect(52, 222, 20, 14);
  g.beginPath();
  g.moveTo(39, 202);
  g.lineTo(39, 212);
  g.moveTo(18, 222);
  g.lineTo(18, 212);
  g.lineTo(62, 212);
  g.lineTo(62, 222);
  g.stroke();
  dotLogo(g, "FST-2XT", 115, 70, 285, 65);
  g.fillStyle = "#e8e8e6";
  rr$1(g, 775, 25, 115, 34, 4);
  g.fill();
  g.fillStyle = "#222";
  g.font = "bold 28px Arial";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("-A1", 832, 43);
  g.fillStyle = "#fff";
  g.font = "bold 24px Arial";
  g.textAlign = "right";
  g.fillText("FST", 815, 198);
  g.fillText("STATUS", 815, 256);
  g.fillText("ERROR", 815, 314);
  for (const y of [427, 525]) usb(g, 755, y);
  g.fillStyle = "#101214";
  rr$1(g, 277, 185, 324, 437, 7);
  g.fill();
  g.fillStyle = "#3270bd";
  g.strokeStyle = "#5e93d6";
  g.lineWidth = 2;
  rr$1(g, 487, 1112, 206, 48, 3);
  g.fill();
  g.stroke();
  g.fillStyle = "#2c66b2";
  g.fillRect(487, 1162, 206, 38);
  g.strokeRect(487, 1162, 206, 38);
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.font = "bold 28px Arial";
  g.fillText("G 558/1", 590, 1137);
  g.font = "bold 15px Arial";
  g.fillText("TÜV-A-AT-1/11/288TSA3/3", 590, 1182);
  g.font = "bold 17px Arial";
  g.fillText("Rev. D3.1b", 823, 1197);
  g.font = "bold 15px Arial";
  g.textAlign = "right";
  SK_LEDS.forEach(([lab], i) => {
    g.save();
    g.translate(42 + i * 54.4 + 8, 1173 + 30);
    g.rotate(-Math.PI / 4);
    g.fillText(lab, 0, 0);
    g.restore();
  });
  g.textAlign = "left";
  g.font = "bold 17px Arial";
  g.fillText("Sicherheitskreis / safety circuit", 118, 1268);
}
function dotLogo(g, text2, x, y, w, h) {
  const c = document.createElement("canvas");
  c.width = 90;
  c.height = 24;
  const o = c.getContext("2d");
  o.fillStyle = "#fff";
  o.font = "bold 17px Arial";
  o.textBaseline = "top";
  o.fillText(text2, 1, 2);
  const d = o.getImageData(0, 0, 90, 24).data;
  let x0 = 90, x1 = 0, y0 = 24, y1 = 0;
  for (let j = 0; j < 24; j++) for (let i = 0; i < 90; i++) if (d[(j * 90 + i) * 4 + 3] > 110) {
    x0 = Math.min(x0, i);
    x1 = Math.max(x1, i);
    y0 = Math.min(y0, j);
    y1 = Math.max(y1, j);
  }
  const sx2 = w / (x1 - x0 + 1), sy2 = h / (y1 - y0 + 1);
  g.fillStyle = "#fff";
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (d[(j * 90 + i) * 4 + 3] > 110) {
    g.beginPath();
    g.arc(x + (i - x0 + 0.5) * sx2, y + (j - y0 + 0.5) * sy2, Math.min(sx2, sy2) * 0.4, 0, 7);
    g.fill();
  }
}
function usb(g, x, y) {
  g.strokeStyle = "#fff";
  g.fillStyle = "#fff";
  g.lineWidth = 4;
  g.beginPath();
  g.arc(x, y, 6, 0, 7);
  g.fill();
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + 44, y);
  g.stroke();
  g.beginPath();
  g.moveTo(x + 54, y);
  g.lineTo(x + 42, y - 7);
  g.lineTo(x + 42, y + 7);
  g.fill();
  g.beginPath();
  g.moveTo(x + 12, y);
  g.lineTo(x + 20, y - 10);
  g.lineTo(x + 32, y - 10);
  g.stroke();
  g.fillRect(x + 30, y - 14, 8, 8);
  g.beginPath();
  g.moveTo(x + 18, y);
  g.lineTo(x + 26, y + 10);
  g.lineTo(x + 34, y + 10);
  g.stroke();
  g.beginPath();
  g.arc(x + 37, y + 10, 4, 0, 7);
  g.fill();
}
function led(g, x, y, on, red) {
  g.fillStyle = "#cfcfc6";
  g.beginPath();
  g.arc(x, y, 15, 0, 7);
  g.fill();
  g.fillStyle = "#6b6658";
  g.beginPath();
  g.arc(x, y, 11, 0, 7);
  g.fill();
  if (!on) {
    g.fillStyle = "#3e3a30";
    g.beginPath();
    g.arc(x, y, 7, 0, 7);
    g.fill();
    return;
  }
  const gr = g.createRadialGradient(x, y, 1, x, y, 13);
  gr.addColorStop(0, "#ffffff");
  gr.addColorStop(0.45, red ? "#ffb4a0" : "#e8ffc8");
  gr.addColorStop(1, red ? "#ff3a24" : "#7cd94c");
  g.save();
  g.shadowColor = red ? "#ff3a24" : "#9cff6a";
  g.shadowBlur = 18;
  g.fillStyle = gr;
  g.beginPath();
  g.arc(x, y, 12, 0, 7);
  g.fill();
  g.restore();
}
function drawKey(g, b, down, hover2) {
  const x = b.x + (down ? 3 : 0), y = b.y + (down ? 5 : 0), s = KS;
  if (!down) {
    g.fillStyle = b.c === "blue" ? "#1d4682" : "#173a70";
    rr$1(g, b.x + 4, b.y + 7, s, s, 10);
    g.fill();
  }
  const face = { grey: ["#b6b9bc", "#95989c"], cream: ["#f8f5ec", "#e2ddcd"], blue: ["#a2c1e7", "#84a7d4"] }[b.c];
  const gr = g.createLinearGradient(0, y, 0, y + s);
  gr.addColorStop(0, face[0]);
  gr.addColorStop(1, face[1]);
  g.fillStyle = gr;
  rr$1(g, x, y, s, s, 10);
  g.fill();
  if (b.c === "blue") {
    g.strokeStyle = "#3f6aa6";
    g.lineWidth = 2;
    g.stroke();
  }
  if (down) {
    g.fillStyle = "rgba(0,0,0,.3)";
    rr$1(g, x, y, s, s, 10);
    g.fill();
  }
  if (hover2) {
    g.save();
    g.shadowColor = "#fff6a0";
    g.shadowBlur = 16;
    g.strokeStyle = "#fff6a0";
    g.lineWidth = 4;
    rr$1(g, x - 2, y - 2, s + 4, s + 4, 12);
    g.stroke();
    g.restore();
  }
  const cx = x + s / 2, cy = y + s / 2, ink = b.c === "blue" ? "#1c355e" : "#1e1e1e";
  const tri = (dir, w, h, fill) => {
    g.beginPath();
    g.moveTo(cx, cy - dir * h / 2);
    g.lineTo(cx + w / 2, cy + dir * h / 2);
    g.lineTo(cx - w / 2, cy + dir * h / 2);
    g.closePath();
    if (fill) {
      g.fillStyle = ink;
      g.fill();
    } else {
      g.strokeStyle = ink;
      g.lineWidth = 3.5;
      g.stroke();
    }
  };
  if (b.k === "up") tri(1, 36, 30, true);
  else if (b.k === "down") tri(-1, 36, 30, true);
  else if (b.k === "fup") tri(1, 40, 34, false);
  else if (b.k === "fdown") tri(-1, 40, 34, false);
  else if (b.k === "left" || b.k === "right") {
    const d = b.k === "left" ? -1 : 1;
    g.beginPath();
    g.moveTo(cx + d * 15, cy);
    g.lineTo(cx - d * 13, cy - 18);
    g.lineTo(cx - d * 13, cy + 18);
    g.closePath();
    g.fillStyle = ink;
    g.fill();
  } else {
    g.fillStyle = ink;
    g.font = 'bold 25px "Segoe UI", Arial';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(b.t, cx, cy + 1);
  }
}
function cells(g, t2, x0, y, cw) {
  for (let i = 0; i < t2.length; i++) if (t2[i] !== " ") g.fillText(t2[i], x0 + i * cw + cw / 2, y);
}
function drawScreen(g, f2) {
  g.save();
  g.translate(SCR.x, SCR.y);
  g.scale(SCR.w / 240, SCR.h / 320);
  g.fillStyle = "#05070b";
  g.fillRect(0, 0, 240, 320);
  if (!f2.sim.on()) {
    g.restore();
    return;
  }
  const mono = (px2) => `bold ${px2}px Consolas, "Lucida Console", monospace`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = mono(18);
  g.fillStyle = CYAN;
  f2.lines().forEach((t2, i) => cells(g, t2, 10, [17, 39, 60, 82][i], 11));
  if (f2.sim.bootT > 0) {
    g.restore();
    return;
  }
  const d = f2.gfx();
  g.strokeStyle = "#e8e66c";
  g.lineWidth = 2;
  g.strokeRect(6, 95, 228, 222);
  g.fillStyle = d.up && d.pfeil ? "#7aa9ff" : "#3e5f9e";
  g.beginPath();
  g.moveTo(50, 104);
  g.lineTo(72, 137);
  g.lineTo(28, 137);
  g.fill();
  g.fillStyle = d.down && d.pfeil ? "#7aa9ff" : "#3e5f9e";
  g.beginPath();
  g.moveTo(28, 200);
  g.lineTo(72, 200);
  g.lineTo(50, 234);
  g.fill();
  g.fillStyle = d.zone ? "#5be07a" : "#1c3d26";
  g.fillRect(26, 143, 46, 51);
  g.save();
  g.translate(49, 169);
  g.scale(0.78, 1);
  g.fillStyle = d.zone ? "#163a1a" : "#3c6a44";
  g.font = "bold 15px Arial";
  g.fillText("ZONE", 0, 0);
  g.restore();
  g.fillStyle = d.zone ? "#7fe9c9" : "#1f4a3e";
  g.fillRect(27, 247, 47, 53);
  g.strokeStyle = d.zone ? "#d6fff2" : "#2f6656";
  g.lineWidth = 2;
  g.strokeRect(30, 250, 41, 47);
  g.strokeRect(52, 254, 16, 40);
  g.strokeStyle = d.zone ? "#0f7a45" : "#2f6656";
  g.lineWidth = 3;
  g.lineCap = "round";
  g.beginPath();
  g.arc(46, 259, 3.5, 0, 7);
  g.stroke();
  g.beginPath();
  g.moveTo(44, 264);
  g.lineTo(40, 278);
  g.moveTo(43, 268);
  g.lineTo(51, 272);
  g.moveTo(43, 268);
  g.lineTo(36, 270);
  g.moveTo(40, 278);
  g.lineTo(46, 288);
  g.moveTo(40, 278);
  g.lineTo(34, 286);
  g.stroke();
  g.lineCap = "butt";
  g.fillStyle = YEL;
  g.font = mono(44);
  g.fillText(String(d.floor), 104, 176);
  const tempo = d.rot ? "#ff5040" : YEL;
  g.fillStyle = tempo;
  g.font = mono(19);
  g.textAlign = "left";
  g.fillText(`${d.v.toFixed(2)} m/s`, 94, 206);
  g.strokeStyle = YEL;
  g.lineWidth = 2;
  g.strokeRect(95, 220, 108, 16);
  g.fillStyle = tempo;
  g.fillRect(97, 222, 104 * Math.min(1, d.v), 12);
  g.textAlign = "center";
  g.fillStyle = GRN;
  cells(g, `↑${d.upD.toFixed(2)}m(${String(d.upF).padEnd(2)})`, 92, 264, 12);
  cells(g, `↓${d.dnD.toFixed(2)}m(${String(d.dnF).padEnd(2)})`, 92, 292, 12);
  g.restore();
}
const NETZE = /* @__PURE__ */ new Map();
const VERB = [];
const QUELLEN = [];
const FARBE$1 = {
  L: 7159584,
  N: 4032220,
  PE: -1,
  SK: 9592890,
  DC: 12853280,
  GND: 8143012,
  MOT: 1842204,
  SIG: 15769782,
  fremd: 14839838
  // SK braun wie im echten Schrank
};
const farbe = (id) => {
  const n = NETZE.get(id);
  return !n ? 8947848 : n.fremd && n.art === "L" ? FARBE$1.fremd : FARBE$1[n.art];
};
const net = (id, name2, art, o = {}) => {
  NETZE.set(id, { id, name: name2, art, ...o });
};
const verb = (a, b, bmk, zu = () => true, neben = false) => {
  VERB.push({ a, b, bmk, zu, neben });
};
const quelle = (netz, name2, live2) => {
  QUELLEN.push({ netz, name: name2, live: live2 });
};
for (const p of ["L1", "L2", "L3"]) {
  net(`NETZ.${p}`, `Zuleitung ${p} (Hausverteilung → -X1)`, "L", { fremd: true });
  net(`${p}.F1`, `${p} hinter F1 (vor Q1)`, "L", { fremd: true, ende: "F120, Q1" });
  net(`${p}.Q1`, `${p} hinter Hauptschalter Q1`, "L", { ende: p === "L1" ? "F110, K1002, F1000.1" : "F110, K1002" });
  net(`${p}.FU`, `${p} Umrichter-Einspeisung`, "L", { ende: "Umrichter N1 (Wandeleinbau Schachtkopf)" });
  quelle(`NETZ.${p}`, `Hausverteilung ${p}`, (s) => s.netz);
  verb(`NETZ.${p}`, `${p}.F1`, "F1", (s) => s.sich.F1);
  verb(`${p}.F1`, `${p}.Q1`, "Q1", (s) => s.q1);
  verb(`${p}.Q1`, `${p}.FU`, "K1002", (s) => s.k1002());
}
net("NETZ.N", "Neutralleiter N (Zuleitung, N-Klemme -X1)", "N", { fremd: true, ende: "F120, F121, USV-Eingang (-X35.141)" });
quelle("NETZ.N", "Hausverteilung N", (s) => s.netz);
net("PE.ein", "Schutzleiter PE (Zuleitung)", "PE");
quelle("PE.ein", "Haupterdungsschiene", () => true);
net("L.F1000", "USV-Eingang hinter F1000.1 (hinter Q1)", "L", { ende: "USV A1000 (Eingang, -X35.142)" });
verb("L1.Q1", "L.F1000", "F1000.1", (s) => s.sich["F1000.1"]);
net("USV.L", "USV-Ausgang L (-X35.145)", "L", { fremd: true, ende: "F1002" });
quelle("USV.L", "USV A1000 (Ausgang, Netz oder Akku)", (s) => s.usvOut());
net("N.USV", "No_1: N aus der USV (-X35.144)", "N", { fremd: true, ende: "K1000, K1000.1, Notbetrieb-USV (-X70.2), -X31.1, Spulen K1002/K1000.1" });
quelle("N.USV", "USV A1000 (Ausgang N)", (s) => s.usvOut());
net("L.F1002", "USV-Ausgang hinter F1002", "L", { fremd: true, ende: "Q1 33/34, K1000.1" });
verb("USV.L", "L.F1002", "F1002", (s) => s.sich.F1002);
net("L.Lo", "Lo_1: Steuerspannung aus der USV (hinter Q1 33/34)", "L", { ende: "K1000, F5, F110 (Kontakt), Notbetrieb-USV (Eingang -X70.1)" });
verb("L.F1002", "L.Lo", "Q1", (s) => s.q1);
verb("L.F1002", "L1.FU", "K1000.1", (s) => s.k1000_1());
net("L.F4V", "Steuerspannung vor F4 (hinter K1000)", "L", { ende: "F4" });
net("N.F4V", "N Steuerung vor F4 (hinter K1000)", "N", { ende: "F4" });
verb("L.Lo", "L.F4V", "K1000", (s) => !s.k1000());
verb("N.USV", "N.F4V", "K1000", (s) => !s.k1000());
net("L.F4H", "Steuerspannung hinter F4 (vor Z1)", "L", { ende: "F121, Z1" });
net("N.F4H", "N Steuerung hinter F4 (vor Z1)", "N", { ende: "F121, Z1" });
verb("L.F4V", "L.F4H", "F4", (s) => s.sich.F4);
verb("N.F4V", "N.F4H", "F4", (s) => s.sich.F4);
net("L1.F4", "L1a Steuerspannung hinter F4 und Z1 (vor F4.1)", "L", { ende: "G1 Netzteil, F4.1, K7, S101" });
net("N.F4", "N1 Steuerung hinter F4 und Z1 (N-SHK)", "N", { ende: "G1 Netzteil, FST N-SHK (X15.6), Bremsgleichrichter, Y101" });
net("N.K", "N der Schützspulen über die FST (X15.6 → X20.2)", "N", { ende: "Spulen K1, K2, K7, K7.1" });
verb("N.F4", "N.K", "-A1");
verb("L.F4H", "L1.F4", "Z1");
verb("N.F4H", "N.F4", "Z1");
net("USV2.L", "Notbetrieb-USV Ausgang L (-X70.4)", "L", { fremd: true, ende: "F1001" });
quelle("USV2.L", "Notbetrieb-USV (Ausgang)", (s) => s.usv2Out());
net("N.USV2", "Notbetrieb-USV Ausgang N (-X70.5)", "N", { fremd: true, ende: "Q1 21/22" });
quelle("N.USV2", "Notbetrieb-USV (Ausgang N)", (s) => s.usv2Out());
net("L.F1001", "Notbetrieb hinter F1001", "L", { fremd: true, ende: "Q1 11/12 (Öffner), Notbetrieb-Monitor" });
verb("USV2.L", "L.F1001", "F1001", (s) => s.sich.F1001);
net("L.Q1N", "Notbetrieb hinter dem Q1-Öffner 11/12 (nur bei Q1 AUS)", "L", { fremd: true, ende: "S1000, K1000 13/14" });
net("N.Q1N", "N Notbetrieb hinter dem Q1-Öffner 21/22", "N", { fremd: true, ende: "K1000 43/44, Spule K1000" });
verb("L.F1001", "L.Q1N", "Q1", (s) => !s.q1);
verb("N.USV2", "N.Q1N", "Q1", (s) => !s.q1);
net("L.S1000", "Spule K1000 über S1000 (Notbetrieb EIN)", "L", { fremd: true, ende: "K1000 Spule" });
verb("L.Q1N", "L.S1000", "S1000", (s) => s.s1000);
verb("L.Q1N", "L.F4V", "K1000", (s) => s.k1000());
verb("N.Q1N", "N.F4V", "K1000", (s) => s.k1000());
const kette$1 = new Sim().chain;
const SK_NETZ = (p) => p === 0 ? "L1.F4" : `SK.${p}`;
kette$1.forEach((g, i) => {
  const p = i + 1;
  net(SK_NETZ(p), `Sicherheitskreis nach ${g.bmk} (${g.name})`, "SK", p === kette$1.length ? { ende: "K14 „SK geschlossen“, Freigabe der Fahr- und Bremsschütze (FST 20.1–20.5)" } : {});
  verb(SK_NETZ(i), SK_NETZ(p), g.bmk, (s) => s.leitet(i) && !s.offen.has(i));
});
const skNach = (bmk) => SK_NETZ(kette$1.findIndex((g) => g.bmk === bmk) + 1);
verb(skNach("S77.5"), skNach("S3.1"), "S21", (s) => s.umgehung(), true);
const SK_ENDE$1 = SK_NETZ(kette$1.length);
net("L.K1F", "Freigabe hinter dem FST-Kontakt (FST 20.5, -XO.5/-XO.4)", "L", { ende: "Spulen K1, K2 und K7.1, Bremskontakt des Umrichters" });
verb(SK_ENDE$1, "L.K1F", "-A1", (s) => s.schuetze().K1);
net("L.XO3", "Bremsfreigabe des Umrichters (-XO.3)", "L", { ende: "Spule K7" });
verb("L.K1F", "L.XO3", "Umrichter Bremskontakt", (s) => s.schuetze().K7);
net("DC.STO", "+24 V für die sichere Abschaltung (STO) aus dem Umrichter", "DC", { ende: "K1.14, K2.14" });
quelle("DC.STO", "Umrichter N1 (24 V STO)", (s) => liveNetze(s).has("L1.FU"));
net("DC.STOA", "STO Kanal A hinter K1", "DC", { ende: "Umrichter N1 (STO A)" });
net("DC.STOB", "STO Kanal B hinter K2", "DC", { ende: "Umrichter N1 (STO B)" });
verb("DC.STO", "DC.STOA", "K1", (s) => s.schuetze().K1);
verb("DC.STO", "DC.STOB", "K2", (s) => s.schuetze().K2);
net("L.K7", "Bremsspannung 230 V (Eingang beider Gleichrichter)", "L", { ende: "Gleichrichter A7.1 und A7.2" });
verb("L1.F4", "L.K7", "K7", (s) => s.schuetze().K7);
verb("L1.F4", "L.K7", "S143", (s) => s.s143);
net("L.K1000", "Notbetrieb hinter K1000 53/54", "L", { ende: "K140, K141" });
verb("L1.F4", "L.K1000", "K1000", (s) => s.k1000());
net("L.S140", "Spule K140 über S140 (Bremse A lüften)", "L", { ende: "K140 Spule" });
net("L.S141", "Spule K141 über S141 (Bremse B lüften)", "L", { ende: "K141 Spule" });
verb("L1.F4", "L.S140", "S140", (s) => s.s140);
verb("L1.F4", "L.S141", "S141", (s) => s.s141);
for (const [k2, h, kl] of [["1", "K140", 22], ["2", "K141", 25]]) {
  verb("L.K1000", "L.K7", h, (s) => s.schuetze()[h]);
  net(`DC.A7.${k2}`, `Gleichspannung + aus A7.${k2} (vor K7.1)`, "DC", { ende: `K7.1, ${h}` });
  quelle(`DC.A7.${k2}`, `Gleichrichter A7.${k2} (Übererregung)`, (s) => liveNetze(s).has("L.K7"));
  net(`DC.Y1.${k2}`, `Bremsmagnet Y1.${k2} + (hinter K7.1, -X35.${kl})`, "DC", { ende: `Y1.${k2} Bremsmagnet ${k2 === "1" ? "A" : "B"} am Motor` });
  verb(`DC.A7.${k2}`, `DC.Y1.${k2}`, "K7.1", (s) => s.schuetze()["K7.1"]);
  verb(`DC.A7.${k2}`, `DC.Y1.${k2}`, h, (s) => s.schuetze()[h]);
  net(`GND.Y1.${k2}`, `Bremsmagnet Y1.${k2} − (-X35.${kl + 1})`, "GND", { ende: `Y1.${k2} Bremsmagnet ${k2 === "1" ? "A" : "B"} am Motor` });
  quelle(`GND.Y1.${k2}`, `Gleichrichter A7.${k2} (−)`, (s) => liveNetze(s).has("L.K7"));
}
net("LICHT.L", "Einspeisung Licht L (Hausverteilung, -X5.3 und -X5.9)", "L", { fremd: true, ende: "F9, F21" });
net("LICHT.N", "Einspeisung Licht N (Hausverteilung, -X5.2 und -X5.8)", "N", { fremd: true, ende: "F9, F21" });
quelle("LICHT.L", "Hausverteilung (eigener Lichtstromkreis)", (s) => s.netz);
quelle("LICHT.N", "Hausverteilung (eigener Lichtstromkreis)", (s) => s.netz);
net("L.F9", "Schachtlicht und Steckdosen hinter F9", "L", { fremd: true, ende: "Steckdose X110, K72, Schachtlichttaster, Steckdose Notruf-Gateway" });
net("N.F9", "N Schachtlicht hinter F9", "N", { fremd: true, ende: "X110, Schachtleuchten E72" });
net("L.K72", "Schachtlicht hinter K72 (-X5.14, -X5.17)", "L", { fremd: true, ende: "Schachtleuchten E72 (8 Stück an der Schachtwand), Steckdose Grube" });
verb("LICHT.L", "L.F9", "F9", (s) => s.sich.F9);
verb("LICHT.N", "N.F9", "F9", (s) => s.sich.F9);
verb("L.F9", "L.K72", "K72", (s) => s.k72);
net("L.S72", "Schachtlicht-Taster S72 → Spule K72 (-X5.10, -X31.7)", "L", { fremd: true, ende: "K72 A1 (Spannung nur, solange ein Taster gedrückt ist)" });
verb("L.F9", "L.S72", "S72", () => false);
net("L.F21", "Fahrkorblicht hinter F21", "L", { fremd: true, ende: "H71 Schrankleuchte (-X70), -X31.6 Hängekabel" });
net("N.F21", "N Fahrkorblicht hinter F21", "N", { fremd: true, ende: "H71, -X31.5" });
net("L.K10", "Fahrkorblicht hinter K10 (FSM im Inspektionskasten)", "L", { fremd: true, ende: "Fahrkorbleuchten E10 (Spots in der Decke)" });
verb("LICHT.L", "L.F21", "F21", (s) => s.f21);
verb("LICHT.N", "N.F21", "F21", (s) => s.f21);
verb("L.F21", "L.K10", "K10", (s) => !s.lampBad);
net("L.F5", "Türantriebe hinter F5 (-X31.2 Hängekabel)", "L", { ende: "Türsteuergeräte A und B auf dem Fahrkorb" });
net("N.X31", "N Steuerung zum Fahrkorb (-X31.1)", "N", { ende: "Türsteuergeräte A und B" });
verb("L.Lo", "L.F5", "F5", (s) => s.sich.F5);
verb("N.USV", "N.X31", "-X31");
net("L.S101", "Fernauslösung GB hinter S101 (-X35.40)", "L", { ende: "Y101 Magnet am Geschwindigkeitsbegrenzer" });
verb("L1.F4", "L.S101", "S101", (s) => s.y101T > 0);
net("DC.G1", "+24 V aus Netzteil G1 (-X29)", "DC", { ende: "FST -A1 (weiter über X30 und X4), -X24" });
net("GND.G1", "0 V aus Netzteil G1 (-X29)", "GND", { ende: "FST -A1, -X24, -X30" });
quelle("DC.G1", "Netzteil G1 (230 V → 24 V)", (s) => liveNetze(s).has("L1.F4"));
quelle("GND.G1", "Netzteil G1 (Bezugspotential)", (s) => liveNetze(s).has("L1.F4"));
net("DC.X30", "+24 V Hängekabel (X30.1 und X30.22) zum Inspektionskasten", "DC", { ende: "FSM-2 im Inspektionskasten, Lichtgitter, Tableau" });
net("GND.X30", "0 V Hängekabel (X30.11 und X30.12) zum Inspektionskasten", "GND", { ende: "FSM-2 im Inspektionskasten" });
net("DC.X24", "+24 V Schacht (FST 4.1, -X76.1)", "DC", { ende: "Lastmessung im Schacht" });
verb("DC.G1", "DC.X30", "-X30");
verb("GND.G1", "GND.X30", "-X30");
verb("DC.G1", "DC.X24", "-A1");
net("DC.G2", "+24 V gepuffert (G2)", "DC", { ende: "Notruf, Notlicht Fahrkorb, Notbetrieb-Monitor" });
quelle("DC.G2", "Hilfsstromgerät G2 (230 V aus F21, sonst Akku)", () => true);
net("GND.G2", "0 V gepuffert (G2, -X25.6)", "GND", { ende: "Notruf (FST X17.3), Alarmhupe (-X40.1)" });
quelle("GND.G2", "Hilfsstromgerät G2 (Bezugspotential)", () => true);
net("SIG.BUS", "LON-Bus FST ↔ FSM-2 (Hängekabel -X30)", "SIG", { ende: "FSM-2, Fahrkorbtableau, Etagenmodule" });
quelle("SIG.BUS", "FST -A1 Busanschluss", (s) => s.on());
net("MOT.UVW", "Motorleitung U/V/W (Umrichter → Motor M1)", "MOT", { ende: "Motor M1 (Treibscheibe)" });
quelle("MOT.UVW", "Umrichter N1 (Ausgang)", (s) => s.on() && s.faehrt() && !(s.k140() && s.k141()));
net("SIG.ENC", "Geberkabel B1.1 (Motor → Umrichter)", "SIG", { ende: "Umrichter N1" });
quelle("SIG.ENC", "Drehgeber B1.1 am Motor", (s) => s.on());
const pe$1 = [
  ["PE.Tuer", "PE Schranktür (Erdungsband)", "Schranktür"],
  ["PE.Platte", "PE Montageplatte", "Montageplatte"],
  ["PE.G1", "PE Netzteil G1", "G1"],
  ["PE.Z1", "PE Netzfilter Z1", "Z1"],
  ["PE.F120", "PE Überspannungsschutz F120", "F120"],
  ["PE.X0", "PE Schachtgeräte (-X100, -X5)", "Schachttüren, Grubensteuerstelle"],
  ["PE.X70", "PE Schrankleuchte H71", "H71"],
  ["PE.X110", "PE Steckdose X110", "X110"],
  ["PE.X31", "PE Hängekabel (-X31.9) zum Fahrkorb", "Fahrkorbrahmen, Türantriebe, Inspektionskasten"],
  ["PE.FU", "PE Umrichter N1", "Umrichter"],
  ["PE.USV", "PE USV A1000", "USV-Gehäuse"],
  ["PE.E72", "PE Schachtleuchten", "Schachtleuchten"]
];
net("PE.E123", "Potentialausgleich E123 (Schienen, Maschinenrahmen, -XP.1)", "PE", { ende: "Führungsschienen, Maschinenrahmen, Begrenzer" });
for (const [id, name2, ende] of pe$1) {
  net(id, name2, "PE", { ende });
  verb("PE.ein", id, "PE-Schiene");
}
verb("PE.F120", "PE.E123", "F120");
net("PE.M1", "PE Motor (in der Motorleitung)", "PE", { ende: "Motorgehäuse" });
verb("PE.FU", "PE.M1", "Umrichter PE");
function alle(s) {
  return VERB.concat([...s.bridges, ...s.drahtBr].map(([a, b]) => ({ a: SK_NETZ(Math.min(a, b)), b: SK_NETZ(Math.max(a, b)), bmk: "Brücke", zu: () => true })));
}
const weiter$1 = (c, n) => c.a === n || c.b === n && c.a.startsWith("SK.") && n.startsWith("SK.");
let cacheT = NaN, cacheSim = null, cache$1 = /* @__PURE__ */ new Set();
function liveNetze(s) {
  if (s === cacheSim && s.t === cacheT) return cache$1;
  cacheSim = s;
  cacheT = s.t;
  cache$1 = /* @__PURE__ */ new Set();
  const out = cache$1, v = alle(s), todo = [];
  const tot = (n) => s.ab.has(n) || n === SK_NETZ(s.chain.length) && s.offen.has(s.chain.length);
  const add2 = (n) => {
    if (!out.has(n) && !tot(n)) {
      out.add(n);
      todo.push(n);
    }
  };
  for (let round = 0; round < 3; round++) {
    for (const q of QUELLEN) if (!out.has(q.netz) && q.live(s)) add2(q.netz);
    while (todo.length) {
      const n = todo.pop();
      for (const c of v) if (weiter$1(c, n) && c.zu(s)) add2(c.a === n ? c.b : c.a);
    }
  }
  return out;
}
const neuRechnen = () => {
  cacheT = NaN;
};
function spur(s, id) {
  const v = alle(s);
  const bfs = (nurZu) => {
    const eltern = /* @__PURE__ */ new Map();
    for (const qu of QUELLEN) {
      if (eltern.has(qu.netz) || nurZu && !qu.live(s)) continue;
      eltern.set(qu.netz, null);
      const q = [qu.netz];
      while (q.length) {
        const n = q.shift();
        for (const c of v) if (nurZu ? weiter$1(c, n) && c.zu(s) : c.a === n && !c.neben) {
          const b = c.a === n ? c.b : c.a;
          if (!eltern.has(b)) {
            eltern.set(b, { von: n, bmk: c.bmk });
            q.push(b);
          }
        }
      }
    }
    return eltern;
  };
  const plan = bfs(false), e0 = bfs(true), live2 = e0.has(id), e = live2 ? e0 : plan;
  const weg2 = [], ueber = [];
  for (let n = id; n !== void 0; ) {
    weg2.unshift(n);
    const p = e.get(n);
    if (!p) break;
    ueber.unshift(p.bmk);
    n = p.von;
  }
  const netze = new Set(weg2), unten2 = [], drin = /* @__PURE__ */ new Set([id]);
  for (let neu = true; neu; ) {
    neu = false;
    for (const [n, p] of plan) if (p && !drin.has(n) && drin.has(p.von)) {
      drin.add(n);
      netze.add(n);
      unten2.push(n);
      neu = true;
    }
  }
  const qn = QUELLEN.find((q) => q.netz === weg2[0]);
  return { netze, weg: weg2, ueber, quelle: (qn == null ? void 0 : qn.name) ?? weg2[0], unten: unten2, live: live2 };
}
const WANDLER = {
  "USV.L": ["L.F1000", "A1000"],
  "N.USV": ["NETZ.N", "A1000"],
  "USV2.L": ["L.Lo", "USV2"],
  "N.USV2": ["N.USV", "USV2"],
  "DC.G1": ["L1.F4", "G1"],
  "GND.G1": ["N.F4", "G1"],
  "DC.G2": ["L.F21", "G2"],
  "GND.G2": ["N.F21", "G2"],
  "DC.A7.1": ["L.K7", "A7.1"],
  "DC.A7.2": ["L.K7", "A7.2"],
  "GND.Y1.1": ["N.F4", "A7.1"],
  "GND.Y1.2": ["N.F4", "A7.2"],
  "DC.STO": ["L1.FU", "N1"],
  "MOT.UVW": ["L1.FU", "N1"],
  "SIG.BUS": ["DC.G1", "A1"]
};
const ENDET_A1 = /* @__PURE__ */ new Set(["DC.G1", "N.F4"]);
function aderWeg(s, ader2, adern, ist2) {
  const an = (k22, bmk) => bmk === "Brücke" ? /^X100(\.|$)/.test(k22) : ist2(k22, bmk);
  const netz = /* @__PURE__ */ new Map();
  for (const d of adern) {
    let a = netz.get(d.net);
    if (!a) netz.set(d.net, a = []);
    a.push(d);
  }
  const knotenVon = (n2) => (netz.get(n2) ?? []).flatMap((d) => [d.a, d.b]);
  const strecke = (n2, von2, zu, ohne) => {
    const q = [...new Set(knotenVon(n2))].filter((k22) => an(k22, von2)), weg2 = new Map(q.map((k22) => [k22, []]));
    while (q.length) {
      const k22 = q.shift();
      if (zu(k22)) return { teile: weg2.get(k22), k: k22 };
      for (const d of netz.get(n2)) if (d !== ohne) {
        for (const [x, y] of [[d.a, d.b], [d.b, d.a]]) if (x === k22 && !weg2.has(y)) {
          weg2.set(y, [...weg2.get(k22), d]);
          q.push(y);
        }
      }
    }
    return null;
  };
  let { weg: netze, ueber } = spur(s, ader2.net);
  while (WANDLER[netze[0]]) {
    const [n2, bmk] = WANDLER[netze[0]], v = spur(s, n2);
    netze = [...v.weg, ...netze];
    ueber = [...v.ueber, bmk, ...ueber];
  }
  const quelle2 = QUELLE[netze[0]] ?? "", teile = [], abzweige = [], luecken = [];
  let von = quelle2;
  for (let i = 0; i < netze.length - 1; i++) {
    const x = strecke(netze[i], von, (k22) => an(k22, ueber[i]));
    if (x) teile.push(...x.teile);
    else luecken.push(netze[i]);
    von = ueber[i];
  }
  const st = strecke(ader2.net, von, (k22) => k22 === ader2.a || k22 === ader2.b, ader2), nah = (st == null ? void 0 : st.k) ?? (ist2(ader2.b, von) ? ader2.b : ader2.a);
  if (!st && !an(ader2.a, von) && !an(ader2.b, von)) luecken.push(ader2.net);
  teile.push(...(st == null ? void 0 : st.teile) ?? [], ader2);
  let k2 = nah === ader2.a ? ader2.b : ader2.a, n = ader2.net;
  const fertig = new Set(netze), da = /* @__PURE__ */ new Set([nah, k2, ...teile.filter((d) => d.net === n).flatMap((d) => [d.a, d.b])]);
  let draussen = st !== null && !!ader2.kabel && k2 === ader2.b;
  for (; ; ) {
    const hier = (netz.get(n) ?? []).filter((d) => !teile.includes(d) && (d.a === k2 && !da.has(d.b) || d.b === k2 && !da.has(d.a) && !(draussen && d.kabel)));
    const v = VERB.filter((c) => c.a === n && !fertig.has(c.b) && (!c.neben || c.zu(s)) && !(c.bmk === "-A1" && ENDET_A1.has(n)) && ist2(k2, c.bmk) && knotenVon(c.b).some((x) => ist2(x, c.bmk))).sort((x, y) => +y.zu(s) - +x.zu(s))[0];
    if (v) {
      abzweige.push(...hier);
      n = v.b;
      fertig.add(n);
      netze.push(n);
      ueber.push(v.bmk);
      k2 = knotenVon(n).includes(k2) ? k2 : knotenVon(n).find((x) => ist2(x, v.bmk));
      da.clear();
      da.add(k2);
      draussen = false;
      continue;
    }
    if (!hier.length) break;
    const rang = (d) => {
      const o = d.a === k2 ? d.b : d.a;
      return VERB.some((c) => c.a === n && !fertig.has(c.b) && ist2(o, c.bmk)) ? 0 : netz.get(n).some((e) => e !== d && (e.a === o || e.b === o)) ? 1 : 2;
    };
    hier.sort((x, y) => rang(x) - rang(y));
    abzweige.push(...hier.slice(1));
    teile.push(hier[0]);
    draussen || (draussen = !!hier[0].kabel && hier[0].a === k2);
    k2 = hier[0].a === k2 ? hier[0].b : hier[0].a;
    da.add(k2);
  }
  return { teile, netze, ueber, quelle: quelle2, ende: k2, abzweige, luecken };
}
const ALIAS = {
  "PE-Schiene": "X1",
  "Umrichter PE": "N1",
  "Umrichter Bremskontakt": "XO",
  TKC: "A1",
  X30: "A1",
  Y101: "S3.1",
  K14: "A1"
};
const QUELLE = {
  "NETZ.L1": "HV",
  "NETZ.L2": "HV",
  "NETZ.L3": "HV",
  "NETZ.N": "HV",
  "PE.ein": "HV",
  "LICHT.L": "HV",
  "LICHT.N": "HV",
  "USV.L": "A1000",
  "N.USV": "A1000",
  "USV2.L": "A1000",
  "N.USV2": "A1000",
  "DC.A7.1": "A7.1",
  "DC.A7.2": "A7.2",
  "GND.Y1.1": "A7.1",
  "GND.Y1.2": "A7.2",
  "DC.STO": "N1",
  "GND.G2": "G2",
  "DC.G1": "G1",
  "GND.G1": "G1",
  "DC.G2": "G2",
  "SIG.BUS": "A1",
  "MOT.UVW": "N1",
  "SIG.ENC": "M1"
};
const ENDE = {
  "NETZ.L1": ["X1"],
  "NETZ.L2": ["X1"],
  "NETZ.L3": ["X1"],
  "NETZ.N": ["X1", "F120", "A1000"],
  "LICHT.L": ["X5"],
  "LICHT.N": ["X5"],
  "L1.F1": ["F120"],
  "L2.F1": ["F120"],
  "L3.F1": ["F120"],
  "L1.Q1": ["F110"],
  "L2.Q1": ["F110"],
  "L3.Q1": ["F110"],
  "L1.FU": ["N1"],
  "L2.FU": ["N1", "K1000.1"],
  "L3.FU": ["N1"],
  "L1.F4": ["G1"],
  "L.F4H": ["F121"],
  "N.F4H": ["F121"],
  // L2.FU: K1000.1 3/4 legt im Notbetrieb No_1 auf -X1.7
  "N.K": ["K1", "K2", "K7", "K7.1"],
  "N.F4": ["G1", "K140", "K141", "A7.1", "A7.2", "A20"],
  "L.K7": ["A7.1", "A7.2"],
  "DC.Y1.1": ["M1"],
  "DC.Y1.2": ["M1"],
  "GND.Y1.1": ["M1"],
  "GND.Y1.2": ["M1"],
  "L.K1F": ["XO", "K1", "K2", "K7.1"],
  "L.XO3": ["K7"],
  "DC.STOA": ["N1"],
  "DC.STOB": ["N1"],
  "L.F1000": ["A1000"],
  "L.Lo": ["A1000", "F110"],
  "N.USV": ["A1000", "K1002", "K1000.1"],
  "N.Q1N": ["K1000"],
  "L.S1000": ["K1000"],
  "L.S140": ["K140"],
  "L.S141": ["K141"],
  "L.F9": ["X110"],
  "N.F9": ["X110", "K72", "E72", "X72G"],
  "L.K72": ["E72", "X72G"],
  "L.S72": ["K72"],
  "L.F21": ["H71", "X31", "G2"],
  "N.F21": ["H71", "X31", "G2", "E10"],
  "L.K10": ["E10"],
  "L.F5": ["X31", "TA", "TB"],
  "N.X31": ["X31", "TA", "TB"],
  "L.S101": ["S3.1"],
  "DC.G1": ["A1", "K61", "K90.1", "K200", "K7", "P1"],
  "GND.G1": ["A1", "B40"],
  "DC.G2": ["A1", "A20"],
  "GND.G2": ["A1"],
  "DC.X30": ["A20"],
  "GND.X30": ["A20"],
  "DC.X24": ["B24"],
  "SIG.BUS": ["A20"],
  "MOT.UVW": ["M1"],
  "SIG.ENC": ["N1"],
  "PE.Tuer": ["TUER"],
  "PE.Platte": ["PLATTE"],
  "PE.G1": ["G1"],
  "PE.Z1": ["Z1"],
  "PE.F120": ["F120"],
  "PE.X0": ["S77", "S130.1", "S130.2"],
  "PE.X70": ["X70", "H71"],
  "PE.X110": ["X110"],
  "PE.X31": ["X31", "A20"],
  "PE.FU": ["N1"],
  "PE.USV": ["A1000"],
  "PE.E72": ["E72"],
  "PE.E123": ["E123"],
  "PE.M1": ["M1"]
};
ENDE[SK_ENDE$1] = ["A1"];
for (const b of ["S77", "S21", "S77.5", "S6.1", "S3.1", "S120.2", "S120.1", "S130.1"]) (ENDE[_a2 = skNach(b)] ?? (ENDE[_a2] = [])).push("A1");
ENDE[skNach("S77")].push("A20");
const key = (bmk) => {
  const b = bmk.replace(/^-/, "");
  return ALIAS[b] ?? b;
};
const uniq = (a) => [...new Set(a)];
function enden(n) {
  return uniq([
    ...QUELLE[n] ? [QUELLE[n]] : [],
    ...VERB.filter((v) => v.b === n).map((v) => key(v.bmk)),
    ...VERB.filter((v) => v.a === n).map((v) => key(v.bmk)),
    ...ENDE[n] ?? []
  ]).filter((k2) => k2 !== "Brücke");
}
const k = (nr, art, was, blatt, netz, sk) => ({ nr: String(nr), art, was, blatt, netz, sk });
const kName = (l, nr) => l.ohneSchild ? `Block ohne Beschriftung, Klemme ${nr}` : `-${l.id}.${nr}`;
const bk = (nr, art, was, blatt, netz, sk) => ({ ...k(nr, art, was, blatt, netz, sk), innen: true });
const nach = (kk, ziel) => ({ ...kk, ziel });
const B$1 = "Brücke (Platz für weiteren Schachtkontakt, nicht belegt)";
const SW$1 = 1842204, LACHS = 14257522;
const fa = (kk, c, feld2) => ({ ...kk, ...c !== void 0 && { c }, ...feld2 && { feld: feld2 } });
const LEISTEN = [
  { id: "X70", titel: "Klemmleiste Aufzugswärterbereich (Notbetrieb-USV, Schrankleuchte)", feld: "L", k: [
    fa(nach(k(1, "L", "Notbetrieb-USV Eingang L (Lo_1)", 7, "L.Lo"), "A1000"), LACHS),
    nach(k(2, "N", "Notbetrieb-USV Eingang N (No_1)", 7, "N.USV"), "A1000"),
    nach(k(3, "PE", "PE Notbetrieb-USV", 7, "PE.USV"), "A1000"),
    fa(nach(k(4, "L", "Notbetrieb-USV Ausgang L (→ F1001)", 7, "USV2.L"), "A1000"), LACHS),
    nach(k(5, "N", "Notbetrieb-USV Ausgang N (→ Q1 21/22)", 7, "N.USV2"), "A1000"),
    fa(nach(k(14, "N", "Schaltschrankleuchte H71 N", 26, "N.F21"), "H71"), void 0, "R"),
    fa(nach(k(15, "PE", "Schaltschrankleuchte H71 PE", 26, "PE.X70"), "H71"), void 0, "R"),
    fa(nach(k(16, "L", "Schaltschrankleuchte H71 L", 26, "L.F21"), "H71"), void 0, "R")
  ] },
  { id: "X24", titel: "Stützklemmleiste 24 V", kamm: true, br: [["4", "5"], ["14", "15"]], k: [
    k(4, "S", "+24 V Überwachung Stillstand (K7, K7.1, S143 → FST 1.23) und Bremslüftkontakte", 20, "DC.G1"),
    k(5, "S", "+24 V Spulen K61, K90.1, K200, Zähler P1/P2", 21, "DC.G1"),
    k(14, "S", "GND Temperaturfühler B40, Über-/Volllast (-X40.32)", 20, "GND.G1"),
    k(15, "S", "GND Brandfall (-X40.39), Alarmkontakt Notruf-Gateway", 21, "GND.G1")
  ] },
  { id: "X25", titel: "Stützklemmleiste Hilfsstromgerät", k: [
    k(1, "S", "G2 + (24 V gepuffert)", 22, "DC.G2"),
    k(6, "S", "G2 −", 22, "GND.G2")
  ] },
  { id: "X31", titel: "Hängekabel Fahrkorblicht / Schachtlicht / Türantrieb", feld: "O", k: [
    k(9, "PE", "Schutzleiter Hängekabel", 6, "PE.X31"),
    k(8, "L", "Schachtlicht L1 (zum Taster S72)", 25, "L.F9"),
    k(7, "L", "Schachtlicht Taster S72 (→ K72)", 25, "L.S72"),
    k(6, "L", "Fahrkorblicht L1", 6, "L.F21"),
    k(5, "N", "Fahrkorblicht N", 6, "N.F21"),
    k(4, "L", "nicht angeschlossen (Türantrieb L3)", 12),
    k(3, "L", "nicht angeschlossen (Türantrieb L2)", 12),
    k(2, "L", "Türantrieb L1 (hinter F5)", 6, "L.F5"),
    k(1, "N", "Türantrieb N (No_1)", 6, "N.X31")
  ] },
  { id: "X75", titel: "Klemmleiste Lastmesssystem", feld: "O", kamm: true, br: [["5", "6"]], k: [
    k(1, "L", "L1a Versorgung Lastmessung", 14, "L1.F4"),
    k(2, "N", "N1 Versorgung Lastmessung", 14, "N.F4"),
    k(5, "L", "Nothalt Schacht zurück (→ FST 14.7, Steckbrücke von 6)", 18, void 0, "F120"),
    k(6, "L", "Nothalt Schacht hin (von F120 12)", 18, void 0, "F120"),
    k(10, "L", "L Fahrkorblicht-Kreis", 26, "L.F21"),
    k(11, "N", "N Fahrkorblicht-Kreis", 26, "N.F21")
  ] },
  { id: "X76", titel: "Klemmleiste Lastmesssystem 24 V", feld: "O", k: [
    k(1, "S", "+24 V Schacht (FST 4.1)", 7, "DC.X24"),
    k(2, "S", "GND Schacht (FST 4.2)", 7, "GND.G1"),
    fa(k(3, "S", "Funktion am Original nicht erkennbar (rosa Ader)", 41), 15769782),
    fa(k(4, "S", "Funktion nicht beschriftet, vermutlich Telefonleitung a (Varistoren gegen 5 und 5a)", 23), 14272931),
    fa(k(5, "S", "Funktion nicht beschriftet, vermutlich Telefonleitung b (Varistoren gegen 4 und 5a)", 23), 14272931),
    { ...bk("5a", "PE", "Schutzleiterklemme für die Varistoren an 4 und 5", 23), leer: true }
  ] },
  { id: "OHNE", titel: "Vierpoliger Block ohne Beschriftung neben -X76, Funktion unbekannt", feld: "O", ohneSchild: true, k: [
    fa(k(1, "S", "Funktion unbekannt (oben grüngraue, unten weiße Ader)", 41), 9083526),
    fa(k(2, "S", "Funktion unbekannt (oben rotbraune, unten blaue Ader)", 41), 9060400),
    { ...bk(3, "S", "nicht belegt", 41), leer: true },
    { ...bk(4, "S", "nicht belegt", 41), leer: true }
  ] },
  { id: "X23", titel: "Stützklemmleiste 230 V (L1a/N1 hinter F4 und Z1)", kamm: true, br: [["2", "4"], ["4", "9"], ["9", "10"], ["12", "14"], ["14", "19"], ["19", "20"]], k: [
    k(2, "L", "L1a Bremsansteuerung", 11, "L1.F4"),
    k(4, "L", "L1a Zusatzkomponenten 230 V", 14, "L1.F4"),
    k(9, "L", "L1a Sicherheitskreis (→ F4.1)", 16, "L1.F4", ""),
    k(10, "L", "L1a Überwachung", 20, "L1.F4"),
    k(12, "N", "N1 Bremsansteuerung", 11, "N.F4"),
    k(14, "N", "N1 Zusatzkomponenten 230 V", 14, "N.F4"),
    k(19, "N", "N1 Sicherheitskreis (Bezug für alle Messungen)", 16, "N.F4", "N"),
    k(20, "N", "N1 Überwachung", 20, "N.F4")
  ] },
  { id: "XO", titel: "Ausgänge Umrichter (potentialfrei)", feld: "U", kamm: true, br: [["4", "5"]], k: [
    k(1, "S", "Störmeldekontakt Umrichter (O11)", 20),
    k(2, "S", "Störmeldekontakt Umrichter (O14)", 20),
    k(3, "S", "Mechanische Bremse (O24) → Spule K7", 9, "L.XO3"),
    k(4, "S", "Mechanische Bremse (O21) → Spulen K1, K2, K7.1", 9, "L.K1F"),
    k(5, "S", "Regler bereit (O31), Freigabe von FST 20.5", 9, "L.K1F"),
    k(6, "S", "Regler bereit (O34)", 9),
    k(7, "S", "v < 0,2 m/s für Türzone (O41)", 19),
    k(8, "S", "v < 0,2 m/s für Türzone (O44)", 19),
    k(9, "S", "frei programmierbar (O51)", 9),
    k(10, "S", "frei programmierbar (O54)", 9)
  ] },
  { id: "X29", titel: "PE-Verbindung Netzteil G1 (0 V an PE)", k: [k("PE", "PE", "0 V Netzteil G1 fest an PE (bei Isolationsmessung lösen!)", 7, "PE.G1")] },
  // 26 Klemmen, Nummern 4 und 23–27 gibt es nicht (Blatt 41, Foto). Außen (rechts): S77 an 2/3, S3.1 an 6/7, S10.1 an 19/21,
  // Sperrmittel A an 28/29, B an 31/32 (29 = Abgriff dazwischen). FST 15.5 speist 14 und 16. Innen braune Drahtbrücken über die freien Plätze.
  {
    id: "X100",
    titel: "Klemmleiste Sicherheitskreis Schacht",
    feld: "R",
    br: [["7", "8"], ["8", "9"], ["9", "11"], ["11", "12"], ["12", "13"], ["13", "14"], ["16", "17"], ["17", "18"], ["18", "19"], ["21", "22"], ["29", "31"]],
    k: [
      k(1, "PE", "PE NOT-STOP Schachtgrube S77", 16, "PE.X0"),
      k(2, "L", "NOT-STOP Schachtgrube S77 hin (hinter F4.1)", 16, void 0, "F4.1"),
      k(3, "L", "NOT-STOP Schachtgrube S77 zurück (→ FST 15.3)", 16, void 0, "S77"),
      k(5, "PE", "PE Begrenzerschalter S3.1", 18, "PE.X0"),
      k(6, "L", "Begrenzerschalter S3.1 hin (von FST 14.8)", 18, void 0, "S6.1"),
      k(7, "L", "Begrenzerschalter S3.1 zurück (Brücke bis 14)", 18, void 0, "S3.1"),
      bk(8, "L", B$1, 18, void 0, "S3.1"),
      bk(9, "L", B$1, 18, void 0, "S3.1"),
      k(10, "PE", "PE Sicherheitsschalter Schacht", 18, "PE.X0"),
      bk(11, "L", B$1, 18, void 0, "S3.1"),
      bk(12, "L", B$1, 18, void 0, "S3.1"),
      bk(13, "L", B$1, 18, void 0, "S3.1"),
      bk(14, "L", "Begrenzer zurück und Ende der Rückhol-Überbrückung (→ FST 15.5)", 18, void 0, "S3.1"),
      k(15, "PE", "PE Sicherheitsschalter Schacht", 18, "PE.X0"),
      bk(16, "L", "Grube hin (von FST 15.5, Brücke bis 19)", 18, void 0, "S3.1"),
      bk(17, "L", B$1, 18, void 0, "S3.1"),
      bk(18, "L", B$1, 18, void 0, "S3.1"),
      k(19, "L", "Reglerschlaffseilschalter S10.1 hin", 18, void 0, "S3.1"),
      k(20, "PE", "PE Reglerschlaffseilschalter S10.1", 18, "PE.X0"),
      k(21, "L", "Reglerschlaffseilschalter S10.1 zurück (Brücke nach 22)", 18, void 0, "S10.1"),
      bk(22, "L", "Grube zurück, weiter zu S141 und S140 (manuelle Bremslüftung)", 18, void 0, "S10.1"),
      k(28, "L", "Sperrmittel hin, Seite A S130.1 (von FST 14.4)", 19, void 0, "S120.1"),
      k(29, "L", "Sperrmittel Abgriff zwischen Seite A und B (→ FST 14.3)", 19, void 0, "S130.1"),
      k(30, "PE", "PE Sperrmittel", 19, "PE.X0"),
      k(31, "L", "Sperrmittel hin, Seite B S130.2 (Brücke von 29)", 19, void 0, "S130.1"),
      k(32, "L", "Sperrmittel zurück, Seite B S130.2 (→ K90.1 → FST 14.2)", 19, void 0, "S130.2")
    ]
  },
  { id: "X1", titel: "Klemmleiste Einspeisung / Motor", feld: "L", k: [
    nach(k(1, "PE", "Einspeisung PE", 7, "PE.ein"), "HV"),
    nach(k(2, "N", "Einspeisung N", 7, "NETZ.N"), "HV"),
    nach(k(3, "L", "Einspeisung L1 (vor F1)", 7, "NETZ.L1"), "HV"),
    nach(k(4, "L", "Einspeisung L2 (vor F1)", 7, "NETZ.L2"), "HV"),
    nach(k(5, "L", "Einspeisung L3 (vor F1)", 7, "NETZ.L3"), "HV"),
    fa(k(6, "L", "Umrichter N1 L1 (hinter K1002)", 8, "L1.FU"), 7159584, "R"),
    fa(k(7, "L", "Umrichter N1 L2 (hinter K1002)", 8, "L2.FU"), SW$1, "R"),
    fa(k(8, "L", "Umrichter N1 L3 (hinter K1002)", 8, "L3.FU"), 9408395, "R"),
    fa(k(10, "PE", "PE Umrichter N1", 8, "PE.FU"), void 0, "R")
  ] },
  { id: "XP", titel: "Potentialausgleich", feld: "R", k: [k(1, "S", "Schutzleiter von F120 zur Potentialausgleichsschiene", 7, "PE.E123")] },
  { id: "X5", titel: "Klemmleiste Fahrkorblicht / Schachtlicht (eigene Einspeisung, vor Q1!)", feld: "L", br: [["1", "7"], ["2", "8"], ["3", "9"]], k: [
    nach(k(1, "PE", "Einspeisung Licht PE (Hausverteilung)", 26), "HV"),
    nach(k(2, "N", "Einspeisung Licht N (Hausverteilung → F21)", 26, "LICHT.N"), "HV"),
    nach(k(3, "L", "Einspeisung Licht L (Hausverteilung → F21)", 26, "LICHT.L"), "HV"),
    bk(7, "PE", "Einspeisung Schachtlicht PE (Brücke von 1)", 25),
    bk(8, "N", "Einspeisung Schachtlicht N (Brücke von 2 → F9)", 25, "LICHT.N"),
    bk(9, "L", "Einspeisung Schachtlicht L (Brücke von 3 → F9)", 25, "LICHT.L"),
    fa(k(10, "L", "Schachtlicht Taster Grube S72 (→ K72 A1)", 25, "L.S72"), SW$1),
    fa(k(11, "L", "Schachtlicht Taster Grube S72 (L)", 25, "L.F9"), SW$1),
    k(12, "PE", "Schachtbeleuchtung E72 PE", 25, "PE.E72"),
    k(13, "N", "Schachtbeleuchtung E72 N", 25, "N.F9"),
    k(14, "L", "Schachtbeleuchtung E72 L (hinter K72)", 25, "L.K72"),
    k(15, "PE", "Steckdose Schachtgrube X72.1 PE", 25, "PE.X0"),
    fa(k(16, "N", "Steckdose Schachtgrube X72.1 N", 25, "N.F9"), SW$1),
    fa(k(17, "L", "Steckdose Schachtgrube X72.1 L (hinter K72)", 25, "L.K72"), SW$1),
    nach(k(23, "PE", "Steckdose Notruf-Gateway X600 PE", 25), "X600"),
    fa(nach(k(24, "N", "Steckdose Notruf-Gateway X600 N", 25, "N.F9"), "X600"), SW$1),
    fa(nach(k(25, "L", "Steckdose Notruf-Gateway X600 L", 25, "L.F9"), "X600"), SW$1)
  ] },
  { id: "X35", titel: "Klemmleiste 60–400 V Komponenten", feld: "L", k: [
    k(21, "PE", "PE Bremsmagnet A Y1.1", 11),
    k(22, "S", "Bremsmagnet A Y1.1 + (aus A7.1 über K7.1)", 11, "DC.Y1.1"),
    k(23, "S", "Bremsmagnet A Y1.1 −", 11, "GND.Y1.1"),
    k(24, "PE", "PE Bremsmagnet B Y1.2", 11),
    k(25, "S", "Bremsmagnet B Y1.2 + (aus A7.2 über K7.1)", 11, "DC.Y1.2"),
    k(26, "S", "Bremsmagnet B Y1.2 −", 11, "GND.Y1.2"),
    k(33, "PE", "PE Zusatzkomponenten 230 V", 14),
    k(34, "N", "N1 Zusatzkomponenten 230 V", 14, "N.F4"),
    k(35, "L", "L1a Zusatzkomponenten 230 V", 14, "L1.F4"),
    k(38, "PE", "PE Fernauslösung Y101", 14),
    k(39, "N", "N1 Fernauslösung Y101", 14, "N.F4"),
    k(40, "L", "Fernauslösung Y101 (hinter S101)", 14, "L.S101"),
    nach(k(140, "PE", "PE USV-Eingang", 8, "PE.USV"), "A1000"),
    nach(k(141, "N", "USV-Eingang N", 8, "NETZ.N"), "A1000"),
    fa(nach(k(142, "L", "USV-Eingang L (hinter F1000.1)", 8, "L.F1000"), "A1000"), LACHS),
    nach(k(143, "PE", "PE USV-Ausgang", 8, "PE.USV"), "A1000"),
    nach(k(144, "N", "USV-Ausgang N", 8, "N.USV"), "A1000"),
    fa(nach(k(145, "L", "USV-Ausgang L (→ F1002)", 8, "USV.L"), "A1000"), LACHS)
  ] },
  // außen an jeder Klemme eine bunte Ader (Steuerleitung), innen schwarz; rote Steckbrücken nach Foto
  { id: "X40", titel: "Klemmleiste 0–60 V (Meldungen, Notruf)", feld: "L", kamm: true, br: [["24", "25"], ["39", "40b"], ["159", "160"]], k: [
    bk(1, "S", "Alarmhupe H24 G2 − (außen nicht angeschlossen)", 22, "GND.G2"),
    bk(2, "S", "Alarmhupe H24 (außen nicht angeschlossen)", 22),
    bk(3, "S", "Notruf potentialfrei weiter (K13.A) (außen nicht angeschlossen)", 23),
    bk(4, "S", "Notruf potentialfrei weiter (K13.A) (außen nicht angeschlossen)", 23),
    bk(5, "S", "Notruf potentialfrei weiter (K13.A) (außen nicht angeschlossen)", 23),
    k(6, "S", "Notruftaster Schachtgrube S24", 22),
    k(7, "S", "Notruftaster Schachtgrube S24", 22),
    k(24, "S", "Bremslüftüberwachung A S150.1 (+24 V von 160, Brücke nach 25)", 20, "DC.G1"),
    bk(25, "S", "Bremslüftüberwachung B S150.2 (24 V über Steckbrücke von 24)", 20),
    k(27, "S", "Bremslüftüberwachung A S150.1 (→ FST 1.19)", 20),
    k(28, "S", "Bremslüftüberwachung B S150.2 (→ FST 1.20)", 20),
    k(32, "S", "Über-/Volllast GND", 20, "GND.G1"),
    k(33, "S", "Überlast B35 (→ FST 1.17)", 20),
    bk(34, "S", "Volllast B37 (→ FST 1.18) (außen nicht angeschlossen)", 20),
    bk(39, "S", "Brandfall S64.1 (GND): kein Brandmelder angeschlossen, Steckbrücke nach 40b", 21, "GND.G1"),
    bk("40b", "S", "Brandfall (→ FST 1.6): über die Brücke immer GND = kein Brand", 21, "GND.G1"),
    bk(63, "S", "Sammelstörmeldung K61 (Mitte) (außen nicht angeschlossen)", 21),
    bk(64, "S", "Sammelstörmeldung K61 (Schließer) (außen nicht angeschlossen)", 21),
    bk(65, "S", "Sammelstörmeldung K61 (Öffner) (außen nicht angeschlossen)", 21),
    bk(159, "S", "+24 V Bremslüftkontakte (von -X24.4, Steckbrücke parallel zu K7)", 20, "DC.G1"),
    bk(160, "S", "+24 V Bremslüftkontakte (→ 24)", 20, "DC.G1"),
    k(181, "S", "Evakuierung Umrichter +24 V", 8),
    k(182, "S", "Evakuierung Umrichter IO8", 8)
  ] }
];
const LEISTE = new Map(LEISTEN.map((l) => [l.id, l]));
function klemme$1(key2) {
  const i = key2.indexOf("."), l = LEISTE.get(key2.slice(0, i));
  const kk = l == null ? void 0 : l.k.find((x) => x.nr === key2.slice(i + 1));
  return l && kk ? { l, k: kk } : void 0;
}
let ac = null;
let master, motorG, motorO = [], tuerG, tuerO, musikG, rausch;
let stumm = false;
let naechsteNote = 0, schritt16 = 0;
function start$1() {
  if (!ac) {
    ac = new AudioContext();
    master = gain(stumm ? 0 : 0.9, ac.destination);
    rausch = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = rausch.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    motorG = gain(0, master);
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    lp.connect(motorG);
    for (const m of [1, 2.01]) {
      const o = ac.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = 50 * m;
      o.connect(gain(m === 1 ? 0.6 : 0.3, lp));
      o.start();
      motorO.push(o);
    }
    endlos(lp, "bandpass", 900, 0.25);
    tuerG = gain(0, master);
    endlos(tuerG, "lowpass", 260, 1.4);
    tuerO = ac.createOscillator();
    tuerO.type = "triangle";
    tuerO.frequency.value = 80;
    tuerO.connect(gain(0.18, tuerG));
    tuerO.start();
    musikG = gain(0, master);
  }
  if (ac.state === "suspended") void ac.resume();
}
function schweig() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}
function umschalten$1() {
  stumm = !stumm;
  if (stumm) schweig();
  if (ac) master.gain.value = stumm ? 0 : 0.9;
  return stumm;
}
function gain(v, ziel) {
  const g = ac.createGain();
  g.gain.value = v;
  g.connect(ziel);
  return g;
}
function endlos(ziel, typ, f2, v) {
  const q = ac.createBufferSource();
  q.buffer = rausch;
  q.loop = true;
  const fi = ac.createBiquadFilter();
  fi.type = typ;
  fi.frequency.value = f2;
  q.connect(fi);
  fi.connect(gain(v, ziel));
  q.start();
}
function ton(f2, dauer, v, typ = "sine", bei = 0, ziel = master, f22) {
  if (!ac) return;
  const t2 = ac.currentTime + bei, o = ac.createOscillator(), g = gain(0, ziel);
  o.type = typ;
  o.frequency.setValueAtTime(f2, t2);
  if (f22) o.frequency.exponentialRampToValueAtTime(f22, t2 + dauer);
  g.gain.setValueAtTime(0, t2);
  g.gain.linearRampToValueAtTime(v, t2 + 8e-3);
  g.gain.exponentialRampToValueAtTime(1e-4, t2 + dauer);
  o.connect(g);
  o.start(t2);
  o.stop(t2 + dauer + 0.05);
}
function stoss(f2, dauer, v, typ = "bandpass", bei = 0) {
  if (!ac) return;
  const t2 = ac.currentTime + bei, q = ac.createBufferSource(), fi = ac.createBiquadFilter(), g = gain(0, master);
  q.buffer = rausch;
  fi.type = typ;
  fi.frequency.value = f2;
  q.connect(fi);
  fi.connect(g);
  g.gain.setValueAtTime(v, t2);
  g.gain.exponentialRampToValueAtTime(1e-4, t2 + dauer);
  q.start(t2, Math.random() * 0.5);
  q.stop(t2 + dauer + 0.02);
}
function klick(v = 1) {
  stoss(3500, 0.025, 0.5 * v, "highpass");
  ton(1900, 0.02, 0.12 * v, "square");
}
function klack(v = 1) {
  ton(140, 0.07, 0.35 * v, "triangle", 0, master, 70);
  stoss(900, 0.05, 0.4 * v);
}
function bremse(auf2, v = 1) {
  for (const bei of [0, 0.035]) {
    stoss(auf2 ? 4200 : 2600, 0.03, 0.55 * v, "highpass", bei);
    ton(auf2 ? 210 : 150, 0.08, 0.4 * v, "triangle", bei, master, auf2 ? 110 : 60);
    ton(auf2 ? 2900 : 2300, 0.05, 0.05 * v, "square", bei);
  }
}
function tuerAnschlag(v = 1) {
  ton(110, 0.14, 0.1 * v, "sine", 0, master, 70);
  stoss(380, 0.06, 0.08 * v, "lowpass");
}
function gong() {
  ton(784, 1.4, 0.18);
  ton(1568, 0.6, 0.04);
  ton(659, 1.8, 0.18, "sine", 0.45);
  ton(1318, 0.7, 0.04, "sine", 0.45);
}
function piep() {
  ton(1e3, 0.09, 0.12, "square");
}
function klingeln() {
  for (const b of [0, 2.2]) {
    ton(440, 1, 0.1, "sine", b);
    ton(480, 1, 0.1, "sine", b);
  }
  ton(880, 0.25, 0.1, "sine", 4.3);
}
function tod(art = "kipp") {
  if (art === "strom") {
    ton(100, 0.75, 0.2, "sawtooth", 0, master, 85);
    ton(150, 0.75, 0.1, "square", 0, master, 120);
    for (let i = 0; i < 10; i++) stoss(2500 + Math.random() * 3500, 0.03, 0.55, "highpass", i * 0.07 + Math.random() * 0.04);
  } else if (art === "quetsch") {
    ton(85, 0.9, 0.4, "sawtooth", 0, master, 35);
    stoss(500, 0.6, 0.9, "bandpass");
    stoss(2200, 0.08, 0.5, "bandpass", 0.12);
    ton(1230, 1.4, 0.05, "sine", 0.02);
    ton(1717, 1.1, 0.04, "sine", 0.02);
  } else if (art === "sturz") {
    stoss(140, 0.5, 1, "lowpass");
    ton(55, 0.6, 0.7, "sine", 0, master, 28);
    stoss(2600, 0.05, 0.45, "bandpass", 0.03);
  } else stoss(700, 0.5, 0.25, "bandpass");
  for (const [b, v] of [[1.5, 0.55], [2.35, 0.4], [3.45, 0.25]]) {
    ton(62, 0.13, v, "sine", b, master, 40);
    ton(55, 0.16, v * 0.7, "sine", b + 0.2, master, 38);
  }
  ton(4300, 3.2, 0.02, "sine", 0.4);
  for (const f2 of [311, 370, 415]) ton(f2, 3, 0.05, "triangle", 0.6, master, f2 * 0.6);
}
function aufprall(h) {
  const v = Math.min(1, h / 3);
  stoss(180, 0.25, 0.4 + v * 0.6, "lowpass");
  ton(70, 0.25, 0.3 * v, "sine", 0, master, 40);
}
function schritt(v = 1) {
  stoss(300 + Math.random() * 250, 0.07, 0.22 * v, "lowpass");
}
const AKK = [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [50, 62, 65, 69, 72], [43, 55, 59, 62, 65]];
const MEL = [76, 0, 74, 72, 74, 0, 76, 79, 76, 0, 72, 0, 69, 72, 74, 0, 77, 0, 76, 74, 72, 0, 74, 0, 71, 72, 74, 0, 79, 0, 0, 0];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
function musik() {
  const ACHTEL = 0.25;
  while (naechsteNote < ac.currentTime + 0.4) {
    const bei = naechsteNote - ac.currentTime, i = schritt16 % 32, takt = Math.floor(i / 8) % 4, a = AKK[takt];
    if (bei > -0.05) {
      if (i % 8 === 0) {
        a.slice(1).forEach((n) => ton(hz(n), 1.9, 0.05, "triangle", bei, musikG));
        ton(hz(a[0]), 0.9, 0.14, "sine", bei, musikG);
      }
      if (i % 8 === 4) ton(hz(a[0] + 7), 0.8, 0.1, "sine", bei, musikG);
      if (i % 8 === 3 || i % 8 === 6) a.slice(2, 4).forEach((n) => ton(hz(n), 0.25, 0.03, "triangle", bei, musikG));
      if (MEL[i]) ton(hz(MEL[i]), 0.45, 0.07, "sine", bei, musikG);
    }
    naechsteNote += ACHTEL;
    schritt16++;
  }
}
function loop(z) {
  if (!ac || ac.state !== "running") return;
  const t2 = ac.currentTime, k2 = 0.08;
  motorG.gain.setTargetAtTime(Math.min(1, z.motor * 1.3) * z.motorLaut * 0.22, t2, k2);
  for (const [i, o] of motorO.entries()) o.frequency.setTargetAtTime((38 + 70 * z.motor) * (i ? 2.01 : 1), t2, k2);
  tuerG.gain.setTargetAtTime(Math.min(1, z.tuer) * 0.05, t2, 0.12);
  tuerO.frequency.setTargetAtTime(60 + 70 * Math.min(1, z.tuer), t2, 0.15);
  musikG.gain.setTargetAtTime(z.musik * 0.5, t2, 0.6);
  if (naechsteNote < t2) naechsteNote = t2 + 0.05;
  musik();
}
function hover() {
  ton(1500, 0.035, 0.025, "sine");
}
function wahl() {
  ton(988, 0.5, 0.11);
  ton(1319, 0.7, 0.09, "sine", 0.11);
  stoss(4e3, 0.02, 0.15, "highpass");
}
function auf() {
  ton(180, 0.35, 0.06, "sine", 0, master, 520);
  stoss(1200, 0.25, 0.06, "lowpass");
}
const std$4 = (color, roughness = 0.55, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const still = (o) => {
  o.userData.noHit = true;
  o.raycast = () => {
  };
  return o;
};
const rohr$1 = (r, pts) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal");
  return new THREE.TubeGeometry(c, Math.min(200, Math.max(8, Math.ceil(c.getLength() / 4e-3))), r, 6, false);
};
function tex$1(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"));
  const t2 = new THREE.CanvasTexture(c);
  t2.colorSpace = THREE.SRGBColorSpace;
  t2.anisotropy = 4;
  return t2;
}
function bau() {
  const b = /* @__PURE__ */ new Map();
  const add2 = (m, g, x = 0, y = 0, z = 0) => {
    g.translate(x, y, z);
    let a = b.get(m);
    if (!a) b.set(m, a = []);
    a.push(g);
  };
  return {
    add: add2,
    box: (m, x, y, z, w, h, d) => add2(m, new THREE.BoxGeometry(w, h, d), x, y, z),
    cyl: (m, x, y, z, r, h, ax = "z", seg2 = 16) => {
      const g = new THREE.CylinderGeometry(r, r, h, seg2);
      if (ax === "x") g.rotateZ(Math.PI / 2);
      else if (ax === "z") g.rotateX(Math.PI / 2);
      add2(m, g, x, y, z);
    },
    tube: (m, r, pts) => add2(m, rohr$1(r, pts)),
    fertig: (parent) => {
      for (const [m, gs] of b) parent.add(still(new THREE.Mesh(mergeGeometries(gs), m)));
    }
  };
}
function helfer(world2) {
  const uns = new THREE.MeshBasicMaterial();
  return {
    /** unsichtbarer Treffer-Quader */
    treffer: (parent, x, y, z, w, h, d, hit) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), uns);
      m.position.set(x, y, z);
      m.visible = false;
      parent.add(m);
      world2.hit(m, hit);
      return m;
    },
    /** Fläche mit Canvas-Bild (Aufkleber, Siebdruck) */
    schild: (parent, w, h, px2, draw, x, y, z, ry = 0) => {
      const W = px2, H = Math.round(px2 * h / w);
      const m = still(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex$1(W, H, (g) => draw(g, W, H)), roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })));
      m.position.set(x, y, z);
      m.rotation.y = ry;
      parent.add(m);
      return m;
    },
    led: (parent, x, y, z, r, c) => {
      const m = new THREE.MeshStandardMaterial({ color: 3815990, emissive: c, emissiveIntensity: 0, roughness: 0.3 });
      parent.add(still(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 4e-3, 12).rotateX(Math.PI / 2).translate(x, y, z), m)));
      return m;
    }
  };
}
const POWER_TXT = "POWER grün: Netz da, Akku wird geladen · grün blinkend: Akkubetrieb, Akku gut · rot blinkend: Akkubetrieb, Akku fast leer · rot: Akku defekt, hochohmig oder nicht angeschlossen.";
const GSM_TXT = "GSM blinkt: sucht das Mobilfunknetz (SIM-Karte und PIN prüfen) · kurze Blitze: eingebucht und bereit · leuchtet: Gespräch läuft.";
function buildGsm(world2, cab) {
  const s = world2.sim, g = s.gsm, { treffer, schild, led: led2 } = helfer(world2);
  const GX = -0.49, GY2 = 1.42, W = 0.155, H = 0.217, ZW = -0.115, TD = 0.035, DD = 0.026;
  const L = GX - W / 2, R2 = GX + W / 2, B2 = GY2 - H / 2, T2 = GY2 + H / 2, ZB = ZW + 3e-3, ZP = ZB + 8e-3 + 16e-4;
  const u = (x) => GX + x, v = (y) => GY2 + y;
  const weiss = std$4(15856108, 0.5), grau = std$4(13816782, 0.6), schwarz = std$4(1381653, 0.5), gruen = std$4(3116863, 0.5), blau = std$4(2773172, 0.5);
  const gold = std$4(13218410, 0.35, 0.8), silber = std$4(12567495, 0.3, 0.8), gelb = std$4(15122970, 0.5), rot = std$4(12853280, 0.5), dunkel = std$4(2895150, 0.6);
  const dose = std$4(9277587, 0.55), galv = std$4(11120048, 0.4, 0.6);
  const ut = bau();
  ut.box(grau, GX, GY2, ZW + 15e-4, W, H, 3e-3);
  ut.box(weiss, L + 15e-4, GY2, ZW + TD / 2, 3e-3, H, TD);
  ut.box(weiss, R2 - 15e-4, GY2, ZW + TD / 2, 3e-3, H, TD);
  ut.box(weiss, GX, T2 - 15e-4, ZW + TD / 2, W, 3e-3, TD);
  ut.box(weiss, GX, B2 + 15e-4, ZW + TD / 2, W, 3e-3, TD);
  for (const [x, y] of [[-0.065, 0.095], [0.065, 0.095], [-0.065, -0.042], [0.065, -0.042]]) ut.cyl(grau, u(x), v(y), ZB + 4e-3, 3e-3, 8e-3);
  ut.box(std$4(1927736, 0.5), u(0), v(0.027), ZP - 8e-4, 0.14, 0.146, 16e-4);
  const PX2 = (x) => (x + 0.07) * 2e3, PY2 = (y) => (0.1 - y) * 2e3;
  schild(cab, 0.14, 0.146, 280, (c, w, h) => {
    c.fillStyle = "#1d6a38";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#2f8a4c";
    c.lineWidth = 2;
    for (let i2 = 0; i2 < 14; i2++) {
      c.beginPath();
      c.moveTo(20 + i2 * 18, 150 + i2 % 3 * 20);
      c.lineTo(20 + i2 * 18, 200 + i2 % 4 * 12);
      c.lineTo(40 + i2 * 16, 260);
      c.stroke();
    }
    c.fillStyle = "#f2f2ea";
    c.font = "bold 13px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const t2 = (s2, x, y, f2 = 13) => {
      c.font = `bold ${f2}px Arial`;
      c.fillText(s2, PX2(x), PY2(y));
    };
    t2("GSM", 0.0402, 0.0325, 8);
    t2("POWER", 0.0585, 0.0325, 9);
    t2("F1 T1A", 0.021, -0.0445, 8);
    t2("MRT", -0.052, -0.0295, 11);
    t2("NRT", -0.027, -0.0295, 11);
    t2("ALARM", 0.055, -0.0275, 10);
    t2("SW401", 0.04, -0.0165, 8);
    t2("SERVICE", 0.04, -0.0295, 8);
    t2("X402", 4e-3, 0.0335, 9);
    t2("SIM", 0.034, 0.012, 9);
    t2("BAT", -5e-3, -0.0335, 9);
    c.strokeStyle = "#f2f2ea";
    c.strokeRect(PX2(0.0365), PY2(-0.0185), 18, 18);
    for (const [x, y] of [[0.038, -0.02], [0.044, -0.02], [0.038, -0.026], [0.044, -0.026]]) {
      c.fillStyle = "#c9b26a";
      c.beginPath();
      c.arc(PX2(x), PY2(y), 2.2, 0, 7);
      c.fill();
    }
    c.fillStyle = "#ffffff";
    c.fillRect(PX2(-0.012), PY2(0.0215), 34, 14);
    c.fillStyle = "#222";
    c.font = "10px Arial";
    c.fillText("GW-V2.5", PX2(-35e-4), PY2(0.018));
  }, u(0), v(0.027), ZP + 1e-4);
  ut.box(blau, u(-0.046), v(0.075), ZP + 0.016, 0.044, 0.04, 0.032);
  ut.box(grau, u(-0.048), v(0.0375), ZP + 6e-3, 0.04, 0.025, 0.012);
  schild(cab, 0.044, 0.04, 176, (c, w, h) => {
    c.fillStyle = "#2a50b4";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff";
    c.font = "bold 22px Arial";
    c.textAlign = "center";
    c.fillText("230V / 12V", w / 2, 60);
    c.fillText("12 VA", w / 2, 100);
  }, u(-0.046), v(0.075), ZP + 0.0322);
  schild(cab, 0.016, 0.014, 64, (c, w, h) => {
    c.fillStyle = "#f2c200";
    c.beginPath();
    c.moveTo(w / 2, 2);
    c.lineTo(w - 2, h - 2);
    c.lineTo(2, h - 2);
    c.closePath();
    c.fill();
    c.strokeStyle = "#111";
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = "#111";
    c.beginPath();
    c.moveTo(34, 18);
    c.lineTo(26, 36);
    c.lineTo(33, 36);
    c.lineTo(28, 50);
    c.lineTo(40, 31);
    c.lineTo(33, 31);
    c.closePath();
    c.fill();
  }, u(-0.048), v(0.0375), ZP + 0.0122);
  ut.box(schwarz, u(0.021), v(-0.036), ZP + 3e-3, 0.026, 8e-3, 6e-3);
  ut.cyl(std$4(15265e3, 0.15), u(0.021), v(-0.036), ZP + 7e-3, 26e-4, 0.014, "x");
  ut.cyl(silber, u(0.0115), v(-0.036), ZP + 7e-3, 29e-4, 4e-3, "x");
  ut.cyl(silber, u(0.0305), v(-0.036), ZP + 7e-3, 29e-4, 4e-3, "x");
  for (const x of [-0.052, -0.027]) {
    ut.box(weiss, u(x), v(-0.012), ZP + 7e-3, 0.022, 0.028, 0.014);
    ut.box(dunkel, u(x), v(-0.01), ZP + 0.0142, 0.011, 0.016, 1e-3);
    ut.box(gruen, u(x), v(-0.037), ZP + 6e-3, 0.016, 0.01, 0.012);
    for (const d of [-4e-3, 4e-3]) ut.cyl(silber, u(x + d), v(-0.037), ZP + 0.0122, 16e-4, 1e-3);
  }
  ut.box(gruen, u(0.055), v(-0.037), ZP + 6e-3, 0.016, 0.01, 0.012);
  for (const d of [-4e-3, 4e-3]) ut.cyl(silber, u(0.055 + d), v(-0.037), ZP + 0.0122, 16e-4, 1e-3);
  const orange = std$4(14258730, 0.5);
  ut.box(schwarz, u(0.021), v(0.0165), ZP + 1e-3, 0.014, 0.014, 2e-3);
  ut.cyl(std$4(1860296, 0.4), u(-0.012), v(0.088), ZP + 0.0125, 0.01, 0.025);
  ut.cyl(silber, u(-0.012), v(0.088), ZP + 0.0252, 88e-4, 5e-4);
  ut.cyl(rot, u(-4e-3), v(0.0585), ZP + 6e-3, 55e-4, 0.012);
  ut.cyl(silber, u(-4e-3), v(0.0585), ZP + 0.0122, 48e-4, 5e-4);
  for (const [x, y] of [[6e-3, 0.077], [0.017, 0.077], [0.058, -0.0125]]) ut.box(orange, u(x), v(y), ZP + 5e-3, 0.0102, 0.02, 0.01);
  for (const x of [-0.011, 0.016]) ut.box(silber, u(x), v(-0.013), ZP + 2e-3, 0.024, 0.032, 4e-3);
  schild(cab, 0.051, 0.032, 204, (c, w, h) => {
    c.fillStyle = "#1d6a38";
    c.fillRect(0, 0, w, h);
    for (const x0 of [0, 108]) {
      c.fillStyle = "#b4b8bb";
      c.fillRect(x0, 0, 96, h);
      c.fillStyle = "#3f4447";
      for (let i2 = 0; i2 < 7; i2++) for (let j = 0; j < 9; j++) {
        c.beginPath();
        c.arc(x0 + 12 + i2 * 12, 14 + j * 12.5, 2.8, 0, 7);
        c.fill();
      }
    }
  }, u(25e-4), v(-0.013), ZP + 42e-4);
  ut.box(gold, u(0.05), v(0.054), ZP + 25e-4, 0.037, 0.038, 5e-3);
  ut.box(silber, u(0.054), v(0.013), ZP + 15e-4, 0.028, 0.018, 3e-3);
  ut.box(schwarz, u(4e-3), v(0.043), ZP + 7e-3, 0.014, 0.013, 0.014);
  ut.box(dunkel, u(4e-3), v(0.043), ZP + 0.0142, 9e-3, 6e-3, 5e-4);
  ut.box(weiss, u(-5e-3), v(-0.04), ZP + 35e-4, 0.012, 6e-3, 7e-3);
  const XF = u(0.0555), ZF = ZW + 0.0175;
  ut.tube(schwarz, 12e-4, [[u(0.034), v(0.066), ZP + 6e-3], [u(0.026), v(0.072), ZP + 0.013], [u(0.044), v(0.086), ZP + 0.014], [XF, T2 - 6e-3, ZF]]);
  ut.cyl(gold, XF, T2 - 4e-3, ZF, 5e-3, 4e-3, "y", 6);
  ut.cyl(gold, XF, T2 + 6e-3, ZF, 45e-4, 0.012, "y");
  ut.cyl(gold, XF, T2 + 2e-3, ZF, 6e-3, 3e-3, "y", 6);
  const powerM = led2(cab, u(0.047), v(0.0315), ZP + 2e-3, 25e-4, 2162496), gsmM = led2(cab, u(0.033), v(0.0315), ZP + 2e-3, 25e-4, 2162496);
  ut.tube(schwarz, 3e-3, [[u(-0.055), v(0.026), ZP + 8e-3], [u(-0.067), v(4e-3), ZP + 0.012], [u(-0.067), v(-0.06), ZB + 9e-3], [u(-0.0645), B2 - 4e-3, ZB + 0.01]]);
  const zm = ZB + 0.012, ZA = ZP + 4e-3;
  ut.tube(std$4(9408917), 35e-4, [[u(-0.05), B2 - 4e-3, zm], [u(-0.05), v(-0.07), zm], [u(-0.05), v(-0.052), zm]]);
  ut.tube(std$4(15658730), 9e-4, [[u(-0.051), v(-0.052), zm], [u(-0.045), v(-0.047), ZA], [u(-0.031), v(-0.047), ZA], [u(-0.031), v(-0.042), ZA]]);
  ut.tube(std$4(7159584), 9e-4, [[u(-0.049), v(-0.052), zm], [u(-0.04), v(-0.049), ZA], [u(-0.023), v(-0.048), ZA], [u(-0.023), v(-0.042), ZA]]);
  ut.tube(gelb, 9e-4, [[u(-0.05), v(-0.053), zm], [u(-0.03), v(-0.0505), ZA + 2e-3], [u(0.051), v(-0.049), ZA + 2e-3], [u(0.051), v(-0.042), ZA]]);
  ut.tube(gruen, 9e-4, [[u(-0.049), v(-0.053), zm], [u(-0.03), v(-0.0515), ZA + 3e-3], [u(0.059), v(-0.0495), ZA + 3e-3], [u(0.059), v(-0.042), ZA]]);
  ut.tube(std$4(3899344), 9e-4, [[u(-0.0505), v(-0.052), zm], [u(-0.057), v(-0.047), ZA], [u(-0.056), v(-0.042), ZA]]);
  ut.tube(std$4(13225166), 9e-4, [[u(-0.0495), v(-0.052), zm], [u(-0.05), v(-0.047), ZA], [u(-0.048), v(-0.042), ZA]]);
  ut.tube(silber, 8e-4, [[u(-0.0495), v(-0.052), zm], [u(-0.044), v(-0.056), zm + 6e-3], [u(-0.043), v(-0.064), zm + 6e-3]]);
  const AX2 = u(0.012), AY2 = v(-0.081), AZ = ZB + 0.0215, AT = AY2 + 0.024, AF = ZB + 0.043;
  ut.box(schwarz, AX2, AY2, AZ, 0.097, 0.048, 0.043);
  ut.box(std$4(789516, 0.8), u(0.032), AY2, AF + 6e-4, 0.012, 0.05, 12e-4);
  ut.box(std$4(789516, 0.8), u(0.032), AT + 6e-4, AZ, 0.012, 12e-4, 0.044);
  ut.box(rot, u(-0.026), AT + 4e-3, AZ, 63e-4, 8e-3, 8e-4);
  ut.box(silber, u(-0.01), AT + 4e-3, AZ, 63e-4, 8e-3, 8e-4);
  schild(cab, 0.06, 0.036, 240, (c, w, h) => {
    c.fillStyle = "#151515";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8e8e8";
    c.textAlign = "left";
    c.font = "bold 34px Arial";
    c.fillText("12V  1,2Ah", 10, 44);
    c.font = "18px Arial";
    c.fillText("Blei-Gel-Akku, wartungsfrei", 10, 78);
    c.fillText("nicht kurzschließen", 10, 104);
    c.font = "bold 22px Arial";
    c.fillText("+", 6, 132);
    c.fillText("−", 40, 132);
  }, u(-3e-3), AY2 + 2e-3, AF + 2e-4);
  const datum2 = (t2) => tex$1(64, 40, (c) => {
    c.fillStyle = "#d42020";
    c.fillRect(0, 0, 64, 40);
    c.fillStyle = "#fff";
    c.font = "bold 22px Arial";
    c.textAlign = "center";
    c.fillText(t2, 32, 28);
  });
  const alt = datum2("03/22"), neu = datum2("12/26");
  const aufkleber = schild(cab, 0.016, 0.01, 64, () => {
  }, u(0.047), AY2 + 0.012, AF + 2e-4);
  aufkleber.material.map = alt;
  const ader2 = (c, pts) => still(new THREE.Mesh(rohr$1(11e-4, pts), std$4(c, 0.5)));
  const dran = [
    ader2(12853280, [[u(-0.026), AT + 8e-3, AZ], [u(-0.034), AT + 0.013, AZ + 6e-3], [u(-0.02), v(-0.044), ZP + 6e-3], [u(-8e-3), v(-0.04), ZP + 7e-3]]),
    ader2(1842204, [[u(-0.01), AT + 8e-3, AZ], [u(-0.014), AT + 0.014, AZ + 8e-3], [u(-4e-3), v(-0.045), ZP + 6e-3], [u(-2e-3), v(-0.04), ZP + 7e-3]])
  ];
  const los = [
    ader2(12853280, [[u(-8e-3), v(-0.04), ZP + 7e-3], [u(-0.018), v(-0.05), ZP + 0.02], [u(-0.03), AY2 + 0.02, AF + 6e-3], [u(-0.032), AY2 + 8e-3, AF + 8e-3]]),
    ader2(1842204, [[u(-2e-3), v(-0.04), ZP + 7e-3], [u(-6e-3), v(-0.051), ZP + 0.02], [u(-0.014), AY2 + 0.016, AF + 6e-3], [u(-0.016), AY2 + 4e-3, AF + 8e-3]])
  ];
  for (const m of [...dran, ...los]) cab.add(m);
  const KZ = ZW + 0.016, AXA = -0.72, AYA = 2.15, KX = XF - 0.025;
  ut.tube(schwarz, 5e-3, [[KX, T2 + 0.075, KZ + 4e-3], [KX, AYA - 0.06, KZ], [KX - 0.02, AYA, KZ], [AXA + 0.04, AYA, KZ], [AXA + 0.012, AYA + 5e-3, KZ + 8e-3], [AXA, AYA + 0.018, ZW + 0.03]]);
  for (let y = T2 + 0.15; y < AYA - 0.08; y += 0.22) ut.box(std$4(2763306, 0.6), KX, y, KZ, 0.014, 5e-3, 0.012);
  for (let x = AXA + 0.1; x < KX - 0.05; x += 0.2) ut.box(std$4(2763306, 0.6), x, AYA, KZ, 5e-3, 0.014, 0.012);
  ut.box(galv, AXA, AYA + 0.01, ZW + 0.0115, 0.03, 0.05, 3e-3);
  ut.box(galv, AXA, AYA + 0.0335, ZW + 0.02, 0.03, 3e-3, 0.04);
  ut.cyl(schwarz, AXA, AYA + 0.041, ZW + 0.03, 0.012, 0.012, "y", 20);
  ut.add(schwarz, new THREE.CylinderGeometry(3e-3, 55e-4, 0.13, 10), AXA, AYA + 0.112, ZW + 0.03);
  const koax = (pts, kx, ky, kz) => {
    const o = new THREE.Group();
    o.add(still(new THREE.Mesh(rohr$1(5e-3, pts), schwarz)));
    o.add(still(new THREE.Mesh(new THREE.CylinderGeometry(68e-4, 68e-4, 0.014, 6), silber)));
    o.children[1].position.set(kx, ky, kz);
    cab.add(o);
    return o;
  };
  const fmeDran = koax([[XF, T2 + 0.02, ZF], [XF, T2 + 0.055, ZF - 2e-3], [XF - 0.025, T2 + 0.075, KZ + 4e-3]], XF, T2 + 0.017, ZF);
  const fmeLos = koax([[XF + 0.03, T2 + 0.012, ZF + 0.02], [XF + 0.02, T2 + 0.05, ZF + 0.01], [XF - 0.025, T2 + 0.075, KZ + 4e-3]], XF + 0.03, T2 + 5e-3, ZF + 0.02);
  const DX = GX + 0.01, DY = 1.08, DF = ZW + 0.045;
  ut.box(dose, DX, DY, ZW + 0.0225, 0.075, 0.075, 0.045);
  ut.cyl(dunkel, DX, DY, DF + 3e-4, 0.025, 2e-3, "z", 28);
  const klappe = new THREE.Group();
  klappe.position.set(DX, DY + 0.034, DF + 4e-3);
  cab.add(klappe);
  klappe.add(still(new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.066, 6e-3).translate(0, -0.033, 3e-3), dose)));
  const stecker = new THREE.Group();
  cab.add(stecker);
  stecker.add(still(new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.032, 24).rotateX(Math.PI / 2).translate(0, 0, 0.016), schwarz)));
  stecker.add(still(new THREE.Mesh(new THREE.CylinderGeometry(45e-4, 6e-3, 0.03, 10).translate(0, -0.03, 0.026), schwarz)));
  const rolle2 = [];
  for (let i2 = 0; i2 <= 30; i2++) {
    const a = Math.PI + i2 / 30 * Math.PI * 5;
    rolle2.push([DX - 0.09 + Math.cos(a) * 0.03, 1.1 - i2 * 15e-4 + Math.sin(a) * 0.03, ZW + 0.012 + i2 % 6 * 15e-4]);
  }
  const netz = (ende) => still(new THREE.Mesh(rohr$1(3e-3, [[u(-0.0645), B2 - 2e-3, ZB + 0.01], [u(-0.0645), B2 - 0.03, ZW + 0.012], [GX - 0.065, 1.23, ZW + 0.012], ...rolle2, ...ende]), schwarz));
  const netzDran = netz([[DX - 0.045, 1.02, ZW + 0.03], [DX, DY - 0.07, DF + 0.03], [DX, DY - 0.045, DF + 0.026]]);
  const netzLos = netz([[DX - 0.045, 1.02, ZW + 0.02], [DX - 0.01, 0.99, ZW + 0.045], [DX, 0.985, ZW + 0.06]]);
  cab.add(netzDran, netzLos);
  ut.tube(std$4(10132638, 0.6), 45e-4, [[DX, DY + 0.036, ZW + 0.02], [DX, 1.2, ZW + 75e-4], [DX + 0.03, 1.24, ZW + 75e-4], [-0.262, 1.24, ZW + 75e-4]]);
  ut.tube(std$4(9408917), 35e-4, [[u(-0.05), B2 - 2e-3, ZB + 0.012], [u(-0.05), 1.29, ZW + 9e-3], [u(-0.03), 1.287, ZW + 75e-4], [-0.262, 1.29, ZW + 75e-4]]);
  ut.fertig(cab);
  const deckel = new THREE.Group();
  deckel.position.set(L, GY2, ZW + TD);
  cab.add(deckel);
  const dk = bau();
  dk.box(weiss, W / 2, 0, DD - 15e-4, W, H, 3e-3);
  dk.box(weiss, 15e-4, 0, DD / 2, 3e-3, H, DD);
  dk.box(weiss, W - 15e-4, 0, DD / 2, 3e-3, H, DD);
  dk.box(weiss, W / 2, H / 2 - 15e-4, DD / 2, W, 3e-3, DD);
  dk.box(weiss, W / 2, -H / 2 + 15e-4, DD / 2, W, 3e-3, DD);
  const praeg = std$4(15198177, 0.45);
  for (const [y, r] of [[0.03, 0.035], [-0.052, 8e-3]]) {
    dk.add(praeg, new THREE.TorusGeometry(r, 16e-4, 6, 48), W / 2, y, DD);
    dk.cyl(praeg, W / 2, y, DD + 4e-4, r - 1e-3, 8e-4, "z", 40);
  }
  dk.fertig(deckel);
  schild(deckel, 0.05, 0.012, 200, (c, w, h) => {
    c.fillStyle = "#f1f1ec";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#1d5fa8";
    c.font = "bold 34px Arial";
    c.textAlign = "right";
    c.fillText("Alhamdan", w - 4, h - 12);
  }, W - 0.03, -H / 2 + 0.014, DD + 2e-4);
  schild(deckel, 0.135, 0.195, 540, (c, w) => {
    c.fillStyle = "#fbfbf6";
    c.fillRect(0, 0, w, 780);
    c.fillStyle = "#1d5fa8";
    c.fillRect(0, 0, w, 50);
    c.fillStyle = "#fff";
    c.font = "bold 28px Arial";
    c.fillText("Notruf-Gateway – Kurzanleitung", 14, 35);
    let y = 84;
    const z = (s2, f2 = 21, b = false, col = "#222") => {
      c.font = `${b ? "bold " : ""}${f2}px Arial`;
      c.fillStyle = col;
      c.fillText(s2, 16, y);
      y += f2 + 9;
    };
    z("LED POWER", 23, true, "#1d5fa8");
    z("grün: Netz da, Akku wird geladen");
    z("grün blinkt: Akkubetrieb, Akku gut");
    z("rot blinkt: Akkubetrieb, Akku fast leer");
    z("rot: Akku defekt oder nicht angeklemmt");
    y += 6;
    z("LED GSM", 23, true, "#1d5fa8");
    z("blinkt: sucht das Netz (SIM, PIN prüfen)");
    z("kurze Blitze: eingebucht, bereit");
    z("leuchtet: Gespräch läuft");
    y += 6;
    z("Akku tauschen (12 V 1,2 Ah Blei-Gel)", 23, true, "#1d5fa8");
    z("1. Netzstecker an der Steckdose ziehen");
    z("2. Akku aus dem Klettband heben");
    z("3. rot und schwarz abziehen");
    z("4. neuen Akku: rot an +, schwarz an −");
    z("5. festmachen, Netzstecker stecken");
    z("Uhr und Schmuck ablegen, isoliertes Werkzeug!", 19, true, "#c42020");
    y += 4;
    z("Ohne Netz hält der Akku ca. 1 Stunde. Akkutest alle 24 h.", 18);
    z("Alarmkontakt: offen bei Störung → Fernabschaltung", 18);
    z("Sicherung F1 nicht selbst tauschen.", 18);
  }, W / 2, 0, DD - 32e-4, Math.PI);
  let offen = false, winkel = 0;
  const zustand = () => !s.gsmAn() ? "AUS (kein Netz, kein Akku)" : `${s.gsmNetz() ? "Netzbetrieb" : `AKKUBETRIEB ${Math.round(g.akku * 100)} %`} · ${s.gsmBereit() ? "eingebucht, bereit" : "sucht das Mobilfunknetz"}${s.gsmAlarm() ? " · Alarmkontakt offen" : ""}`;
  const deckelHit = {
    get label() {
      return `Notruf-Gateway B60 (E: Deckel ${offen ? "schließen" : "öffnen"})`;
    },
    use: () => {
      offen = !offen;
      klick();
    },
    info: () => ({
      titel: "B60 Notruf-Gateway (Mobilfunk)",
      zustand: zustand(),
      blatt: "Blatt 23",
      spannung: `230 V über die Steckdose X600 (F9) · Akku ${g.akkuDran ? g.akkuAlt ? "verbraucht" : `${(9.6 + g.akku * 3.2).toFixed(1)} V` : "abgeklemmt"}`,
      zweck: "Ersetzt die Telefonleitung: Die Sprechstelle auf dem Fahrkorbdach wählt über das Gateway ins Mobilfunknetz zur Notrufzentrale. Die Leitung a/b kommt über das Hängekabel. Bei Netzausfall übernimmt der eingebaute Akku. Der Alarmkontakt meldet Störungen an die FST (Fernabschaltung). Einbau gut zugänglich, mit Empfang, Antenne weg vom Gerät und vom Umrichter. E: Deckel öffnen."
    })
  };
  treffer(deckel, W / 2, 0, DD / 2, W + 4e-3, H + 4e-3, DD + 4e-3, deckelHit);
  const huelle = treffer(cab, GX, GY2, ZW + TD / 2, W + 4e-3, H + 4e-3, TD, deckelHit);
  world2.ankern("B60", huelle, "cab");
  const innen = [];
  const drin = (x, y, z, w, h, d, hit) => {
    const m = treffer(cab, x, y, z, w, h, d, hit);
    innen.push(m);
    return m;
  };
  const i = (titel, zw, zu, sp) => () => ({ titel, zustand: zu(), zweck: zw, blatt: "Blatt 23", spannung: sp == null ? void 0 : sp() });
  const ledText = (p) => ({ aus: "aus", gruen: "leuchtet grün", gruenBlink: "blinkt grün", rotBlink: "blinkt rot", rot: "leuchtet rot", blink: "blinkt", blitz: "kurze Blitze", an: "leuchtet" })[p] ?? p;
  drin(u(0.047), v(0.0315), ZP + 3e-3, 0.012, 0.01, 8e-3, { label: "LED POWER", info: i("LED POWER (Versorgung und Akku)", POWER_TXT, () => ledText(s.gsmPower())) });
  drin(u(0.033), v(0.0315), ZP + 3e-3, 0.012, 0.01, 8e-3, { label: "LED GSM", info: i("LED GSM (Mobilfunknetz)", GSM_TXT, () => ledText(s.gsmLed())) });
  drin(AX2, AY2, AZ, 0.1, 0.06, 0.046, {
    get label() {
      return `Akku 12 V 1,2 Ah (E: ${g.akkuDran ? "abklemmen" : "neuen Akku einsetzen"})`;
    },
    use: () => {
      const neuer = !g.akkuDran, m = s.gsmGriff("akku");
      if (neuer) aufkleber.material.map = neu;
      klick();
      world2.act.toast(m);
    },
    info: i(
      "Akku 12 V 1,2 Ah (Blei-Gel, wartungsfrei)",
      "Hält das Gateway bei Netzausfall mindestens eine Stunde in Betrieb. Das Gerät lädt ihn selbst, testet ihn alle 24 Stunden und schaltet bei 9,6 V ab (Tiefentladeschutz). Eine Feinsicherung auf der Platine schützt bei Verpolung oder Kurzschluss. Tausch nur gegen den gleichen Typ, ohne Netz: rot an +, schwarz an −. Datum auf dem roten Aufkleber.",
      () => !g.akkuDran ? "abgeklemmt" : g.akkuAlt ? "VERBRAUCHT: hochohmig, hält keine Last mehr" : `${Math.round(g.akku * 100)} %${s.gsmNetz() ? ", wird geladen" : ", entlädt (Akkubetrieb)"}`,
      () => !g.akkuDran ? "–" : g.akkuAlt ? "bricht unter Last unter 9,6 V ein" : s.gsmNetz() ? "13,6 V (Ladespannung)" : `${(9.6 + g.akku * 3.2).toFixed(1)} V`
    )
  });
  drin(u(0.054), v(0.013), ZP + 3e-3, 0.03, 0.02, 8e-3, {
    get label() {
      return `SIM-Karte (E: ${g.simKarte ? "herausnehmen" : "einstecken"})`;
    },
    use: () => {
      klick();
      world2.act.toast(s.gsmGriff("sim"));
    },
    info: i("SIM-Halter", "Hier steckt die SIM-Karte des Mobilfunkvertrags. Ohne SIM oder mit falscher PIN bucht das Gateway nicht ein: GSM blinkt dauernd, kein Notruf möglich.", () => g.simKarte ? "SIM-Karte steckt" : "leer")
  });
  drin(u(-0.027), v(-0.03), ZP + 8e-3, 0.024, 0.045, 0.016, {
    label: "Klemme NRT (Leitung zur Sprechstelle)",
    info: i(
      "Klemme NRT und TAE-Buchse",
      "Zweiadrige Leitung a/b zur Sprechstelle auf dem Fahrkorbdach, über den Schrank und das Hängekabel (weiß und braun). Polung egal. Das Gateway speist sie wie ein Telefonanschluss: 42 V Ruhespannung, Wahl mit Tonwahl, Rufspannung 25 Hz. Statt der Klemme geht auch die TAE-Buchse darüber.",
      () => s.gsmAn() ? s.notruf.phase === "spricht" ? "Gespräch läuft" : s.notruf.phase === "wahl" ? "Sprechstelle wählt" : "Leitung gespeist, frei" : "ohne Spannung"
    )
  });
  drin(u(-0.052), v(-0.03), ZP + 8e-3, 0.024, 0.045, 0.016, {
    label: "Klemme MRT (Telefon Triebwerksraum)",
    info: i("Klemme MRT und TAE-Buchse", "Anschluss für das Telefon beim Schrank: Der Techniker kann darüber mit der Kabine oder der Zentrale sprechen. Hier liegen eine blaue und eine graue Ader.", () => "belegt")
  });
  drin(u(0.055), v(-0.037), ZP + 8e-3, 0.02, 0.014, 0.016, {
    label: "Klemme ALARM (Alarmkontakt zur FST)",
    info: i(
      "Alarmausgang (potentialfreier Kontakt)",
      "Höchstens 24 V / 1 A. Ab Werk aus, mit dem Programmiergerät als Öffner eingestellt: Er öffnet, wenn kein Notruf möglich ist (kein Netz, keine Einbuchung, Akku defekt). Gelb und grün gehen an die FST, Eingang PORT5 (X1.9), der Rückleiter liegt auf GND (X24.15). Bleibt er 30 s offen, schaltet die FST den Aufzug ab: Fernabschaltung.",
      () => s.gsmAlarm() ? `OFFEN seit ${Math.round(s.gsmAlarmT)} s${s.fernAus ? " → Fernabschaltung aktiv" : ""}` : "geschlossen (alles in Ordnung)"
    )
  });
  drin(u(-0.046), v(0.058), ZP + 0.016, 0.046, 0.07, 0.034, {
    label: "Netzteil 230 V / 12 V",
    info: i("Trafo 230 V / 12 V, 12 VA, mit Netzklemme", "Versorgt das Gateway und lädt den Akku. Unter der grauen Abdeckung mit dem Blitz liegen 230 V: nicht anfassen, vorher den Netzstecker ziehen. Die Netzleitung kommt links ins Gerät, getrennt von den Fernmeldeleitungen.", () => s.gsmNetz() ? "230 V liegen an" : "spannungsfrei", () => s.gsmNetz() ? "230 V AC / 12 V AC" : "0 V")
  });
  drin(u(0.021), v(-0.036), ZP + 5e-3, 0.03, 0.01, 0.01, {
    label: "Feinsicherung F1",
    info: i("Feinsicherung F1 (Akkukreis)", "Schützt die Platine, wenn der Akku verpolt oder kurzgeschlossen wird. Nicht selbst tauschen: Löst sie aus, muss das Gerät zum Service.", () => "in Ordnung")
  });
  drin(u(0.041), v(-0.023), ZP + 3e-3, 0.012, 0.012, 6e-3, {
    label: "SW401 SERVICE (nicht bestückt)",
    info: i("Servicetaster SW401", "Platz für einen Servicetaster des Herstellers. Auf dieser Platine sind nur die Lötpunkte da.", () => "nicht bestückt")
  });
  drin(u(4e-3), v(0.043), ZP + 7e-3, 0.016, 0.015, 0.016, {
    label: "Buchse X402 TERMINAL",
    info: i("Buchse X402 (Programmiergerät)", "Anschluss für das Programmiergerät: Alarmausgang einstellen (welche Störung, Verzögerung, Öffner oder Schließer) und die Signalstärke ablesen.", () => "kein Programmiergerät angeschlossen")
  });
  drin(u(0.05), v(0.0565), ZP + 4e-3, 0.04, 0.036, 8e-3, {
    label: "Funkmodul",
    info: i("Funkmodul mit Abschirmung", "Bucht sich mit der SIM-Karte ins Mobilfunknetz ein (850/900/1800/1900 MHz). Das Antennenkabel geht zur FME-Buchse oben rechts.", () => s.gsmBereit() ? "eingebucht" : s.gsmAn() ? "sucht das Netz" : "aus")
  });
  treffer(cab, -0.72, 2.22, ZW + 0.03, 0.04, 0.15, 0.04, {
    label: "Antenne Notruf-Gateway",
    info: i("Stabantenne (Mobilfunk)", "Sitzt mit Abstand zum Gateway und weg von Umrichter und anderen Störquellen, dort wo der Empfang gut ist. Das Koaxkabel ist mit Kabelbindern an der Wand befestigt.", () => g.antenne ? s.gsmBereit() ? "Empfang gut" : "angeschlossen" : "Kabel an der FME-Buchse lose")
  });
  treffer(cab, XF, T2 + 0.015, ZF, 0.022, 0.034, 0.022, {
    get label() {
      return `Antennenkabel an der FME-Buchse (E: ${g.antenne ? "abschrauben" : "aufschrauben"})`;
    },
    use: () => {
      klick();
      world2.act.toast(s.gsmGriff("antenne"));
    },
    info: i("FME-Buchse mit Antennenkabel", "Hier ist das Koaxkabel der Antenne aufgeschraubt. Es läuft an der Wand hoch zur Stabantenne. Ohne Antenne bucht das Gateway nicht ein.", () => g.antenne ? "aufgeschraubt" : "LOSE: kein Empfang")
  });
  const dosenHit = treffer(cab, DX, DY, ZW + 0.035, 0.08, 0.08, 0.07, {
    get label() {
      return `X600 Steckdose Notruf-Gateway (E: Netzstecker ${g.stecker ? "ziehen" : "stecken"})`;
    },
    use: () => {
      klick();
      world2.act.toast(s.gsmGriff("stecker"));
    },
    info: () => ({
      titel: "X600 Steckdose Notruf-Gateway (Aufputz, IP44)",
      zustand: g.stecker ? "Netzstecker steckt" : "Netzstecker gezogen",
      blatt: "Blatt 25",
      spannung: s.netz && s.sich.F9 && s.ok("LICHT.L", "LICHT.N", "L.F9", "N.F9") ? "230 V" : "0 V",
      zweck: "Hängt am Schachtlicht-Kreis F9 (Klemmen -X5.23–25) und bleibt darum auch bei Hauptschalter Q1 AUS unter Spannung. Das Gateway hat nur einen Stecker: zum Akkutausch hier ziehen."
    })
  });
  world2.ankern("X600", dosenHit, "cab");
  return (t2) => {
    winkel += ((offen ? -1.9 : 0) - winkel) * 0.2;
    deckel.rotation.y = winkel;
    for (const m of innen) m.userData.noHit = !offen;
    huelle.userData.noHit = offen;
    const bl = Math.sin(t2 * Math.PI * 2) > 0, p = s.gsmPower(), l = s.gsmLed();
    powerM.emissive.setHex(p.startsWith("rot") ? 16722448 : 2162496);
    powerM.emissiveIntensity = p === "aus" ? 0 : p === "gruen" || p === "rot" || bl ? 2 : 0;
    gsmM.emissiveIntensity = l === "an" || l === "blink" && bl || l === "blitz" && t2 % 3 < 0.12 ? 2 : 0;
    for (const m of dran) m.visible = g.akkuDran;
    for (const m of los) m.visible = !g.akkuDran;
    fmeDran.visible = g.antenne;
    fmeLos.visible = !g.antenne;
    netzDran.visible = g.stecker;
    netzLos.visible = !g.stecker;
    if (g.stecker) {
      stecker.position.set(DX, DY, DF);
      stecker.rotation.set(0, 0, 0);
      klappe.rotation.x = -1.75;
    } else {
      stecker.position.set(DX, 0.985, ZW + 0.06);
      stecker.rotation.set(Math.PI / 2, 0, 0);
      klappe.rotation.x = 0;
    }
  };
}
function buildNrt(world2, car, roofY) {
  const s = world2.sim, { treffer, schild, led: led2 } = helfer(world2);
  const NX = 0, NZ = 0, W = 0.217, H = 0.155, D = 0.081, NY = roofY + 0.112 + H / 2, ZF = NZ + D / 2;
  const grp = new THREE.Group();
  grp.position.set(-0.405, 0, -0.78);
  car.add(grp);
  const nb = bau(), weiss = std$4(15856108, 0.5), galv = std$4(11120048, 0.4, 0.6);
  nb.box(weiss, NX, NY, NZ, W, H, D);
  nb.box(galv, NX, NY, NZ - D / 2 - 2e-3, W - 0.03, H - 0.02, 4e-3);
  nb.fertig(grp);
  schild(grp, W, H, 434, (c, w, h) => {
    c.fillStyle = "#f1f1ec";
    c.fillRect(0, 0, w, h);
    const gx = 310, gy = 150;
    c.strokeStyle = "#3a3a3a";
    c.lineWidth = 6;
    for (const r of [22, 37, 52, 67]) for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + r * 0.01;
      c.beginPath();
      c.arc(gx, gy, r, a + 0.15, a + 1.42);
      c.stroke();
    }
    const ax = 105, ay = 150;
    c.fillStyle = "#f2c200";
    c.beginPath();
    c.arc(ax, ay, 44, 0, 7);
    c.fill();
    c.fillStyle = "#111";
    c.font = "bold 13px Arial";
    c.textAlign = "center";
    "NOTRUF".split("").forEach((b, i) => {
      c.save();
      c.translate(ax, ay);
      c.rotate((i - 2.5) * 0.36);
      c.fillText(b, 0, -29);
      c.restore();
    });
    c.beginPath();
    c.arc(ax, ay, 23, 0, 7);
    c.fill();
    c.save();
    c.translate(212, 150);
    c.rotate(-Math.PI / 2);
    c.fillStyle = "#555";
    c.font = "bold 22px Arial";
    c.fillText("NRT", 0, 0);
    c.restore();
    c.fillStyle = "#1d5fa8";
    c.font = "bold 18px Arial";
    c.textAlign = "right";
    c.fillText("Alhamdan", w - 20, h - 14);
    c.fillStyle = "#444";
    c.font = "13px Arial";
    c.textAlign = "left";
    c.fillText("STATUS", 40, h - 34);
    c.fillText("USV", 40, h - 12);
  }, NX, NY, ZF + 3e-4);
  const knopf = still(new THREE.Mesh(new THREE.CylinderGeometry(8e-3, 85e-4, 8e-3, 24).rotateX(Math.PI / 2), std$4(12853280, 0.4)));
  knopf.position.set(NX - W / 2 + 105 / 2e3, NY + H / 2 - 150 / 2e3, ZF + 4e-3);
  grp.add(knopf);
  const statusM = led2(grp, NX - W / 2 + 28 / 2e3, NY - H / 2 + 39 / 2e3, ZF + 2e-3, 28e-4, 2162496), usvM = led2(grp, NX - W / 2 + 28 / 2e3, NY - H / 2 + 17 / 2e3, ZF + 2e-3, 28e-4, 2162496);
  const status = () => !s.nrtAn() ? "aus" : s.notruf.phase === "spricht" ? "Gespräch" : !s.gsmAn() ? "keine Leitung (rot)" : !s.gsmBereit() ? "Störung (rot blinkt)" : "bereit (grün blinkt)";
  treffer(grp, knopf.position.x, knopf.position.y, knopf.position.z, 0.032, 0.032, 0.014, {
    label: "Notruftaster an der Sprechstelle (3 s halten)",
    hold: world2.notrufHalt("dach"),
    info: () => ({
      titel: "Notruftaster Fahrkorbdach",
      zustand: status(),
      blatt: "Blatt 22",
      zweck: "Löst den Notruf vom Dach aus, ohne Notruffilter. Nach der Verzögerung (ab Werk 3 s) wählt die Sprechstelle die erste Nummer der Zentrale."
    })
  });
  treffer(grp, NX, NY, NZ, W + 4e-3, H + 4e-3, D + 4e-3, {
    label: "Notrufsprechstelle FK-B60 (E: OFF-Taste)",
    use: () => {
      const p = s.notruf.phase;
      s.notruf.phase = "aus";
      klick();
      world2.act.toast(p === "aus" ? "OFF-Taste: kein Notruf gespeichert." : "OFF-Taste: Notruf beendet und gelöscht.");
    },
    info: () => ({
      titel: "FK-B60 Notrufsprechstelle (EN 81-28)",
      zustand: `STATUS ${status()} · USV ${s.ok("DC.G2") ? "grün: Versorgung gut" : "rot blinkt: Pufferbetrieb"} · Notruf ${{ aus: "keiner", wahl: `wählt (Versuch ${s.notruf.versuch}/12)`, spricht: "Sprechverbindung", gespeichert: "GESPEICHERT, keine Verbindung" }[s.notruf.phase]}`,
      spannung: `24 V DC gepuffert über X13 am FSM-2 (${s.ok("DC.G2") ? "liegt an" : "fehlt, eigene USV übernimmt"}) · Leitung a/b über X17.3/4 und das Hängekabel`,
      blatt: "Blatt 23",
      zweck: "Sprechstelle mit Lautsprecher und Mikrofon. Nach einem Notruf zeigt sie in der Kabine gelb „Notruf abgesetzt“, wählt die Zentrale (bis 12 Versuche, je ca. 10 s), sagt die Kennung der Anlage an und schaltet auf Sprechen (grün). Ein Notruf bleibt gespeichert, bis er durchgekommen ist. Alle 3 Tage ein Prüfruf, scheitert er: Symbole blinken im Wechsel. Eigener Akku (9 V NiMH, spätestens alle 3 Jahre tauschen). LEDs: STATUS grün blinkend = bereit, rot blinkend = Störung, rot = keine Leitung; USV grün = gut, rot blinkend = Pufferbetrieb, rot = Akku defekt. E: OFF-Taste beendet einen Notruf."
    })
  });
  return (t2) => {
    const bl = Math.sin(t2 * Math.PI * 2) > 0, st = status();
    statusM.emissive.setHex(st.startsWith("bereit") || st === "Gespräch" ? 2162496 : 16722448);
    statusM.emissiveIntensity = st === "aus" ? 0 : st === "Gespräch" || st.startsWith("keine") || bl ? 2 : 0;
    usvM.emissive.setHex(s.ok("DC.G2") ? 2162496 : 16722448);
    usvM.emissiveIntensity = s.ok("DC.G2") || bl ? 2 : 0;
  };
}
const PZ = -0.085;
const ZR = PZ + 75e-4;
const MY = 0.08;
const MOD = 0.0175, PITCH = 52e-4;
const ZC = ZR + 0.046;
const DL$1 = -0.135;
const R075 = 12e-4, R15 = 15e-4, R25 = 18e-4, R4 = 21e-4;
const GE = 15057434, GN = 3119685, SW = 1842204, BR = 7159584, GR = 9408395, HB = 4032220, RT = 12853280, WS = 15658730, VI = 8143012, RS = 15769782, GY = -1;
const KG = 11119526, KB = 3964888, KGY = -2;
const A1TXT = {
  "X1.1": ["+24 V Versorgung vom Netzteil G1", "Blatt 7"],
  "X1.2": ["0 V Versorgung vom Netzteil G1", "Blatt 7"],
  "X1.4": ["PORT0 Sammelstörmeldung (K61)", "Blatt 21"],
  "X1.5": ["PORT1 UCM-Testrelais (K90.1)", "Blatt 21"],
  "X1.6": ["PORT2 Brandfall (-X40.40b)", "Blatt 21"],
  "X1.7": ["PORT3 Notbetrieb (K1000.1)", "Blatt 21"],
  "X1.8": ["PORT4 Fahrtsignal (K200)", "Blatt 21"],
  "X1.9": ["PORT5 Notruf-Gateway Alarm (Öffner gegen GND): offen = Fernabschaltung", "Blatt 21"],
  "X1.12": ["GND für S14 (Fahrkorblicht AUS)", "Blatt 26"],
  "X1.13": ["Fahrkorblicht AUS S14 (Eingang)", "Blatt 26"],
  "X1.16": ["Temperatur Triebwerksraum B40", "Blatt 20"],
  "X1.17": ["Überlast (-X40.33)", "Blatt 20"],
  "X1.18": ["Volllast (-X40.34)", "Blatt 20"],
  "X1.19": ["Bremslüftüberwachung A S150.1 (-X40.27)", "Blatt 20"],
  "X1.20": ["Bremslüftüberwachung B S150.2 (-X40.28)", "Blatt 20"],
  "X1.21": ["Überwachung Antrieb: Brücke nach 1.24", "Blatt 20"],
  "X1.24": ["Überwachung Antrieb: Brücke nach 1.21", "Blatt 20"],
  "X1.23": ["Überwachung Stillstand (S143, K7.1, K7)", "Blatt 20"],
  "X3.1": ["Bus A zum Notbetrieb-Monitor", "Blatt 31"],
  "X3.2": ["Bus B zum Notbetrieb-Monitor", "Blatt 31"],
  "X3.3": ["+24 V Notbetrieb-Monitor", "Blatt 31"],
  "X3.4": ["GND Notbetrieb-Monitor", "Blatt 31"],
  "X4.1": ["+24 V Schacht (-X76.1)", "Blatt 7"],
  "X4.2": ["GND Schacht (-X76.2)", "Blatt 7"],
  "X5.1": ["Etagenbus A, Tür A (Etagen 01/03/05)", "Blatt 31"],
  "X5.2": ["Etagenbus B, Tür A (Etagen 01/03/05)", "Blatt 31"],
  "X5.3": ["+24 V Etagenmodule Tür A", "Blatt 31"],
  "X5.4": ["GND Etagenmodule Tür A", "Blatt 31"],
  "X6.1": ["Etagenbus A, Tür B (Etagen 00/02/04)", "Blatt 31"],
  "X6.2": ["Etagenbus B, Tür B (Etagen 00/02/04)", "Blatt 31"],
  "X6.3": ["+24 V Etagenmodule Tür B", "Blatt 31"],
  "X6.4": ["GND Etagenmodule Tür B", "Blatt 31"],
  "X30.1": ["+24 V zum Fahrkorb (Hängekabel)", "Blatt 6"],
  "X30.2": ["LON-Bus Fahrkorb A", "Blatt 6/31"],
  "X30.7": ["Tür-Zonengeber A", "Blatt 6/19"],
  "X30.8": ["Telefonleitung a zum Fahrkorb", "Blatt 6/23"],
  "X30.10": ["G2 + zum Fahrkorb (24 V gepuffert)", "Blatt 6/22"],
  "X30.11": ["GND zum Fahrkorb (Hängekabel)", "Blatt 6"],
  "X30.12": ["GND zum Fahrkorb (Hängekabel)", "Blatt 6"],
  "X30.13": ["Notruf", "Blatt 6/22"],
  "X30.14": ["LON-Bus Fahrkorb B", "Blatt 6/31"],
  "X30.19": ["Tür-Zonengeber B", "Blatt 6/19"],
  "X30.20": ["Telefonleitung b zum Fahrkorb", "Blatt 6/23"],
  "X30.22": ["+24 V zum Fahrkorb (Hängekabel)", "Blatt 6"],
  ...Object.fromEntries([3, 4, 5, 6, 9, 15, 16, 17, 18, 21].map((n) => [`X30.${n}`, ["Ader im Hängekabel, Funktion hier nicht nachgebildet", "Blatt 6"]])),
  "X14.1": ["Ende Sicherheitskreis (Brücke von 14.2)", "Blatt 19"],
  "X14.2": ["Abfrage Sperrmittel B (SPB), von K90.1", "Blatt 19"],
  "X14.3": ["Abfrage Sperrmittel A (SPA)", "Blatt 19"],
  "X14.4": ["Türkontakt A (TKA), weiter zum Sperrmittel A", "Blatt 19"],
  "X14.5": ["Abfrage Türkontakt B (TKB)", "Blatt 19"],
  "X14.6": ["Abfrage Drehtür C (TKC), keine Tür C: Brücke von 14.7", "Blatt 19"],
  "X14.7": ["Abfrage Schacht-Nothalt (NH)", "Blatt 18"],
  "X14.8": ["Fahrkorb-Nothalt (FKNH), weiter zum GB-Schalter", "Blatt 17/18"],
  "X15.1": ["Brücke mit 15.3 und 15.4 (Schacht-Nothalt S77 zu)", "Blatt 16"],
  "X15.3": ["Sicherheitskreis von der Schachtgrube S77 (-X100.3)", "Blatt 16"],
  "X15.4": ["Brücke mit 15.1 und 15.3 (→ 32.5)", "Blatt 16"],
  "X15.5": ["Ende der Rückhol-Überbrückung (-X100.14 und -X100.16)", "Blatt 17/18"],
  "X15.7": ["Abfrage Schacht-Nothalt, Brücke von 14.7", "Blatt 19"],
  "X15.6": ["N für alle Sicherheitskreis-Abfragen", "Blatt 32"],
  "X19.1": ["Sicherheitskreis Normalfahrt (von S21)", "Blatt 16"],
  "X19.2": ["Rückhol-Überbrückung hin (S21 Kontakt 7)", "Blatt 17"],
  "X19.3": ["Zuleitung zu S21 (von S77)", "Blatt 16"],
  "X19.4": ["Rückhol-Überbrückung zurück (S21 Kontakt 8, → 15.5)", "Blatt 17"],
  "X18.1": ["+24 V für S21", "Blatt 16"],
  "X18.2": ["Rückholung EIN (S21)", "Blatt 16"],
  "X18.3": ["Rückholung AUF (S21)", "Blatt 16"],
  "X18.4": ["Rückholung AB (S21)", "Blatt 16"],
  "X20.1": ["Ende Sicherheitskreis, Brücke nach 20.3 (Freigabekontakt)", "Blatt 9"],
  "X20.2": ["N für die Spulen K1, K2, K7, K7.1", "Blatt 9"],
  "X20.3": ["Freigabekontakt, Brücke von 20.1", "Blatt 9"],
  "X20.5": ["Freigabe für K1, K2, K7, K7.1 (-XO.5)", "Blatt 9"],
  "X32.1": ["Türkontakt A (Fahrkorb)", "Blatt 6"],
  "X32.2": ["Türkontakt B (Fahrkorb)", "Blatt 6"],
  "X32.3": ["Türkontakt C", "Blatt 6"],
  "X32.4": ["Fahrkorb-Nothalt", "Blatt 6"],
  "X32.5": ["Sicherheitskreis zum Fahrkorb (von 15.4)", "Blatt 6/16"],
  "X32.6": ["Inspektions-Endschalter AB", "Blatt 6"],
  "X32.7": ["Sicherheitskreis Normalfahrt", "Blatt 6"],
  "X32.8": ["Sicherheitskreis vom Fahrkorb zurück (→ 19.2)", "Blatt 6/17"],
  "X32.9": ["N Sicherheitskreis", "Blatt 6"],
  "X13.7": ["v < 0,2 m/s vom Umrichter für die Türzone (-XO.7)", "Blatt 19"],
  "X13.14": ["v < 0,2 m/s vom Umrichter für die Türzone (-XO.8)", "Blatt 19"],
  "X13.10": ["Meldekontakt „DC OK“ vom Netzteil (-G1.14)", "Blatt 19"],
  "X13.11": ["Meldekontakt „DC OK“ vom Netzteil (-G1.13)", "Blatt 19"],
  "X17.0": ["Notruftaster Schachtgrube S24 (-X40.6)", "Blatt 22"],
  "X17.1": ["Notruftaster Schachtgrube S24 (-X40.7)", "Blatt 22"],
  "X17.2": ["G2 + (-X25.1)", "Blatt 22"],
  "X17.3": ["G2 − (-X25.6)", "Blatt 22"],
  "X17.6": ["Telefonleitung a vom Notruf-Gateway", "Blatt 23"],
  "X17.7": ["Telefonleitung b vom Notruf-Gateway", "Blatt 23"],
  "X21.13": ["Notruf potentialfrei weiter (-X40.3)", "Blatt 23"],
  "X21.14": ["Notruf potentialfrei weiter (-X40.5)", "Blatt 23"],
  "X21.15": ["Notruf potentialfrei weiter (-X40.4)", "Blatt 23"],
  "X21.16": ["G2 + für die Alarmhupe (-X25.1)", "Blatt 22"],
  "X21.17": ["Alarmhupe H24 (-X40.2)", "Blatt 22"],
  X11: ["DCP-Verbindung zum Umrichter N1 (Kabel W6)", "Blatt 10"]
};
const A1SK = {
  "X14.1": "K90.1",
  "X14.2": "K90.1",
  "X14.3": "S130.1",
  "X14.4": "S120.1",
  "X14.5": "S120.2",
  "X14.6": "TKC",
  "X14.7": "F120",
  "X14.8": "S6.1",
  "X15.1": "S77",
  "X15.3": "S77",
  "X15.4": "S77",
  "X15.5": "S3.1",
  "X15.7": "F120",
  "X19.1": "S21",
  "X19.2": "S77.5",
  "X19.3": "S77",
  "X19.4": "S3.1",
  "X20.1": "K90.1",
  "X20.3": "K90.1",
  "X32.1": "S120.1",
  "X32.2": "S120.2",
  "X32.3": "TKC",
  "X32.4": "S6.1",
  "X32.5": "S77",
  "X32.7": "S21",
  "X32.8": "S77.5"
};
const A1BR = [["X14.1", "X14.2"], ["X14.6", "X14.7"], ["X14.7", "X15.7"], ["X15.1", "X15.3"], ["X15.3", "X15.4"], ["X20.1", "X20.3"], ["X1.21", "X1.24"]];
function tex(w, h, draw, aniso = 8) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"));
  const t2 = new THREE.CanvasTexture(c);
  t2.colorSpace = THREE.SRGBColorSpace;
  t2.anisotropy = aniso;
  return t2;
}
const std$3 = (color, roughness = 0.6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const texMat = (t2, roughness = 0.6) => new THREE.MeshStandardMaterial({ map: t2, roughness, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
function text(g, s, x, y, size, o = {}) {
  g.font = `${o.i ? "italic " : ""}${o.b ? "bold " : ""}${size}px ${o.f ?? "Arial, sans-serif"}`;
  if (o.c) g.fillStyle = o.c;
  g.textAlign = o.a ?? "left";
  g.fillText(s, x, y);
}
function para(g, s, x, y, w, size, lh = size * 1.25) {
  g.font = `${size}px Arial, sans-serif`;
  g.textAlign = "left";
  let line = "";
  for (const word of s.split(" ")) {
    const t2 = line ? `${line} ${word}` : word;
    if (g.measureText(t2).width > w && line) {
      g.fillText(line, x, y);
      y += lh;
      line = word;
    } else line = t2;
  }
  if (line) {
    g.fillText(line, x, y);
    y += lh;
  }
  return y;
}
function hand(g, s, x, y, size, c = "#1a1a40") {
  text(g, s, x, y, size, { c, f: '"Segoe Print", "Comic Sans MS", cursive' });
}
function triangle(g, x, y, r, fill = "#f2c200", stroke = "#111", bolt = true) {
  g.beginPath();
  g.moveTo(x, y - r);
  g.lineTo(x + r * 1.1, y + r * 0.8);
  g.lineTo(x - r * 1.1, y + r * 0.8);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.lineWidth = Math.max(1, r * 0.14);
  g.strokeStyle = stroke;
  g.stroke();
  g.fillStyle = stroke;
  if (bolt) {
    g.beginPath();
    g.moveTo(x + r * 0.15, y - r * 0.45);
    g.lineTo(x - r * 0.25, y + r * 0.2);
    g.lineTo(x + r * 0.05, y + r * 0.15);
    g.lineTo(x - r * 0.15, y + r * 0.65);
    g.lineTo(x + r * 0.3, y - 0 * r);
    g.lineTo(x, y + 0.02 * r);
    g.closePath();
    g.fill();
  } else text(g, "!", x, y + r * 0.55, r * 1.1, { b: true, a: "center" });
}
function barcode(g, x, y, w, h, seed = 7) {
  let r = seed;
  const rnd2 = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  g.fillStyle = "#111";
  for (let px2 = x; px2 < x + w; ) {
    const b = 1 + Math.floor(rnd2() * 3);
    if (rnd2() > 0.45) g.fillRect(px2, y, b, h);
    px2 += b + 1;
  }
}
function slotTex() {
  const t2 = tex(16, 64, (g) => {
    g.fillStyle = "#b4b5b0";
    g.fillRect(0, 0, 16, 64);
    g.fillStyle = "#26272a";
    g.fillRect(8, 9, 8, 46);
    g.fillStyle = "rgba(255,255,255,0.3)";
    g.fillRect(0, 0, 1, 64);
  }, 4);
  t2.wrapS = THREE.RepeatWrapping;
  return t2;
}
function tableauTex() {
  const P = 2e3, X = (x) => (x + 0.208) * P, Y2 = (y) => (1.5 - y) * P;
  return tex(720, 660, (g) => {
    g.fillStyle = "#fff";
    g.textBaseline = "middle";
    text(g, "Aufzugswärter - Tableau", X(-0.028), Y2(1.482), 30, { b: true, a: "center" });
    g.fillStyle = "#f4f4f0";
    g.fillRect(X(51e-4), Y2(1.461), X(0.0926) - X(51e-4), 24);
    text(g, "N O T B E T R I E B", X(0.0489), Y2(1.455), 14, { b: true, a: "center", c: "#3a0a14" });
    g.fillStyle = "#fff";
    const top = [["X110", -0.034], ["S14", -36e-4], ["S1000", 0.0139], ["S140", 0.0314], ["S141", 0.0489], ["S25", 0.0664], ["S105", 0.0839]];
    for (const [n, x] of top) text(g, n, X(x), Y2(1.441), 13, { b: true, a: "center" });
    g.strokeStyle = "rgba(255,255,255,0.35)";
    g.lineWidth = 2;
    for (const x of [0.0664, 0.0839]) g.strokeRect(X(x - 83e-4), Y2(1.43), 0.0166 * P, 0.045 * P);
    text(g, "230 VAC / 10A", X(-0.034), Y2(1.377), 12, { a: "center" });
    const vert = (x, y, ls, size, anchor) => {
      g.save();
      g.translate(X(x), Y2(y));
      g.rotate(-Math.PI / 2);
      ls.forEach((l, i) => text(g, l, 0, (i - (ls.length - 1) / 2) * (size + 2), size, { a: anchor }));
      g.restore();
    };
    const nb = [
      [-36e-4, ["Fernabschaltung", "Fahrkorbbeleuchtung"]],
      [0.0139, ["Notbetrieb", "AUS / EIN"]],
      [0.0314, ["Bremse A öffnen", "Notbetrieb"]],
      [0.0489, ["Bremse B öffnen", "Notbetrieb"]],
      [0.0664, ["Absinkschutz", "Notbetrieb"]],
      [0.0839, ["UCM-Override", "Notbetrieb"]]
    ];
    for (const [x, ls] of nb) vert(x, 1.381, ls, 9, "right");
    text(g, "Notbetrieb-Monitor", X(-0.111), Y2(1.434), 10, { a: "center" });
    text(g, "Zone", X(-0.082), Y2(1.421), 10);
    text(g, "bündig", X(-0.082), Y2(1.413), 10);
    g.fillRect(X(-0.084), Y2(1.424), 2, Y2(1.41) - Y2(1.424));
    text(g, "Richtung", X(-0.082), Y2(1.397), 10);
    triangle(g, X(-0.135), Y2(1.372), 11, "rgba(0,0,0,0)", "#fff", false);
    g.fillStyle = "#fff";
    text(g, "Achtung!", X(-0.161), Y2(1.356), 13, { b: true });
    ["Bei ausgeschaltetem", "Hauptschalter Q1", "stehen X1, X5, X70,", "die Steckdosen und", "alle orangen Leitun-", "gen unter Spannung!", "Zum Freischalten", "zusätzlich die USV", "ausschalten!"].forEach((l, i) => text(g, l, X(-0.161), Y2(1.346) + i * 10, 9, { b: i === 5 || i === 8 }));
    const bot = [
      [-0.103, ["Taster", "Schachtbeleuchtung"]],
      [-0.077, ["Steuerung"]],
      [-0.0507, ["Sicherheitskreis"]],
      [-0.0332, ["Türantrieb"]],
      [-7e-3, ["Schachtbeleuchtung"]],
      [0.028, ["Fahrkorbbeleuchtung"]],
      [0.0543, ["USV"]]
    ];
    for (const [x, ls] of bot) vert(x, 1.283, ls, 9, "left");
    text(g, "Hauptschalter", X(-0.136), Y2(1.287), 12, { b: true, a: "center" });
    text(g, "Rückholsteuerung", X(0.0935), Y2(1.287), 11, { a: "center" });
    const bmk = [["Q1", -0.136], ["K72", -0.103], ["F4", -0.077], ["F4.1", -0.0507], ["F5", -0.0332], ["F9", -7e-3], ["F21", 0.028], ["S21", 0.0935]];
    for (const [n, x] of bmk) text(g, n, X(x), Y2(1.221), 13, { b: true, a: "center" });
    for (const [x, y] of [[0.106, 1.44], [0.106, 1.374], [-0.164, 1.374]]) {
      g.fillStyle = "#9a9a9a";
      g.beginPath();
      g.arc(X(x), Y2(y), 6, 0, 7);
      g.fill();
      g.fillStyle = "#555";
      g.fillRect(X(x) - 4, Y2(y) - 1, 8, 2);
    }
    g.strokeStyle = "rgba(255,255,255,0.18)";
    g.lineWidth = 3;
    g.strokeRect(2, 2, 716, 656);
  });
}
function q1Tex() {
  return tex(128, 128, (g) => {
    g.fillStyle = "#f3c400";
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = "#7a6200";
    g.lineWidth = 4;
    g.strokeRect(2, 2, 124, 124);
    g.fillStyle = "#111";
    g.textBaseline = "middle";
    text(g, "0", 16, 64, 22, { b: true, a: "center" });
    text(g, "I", 64, 14, 22, { b: true, a: "center" });
  });
}
function s21Tex() {
  return tex(128, 128, (g) => {
    g.fillStyle = "#e8e8e4";
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = "#999";
    g.lineWidth = 3;
    g.strokeRect(2, 2, 124, 124);
    g.fillStyle = "#111";
    g.textBaseline = "middle";
    text(g, "0", 64, 15, 20, { b: true, a: "center" });
    text(g, "1", 18, 78, 18, { b: true, a: "center" });
    text(g, "↓", 18, 102, 20, { b: true, a: "center" });
    text(g, "1", 110, 78, 18, { b: true, a: "center" });
    text(g, "↑", 110, 102, 20, { b: true, a: "center" });
  });
}
function psuTex() {
  return tex(200, 520, (g) => {
    g.fillStyle = "#dcddd8";
    g.fillRect(0, 0, 200, 520);
    const hoch = (s, x, y, size) => {
      g.save();
      g.translate(x, y);
      g.rotate(-Math.PI / 2);
      text(g, s, 0, 0, size, { b: true, c: "#33363a" });
      g.restore();
    };
    g.fillStyle = "#4a4d51";
    g.fillRect(44, 20, 58, 104);
    g.fillRect(6, 388, 76, 60);
    ["+", "+", "⏚", "−", "−"].forEach((l, i) => {
      g.fillStyle = "#17181a";
      g.fillRect(56, 26 + i * 20, 24, 14);
      text(g, l, 116, 39 + i * 20, 16, { b: true, c: "#33363a" });
    });
    ["L/+", "N/−"].forEach((l, i) => {
      g.fillStyle = "#17181a";
      g.fillRect(14, 396 + i * 26, 34, 18);
      text(g, l, 94, 411 + i * 26, 16, { c: "#33363a" });
    });
    hoch("Ausgang 24 V DC 5 A", 34, 172, 13);
    hoch("Eingang 100–240 V AC", 196, 470, 12);
    hoch("24 V DC", 188, 130, 20);
    g.fillStyle = "#2a2c2f";
    g.fillRect(48, 158, 26, 34);
    text(g, "13", 86, 172, 13);
    text(g, "14", 86, 190, 13);
    g.fillStyle = "#2bd94a";
    g.beginPath();
    g.arc(62, 222, 8, 0, 7);
    g.fill();
    text(g, "DC OK", 78, 228, 16, { b: true, c: "#222" });
    g.fillStyle = "#17181a";
    g.beginPath();
    g.arc(62, 254, 9, 0, 7);
    g.fill();
    text(g, "24–28 V", 78, 260, 13);
  });
}
function hsgTex() {
  return tex(256, 460, (g) => {
    g.fillStyle = "#c4c8cc";
    g.fillRect(0, 0, 256, 460);
    for (let i = 0; i < 400; i++) {
      g.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "90,95,100"},${Math.random() * 0.12})`;
      g.fillRect(0, Math.random() * 460, 256, 1);
    }
    g.strokeStyle = "#8c9094";
    g.lineWidth = 3;
    g.strokeRect(6, 6, 244, 448);
    for (const [l, c, x, y, a] of [["Verzögerung", "#7a2a26", 104, 34, "right"], ["Überstrom", "#7a2a26", 226, 150, "right"], ["Entladen", "#8a7220", 226, 212, "right"], ["Laden", "#2bff5a", 226, 274, "right"]]) {
      g.fillStyle = c;
      g.beginPath();
      g.arc(x + 12, y - 5, 7, 0, 7);
      g.fill();
      text(g, l, x, y, 14, { a, c: "#222" });
    }
    g.strokeStyle = "#444";
    g.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(134 + i * 22, 20);
      g.lineTo(134 + i * 22, 70 + i % 2 * 16);
      g.stroke();
      g.beginPath();
      g.arc(134 + i * 22, 58, 7, 0, 7);
      g.stroke();
    }
    text(g, "Alarm  Zone  Notlicht", 128, 108, 12, { c: "#222" });
    text(g, "Alhamdan", 100, 250, 24, { b: true, i: true, a: "center", c: "#1c4f9c" });
    text(g, "G2 24V", 100, 312, 32, { b: true, a: "center", c: "#1a1a1a" });
    text(g, "CE", 206, 340, 24, { b: true, a: "center", c: "#222" });
    text(g, "Lichtnetz", 14, 408, 13, { c: "#222" });
    text(g, "230 V   N", 14, 428, 13, { c: "#222" });
    g.fillStyle = "#7d8286";
    for (const [x, y] of [[26, 180], [216, 40], [206, 380]]) {
      g.beginPath();
      g.arc(x, y, 8, 0, 7);
      g.fill();
    }
  });
}
function karteTex() {
  return tex(128, 512, (g) => {
    g.fillStyle = "#f4f2e6";
    g.fillRect(0, 0, 128, 512);
    g.fillStyle = "#e8c21e";
    g.fillRect(0, 0, 128, 40);
    g.fillRect(0, 472, 128, 40);
    ["ACHTUNG", "WARNING", "ATTENTION", "ATTENZIONE", "ATENCIÓN", "ВНИМАНИЕ"].forEach((l, i) => {
      const y = 52 + i * 70;
      g.fillStyle = "#e8c21e";
      g.fillRect(4, y, 120, 26);
      g.fillStyle = "#1a1a1a";
      g.beginPath();
      g.moveTo(18, y + 3);
      g.lineTo(30, y + 23);
      g.lineTo(6, y + 23);
      g.fill();
      text(g, "!", 18, y + 21, 15, { b: true, a: "center", c: "#e8c21e" });
      text(g, l, 34, y + 19, 13, { b: true });
      g.fillStyle = "#777";
      for (let j = 0; j < 3; j++) g.fillRect(8, y + 34 + j * 9, 108 - j * 18, 3);
    });
  });
}
function usvFrontTex() {
  return tex(290, 430, (g) => {
    g.fillStyle = "#26272a";
    g.fillRect(0, 0, 290, 430);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = "#141517";
      g.fillRect(0, 26 + i * 34, 282, 9);
      g.fillStyle = "#3a3c40";
      g.fillRect(0, 35 + i * 34, 282, 3);
    }
    g.fillStyle = "#17181a";
    g.fillRect(12, 170, 246, 190);
    g.strokeStyle = "#c9ccd0";
    g.lineWidth = 2;
    g.beginPath();
    g.arc(245, 214, 6, -1, 4.14);
    g.moveTo(245, 205);
    g.lineTo(245, 213);
    g.stroke();
    text(g, "▲▼", 234, 259, 11, { c: "#c9ccd0" });
    for (let i = 0; i < 5; i++) {
      g.fillStyle = "#141517";
      g.fillRect(268, 200 + i * 36, 22, 16);
      g.fillRect(0, 372 + i * 11, 180, 4);
    }
    g.fillStyle = "#f0f1f3";
    g.fillRect(196, 384, 78, 26);
    text(g, "Alhamdan", 235, 402, 14, { b: true, a: "center", c: "#1c4f9c" });
  });
}
function usvSeiteTex() {
  return tex(620, 430, (g) => {
    g.fillStyle = "#2a2b2e";
    g.fillRect(0, 0, 620, 430);
    g.fillStyle = "#0b0b0c";
    for (const [x, y, nx, ny] of [[60, 110, 38, 2], [60, 160, 18, 17], [400, 150, 13, 7], [400, 300, 13, 8]]) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      g.beginPath();
      g.arc(x + i * 13, y + j * 13, 3.6, 0, 7);
      g.fill();
    }
  });
}
function counterTex() {
  return tex(88, 200, (g) => {
    g.fillStyle = "#18181a";
    g.fillRect(0, 0, 88, 200);
    g.fillStyle = "#e9e9e4";
    g.fillRect(8, 46, 72, 36);
    g.fillStyle = "#111";
    for (let i = 0; i < 6; i++) text(g, String((i * 7 + 3) % 10), 14 + i * 11, 72, 18, { b: true, f: "Consolas, monospace" });
    text(g, "h", 44, 108, 16, { a: "center", c: "#ddd" });
    g.fillStyle = "#333";
    g.fillRect(16, 140, 56, 30);
  });
}
function rectTex() {
  return tex(188, 136, (g) => {
    g.fillStyle = "#e2661b";
    g.fillRect(0, 0, 188, 136);
    g.fillStyle = "#f6f6f2";
    g.fillRect(10, 12, 168, 84);
    g.fillStyle = "#111";
    text(g, "Gleichrichter", 18, 34, 16, { b: true });
    text(g, "Typ G-205", 18, 56, 13);
    text(g, "255 V~   1,30 s", 18, 74, 12);
    text(g, "3,0 / 1,5 A", 18, 90, 12);
    text(g, "CE", 150, 88, 16, { b: true });
  });
}
function filterTex() {
  return tex(176, 280, (g) => {
    const gr = g.createLinearGradient(0, 0, 176, 0);
    gr.addColorStop(0, "#a48e58");
    gr.addColorStop(0.5, "#cdb87e");
    gr.addColorStop(1, "#a48e58");
    g.fillStyle = gr;
    g.fillRect(0, 0, 176, 280);
    g.fillStyle = "#f3f3ef";
    g.fillRect(14, 20, 148, 96);
    g.fillStyle = "#111";
    text(g, "Netzfilter", 22, 46, 18, { b: true });
    text(g, "250 V~  6 A", 22, 70, 14);
    text(g, "50/60 Hz", 22, 90, 14);
    text(g, "-25…+85 °C", 22, 108, 12);
  });
}
function warnStripTex() {
  return tex(144, 2208, (g) => {
    g.fillStyle = "#f5d10c";
    g.fillRect(0, 0, 144, 2208);
    g.save();
    g.translate(72, 2208 - 150);
    g.rotate(-Math.PI / 2);
    g.fillStyle = "#111";
    [
      ["Achtung!  Bei ausgeschaltetem Hauptschalter stehen X1, X5, X70, die Steckdosen und alle orangen Leitungen weiterhin unter Spannung.", "USV zusätzlich ausschalten!"],
      ["Attention!  With the main switch off, terminals X1, X5, X70, the sockets and all orange wires are still live.", "Switch off the UPS as well!"],
      ["Attention!  Interrupteur principal coupé : X1, X5, X70, les prises et tous les fils orange restent sous tension.", "Couper aussi l’onduleur !"],
      ["Attenzione!  Con l’interruttore principale spento X1, X5, X70, le prese e tutti i fili arancioni restano in tensione.", "Spegnere anche il gruppo di continuità!"],
      ["¡Atención!  Con el interruptor principal apagado, X1, X5, X70, los enchufes y todos los cables naranjas siguen con tensión.", "¡Apagar también el SAI!"]
    ].forEach(([a, b], i) => {
      text(g, a, 0, -46 + i * 25, 19, { b: i === 0 });
      text(g, b, 1490, -46 + i * 25, 19, { b: i === 0 });
    });
    g.restore();
    triangle(g, 72, 2208 - 80, 40, "#f5d10c", "#111");
  });
}
function doorTex() {
  const P = 1500, R2 = (x, y, w, h) => [(x - w / 2) * P, (y - h / 2) * P, w * P, h * P];
  return tex(600, 3e3, (g) => {
    g.fillStyle = "#d2d3cd";
    g.fillRect(0, 0, 600, 3e3);
    for (let i = 0; i < 4e3; i++) {
      g.fillStyle = `rgba(0,0,0,${Math.random() * 0.03})`;
      g.fillRect(Math.random() * 600, Math.random() * 3e3, 2, 2);
    }
    g.strokeStyle = "#1b1c1e";
    g.lineWidth = 16;
    g.strokeRect(22, 22, 556, 2956);
    g.fillStyle = "#f0f0ec";
    for (let y2 = 140; y2 < 2900; y2 += 37) g.fillRect(568, y2, 8, 12);
    let [x, y, w, h] = R2(0.123, 0.068, 0.099, 0.051);
    g.fillStyle = "#fbfbf8";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#111";
    g.textBaseline = "alphabetic";
    text(g, "ALHAMDAN", x + 6, y + 15, 11, { b: true });
    text(g, "21500154 - 20", x + 6, y + 30, 9);
    text(g, "9433607", x + 6, y + 46, 9);
    text(g, "Schr. 400x2000x200R7035", x + 6, y + 58, 9);
    text(g, "57-04334", x + 6, y + 72, 9);
    text(g, "CE", x + w - 30, y + 18, 13, { b: true });
    for (let i = 0; i < 64; i++) if (i * 37 % 5 < 3) g.fillRect(x + w - 34 + i % 8 * 3, y + 30 + Math.floor(i / 8) * 3, 3, 3);
    g.fillStyle = "#f2c200";
    g.beginPath();
    g.arc(0.329 * P, 0.068 * P, 12, 0, 7);
    g.fill();
    g.strokeStyle = "#111";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0.329 * P, 0.068 * P - 7);
    g.lineTo(0.329 * P, 0.068 * P + 1);
    g.moveTo(0.329 * P - 7, 0.068 * P + 1);
    g.lineTo(0.329 * P + 7, 0.068 * P + 1);
    g.moveTo(0.329 * P - 4, 0.068 * P + 4);
    g.lineTo(0.329 * P + 4, 0.068 * P + 4);
    g.stroke();
    [x, y, w, h] = R2(0.169, 0.507, 0.115, 0.112);
    g.fillStyle = "#fbfbf8";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#111";
    text(g, "QC 1 Check", x + 6, y + 14, 10, { b: true });
    text(g, "Datum", x + 6, y + 25, 9);
    text(g, "QC 5 Check", x + w / 2 + 4, y + 14, 10, { b: true });
    text(g, "Datum", x + w / 2 + 4, y + 25, 9);
    g.fillStyle = "#888";
    for (let i = 0; i < 8; i++) {
      g.fillRect(x + 6, y + 44 + i * 16, w / 2 - 12, 1);
      g.fillRect(x + w / 2 + 4, y + 44 + i * 16, w / 2 - 12, 1);
    }
    hand(g, "09.11.22", x + 8, y + 41, 11);
    hand(g, "16.5.23", x + 8, y + 57, 12, "#c0282a");
    hand(g, "11.1.24", x + 8, y + 74, 13, "#111");
    hand(g, "14.1.25", x + 8, y + 90, 13, "#111");
    hand(g, "30.03.2026", x + 8, y + 106, 11, "#333");
    hand(g, "11-2024", x + w / 2 + 6, y + 41, 11, "#111");
    [x, y, w, h] = R2(0.292, 0.536, 0.117, 0.172);
    g.fillStyle = "#f6d10b";
    g.fillRect(x, y, w, h);
    g.strokeStyle = "#111";
    g.lineWidth = 2;
    g.strokeRect(x + 4, y + 4, w - 8, h - 8);
    triangle(g, x + w / 2, y + 52, 38, "#f6d10b", "#111");
    g.fillStyle = "#111";
    text(g, "Achtung!", x + w / 2, y + 112, 13, { b: true, a: "center" });
    ["Nach dem Ausschalten des", "Hauptschalters stehen noch", "unter Spannung:", "", "Fahrkorb-, Schacht-, Triebwerk-", "und Rollenraumlicht sowie Not-", "rufeinrichtung und Gruppen-", "steuerung."].forEach((l, i) => text(g, l, x + w / 2, y + 130 + i * 12, 9, { a: "center" }));
    text(g, "Schaltplan beachten!", x + w / 2, y + h - 14, 10, { b: true, a: "center" });
    [x, y, w, h] = R2(0.165, 0.647, 0.103, 0.033);
    g.fillStyle = "#c8cacb";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#222";
    ["Bremsfangvorrichtung   Bj. 46/2015", "Q 675 kg   P 800 kg   G 1138 kg", "Bremskraft abwärts 23600 N   vA ≤ 1 m/s", "Schiene 16 mm, bearbeitet, geölt"].forEach((l, i) => text(g, l, x + 5, y + 12 + i * 11, i ? 7.5 : 8, { b: !i }));
    [x, y, w, h] = R2(0.289, 0.689, 0.122, 0.12);
    g.fillStyle = "#7f8fa8";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#fbfbf8";
    g.fillRect(x + 5, y + 5, w - 10, h - 10);
    g.fillStyle = "#1f4f9c";
    g.fillRect(x + 10, y + 10, 18, 18);
    text(g, "Alhamdan Service", x + 34, y + 24, 12, { b: true, c: "#1f4f9c" });
    g.fillStyle = "#111";
    const rows = ["Steuerung / Frequenzumrichter:", "Datensatz FST ins Backup geschrieben:", "Datensatz Steuerung ins Firmenarchiv:", "Datensatz FU ins Firmenarchiv:"];
    text(g, rows[0], x + 10, y + 46, 8);
    rows.slice(1).forEach((r, i) => {
      const yy = y + 66 + i * 38;
      text(g, r, x + 10, yy, 8);
      text(g, "Name:", x + 10, yy + 18, 8);
      text(g, "Datum:", x + w / 2 + 4, yy + 18, 8);
      g.strokeStyle = "#1a1a40";
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(x + 36, yy + 16);
      for (let k2 = 0; k2 < 6; k2++) g.lineTo(x + 40 + k2 * 7, yy + 12 + k2 % 2 * 6);
      g.stroke();
      hand(g, "27.10.16", x + w / 2 + 32, yy + 19, 10);
    });
    [x, y, w, h] = R2(0.064, 0.92, 0.069, 0.05);
    g.fillStyle = "#c3c6c8";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#222";
    ["Motor 3~ Stern   16 Pole", "285 V  10,4 A  21,2 Hz", "3,8 kW  159 1/min  230 Nm", "S3-40 %  cos φ 0,95", "IP33  155 (F)  144 kg", "zweikreisige Bremse"].forEach((l, i) => text(g, l, x + 4, y + 13 + i * 11, 7.5, { b: !i }));
    g.fillStyle = "#9b9d9f";
    g.beginPath();
    g.arc(0.205 * P, 0.727 * P, 10, 0, 7);
    g.fill();
    g.fillStyle = "#c88c6a";
    g.beginPath();
    g.arc(0.205 * P, 0.727 * P, 6, 0, 7);
    g.fill();
  });
}
function typeTex() {
  return tex(408, 420, (g) => {
    g.fillStyle = "#fbfbf8";
    g.fillRect(0, 0, 408, 420);
    g.strokeStyle = "#444";
    g.lineWidth = 3;
    g.strokeRect(4, 4, 400, 412);
    g.fillStyle = "#111";
    text(g, "Alhamdan", 22, 48, 30, { b: true, i: true });
    g.fillRect(22, 54, 132, 3);
    text(g, "Steuerungen", 250, 44, 20);
    const f2 = [["Type:", "FST-2"], ["Auftrag:", "140052"], ["Fa.Nr.:", "TC151623"], ["Datum:", "10-2015"]];
    f2.forEach(([k2, v], i) => {
      text(g, k2, 26, 94 + i * 26, 19);
      text(g, v, 140, 94 + i * 26, 19, { b: i === 0 });
    });
    const r = [["Steuersp.:", "230V/N/PE/50Hz±10%"], ["Betriebssp.:", "400V/N/PE/50Hz±10%"], ["Signalsp.:", "24V DC 5A"], ["Elektroniksp.:", ""], ["Motorleistung:", "3.40 KW / 12.00 A"], ["Schutzart:", "IP 52"]];
    r.forEach(([k2, v], i) => {
      text(g, k2, 190, 212 + i * 22, 16, { a: "right" });
      text(g, v, 196, 212 + i * 22, 16);
    });
    text(g, "EN-81  TRA", 22, 368, 18);
    text(g, "VDE 0660", 22, 394, 18);
    barcode(g, 214, 358, 170, 44, 11);
  });
}
function evakTex() {
  return tex(592, 1e3, (g) => {
    g.fillStyle = "#fbfbf8";
    g.fillRect(0, 0, 592, 1e3);
    g.fillStyle = "#9a1b2e";
    g.textBaseline = "alphabetic";
    text(g, "Evakuierungsanleitung", 300, 40, 28, { b: true, a: "center" });
    g.strokeStyle = "#333";
    g.lineWidth = 2;
    g.strokeRect(14, 56, 564, 86);
    triangle(g, 52, 100, 22, "#f2c200", "#111", false);
    triangle(g, 540, 100, 22, "#f2c200", "#111", false);
    g.fillStyle = "#111";
    ["Nur unterwiesene Personen dürfen evakuieren!", "Evakuieren nur im Notfall – immer zur nächsten Etage!", "Sicherheitseinrichtungen NIE überbrücken!"].forEach((l, i) => text(g, l, 296, 84 + i * 22, 15, { b: true, a: "center" }));
    const pic = (y2, h, draw, cap) => {
      g.strokeStyle = "#bbb";
      g.lineWidth = 1;
      g.strokeRect(16, y2, 120, h);
      draw();
      g.fillStyle = "#333";
      text(g, cap, 76, y2 + h + 14, 11, { a: "center" });
    };
    pic(170, 90, () => {
      g.fillStyle = "#222";
      g.fillRect(30, 185, 92, 60);
      g.fillStyle = "#ff3a96";
      text(g, "0.00", 40, 214, 22, { b: true, f: "Consolas, monospace" });
      text(g, "0 ▲", 40, 238, 18, { b: true });
    }, "Notbetrieb-Monitor");
    pic(300, 100, () => {
      g.fillStyle = "#e8e8e4";
      g.fillRect(36, 310, 80, 80);
      g.fillStyle = "#222";
      g.beginPath();
      g.arc(76, 350, 24, 0, 7);
      g.fill();
      g.fillStyle = "#ddd";
      g.fillRect(72, 330, 8, 40);
      g.fillStyle = "#111";
      text(g, "↓", 30, 396, 16);
      text(g, "↑", 112, 396, 16);
    }, "S21");
    pic(440, 90, () => {
      g.fillStyle = "#f3c400";
      g.fillRect(46, 452, 60, 66);
      g.fillStyle = "#c0221a";
      g.beginPath();
      g.arc(76, 485, 16, 0, 7);
      g.fill();
      g.fillRect(70, 458, 12, 54);
    }, "Q1");
    pic(580, 110, () => {
      g.fillStyle = "#222";
      g.fillRect(22, 586, 108, 16);
      g.fillStyle = "#fff";
      text(g, "NOTBETRIEB", 76, 598, 10, { b: true, a: "center" });
      for (let i = 0; i < 5; i++) {
        g.fillStyle = "#e8e8e4";
        g.fillRect(24 + i * 21, 606, 18, 50);
        g.fillStyle = "#777";
        g.fillRect(28 + i * 21, 640, 10, 10);
      }
      g.fillStyle = "#111";
      ["S1000", "S140", "S141", "S25", "S105"].forEach((n, i) => text(g, n, 33 + i * 21, 670, 7, { a: "center" }));
    }, "Notbetrieb");
    const steps = [
      ["Schritt 1: Personen beruhigen", "Über die Sprechstelle oder durch Zuruf Kontakt aufnehmen und die Befreiung ankündigen. Die Eingeschlossenen sollen von der Tür Abstand halten."],
      ["Schritt 2: Fahrkorb lokalisieren", "Am Notbetrieb-Monitor ablesen, ob der Fahrkorb in der Zone steht (alle drei LEDs Zone/Bündig leuchten). Ja: Etage ablesen (00 = unterste), Q1 auf 0, weiter mit Schritt 5. Nein: Schritt 3."],
      ["Schritt 3: Mit der Rückholsteuerung in die Zone fahren", "S21 nach links (1↓) oder rechts (1↑) halten, bis alle drei LEDs leuchten. Etage ablesen, Q1 auf 0, weiter mit Schritt 5. Fährt der Fahrkorb nicht: Q1 auf 0, Schritt 4."],
      ["Schritt 4: Mit den Bremslüfttastern in die Zone", "S1000 Notbetrieb EIN. S140 und S141 zusammen drücken und halten. Bei 0,20 m/s loslassen, bis Zone/Bündig wiederholen. Danach S1000 AUS."],
      ["Schritt 5: Personen evakuieren", "Zur Etage des Fahrkorbs gehen. Schachttür mit dem Dreikant entriegeln und öffnen. Stolpergefahr an der Schwelle!"],
      ["Schritt 6: Abschluss", "Fahrkorb- und Schachttür schließen und Verriegelung prüfen. Ist das nicht möglich: Zugang sperren, Absturzgefahr! Aufzugsfirma sofort benachrichtigen."]
    ];
    let y = 176;
    for (const [h, t2] of steps) {
      g.fillStyle = "#111";
      text(g, h, 150, y, 14, { b: true });
      y = para(g, t2, 150, y + 18, 425, 12, 15) + 12;
    }
    g.strokeStyle = "#333";
    g.lineWidth = 1.5;
    g.strokeRect(14, 906, 564, 64);
    g.fillStyle = "#f2c200";
    g.beginPath();
    g.arc(46, 938, 20, 0, 7);
    g.fill();
    g.fillStyle = "#111";
    text(g, "i", 46, 948, 26, { b: true, a: "center" });
    para(g, "Können die Personen nicht befreit werden, den Störungsdienst rufen und die Aufzugsfirma informieren.", 76, 930, 490, 13, 16);
    text(g, "Evak-Anl. 2012/07", 560, 992, 9, { a: "right", c: "#777" });
  });
}
function kurzTex() {
  return tex(625, 1550, (g) => {
    g.fillStyle = "#f3c614";
    g.fillRect(0, 0, 625, 1550);
    g.strokeStyle = "#6b5600";
    g.lineWidth = 1.5;
    for (const x of [209, 417]) {
      g.beginPath();
      g.moveTo(x, 18);
      g.lineTo(x, 1530);
      g.stroke();
    }
    g.fillStyle = "#111";
    g.textBaseline = "alphabetic";
    const head = (s, x, y2, size = 17, center2 = false) => {
      text(g, s, x, y2, size, { b: true, a: center2 ? "center" : "left" });
      const w = g.measureText(s).width;
      g.fillRect(center2 ? x - w / 2 : x, y2 + 3, w, 1.5);
    };
    let y = 34;
    text(g, "FST-Kurzanleitung", 104, y, 20, { b: true, a: "center" });
    y += 30;
    head("Sicherheitshinweise:", 104, y, 15, true);
    y += 22;
    y = para(g, "Diese Hinweise und die Dokumentation der Steuerung (Schaltplan, Inbetriebnahmeanleitung, Handbuch) müssen an der Anlage bereitliegen. Installation, Inbetriebnahme und Instandhaltung nur durch qualifiziertes Personal nach VDE 0105 bzw. IEC 364.", 10, y, 190, 10, 12.5) + 6;
    y = para(g, "Gültige Normen (EN 81, BGV A3) und die Bedingungen des örtlichen Netzbetreibers beachten. Die Netzspannung muss zum Typenschild passen. Bei allen Arbeiten zuerst freischalten und gegen Wiedereinschalten sichern.", 10, y, 190, 10, 12.5) + 14;
    head("Die Anzeige:", 104, y, 16, true);
    y += 22;
    text(g, "Aufbau", 10, y, 10);
    y += 6;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 20; c++) {
      g.strokeStyle = "#222";
      g.lineWidth = 0.8;
      g.strokeRect(14 + c * 8.4, y + r * 11, 8.4, 11);
    }
    ["A", "B", "C", "D"].forEach((l, r) => text(g, l, 186, y + r * 11 + 9, 9, { b: true }));
    for (let c = 1; c <= 19; c += 2) text(g, String(c), 18 + (c - 1) * 8.4, y + 56, 8, { a: "center" });
    y += 72;
    y = para(g, "Vier Zeilen A–D mit je zwanzig Spalten.", 10, y, 190, 10, 12.5) + 6;
    const lcd2 = (s, row, cap) => {
      g.strokeStyle = "#222";
      g.lineWidth = 1.2;
      g.strokeRect(14, y, 166, 40);
      g.fillStyle = "rgba(0,0,0,0.25)";
      g.fillRect(16, y + 2, 162, 13);
      g.fillStyle = "#111";
      text(g, s, 97, y + 12, 10, { b: true, a: "center", f: "Consolas, monospace" });
      text(g, row, 186, y + 12, 9, { b: true });
      y = para(g, cap, 10, y + 54, 190, 10, 12.5) + 8;
    };
    lcd2("GESCHLOSSEN", "A", "Zeile A: höchstpriorisierter Zustand des Sicherheitskreises.");
    lcd2("INSPEKTION", "B", "Zeile B: Zustände und Fehler, solange sie anstehen.");
    lcd2(">A<  ===I=== -Z", "C", "Zeile C: links Türstatus, rechts Bündiganzeige. Fehlertexte evtl. abgekürzt.");
    lcd2("+00 [16]  16:20:45", "D", "Zeile D: Fahrkorbstand und Richtung, Zieletage, Innen-/Außenfreigabe, Uhrzeit.");
    y += 6;
    head("Testfahrt beenden", 10, y, 12);
    y += 18;
    y = para(g, "Mit [→] das Testmenü aufrufen, mit [↓]/[↑] den Punkt Testfahrt Aus wählen und mit [Enter] bestätigen.", 10, y, 190, 10, 12.5) + 10;
    head("Autotestfahrt Ein/Aus", 10, y, 12);
    y += 18;
    y = para(g, "Setzt fortwährend Innenrufe, z. B. für Einstellarbeiten in Bewegung. Endet nach zwei Stunden ohne Eingabe.", 10, y, 190, 10, 12.5) + 10;
    head("Service Mode Ein/Aus", 10, y, 12);
    y += 18;
    y = para(g, "Während der Servicearbeiten werden auftretende Fehlermeldungen nicht nach außen gemeldet.", 10, y, 190, 10, 12.5) + 10;
    head("Endschaltertest Oben/Unten", 10, y, 12);
    y += 18;
    para(g, "Oben: nicht aus der obersten, unten: nicht aus der untersten Haltestelle starten. Der Fahrkorb fährt auf den Notendschalter. Zurück mit der Rückholsteuerung.", 10, y, 190, 10, 12.5);
    y = 30;
    const X2 = 218;
    text(g, "Spalte", X2, y, 10, { b: true });
    text(g, "Symbol/Beschreibung", X2 + 50, y, 10, { b: true });
    y += 16;
    const tab = [
      ["2", "↑", "Fahrkorbrichtung auf"],
      ["", "↓", "Fahrkorbrichtung ab"],
      ["3-4", "", "aktuelle Etage"],
      ["5", "[", "Innenruf gesetzt"],
      ["", "x", "Innensteuerung gesperrt"],
      ["6-7", "", "Zieletage"],
      ["8", "]", "Außenruf gesetzt"],
      ["", "x", "Außensteuerung gesperrt"],
      ["13-20", "", "aktuelle Uhrzeit"]
    ];
    for (const [a, b, c] of tab) {
      text(g, a, X2 + 16, y, 10, { a: "center" });
      text(g, b, X2 + 50, y, 10, { b: true });
      text(g, c, X2 + 64, y, 10);
      y += 14;
    }
    y += 14;
    head("Die Tastatur", 313, y, 16, true);
    y += 16;
    const key2 = (k2, x, yy, grey, w = 34, h = 28) => {
      g.fillStyle = grey ? "#9c9a8c" : "#f6f2dc";
      g.fillRect(x, yy, w, h);
      g.strokeStyle = "#222";
      g.lineWidth = 1.2;
      g.strokeRect(x, yy, w, h);
      if (grey) {
        g.save();
        g.beginPath();
        g.rect(x, yy, w, h);
        g.clip();
        g.strokeStyle = "rgba(0,0,0,0.25)";
        g.lineWidth = 1;
        for (let i = -h; i < w; i += 4) {
          g.beginPath();
          g.moveTo(x + i, yy + h);
          g.lineTo(x + i + h, yy);
          g.stroke();
        }
        g.restore();
      }
      g.fillStyle = "#111";
      text(g, k2, x + w / 2, yy + h / 2 + 4, k2.length > 1 ? 9 : 12, { b: true, a: "center" });
    };
    key2("Drive", 262, y, true);
    key2("▲", 300, y, false);
    key2("◄", 262, y + 32, false);
    key2("Enter", 300, y + 32, true);
    key2("►", 338, y + 32, false);
    key2("Shift", 262, y + 64, true);
    key2("▼", 300, y + 64, false);
    y += 108;
    y = para(g, "Sieben Tasten, Funktion siehe unten.", X2, y, 190, 10, 12.5) + 6;
    text(g, "Tasten-Funktion:", X2, y, 11, { b: true });
    y += 16;
    const fn = (ks, t2, sub) => {
      let x = X2;
      for (const k2 of ks) {
        key2(k2, x, y, k2.length > 1, k2.length > 1 ? 30 : 20, 18);
        x += (k2.length > 1 ? 30 : 20) + 10;
        if (ks.length > 1 && k2 === ks[0]) text(g, "+", x - 6, y + 13, 10, { b: true, a: "center" });
      }
      g.fillStyle = "#111";
      text(g, t2, x + 2, y + 13, 10, { b: true });
      y = para(g, sub, X2, y + 30, 190, 10, 12.5) + 6;
    };
    fn(["Enter"], "Menü - Eingabe", "Ruft das Hauptmenü auf, im Menü Eingabetaste.");
    fn(["Drive"], "Drive - Menü", "Frequenzumrichter-Menü über die DCP-Schnittstelle.");
    fn(["►"], "Test - Menü", "Ruft das Testmenü auf.");
    fn(["◄"], "Außensteuerung EIN/AUS", "Schaltet die Außensteuerung ein bzw. aus.");
    fn(["▲"], "Oberster Ruf", "Innenruf in die oberste Etage.");
    fn(["▼"], "Unterster Ruf", "Innenruf in die unterste Etage.");
    y = para(g, "Zweite Ebene mit Shift: immer zuerst Shift drücken, dann die zweite Taste dazu.", X2, y + 2, 190, 10, 12.5) + 6;
    fn(["Shift", "Enter"], "Infoanzeige", "Soft- und Hardwareversion.");
    fn(["Shift", "►"], "Anzeige rechts", "Schaltet die rechte Hälfte von Zeile C um.");
    fn(["Shift", "◄"], "Anzeige links", "Schaltet die linke Hälfte von Zeile C um.");
    fn(["Shift", "▲"], "eins auf", "Innenruf eine Etage aufwärts.");
    fn(["Shift", "▼"], "eins ab", "Innenruf eine Etage abwärts.");
    head("V-Mon. Test Oben/Unten", X2, y + 6, 12);
    y += 24;
    para(g, "[Enter] gedrückt halten, bis der Fahrkorb anhält. Zeile B: LSU-GESCHW. ENDSCHLTR. Weiter nach Stoerungs Reset.", X2, y, 190, 10, 12.5);
    y = 34;
    const X3 = 426;
    head("Testmenü", 521, y, 17, true);
    y += 22;
    y = para(g, "Nach dem Aufruf des Testmenüs erscheint:", X3, y, 190, 10, 12.5) + 4;
    const menu2 = [
      "Testmenü",
      ">Stoerungs Reset",
      " Tuer Sperren bzw. Entsperren",
      " Testfahrt",
      " Auto Testfahrt Ein bzw. Aus",
      " Service Mode Ein bzw. Aus",
      " Endsch. Test Oben",
      " Endsch. Test Unten",
      " V-Mod. Test Oben",
      " V-Mod. Test Unten",
      " LSU Test",
      " Puffer Test Oben",
      " Puffer Test Unten",
      " UCM-A3 Test Aufw.",
      " UCM-A3 Test Abw.",
      " UCM-A3 Test Aktor",
      " UCM-A3 Fehler Reset",
      " FangTest-Automatik",
      " FangTest-Sofort",
      " Fang Reset"
    ];
    for (const m of menu2) {
      text(g, m, X3, y, 10.5, { f: "Consolas, monospace" });
      y += 13;
    }
    y = para(g, "Mit [↓] bzw. [↑] auswählen. Der blinkende Cursor (>) markiert die Auswahl.", X3, y + 4, 190, 10, 12.5) + 10;
    text(g, "Funktion und Aufruf", X3, y, 12, { b: true });
    y += 20;
    const sec = (h, t2) => {
      text(g, h, X3, y, 11, { b: true });
      y = para(g, t2, X3, y + 15, 188, 10, 12.5) + 8;
    };
    sec("Stoerungs Reset", "Setzt Laufzeitfehler zurück, die zum Systemstop geführt haben (z. B. Zonenfehler, Anfahrüberwachung). [→], Stoerungs Reset ist vorgewählt, [Enter].");
    sec("Tuer Sperren / Entsperren", "Verhindert, dass Fahrgäste bei Servicearbeiten einsteigen. Eine gesperrte Tür zeigt Zeile C mit X, z. B. >AX<.");
    sec("Testfahrt Ein / Aus", "Innenrufe vom Schaltschrank aus: Punkt wählen, [Enter]. Danach Etage mit [↓]/[↑] wählen und mit [Enter] setzen.");
    sec("LSU Test", "Zeile B: LSU-TEST AUSGELOEST!, nach der Überwachungszeit Stillsetzen mit LSU-LAUFZEITUEBERWCH.");
    sec("Fang Test / Fang Reset", "FangTest-Automatik: [Enter] halten, bis der Begrenzer auslöst. FangTest-Sofort: Magnet sofort. Fang Reset setzt den Kontakt zurück.");
    sec("Puffer Test Oben / Unten", "Fahrkorb bzw. Gegengewicht setzt ungebremst mit Nenngeschwindigkeit auf den Puffer auf! [Enter] bis zum Aufsetzen halten, Loslassen bricht ab.");
    sec("UCM-A3 Test Aufw. / Abw.", "Prüft den Schutz gegen unbeabsichtigte Bewegung in der gewählten Richtung. Danach den Weg (Pd-Wert) ablesen und mit dem berechneten UCM-A3-Weg vergleichen.");
    sec("UCM-A3 Test Aktor", "Zehn Testfahrten prüfen die Bremse als Aktor. Ergebnis im Display: A3-Aktortest-OK.");
    sec("UCM-A3 Fehler Reset", "Nimmt die Anlage nach dem Fehler LSU-UCM wieder in Betrieb. Nur über diesen Menüpunkt.");
    head("Hauptmenü", 521, y + 6, 16, true);
    y += 28;
    y = para(g, "Wird mit [Enter] aufgerufen:", X3, y, 190, 10, 12.5) + 2;
    for (const m of ["HAUPTMENUE", ">      Service", "       Antrieb", "       Konfig"]) {
      text(g, m, X3 + 20, y, 10.5, { f: "Consolas, monospace" });
      y += 13;
    }
    para(g, "Fehlerliste löschen: Service, Fehlerliste Reset, [Enter], Sicherheitsabfrage mit [→] und [Enter] bestätigen. Zurück: zweimal [←].", X3, y + 8, 190, 10, 12.5);
  });
}
const DOTS = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  "^": ["00100", "00100", "01110", "01110", "11111", "11111", "00000"],
  "v": ["00000", "11111", "11111", "01110", "01110", "00100", "00100"]
};
function buildCabinet(world2, px2, py, pz) {
  const s = world2.sim;
  const cab = new THREE.Group();
  cab.position.set(px2, py + 0.03 + MY, pz);
  world2.scene.add(cab);
  world2.schrank = { obj: cab, adern: /* @__PURE__ */ new Map(), raus: [], belegt: /* @__PURE__ */ new Map(), draehte: [], neu: () => {
  }, tot: /* @__PURE__ */ new Set() };
  world2.ankern("HV", world2.punkt(cab, -0.165, -0.03 - MY, PZ + 0.03), "cab");
  world2.ankern("PLATTE", world2.punkt(cab, 0.17, 0.045 - MY, PZ + 5e-3), "cab");
  const buckets = /* @__PURE__ */ new Map();
  const put = (m, g) => {
    let a = buckets.get(m);
    if (!a) buckets.set(m, a = []);
    a.push(g);
  };
  const S2 = (m, x, y, z, w, h, d, rz = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rz) g.rotateZ(rz);
    put(m, g.translate(x, y, z));
  };
  const Cyl = (m, x, y, z, r, len, axis = "z", seg2 = 16) => {
    const g = new THREE.CylinderGeometry(r, r, len, seg2);
    if (axis === "x") g.rotateZ(Math.PI / 2);
    else if (axis === "z") g.rotateX(Math.PI / 2);
    put(m, g.translate(x, y, z));
  };
  const real = (m, g, x, y, z, parent = cab) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  };
  const plane = (m, x, y, z, w, h, parent = cab, ry2 = 0) => {
    const o = real(m, new THREE.PlaneGeometry(w, h), x, y, z, parent);
    o.rotation.y = ry2;
    return o;
  };
  const face = (m, w, h, ax, ay, x, y, z, rep) => {
    const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * rep);
    const vx = new THREE.Vector3(...ax), vy = new THREE.Vector3(...ay), vz = new THREE.Vector3().crossVectors(vx, vy);
    g.applyMatrix4(new THREE.Matrix4().makeBasis(vx, vy, vz).setPosition(x, y, z));
    put(m, g);
  };
  const C = {
    body: std$3(13882574, 0.55),
    frame: std$3(12895679, 0.5),
    plate: std$3(13028045, 0.4, 0.6),
    rail: std$3(12830667, 0.3, 0.85),
    duct: std$3(11842992, 0.75),
    dev: std$3(15000799, 0.5),
    devLight: std$3(14014161, 0.5),
    toggle: std$3(6122620, 0.45),
    black: std$3(1644827, 0.5),
    dark: std$3(3882563, 0.55),
    blue: std$3(2913487, 0.4),
    relBase: std$3(1920407, 0.5),
    orange: std$3(14705947, 0.5),
    copper: std$3(12876356, 0.35, 0.8),
    brass: std$3(13280332, 0.35, 0.8),
    silver: std$3(12040893, 0.3, 0.85),
    galv: std$3(11120048, 0.45, 0.8),
    pcb: std$3(1927738, 0.55),
    green: std$3(4102726, 0.55),
    white: std$3(15856108, 0.55),
    tab: std$3(3016464, 0.4),
    red: std$3(12591642, 0.45),
    z1: std$3(11968615, 0.35, 0.6),
    grey: std$3(9343122, 0.5),
    ctGrey: std$3(12567236, 0.5),
    relais: std$3(5019612, 0.45),
    ctDark: std$3(4935766, 0.5),
    ctDark2: std$3(3882821, 0.5),
    ledG: new THREE.MeshStandardMaterial({ color: 4259680, emissive: 3211088, emissiveIntensity: 1.5 }),
    lan: std$3(3106505, 0.45),
    knob: std$3(1974049, 0.35),
    pocket: new THREE.MeshStandardMaterial({ color: 13225424, roughness: 0.3, transparent: true, opacity: 0.55 })
  };
  const slotMat = new THREE.MeshStandardMaterial({ map: slotTex(), roughness: 0.75, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const atlas = document.createElement("canvas");
  atlas.width = 1024;
  atlas.height = 2048;
  const ag = atlas.getContext("2d");
  ag.textBaseline = "middle";
  const atlasTex = new THREE.CanvasTexture(atlas);
  atlasTex.colorSpace = THREE.SRGBColorSpace;
  atlasTex.anisotropy = 8;
  const atlasMat = new THREE.MeshStandardMaterial({ map: atlasTex, roughness: 0.7 });
  const uvPlane = (w, h, cx, cy, cw, ch) => {
    const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
    const u0 = cx / 1024, u1 = (cx + cw) / 1024, v1 = 1 - cy / 2048, v0 = 1 - (cy + ch) / 2048;
    uv.setXY(0, u0, v1);
    uv.setXY(1, u1, v1);
    uv.setXY(2, u0, v0);
    uv.setXY(3, u1, v0);
    return g;
  };
  let cell = 0;
  const tag = (t2, x, y, z, h, rz = 0, bg = "#f4f4f0", fg = "#111111") => {
    const i = cell++, cx = i % 8 * 128, cy = Math.floor(i / 8) * 32;
    ag.fillStyle = bg;
    ag.fillRect(cx, cy, 128, 32);
    ag.fillStyle = fg;
    ag.textAlign = "center";
    let f2 = 22;
    ag.font = `bold ${f2}px Arial`;
    const tw = ag.measureText(t2).width;
    if (tw > 120) {
      f2 = Math.floor(f2 * 120 / tw);
      ag.font = `bold ${f2}px Arial`;
    }
    ag.fillText(t2, cx + 64, cy + 17);
    const g = uvPlane(h * 4, h, cx, cy, 128, 32);
    if (rz) g.rotateZ(rz);
    put(atlasMat, g.translate(x, y, z));
  };
  let stripX = 0;
  const strip = (labels, x, yTop, z, pitch) => {
    const n = labels.length, cw = 28, ch = 24, cx = stripX, cy = 1024;
    stripX += cw;
    ag.fillStyle = "#f6f6f2";
    ag.fillRect(cx, cy, cw, n * ch);
    ag.textAlign = "center";
    labels.forEach((l, i) => {
      ag.fillStyle = "#111";
      ag.font = `bold ${l.length > 2 ? 13 : 16}px Arial`;
      ag.fillText(l, cx + cw / 2, cy + i * ch + ch / 2 + 1);
      ag.fillStyle = "#b5b5b0";
      ag.fillRect(cx, cy + (i + 1) * ch - 1, cw, 1);
    });
    put(atlasMat, uvPlane(62e-4, n * pitch, cx, cy, cw, n * ch).translate(x, yTop - n * pitch / 2, z));
  };
  const inst = [];
  const I = (c, x, y, z, w, h, d) => {
    inst.push({ x, y, z, w, h, d, c });
  };
  const rowH = (x0, y, cols) => {
    cols.forEach((c, i) => {
      const x = x0 + (i + 0.5) * PITCH;
      if (c !== 0) I(c === KGY ? 5217324 : c, x, y, ZR + 0.0175, PITCH - 5e-4, 0.048, 0.035);
      if (c === KGY) I(15782426, x, y, ZR + 0.0351, (PITCH - 5e-4) * 0.4, 0.048, 4e-4);
      I(15987694, x, y + 2e-3, ZR + 0.0354, PITCH - 16e-4, 9e-3, 8e-4);
      for (const dy of [-0.018, 0.018]) I(2500650, x, y + dy, ZR + 0.0353, 26e-4, 45e-4, 7e-4);
    });
    const xe = x0 + cols.length * PITCH;
    I(9211530, xe + 8e-4, y, ZR + 0.017, 16e-4, 0.05, 0.034);
    return xe + 16e-4;
  };
  const rowV = (x, yTop, cols, pitch = PITCH, len = 0.0485) => {
    cols.forEach((c, i) => {
      const y = yTop - (i + 0.5) * pitch;
      if (c !== 0) I(c === KGY ? 5217324 : c, x, y, ZR + 0.0175, len, pitch - 5e-4, 0.035);
      if (c === KGY) I(15782426, x - len / 4, y, ZR + 0.0351, len / 4, (pitch - 5e-4) * 0.4, 4e-4);
      for (const dx of [-len / 2 + 6e-3, len / 2 - 6e-3]) I(2500650, x + dx, y, ZR + 0.0353, 45e-4, 24e-4, 7e-4);
    });
    return yTop - cols.length * pitch;
  };
  const KPOS = /* @__PURE__ */ new Map();
  const kFarbe = (a) => a === "PE" ? KGY : a === "N" ? KB : KG;
  const kPunkt = (kk) => kk.sk === void 0 || kk.sk === "N" ? void 0 : kk.sk === "" ? 0 : s.idx(kk.sk) + 1;
  let hx = 0, hy = 1800;
  const stripH = (labels, x0, y, z, pitch, hh = 8e-3) => {
    const n = labels.length, cw = 28, ch = 26;
    if (hx + n * cw > 1024) {
      hx = 0;
      hy += ch + 2;
    }
    const cx = hx, cy = hy;
    hx += n * cw;
    ag.fillStyle = "#f6f6f2";
    ag.fillRect(cx, cy, n * cw, ch);
    ag.textAlign = "center";
    labels.forEach((l, i) => {
      ag.fillStyle = "#111";
      ag.font = `bold ${l.length > 2 ? 13 : 16}px Arial`;
      ag.fillText(l, cx + i * cw + cw / 2, cy + ch / 2 + 1);
      ag.fillStyle = "#b5b5b0";
      ag.fillRect(cx + (i + 1) * cw - 1, cy, 1, ch);
    });
    put(atlasMat, uvPlane(n * pitch, hh, cx, cy, n * cw, ch).translate(x0 + n * pitch / 2, y, z));
  };
  const klemmHit = (id, kk, x, y, w, h, t2 = 0.036) => {
    const key2 = `${id}.${kk.nr}`, p = kPunkt(kk), netz = p !== void 0 ? SK_NETZ(p) : kk.netz, n = netz ? NETZE.get(netz) : void 0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, t2), p !== void 0 ? new THREE.MeshStandardMaterial({ color: KG, roughness: 0.6 }) : new THREE.MeshBasicMaterial());
    m.position.set(x, y, ZR - 5e-4 + t2 / 2);
    m.visible = p !== void 0;
    cab.add(m);
    if (netz) m.userData.netze = [netz];
    if (!world2.anker.has(id)) world2.ankern(id, m, "cab");
    KPOS.set(key2, { x, y, w, h });
    const name2 = kName(LEISTE.get(id), kk.nr), titel = `${name2} ${kk.was}`, blatt = `Blatt ${kk.blatt}`;
    const use = () => {
      var _a3;
      return (_a3 = world2.klemmeUse) == null ? void 0 : _a3.call(world2, key2);
    };
    if (p !== void 0) {
      world2.messKlemmen.push([m, p]);
      world2.hit(m, { label: `${name2}  ${kk.was}`, point: p, klemme: key2, use, info: () => ({ ...world2.pointInfo(p), titel, blatt }) });
      return;
    }
    world2.hit(m, { label: `${name2}  ${kk.was}`, klemme: key2, use, info: () => {
      const an = !!netz && liveNetze(s).has(netz);
      return {
        titel,
        blatt,
        zustand: kk.sk === "N" ? "N – COM-Leitung des Multimeters hier anlegen" : kk.art === "PE" ? "Schutzleiter (Klemme liegt auf der geerdeten Tragschiene)" : kk.leer ? "ohne Ader" : !netz ? "Leitung nach draußen (nicht in der Simulation)" : an ? "Spannung liegt an" : "spannungslos",
        spannung: !netz || kk.art === "PE" ? void 0 : !an ? "0 V" : ((n == null ? void 0 : n.art) === "DC" || (n == null ? void 0 : n.art) === "GND" ? "24 V DC" : "230 V AC") + ((n == null ? void 0 : n.fremd) ? " – auch bei Q1 AUS!" : ""),
        zweck: n ? `${n.name}. ${LEISTE.get(id).titel}.` : LEISTE.get(id).titel
      };
    } });
  };
  const leisteH = (id, x0, y) => {
    const l = LEISTE.get(id);
    if (!l.ohneSchild) {
      S2(C.grey, x0 + 25e-4, y, ZR + 0.02, 46e-4, 0.03, 0.03);
      tag(`-${id}`, x0 + 25e-4, y, ZR + 0.0352, 42e-4, Math.PI / 2);
      x0 += 52e-4;
    }
    const xe = rowH(x0, y, l.k.map((kk) => kPunkt(kk) !== void 0 ? 0 : kFarbe(kk.art)));
    l.k.forEach((kk, i) => klemmHit(id, kk, x0 + (i + 0.5) * PITCH, y, PITCH - 5e-4, 0.048));
    stripH(l.k.map((kk) => l.ohneSchild ? "" : kk.nr), x0, y + 2e-3, ZR + 0.0359, PITCH);
    return xe;
  };
  const leisteV = (id, x, yTop, { nr, pitch = PITCH, len = 0.0485, tag: schild = true, tief } = {}) => {
    const l = LEISTE.get(id), ks = nr ? nr.map((n) => l.k.find((kk) => kk.nr === n)) : l.k;
    if (schild) {
      tag(`-${id}`, x, yTop + 5e-4, ZR + 0.036, 5e-3);
      yTop -= 6e-3;
    }
    const ye = rowV(x, yTop, ks.map((kk) => kPunkt(kk) !== void 0 ? 0 : kFarbe(kk.art)), pitch, len);
    ks.forEach((kk, i) => klemmHit(id, kk, x, yTop - (i + 0.5) * pitch, len, pitch - 5e-4, tief));
    strip(ks.map((kk) => kk.nr), pitch > PITCH ? x - len / 2 - 1e-3 : x - 4e-3, yTop, ZR + 0.0356, pitch);
    return ye;
  };
  const coverMat = new THREE.MeshStandardMaterial({ color: 11842992, roughness: 0.75, transparent: true, opacity: 1 });
  const covers = [];
  const deckel = (cx, cy, z, w, h) => {
    const m = real(coverMat, new THREE.BoxGeometry(w, h, 2e-3), cx, cy, z);
    covers.push(m);
    world2.hit(m, { label: "Kanaldeckel (E: abnehmen / aufsetzen)", use: () => {
      m.visible = !m.visible;
      world2.act.toast(m.visible ? "Kanaldeckel aufgesetzt" : "Kanaldeckel abgenommen – die Adern im Kanal sind zu sehen. E: wieder aufsetzen");
    }, info: () => ({ titel: "Verdrahtungskanal", zustand: m.visible ? "Deckel drauf" : "Deckel abgenommen", zweck: "Führt die Adern zwischen den Geräten. Deckel zum Nachverfolgen abnehmen, danach wieder aufsetzen." }) });
  };
  const ductH = (x0, x1, y0, y1, d = 0.06) => {
    const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    deckel(cx, cy, PZ + d - 1e-3, w, h + 3e-3);
    face(slotMat, w, d - 3e-3, [1, 0, 0], [0, 0, -1], cx, y1, PZ + d / 2, w / 0.012);
    face(slotMat, w, d - 3e-3, [1, 0, 0], [0, 0, 1], cx, y0, PZ + d / 2, w / 0.012);
  };
  const ductV = (x0, x1, y0, y1, d = 0.06) => {
    const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    deckel(cx, cy, PZ + d - 1e-3, w + 3e-3, h);
    face(slotMat, h, d - 3e-3, [0, 1, 0], [0, 0, 1], x1, cy, PZ + d / 2, h / 0.012);
    face(slotMat, h, d - 3e-3, [0, 1, 0], [0, 0, -1], x0, cy, PZ + d / 2, h / 0.012);
  };
  const railH = (x0, x1, y) => S2(C.rail, (x0 + x1) / 2, y, PZ + 375e-5, x1 - x0, 0.035, 75e-4);
  const railV = (x, y0, y1) => S2(C.rail, x, (y0 + y1) / 2, PZ + 375e-5, 0.035, y1 - y0, 75e-4);
  const wireGeo = /* @__PURE__ */ new Map();
  const wire = (c, r, ...p) => {
    const curve = new THREE.CatmullRomCurve3(p.map((v) => new THREE.Vector3(v[0], v[1], v[2])), false, "centripetal");
    const g = new THREE.TubeGeometry(curve, Math.min(80, Math.max(6, Math.ceil(curve.getLength() / 7e-3))), r, 6, false);
    let a = wireGeo.get(c);
    if (!a) wireGeo.set(c, a = []);
    a.push(g);
  };
  let seed = 3;
  const rnd2 = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const hull = (label, x, y, z, w, h, d, info, more = {}) => {
    var _a3;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w + 3e-3, h + 3e-3, d + 3e-3), new THREE.MeshBasicMaterial());
    m.position.set(x, y, z);
    m.visible = false;
    cab.add(m);
    world2.hit(m, { label, info, ...more });
    const k2 = (_a3 = label.match(/^-?([A-Z]{1,2}\d+(?:\.\d+)?)/)) == null ? void 0 : _a3[1];
    if (k2 && !world2.anker.has(k2)) world2.ankern(k2, m, "cab");
    return m;
  };
  const q1 = () => s.on();
  const inf = (titel, zweck, blatt, zustand = () => q1() ? "in Betrieb" : "aus (keine Steuerspannung)", spannung2) => () => ({ titel, zustand: zustand(), zweck, blatt, spannung: spannung2 == null ? void 0 : spannung2() });
  const occluders = /* @__PURE__ */ new Set([
    world2.box(cab, C.body, 0, 1 - MY, -0.09325, 0.4, 2, 0.0135, true),
    // Vorderseite 1,5 mm hinter der Montageplatte
    world2.box(cab, C.body, -0.1925, 1 - MY, 0, 0.015, 2, 0.2, true),
    world2.box(cab, C.body, 0.1925, 1 - MY, 0, 0.015, 2, 0.2, true)
  ]);
  const inner = world2.box(cab, C.body, 0, 1 - MY, 0, 0.37, 2, 0.17, true);
  inner.visible = false;
  inner.userData.noHit = true;
  inner.raycast = () => {
  };
  S2(C.body, 0, 1.9925 - MY, 0, 0.4, 0.015, 0.2);
  S2(C.body, 0, 75e-4 - MY, 0, 0.4, 0.015, 0.2);
  for (const fx of [-0.17, 0.17]) for (const fz of [-0.07, 0.07]) Cyl(C.black, fx, -0.015 - MY, fz, 0.012, 0.03, "y");
  for (const sx2 of [-1, 1]) S2(C.frame, sx2 * 0.177, 1 - MY, 0.075, 0.016, 1.97, 0.03);
  S2(C.plate, 0, 1 - MY, PZ - 15e-4, 0.36, 1.9, 3e-3);
  S2(C.white, 0, 1.972 - MY, 0, 0.31, 0.022, 0.05);
  const tubeMat = new THREE.MeshStandardMaterial({ color: 16777215, emissive: 16054271, emissiveIntensity: 1.6 });
  real(tubeMat, new THREE.CylinderGeometry(8e-3, 8e-3, 0.28, 12).rotateZ(Math.PI / 2), 0, 1.953 - MY, 0);
  const LAMP = 0.12;
  const lamp = new THREE.PointLight(15922687, LAMP, 1.6, 2);
  lamp.position.set(0, 1.86 - MY, 0.08);
  cab.add(lamp);
  hull("H71 Schaltschrankleuchte", 0, 1.962 - MY, 0, 0.31, 0.04, 0.05, inf(
    "H71 Schaltschrankleuchte",
    "Hängt über -X70 am Fahrkorblicht-Kreis F21, nicht am Hauptschalter.",
    "Blatt 26",
    () => s.f21 ? "leuchtet" : "aus (F21 AUS)"
  ));
  railV(-0.115, 1.69, 1.87);
  leisteV("X70", -0.115, 1.7168, { nr: ["14", "15", "16"] });
  for (const [y0, y1, d] of [[-0.045, 0.44, 0.06], [0.4415, 0.91, 0.06], [0.9115, 1.17, 0.06], [1.17, 1.5, 0.05], [1.5, 1.69, 0.06]]) ductV(-0.183, DL$1, y0, y1, d);
  ductH(DL$1 + 1e-3, 0.18, 1.645, 1.69);
  railH(DL$1, 0.165, 1.575);
  const schuetz2 = /* @__PURE__ */ new Map();
  const contactor = (x, y, name2, o = {}) => {
    const g1 = C.ctDark, g22 = C.ctDark2;
    S2(g1, x, y, ZR + 0.025, 0.045, 0.1, 0.05);
    S2(g22, x, y, ZR + 0.06, 0.039, 0.046, 0.02);
    for (const sy2 of [1, -1]) {
      S2(g1, x, y + sy2 * 0.037, ZR + 0.053, 0.045, 0.026, 6e-3);
      for (let i = 0; i < 4; i++) {
        const tx2 = x - 0.0165 + i * 0.011;
        S2(C.black, tx2, y + sy2 * 0.044, ZR + 0.0563, 5e-3, 4e-3, 8e-4);
        S2(C.black, tx2, y + sy2 * 0.032, ZR + 0.0563, 35e-4, 5e-3, 8e-4);
      }
      S2(C.black, x + sy2 * 0.019, y + sy2 * 0.024, ZR + 0.0705, 35e-4, 35e-4, 8e-4);
    }
    if (o.hand) tag(name2, x - 85e-4, y + 0.013, ZR + 0.0702, 55e-4, 0, "#3b3f45", "#c0553c");
    else tag(name2, x - (o.zeit ? 0.0125 : o.modul ? 7e-3 : 0), y + (o.zeit ? 0.031 : 0.013), ZR + (o.zeit ? 0.0862 : 0.0702), 45e-4);
    S2(C.black, x, y - 7e-3, ZR + 0.0703, 0.013, 0.012, 8e-4);
    const mat = new THREE.MeshStandardMaterial({ color: 13901856, emissive: 13901856, emissiveIntensity: 0.5, roughness: 0.4 });
    const ind = real(mat, new THREE.BoxGeometry(9e-3, 5e-3, 12e-4), x, y - 5e-3, ZR + 0.0711);
    if (o.zeit) {
      S2(g1, x, y + 0.0225, ZR + 0.078, 0.047, 0.031, 0.016);
      for (const [dx, dy] of [[6e-3, 0.031], [0.0165, 0.029]]) {
        Cyl(C.black, x + dx, y + dy, ZR + 0.0868, 44e-4, 2e-3);
        S2(C.grey, x + dx, y + dy, ZR + 0.088, 6e-3, 12e-4, 6e-4);
      }
      for (let i = 0; i < 8; i++) S2(C.black, x - 0.0195 + i * 56e-4, y + 0.0125, ZR + 0.0862, 34e-4, 34e-4, 6e-4);
    }
    if (o.modul) {
      S2(o.modul === "grau" ? C.dark : C.black, x + 0.0155, y + 4e-3, ZR + 0.079, 0.0105, 0.031, 0.018);
      for (let i = 0; i < 3; i++) S2(o.modul === "grau" ? C.white : C.green, x + 0.0155, y + 0.012 - i * 5e-3, ZR + 0.0882, 6e-3, 12e-4, 4e-4);
    }
    schuetz2.set(name2.replace(/^-/, ""), { mat, ind, y: y - 7e-3 });
  };
  const sch2 = (id) => !!s.schuetze()[id];
  const schZust = (id) => () => sch2(id) ? "angezogen (Anzeige grün „I“)" : "abgefallen (Anzeige rot „O“)";
  const SA_EIN = new THREE.MeshStandardMaterial({ color: 2062900, emissive: 733973, roughness: 0.4 });
  const SA_AUS = new THREE.MeshStandardMaterial({ color: 9182493, emissive: 3803401, roughness: 0.4 });
  const anzeigen = [];
  const lampen2 = [], lampe = (x, y, z, an) => {
    lampen2.push([x, y, z, an]);
  };
  const rdg = (x, y, mod, o = {}) => {
    const w = mod * MOD - 5e-4, m = o.m ?? C.dev;
    S2(m, x, y, ZR + 0.022, w, 0.09, 0.044);
    const collar = o.collar ? real(o.collar, new THREE.BoxGeometry(w, 0.045, 0.024), x, y, ZR + 0.056) : (S2(m, x, y, ZR + 0.056, w, 0.045, 0.024), void 0);
    const tx2 = x - (mod - 1) * MOD / 2;
    let tog;
    if (o.tog === "mesh") tog = real(C.toggle, new THREE.BoxGeometry(7e-3, 0.014, 8e-3), tx2, y + 5e-3, ZR + 0.072);
    else if (o.tog !== false && !o.button) S2(C.toggle, tx2, y + (o.off ? -5e-3 : 5e-3), ZR + 0.072, 7e-3, 0.014, 8e-3);
    if (o.button) S2(C.grey, x, y - 9e-3, ZR + 0.07, 0.011, 0.011, 4e-3);
    if (o.test) S2(C.grey, x + MOD / 2, y - 0.012, ZR + 0.069, 5e-3, 5e-3, 3e-3);
    S2(C.black, x, y + 0.017, ZR + 0.0682, w * 0.6, 4e-3, 6e-4);
    for (let i = 0; i < mod; i++) for (const sy2 of [1, -1]) S2(C.dark, tx2 + i * MOD, y + sy2 * 0.038, ZR + 0.0442, 6e-3, 6e-3, 6e-4);
    if (o.an) anzeigen.push([real(SA_EIN, new THREE.BoxGeometry(55e-4, 35e-4, 1e-3), tx2, y - 0.017, ZR + 0.0685), o.an]);
    return { collar, tog };
  };
  S2(C.white, -0.1175, 1.611, ZR + 0.03, 0.036, 0.026, 0.062);
  S2(C.white, -0.1175, 1.539, ZR + 0.03, 0.036, 0.026, 0.062);
  for (const y0 of [1.611, 1.539]) for (let i = 0; i < 4; i++) S2(C.grey, -0.1175, y0 - 9e-3 + i * 6e-3, ZR + 0.0611, 0.036, 6e-4, 4e-4);
  const row1 = [
    ["-F1001", -0.1265, 1, "F1001 Leitungsschutzschalter C3A Notbetrieb-USV", "Sichert den Ausgang der Notbetrieb-USV (-X70). Sie speist die Steuerung nur bei Q1 AUS mit S1000/K1000.", "Blatt 7"],
    ["-F1002", -0.108, 1, "F1002 Leitungsschutzschalter C10A USV-Ausgang", "Sichert die Steuerspannung aus der USV (über Q1 33/34) und bei Netzausfall über K1000.1 den Umrichter.", "Blatt 8"]
  ];
  const togs = [];
  const sicher = (k2, text2) => () => {
    s.sich[k2] = !s.sich[k2];
    world2.act.toast(`${k2} ${s.sich[k2] ? "EIN" : "AUS"}: ${text2}`);
  };
  for (const [n, x, mod, t2, z, b] of row1) {
    const k2 = n.slice(1), r = rdg(x, 1.575, mod, { tog: "mesh", an: () => s.sich[k2] });
    tag(n, x, 1.6, ZR + 0.0685, 35e-4);
    togs.push([r.tog, 1.575, () => s.sich[k2]]);
    hull(
      n,
      x,
      1.575,
      ZR + 0.035,
      mod * MOD,
      0.09,
      0.075,
      inf(t2, z, b, () => s.sich[k2] ? "EIN" : "AUS", () => (k2 === "F1001" ? s.usv2Out() : s.usvOut()) && s.sich[k2] ? "230 V AC aus der USV" : "0 V"),
      { use: sicher(k2, k2 === "F1001" ? "Notbetrieb-USV" : "Steuerspannung und Umrichter-Einspeisung aus der USV") }
    );
  }
  const k1000_1 = -0.072, k1002 = -0.022, k140 = 0.074, k141 = 0.119;
  contactor(k1000_1, 1.575, "-K1000.1", { zeit: true });
  contactor(k1002, 1.575, "-K1002", { zeit: true });
  contactor(k140, 1.575, "K140", { modul: "grau", hand: true });
  contactor(k141, 1.575, "K141", { modul: "grau", hand: true });
  S2(C.dark, 0.1465, 1.575, ZR + 0.03, 0.01, 0.08, 0.06);
  const ctInfo = [
    ["-K1000.1", k1000_1, "K1000.1 Schütz Notbetrieb", "Schaltet bei Netzausfall (Phasenwächter F110) den Umrichter für die Evakuierung auf die USV. Gegenseitig verriegelt mit K1002.", "Blatt 8", schZust("K1000.1")],
    ["-K1002", k1002, "K1002 Schütz Normalbetrieb", "Speist den Umrichter im Normalbetrieb aus dem Netz.", "Blatt 8", schZust("K1002")],
    ["K140", k140, "K140 Relais Bremslüftung A", "Lüftet im Notbetrieb mit S140 die Bremse A.", "Blatt 11", schZust("K140")],
    ["K141", k141, "K141 Relais Bremslüftung B", "Lüftet im Notbetrieb mit S141 die Bremse B.", "Blatt 11", schZust("K141")]
  ];
  for (const [n, x, t2, z, b, st] of ctInfo) {
    hull(n, x, 1.575, ZR + 0.036, 0.045, 0.1, 0.072, inf(t2, z, b, st));
  }
  S2(C.devLight, 0.013, 1.575, ZR + 0.03, 0.0225, 0.09, 0.06);
  for (const dx of [-5e-3, 0, 5e-3]) S2(C.orange, 0.013 + dx, 1.613, ZR + 0.058, 4e-3, 6e-3, 6e-3);
  lampe(55e-4, 1.588, ZR + 0.0605, () => s.q1 && s.netz);
  tag("-F110", 0.013, 1.548, ZR + 0.0605, 35e-4);
  S2(C.devLight, 0.036, 1.575, ZR + 0.03, 0.0172, 0.085, 0.06);
  Cyl(C.blue, 0.036, 1.585, ZR + 0.063, 55e-4, 6e-3);
  S2(C.red, 0.036, 1.5895, ZR + 0.0662, 22e-4, 5e-3, 6e-4);
  for (const y0 of [1.602, 1.544]) for (let i = 0; i < 4; i++) S2(C.black, 0.036, y0 - i * 28e-4, ZR + 0.0602, 0.012, 1e-3, 6e-4);
  tag("-B40", 0.036, 1.55, ZR + 0.0605, 35e-4);
  hull("-F110 Phasen- und Drehfeldüberwachung", 0.013, 1.575, ZR + 0.03, 0.0225, 0.09, 0.06, inf(
    "F110 Phasen- und Drehfeldüberwachung",
    "Überwacht die drei Phasen hinter Q1. Bei Phasenausfall fällt sein Kontakt um: K1002 fällt ab, K1000.1 legt den Umrichter auf die USV.",
    "Blatt 8",
    () => s.q1 && s.netz ? "Drehfeld in Ordnung" : "spannungslos"
  ));
  hull("-B40 Temperaturfühler Schaltschrank", 0.036, 1.575, ZR + 0.03, 0.0172, 0.085, 0.06, inf("B40 Temperaturfühler Schaltschrank", "Überwacht die Temperatur im Schrank (FST-Eingang 1.16).", "Blatt 20", () => "21 °C, in Ordnung"));
  const tabDeckel = new THREE.Group();
  cab.add(tabDeckel);
  for (const [x, y, w, h] of [[0, 1.4985, 0.36, 3e-3], [0, 1.1715, 0.36, 3e-3], [-0.1785, 1.335, 3e-3, 0.33], [0.1785, 1.335, 3e-3, 0.33]])
    real(C.tab, new THREE.BoxGeometry(w, h, 0.05), x, y, ZC - 0.025, tabDeckel);
  const scheibe = plane(new THREE.MeshBasicMaterial({ color: 9050670, transparent: true, premultipliedAlpha: true, blending: THREE.MultiplyBlending, depthWrite: false }), 0, 1.335, ZC + 4e-4, 0.36, 0.33, tabDeckel);
  const druck2 = plane(new THREE.MeshStandardMaterial({ map: tableauTex(), roughness: 0.4, transparent: true, depthWrite: false }), 0, 1.335, ZC + 6e-4, 0.36, 0.33, tabDeckel);
  scheibe.renderOrder = 1;
  druck2.renderOrder = 2;
  druck2.userData.noHit = true;
  world2.hit(scheibe, { label: "Tableau-Abdeckung (E: abnehmen / aufsetzen)", use: () => {
    tabDeckel.visible = !tabDeckel.visible;
    world2.act.toast(tabDeckel.visible ? "Tableau-Abdeckung aufgesetzt" : "Tableau-Abdeckung abgenommen: Hutschienen, Geräte und Adern liegen frei. E auf die leere Fläche setzt sie wieder auf");
  }, info: () => ({
    titel: "Tableau-Abdeckung (rotes Plexiglas)",
    zustand: tabDeckel.visible ? "aufgesetzt" : "abgenommen",
    blatt: "Blatt 7/25/26",
    zweck: "Berührungsschutz vor den Geräten des Aufzugswärters. Durchsichtig, damit man Schaltstellungen und Adern sieht. Zum Nachverfolgen abnehmen."
  }) });
  railH(-0.032, 0.128, 1.4076);
  railH(DL$1, 0.15, 1.254);
  S2(C.devLight, -6e-3, 1.4076, ZR + 0.022, 0.044, 0.09, 0.044);
  S2(C.dev, -0.108, 1.254, ZR + 0.022, 0.0525, 0.09, 0.044);
  S2(C.devLight, 0.1215, 1.254, ZR + 0.022, 0.05, 0.07, 0.044);
  S2(C.pcb, -0.083, 1.408, ZC - 15e-4, 0.056, 0.052, 16e-4);
  for (const [dx, dy] of [[-0.024, -0.022], [0.024, -0.022], [-0.024, 0.022], [0.024, 0.022]]) Cyl(C.brass, -0.083 + dx, 1.408 + dy, (PZ + ZC) / 2, 2e-3, ZC - PZ - 3e-3);
  S2(C.black, -0.083, 1.408, ZC + 3e-3, 0.05, 0.05, 6e-3);
  const monC = document.createElement("canvas");
  monC.width = 104;
  monC.height = 68;
  const monTex = new THREE.CanvasTexture(monC);
  monTex.colorSpace = THREE.SRGBColorSpace;
  plane(new THREE.MeshBasicMaterial({ map: monTex }), -0.084, 1.41, ZC + 62e-4, 0.037, 0.0242);
  let lastDir = 1;
  const drawMon = (t2) => {
    const g = monC.getContext("2d");
    g.fillStyle = "#0b0204";
    g.fillRect(0, 0, 104, 68);
    const on = /* @__PURE__ */ new Set();
    const ch = (c, ox, oy) => {
      var _a3;
      return (_a3 = DOTS[c]) == null ? void 0 : _a3.forEach((row, r) => [...row].forEach((b, k22) => {
        if (b === "1") on.add((oy + r) * 26 + ox + k22);
      }));
    };
    [...Math.min(9.99, Math.abs(s.v)).toFixed(2)].forEach((c, i) => ch(c, i * 6, 0));
    const k2 = s.near(), d = s.carY - floorY(k2), zone2 = Math.abs(d) < 0.2;
    if (zone2 && d > -0.015) on.add(1 * 26 + 25);
    if (zone2) on.add(3 * 26 + 25);
    if (zone2 && d < 0.015) on.add(5 * 26 + 25);
    if (s.v > 0.01) lastDir = 1;
    else if (s.v < -0.01) lastDir = -1;
    const v = Math.abs(s.v), farbeAn = v > 0.2 ? "#ff2418" : "#ff3a96";
    ch(String(k2), 0, 9);
    if (v < 0.01 || t2 * (1 + 2 * v) % 1 < 0.6) ch(lastDir > 0 ? "^" : "v", 8, 9);
    for (let y = 0; y < 17; y++) for (let x = 0; x < 26; x++) {
      g.fillStyle = on.has(y * 26 + x) ? y < 7 && x < 24 ? farbeAn : "#ff3a96" : "#2b0714";
      g.beginPath();
      g.arc(x * 4 + 2, y * 4 + 2, 1.5, 0, 7);
      g.fill();
    }
    monTex.needsUpdate = true;
  };
  const nbm = hull("Notbetrieb-Monitor", -0.083, 1.408, ZC + 4e-3, 0.05, 0.05, 8e-3, () => {
    const k2 = s.near(), d = s.carY - floorY(k2);
    return {
      titel: "Notbetrieb-Monitor (Etage, Geschwindigkeit, Zone/Bündig)",
      zustand: `Etage ${String(k2).padStart(2, "0")}, v = ${Math.abs(s.v).toFixed(2)} m/s, ${Math.abs(d) < 0.015 ? "bündig" : Math.abs(d) < 0.2 ? "in der Türzone" : "außerhalb der Zone"}`,
      zweck: "Zeigt bei der Evakuierung Geschwindigkeit, Etage und Richtung, die drei LEDs rechts melden Zone/Bündig. Läuft über die USV auch ohne Netz.",
      blatt: "Evakuierungsanleitung"
    };
  });
  world2.ankern("NBM", nbm, "cab");
  const ty = 1.4076;
  S2(C.white, -6e-3, ty, ZC + 0.011, 0.042, 0.046, 0.022);
  Cyl(C.devLight, -6e-3, ty, ZC + 0.0222, 0.0165, 16e-4, "z", 28);
  for (const dx of [-95e-4, 95e-4]) Cyl(C.black, -6e-3 + dx, ty, ZC + 0.0232, 22e-4, 6e-4, "z", 10);
  for (const dy of [-0.014, 0.014]) S2(C.silver, -6e-3, ty + dy, ZC + 0.0232, 8e-3, 3e-3, 8e-4);
  hull("-X110 Steckdose Schaltschrank", -6e-3, ty, ZC + 0.011, 0.042, 0.046, 0.022, inf(
    "X110 Steckdose Schaltschrank 230 V / 10 A",
    "Für Werkzeug und Messgeräte. Hängt am Schachtlicht-Kreis F9.",
    "Blatt 25",
    () => "Spannung liegt an",
    () => "230 V AC – auch bei Q1 AUS!"
  ));
  const sw = (x, o) => rdg(x, ty, 1, o);
  sw(0.0244, {});
  togs.push([sw(0.0419, { tog: "mesh" }).tog, ty, () => s.s1000]);
  const s140Mat = C.grey.clone();
  sw(0.0594, { tog: false });
  sw(0.0769, { tog: false });
  const s140btn = real(s140Mat, new THREE.BoxGeometry(0.0112, 0.0112, 42e-4), 0.0594, ty - 9e-3, ZR + 0.0701);
  world2.gliedObj.S140 = s140btn;
  const s141btn = real(C.grey, new THREE.BoxGeometry(0.0112, 0.0112, 42e-4), 0.0769, ty - 9e-3, ZR + 0.0701);
  const raste = (k2) => () => {
    s[k2] = !s[k2];
    world2.act.toast(`${k2.toUpperCase()} ${s[k2] ? "gedrückt (E: loslassen)" : "losgelassen"}${s.k1000() || s.s143 ? "" : " – ohne S1000/K1000 (oder S143) keine Wirkung"}`);
  };
  hull("S14 Fernabschaltung Fahrkorbbeleuchtung", 0.0244, ty, ZC + 0.011, MOD, 0.046, 0.026, inf("S14 Fernabschaltung Fahrkorbbeleuchtung", "Schaltet das Fahrkorblicht über die FST ab. Macht die Leuchte NICHT spannungsfrei – dafür F21 AUS.", "Blatt 26", () => "EIN (Licht freigegeben)"));
  hull(
    "S1000 Notbetrieb AUS/EIN",
    0.0419,
    ty,
    ZC + 0.011,
    MOD,
    0.046,
    0.026,
    inf("S1000 Notbetrieb AUS/EIN", "Schaltet K1000 über die Notbetrieb-USV ein (Schritt 4 der Evakuierungsanleitung). Wirkt nur bei Q1 AUS: vorher bekommt S1000 keine Spannung. Erst dann wirken S140/S141.", "Blatt 7/8", () => s.s1000 ? "EIN" : "AUS"),
    { use: () => {
      s.s1000 = !s.s1000;
      world2.act.toast(`S1000 Notbetrieb ${s.s1000 ? "EIN" : "AUS"}${s.s1000 && s.q1 ? " – ohne Wirkung, solange Q1 EIN ist" : ""}`);
    } }
  );
  hull("S140 Bremse A öffnen (Notbetrieb)", 0.0594, ty, ZC + 0.011, MOD, 0.046, 0.026, () => ({ ...world2.gliedInfo("S140"), titel: "S140 Bremse A öffnen (Notbetrieb) – Öffner im Sicherheitskreis" }), { use: raste("s140") });
  hull("S141 Bremse B öffnen (Notbetrieb)", 0.0769, ty, ZC + 0.011, MOD, 0.046, 0.026, inf("S141 Bremse B öffnen (Notbetrieb)", "Lüftet im Notbetrieb die Bremse B. Mit S140 zusammen gehalten bewegt sich der Fahrkorb, Geschwindigkeit am Monitor beobachten.", "Blatt 11", () => s.s141 ? "gedrückt" : "nicht betätigt"), { use: raste("s141") });
  hull("Leerplatz S25 (Absinkschutz, nicht bestückt)", 0.0944, ty, ZC + 3e-3, MOD, 0.046, 6e-3, inf("S25 Absinkschutz Notbetrieb", "Optionaler Taster, in dieser Anlage nicht bestückt.", "Blatt 8", () => "nicht bestückt"));
  hull("Leerplatz S105 (UCM-Override, nicht bestückt)", 0.1119, ty, ZC + 3e-3, MOD, 0.046, 6e-3, inf("S105 UCM-Override Notbetrieb", "Optionaler Taster, in dieser Anlage nicht bestückt.", "Blatt 8", () => "nicht bestückt"));
  const by = 1.254;
  plane(texMat(q1Tex(), 0.5), -0.108, by, ZC + 45e-4, 0.048, 0.05);
  S2(C.dev, -0.108, by, ZC + 2e-3, 0.05, 0.052, 4e-3);
  const q1H = new THREE.Group();
  q1H.position.set(-0.108, by, ZC + 6e-3);
  cab.add(q1H);
  real(C.red, new THREE.CylinderGeometry(0.011, 0.012, 0.01, 20).rotateX(Math.PI / 2), 0, 0, 5e-3, q1H);
  real(C.red, new THREE.BoxGeometry(0.012, 0.04, 0.013), 0, 0, 0.012, q1H);
  real(C.red, new THREE.BoxGeometry(0.016, 9e-3, 0.015), 0, -0.0155, 0.012, q1H);
  hull("Q1 Hauptschalter", -0.108, by, ZC + 0.012, 0.05, 0.052, 0.024, () => ({
    titel: "Q1 Hauptschalter",
    zustand: s.q1 ? "EIN (I)" : "AUS (0)",
    spannung: s.q1 ? "3×400 V / 230 V" : "Steuerung 0 V. Schacht- und Fahrkorblicht, X1, X5, X70, die USV-Klemmen (-X35) und Steckdosen bleiben unter Spannung!",
    zweck: "Schaltet Antrieb, Steuerung und Sicherheitskreis frei. AUS sichert die Anlage gegen Fahren.",
    blatt: "Blatt 7"
  }), { use: () => {
    s.q1 = !s.q1;
    world2.act.toast(s.q1 ? "Hauptschalter EIN" : "Hauptschalter AUS");
  } });
  rdg(-0.075, by, 1, { button: true });
  hull(
    "K72 Taster Schachtbeleuchtung",
    -0.075,
    by,
    ZC + 0.011,
    MOD,
    0.046,
    0.026,
    inf("K72 Stromstoßrelais/Taster Schachtbeleuchtung", "Schaltet das Schachtlicht. Hängt an F9 und bleibt bei Q1 AUS unter Spannung!", "Blatt 25", () => s.k72 ? "Schachtlicht EIN" : "Schachtlicht AUS"),
    { use: () => {
      s.k72 = !s.k72;
      world2.act.toast(`Schachtlicht ${s.k72 ? "EIN" : "AUS"}`);
    } }
  );
  togs.push([rdg(-0.049, by, 2, { tog: "mesh", test: true, an: () => s.sich.F4 }).tog, by, () => s.sich.F4]);
  hull("F4 FI/LS Steuerung (EIN/AUS)", -0.049, by, ZC + 0.011, 2 * MOD, 0.046, 0.026, inf(
    "F4 FI/LS-Schalter C6A 30 mA Steuerung",
    "Sitzt hinter K1000 und vor dem Netzfilter Z1: versorgt die ganze Steuerung mit Netzteil G1 und Sicherheitskreis. Die Spannung kommt aus der USV.",
    "Blatt 7",
    () => s.sich.F4 ? "EIN" : "AUS",
    () => q1() ? "230 V AC (aus der USV)" : "0 V"
  ), { use: sicher("F4", "Steuerspannung") });
  const f41Mat = C.dev.clone();
  const f41 = rdg(-0.0227, by, 1, { collar: f41Mat, tog: "mesh", an: () => s.glied("F4.1").closed });
  world2.gliedObj["F4.1"] = f41.collar;
  hull("F4.1 Sicherung Sicherheitskreis (EIN/AUS)", -0.0227, by, ZC + 0.012, MOD, 0.046, 0.028, () => world2.gliedInfo("F4.1"), {
    use: () => {
      const g = s.glied("F4.1");
      g.closed = !g.closed;
      world2.act.toast(g.closed ? "F4.1 EIN: Sicherheitskreis hat Spannung" : "F4.1 AUS: Sicherheitskreis spannungslos");
    }
  });
  togs.push([rdg(-52e-4, by, 1, { tog: "mesh", an: () => s.sich.F5 }).tog, by, () => s.sich.F5]);
  hull("F5 Sicherung Türantrieb (EIN/AUS)", -52e-4, by, ZC + 0.011, MOD, 0.046, 0.026, inf(
    "F5 Leitungsschutzschalter C6A Türantrieb",
    "Speist die Türantriebe A und B über das Hängekabel (X31.2–4). Solange der Antrieb Spannung hat, hält er Kabinen- und Schachttür zu: eine Schachttür, hinter der die Kabine steht, geht erst mit F5 AUS von Hand auf.",
    "Blatt 12",
    () => s.sich.F5 ? "EIN" : "AUS",
    () => s.antrieb() ? "230 V AC" : "0 V"
  ), { use: sicher("F5", "Türantrieb A und B") });
  rdg(0.021, by, 2, { test: true, an: () => s.sich.F9 });
  hull("F9 FI/LS Schachtbeleuchtung", 0.021, by, ZC + 0.011, 2 * MOD, 0.046, 0.026, inf(
    "F9 FI/LS-Schalter B10A 30 mA Schachtbeleuchtung",
    "Schachtlicht und Steckdosen. Vor dem Hauptschalter eingespeist!",
    "Blatt 25",
    () => "EIN",
    () => "230 V AC – auch bei Q1 AUS!"
  ));
  const f21 = rdg(0.056, by, 2, { tog: "mesh", test: true, an: () => s.f21 });
  hull("F21 Sicherung Fahrkorblicht (EIN/AUS)", 0.056, by, ZC + 0.012, 2 * MOD, 0.046, 0.028, () => ({
    titel: "F21 FI/LS-Schalter B10A Fahrkorblicht und Schaltschrankleuchte",
    zustand: s.f21 ? "EIN" : "AUS",
    spannung: s.f21 ? "230 V AC am Ausgang" : "0 V",
    zweck: "Wird VOR dem Hauptschalter eingespeist. Q1 AUS macht das Licht NICHT spannungsfrei!",
    blatt: "Blatt 26"
  }), { use: () => {
    s.f21 = !s.f21;
    world2.act.toast(s.f21 ? "F21 EIN: Fahrkorblicht hat Spannung" : "F21 AUS: Fahrkorblicht spannungsfrei");
  } });
  togs.push([rdg(0.0823, by, 1, { tog: "mesh", an: () => s.sich["F1000.1"] }).tog, by, () => s.sich["F1000.1"]]);
  tag("-F1000.1", 0.0823, by + 0.017, ZR + 0.0685, 32e-4);
  hull("F1000.1 Sicherung USV-Eingang", 0.0823, by, ZC + 0.011, MOD, 0.046, 0.026, inf(
    "F1000.1 Leitungsschutzschalter C16A USV-Eingang",
    "Speist die USV. Sitzt hinter dem Hauptschalter: bei Q1 AUS läuft die USV vom Akku. AUS = Netzausfall für die USV (USV-Test).",
    "Blatt 8",
    () => s.sich["F1000.1"] ? "EIN" : "AUS",
    () => s.usvIn() ? "230 V AC" : "0 V"
  ), { use: sicher("F1000.1", "USV-Eingang") });
  const s21x = 0.1215;
  S2(C.devLight, s21x, by, ZC + 6e-3, 0.05, 0.05, 0.012);
  plane(texMat(s21Tex(), 0.5), s21x, by, ZC + 0.0122, 0.05, 0.05);
  Cyl(C.grey, s21x, by, ZC + 0.014, 0.017, 4e-3, "z", 28);
  const s21K = new THREE.Group();
  s21K.position.set(s21x, by, ZC + 0.016);
  cab.add(s21K);
  const s21Mat = C.devLight.clone();
  const knob2 = real(s21Mat, new THREE.CylinderGeometry(0.012, 0.013, 0.01, 24).rotateX(Math.PI / 2), 0, 0, 5e-3, s21K);
  real(s21Mat, new THREE.BoxGeometry(7e-3, 0.032, 0.012), 0, 0, 0.011, s21K);
  real(C.black, new THREE.BoxGeometry(22e-4, 0.01, 5e-4), 0, 0.01, 0.0172, s21K);
  world2.gliedObj.S21 = knob2;
  const s21Info = () => ({
    titel: "S21 Rückholsteuerung (Drehschalter 1↓ 0 1↑, tastend)",
    zustand: s.s21 ? `Rückholfahrt ${s.held === "up" ? "AUF" : s.held === "down" ? "AB" : ""}` : "0 – Normalbetrieb",
    zweck: "Nach links halten = AB, nach rechts halten = AUF, loslassen = Stopp. Überbrückt Fang-, Notend- und GB-Schalter (S7.1, S6.1, S3.1). Normalrufe sind währenddessen gesperrt.",
    blatt: "Blatt 16"
  });
  const s21Hold = (dir) => (d) => {
    s.s21 = d;
    s.held = d ? dir : null;
  };
  hull("S21 Rückholsteuerung ◄ AB (1↓) – gedrückt halten", s21x - 0.0125, by, ZC + 0.014, 0.025, 0.05, 0.028, s21Info, { hold: s21Hold("down") });
  hull("S21 Rückholsteuerung AUF (1↑) ► – gedrückt halten", s21x + 0.0125, by, ZC + 0.014, 0.025, 0.05, 0.028, s21Info, { hold: s21Hold("up") });
  const phone = new THREE.CapsuleGeometry(0.022, 0.16, 6, 14);
  phone.scale(1.05, 1, 0.62);
  put(C.black, phone.rotateZ(0.16).translate(-0.151, 1.48, 0.012));
  Cyl(C.dark, -0.149, 1.468, 0.0255, 9e-3, 2e-3, "z", 20);
  Cyl(C.black, -0.149, 1.468, 0.0268, 65e-4, 15e-4, "z", 20);
  S2(C.dark, -0.1615, 1.545, 0.0262, 0.012, 25e-4, 1e-3);
  hull("Telefon Triebwerksraum (B21)", -0.153, 1.46, 0.012, 0.046, 0.16, 0.028, inf("B21 Telefon Triebwerksraum", "Sprechverbindung zur Kabine und zur Notrufzentrale.", "Blatt 23", () => "aufgelegt"));
  {
    const base = new THREE.CatmullRomCurve3([
      [-0.134, 1.375, 0.01],
      [-0.137, 1.24, 0.02],
      [-0.148, 1.05, 0.03],
      [-0.142, 0.9, 0.034],
      [-0.132, 0.82, 0.036],
      [-0.15, 0.775, 0.036],
      [-0.171, 0.8, 0.034],
      [-0.179, 0.87, 0.02],
      [-0.178, 0.91, PZ + 0.058]
    ].map((v) => new THREE.Vector3(...v)), false, "centripetal");
    const len = base.getLength(), turns = len / 45e-4;
    class Coil extends THREE.Curve {
      constructor() {
        super();
      }
      getPoint(t2, target = new THREE.Vector3()) {
        const p = base.getPointAt(t2), tg = base.getTangentAt(t2);
        const n = new THREE.Vector3(0, 0, 1).cross(tg).normalize(), b = tg.clone().cross(n);
        const a = t2 * turns * Math.PI * 2;
        return target.copy(p).addScaledVector(n, Math.cos(a) * 55e-4).addScaledVector(b, Math.sin(a) * 55e-4);
      }
    }
    put(C.black, new THREE.TubeGeometry(new Coil(), Math.ceil(turns * 10), 17e-4, 5, false));
  }
  S2(C.frame, 0.023, 1.162, PZ + 0.015, 0.314, 0.014, 0.03);
  const phx = (ox) => 0.0319 + 265e-6 * (ox - 857), phy = (oy) => 1.1437 - 265e-6 * (oy - 350);
  S2(C.pcb, -0.0296, 1.0085, PZ + 0.0128, 0.1802, 0.281, 16e-4);
  const pcbZ = PZ + 0.0136;
  for (const [x, y] of [[-0.0953, 1.1363], [-0.0942, 1.056], [-0.0924, 0.9815], [0.036, 1.1335], [0.035, 1.06], [0.0344, 0.9925]]) {
    Cyl(C.brass, x, y, PZ + 0.022, 28e-4, 0.016);
    Cyl(C.brass, x, y, PZ + 0.0305, 42e-4, 22e-4);
  }
  for (const [x, y] of [[-0.0415, 0.8832], [0.034, 0.8774]]) Cyl(C.brass, x, y, pcbZ + 15e-4, 38e-4, 3e-3, "z", 6);
  const fstC = document.createElement("canvas");
  fstC.width = 640;
  fstC.height = 880;
  const fstTex = new THREE.CanvasTexture(fstC);
  fstTex.colorSpace = THREE.SRGBColorSpace;
  fstTex.anisotropy = 8;
  S2(C.blue, -0.024, 1.066, PZ + 0.0285, 0.11, 0.156, 3e-3);
  const front = plane(new THREE.MeshBasicMaterial({ map: fstTex, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), -0.02, 1.0625, PZ + 0.0302, 0.12, 0.165);
  world2.ankern("A1", front, "cab");
  world2.hit(front, { label: "FST-2XT Steuerung (bedienen)", use: () => world2.act.openFst(), info: () => ({
    titel: "-A1 Steuerung FST-2XT",
    zustand: s.on() ? s.blockiert ? `Störabschaltung: ${s.blockiert}` : "In Betrieb" : "Aus",
    spannung: s.on() ? "24 V DC, Sicherheitskreis-Abfragen 230 V AC über Optokoppler" : "0 V",
    zweck: "Hauptsteuerung. Display, 11 Tasten, 8 Sicherheitskreis-LEDs (SKZU … FKNH). Kurzanleitung hängt innen an der Tür.",
    blatt: "Blatt 19–21"
  }) });
  tag("-A1", 0.026, 1.147, pcbZ + 2e-4, 4e-3);
  const A1PIN = /* @__PURE__ */ new Map(), A1ZU = /* @__PURE__ */ new Map();
  const stecker = (id, n, x0, y0, d, dir, was, b, o = {}) => {
    const ab2 = o.ab ?? 1;
    const v = dir === "L" || dir === "R", t2 = dir === "R" || dir === "U" ? 1 : -1, len = n * d + (v ? 15e-4 : 0);
    const w = v ? b : len, h = v ? len : b, cx = v ? x0 : x0 + (n - 1) * d / 2, cy = v ? y0 - (n - 1) * d / 2 : y0;
    const e = dir === "L" ? cx - w / 2 : dir === "R" ? cx + w / 2 : dir === "D" ? cy - h / 2 : cy + h / 2;
    S2(o.m ?? C.green, cx, cy, pcbZ + 5e-3, w, h, 0.01);
    for (let i = 0; i < n; i++) {
      const key2 = `${id}.${i + ab2}`, x = v ? x0 : x0 + i * d, y = v ? y0 - i * d : y0;
      A1PIN.set(key2, { x, y, dir, e, cw: v ? w : d, ch: v ? d : h, z: o.z });
      S2(C.black, v ? e + t2 * 3e-4 : x, v ? y : e + t2 * 3e-4, pcbZ + 45e-4, v ? 1e-3 : d * 0.55, v ? d * 0.55 : 1e-3, 5e-3);
      const sx2 = v ? x + t2 * 2e-3 : x, sy2 = v ? y : y + t2 * b * 0.18, r = Math.min(17e-4, d * 0.34);
      const kopf = o.hebel ? new THREE.BoxGeometry(d * 0.62, 4e-3, 12e-4) : new THREE.CylinderGeometry(r, r, 8e-4, 10).rotateX(Math.PI / 2);
      const g = A1SK[key2];
      if (!g) {
        put(o.hebel ? C.orange : C.silver, kopf.translate(sx2, sy2, pcbZ + 0.0106));
        continue;
      }
      world2.messKlemmen.push([real(new THREE.MeshStandardMaterial({ color: o.hebel ? 14839838 : 12040893, roughness: 0.4, metalness: o.hebel ? 0 : 0.8 }), kopf, sx2, sy2, pcbZ + 0.0106), s.idx(g) + 1]);
    }
    if (o.nr) {
      const l = Array.from({ length: n }, (_, i) => String(i + ab2));
      if (v) strip(l, x0 - t2 * 26e-4, y0 + d / 2, pcbZ + 0.0101, d);
      else stripH(l, x0 - d / 2, y0 - t2 * b * 0.25, pcbZ + 0.0101, d, b * 0.42);
    }
    hull(`-A1 ${id} ${was}`, cx, cy, pcbZ + 5e-3, w, h, 0.01, () => ({
      titel: `-A1 ${id} Stecker: ${was}`,
      zustand: q1() ? "gesteckt, Steuerung an" : "gesteckt, Steuerung aus",
      blatt: o.blatt,
      zweck: `${n} Pins. Belegt: ${[...A1ZU.keys()].filter((k2) => k2.startsWith(id + ".")).map((k2) => k2.slice(id.length + 1)).sort((a, c) => +a - +c).join(", ") || "nichts"}. Pin anvisieren zeigt, wohin die Ader geht.`
    }));
  };
  stecker("X1", 24, phx(306), phy(358), 4823e-6, "L", "Ein-/Ausgänge 24 V", 0.0115, { nr: true, blatt: "Blatt 20/21" });
  S2(C.white, phx(318), phy(825), pcbZ + 5e-3, 93e-4, 0.01, 0.01);
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) S2(C.black, phx(318) + dx * 2e-3, phy(825) + dy * 22e-4, pcbZ + 0.0101, 18e-4, 18e-4, 4e-4);
  hull("-A1 X2 Handterminal (frei)", phx(318), phy(825), pcbZ + 5e-3, 93e-4, 0.0106, 0.01, inf("-A1 X2 Anschluss Handterminal", "Für das Handprogrammiergerät, im Betrieb frei.", "Blatt 31", () => "nicht gesteckt"));
  const reihe2 = (id, n, x, y, d, was, b, blatt) => {
    stecker(id, n, x - b / 4, y, d, "L", was, b / 2, { m: C.white, blatt });
    stecker(id, n, x + b / 4, y, d, "L", was, b / 2, { m: C.white, blatt, ab: n + 1, z: 8e-3 });
  };
  reihe2("X3", 2, phx(312), phy(855), 4e-3, "Bus Notbetrieb-Monitor", 0.0105, "Blatt 31");
  stecker("X4", 2, phx(318), phy(895), 61e-4, "L", "+24 V / 0 V Schacht", 93e-4, { blatt: "Blatt 7" });
  S2(C.ledG, phx(345), phy(905), pcbZ + 12e-4, 2e-3, 15e-4, 1e-3);
  reihe2("X5", 2, phx(312), phy(941), 3e-3, "Etagenbus Tür A", 0.0119, "Blatt 31");
  reihe2("X6", 2, phx(312), phy(971), 3e-3, "Etagenbus Tür B", 0.0119, "Blatt 31");
  reihe2("X30", 11, phx(318), phy(1132), 24e-4, "Hängekabel Signale", 0.0105, "Blatt 6");
  S2(C.silver, -0.0855, 1.137, pcbZ + 7e-3, 0.011, 0.0158, 0.014);
  S2(C.black, -0.0855, 1.133, pcbZ + 0.0142, 7e-3, 6e-3, 1e-3);
  stecker("X14", 8, phx(330), phy(1024), 689e-5, "D", "Sicherheitskreis-Abfragen", 0.0125, { blatt: "Blatt 19" });
  stecker("X15", 7, phx(538.6), phy(1024), 681e-5, "D", "Inspektion, N der Abfragen", 0.0125, { blatt: "Blatt 19/32" });
  stecker("X16", 4, phx(385), phy(1093), 424e-5, "D", "Sprechanlage (nicht gesteckt)", 7e-3, { blatt: "Blatt 23" });
  stecker("X17", 8, phx(358), phy(1165), 38e-4, "D", "Notruf, G2, Telefonleitung", 7e-3, { ab: 0, blatt: "Blatt 22/23" });
  stecker("X18", 4, phx(490), phy(1165), 66e-4, "D", "Rückholsteuerung S21 (Meldekontakte)", 8e-3, { blatt: "Blatt 16" });
  stecker("X32", 9, phx(465), phy(1107), 67e-4, "D", "Sicherheitskreis Fahrkorb", 9e-3, { m: C.ctGrey, hebel: true, nr: true, blatt: "Blatt 6" });
  stecker("X19", 4, phx(607), phy(1165), 66e-4, "D", "Sicherheitskreis Normalfahrt / Rückholung", 8e-3, { blatt: "Blatt 16/18" });
  stecker("X20", 12, phx(373), phy(1379), 437e-5, "U", "Ende Sicherheitskreis, Schütze", 8e-3, { nr: true, blatt: "Blatt 9" });
  stecker("X21", 17, phx(623), phy(1379), 443e-5, "U", "Ausgänge, Notruf weiter, Alarmhupe", 8e-3, { nr: true, blatt: "Blatt 9/22/23" });
  stecker("X13", 14, phx(940), phy(950), 4823e-6, "R", "Türzone, Meldung Netzteil", 0.0105, { nr: true, blatt: "Blatt 19" });
  for (const [n, oy] of [["X9", 392], ["X43", 522], ["X12", 800]]) {
    S2(C.silver, phx(935), phy(oy), pcbZ + 4e-3, 85e-4, 0.0199, 8e-3);
    S2(C.black, phx(935), phy(oy), pcbZ + 83e-4, 52e-4, 0.014, 12e-4);
    hull(
      `-A1 ${n} ${n === "X43" ? "CAN-Bus" : n === "X12" ? "Schachtkopierung" : "Schnittstelle"} (frei)`,
      phx(935),
      phy(oy),
      pcbZ + 4e-3,
      85e-4,
      0.0199,
      8e-3,
      inf(`-A1 ${n} D-Sub-Buchse`, n === "X12" ? "Für einen Absolutwertgeber am Schrank. Hier liest der Fahrkorb das Band, die Buchse bleibt frei." : "Schnittstelle, in dieser Anlage nicht gesteckt.", "Blatt 24", () => "frei")
    );
  }
  S2(C.silver, phx(893), phy(535), pcbZ + 35e-4, 58e-4, 0.0132, 7e-3);
  S2(C.silver, phx(893), phy(603), pcbZ + 5e-3, 66e-4, 0.012, 0.01);
  for (let i = 0; i < 4; i++) {
    const x = phx(892 + i * 14);
    wire(GE, 13e-4, [x, phy(880) - 25e-4, pcbZ + 4e-3], [x, phy(880) + 25e-4, pcbZ + 4e-3]);
  }
  Cyl(C.silver, -0.1085, 0.8785, pcbZ + 3e-3, 35e-4, 12e-4);
  Cyl(C.silver, -0.1085, 0.8785, pcbZ + 5e-3, 2e-3, 4e-3);
  wire(GY, R15, [-0.1085, 0.876, pcbZ + 4e-3], [-0.108, 0.87, pcbZ + 8e-3], [-0.107, 0.85, PZ + 0.04]);
  S2(C.black, phx(940), phy(650), pcbZ + 8e-3, 0.0106, 0.0265, 0.016);
  S2(C.silver, phx(940), phy(650), pcbZ + 0.0162, 7e-3, 0.012, 6e-4);
  A1PIN.set("X11", { x: phx(940), y: phy(650), dir: "F", e: 0, cw: 0.0106, ch: 0.0265 });
  tag("X11", phx(912), phy(605), pcbZ + 2e-4, 28e-4);
  tag("X13", phx(940), phy(928), pcbZ + 2e-4, 28e-4);
  tag("X30", phx(292), phy(1100), pcbZ + 2e-4, 28e-4, Math.PI / 2);
  S2(C.white, phx(817), phy(1037), pcbZ + 75e-4, 0.0146, 0.0146, 0.015);
  for (const oy of [1090, 1125, 1165]) S2(C.blue, phx(812), phy(oy), pcbZ + 6e-3, 0.0225, 8e-3, 0.012);
  hull("-A1 K20–K23 Relais Türüberbrückung", phx(812), phy(1100), pcbZ + 7e-3, 0.0225, 0.045, 0.016, inf(
    "-A1 K20–K23 Relais Türüberbrückung",
    "Überbrücken in der Türzone die Tür- und Riegelkontakte, damit mit offener Tür eingefahren und nachgeregelt werden darf (Zonengeber A/B, v < 0,2 m/s). Prüfen sich nach jeder Fahrt selbst.",
    "Blatt 19/32"
  ));
  for (let i = 0; i < 12; i++) {
    const x = phx(368 + i * 50);
    S2(C.black, x, phy(1303), pcbZ + 8e-3, 0.0119, 0.0159, 0.016);
    S2(C.white, x, phy(1303) + 4e-3, pcbZ + 0.0161, 7e-3, 3e-3, 4e-4);
  }
  for (const y of [0.917, 0.894]) S2(C.white, -0.066, y, PZ + 0.046, 0.016, 3e-3, 0.014);
  hull("-A1 Relaisreihe (Ausgänge)", phx(643), phy(1303), pcbZ + 8e-3, 0.158, 0.016, 0.016, inf("-A1 Relaisreihe", "Schalten die Ausgänge der FST: Freigaben, Bremse, Meldungen.", "Blatt 9/21"));
  for (let i = 0; i < 40; i++) S2(rnd2() > 0.5 ? C.black : C.dark, -0.106 + rnd2() * 0.02, 0.99 + rnd2() * 0.12, pcbZ + 15e-4, 2e-3 + rnd2() * 4e-3, 2e-3 + rnd2() * 4e-3, 3e-3);
  hull("-A1 Platine FST-2XT", -0.0296, 1.0085, pcbZ - 5e-4, 0.1802, 0.281, 2e-3, inf("-A1 Platine FST-2XT", "Hauptplatine: links Ein-/Ausgänge und Busse, unter der Front der Sicherheitskreis, rechts Notruf und G2. Jeden Pin anvisieren zeigt, wohin seine Ader geht.", "Blatt 19–21"));
  railH(0.06, 0.145, 1.09);
  leisteH("X29", 0.064, 1.09);
  S2(C.devLight, 0.1135, 1.09, ZR + 0.05, 0.05, 0.13, 0.1);
  plane(texMat(psuTex(), 0.5), 0.1135, 1.09, ZR + 0.1005, 0.05, 0.13);
  tag("-G1", 0.126, 1.082, ZR + 0.101, 4e-3);
  {
    const A = new THREE.Vector3(0.099, 1.075, ZR + 0.11), B2 = new THREE.Vector3(0.084, 1.02, ZR + 0.106), D = new THREE.Vector3(0.0705, 0.985, ZR + 0.072), w = [];
    for (let i = 0; i <= 132; i++) {
      const t2 = i / 66, q2 = t2 < 1 ? A.clone().lerp(B2, t2) : B2.clone().lerp(D, t2 - 1), a = i * Math.PI / 6;
      w.push([q2.x + Math.cos(a) * 62e-4, q2.y + Math.sin(a) * 2e-3, q2.z + Math.sin(a) * 62e-4]);
    }
    wire(WS, 6e-4, ...w);
    const kM = texMat(karteTex(), 0.6);
    kM.side = THREE.DoubleSide;
    plane(kM, 0.0675, 0.992, PZ + 0.058, 0.03, 0.12, cab, -0.9).userData.noHit = true;
  }
  hull("-G1 Netzteil 24 V DC", 0.1135, 1.09, ZR + 0.05, 0.05, 0.13, 0.1, inf("G1 Netzteil 24 V DC / 5 A", "Versorgt die FST und alle 24-V-Kreise.", "Blatt 7", () => q1() ? "DC OK" : "aus (keine Steuerspannung)"));
  S2(C.devLight, 0.107, 0.9225, PZ + 0.026, 0.064, 0.115, 0.05);
  plane(texMat(hsgTex(), 0.5), 0.107, 0.9225, PZ + 0.0515, 0.064, 0.115);
  S2(C.devLight, 0.107, 0.99, PZ + 0.025, 0.064, 0.02, 0.048);
  S2(C.pcb, 0.107, 0.99, PZ + 0.0495, 0.064, 0.02, 16e-4);
  S2(C.green, 0.103, 0.99, PZ + 0.0545, 0.032, 8e-3, 8e-3);
  for (let i = 0; i < 6; i++) Cyl(C.silver, 0.09 + i * 52e-4, 0.99, PZ + 0.0587, 15e-4, 6e-4, "z", 10);
  Cyl(C.black, 0.081, 0.992, PZ + 0.052, 32e-4, 4e-3);
  S2(C.white, 0.081, 0.992, PZ + 0.0542, 35e-4, 8e-4, 4e-4);
  S2(C.black, 0.133, 0.99, PZ + 0.053, 6e-3, 6e-3, 6e-3);
  S2(C.green, 0.084, 0.8695, PZ + 0.056, 0.012, 7e-3, 9e-3);
  for (const dx of [-3e-3, 3e-3]) Cyl(C.silver, 0.084 + dx, 0.8695, PZ + 0.0607, 17e-4, 6e-4, "z", 10);
  tag("-G2", 0.129, 0.8715, PZ + 0.0515, 4e-3);
  hull("-G2 24V Hilfsstromgerät", 0.107, 0.9225, PZ + 0.026, 0.064, 0.115, 0.05, inf("G2 Hilfsstromgerät 24 V", "Puffert Notruf, Notlicht und Notbetrieb-Monitor bei Netzausfall.", "Blatt 7/22", () => "Akku geladen, Betrieb"));
  ductH(DL$1 + 1e-3, 0.18, 0.82, 0.865);
  railH(DL$1, 0.125, 0.79);
  const ky = 0.79;
  let gx = DL$1 + 1e-3;
  for (const id of ["X23", "X24", "X25", "X31", "X75", "X76", "OHNE"]) gx = leisteH(id, gx, ky) + 25e-4;
  for (let i = 0; i < 5; i++) put(C.lan, new THREE.TorusGeometry(0.017 + i * 16e-4, 27e-4, 6, 40).translate(0.151 + (rnd2() - 0.5) * 6e-3, 0.793 + (rnd2() - 0.5) * 6e-3, PZ + 0.012 + i * 55e-4));
  tag("-V140", 0.151, 0.793, PZ + 2e-3, 45e-4);
  hull("-V140 Netzwerkkabel", 0.151, 0.793, PZ + 0.03, 0.048, 0.052, 0.04, inf("V140 Netzwerkkabel (Fernüberwachung)", "Datenverbindung der FST für Ferndiagnose und Notrufsystem.", void 0, () => "aufgerollt, Stecker lose"));
  ductH(DL$1 + 1e-3, 0.18, 0.715, 0.76);
  const ry = 0.668;
  railH(DL$1, 0.17, ry);
  contactor(-0.1125, ry, "-K1000", { modul: "gruen" });
  S2(C.ctDark, -0.14, ry, ZR + 0.077, 0.02, 0.05, 0.03);
  for (let i = 0; i < 4; i++) for (const sy2 of [1, -1]) S2(C.black, -0.1472 + i * 48e-4, ry + sy2 * 0.017, ZR + 0.0923, 3e-3, 5e-3, 6e-4);
  hull("-K1000 Notbetrieb-Schütz", -0.1125, ry, ZR + 0.036, 0.045, 0.1, 0.072, inf("K1000 Notbetrieb-Schütz", "Zieht mit S1000 an (nur bei Q1 AUS): legt die Steuerung auf die Notbetrieb-USV und gibt die Bremslüftung S140/S141 frei.", "Blatt 7/11", schZust("K1000")));
  const relay = (x, y, id, b = 0.0156) => {
    S2(C.relais, x, y - 6e-3, ZR + 0.02, b, 0.078, 0.04);
    S2(C.relais, x, y + 6e-3, ZR + 0.054, b - 4e-4, 0.036, 0.026);
    Cyl(C.silver, x, y + 0.03, ZR + 0.041, 25e-4, 2e-3);
    Cyl(C.silver, x, y - 0.038, ZR + 0.041, 25e-4, 2e-3);
    lampe(x, y - 0.024, ZR + 0.0405, () => sch2(id));
  };
  const rel = [
    ["-K61", -0.0805, "K61 Relais Sammelstörmeldung", "Zieht bei einer Störung oder offenem Sicherheitskreis an und meldet sie potentialfrei weiter (X40 63/64/65).", "Blatt 21"],
    ["-K90.1", -0.0645, "K90.1 UCM-Testrelais", "Wird für den UCM-A3-Test im Sperrmittelzweig angesteuert.", "Blatt 19/21"],
    ["-K200", -0.0485, "K200 Relais Fahrtsignal", "Zählt Fahrten (P1) und Betriebsstunden (P2).", "Blatt 21"]
  ];
  for (const [n, x, t2, z, b] of rel) {
    relay(x, ry, n.slice(1));
    tag(n, x, ry + 0.028, ZR + 0.0675, 34e-4, Math.PI / 2);
    hull(n, x, ry, ZR + 0.035, 0.0156, 0.08, 0.07, inf(t2, z, b, () => !sch2(n.slice(1)) ? "abgefallen (LED aus)" : `angezogen (LED an${n === "-K61" ? ", Störung gemeldet" : n === "-K200" ? ", Fahrt" : ""})`));
  }
  const cntMat = texMat(counterTex(), 0.4);
  for (const [n, x] of [["-P1", -0.0265], ["-P2", 1e-3]]) {
    S2(C.black, x, ry + 0.015, ZR + 0.03, 0.022, 0.048, 0.06);
    put(cntMat, new THREE.PlaneGeometry(0.022, 0.05).translate(x, ry + 0.015, ZR + 0.0605));
    S2(C.relBase, x, ry - 0.022, ZR + 0.02, 0.022, 0.024, 0.04);
    tag(n, x, ry + 0.047, ZR + 0.05, 35e-4);
    hull(n === "-P1" ? "-P1 Fahrtenzähler" : "-P2 Betriebsstundenzähler", x, ry, ZR + 0.03, 0.022, 0.075, 0.06, () => ({
      titel: n === "-P1" ? "P1 Fahrtenzähler" : "P2 Betriebsstundenzähler",
      zustand: n === "-P1" ? `${s.fz} Fahrten` : `${s.bs} h`,
      zweck: "Wird über K200 bei jeder Fahrt angesteuert.",
      blatt: "Blatt 21"
    }));
  }
  const rcMat = texMat(rectTex(), 0.5);
  for (const [n, x, br] of [["-A7.1", 0.084, "A"], ["-A7.2", 0.143, "B"]]) {
    for (const dx of [-0.016, 0.016]) S2(C.galv, x + dx, ry + 6e-3, ZR + 6e-3, 6e-3, 0.034, 2e-3);
    S2(C.orange, x, ry - 0.016, ZR + 0.022, 0.047, 0.034, 0.03);
    put(rcMat, new THREE.PlaneGeometry(0.047, 0.034).translate(x, ry - 0.016, ZR + 0.0372));
    S2(C.black, x, ry - 0.037, ZR + 0.022, 0.047, 9e-3, 0.03);
    tag(n, x, ry + 9e-3, ZR + 8e-3, 4e-3);
    hull(`${n} Bremsgleichrichter ${br}`, x, ry - 0.02, ZR + 0.02, 0.047, 0.05, 0.04, inf(
      `${n.slice(1)} Übererregungsgleichrichter Bremse ${br}`,
      `Speist den Bremsmagneten ${br} (Y1.${br === "A" ? 1 : 2}) mit Gleichspannung: kurz übererregt zum Lüften, dann Halteerregung.`,
      "Blatt 11",
      () => liveNetze(s).has(br === "A" ? "DC.Y1.1" : "DC.Y1.2") ? "Bremse gelüftet (Halteerregung)" : "aus – Bremse eingefallen"
    ));
  }
  ductH(DL$1 + 1e-3, 0.18, 0.575, 0.62);
  const zy = 0.53;
  railH(DL$1, 0.17, zy);
  S2(C.z1, -0.107, zy + 2e-3, PZ + 0.025, 0.044, 0.07, 0.05);
  put(texMat(filterTex(), 0.4), new THREE.PlaneGeometry(0.044, 0.07).translate(-0.107, zy + 2e-3, PZ + 0.0502));
  tag("-Z1", -0.093, zy + 0.041, PZ + 0.0505, 35e-4);
  hull("-Z1 Netzfilter Steuerung", -0.107, zy, PZ + 0.025, 0.044, 0.07, 0.05, inf("Z1 Netzfilter Steuerung", "Hält Störungen vom Netz von der Steuerung fern.", "Blatt 7"));
  rdg(-0.066, zy, 1, { button: true });
  tag("-S101", -0.066, zy + 0.017, ZR + 0.0685, 32e-4);
  rdg(-0.0485, zy, 1, { button: true });
  tag("-S143", -0.0485, zy + 0.017, ZR + 0.0685, 32e-4);
  hull(
    "-S101 Taster Fernauslösung GB",
    -0.066,
    zy,
    ZR + 0.036,
    MOD,
    0.09,
    0.074,
    inf("S101 Taster Fernauslösung Geschwindigkeitsbegrenzer", "Löst den GB über den Magneten Y101 aus (Fangprobe ohne Schachtbetreten), „FangTest-Sofort“.", "Blatt 14", () => s.y101T > 0 ? "betätigt: Y101 zieht" : "nicht betätigt"),
    { use: () => {
      s.fangAusloesen();
      world2.act.toast(s.fangY !== null ? "S101: Y101 hat den Begrenzer blockiert – Fang eingerückt" : "S101: Y101 zieht, Begrenzerkontakt S3.1 offen");
    } }
  );
  hull(
    "-S143 Taster Bremsprüfung – gedrückt halten",
    -0.0485,
    zy,
    ZR + 0.036,
    MOD,
    0.09,
    0.074,
    inf("S143 Taster Bremsprüfung", "Prüfung der Bremskreise A/B einzeln (EN 81-20): erst S140 oder S141 einrasten, dann S143 gedrückt halten. Es lüftet nur diese eine Bremse. Die andere muss den Fahrkorb allein halten.", "Blatt 11/20", () => s.s143 ? "gedrückt" : "nicht betätigt"),
    { hold: (d) => {
      s.s143 = d;
    } }
  );
  rdg(-0.0255, zy, 1, { m: C.black, tog: false });
  tag("PLUG", -0.0255, zy + 0.01, ZR + 0.0685, 34e-4, 0, "#d42a2a", "#ffffff");
  tag("-F121", -0.0255, zy - 0.02, ZR + 0.0685, 32e-4);
  hull("-F121 Überspannungs-Feinschutz", -0.0255, zy, ZR + 0.036, MOD, 0.09, 0.074, inf("F121 Überspannungs-Feinschutz", "Schützt die Steuerspannung vor Überspannung (dritte Stufe nach F120).", "Blatt 7"));
  contactor(0.0115, zy, "-K7", { modul: "gruen" });
  contactor(0.057, zy, "-K7.1", { modul: "gruen" });
  for (const [n, x, t2] of [["-K7", 0.0115, "K7 Bremsschütz"], ["-K7.1", 0.057, "K7.1 Bremshauptschütz"]]) {
    hull(n, x, zy, ZR + 0.036, 0.045, 0.1, 0.072, inf(t2, "Schaltet die Bremsgleichrichter A7.1/A7.2. Fällt bei offenem Sicherheitskreis sofort ab.", "Blatt 9/11", schZust(n.slice(1))));
  }
  const xo = leisteH("XO", 0.0815, zy);
  rowH(xo, zy, [KGY]);
  tag("PE", xo + PITCH / 2, zy + 2e-3, ZR + 0.036, 32e-4, Math.PI / 2);
  hull("PE-Klemme neben -XO", xo + PITCH / 2, zy, ZR + 0.0175, PITCH - 2e-3, 0.048, 0.035, inf("PE-Klemme neben -XO", "Schutzleiterklemme auf der Tragschiene. Oben grün-gelb, unten eine weiß umwickelte Ader. Wohin sie führt, steht nicht am Schild.", void 0, () => "geerdet über die Tragschiene"));
  wire(GY, R15, [xo + PITCH / 2, zy + 0.016, ZR + 0.03], [xo + PITCH / 2, zy + 0.03, ZR + 0.034], [xo + PITCH / 2, 0.58, PZ + 0.04]);
  wire(WS, 2e-3, [xo + PITCH / 2, zy - 0.016, ZR + 0.03], [xo + PITCH / 2, zy - 0.03, ZR + 0.034], [xo + PITCH / 2, 0.475, PZ + 0.04]);
  for (const [n, x, kan] of [["-K1", 0.1565, "A"], ["-K2", 0.1645, "B"]]) {
    relay(x, zy, n.slice(1), 72e-4);
    hull(`${n} Freigabe Umrichter Kanal ${kan}`, x, zy, ZR + 0.035, 45e-4, 0.08, 0.07, inf(`${n.slice(1)} Freigabe Umrichter (STO ${kan})`, `Zieht mit der Freigabe der FST (20.5) an, wenn der Sicherheitskreis zu ist, und schaltet 24 V auf den Eingang STO ${kan} des Umrichters. Fällt es ab, hat der Motor kein Drehmoment.`, "Blatt 9/10", schZust(n.slice(1))));
  }
  for (const sx2 of [-1, 1]) for (const y of [1.15, 0.53]) {
    S2(C.frame, sx2 * 0.158, y, 0.061, 0.04, 0.042, 2e-3);
    Cyl(C.black, sx2 * 0.156, y, 0.066, 85e-4, 8e-3, "z", 12);
    Cyl(C.copper, sx2 * 0.156, y, 0.075, 4e-3, 0.014);
  }
  ductH(DL$1 + 1e-3, 0.18, 0.44, 0.485);
  ductV(-0.026, 0.034, -0.045, 0.44);
  ductV(0.149, 0.183, -0.045, 0.44);
  put(texMat(warnStripTex(), 0.5), new THREE.PlaneGeometry(0.03, 0.46).translate(4e-3, 0.2, PZ + 0.0605));
  hull("Warnschild Fremdspannung", 4e-3, 0.2, PZ + 0.03, 0.03, 0.46, 0.062, inf("Warnhinweis Fremdspannung", "X1, X5, X70, die Steckdosen und alle orangen Leitungen stehen auch bei Q1 AUS unter Spannung.", void 0, () => "–"));
  const lx2 = -0.081;
  railV(lx2, -0.045, 0.44);
  const P11 = 0.011, P6 = 6e-3;
  const yx = leisteV("X1", lx2, leisteV("X100", lx2, 0.436) - 2e-3, { nr: ["10", "8", "7", "6"], pitch: P11, len: 0.056, tag: false });
  tag("-X1 / -XP", lx2, yx - 4e-3, ZR + 0.036, 5e-3);
  const yf = leisteV("XP", lx2, yx - 8e-3, { pitch: P11, len: 0.056, tag: false }) - 1e-3;
  const FH2 = 0.16, fy = yf - FH2 / 2, f120Mat = new THREE.MeshStandardMaterial({ color: 4869456, roughness: 0.55 });
  const f120 = real(f120Mat, new THREE.BoxGeometry(0.052, FH2, 0.06), lx2, fy, ZR + 0.03);
  world2.gliedObj.F120 = f120;
  for (const sx2 of [-1, 1]) S2(C.black, lx2 + sx2 * 0.0385, fy, ZR + 0.024, 0.025, FH2 - 6e-3, 0.048);
  const F120Y = (i, j) => fy + FH2 / 2 - 0.013 - i * 0.04 - j * 0.017;
  ["PE", "L1", "L2", "L3"].forEach((l, i) => {
    for (const j of [0, 1]) Cyl(C.dark, lx2 - 0.0385, F120Y(i, j), ZR + 0.0482, 35e-4, 8e-4, "z", 10);
    tag(l, lx2 - 0.0385, (F120Y(i, 0) + F120Y(i, 1)) / 2, ZR + 0.0484, 36e-4, 0, "#19191b", "#ffffff");
    if (i) S2(C.white, lx2 - 0.0385, F120Y(i, 0) + 0.0115, ZR + 0.0482, 0.012, 6e-4, 4e-4);
  });
  for (const j of [0, 1]) Cyl(C.dark, lx2 + 0.0385, F120Y(0, j), ZR + 0.0482, 35e-4, 8e-4, "z", 10);
  tag("N", lx2 + 0.0385, (F120Y(0, 0) + F120Y(0, 1)) / 2, ZR + 0.0484, 36e-4, 0, "#19191b", "#ffffff");
  let my = fy + FH2 / 2;
  [0.042, 0.0135, 0.0255, 0.0135, 0.0255, 0.0135, 0.0265].forEach((h, i) => {
    if (i) S2(C.black, lx2, my, ZR + 0.0602, 0.052, 8e-4, 4e-4);
    S2(C.ledG, lx2 + 4e-3, my - h / 2, ZR + 0.0603, 35e-4, 55e-4, 6e-4);
    my -= h;
  });
  tag("-F120", lx2, fy + FH2 / 2 - 7e-3, ZR + 0.0605, 45e-4);
  const F120M = fy - FH2 / 2 + 0.035;
  S2(C.green, lx2 + 0.054, F120M, ZR + 0.02, 7e-3, 0.018, 0.012);
  hull("-F120 Überspannungsschutz", lx2, fy, ZR + 0.03, 0.1, FH2 - 3e-3, 0.062, () => ({ ...world2.gliedInfo("F120"), titel: "F120 Überspannungsschutz L1–L3/N/PE – Meldekontakt im Sicherheitskreis" }));
  const F1H = 0.082, f1y = fy - FH2 / 2 - 1e-3 - F1H / 2, F1Y = [0, 1, 2].map((i) => f1y + (1 - i) * 0.0255);
  S2(C.white, lx2, f1y, ZR + 0.02, 0.05, F1H, 0.04);
  for (const sx2 of [-1, 1]) S2(C.white, lx2 + sx2 * 0.0385, f1y, ZR + 0.022, 0.026, F1H + 2e-3, 0.044);
  for (const y of F1Y) {
    const st = new THREE.Shape();
    for (let i = 0; i <= 10; i++) {
      const a = i * Math.PI / 5 + 0.3, r = i % 2 ? 95e-4 : 0.0138;
      st[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    }
    const kappe = new THREE.ExtrudeGeometry(st, { depth: 0.012, bevelEnabled: false }).translate(lx2, y, ZR + 0.04);
    put(C.white, kappe.setIndex([...Array(kappe.attributes.position.count).keys()]));
    Cyl(C.grey, lx2, y, ZR + 0.0522, 42e-4, 8e-4, "z", 14);
  }
  hull("F1 Hauptsicherung", lx2, f1y, ZR + 0.022, 0.1, F1H - 3e-3, 0.043, inf("F1 Hauptsicherung NEOZED 3 × 25 A", "Sichert die ganze Anlage vor dem Hauptschalter.", "Blatt 7", () => "in Ordnung", () => "400 V – vor dem Hauptschalter!"));
  leisteV("X1", lx2, f1y - F1H / 2 - 1e-3, { nr: ["5", "4", "3", "2", "1"], pitch: P6, len: 0.056, tag: false, tief: 0.047 });
  const rx = 0.0915, x35 = LEISTE.get("X35").k.map((kk) => kk.nr);
  railV(rx, -0.045, 0.44);
  let yy = leisteV("X5", rx, 0.436) - 2e-3;
  yy = leisteV("X35", rx, yy, { nr: x35.filter((n) => +n < 100) });
  yy = leisteV("X35", rx, yy, { nr: x35.filter((n) => +n >= 140), pitch: 95e-4, len: 0.053, tag: false }) - 2e-3;
  yy = leisteV("X40", rx, yy) - 2e-3;
  leisteV("X70", rx, yy, { nr: ["1", "2", "3", "4", "5"] });
  S2(C.galv, 0, 0.022 - MY, -0.02, 0.36, 6e-3, 0.16);
  S2(C.galv, 0, 0.034 - MY, 0.061, 0.36, 0.024, 2e-3);
  S2(C.black, 4e-3, 0.026 - MY, PZ + 0.035, 0.075, 4e-3, 0.05);
  S2(C.copper, -0.168, 0.06 - MY, 0.03, 0.012, 0.07, 2e-3, 0.5);
  const UB0 = -0.03 - MY, UX = 0.51, UW2 = 0.34, UH2 = 0.215, UD = 0.145, UY = UB0 + 0.42, UZ = -0.035, VY = UB0 + 0.2, VH2 = 0.165;
  world2.box(cab, C.knob, UX, UY + UH2 / 2, UZ, UW2, UH2, UD, true);
  world2.box(cab, C.white, UX, VY + VH2 / 2, UZ, UW2, VH2, UD, true);
  S2(C.galv, UX - 0.03, UY - 2e-3, UZ + 25e-4, UW2 + 0.08, 4e-3, 0.155);
  S2(C.galv, UX - 0.01, UY + 8e-3, UZ + 0.079, UW2 + 0.04, 0.024, 2e-3);
  S2(C.ctGrey, UX - 0.01, VY - 2e-3, UZ + 25e-4, UW2 + 0.04, 4e-3, 0.155);
  for (const x of [UX - 0.15, UX + 0.13]) {
    S2(C.galv, x, UY - 0.018, UZ - 0.01, 0.025, 0.028, 0.13);
    S2(C.ctGrey, x, VY - 0.018, UZ - 0.01, 0.025, 0.028, 0.13);
  }
  plane(texMat(usvFrontTex(), 0.6), UX - UW2 / 2 - 1e-3, UY + UH2 / 2, UZ, UD, UH2, cab, -Math.PI / 2);
  plane(texMat(usvSeiteTex(), 0.6), UX + 0.012, UY + UH2 / 2, UZ + UD / 2 + 1e-3, UW2 - 0.03, UH2);
  const usvC = document.createElement("canvas");
  usvC.width = 256;
  usvC.height = 160;
  const ug = usvC.getContext("2d"), usvTex = new THREE.CanvasTexture(usvC);
  usvTex.colorSpace = THREE.SRGBColorSpace;
  plane(new THREE.MeshBasicMaterial({ map: usvTex }), UX - UW2 / 2 - 13e-4, UY + 0.099, UZ - 0.0235, 0.068, 0.0425, cab, -Math.PI / 2);
  for (const dy of [0.108, 0.088]) S2(C.ctGrey, UX - UW2 / 2 - 3e-3, UY + dy, UZ + 0.031, 4e-3, 8e-3, 0.012);
  for (let i = 0; i < 3; i++) lampe(UX - 0.12 + i * 0.012, VY + 0.13, UZ + UD / 2 + 5e-4, () => s.usv2Out());
  for (let i = 0; i < 6; i++) S2(C.ctGrey, UX + 0.05, VY + 0.04 + i * 0.012, UZ + UD / 2 + 5e-4, 0.16, 4e-3, 1e-3);
  tag("-A1000 USV", UX - 0.115, UY + 0.196, UZ + UD / 2 + 2e-3, 0.011);
  tag("Notbetrieb-USV", UX - 0.1, VY + 0.148, UZ + UD / 2 + 1e-3, 0.011);
  for (const [i, y] of [UY + 0.05, UY + 0.03, VY + 0.05, VY + 0.03].entries()) {
    const x = UX + UW2 / 2 + 0.018 + i * 0.011, z = -0.09 + i % 2 * 0.01, yb = UB0 + 0.012;
    wire(SW, 4e-3, [UX + UW2 / 2 - 0.01, y, UZ - 0.02], [x, y - 0.012, UZ - 0.03], [x, y - 0.07, z], [x, UB0 + 0.05, z], [x - 0.03, yb, z + 0.01], [0.24, yb, z + 0.03], [4e-3 + 0.02, yb, PZ + 0.03 + i * 0.01], [4e-3 + (i - 1.5) * 9e-3, UB0 + 0.05, PZ + 0.03 + i * 6e-3]);
  }
  hull("Notbetrieb-USV (an -X70)", UX, VY + VH2 / 2, UZ, UW2, VH2, UD, inf(
    "Notbetrieb-USV",
    "Ältere, kleine USV an -X70: speist über F1001 nur S1000/K1000 und damit bei Q1 AUS den Notbetrieb. Geladen wird sie hinter Q1. Ein- und ausgeschaltet wird sie hier zusammen mit der USV darüber.",
    "Blatt 7",
    () => !s.usvAn ? "AUS" : s.lo() ? `wird geladen, Akku ${Math.round(s.akku2 * 100)} %` : s.usv2Out() ? `AKKUBETRIEB, Akku ${Math.round(s.akku2 * 100)} %` : "Akku leer, Ausgang aus",
    () => `Ausgang ${s.usv2Out() ? "230 V" : "0 V"}`
  ));
  hull(
    "A1000 USV (E: EIN/AUS)",
    UX,
    UY + UH2 / 2,
    UZ,
    UW2,
    UH2,
    UD,
    inf(
      "A1000 USV 1 kVA (Online-USV)",
      "Speist dauernd die Steuerung (F1002, Q1 33/34) und bei Netzausfall über K1000.1 den Umrichter für die Evakuierungsfahrt. Eingang über F1000.1 hinter dem Hauptschalter Q1. Für S1000/K1000 bei Q1 AUS steht darunter eine eigene kleine Notbetrieb-USV (-X70, F1001).",
      "Blatt 8",
      () => !s.usvAn ? "AUS" : s.usvIn() ? `Netzbetrieb, Akku ${Math.round(s.akku * 100)} %` : s.usvOut() ? `AKKUBETRIEB, Akku ${Math.round(s.akku * 100)} %` : "Akku leer, Ausgang aus",
      () => `Eingang ${s.usvIn() ? "230 V" : "0 V"}, Ausgang ${s.usvOut() ? "230 V" : "0 V"}`
    ),
    { use: () => {
      s.usvAn = !s.usvAn;
      world2.act.toast(`USV ${s.usvAn ? "EIN" : "AUS"}${!s.usvAn && !s.usvIn() ? " – ohne Netz ist jetzt die Steuerung tot!" : ""}`);
    } }
  );
  let usvKey = "";
  const drawUsv = (t2) => {
    const mode = !s.usvAn ? "AUS" : s.usvIn() ? "NETZ" : s.usvOut() ? "BATT" : "LEER", blink = mode === "LEER" || mode === "BATT" && Math.sin(t2 * 6) > 0;
    const pct = Math.round(s.akku * 100), last2 = s.k1000_1() ? 64 : 9, key2 = `${mode}${pct}${last2}${blink}`;
    if (key2 === usvKey) return;
    usvKey = key2;
    ug.fillStyle = "#23272d";
    ug.fillRect(0, 0, 256, 160);
    if (mode === "AUS") {
      usvTex.needsUpdate = true;
      return;
    }
    ug.fillStyle = ug.strokeStyle = "#7db4ff";
    ug.textBaseline = "middle";
    ug.lineWidth = 3;
    ug.strokeRect(12, 26, 30, 122);
    ug.fillRect(20, 18, 14, 8);
    for (let i = 0; i < 5; i++) if (pct > i * 20) ug.fillRect(16, 126 - i * 24, 22, 20);
    ug.font = "bold 62px Consolas, monospace";
    ug.fillText(mode === "LEER" ? "  0" : "230", 58, 76);
    ug.font = "bold 22px Arial";
    ug.fillText("V", 172, 92);
    ug.fillText(`${pct} %`, 58, 134);
    ug.fillText(`LAST ${last2}%`, 140, 134);
    if (mode === "NETZ" || blink) ug.fillText(mode, 58, 26);
    usvTex.needsUpdate = true;
  };
  const haus = new THREE.Group();
  haus.position.y = -MY;
  cab.add(haus);
  const gsmUpdate = buildGsm(world2, haus);
  const door = new THREE.Group();
  door.position.set(-0.2, 1 - MY, 0.1);
  cab.add(door);
  real(C.body, new THREE.BoxGeometry(0.4, 2, 0.02), 0.2, 0, 0, door);
  plane(texMat(doorTex(), 0.55), 0.2, 0, -0.0105, 0.4, 2, door, Math.PI);
  plane(texMat(typeTex(), 0.5), 0.091, 0.857, -0.0115, 0.102, 0.105, door, Math.PI);
  plane(texMat(evakTex(), 0.7), 0.168, 0.04, -0.0115, 0.237, 0.4, door, Math.PI);
  plane(texMat(kurzTex(), 0.7), 0.168, -0.48, -0.0115, 0.25, 0.62, door, Math.PI);
  const teil = (m, ...gs) => real(m, mergeGeometries(gs), 0, 0, 0, door);
  const bolzen2 = [[0.045, 0.932], [0.301, 0.646], [0.065, 0.638]], stab2 = (r, l, x, y, z, quer = false) => {
    const q2 = new THREE.CylinderGeometry(r, r, l, 12);
    if (quer) q2.rotateX(Math.PI / 2);
    return q2.translate(x, y, z);
  };
  teil(C.galv, stab2(6e-3, 0.88, 0.383, 0.51, -0.026), stab2(6e-3, 0.88, 0.383, -0.47, -0.026), ...[0.94, -0.9].map((y) => new THREE.BoxGeometry(0.018, 0.05, 4e-3).translate(0.383, y, -0.03)));
  teil(C.black, new THREE.BoxGeometry(0.03, 0.12, 0.026).translate(0.379, 0.02, -0.023), ...[0.955, -0.915].map((y) => stab2(0.011, 0.012, 0.383, y, -0.038, true)), ...bolzen2.map(([x, y]) => stab2(85e-4, 8e-3, x, y, -0.0155, true)));
  teil(C.copper, ...bolzen2.map(([x, y]) => stab2(4e-3, 0.028, x, y, -0.024, true)));
  real(C.pocket, new THREE.BoxGeometry(0.28, 0.17, 0.014), 0.168, -0.885, -0.018, door);
  real(C.lan, new THREE.BoxGeometry(0.225, 0.19, 8e-3), 0.168, -0.85, -0.016, door);
  real(C.black, new THREE.BoxGeometry(0.02, 0.07, 0.014), 0.37, -0.22, 0.017, door);
  door.rotation.y = -1.9;
  world2.cabinetDoor = door;
  world2.ankern("TUER", world2.punkt(door, 0.02, -0.9, -0.02), "cab");
  door.traverse((o) => occluders.add(o));
  cab.traverse((o) => {
    if (o.isMesh && !o.userData.hit && !occluders.has(o)) o.userData.noHit = true;
  });
  {
    const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const HD = [1.6675, 0.8425, 0.7375, 0.5975, 0.4625], XS = { L: -0.159, R: 0.166, M: 4e-3 }, SB = { L: 0.018, R: 0.012, M: 0.024 }, RX2 = 4e-3, UNTEN2 = -0.043;
    const pk = (k2, x, p) => v3(x, HD[k2] + p.a * 0.016, PZ + 8e-3 + p.b * 0.042);
    const ps = (s2, y, p) => v3(XS[s2] + p.a * SB[s2], y, PZ + 0.012 + p.b * 0.034);
    const J = (k2, s2, p, dir) => [pk(k2, XS[s2] + p.a * SB[s2], p), ps(s2, HD[k2] + Math.sign(dir) * 0.03, p)];
    const netz = (A, B2, p) => {
      if ("k" in A && "k" in B2) {
        if (A.k === B2.k) return [pk(A.k, A.x, p), pk(B2.k, B2.x, p)];
        return [pk(A.k, A.x, p), ...J(A.k, "L", p, HD[B2.k] - HD[A.k]), ...J(B2.k, "L", p, HD[A.k] - HD[B2.k]).reverse(), pk(B2.k, B2.x, p)];
      }
      if ("k" in A) return netz(B2, A, p).reverse();
      const a0 = ps(A.s, A.y, p);
      if (!("k" in B2) && B2.s === A.s) return [a0, ps(B2.s, B2.y, p)];
      if (A.s !== "L") return [a0, ...J(4, A.s, p, A.y - HD[4]).reverse(), ...netz({ k: 4, x: XS[A.s] + p.a * SB[A.s] }, B2, p)];
      if (!("k" in B2)) return netz(B2, A, p).reverse();
      return [a0, ...J(B2.k, "L", p, A.y - HD[B2.k]).reverse(), pk(B2.k, B2.x, p)];
    };
    const box2 = (k2) => {
      const o = world2.anker.get(k2)[0].obj, q2 = o.geometry.parameters;
      return { x: o.position.x, y: o.position.y, z: o.position.z, w: q2.width - 3e-3, h: q2.height - 3e-3, d: q2.depth - 3e-3 };
    };
    const seitlich = (x, w, y, links, rechts) => [
      (p) => ({ an: { s: links, y }, lead: [v3(x - w / 2 + 4e-3, y, ZR + 0.025), v3(x - w / 2 - 6e-3, y + p.a * 2e-3, ZR + 0.03)] }),
      (p) => ({ an: { s: rechts, y }, lead: [v3(x + w / 2 - 4e-3, y, ZR + 0.025), v3(x + w / 2 + 6e-3, y + p.a * 2e-3, ZR + 0.03)] })
    ];
    const geraet = (b, j, m) => {
      const x = b.x + (m > 1 ? (j - (m - 1) / 2) * Math.min(55e-4, b.w * 0.75 / (m - 1)) : 0);
      const zt2 = Math.min(b.z + b.d / 2 - 0.01, ZR + 0.04), top = b.y + b.h / 2, bot = b.y - b.h / 2;
      if (b.y > 1.17 && b.y < 1.5) {
        const yo = b.y + 0.05;
        return [(p) => ({ an: { s: "L", y: yo + p.a * 3e-3 }, lead: [v3(x, b.y + 0.036, ZR + 0.036), v3(x, b.y + 0.044, ZR + 0.036), v3(x, yo, ZR + 0.022 + p.b * 0.01), v3(x - 6e-3, yo + p.a * 3e-3, PZ + 0.02 + p.b * 0.01)] })];
      }
      if (b.y < 0.44) return seitlich(b.x, b.w, top - 4e-3 - j * (m > 1 ? Math.min(PITCH, (b.h - 8e-3) / (m - 1)) : 0), b.x < 0 ? "L" : "M", b.x < 0 ? "M" : "R");
      const o = [];
      const hoch = HD.findIndex((y) => y - 0.0225 >= top - 6e-3 && y - 0.0225 - top < 0.06), tief = HD.findIndex((y) => y + 0.0225 <= bot + 6e-3 && bot - y - 0.0225 < 0.06);
      if (hoch >= 0) o.push(() => ({ an: { k: hoch, x }, lead: [v3(x, top - 8e-3, zt2), v3(x, top + 4e-3, zt2 + 3e-3), v3(x, Math.max(top + 0.01, HD[hoch] - 0.0185), PZ + 0.042)] }));
      if (tief >= 0) o.push(() => ({ an: { k: tief, x }, lead: [v3(x, bot + 8e-3, zt2), v3(x, bot - 4e-3, zt2 + 3e-3), v3(x, Math.min(bot - 0.01, HD[tief] + 0.0185), PZ + 0.042)] }));
      if (!o.length) o.push((p) => ({ an: { k: 1, x: 0.068 + p.a * 3e-3 }, lead: [v3(x, bot + 6e-3, b.z + b.d / 2 - 0.03), v3(x, bot - 8e-3, b.z + b.d / 2 - 0.04), v3(0.069 + p.a * 3e-3, bot - 0.014, PZ + 0.045), v3(0.068 + p.a * 3e-3, 0.88, PZ + 0.045)] }));
      return o;
    };
    const platz = /* @__PURE__ */ new Map();
    const ende = (k2, id, feld2 = false, pin) => {
      const a = platz.get(k2) ?? [id], j = a.indexOf(id), m = a.length;
      if (/^(raus|A1000|B60|X600)$/.test(k2)) return ["M", "L"].map((s2) => (p) => {
        const x = RX2 + p.a * 0.02, z = PZ + 0.035 + (p.b - 0.5) * 0.02;
        return { an: { s: s2, y: UNTEN2 }, lead: [v3(x, -0.01 - MY, z), v3(x, UNTEN2 - 6e-3, z), ...s2 === "L" ? [v3(XS.L + p.a * SB.L, UNTEN2 - 6e-3, z)] : []] };
      });
      const kp = KPOS.get(k2);
      if (kp) {
        const o = geraet({ x: kp.x, y: kp.y, z: ZR + 0.0175, w: kp.w, h: kp.h, d: 0.035 }, 0, 1), kl = klemme$1(k2), sd = kl.k.feld ?? kl.l.feld;
        return sd && o.length > 1 ? [o[(sd === "R" || sd === "U") === feld2 ? 1 : 0]] : o;
      }
      if (k2 === "F120") {
        const sk = id.startsWith("SK");
        return [(p) => seitlich(lx2, sk ? 0.115 : 0.102, sk ? F120M + (id === "SK.12" ? 4e-3 : -4e-3) : F120Y(/^(PE|NETZ)/.test(id) ? 0 : +id[1], p.a > 0 ? 0 : 1), "L", "M")[sk || id === "NETZ.N" ? 1 : 0](p)];
      }
      if (k2 === "F1") {
        const nz = id.startsWith("NETZ");
        return [seitlich(lx2, 0.102, F1Y[+id[nz ? 6 : 1] - 1], "L", "M")[nz ? 1 : 0]];
      }
      if (k2 === "HV") return [(p) => ({ an: { s: "L", y: UNTEN2 + 0.01 }, lead: [v3(-0.165 + p.a * 6e-3, -0.03 - MY, PZ + 0.03 + p.b * 0.01), v3(XS.L + p.a * SB.L, UNTEN2 - 6e-3, PZ + 0.03)] })];
      if (k2 === "PLATTE") return [(p) => ({ an: { s: "R", y: 0 }, lead: [v3(0.17, 0.045 - MY, PZ + 6e-3), v3(0.168 + p.a * 3e-3, -0.015, PZ + 0.03)] })];
      if (k2 === "TUER") {
        const t2 = world2.anker.get("TUER")[0].obj;
        t2.updateWorldMatrix(true, false);
        const T2 = cab.worldToLocal(t2.getWorldPosition(v3(0, 0, 0)));
        return [() => ({ an: { s: "L", y: T2.y }, lead: [T2, v3(-0.181, T2.y, 0.06), v3(-0.18, T2.y, PZ + 0.045)] })];
      }
      if (k2 === "H71") return [(p) => {
        const x = -0.075 + p.a * 4e-3;
        return { an: { k: 0, x }, lead: [v3(-0.135 + j * 6e-3, 1.955 - MY, -0.012), v3(x, 1.93 - MY, -0.045), v3(x, 1.7, PZ + 0.042)] };
      }];
      if (k2 === "G1") return [(p) => {
        const [dx, dy] = id === "DC.G1" ? [0, p.a > 0 ? 0.0565 : 0.0515] : id === "PE.G1" ? [0, 0.0465] : id === "GND.G1" ? [0, p.a > 0 ? 0.0415 : 0.0365] : id === "L1.F4" ? [-0.0135, -0.036] : id === "N.F4" ? [-0.0135, -0.044] : [0, p.a > 0 ? 0.024 : 0.021];
        const x = 0.1055 + dx, y = 1.09 + dy, b = p.a * 3e-3, e = p.b * 4e-3;
        return { an: { k: 1, x: 0.068 + b }, lead: [v3(x, y, ZR + 0.099), v3(x - 1e-3, y - 2e-3, ZR + 0.108), ...dy > 0 ? [v3(0.099 + b, 1.075, ZR + 0.108 + e)] : [], v3(0.084 + b, 1.02, ZR + 0.104 + e), v3(0.0705 + b, 0.985, ZR + 0.07 + e), v3(0.068 + b, 0.9, PZ + 0.045 + e)] };
      }];
      if (k2 !== "A1") return geraet(box2(k2), j, m);
      const q2 = A1PIN.get(pin ?? ""), zb = pcbZ + 5e-3 + ((q2 == null ? void 0 : q2.z) ?? 0);
      if (!q2) return [() => ({ an: { s: "L", y: 1 }, lead: [v3(-0.1, 1, pcbZ + 0.01), v3(DL$1, 1, PZ + 0.035)] })];
      if (pin === "X11") return [(p) => {
        const x = 0.068 + p.a * 3e-3;
        return { an: { k: 1, x }, lead: [v3(q2.x, q2.y - 0.012, pcbZ + 0.01), v3(q2.x + 4e-3, q2.y - 0.03, PZ + 0.034), v3(x, 0.995, PZ + 0.04), v3(x, 0.88, PZ + 0.045)] };
      }];
      if (q2.dir === "L") return [(p) => ({ an: { s: "L", y: q2.y }, lead: [v3(q2.e + 3e-3, q2.y, zb), v3(q2.e - 3e-3, q2.y, zb + 1e-3), v3(DL$1 + 1e-3, q2.y + p.a * 1e-3, PZ + 0.026 + p.b * 0.01)] })];
      if (q2.dir === "R") return [(p) => {
        const x = 0.0665 + p.a * 3e-3;
        return { an: { k: 1, x }, lead: [v3(q2.e - 3e-3, q2.y, zb), v3(q2.e + 3e-3, q2.y, zb + 1e-3), v3(x, q2.y - 6e-3, PZ + 0.028 + p.b * 8e-3), v3(x, 0.88, PZ + 0.03 + p.b * 0.01)] };
      }];
      if (/^X1[45]\./.test(pin)) return [(p) => {
        const y = 0.9535 + p.a * 25e-4;
        return { an: { s: "L", y }, lead: [v3(q2.x, q2.e + 3e-3, zb), v3(q2.x, q2.e - 3e-3, zb + 2e-3), v3(q2.x - 3e-3, y, PZ + 0.033 + p.b * 4e-3), v3(DL$1 + 1e-3, y, PZ + 0.032)] };
      }];
      if (q2.dir === "D") return [(p) => {
        const x = -0.066 + p.a * 5e-3;
        return { an: { k: 1, x }, lead: [v3(q2.x, q2.e + 3e-3, zb), v3(q2.x, q2.e - 3e-3, zb + 2e-3), v3(q2.x + (x - q2.x) * 0.3, q2.e - 0.012, PZ + 0.04), v3(x, 0.905, PZ + 0.045 + p.b * 6e-3), v3(x, 0.88, PZ + 0.045)] };
      }];
      return [(p) => {
        const x = q2.x + p.a * 2e-3;
        return { an: { k: 1, x }, lead: [v3(q2.x, q2.e - 3e-3, zb), v3(q2.x, q2.e + 3e-3, zb + 2e-3), v3(q2.x, q2.e + 8e-3, PZ + 0.034), v3(x, q2.e - 4e-3, PZ + 0.042), v3(x, 0.868, PZ + 0.045)] };
      }];
    };
    const rund2 = (pts) => {
      const o = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) {
        const a = pts[i - 1], b = pts[i], d1 = b.clone().sub(a), d2 = pts[i + 1].clone().sub(b), l1 = d1.length(), l2 = d2.length();
        d1.divideScalar(l1);
        d2.divideScalar(l2);
        if (d1.dot(d2) > 0.995) {
          o.push(b);
          continue;
        }
        const e = Math.min(8e-3, l1 / 2, l2 / 2), A = b.clone().addScaledVector(d1, -e), C2 = b.clone().addScaledVector(d2, e);
        for (const t2 of [0, 0.5, 1]) o.push(A.clone().multiplyScalar((1 - t2) ** 2).addScaledVector(b, 2 * t2 * (1 - t2)).addScaledVector(C2, t2 * t2));
      }
      o.push(pts[pts.length - 1]);
      return o.filter((v, i) => !i || v.distanceToSquared(o[i - 1]) > 1e-10);
    };
    const rohr2 = (pts, r, seg2 = 6) => {
      const n = pts.length, pos = [], nor = [], uv = [], idx = [];
      const T2 = new THREE.Vector3(), N2 = new THREE.Vector3(), B2 = new THREE.Vector3(), q2 = new THREE.Vector3();
      let len = 0;
      for (let i = 0; i < n; i++) {
        T2.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize();
        if (i === 0) N2.set(Math.abs(T2.x) < 0.9 ? 1 : 0, Math.abs(T2.x) < 0.9 ? 0 : 1, 0);
        N2.addScaledVector(T2, -N2.dot(T2)).normalize();
        B2.crossVectors(T2, N2);
        if (i) len += pts[i].distanceTo(pts[i - 1]);
        for (let k2 = 0; k2 <= seg2; k2++) {
          const w = k2 / seg2 * Math.PI * 2, c = -Math.cos(w), s2 = Math.sin(w);
          q2.copy(N2).multiplyScalar(c).addScaledVector(B2, s2);
          nor.push(q2.x, q2.y, q2.z);
          pos.push(pts[i].x + q2.x * r, pts[i].y + q2.y * r, pts[i].z + q2.z * r);
          uv.push(len / 0.02, k2 / seg2);
        }
        if (i) for (let k2 = 0; k2 < seg2; k2++) {
          const a = (i - 1) * (seg2 + 1) + k2, b = a + seg2 + 1;
          idx.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      return g;
    };
    const quer = (id, art) => /^(NETZ\.|L\d\.(F1|Q1)$|PE\.ein$)/.test(id) ? R4 : /^(L\d\.FU|PE\.FU)$/.test(id) ? R25 : ["SK", "DC", "GND", "SIG"].includes(art) ? R075 : R15;
    const NEBEN = [
      ["K90.1", "A1", RS, "X1.5"],
      ["K200", "A1", RS, "X1.8"],
      ["K200", "P1", RS],
      ["K200", "P2", RS],
      ["K61", "A1", RS, "X1.4"],
      ["K1000.1", "A1", RS, "X1.7"],
      ["B40", "A1", RS, "X1.16"],
      ["S14", "A1", VI, "X1.12"],
      ["S14", "A1", RS, "X1.13"],
      // Phasenwächter F110 schaltet die Spulen von K1002 und K1000.1 um, jede über den Öffner des anderen (Blatt 8)
      ["F110", "K1002", BR],
      ["F110", "K1000.1", BR],
      ["K1002", "K1000.1", BR],
      ["K1002", "K1000.1", BR],
      // Überwachung Stillstand: +24 V (-X24.4) über K7, K7.1 und S143 (Blatt 20)
      ["K7", "X24.4", RT, void 0, "DC.G1"],
      ["K7", "K7.1", RS],
      ["K7.1", "S143", RS],
      ["S143", "A1", RS, "X1.23"],
      ["X24.14", "X40.32", VI],
      ["X24.15", "X40.39", VI],
      ["X25.6", "X40.1", VI],
      ["XO.7", "A1", RS, "X13.7"],
      ["XO.8", "A1", RS, "X13.14"],
      ["G1", "A1", RS, "X13.10"],
      ["G1", "A1", RS, "X13.11"],
      ["A1", "S21", RT, "X18.1"],
      ["A1", "S21", RS, "X18.2"],
      ["A1", "S21", RS, "X18.3"],
      ["A1", "S21", RS, "X18.4"],
      // X40 innen: jede Klemme mit eigener Ader zur Steuerung, Farben wie im Foto (25 nur über die Steckbrücke)
      ...[
        ["2", RS, "X21.17"],
        ["3", WS, "X21.13"],
        ["4", WS, "X21.15"],
        ["5", WS, "X21.14"],
        ["6", RS, "X17.0"],
        ["7", RS, "X17.1"],
        ["27", RS, "X1.19"],
        ["28", RS, "X1.20"],
        ["33", RS, "X1.17"],
        ["34", RS, "X1.18"],
        ["40b", RS, "X1.6"]
      ].map(([n, c, p]) => [`X40.${n}`, "A1", c, p]),
      ["K61", "X40.63", WS],
      ["K61", "X40.64", WS],
      ["K61", "X40.65", WS],
      ["X40.159", "K7", RT],
      ["X40.160", "K7", RT],
      ["X40.24", "X40.160", RT],
      ["X40.181", "K1000.1", WS],
      ["X40.182", "K1000.1", WS],
      // weitere Leitungen der FST (Foto): Notbetrieb-Monitor, Etagenbusse, Umrichterkabel, Hängekabel-Signale und Sicherheitskreis zum Fahrkorb ohne Netz in der Simulation
      ...[SW, WS, RT, VI].flatMap((c, i) => [["NBM", "A1", c, `X3.${i + 1}`], ["A1", "raus", c, `X5.${i + 1}`], ["A1", "raus", c, `X6.${i + 1}`]]),
      ["A1", "raus", GR, "X11"],
      ...[[3, WS], [4, GE], [5, HB], [6, SW], [7, RS], [8, WS], [9, WS], [13, BR], [15, BR], [16, GN], [17, RT], [18, VI], [19, RT], [20, GN], [21, GE]].map(([n, c]) => ["A1", "raus", c, `X30.${n}`]),
      // Notruf-Gateway: Alarmkontakt an PORT5 der FST (1.9 Öffner gegen GND -X24.15), Telefonleitung a/b über X17 und X30 der FST zur Sprechstelle
      ["B60", "A1", GE, "X1.9"],
      ["B60", "X24.15", GN, void 0, "GND.G1"],
      ["B60", "A1", WS, "X17.6"],
      ["B60", "A1", BR, "X17.7"],
      ["A1", "raus", FARBE$1.SK, "X32.6"]
    ];
    const A1NETZ = {
      "N.F4": [["X15.6", "X23.19"], ["X32.9", "raus"]],
      "N.K": [["X20.2", "K7"]],
      "SK.2": [["X15.3", "X100.3"], ["X19.3", "S21"], ["X32.5", "raus"]],
      "SK.3": [["X19.1", "S21"], ["X32.7", "raus"]],
      "SK.7": [["X32.8", "raus"], ["X19.2", "S21"]],
      "SK.9": [["X14.8", "X100.6"], ["X32.4", "raus"]],
      "SK.10": [["X19.4", "S21"], ["X15.5", "X100.14"], ["X15.5", "X100.16"]],
      "SK.13": [["X14.7", "X75.5"]],
      "SK.14": [["X32.3", "raus"]],
      "SK.15": [["X32.2", "raus"]],
      "SK.16": [["X14.4", "X100.28"], ["X32.1", "raus"]],
      "SK.17": [["X14.3", "X100.29"]],
      "SK.19": [["X14.2", "K90.1"]],
      "L.K1F": [["X20.5", "XO.5"]],
      "DC.G1": [["X1.1", "G1"]],
      "GND.G1": [["X1.2", "G1"], ["X4.2", "X76.2"]],
      "DC.X24": [["X4.1", "X76.1"]],
      "DC.X30": [["X30.1", "raus"], ["X30.22", "raus"]],
      "GND.X30": [["X30.11", "raus"], ["X30.12", "raus"]],
      "DC.G2": [["X21.16", "X25.1"], ["X17.2", "X25.1"], ["X30.10", "raus"]],
      "GND.G2": [["X17.3", "X25.6"]],
      "SIG.BUS": [["X30.2", "raus"], ["X30.14", "raus"]]
    };
    const A1NZ = /* @__PURE__ */ new Map();
    const imSchrank = (k2) => {
      var _a3;
      return KPOS.has(k2) || ((_a3 = world2.anker.get(k2)) == null ? void 0 : _a3[0].zone) === "cab";
    };
    const jobs = [], draehte = world2.schrank.draehte;
    const kNetz = (kk) => {
      const p = kPunkt(kk);
      return p !== void 0 ? SK_NETZ(p) : kk.netz;
    };
    const KL = /* @__PURE__ */ new Map(), eigen = new Set(NEBEN.flatMap(([a, b]) => [a, b]).filter((t2) => t2.startsWith("X40.")));
    for (const l of LEISTEN) for (const kk of l.k) {
      const n = kNetz(kk);
      if (!n || kk.art === "PE" && l.feld || eigen.has(`${l.id}.${kk.nr}`)) continue;
      let a = KL.get(n);
      if (!a) KL.set(n, a = []);
      a.push(`${l.id}.${kk.nr}`);
    }
    const FELD = LEISTEN.flatMap((l) => (l.feld ? l.k.filter((kk) => !kk.innen) : []).map((kk) => ({ key: `${l.id}.${kk.nr}`, l, kk, netz: kNetz(kk), ziel: kk.ziel ?? "raus" })));
    const GRP = /* @__PURE__ */ new Map(), wurzel = (k2) => {
      const g = GRP.get(k2);
      return g && g !== k2 ? wurzel(g) : k2;
    };
    for (const l of LEISTEN) for (const [a, b] of l.br ?? []) GRP.set(wurzel(`${l.id}.${b}`), wurzel(`${l.id}.${a}`));
    for (const n of NETZE.values()) {
      const fe = FELD.filter((f2) => f2.netz === n.id), gedeckt = new Set(fe.map((f2) => f2.ziel));
      const e = enden(n.id).filter((k2) => !gedeckt.has(k2)).map((k2) => n.id === "N.USV" && k2 === "X31" ? "X31.1" : k2), kl = KL.get(n.id) ?? [];
      let ks = [.../* @__PURE__ */ new Set([...e.filter(imSchrank).filter((k2) => !(LEISTE.has(k2) && (kl.some((t2) => t2.startsWith(k2 + ".")) || fe.some((f2) => f2.l.id === k2)))), ...kl])];
      if (ks.length && e.some((k2) => !imSchrank(k2)) && !gedeckt.has("raus")) ks.push("raus");
      const a1 = ks.includes("A1") ? A1NETZ[n.id] : void 0;
      if (a1) {
        if (a1.some(([, t2]) => t2 === "raus")) ks = ks.filter((k2) => k2 !== "X31");
        for (const [, t2] of a1) if (!ks.includes(t2)) ks.push(t2);
      }
      if (ks.length > 1) jobs.push({ id: n.id, c: /^L\d\.(F1|Q1|FU)$/.test(n.id) ? SW : farbe(n.id), r: quer(n.id, n.art), ks, plan: true, a1 });
    }
    const BUNT = [RS, WS, RS, VI, WS, RS, RT, RS, WS, VI];
    FELD.forEach((f2, i) => {
      var _a3;
      return jobs.push({
        id: f2.netz ?? `feld${i}`,
        ks: [f2.key, f2.ziel],
        plan: !!f2.netz,
        feld: true,
        c: f2.kk.c ?? (f2.kk.art === "PE" || ((_a3 = NETZE.get(f2.netz ?? "")) == null ? void 0 : _a3.art) === "PE" ? GY : /^X(31|100)$/.test(f2.l.id) ? SW : f2.kk.art === "N" ? HB : f2.kk.art === "L" ? f2.l.id === "X1" ? SW : FARBE$1.SK : /^X(40|O)$/.test(f2.l.id) ? SW : /^(DC|GND)\./.test(f2.netz ?? "") ? farbe(f2.netz) : BUNT[i % BUNT.length]),
        r: f2.kk.art === "S" ? R075 : f2.l.id === "X1" ? quer(f2.netz, "") : R15
      });
    });
    const nNetz = (a, b) => [a, b].filter((t2) => eigen.has(t2)).map((t2) => kNetz(klemme$1(t2).k)).find(Boolean);
    NEBEN.filter(([a, b]) => [a, b].every((k2) => k2 === "raus" || imSchrank(k2))).forEach(([a, b, c, pin, nn], i) => {
      const n = nn ?? nNetz(a, b);
      jobs.push({ id: n ?? `neben${i}`, c, r: pin === "X11" ? 32e-4 : R075, ks: [a, b], plan: !!n, pin });
    });
    const PINC = { "X32.7": SW, "X32.8": SW, "X32.9": SW, "X30.1": BR, "X30.10": BR, "X30.11": BR, "X30.12": BR, "X30.22": BR, "X30.2": GR, "X30.14": RS };
    for (const j of jobs) for (const k2 of j.ks) {
      let a = platz.get(k2);
      if (!a) platz.set(k2, a = []);
      a.push(j.id);
    }
    const ref = (k2) => k2 === "raus" ? v3(RX2, -MY, 0) : KPOS.has(k2) ? v3(KPOS.get(k2).x, KPOS.get(k2).y, 0) : k2 === "TUER" ? v3(-0.19, 0.1, 0) : world2.anker.get(k2)[0].obj.position;
    const belege = (t2, was) => {
      const b = world2.schrank.belegt;
      b.set(t2, [...b.get(t2) ?? [], was]);
    };
    const lang = (p) => p.reduce((l, v, i) => l + (i ? v.distanceTo(p[i - 1]) : 0), 0);
    const frac = (x) => x - Math.floor(x);
    const PLAN = { K1000: "X23.2", K61: "X24.5" };
    const daneben = (a, b) => !!PLAN[a] && b !== PLAN[a] && KPOS.has(b) && wurzel(b) === wurzel(PLAN[a]);
    jobs.forEach((job, ji) => {
      const P = job.ks.map(ref), ri = job.ks.indexOf("raus"), a1 = job.ks.indexOf("A1"), drin = [], kanten2 = [];
      const dist = (i, k2) => Math.abs(P[i].x - P[k2].x) + Math.abs(P[i].y - P[k2].y) + (daneben(job.ks[i], job.ks[k2]) || daneben(job.ks[k2], job.ks[i]) ? 1 : 0);
      const rein = (k2) => job.ks.forEach((t2, i) => {
        if (wurzel(t2) === wurzel(job.ks[k2]) && !drin.includes(i)) drin.push(i);
      });
      const fest = (job.a1 ?? []).map(([pin, t2]) => [a1, job.ks.indexOf(t2), pin]);
      kanten2.push(...fest);
      if (fest.length) {
        rein(a1);
        for (const [, k2] of fest) if (k2 !== ri) rein(k2);
      } else rein(ri === 0 ? 1 : 0);
      while (drin.length < P.length - (ri >= 0 ? 1 : 0)) {
        let best = [0, 0], bd = Infinity;
        const von = drin.filter((i) => !fest.length || i !== a1);
        for (const i of von.length ? von : drin) P.forEach((_, k2) => {
          const d = dist(i, k2);
          if (k2 !== ri && !drin.includes(k2) && d < bd) {
            bd = d;
            best = [i, k2];
          }
        });
        rein(best[1]);
        kanten2.push(best);
      }
      if (ri >= 0 && !fest.some(([, k2]) => k2 === ri)) {
        const t2 = job.ks.findIndex((k2) => KPOS.has(k2));
        kanten2.push([t2 >= 0 ? t2 : drin.reduce((m, i) => dist(i, ri) < dist(m, ri) ? i : m, drin[0]), ri]);
      }
      kanten2.forEach(([i, k2, kp], ei) => {
        const pin = job.ks[i] === "A1" || job.ks[k2] === "A1" ? kp ?? job.pin : void 0;
        const h = ji * 7 + ei * 3 + 1, p = { a: frac(h * 0.618034) * 2 - 1, b: frac(h * 0.4142136 + 0.3) };
        let pts = [], L = Infinity;
        for (const oa of ende(job.ks[i], job.id, job.feld, pin)) for (const ob of ende(job.ks[k2], job.id, job.feld, pin)) {
          const A = oa(p), B2 = ob(p), w = [...A.lead, ...netz(A.an, B2.an, p), ...B2.lead.reverse()], l = lang(w);
          if (l < L) {
            L = l;
            pts = w;
          }
        }
        pts = pts.filter((v, i2) => !i2 || v.distanceToSquared(pts[i2 - 1]) > 1e-6);
        if (job.plan) {
          let a = world2.schrank.adern.get(job.id);
          if (!a) world2.schrank.adern.set(job.id, a = []);
          a.push(pts);
        }
        for (const t2 of [job.ks[i], job.ks[k2]]) if (KPOS.has(t2)) belege(t2, job.feld ? "feld" : "innen");
        draehte.push({ netz: job.plan ? job.id : void 0, c: PINC[pin ?? ""] ?? job.c, r: job.r, pts, a: job.ks[i], b: job.ks[k2], art: job.feld ? "feld" : "ader", pin });
        if (pin) {
          const z = job.ks[i] === "A1" ? job.ks[k2] : job.ks[i];
          A1ZU.set(pin, [...A1ZU.get(pin) ?? [], z === "raus" ? "draußen (Kabeleinführung unten → Hängekabel/Schacht)" : z === "NBM" ? "Notbetrieb-Monitor im Tableau" : `-${z}`]);
          if (job.plan) A1NZ.set(pin, job.id);
        }
      });
    });
    for (const [a, b] of A1BR) {
      const P = A1PIN.get(a), Q = A1PIN.get(b), z = pcbZ + 5e-3, v = P.dir === "L", t2 = P.dir === "U" ? 1 : -1;
      const vor = (q2, d, zz) => v ? [q2.e + t2 * d, q2.y, zz] : [q2.x, q2.e + t2 * d, zz], A = vor(P, 7e-3, z + 5e-3), B2 = vor(Q, 7e-3, z + 5e-3);
      wire(a.startsWith("X1.") ? RT : FARBE$1.SK, R075, vor(P, -3e-3, z), vor(P, 3e-3, z + 1e-3), [(A[0] + B2[0]) / 2, (A[1] + B2[1]) / 2, z + 7e-3], vor(Q, 3e-3, z + 1e-3), vor(Q, -3e-3, z));
      for (const [k2, l] of [[a, b], [b, a]]) A1ZU.set(k2, [...A1ZU.get(k2) ?? [], `-A1 ${l} (Drahtbrücke)`]);
    }
    for (const [a, b, hoch] of [["X35.22", "X35.23"], ["X35.25", "X35.26"], ["X5.13", "X5.14"], ["X76.4", "X76.5"], ["X76.5", "X76.5a"], ["X76.4", "X76.5a", 1]]) {
      const A = KPOS.get(a), B2 = KPOS.get(b), quer2 = A.y === B2.y;
      Cyl(C.blue, (A.x + B2.x) / 2 + (quer2 ? 0 : 0.012), (A.y + B2.y) / 2 + (quer2 ? 0.017 + (hoch ? 7e-3 : 0) : 0), ZR + (quer2 ? 0.039 : 0.037), quer2 ? 25e-4 : 4e-3, 3e-3);
    }
    for (const l of LEISTEN) for (const kk of l.k) if (kk.leer) belege(`${l.id}.${kk.nr}`, "leer");
    for (const [t2, farb] of [["X76.4", 14257522], ["X76.5", 15260826], ["OHNE.1", WS], ["OHNE.2", HB]]) {
      const q2 = KPOS.get(t2);
      wire(farb, R075, [q2.x, q2.y - 0.016, ZR + 0.03], [q2.x, q2.y - 0.03, ZR + 0.034], [q2.x, q2.y - 0.055, PZ + 0.04]);
    }
    for (const [key2, q2] of A1PIN) {
      const zu = A1ZU.get(key2), g = A1SK[key2];
      if (!zu && !g) continue;
      const m = new THREE.Mesh(new THREE.BoxGeometry(q2.cw, q2.ch, 4e-3), new THREE.MeshBasicMaterial());
      m.position.set(q2.x, q2.y, pcbZ + 0.012);
      m.visible = false;
      cab.add(m);
      const [was, blatt] = A1TXT[key2] ?? ["frei", "Blatt 19–21"], ziel = zu ? `Ader zu ${zu.join(", ")}` : "Keine eigene Ader: auf der Platine mit dem Stecker -X32 verbunden";
      if (g) {
        const p = s.idx(g) + 1;
        world2.hit(m, { label: `-A1 ${key2}  ${was}`, point: p, info: () => ({ ...world2.pointInfo(p), titel: `-A1 ${key2} ${was} (${s.pointName(p)})`, zweck: `${ziel}. Messpunkt im Sicherheitskreis, COM an -X23.19 (N).`, blatt }) });
        continue;
      }
      const nz = A1NZ.get(key2), n = nz ? NETZE.get(nz) : void 0;
      if (nz) m.userData.netze = [nz];
      world2.hit(m, { label: `-A1 ${key2}  ${was}`, info: () => {
        const an = !!nz && liveNetze(s).has(nz);
        return {
          titel: `-A1 ${key2} ${was}`,
          zustand: !nz ? "Signal- oder Busleitung (nicht in der Simulation)" : (n == null ? void 0 : n.art) === "N" ? "Neutralleiter" : an ? "Spannung liegt an" : "spannungslos",
          blatt,
          spannung: !nz ? void 0 : !an ? "0 V" : (n == null ? void 0 : n.art) === "DC" || (n == null ? void 0 : n.art) === "GND" ? "24 V DC" : "230 V AC",
          zweck: `${ziel}.${n ? ` ${n.name}.` : ""}`
        };
      } });
    }
    const kammGeo = new THREE.BoxGeometry(1, 1, 4e-3);
    const kammLage = (obj, A, B2) => {
      const quer2 = Math.abs(A.x - B2.x) > Math.abs(A.y - B2.y), dx = quer2 ? 0 : -0.0115, dy = quer2 ? -0.0115 : 0;
      obj.position.set((A.x + B2.x) / 2 + dx, (A.y + B2.y) / 2 + dy, ZR + 0.037);
      obj.scale.set(quer2 ? Math.abs(A.x - B2.x) + 4e-3 : 35e-4, quer2 ? 35e-4 : Math.abs(A.y - B2.y) + 4e-3, 1);
      return [v3(A.x + dx, A.y + dy, ZR + 0.039), v3(B2.x + dx, B2.y + dy, ZR + 0.039)];
    };
    for (const l of LEISTEN) for (const [a, b] of l.br ?? []) {
      belege(`${l.id}.${a}`, "bruecke");
      belege(`${l.id}.${b}`, "bruecke");
      const A = KPOS.get(`${l.id}.${a}`), Bk = KPOS.get(`${l.id}.${b}`), kk = l.k.find((x) => x.nr === a), n = kNetz(kk), z = ZR + 0.035;
      let pts;
      if (l.kamm) {
        const obj = new THREE.Mesh(kammGeo, C.red);
        obj.userData.noHit = true;
        obj.raycast = () => {
        };
        cab.add(obj);
        pts = kammLage(obj, A, Bk);
        draehte.push({ netz: n, c: 12591642, r: 0, pts, a: `${l.id}.${a}`, b: `${l.id}.${b}`, art: "kamm", obj });
      } else {
        const x = A.x + (A.w / 2 - 7e-3), dy = Math.abs(A.y - Bk.y), my2 = (A.y + Bk.y) / 2;
        pts = [v3(x, A.y, z - 3e-3), v3(x + 2e-3, A.y, z + 4e-3), v3(x + (6e-3 + dy * 0.7), my2, z + 0.012), v3(x + 2e-3, Bk.y, z + 4e-3), v3(x, Bk.y, z - 3e-3)];
        draehte.push({ netz: n, c: kk.art === "PE" ? GY : kk.art === "N" ? HB : FARBE$1.SK, r: R15, pts, a: `${l.id}.${a}`, b: `${l.id}.${b}`, art: "bruecke" });
      }
      if (n) {
        let ad2 = world2.schrank.adern.get(n);
        if (!ad2) world2.schrank.adern.set(n, ad2 = []);
        ad2.push(pts);
      }
    }
    const lead = (k2, nah) => {
      const kp = KPOS.get(k2), o = geraet({ x: kp.x, y: kp.y, z: ZR + 0.0175, w: kp.w, h: kp.h, d: 0.035 }, 0, 1).map((f2) => f2({ a: 0, b: 0.5 }).lead);
      return o.reduce((m, l) => l[1].distanceTo(nah) < m[1].distanceTo(nah) ? l : m);
    };
    const endeForm = (p, orig, e) => {
      const neu = e.an !== orig, rest = p.slice(1), [L0, L1] = neu ? lead(e.an, p[1]) : p, bogen = neu ? [L1.clone().lerp(p[1], 0.5).add(v3(0, -6e-3, 0.025))] : [];
      if (e.steckt) return neu ? [L0, L1, ...bogen, ...rest] : p;
      const d = L1.clone().sub(L0).normalize();
      return [L1.clone().addScaledVector(d, 0.012).add(v3(0, -0.026, 0.016)), L1.clone().addScaledVector(d, 7e-3).add(v3(0, -8e-3, 0.01)), ...bogen, ...rest];
    };
    const form = (d) => {
      let p = d.pts;
      if (d.ea) p = endeForm(p, d.a, d.ea);
      if (d.eb) p = endeForm([...p].reverse(), d.b, d.eb).reverse();
      return p;
    };
    const gyD = new THREE.MeshStandardMaterial({ roughness: 0.5, map: tex(4, 8, (g) => {
      g.fillStyle = "#3a9a3a";
      g.fillRect(0, 0, 4, 8);
      g.fillStyle = "#f0d01e";
      g.fillRect(0, 0, 4, 3);
    }, 1) });
    const dMesh = /* @__PURE__ */ new Map(), huelsen = new THREE.Mesh(new THREE.BufferGeometry(), C.silver), oben = new THREE.Vector3(0, 1, 0);
    for (const m of [huelsen]) {
      m.userData.noHit = true;
      m.raycast = () => {
      };
      cab.add(m);
    }
    world2.schrank.neu = (ds) => {
      var _a3, _b2, _c, _d2;
      for (const c of new Set(ds.filter((d) => d.art !== "kamm").map((d) => d.c))) {
        let m = dMesh.get(c);
        if (!m) {
          dMesh.set(c, m = new THREE.Mesh(new THREE.BufferGeometry(), c === GY ? gyD : std$3(c, 0.5)));
          m.userData.noHit = true;
          m.raycast = () => {
          };
          cab.add(m);
        }
        m.geometry.dispose();
        m.geometry = mergeGeometries(draehte.filter((d) => d.c === c && d.art !== "kamm").map((d) => rohr2(rund2(form(d)), d.r)));
      }
      for (const d of ds) if (d.obj) {
        const A = KPOS.get(((_a3 = d.ea) == null ? void 0 : _a3.an) ?? d.a), B2 = KPOS.get(((_b2 = d.eb) == null ? void 0 : _b2.an) ?? d.b);
        d.obj.visible = (((_c = d.ea) == null ? void 0 : _c.steckt) ?? true) && (((_d2 = d.eb) == null ? void 0 : _d2.steckt) ?? true);
        kammLage(d.obj, A, B2);
      }
      const hs = [];
      for (const d of draehte) for (const [e, i] of [[d.ea, 0], [d.eb, -1]]) if (e && !e.steckt && d.art !== "kamm") {
        const p = form(d), t2 = p.at(i), n = p.at(i === 0 ? 1 : -2), dir = t2.clone().sub(n).normalize();
        hs.push(new THREE.CylinderGeometry(d.r * 1.2, d.r * 1.2, 7e-3, 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(oben, dir)).translate(t2.x, t2.y, t2.z));
      }
      huelsen.geometry.dispose();
      huelsen.geometry = hs.length ? mergeGeometries(hs) : new THREE.BufferGeometry();
    };
    world2.schrank.neu(draehte);
    const WX = -0.236, WZ = -0.08, UB = -0.015 - MY, OB = 2.031 - MY;
    S2(C.duct, WX, OB / 2 + (-0.03 - MY) / 2 + 0.015, WZ, 0.06, OB + 0.03 + MY + 0.03, 0.07);
    S2(C.duct, (WX + 0.03) / 2, OB, WZ, 0.03 - WX + 0.06, 0.06, 0.07);
    world2.schrank.raus = [v3(RX2, -0.01 - MY, PZ + 0.035), v3(RX2 - 0.03, UB, PZ + 0.03), v3(WX, UB, WZ), v3(WX, OB, WZ), v3(0, OB, WZ), v3(0, 2.1 - MY, WZ), v3(0, 2.1 - MY, -0.14)];
    for (const [i, [c, r]] of [[GR, 7e-3], [SW, 5e-3], [WS, 5e-3]].entries()) wire(c, r, ...world2.schrank.raus.slice(0, 3).map((v) => [v.x + (i - 1) * 0.013, v.y, v.z + (i - 1) * 0.013]));
  }
  const LED_AN = new THREE.Color(5111664), LED_AUS = new THREE.Color(2050602);
  const ledMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(3e-3, 3e-3, 1e-3), new THREE.MeshBasicMaterial(), lampen2.length);
  lampen2.forEach(([x, y, z], i) => {
    ledMesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, y, z));
    ledMesh.setColorAt(i, LED_AUS);
  });
  ledMesh.userData.noHit = true;
  cab.add(ledMesh);
  const still2 = (o) => {
    o.userData.noHit = true;
    o.raycast = () => {
    };
    cab.add(o);
  };
  for (const [m, gs] of buckets) still2(new THREE.Mesh(mergeGeometries(gs), m));
  const gyMat = new THREE.MeshStandardMaterial({ roughness: 0.5, map: tex(4, 8, (g) => {
    g.fillStyle = "#3a9a3a";
    g.fillRect(0, 0, 4, 8);
    g.fillStyle = "#f0d01e";
    g.fillRect(0, 0, 4, 3);
  }, 1) });
  for (const [c, gs] of wireGeo) still2(new THREE.Mesh(mergeGeometries(gs), c === GY ? gyMat : std$3(c, 0.5)));
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std$3(16777215, 0.6), inst.length);
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  inst.forEach((b, i) => {
    im.setMatrixAt(i, mtx.compose(new THREE.Vector3(b.x, b.y, b.z), q, new THREE.Vector3(b.w, b.h, b.d)));
    im.setColorAt(i, col.setHex(b.c));
  });
  im.userData.noHit = true;
  im.raycast = () => {
  };
  cab.add(im);
  atlasTex.needsUpdate = true;
  drawMon(0);
  let monT = -1;
  return {
    fstCanvas: fstC,
    fstTex,
    update(t2) {
      q1H.rotation.z = s.q1 ? 0 : Math.PI / 2;
      f21.tog.position.y = by + (s.f21 ? 5e-3 : -5e-3);
      f41.tog.position.y = by + (s.glied("F4.1").closed ? 5e-3 : -5e-3);
      for (const [m, y, on] of togs) m.position.y = y + (on() ? 5e-3 : -5e-3);
      for (const [m, an] of anzeigen) m.material = an() ? SA_EIN : SA_AUS;
      s140btn.position.z = ZR + 0.0701 - (s.s140 ? 2e-3 : 0);
      s141btn.position.z = ZR + 0.0701 - (s.s141 ? 2e-3 : 0);
      const sz = s.schuetze();
      lampen2.forEach(([, , , an], i) => ledMesh.setColorAt(i, an() ? LED_AN : LED_AUS));
      ledMesh.instanceColor.needsUpdate = true;
      for (const [id, c] of schuetz2) {
        const an = !!sz[id];
        c.mat.color.setHex(an ? 2277450 : 13901856);
        c.mat.emissive.setHex(an ? 2277450 : 13901856);
        c.ind.position.y = c.y + (an ? -2e-3 : 2e-3);
      }
      s21K.rotation.z = !s.s21 || !s.held ? 0 : s.held === "down" ? Math.PI / 4 : -Math.PI / 4;
      coverMat.opacity = world2.brille ? 0.14 : 1;
      coverMat.depthWrite = !world2.brille;
      for (const c of covers) c.userData.noHit = world2.brille;
      lamp.intensity = s.f21 ? LAMP : 0;
      tubeMat.emissiveIntensity = s.f21 ? 1.6 : 0;
      if (t2 - monT > (Math.abs(s.v) > 0.01 ? 0.08 : 0.2)) {
        monT = t2;
        drawMon(t2);
      }
      drawUsv(t2);
      gsmUpdate(t2);
    }
  };
}
const VMAX$1 = 1.15;
const std$2 = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const M$3 = {
  yellow: std$2(15909376),
  galv: std$2(11120048, 0.45, 0.8),
  black: std$2(1381653, 0.6),
  klinke: std$2(10107676, 0.5),
  grey: std$2(9343382),
  brass: std$2(13280332, 0.35, 0.8),
  rubber: std$2(2236962, 0.9),
  feder: std$2(1907997, 0.35, 0.6),
  blue: std$2(2051724),
  dark: std$2(3816512, 0.7)
};
function box(p, m, x, y, z, w, h, d) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
function cyl(p, m, x, y, z, r, len, axis = "y", seg2 = 16) {
  const g = new THREE.CylinderGeometry(r, r, len, seg2);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  else if (axis === "z") g.rotateX(Math.PI / 2);
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
const group = (p, x, y, z) => {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
};
function feder$1(p, r, wire, turns, x, y, z) {
  const pts = [];
  for (let i = 0; i <= turns * 14; i++) {
    const a = i / 14 * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, i / (turns * 14), Math.sin(a) * r));
  }
  const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 14, wire, 5, false), M$3.feder);
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
function stab(p, m, r) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8), m);
  p.add(o);
  return o;
}
const Y$2 = new THREE.Vector3(0, 1, 0);
function spanne(o, a, b) {
  const d = b.clone().sub(a), l = d.length();
  o.position.copy(a).add(b).multiplyScalar(0.5);
  o.scale.set(1, Math.max(l, 1e-4), 1);
  o.quaternion.setFromUnitVectors(Y$2, d.normalize());
}
function buildMechanik(w, m) {
  const s = w.sim, sc = w.scene, car = w.car, rad = Math.PI / 180;
  const info = (titel, zweck, zustand, blatt) => () => ({ titel, zustand: zustand(), zweck, blatt });
  const s31 = () => s.glied("S3.1").closed;
  const gb2 = w.gliedObj["S3.1"];
  const G2 = group(sc, m.GB_X, m.GB_Y, m.GB_Z);
  G2.scale.x = -1;
  const sheave = group(G2, 0, 0, 0);
  const dreh = (pts) => new THREE.LatheGeometry(pts.map(([r, x]) => new THREE.Vector2(r, x)), 56).rotateZ(-Math.PI / 2);
  const kreis = (r, a2) => new THREE.Vector2(-r * Math.cos(a2), r * Math.sin(a2));
  const platte = (sh, dicke) => new THREE.ExtrudeGeometry(sh, { depth: dicke, bevelEnabled: false, curveSegments: 24 }).rotateY(Math.PI / 2);
  gb2.geometry.dispose();
  gb2.geometry = dreh([[0.012, -0.022], [0.03, -0.022], [0.03, -6e-3], [0.086, -5e-3], [0.086, 5e-3], [0.03, 6e-3], [0.03, 0.022], [0.012, 0.022], [0.012, -0.022]]);
  sheave.add(gb2);
  gb2.position.set(0, 0, 0);
  gb2.rotation.set(0, 0, 0);
  sheave.add(new THREE.Mesh(dreh([[0.084, -0.014], [0.104, -0.014], [0.104, -6e-3], [0.0965, -25e-4], [0.0965, 25e-4], [0.104, 6e-3], [0.104, 0.014], [0.084, 0.014], [0.084, -0.014]]), M$3.yellow));
  w.label(sheave, ["R 200"], 0.0145, 0.094, 0, 0.026, 8e-3, Math.PI / 2, "#f2c200", "#151515", 34).scale.x = -1;
  for (let i = 0; i < 6; i++) {
    const a2 = i * 60 * rad;
    cyl(sheave, M$3.galv, 0.023, Math.sin(a2) * 0.021, Math.cos(a2) * 0.021, 28e-4, 4e-3, "x", 6);
  }
  const zahn = new THREE.Shape(), Z2 = 12;
  for (let i = 0; i < Z2; i++) {
    const a2 = i / Z2 * Math.PI * 2, st2 = Math.PI * 2 / Z2;
    const p = [kreis(0.072, a2), kreis(0.082, a2 + st2 * 0.86), kreis(0.072, a2 + st2 * 0.87)];
    p.forEach((q, j) => i || j ? zahn.lineTo(q.x, q.y) : zahn.moveTo(q.x, q.y));
  }
  zahn.holes.push(new THREE.Path().absarc(0, 0, 0.064, 0, Math.PI * 2, true));
  const kranz = new THREE.Mesh(platte(zahn, 5e-3), std$2(7040884, 0.4, 0.7));
  kranz.position.x = 55e-4;
  sheave.add(kranz);
  const fw = [[50, 130], [230, 310]].map(([a0, a1]) => {
    const sh = new THREE.Shape(), n = 12, A0 = a0 * rad, A1 = a1 * rad;
    for (let i = 0; i <= n; i++) {
      const q = kreis(0.058, A0 + (A1 - A0) * i / n);
      i ? sh.lineTo(q.x, q.y) : sh.moveTo(q.x, q.y);
    }
    for (let i = n; i >= 0; i--) {
      const q = kreis(0.043, A0 + (A1 - A0) * i / n);
      sh.lineTo(q.x, q.y);
    }
    const pv = new THREE.Vector3(6e-3, 0.0505 * Math.sin(A1), 0.0505 * Math.cos(A1)), fe = new THREE.Vector3(0.02, 0.0505 * Math.sin(A0), 0.0505 * Math.cos(A0)).sub(pv);
    const p = group(sheave, pv.x, pv.y, pv.z), g = platte(sh, 8e-3).translate(0, -pv.y, -pv.z);
    p.add(new THREE.Mesh(g, M$3.klinke));
    cyl(p, M$3.galv, 6e-3, 0, 0, 42e-4, 0.012, "x", 10);
    cyl(p, M$3.galv, 0.0125, 0, 0, 6e-3, 2e-3, "x", 6);
    cyl(p, M$3.galv, (fe.x + 8e-3) / 2 + 2e-3, fe.y, fe.z, 25e-4, fe.x - 4e-3, "x", 8);
    return { p, fe };
  });
  const fwFeder = stab(sheave, M$3.feder, 28e-4);
  const bock = new THREE.Shape();
  [[0.13, -0.118], [0.13, -0.07], [0.042, 0.05], [-0.042, 0.05], [-0.13, -0.07], [-0.13, -0.118]].forEach(([zz, y], i) => i ? bock.lineTo(-zz, y) : bock.moveTo(-zz, y));
  bock.holes.push(new THREE.Path().absarc(0, 0, 95e-4, 0, Math.PI * 2, true));
  for (const x of [0.03, -0.036]) {
    const b = new THREE.Mesh(platte(bock, 6e-3), M$3.dark);
    b.position.x = x;
    G2.add(b);
  }
  cyl(G2, M$3.galv, 0, 0, 0, 92e-4, 0.1, "x");
  box(G2, M$3.black, 0, -0.1215, 0, 0.11, 7e-3, 0.3);
  for (const x of [-0.042, 0.042]) for (const zz of [-0.13, 0.13]) {
    cyl(G2, M$3.galv, x, -0.117, zz, 0.011, 2e-3, "y", 16);
    cyl(G2, M$3.galv, x, -0.113, zz, 85e-4, 7e-3, "y", 6);
  }
  box(G2, M$3.blue, -0.02, -0.155, 0, 0.12, 0.06, 0.34);
  const bogen = new THREE.Mesh(new THREE.TorusGeometry(0.1, 3e-3, 6, 40, Math.PI), std$2(9080208, 0.5, 0.6));
  bogen.rotation.y = Math.PI / 2;
  G2.add(bogen);
  box(G2, M$3.galv, 0.046, -0.0315, 0, 2e-3, 0.087, 0.272);
  for (const zz of [-0.135, 0.135]) box(G2, M$3.galv, 3e-3, -0.0315, zz, 0.086, 0.087, 2e-3);
  cyl(G2, M$3.galv, 0.046, 0, 0, 0.021, 2e-3, "x", 24);
  for (const zz of [-0.022, 0.022]) cyl(G2, M$3.dark, 0.0472, -0.042, zz, 55e-4, 8e-4, "x", 16);
  for (const zz of [-0.036, 0.036]) {
    cyl(G2, M$3.galv, 0.0478, 3e-3, zz, 6e-3, 16e-4, "x", 12);
    cyl(G2, M$3.galv, 0.0502, 3e-3, zz, 45e-4, 4e-3, "x", 6);
  }
  cyl(G2, M$3.galv, 0.048, 0, 0, 0.012, 2e-3, "x", 20);
  cyl(G2, M$3.galv, 0.0525, 0, 0, 9e-3, 7e-3, "x", 6);
  const rolle2 = cyl(G2, M$3.grey, 0.042, -0.096, 0.075, 0.019, 0.016, "x", 24);
  cyl(rolle2, M$3.dark, 85e-4, 0, 0, 8e-3, 2e-3, "x", 16);
  cyl(rolle2, M$3.galv, 0.01, 0, 0, 4e-3, 3e-3, "x", 6);
  for (const zz of [-0.105, 0, 0.11]) {
    cyl(G2, M$3.galv, 0.0372, -0.108, zz, 7e-3, 16e-4, "x", 12);
    cyl(G2, M$3.galv, 0.0398, -0.108, zz, 55e-4, 4e-3, "x", 6);
  }
  const rueck = group(G2, 0, 0, 0);
  {
    const a2 = [[0.117, -0.01], [0.119, 0.05], [0.075, 0.105], [0, 0.123], [-0.075, 0.105], [-0.119, 0.05], [-0.117, -0.01]];
    for (let i = 1; i < a2.length; i++) {
      const [z02, y0] = a2[i - 1], [z1, y1] = a2[i], b = box(rueck, M$3.black, 0, (y0 + y1) / 2, (z02 + z1) / 2, 0.034, 3e-3, Math.hypot(z1 - z02, y1 - y0) + 2e-3);
      b.rotation.x = -Math.atan2(y1 - y0, z1 - z02);
    }
  }
  const nocken = group(sheave, 0, 0, 0);
  for (let i = 0; i < 8; i++) {
    const a2 = i * Math.PI / 4, b = box(nocken, M$3.yellow, -0.0185, Math.sin(a2) * 0.088, Math.cos(a2) * 0.088, 0.011, 0.024, 0.036);
    b.rotation.x = -a2 + 0.25;
  }
  verschmelzen(nocken);
  const arm = std$2(7215644, 0.5);
  box(rueck, arm, -0.028, -0.06, 0.05, 7e-3, 0.022, 0.08).rotation.x = 0.35;
  box(rueck, arm, -0.028, -0.084, 0.012, 7e-3, 0.034, 0.014);
  box(rueck, M$3.dark, -0.045, -0.035, 0.075, 4e-3, 0.13, 0.09);
  for (const y of [-0.08, -0.06, 0.012]) for (const zz of [0.045, 0.1]) cyl(rueck, M$3.black, -0.0473, y, zz, 4e-3, 8e-4, "x", 8);
  verschmelzen(rueck);
  const kl = group(G2, 0.012, -0.09, -0.058);
  box(kl, M$3.klinke, 0, 5e-3, 0.026, 8e-3, 0.012, 0.052).rotation.x = -0.12;
  box(kl, M$3.klinke, 0, 0.011, 0.05, 8e-3, 0.01, 0.01);
  cyl(kl, M$3.galv, 0, 0, 0, 5e-3, 0.02, "x", 10);
  const y101 = group(G2, 0.02, -0.03, -0.168);
  box(y101, M$3.galv, 0, 0, 0, 0.036, 0.04, 0.036);
  cyl(y101, M$3.galv, 0, 0.026, 0, 5e-3, 0.014, "y", 10);
  cyl(y101, M$3.galv, 0, 0.025, 0, 9e-3, 6e-3, "y", 6);
  box(y101, M$3.black, 0, 2e-3, -0.031, 0.028, 0.03, 0.026);
  box(y101, M$3.black, 0, 2e-3, -0.05, 0.016, 0.016, 0.012);
  box(y101, M$3.galv, 0, 0, 0.026, 0.03, 0.02, 0.016);
  const stoessel = cyl(G2, M$3.galv, 0.02, -0.062, -0.168, 9e-3, 0.022, "y", 12);
  box(G2, M$3.dark, 0.02, -0.077, -0.16, 0.03, 3e-3, 0.04);
  box(G2, M$3.dark, 0.02, -0.068, -0.141, 0.03, 0.02, 3e-3);
  cyl(G2, M$3.galv, 0.02, -0.0755, -0.152, 55e-4, 4e-3, "y", 6);
  G2.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.02, -0.028, -0.222), new THREE.Vector3(0.02, -0.04, -0.232), new THREE.Vector3(-0.04, -0.11, -0.2), new THREE.Vector3(-0.32, -0.14, -0.18)]), 16, 35e-4, 6), M$3.grey));
  const s31Box = box(G2, M$3.black, 0.02, -0.03, 0.168, 0.034, 0.056, 0.032);
  box(s31Box, M$3.dark, 0.0172, 0.016, 0, 1e-3, 2e-3, 0.03);
  w.label(s31Box, ["S3.1"], 0.0175, -6e-3, 0, 0.02, 9e-3, Math.PI / 2, "#f4f4f4", "#111", 30).scale.x = -1;
  box(G2, M$3.galv, 0.02, -0.03, 0.146, 0.026, 0.03, 0.014);
  cyl(G2, std$2(15658730, 0.5), 0.02, 5e-3, 0.177, 65e-4, 0.014, "y", 12);
  G2.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.02, 0.01, 0.177), new THREE.Vector3(0.012, 0.045, 0.182), new THREE.Vector3(-0.02, 0.05, 0.195), new THREE.Vector3(-0.045, -0.02, 0.2), new THREE.Vector3(-0.07, -0.13, 0.185), new THREE.Vector3(-0.32, -0.14, 0.16)]), 16, 32e-4, 6), M$3.grey));
  const s31Stift = cyl(G2, M$3.klinke, 0.02, 8e-3, 0.159, 4e-3, 0.016);
  const s31Feder = feder$1(G2, 65e-4, 11e-4, 4, 0.02, -5e-3, 0.159);
  w.hit(G2, { label: "Geschwindigkeitsbegrenzer (Scheibe, Fliehgewichte, Klinke)", info: () => ({
    ...w.gliedInfo("S3.1"),
    zustand: `${s31() ? "S3.1 GESCHLOSSEN" : "S3.1 OFFEN, Klinke greift"} · v = ${Math.abs(s.v).toFixed(2)} m/s (löst bei ${VMAX$1} m/s aus)${s.y101T > 0 ? " · Y101 zieht" : ""}`,
    zweck: "Die Scheibe (Ø 200) läuft mit dem Begrenzerseil. Je schneller, desto weiter schwenken die Fliehgewichte gegen ihre Feder aus. Bei Übergeschwindigkeit öffnet erst S3.1, dann greift die rotbraune Klinke in die Sperrzähne am Kranz, die Scheibe blockiert und das Seil zieht den Fanghebel an der Kabine. Y101 löst das für die Fangprobe elektrisch aus."
  }) });
  w.hit(y101, { label: "Y101 Fernauslösemagnet am Begrenzer", info: info("Y101 Fernauslösemagnet", "Zieht über S101 im Schrank an und drückt die Klinke in die Sperrzähne (Fangprobe ohne Übergeschwindigkeit).", () => s.y101T > 0 ? "zieht an" : "stromlos, Stößel eingefahren", "Blatt 14") });
  w.hit(s31Box, { label: "S3.1 Begrenzerschalter", info: () => w.gliedInfo("S3.1") });
  w.anker.set("S3.1", [{ obj: s31Box, zone: "schacht" }]);
  s31Box.userData.anker = "S3.1";
  const teile = [], braun = std$2(3877408, 0.45, 0.4), weiss = std$2(15658730, 0.5), litze = std$2(5592405, 0.5, 0.7), sensor = std$2(9076072, 0.7);
  const aufh = (H, orte, federn2, sockel, name2, zweck) => {
    orte.forEach(([x, z], k2) => {
      const keil = new THREE.Mesh(new THREE.CylinderGeometry(0.0135, 7e-3, 0.1, 4).rotateY(Math.PI / 4), M$3.galv);
      keil.position.set(x, sockel + 0.015, z);
      H.add(keil);
      cyl(H, M$3.black, x, sockel + 0.05, z, 4e-3, 0.024, "x", 8);
      cyl(H, M$3.galv, x, (sockel + 0.14) / 2, z, 4e-3, 0.14 - sockel);
      cyl(H, litze, x + 6e-3, sockel - 0.085, z, 28e-4, 0.1);
      const yk = sockel - 0.07 - k2 % 3 * 0.018;
      box(H, M$3.brass, x + 3e-3, yk, z, 0.018, 0.012, 0.011);
      cyl(H, M$3.black, x + 3e-3, yk - 0.022, z, 65e-4, 0.014, "y", 8);
      box(H, weiss, x + 3e-3, sockel - 0.128, z, 0.014, 4e-3, 9e-3);
      if (federn2) {
        const f2 = feder$1(H, 0.0185, 42e-4, 11, x, 0, z);
        f2.material = braun;
        cyl(H, M$3.galv, x, 2e-3, z, 0.022, 4e-3);
        const top = group(H, x, 0.1, z);
        cyl(top, M$3.galv, 0, 0, 0, 0.022, 5e-3);
        for (const y of [7e-3, 0.015]) cyl(top, M$3.galv, 0, y, 0, 9e-3, 7e-3, "y", 6);
        cyl(top, M$3.galv, 0, 0.016, 0, 5e-3, 0.034);
        cyl(top, M$3.galv, 0, 0.027, 0, 13e-4, 0.024, "x", 6);
        teile.push({ f: f2, top, k: k2 });
      } else {
        for (const y of [0.034, 0.043]) cyl(H, M$3.galv, x, y, z, 9e-3, 7e-3, "y", 6);
        const ys = sockel - 0.19 - k2 % 2 * 0.05;
        box(H, sensor, x - 0.0155, ys, z, 0.022, 0.13, 0.024);
        box(H, M$3.galv, x - 0.012, ys + 0.03, z, 0.034, 0.014, 0.0245);
        box(H, weiss, x - 0.0268, ys - 0.025, z, 4e-4, 0.05, 0.016);
        cyl(H, M$3.grey, x - 0.02, ys + 0.1, z, 2e-3, 0.08);
      }
    });
    const ring = [];
    for (let i = 0; i < 24; i++) {
      const b = i / 24 * Math.PI * 2;
      ring.push(new THREE.Vector3(Math.cos(b) * 0.055, sockel + 0.02 + Math.sin(b) * 4e-3, Math.sin(b) * 0.09));
    }
    H.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring, true), 48, 11e-4, 5, true), M$3.galv));
    if (!federn2) {
      ring.length = 0;
      for (const [x, z] of orte) ring.push(new THREE.Vector3(x + 4e-3, 0.13, z));
      H.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring), 24, 9e-4, 4), std$2(12088122, 0.4, 0.7)));
      box(H, M$3.blue, 0, sockel - 0.35, 0, 0.06, 8e-3, 0.23);
      box(H, std$2(12819043, 0.8), 0, sockel - 0.325, 0, 0.052, 0.042, 0.18);
      for (const z of [-0.103, 0.103]) cyl(H, M$3.galv, 0, sockel - 0.342, z, 9e-3, 0.01, "y", 6);
    }
    for (const t2 of federn2 ? teile : []) {
      t2.f.userData.einzeln = true;
      t2.top.traverse((o) => {
        o.userData.einzeln = true;
      });
    }
    verschmelzen(H);
    w.hit(H, { label: name2, info: () => ({ titel: `${name2} (2:1-Festpunkt)`, zustand: `≈ ${(kraft(federn2) / 1e3).toFixed(2)} kN je Seil`, zweck }) });
  };
  aufh(
    group(sc, m.CW_X, m.TOP - 0.44, m.FIX_Z),
    FEDERN,
    true,
    m.FIX_Y - (m.TOP - 0.44) + 0.035,
    "Seilaufhängung Gegengewichtsseite (7 Federn auf dem Träger)",
    "Jedes der 7 Seile endet in einem Keilschloss. Die Druckfedern gleichen die Seilkräfte aus, die Drahtschlaufe sichert die Schlösser gegen Verdrehen."
  );
  aufh(
    group(sc, m.ROPE_L, m.TOP - 0.28, m.CAR_Z),
    FEDERN.map((_, k2) => [k2 % 2 * 0.03 - 0.015, 0.075 - 0.025 * k2]),
    false,
    -0.145,
    "Seilaufhängung Kabinenseite (Lastsensoren)",
    "Jedes der 7 Seile endet in einem Keilschloss. Unter jedem sitzt ein Lastsensor, der die Seilkraft für die Überlastmessung meldet."
  );
  const lm = group(sc, SX0, m.TOP - 0.86, 0.35), grau = std$2(13948627, 0.6), glas = new THREE.MeshStandardMaterial({ color: 2764852, roughness: 0.1, transparent: true, opacity: 0.35 });
  box(lm, grau, 0.035, 0, 0, 0.07, 0.245, 0.21);
  box(lm, grau, 0.0925, 0.105, 0, 0.045, 0.035, 0.21);
  box(lm, grau, 0.0925, -0.105, 0, 0.045, 0.035, 0.21);
  for (const z of [-0.0975, 0.0975]) box(lm, grau, 0.0925, 0, z, 0.045, 0.175, 0.015);
  box(lm, M$3.dark, 0.0705, 0, 0, 1e-3, 0.175, 0.18);
  box(lm, weiss, 0.085, 0, 0, 0.03, 0.09, 0.105);
  box(lm, std$2(1848456, 0.5), 0.1005, 0.012, 0, 1e-3, 0.05, 0.1);
  const rot = new THREE.MeshStandardMaterial({ color: 3804170, emissive: 16722448, emissiveIntensity: 1.6 });
  box(lm, rot, 0.1012, 0.018, 0.025, 5e-4, 3e-3, 0.012);
  for (const y of [0.028, 0.014, 0]) cyl(lm, std$2(5903376, 0.4), 0.1012, y, -0.03, 2e-3, 1e-3, "x", 8);
  for (const z of [-0.025, 0, 0.025]) box(lm, M$3.black, 0.1012, -0.024, z, 2e-3, 8e-3, 0.012);
  for (const y of [-0.05, 0.05]) box(lm, std$2(3050319, 0.5), 0.08, y, 0, 0.018, 0.012, 0.1);
  for (let i = 0; i < 5; i++) cyl(lm, M$3.grey, 0.03, 0.18, -0.06 + i * 0.03, 35e-4, 0.12);
  verschmelzen(lm);
  box(lm, glas, 0.113, 0, 0, 3e-3, 0.17, 0.175).userData.noHit = true;
  w.label(lm, ["Lastmessung", "Alarm 1  2  3"], 0.1012, -0.036, 0, 0.09, 0.013, Math.PI / 2, "#eeeeea", "#111", 26).userData.noHit = true;
  w.hit(lm, { label: "Auswertegerät Lastmessung", info: () => ({
    titel: "Lastmessung, Auswertegerät im Schachtkopf",
    zustand: s.on() ? `Last ${Math.round(675 * s.last)} kg (${Math.round(100 * s.last)} %)` : "ohne Spannung",
    spannung: "24 V DC aus der FST (Klemme X76)",
    zweck: "Rechnet die Kräfte der sieben Seilsensoren zur Last im Fahrkorb zusammen und meldet Überlast und Volllast an die FST.",
    blatt: "Blatt 20"
  }) });
  const lmP = w.punkt(lm, 0.1, 0, 0);
  w.anker.set("B24", [{ obj: lmP, zone: "schacht" }]);
  lmP.userData.anker = "B24";
  let a = 0, vAlt = s.v;
  const kraft = (ggw2) => (ggw2 ? (600 + 337.5) * (9.81 - a) : (600 + 675 * s.last) * (9.81 + a)) / 14;
  const fx = m.x1 + 0.105, fy = -0.3, z0 = 0.05, zs = m.GB_Z - 0.1 - z0, xs = m.GB_X - fx;
  const sync = new THREE.Group();
  sync.position.set(m.CX, fy, z0);
  car.add(sync);
  box(sync, M$3.blue, (fx - m.CX - 0.72) / 2, 0, 0, fx - m.CX + 0.72, 0.028, 0.028);
  const hebel = group(car, fx, fy, z0);
  box(hebel, M$3.galv, 0, 0, 0.12, 8e-3, 0.05, 0.27);
  for (const z of [0.06, 0.2]) cyl(hebel, M$3.dark, 45e-4, 0, z, 0.01, 2e-3, "x", 12);
  cyl(hebel, M$3.galv, 0, 0, 0, 0.03, 0.02, "x");
  cyl(hebel, M$3.galv, 0.014, 0, 0, 0.012, 0.012, "x", 6);
  box(hebel, M$3.galv, -6e-3, 0, zs, 6e-3, 0.22, 0.04);
  for (const y of [-0.095, 0.095]) {
    box(hebel, M$3.galv, xs / 2, y, zs, -xs, 0.016, 0.024);
    box(hebel, M$3.galv, xs, y * 1.25, zs, 0.018, 0.06, 0.018);
    box(hebel, M$3.brass, xs, y * 1.65, zs, 0.012, 0.012, 0.012);
  }
  const hFeder = feder$1(car, 9e-3, 18e-4, 5, fx + 0.012, fy + 0.028, z0 + 0.05);
  box(car, M$3.galv, fx - 0.04, fy + 0.155, z0 + 0.05, 0.13, 6e-3, 0.035);
  const s71 = box(car, M$3.black, m.x1 + 0.03, fy - 0.075, z0 + 0.09, 0.032, 0.05, 0.032);
  box(car, M$3.galv, m.x1 + 0.012, fy - 0.075, z0 + 0.09, 4e-3, 0.09, 0.05);
  const s71Hebel = group(car, m.x1 + 0.03, fy - 0.048, z0 + 0.078);
  box(s71Hebel, M$3.black, 0, 8e-3, -0.022, 6e-3, 6e-3, 0.05);
  cyl(sync, M$3.black, m.x1 + 0.03 - m.CX, 0, 0, 0.024, 0.02, "x");
  const keile = [];
  const keilMat = std$2(9080208, 0.45, 0.8);
  for (const x of [m.CX - 0.72, m.CX + 0.69]) for (const z of [-0.0103, 0.0103]) keile.push(box(car, keilMat, x, -0.39, z, 0.028, 0.06, 35e-4));
  w.hit(hebel, { label: "Fanghebel (Begrenzerseil)", info: () => ({
    titel: "Fanghebel mit Rückstellfeder",
    zustand: fh2 > 0.5 ? "gezogen: Fangkeile greifen" : "Ruhelage, Feder hält ihn unten",
    zweck: "Das Begrenzerseil ist an den zwei Seilschlössern der Lasche befestigt. Blockiert der Begrenzer und fährt die Kabine abwärts, hält das Seil den Hebel fest: er dreht die Synchronstange, die in beiden Fangvorrichtungen die Keile in die Schienen zieht."
  }) });
  w.hit(s71, { label: "S7.1 Fangschalter", info: () => w.gliedInfo("S7.1") });
  for (const k2 of keile) w.hit(k2, { label: "Fangkeil", info: info("Fangkeile (Bremsfangvorrichtung)", "Werden vom Fanghebel hochgezogen und klemmen die Führungsschiene. Lösen nur durch Hochfahren (Rückholsteuerung AUF).", () => fh2 > 0.5 ? "eingerückt" : "gelöst") });
  w.anker.set("S7.1", [{ obj: s71, zone: "korb" }]);
  s71.userData.anker = "S7.1";
  let fh2 = 0;
  const piv = w.spannArm, sp = w.gliedObj["S10.1"];
  let armW = 0;
  const RY2 = 2.45, rx = m.x0 - 0.115, ES_Z = 0.212, BZ2 = 0.172, RR2 = 0.025;
  const s61 = box(car, std$2(4540492, 0.7), m.x0 - 0.0425, RY2, BZ2, 0.075, 0.035, 0.035), st = group(s61, 0, 0, 0);
  box(st, M$3.dark, -0.05, -8e-3, 0, 0.026, 0.05, 0.034);
  cyl(st, std$2(15658730, 0.5), 0.0465, 0, 0, 0.011, 0.018, "x", 12);
  box(st, M$3.dark, 0, -1e-3, 0.0185, 0.066, 0.03, 3e-3);
  w.label(s61, ["S6.1"], 8e-3, 0, 0.0203, 0.03, 0.013, 0, "#e8e8e4", "#111", 40).userData.noHit = true;
  box(st, M$3.galv, 1e-3, 0.019, 0, 0.118, 25e-4, 0.045);
  for (const x of [-0.036, 0.04]) box(st, M$3.black, x, 0.0204, 0.012, 0.03, 5e-4, 5e-3);
  verschmelzen(st);
  const esH = group(car, m.x0 - 0.095, RY2 - 0.035, ES_Z - 0.014);
  cyl(esH, M$3.dark, 0, 0, -6e-3, 9e-3, 0.016, "z");
  cyl(esH, M$3.galv, 0, 0, 4e-3, 5e-3, 6e-3, "z", 6);
  const rp = new THREE.Vector3(rx - (m.x0 - 0.095), 0.035, 0);
  spanne(stab(esH, M$3.brass, 4e-3), new THREE.Vector3(), rp);
  const esRolle = group(esH, rp.x, rp.y, 0.014);
  cyl(esRolle, M$3.rubber, 0, 0, 0, RR2, 0.012, "z", 28);
  cyl(esRolle, M$3.grey, 0, 0, 0, 0.019, 0.0124, "z", 24);
  cyl(esRolle, M$3.brass, 0, 0, 0, 4e-3, 0.015, "z", 10);
  for (let i = 0; i < 4; i++) box(esRolle, M$3.rubber, 0, 0, 0, 0.038, 2e-3, 0.0135).rotation.z = i * Math.PI / 4;
  verschmelzen(esRolle);
  w.hit(s61, { label: "S6.1 Notendschalter (Rollenhebel)", info: () => w.gliedInfo("S6.1") });
  w.anker.set("S6.1", [{ obj: s61, zone: "korb" }]);
  s61.userData.anker = "S6.1";
  w.gliedObj["S6.1"] = s61;
  const kurveX = rx - RR2 - 4e-3, kurve = (y0, dir) => {
    const yA = y0 + dir * 0.04, yB = y0 + dir * 0.12, yEnd = dir > 0 ? m.TOP - 0.25 : yB - 1;
    const rampe = box(sc, M$3.dark, kurveX + 6e-3, (yA + yB) / 2, ES_Z, 6e-3, Math.abs(yB - yA) + 0.01, 0.04);
    rampe.rotation.z = -dir * Math.atan2(0.012, 0.08);
    const schiene = box(sc, M$3.dark, kurveX + 0.012, (yB + yEnd) / 2, ES_Z, 6e-3, Math.abs(yEnd - yB), 0.04);
    for (const yy of [yB + (yEnd - yB) * 0.2, yB + (yEnd - yB) * 0.8]) box(sc, M$3.galv, (kurveX + SX0) / 2, yy, ES_Z, kurveX - SX0, 0.03, 0.03);
    for (const o of [rampe, schiene]) w.hit(o, { label: `Schaltkurve Notendschalter ${dir > 0 ? "oben" : "unten"}`, info: info(
      `Schaltkurve S6.1 ${dir > 0 ? "oben" : "unten"}`,
      "Fährt die Kabine über die Endhaltestelle hinaus, läuft die Rolle von S6.1 auf diese Kurve. Ab 12 cm Überfahrt ist der Schalter offen und der Sicherheitskreis unterbrochen.",
      () => s.glied("S6.1").closed ? "Rolle frei" : "Rolle auf der Kurve, S6.1 OFFEN",
      "Blatt 17"
    ) });
  };
  kurve(floorY(N - 1) + RY2, 1);
  kurve(floorY(0) + RY2, -1);
  let es2 = 0;
  return {
    update(dt) {
      if (dt <= 0) return;
      a += ((s.v - vAlt) / dt - a) * Math.min(1, dt * 8);
      vAlt = s.v;
      const k2 = Math.min(1, dt * 6), weg2 = s.carY, klinke = !s31() || s.y101T > 0;
      if (!klinke) sheave.rotation.x = weg2 / 0.1;
      const phi = (klinke ? 26 : 24 * Math.min(1, (s.v / VMAX$1) ** 2)) * rad;
      const [ea, eb] = fw.map((f2) => {
        f2.p.rotation.x = -phi;
        return f2.fe.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), -phi).add(f2.p.position).setX(0.026);
      });
      spanne(fwFeder, ea, eb);
      kl.rotation.x = klinke ? 0 : 0.25;
      stoessel.position.y = -0.062 - (s.y101T > 0 ? 8e-3 : 0);
      s31Stift.position.y = 8e-3 + (klinke ? 6e-3 : 0);
      s31Feder.scale.y = klinke ? 4e-3 : 0.01;
      rolle2.rotation.x = -sheave.rotation.x * 0.1 / 0.019;
      const F = kraft(true);
      for (const t2 of teile) {
        const hh = 0.1 * (1 - 3e-4 * F * (1 + (t2.k % 3 - 1) * 0.04));
        t2.f.scale.y = hh;
        t2.top.position.y = hh + 2e-3;
      }
      const zu = s.fangY !== null;
      fh2 += ((zu ? 1 : 0) - fh2) * k2;
      const th = 12 * fh2 * rad;
      hebel.rotation.x = -th;
      sync.rotation.x = Math.PI / 4 - th;
      const hy = fy + Math.sin(th) * 0.05 + 0.028;
      hFeder.position.y = hy;
      hFeder.scale.y = Math.max(0.01, fy + 0.152 - hy);
      for (const kk of keile) kk.position.y = -0.39 + 0.02 * fh2;
      keilMat.emissive.setHex(fh2 > 0.5 ? 6688784 : 0);
      s71Hebel.rotation.x = s.glied("S7.1").closed ? 0 : -0.5;
      armW += ((s.glied("S10.1").closed ? 0 : 14 * rad) - armW) * k2;
      piv.rotation.x = armW;
      sp.rotation.x = sheave.rotation.x;
      es2 += ((s.glied("S6.1").closed ? 0 : 1) - es2) * k2;
      esH.rotation.z = -12 * es2 * rad;
      if (es2 > 0.05) esRolle.rotation.z = -weg2 / RR2;
    }
  };
}
const wo = (d, e) => (e === "a" ? d.ea : d.eb) ?? { an: e === "a" ? d.a : d.b, steckt: true };
const setze = (d, e, x) => {
  if (e === "a") d.ea = x;
  else d.eb = x;
};
const verlegt = (d, e) => {
  const x = wo(d, e);
  return !x.steckt || x.an !== (e === "a" ? d.a : d.b);
};
const anKlemme = (w, k2) => w.schrank.draehte.flatMap((d) => ["a", "b"].filter((e) => wo(d, e).an === k2).map((e) => ({ d, e })));
const heimNetz = (s, k2) => {
  var _a3;
  const x = (_a3 = klemme$1(k2)) == null ? void 0 : _a3.k;
  return !x ? void 0 : x.sk === void 0 || x.sk === "N" ? x.netz : SK_NETZ(x.sk === "" ? 0 : s.idx(x.sk) + 1);
};
const punkt$1 = (n) => n === "L1.F4" ? 0 : n.startsWith("SK.") ? +n.slice(3) : -1;
const FOLGE = {
  "L1.F4": ["Z1", { G1: "L1.F4", "F4.1": "L1.F4", K7: "L.K7", K1000: "L.K1000", S101: "L.S101", S140: "L.S140", S141: "L.S141" }],
  "N.F4": ["Z1", { G1: "N.F4", A1: "N.K", "A7.1": "L.K7", "A7.2": "L.K7", K140: "L.S140", K141: "L.S141" }],
  "DC.G1": ["G1", { A1: "DC.G1" }],
  "GND.G1": ["G1", { A1: "GND.G1" }],
  "L.Lo": ["Q1", { K1000: "L.F4V", F5: "L.F5", F110: "L1.FU" }],
  // F110 ohne Spannung: K1002 und K1000.1 ziehen nicht an
  "N.USV": ["A1000", { K1000: "N.F4V", "X31.1": "N.X31", K1002: "L1.FU" }],
  "L.F1002": ["F1002", { Q1: "L.Lo" }]
};
const LEITER = ["L", "SK", "DC", "MOT"], RUECK = ["N", "PE", "GND"];
const SCHUTZ = [
  [/^(SK\.|L\.(K1F|XO3)$)/, "F4.1", (s) => {
    s.glied("F4.1").closed = false;
  }],
  [/^L\.(F21|K10)$/, "F21", (s) => {
    s.f21 = false;
  }],
  [/^L\.F5$/, "F5", (s) => {
    s.sich.F5 = false;
  }],
  [/^L\.F1000$/, "F1000.1", (s) => {
    s.sich["F1000.1"] = false;
  }],
  [/^(L1\.F4|L\.(F4H|K7|K1000|S140|S141|S101))$/, "F4", (s) => {
    s.sich.F4 = false;
  }],
  [/^L\.(F1001|Q1N|S1000)$/, "F1001", (s) => {
    s.sich.F1001 = false;
  }],
  [/^L\.(F1002|Lo|F4V)$/, "F1002", (s) => {
    s.sich.F1002 = false;
  }]
];
let kurzschluss = [];
function auswerten(w, s) {
  var _a3;
  const ds = w.schrank.draehte, uf = /* @__PURE__ */ new Map();
  const kl = "ohneKlemmen" in w.schrank ? () => void 0 : klemme$1;
  const find = (x) => {
    const p = uf.get(x);
    if (p === void 0 || p === x) return x;
    const r = find(p);
    uf.set(x, r);
    return r;
  };
  const geraete = /* @__PURE__ */ new Map(), heim = /* @__PURE__ */ new Map();
  ds.forEach((d, i) => {
    if (!d.netz) return;
    const n = d.netz, knoten = (e) => {
      const k2 = wo(d, e).an;
      if (kl(k2)) {
        const h = heimNetz(s, k2);
        if (h) heim.set(k2, h);
        return k2;
      }
      const g = k2 === "raus" ? d.art === "feld" ? `raus#${i}` : `raus@${n}` : `${k2}@${n}`;
      let a = geraete.get(n);
      if (!a) geraete.set(n, a = /* @__PURE__ */ new Set());
      a.add(g);
      heim.set(g, n);
      return g;
    };
    const A = knoten("a"), B2 = knoten("b");
    if (wo(d, "a").steckt && wo(d, "b").steckt) uf.set(find(A), find(B2));
  });
  for (const k2 of heim.keys()) if (((_a3 = kl(k2)) == null ? void 0 : _a3.k.art) === "PE") uf.set(find(k2), find("Tragschiene"));
  const offen = /* @__PURE__ */ new Set(), ab2 = /* @__PURE__ */ new Set(), drahtBr = [], tot = /* @__PURE__ */ new Set(), fiel = [];
  for (const [n, gs] of geraete) {
    if (new Set([...gs].map(find)).size < 2) continue;
    const p = punkt$1(n);
    if (p > 0) offen.add(p);
    else if (FOLGE[n]) {
      const [q, folge] = FOLGE[n], r = find(`${q}@${n}`);
      for (const [k2, z] of Object.entries(folge)) if (find(kl(k2) ? k2 : `${k2}@${n}`) !== r) ab2.add(z);
    } else ab2.add(n);
    if (p > 0) {
      const g = s.chain[p - 1].bmk === "TKC" ? "A1" : s.chain[p - 1].bmk, f2 = ds.findIndex((d) => d.netz === n && d.art === "feld");
      const u = gs.has(`${g}@${n}`) ? `${g}@${n}` : f2 >= 0 ? `raus#${f2}` : void 0;
      if (u) {
        for (const [k2, h] of heim) if (h === n && kl(k2) && find(k2) !== find(u)) tot.add(k2);
      }
    }
  }
  const gruppen = /* @__PURE__ */ new Map();
  for (const [x, n] of heim) {
    const r = find(x);
    let a = gruppen.get(r);
    if (!a) gruppen.set(r, a = /* @__PURE__ */ new Set());
    a.add(n);
  }
  kurzschluss = [];
  for (const g of gruppen.values()) if (g.size > 1) {
    const ns = [...g], ps = ns.map(punkt$1).filter((p) => p >= 0), art = (n) => {
      var _a4;
      return ((_a4 = NETZE.get(n)) == null ? void 0 : _a4.art) ?? "";
    };
    for (let i = 1; i < ps.length; i++) drahtBr.push([ps[0], ps[i]]);
    if (!ns.some((n) => RUECK.includes(art(n))) || !ns.some((n) => LEITER.includes(art(n)))) continue;
    for (const n of ns.filter((n2) => LEITER.includes(art(n2)))) {
      const sch2 = SCHUTZ.find(([re]) => re.test(n));
      if (sch2) {
        kurzschluss.push(sch2[2]);
        if (!fiel.includes(sch2[1])) fiel.push(sch2[1]);
      } else ab2.add(n);
    }
  }
  for (const f2 of kurzschluss) f2(s);
  for (const g of s.gezogen) {
    const n = g.slice(g.indexOf(":") + 1);
    if (n.startsWith("SK.")) offen.add(+n.slice(3));
    else ab2.add(n);
  }
  s.offen = offen;
  s.ab = ab2;
  s.drahtBr = drahtBr;
  w.schrank.tot = tot;
  s.adernLos = ds.reduce((a, d) => a + (verlegt(d, "a") || verlegt(d, "b") ? 1 : 0), 0) + s.gezogen.size;
  return fiel;
}
const bild = (s) => ({ offen: new Set(s.offen), kurz: kurzschluss.length, br: s.drahtBr.length, L: s.live(), on: s.on(), licht: s.carLight(), schacht: s.schachtLicht(), tuer: s.antrieb(), fahrt: s.antriebOk(), usv: s.usvOut(), usvEin: s.usvIn(), netz: s.k1002() });
const unterschied = (s, v, n) => {
  var _a3;
  const t2 = [], z = s.chain.length;
  if (v.on !== n.on) t2.push(n.on ? "Die Steuerung hat wieder Spannung." : "Die Steuerung hat keine Spannung mehr: FST dunkel, Sicherheitskreis ohne Spannung.");
  else {
    const weg2 = n.L.findIndex((x, i) => v.L[i] && !x), neu = n.L.findIndex((x, i) => !v.L[i] && x), p = [...n.offen].find((q) => !v.offen.has(q));
    if (p !== void 0 && n.L.some((x, i) => v.L[i] && !x)) t2.push(`Sicherheitskreis unterbrochen zwischen ${s.chain[p - 1].bmk} und ${((_a3 = s.chain[p]) == null ? void 0 : _a3.bmk) ?? "K14/FST"}${n.L[z] ? "" : ", der Aufzug bleibt stehen"}.`);
    else if (weg2 >= 0) t2.push(`Sicherheitskreis unterbrochen: ab ${s.pointName(weg2)} keine Spannung mehr${n.L[z] ? "" : ", der Aufzug bleibt stehen"}.`);
    if (neu >= 0) t2.push(s.drahtBr.length ? `Sicherheitskreis überbrückt: ab ${s.pointName(neu)} wieder Spannung. Achtung, damit ist ein Schutzkontakt außer Kraft!` : `Sicherheitskreis ab ${s.pointName(neu)} wieder unter Spannung.`);
  }
  const b = s.drahtBr.at(-1);
  if (b && n.br > v.br) t2.push(`Die Ader verbindet zwei Punkte des Sicherheitskreises (${s.pointName(Math.min(...b))} und ${s.pointName(Math.max(...b))}): alles dazwischen ist überbrückt und schützt nicht mehr. Lebensgefährlich!`);
  if (v.licht !== n.licht) t2.push(n.licht ? "Fahrkorblicht wieder an." : "Fahrkorblicht aus. Die FST nimmt keine Rufe mehr an (Fernabschaltung).");
  if (v.schacht !== n.schacht) t2.push(n.schacht ? "Schachtlicht wieder an." : "Schachtlicht aus.");
  if (v.tuer !== n.tuer) t2.push(n.tuer ? "Die Türantriebe haben wieder Spannung." : "Die Türantriebe haben keine Spannung mehr: die Türen bewegen sich nicht.");
  if (v.fahrt !== n.fahrt) t2.push(n.fahrt ? "Antrieb wieder vollständig angeschlossen." : "Antrieb unvollständig (Umrichter, Motor, Bremse oder Verbindung zum Fahrkorb): der Aufzug kann nicht fahren.");
  if (v.kurz && !n.kurz) t2.push("Kurzschluss beseitigt. Die ausgelöste Sicherung jetzt von Hand wieder einschalten.");
  if (v.on === n.on && v.netz !== n.netz) t2.push(n.netz ? "K1002 zieht wieder an: der Umrichter hat Netz." : "K1002 fällt ab: der Umrichter hat kein Netz mehr, Normalfahrt ist nicht möglich.");
  if (v.usvEin !== n.usvEin) t2.push(n.usvEin ? "Die USV hat wieder Netz." : "Die USV hat kein Netz mehr und läuft auf Akku.");
  if (v.usv !== n.usv) t2.push(n.usv ? "Die USV liefert wieder Strom." : "Der USV-Ausgang hat keine Spannung mehr.");
  return t2;
};
function ziehen(w, s, name2, ab2) {
  const vor = bild(s), war = s.gezogen.has(name2);
  if (ab2) s.gezogen.add(name2);
  else s.gezogen.delete(name2);
  auswerten(w, s);
  return unterschied(s, vor, bild(s)).join(" ") || (ab2 ? "Im Moment keine Wirkung: es fällt erst auf, wenn dieser Abzweig gebraucht wird." : war ? "Ader wieder angeklemmt." : "Die Anlage merkt nichts: das Netz ist noch über eine zweite Ader verbunden.");
}
function aendern(w, s, d, e, x) {
  var _a3;
  const vor = bild(s);
  if (d.art === "kamm" && !x.steckt) {
    setze(d, "a", { ...wo(d, "a"), steckt: false });
    setze(d, "b", { ...wo(d, "b"), steckt: false });
  } else if (d.art === "kamm") {
    const l = (_a3 = klemme$1(x.an)) == null ? void 0 : _a3.l, i = l ? l.k.findIndex((k2) => `${l.id}.${k2.nr}` === x.an) : -1;
    const j = !l ? -1 : i + 1 < l.k.length ? i + 1 : i - 1, nb = l && j >= 0 ? `${l.id}.${l.k[j].nr}` : x.an;
    setze(d, "a", { an: j < i ? nb : x.an, steckt: x.steckt });
    setze(d, "b", { an: j < i ? x.an : nb, steckt: x.steckt });
  } else setze(d, e, x);
  w.schrank.neu([d]);
  const fiel = auswerten(w, s), t2 = unterschied(s, vor, bild(s));
  if (fiel.length) t2.unshift(`Kurzschluss! ${fiel.join(", ")} hat ausgelöst.`);
  if (!t2.length && !verlegt(d, e)) t2.push(d.art === "kamm" ? "Steckbrücke wieder richtig gesteckt." : "Ader wieder richtig angeklemmt.");
  if (!t2.length) {
    const n = d.netz ? NETZE.get(d.netz) : void 0;
    t2.push(!n ? "Meldeleitung: die Steuerung bekommt dieses Signal nicht mehr (oder wieder)." : n.art === "PE" ? "Schutzleiter: die Anlage läuft weiter, aber bei einem Isolationsfehler stünde das Gehäuse unter Spannung. Lebensgefährlich!" : "Im Moment keine Wirkung: es fällt erst auf, wenn dieser Abzweig gebraucht wird.");
  }
  return t2.join(" ");
}
const M$2 = 1600, MX = 2400, RAND$1 = 24;
const xy = (x, z) => [(x - X0$1) * MX + RAND$1, (z - Z0) * M$2 + RAND$1];
const FARBE = { sw: "#151515", bn: "#7a4520", bu: "#2f78d0", gr: "#7d8085", ws: "#f4f4ee", rt: "#d02020", dbu: "#1c3488", ge: "#e5c21a", gn: "#2f9a45", vi: "#7a4a9e", rs: "#e07ca0", gnye: "#c8d21a" };
function anschluesse() {
  const m = /* @__PURE__ */ new Map(), setz = (id, x, z, ox, oz) => m.set(id, { p: xy(x, z), o: [ox, oz] });
  for (const s of ST) {
    const k0 = B(s.bu, s.bv), ms = stMass(s), laengs2 = ms.ax === "x";
    for (let k2 = 1; k2 <= s.n; k2++) {
      const [off, quer] = stiftOff(s, k2, ms.p), x = k0.x + (laengs2 ? off : quer) + (s.art === "header" && k2 > 11 ? ms.p / 2 : 0), z = k0.z + (laengs2 ? quer : off);
      const o = s.dir === "x-" ? [-1, 0] : s.dir === "x+" ? [1, 0] : s.dir === "z-" ? [0, -1] : s.dir === "z+" ? [0, 1] : [0, 0];
      setz(`${s.id}.${k2}`, x + o[0] * ms.D / 2, z + o[1] * ms.D / 2, o[0], o[1]);
    }
  }
  const bp = B(0.985, 0.025), k10 = RELAIS.find((r) => r[0] === "K10");
  setz("BP", bp.x, bp.z, 0, 0);
  for (const [nm, d] of [["11", -0.04], ["14", 0.04]]) {
    const p = B(k10[1] + d, k10[2]);
    setz(`K10.${nm}`, p.x, p.z, 0, 0);
  }
  for (const [nm, s, dz] of [["A1", -1, 6e-3], ["A2", -1, -6e-3], ["11", 1, 7e-3], ["21", 1, -7e-3], ["14", 1, 25e-4], ["24", 1, -25e-4]]) setz(`K5.${nm}`, RX$1 + s * 0.03, -0.2771 + dz, s, 0);
  REIHE.forEach(([id, art], i) => {
    if (art !== "end" && art !== "leer") for (const s of [-1, 1]) setz(`K.${id}${s < 0 ? "L" : "R"}`, RX$1 + s * 0.03, -0.2692 + KP * (i + 0.5), s, 0);
  });
  for (const [nm, x, z, s] of [["NT.P", -0.34, 0.027, -1], ["NT.M", -0.34, 0.033, -1], ["NT.L", -0.18, 0.012, 1], ["NT.N", -0.18, 0.02, 1]]) setz(nm, x, z, s, 0);
  for (const [nm, x, z] of [["TN.13", -0.1225, 0.072], ["TN.14", -0.1165, 0.084], ["TS.13", -0.1725, 0.072], ["TS.14", -0.1665, 0.084]]) setz(nm, x, z, 0, -1);
  return m;
}
const KANAL = {
  L: { v: true, c: 92, b: 52, von: 32, bis: 647 },
  R: { v: true, c: 985, b: 112, von: 32, bis: 647 },
  RR: { v: true, c: 1295, b: 52, von: 32, bis: 700 },
  O: { v: false, c: 109, b: 154, von: 66, bis: 1321 },
  U: { v: false, c: 602, b: 90, von: 66, bis: 1041 }
};
const SPUR$1 = 3;
const ECKEN = [["O", "L"], ["O", "R"], ["O", "RR"], ["U", "L"], ["U", "R"]];
const laengs = (v, c, a, b) => Object.values(KANAL).some((k2) => k2.v === v && Math.abs(c - k2.c) <= k2.b / 2 + 1 && b > k2.von && a < k2.bis);
const abstand = (w, x, y) => w.slice(1).reduce((min, [bx, by], n) => {
  const [ax, ay] = w[n], dx = bx - ax, dy = by - ay, t2 = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.min(min, Math.hypot(x - ax - t2 * dx, y - ay - t2 * dy));
}, Infinity);
function kanalFuer(id, o) {
  const s = id.split(".")[0];
  if (["NT", "TN", "TS", "X21", "X22", "X27", "X32"].includes(s)) return "U";
  if (s === "K" || s === "K5") return o[0] < 0 ? "R" : "RR";
  if (s === "X31" || s === "BP") return "R";
  return o[0] < 0 ? "L" : o[0] > 0 ? "R" : o[1] > 0 ? "U" : "O";
}
function stich(s, kn, da, stifte) {
  const K2 = KANAL[kn], i = K2.v ? 1 : 0, j = 1 - i;
  const q = [...s.p];
  if (s.o[i]) q[i] += s.o[i] * 10;
  const vor = Math.sign(K2.c - q[j]), rand = K2.c + vor * K2.b / 2;
  const hin = (c2, u, v) => ({ v: !K2.v, c: c2, a: Math.min(u, v), b: Math.max(u, v) });
  const quer = (h, u, v) => ({ v: K2.v, c: h, a: Math.min(u, v), b: Math.max(u, v) });
  const weg2 = (x, t2) => {
    const h = q[j] + vor * t2;
    return x === q[i] ? [hin(x, q[j], rand)] : [hin(q[i], q[j], h), quer(h, q[i], x), hin(x, h, rand)];
  };
  const fremd = (n) => stifte.some((p) => {
    const k3 = n.v ? 0 : 1, l = Math.max(n.a, Math.min(n.b, p[1 - k3]));
    return p !== s.p && Math.abs(p[k3] - n.c) < 3.5 && Math.abs(l - p[1 - k3]) < 3.5;
  });
  const frei2 = (n) => !fremd(n) && !laengs(n.v, n.c, n.a, n.b) && !da.some((t2) => t2.v === n.v && Math.abs(t2.c - n.c) < 3.5 && Math.min(t2.b, n.b) - Math.max(t2.a, n.a) > 2);
  let c = q[i], tief = 6;
  suche: for (let n = 0; n < 201; n++) {
    const x = q[i] + (n % 2 ? 1 : -1) * Math.ceil(n / 2);
    for (const t2 of n ? [6, 10, 14, 18, 2, 22, 26, -6, -10, -14, -18, 30, 34, 40] : [0]) if (weg2(x, t2).every(frei2)) {
      c = x;
      tief = t2;
      break suche;
    }
  }
  da.push(...weg2(c, tief));
  const ende = [...q];
  ende[i] = c;
  ende[j] = K2.c;
  if (c === q[i]) return s.o[i] ? [s.p, q, ende] : [s.p, ende];
  const k1 = [...q];
  k1[j] += vor * tief;
  const k2 = [...k1];
  k2[i] = c;
  return [...s.o[i] ? [s.p, q] : [s.p], k1, k2, ende];
}
function imKanal(ka, a, kb, b) {
  const weit = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]);
  let best = { p: [a, b], k: [ka] }, min = Infinity;
  const such = (k2, p, ecken, kn, lang, weg2) => {
    if (lang >= min) return;
    if (k2 === kb && lang + weit(p, b) < min) {
      min = lang + weit(p, b);
      best = { p: [a, ...ecken, b], k: [...kn, k2] };
    }
    ECKEN.forEach(([h, v], n) => {
      if (weg2.has(n) || h !== k2 && v !== k2) return;
      const e = [KANAL[v].c, KANAL[h].c];
      weg2.add(n);
      such(h === k2 ? v : h, e, [...ecken, e], [...kn, k2], lang + weit(p, e), weg2);
      weg2.delete(n);
    });
  };
  such(ka, a, [], [], 0, /* @__PURE__ */ new Set());
  return best;
}
function tore(stifte) {
  const liste = kabelListe().map((k2) => ({ id: k2.id, name: k2.name, r: k2.r, x: k2.adern.length ? k2.adern.reduce((s, a) => s + (stifte.get(a.an) ?? stifte.get(`${a.an}L`)).p[0], 0) / k2.adern.length : xy(k2.xe, Z0)[0] })).sort((a, b) => a.x - b.x);
  const AB = 66, MIN = 60, MAX = (X1 - X0$1) * MX + 2 * RAND$1 - 60;
  liste.forEach((t2, i) => {
    t2.x = Math.max(t2.x, i ? liste[i - 1].x + AB : MIN);
  });
  for (let i = liste.length - 1; i >= 0; i--) liste[i].x = Math.min(liste[i].x, i < liste.length - 1 ? liste[i + 1].x - AB : MAX);
  return liste;
}
function verlegen(adern, stifte, voll = []) {
  const tor = new Map(tore(stifte).map((t2) => [t2.id, t2.x])), da = [];
  const bruecke = (a) => a.art === "bruecke" && a.a.split(".")[0] === a.b.split(".")[0];
  const enden2 = adern.flatMap((a, i) => a.art === "bahn" || a.art === "durch" || bruecke(a) ? [] : [a.a, a.b].map((id, e) => ({ i, e, id })));
  const pins = [...stifte.values()].map((s) => s.p);
  const nah = (id) => {
    const s = stifte.get(id);
    if (!s) return 0;
    const K2 = KANAL[kanalFuer(id, s.o)];
    return Math.abs(s.p[K2.v ? 0 : 1] - K2.c);
  };
  let kamm = 0;
  const bruecken = new Map(adern.flatMap((a, i) => {
    if (!bruecke(a)) return [];
    const A = stifte.get(a.a), Z2 = stifte.get(a.b).p, d = a.a.startsWith("K.") ? /^K\.(45|38|PE)/.test(a.a) ? 26 : kamm++ % 2 ? 18 : 11 : 11;
    const p1 = [A.p[0] + A.o[0] * d, A.p[1] + A.o[1] * d], w = [A.p, p1, [A.o[0] ? p1[0] : Z2[0], A.o[1] ? p1[1] : Z2[1]], Z2];
    w.slice(1).forEach((b, n) => {
      const v = w[n][0] === b[0], q = v ? 1 : 0;
      da.push({ v, c: b[1 - q], a: Math.min(w[n][q], b[q]), b: Math.max(w[n][q], b[q]) });
    });
    return [[i, w]];
  }));
  const stiche = /* @__PURE__ */ new Map();
  for (const { i, e, id } of enden2.sort((x, y) => nah(x.id) - nah(y.id))) {
    if (id.startsWith("W:")) {
      const x = tor.get(id.slice(2));
      stiche.set(`${i}.${e}`, { kn: "O", weg: [[x, KANAL.O.c]] });
      continue;
    }
    const s = stifte.get(id), kn = kanalFuer(id, s.o);
    stiche.set(`${i}.${e}`, { kn, weg: stich(s, kn, da, pins) });
  }
  const routen = adern.map((a, i) => {
    if (a.art === "bahn" || a.art === "durch" || bruecke(a)) return null;
    const x = stiche.get(`${i}.0`), y = stiche.get(`${i}.1`);
    return { x, y, ...imKanal(x.kn, x.weg.at(-1), y.kn, y.weg.at(-1)), netz: a.net ?? `#${i}`, kabel: a.a.startsWith("W:") };
  });
  const lage2 = /* @__PURE__ */ new Map();
  for (const kn of Object.keys(KANAL)) {
    const q = KANAL[kn].v ? 1 : 0;
    const stuecke = routen.flatMap((r, i) => (r == null ? void 0 : r.k.flatMap((k2, n) => k2 === kn ? [{ id: `${i}|${n}`, netz: r.netz, oben: r.kabel, a: Math.min(r.p[n][q], r.p[n + 1][q]), b: Math.max(r.p[n][q], r.p[n + 1][q]) }] : [])) ?? []);
    const buendel = [];
    for (const t2 of stuecke.sort((s, t22) => s.netz.localeCompare(t22.netz) || s.a - t22.a)) {
      const v = buendel.at(-1);
      if (v && v.netz === t2.netz && t2.a <= v.b + 4) {
        v.b = Math.max(v.b, t2.b);
        v.oben || (v.oben = t2.oben);
        v.ids.push(t2.id);
      } else buendel.push({ netz: t2.netz, oben: t2.oben, a: t2.a, b: t2.b, ids: [t2.id] });
    }
    const spuren = [];
    for (const t2 of buendel.sort((s, t22) => s.a - t22.a)) {
      let s = spuren.find((x) => x.l.every((o) => o.a > t2.b + 4 || o.b < t2.a - 4));
      if (!s) spuren.push(s = { oben: false, l: [] });
      s.l.push(t2);
      s.oben || (s.oben = t2.oben);
    }
    if (spuren.length * SPUR$1 > KANAL[kn].b - 4) voll.push(`Kasten 2D: Kanal ${kn} zu schmal für ${spuren.length} Spuren`);
    spuren.sort((s, t2) => +t2.oben - +s.oben).forEach((s, n) => s.l.forEach((t2) => t2.ids.forEach((id) => lage2.set(id, (n - (spuren.length - 1) / 2) * SPUR$1))));
  }
  return adern.map((a, i) => {
    if (a.art === "bahn") {
      const A = stifte.get(a.a).p, Z2 = stifte.get(a.b).p;
      return [A, [Z2[0], A[1]], Z2];
    }
    if (a.art === "durch") return [stifte.get(a.a).p, stifte.get(a.b).p];
    if (bruecke(a)) return bruecken.get(i);
    const r = routen[i], p = r.p.map((v) => [v[0], v[1]]);
    r.k.forEach((kn, n) => {
      const q = KANAL[kn].v ? 0 : 1;
      p[n][q] = p[n + 1][q] = KANAL[kn].c + lage2.get(`${i}|${n}`);
    });
    return [...r.x.weg.slice(0, -1), ...p, ...r.y.weg.slice(0, -1).reverse()];
  });
}
const pfadD$1 = (w) => `M${w.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L")}`;
function kastenAdern() {
  const out = [], dazu = (a, b, f2, art, k2) => out.push({ a, b, f: f2, art, kabel: k2, net: netzAn(a) ?? netzAn(b) });
  const stifte = anschluesse(), stift = (id) => stifte.has(id) ? id : `${id}L`;
  for (const k2 of kabelListe()) for (const a of k2.adern) dazu(`W:${k2.id}`, stift(a.an), a.f, "kabel", k2.id);
  for (const [a, b, f2] of DRAEHTE) dazu(stift(a), stift(b), f2, "ader");
  for (const [a, b, f2] of BRUECKEN) dazu(a, b, f2 ?? "rt", "bruecke");
  for (const [a, b] of BAHN) dazu(a, b, "ge", "bahn");
  for (const [a, b] of [...KAMM, ["45", "38"], ["38", "PE1"], ["PE1", "PE2"], ["PE2", "PE3"]]) dazu(`K.${a}L`, `K.${b}L`, "rt", "bruecke");
  dazu("BP", "K.PE1L", "gnye", "bruecke");
  for (const [id, art] of REIHE) if (art !== "end" && art !== "leer") dazu(`K.${id}L`, `K.${id}R`, "gr", "durch");
  return out;
}
function kastenWeg(adern, wahl2) {
  const x = adern[wahl2];
  if (!x.net) return [wahl2];
  const netz = adern.map((_, i) => i).filter((i) => adern[i].net === x.net), bei = (k22) => netz.filter((i) => adern[i].a === k22 || adern[i].b === k22);
  const andere = (i, k22) => adern[i].a === k22 ? adern[i].b : adern[i].a;
  const feld2 = (k22) => k22.startsWith("W:") && k22 !== "W:W1";
  let speis = "", her = /* @__PURE__ */ new Map();
  for (const durch of [false, true]) {
    const q = [x.a, x.b].filter((k22) => durch || !feld2(k22));
    her = new Map(q.map((k22) => [k22, []]));
    while (q.length && !speis) {
      const k22 = q.shift();
      if (k22 === "W:W1") speis = k22;
      else for (const i of bei(k22)) if (i !== wahl2) {
        const n = andere(i, k22);
        if (!her.has(n) && (durch || !feld2(n))) {
          her.set(n, [i, ...her.get(k22)]);
          q.push(n);
        }
      }
    }
    if (speis) break;
  }
  const vorne = speis ? her.get(speis) : [], weg2 = [...vorne, wahl2];
  const da = new Set(weg2.flatMap((i) => [adern[i].a, adern[i].b]));
  const amAnfang = (k22) => vorne.length > 0 && (adern[vorne.at(-1)].a === k22 || adern[vorne.at(-1)].b === k22);
  let k2 = speis ? amAnfang(x.a) ? x.b : amAnfang(x.b) ? x.a : x.a === speis ? x.b : x.a : x.b;
  da.add(x.a);
  da.add(x.b);
  for (; ; ) {
    if (k2.startsWith("W:") && k2 !== speis) break;
    const weiter2 = bei(k2).filter((i) => !weg2.includes(i) && !da.has(andere(i, k2)));
    if (!weiter2.length) break;
    weiter2.sort((i, j) => +!andere(i, k2).startsWith("W:") - +!andere(j, k2).startsWith("W:"));
    weg2.push(weiter2[0]);
    k2 = andere(weiter2[0], k2);
    da.add(k2);
  }
  return weg2;
}
const zeile = (id) => {
  var _a3;
  if (id.startsWith("W:")) return "";
  const [s, n] = id.split(".");
  if (s === "K") return KL_TEXT[n.replace(/[LR]$/, "")] ?? "";
  return ((_a3 = PINS[s]) == null ? void 0 : _a3[+n - 1]) ?? "";
};
const kurz$1 = (id) => id.startsWith("W:") ? id.slice(2) : id.replace(/^K\.(.+?)[LR]$/, "-X200.$1");
class Kasten2D {
  constructor(root, sim2, brille, spannung2, zieh) {
    __publicField(this, "adern", kastenAdern());
    __publicField(this, "stifte", anschluesse());
    __publicField(this, "leitungen", tore(this.stifte));
    __publicField(this, "wege", verlegen(this.adern, this.stifte));
    __publicField(this, "fest", null);
    __publicField(this, "schwebt", null);
    __publicField(this, "los", /* @__PURE__ */ new Set());
    __publicField(this, "zieh");
    // abgezogene Adern
    __publicField(this, "svg");
    __publicField(this, "info");
    __publicField(this, "stand", "");
    __publicField(this, "root");
    __publicField(this, "sim");
    __publicField(this, "brille");
    __publicField(this, "spannung");
    this.root = root;
    this.sim = sim2;
    this.brille = brille;
    this.spannung = spannung2;
    this.zieh = zieh;
    root.innerHTML = `<div class="kk-kopf"><b>Inspektionskasten auf dem Kabinendach (A20)</b><button class="kk-deckel">Deckel drauf</button><button class="kk-zoom">🔍 Zoom</button><button class="kk-x" title="Schließen">✕</button></div><div class="kk-bild"><svg viewBox="0 0 ${(X1 - X0$1) * MX + 2 * RAND$1} ${(Z1 - Z0) * M$2 + 2 * RAND$1}">${this.zeichnung()}</svg></div><div class="kk-info"></div>`;
    this.svg = root.querySelector("svg");
    this.info = root.querySelector(".kk-info");
    const q = (s) => root.querySelector(s);
    q(".kk-x").onclick = () => this.zu();
    q(".kk-zoom").onclick = () => root.classList.toggle("gross");
    q(".kk-deckel").onclick = () => this.deckel(!this.svg.classList.contains("zu"));
    this.info.addEventListener("click", (e) => {
      if (e.target.closest(".zieh") && this.fest !== null) this.schalte(this.fest);
    });
    this.svg.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") this.zeigen(e);
    });
    this.svg.addEventListener("pointerleave", () => {
      this.schwebt = null;
      this.neu();
    });
    this.svg.addEventListener("click", (e) => {
      const el = e.target;
      if (el.closest(".kk-klappe")) return this.deckel(false);
      this.fest = this.zeigen(e);
      this.neu();
    });
  }
  auf() {
    this.root.classList.remove("hidden");
    this.fest = this.schwebt = null;
    this.deckel(true);
  }
  zu() {
    this.root.classList.add("hidden");
  }
  get offen() {
    return !this.root.classList.contains("hidden");
  }
  deckel(zu) {
    this.svg.classList.toggle("zu", zu);
    this.fest = this.schwebt = null;
    this.stand = "";
    this.neu();
    this.root.querySelector(".kk-deckel").textContent = zu ? "Deckel abnehmen" : "Deckel drauf";
  }
  /** Ader abziehen oder wieder anklemmen: das Netz ist unterbrochen, wenn ihre Enden sonst nicht mehr verbunden sind */
  schalte(i) {
    var _a3;
    const x = this.adern[i];
    if (this.los.has(i)) this.los.delete(i);
    else this.los.add(i);
    (_a3 = this.svg.querySelector(`.kk-a[data-i="${i}"]`)) == null ? void 0 : _a3.classList.toggle("los", this.los.has(i));
    const getrennt = [...this.los].some((j) => {
      const y = this.adern[j];
      if (y.net !== x.net) return false;
      const da = /* @__PURE__ */ new Set([y.a]), q = [y.a];
      while (q.length) {
        const k2 = q.pop();
        this.adern.forEach((z, n) => {
          if (z.net === x.net && !this.los.has(n) && (z.a === k2 || z.b === k2)) {
            const m = z.a === k2 ? z.b : z.a;
            if (!da.has(m)) {
              da.add(m);
              q.push(m);
            }
          }
        });
      }
      return !da.has(y.b);
    });
    this.zieh(`kk:${x.net}`, getrennt);
    this.stand = "";
    this.neu();
  }
  /** neue Anlage: alles steckt wieder */
  stecken() {
    this.los.clear();
    this.stand = "";
    for (const p of this.svg.querySelectorAll(".kk-a.los")) p.classList.remove("los");
  }
  /** Zeiger über Ader, Anschluss oder Stecker: Info zeigen, bei einer Ader ihren Weg */
  zeigen(e) {
    var _a3, _b2;
    const el = e.target, st = (_a3 = el.closest("[data-stift]")) == null ? void 0 : _a3.dataset.stift;
    const tip2 = (_b2 = el.closest("[data-st]")) == null ? void 0 : _b2.dataset.st;
    let wahl2 = st ? null : this.naechste(e);
    if (st) {
      const i = this.adern.findIndex((x) => x.art !== "durch" && x.art !== "bahn" && (x.a === st || x.b === st));
      wahl2 = i < 0 ? this.adern.findIndex((x) => x.a === st || x.b === st) : i;
      if (wahl2 < 0) wahl2 = null;
    }
    if (!this.brille()) wahl2 = null;
    this.schwebt = wahl2;
    this.neu();
    this.svg.style.cursor = wahl2 === null ? "" : "pointer";
    if (wahl2 === null && this.fest === null) {
      this.info.innerHTML = st ? `<b>${kurz$1(st)}</b> ${zeile(st)}${this.brille() ? "<br><small>keine Ader</small>" : ""}` : tip2 ? `<b>${tip2}: ${TITEL[tip2] ?? ""}</b><br><small>${ZWECK[tip2] ?? (PINS[tip2] ?? []).map((t2, i) => `${i + 1} ${t2}`).join(" · ")}</small>` : this.hinweis();
      this.stand = "";
    }
    return wahl2;
  }
  /** die Ader, die dem Zeiger am nächsten liegt (im Kanal liegen sie dicht an dicht) */
  naechste(e) {
    const m = this.svg.getScreenCTM();
    if (!m || this.svg.classList.contains("zu") || this.svg.closest(".ohne-adern")) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    let best = null, min = (e.pointerType === "mouse" ? 5 : 12) / m.a;
    this.wege.forEach((w, i) => {
      const art = this.adern[i].art, d = art === "bahn" || art === "durch" ? Infinity : abstand(w, p.x, p.y);
      if (d < min) {
        min = d;
        best = i;
      }
    });
    return best;
  }
  hinweis() {
    return this.svg.classList.contains("zu") ? "Der blaue Deckel ist zu. <b>Antippen</b>, um den Kasten zu öffnen." : this.brille() ? "Auf eine Ader oder einen Anschluss zeigen (am Handy antippen): nur ihr Weg leuchtet." : "<b>👓 Brille</b> aufsetzen (oben oder Taste B), um Adern zu verfolgen und abzuziehen.";
  }
  /** Brille auf- oder abgesetzt: Auswahl weg, Text neu */
  brilleNeu() {
    this.fest = this.schwebt = null;
    this.stand = "";
    this.neu();
  }
  /** Markierung und Text neu, wenn sich Auswahl oder Spannung geändert haben */
  neu() {
    const i = this.schwebt ?? this.fest, oben = this.svg.querySelector(".kk-hl");
    if (i === null) {
      if (this.stand !== "-") {
        this.stand = "-";
        oben.innerHTML = "";
        this.svg.classList.remove("spur");
        this.info.innerHTML = this.hinweis();
      }
      return;
    }
    const x = this.adern[i], s = this.sim(), L = liveNetze(s), an = !!x.net && L.has(x.net) && !this.los.has(i), stand = `${i}${an}${this.fest}${this.los.has(i)}`;
    if (stand === this.stand) return;
    this.stand = stand;
    this.svg.classList.add("spur");
    const ganz = (j) => this.adern[j].a.startsWith("W:") ? [[this.wege[j][0][0], 24], ...this.wege[j]] : this.wege[j];
    oben.innerHTML = kastenWeg(this.adern, i).map((j) => `<path d="${pfadD$1(ganz(j))}" class="${an ? "live" : "dead"}${j === i ? " sel" : ""}"/>`).join("");
    const n = x.net ? NETZE.get(x.net) : void 0, k2 = this.leitungen.find((l) => l.id === x.kabel);
    const ende = (id) => id.startsWith("W:") ? `Leitung ${id.slice(2)}` : `<b>${kurz$1(id)}</b> ${zeile(id)}`;
    let kette2 = "";
    if (n) {
      const sp = spur(s, x.net);
      kette2 = `<div class="chips"><span class="chip q">${sp.quelle}</span>${sp.ueber.map((u, j) => `<span class="pf">➜</span><span class="chip b ${L.has(sp.weg[j + 1]) ? "zu" : "auf"}">${u}</span>`).join("")}</div>`;
    }
    const knopf = i !== this.fest ? "" : x.art === "bahn" ? "<br><small>Leiterbahn auf der Platine: lässt sich nicht abziehen.</small>" : !x.net ? "<br><small>Signalader: hier nicht als Fehler einbaubar.</small>" : `<br><button class="zieh">${this.los.has(i) ? "🔌 Ader wieder anklemmen" : "✂ Ader abziehen"}</button>`;
    this.info.innerHTML = `${ende(x.a)} → ${ende(x.b)}${knopf}<br>${k2 ? `<small>${k2.name}</small><br>` : ""}` + (n ? `<b>${n.name}</b> · ${this.spannung(s, n, an)}${kette2}` : "<small>Signalader (steht nicht in der Netzliste).</small>");
  }
  zeichnung() {
    const rechteck = (x0, z0, x1, z1, attr) => {
      const [a2, b2] = xy(x0, z0), [c2, d2] = xy(x1, z1);
      return `<rect x="${a2}" y="${b2}" width="${c2 - a2}" height="${d2 - b2}" ${attr}/>`;
    };
    const text2 = (p, t2, c2) => `<text x="${p[0]}" y="${p[1]}" class="${c2}">${t2}</text>`;
    let s = rechteck(X0$1, Z0, X1, Z1, 'rx="10" class="kk-boden"');
    const p0 = B(0, 0), p1 = B(1, 1);
    s += rechteck(p0.x, p0.z, p1.x, p1.z, 'class="kk-pcb"') + text2(xy((p0.x + p1.x) / 2, p1.z - 0.012), "FSM-2", "kk-gross");
    s += rechteck(RX$1 - 0.0125, -0.292, RX$1 + 0.0125, -4e-3, 'class="kk-schiene"');
    s += rechteck(RX$1 - 0.03, -0.285, RX$1 + 0.03, -0.269, 'class="kk-k5"') + text2(xy(RX$1, -0.2771), "K5", "kk-bez");
    REIHE.forEach(([id, art], i) => {
      const z = -0.2692 + KP * i;
      if (art === "end") s += rechteck(RX$1 - 0.025, z, RX$1 + 0.025, z + KP - 8e-4, 'class="kk-end"');
      else s += rechteck(RX$1 - 0.03, z, RX$1 + 0.03, z + KP - 4e-4, `class="kk-kl ${art}"`) + (id ? text2(xy(RX$1, z + KP * 0.72), id, "kk-nr") : "");
    });
    s += rechteck(-0.34, -1e-3, -0.18, 0.043, 'class="kk-nt"') + text2(xy(-0.26, 0.023), "Netzteil 24 V", "kk-bez w");
    for (const [x, t2] of [[-0.1195, "NOTRUF"], [-0.1695, "SCHACHTLICHT"]]) s += rechteck(x - 0.012, 0.064, x + 0.012, 0.094, 'class="kk-ta"') + text2(xy(x, 0.103), t2, "kk-nr");
    for (const [id, bu, bv, quer] of RELAIS) {
      const p = B(bu, bv), [w, d2] = quer ? [0.0102, 0.02] : [0.029, 0.0127];
      s += rechteck(p.x - w / 2, p.z - d2 / 2, p.x + w / 2, p.z + d2 / 2, 'class="kk-rel"') + text2(xy(p.x, p.z + 3e-3), id, "kk-bez w");
    }
    for (const st of ST) {
      const k2 = B(st.bu, st.bv), m = stMass(st);
      s += rechteck(k2.x - m.w / 2, k2.z - m.d / 2, k2.x + m.w / 2, k2.z + m.d / 2, `class="kk-st ${st.art}" data-st="${st.id}"`) + text2(xy(k2.x, k2.z + 22e-4), st.id, "kk-bez");
    }
    for (const k2 of Object.values(KANAL)) {
      const l = k2.bis - k2.von, a2 = k2.c - k2.b / 2, [x, y, w, h] = k2.v ? [a2, k2.von, k2.b, l] : [k2.von, a2, l, k2.b];
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="kk-kanal"/>` + (k2.v ? `<path d="M${x + 4} ${y}v${h}M${x + w - 4} ${y}v${h}" class="kk-schlitz"/>` : `<path d="M${x} ${y + 4}h${w}M${x} ${y + h - 4}h${w}" class="kk-schlitz"/>`);
    }
    this.adern.forEach((a2, i) => {
      if (a2.art === "durch" || a2.art === "bahn") return;
      const d2 = pfadD$1(this.wege[i]);
      s += `<path d="${d2}" data-i="${i}" class="kk-a ${a2.art}" style="stroke:${FARBE[a2.f]}"/>` + (a2.f === "gnye" ? `<path d="${d2}" class="kk-a gnye"/>` : "");
    });
    for (const k2 of this.leitungen) {
      const unten2 = Math.max(KANAL.O.c - KANAL.O.b / 2, ...this.adern.flatMap((a2, i) => a2.a === `W:${k2.id}` ? [this.wege[i][0][1]] : []));
      s += `<path d="M${k2.x} 24V${unten2 + 2}" class="kk-mantel" style="stroke-width:${Math.max(8, Math.min(12, k2.r * 1700))}"/>` + text2([k2.x, 17], k2.id, "kk-nr kk-kabel");
    }
    for (const [id, st] of this.stifte) {
      s += `<circle cx="${st.p[0]}" cy="${st.p[1]}" r="3.5" class="kk-stift" data-stift="${id}"/>`;
      const [kl, nr] = id.split(".");
      if (nr && ST.some((x) => x.id === kl) && kl !== "X30") s += text2([st.p[0] - st.o[0] * 8, st.p[1] - st.o[1] * 8 + 2], nr, "kk-pin");
    }
    s += `<g class="kk-hl"></g>`;
    const [a, b] = xy(X0$1, Z0), [c, d] = xy(X1, Z1);
    return s + `<g class="kk-klappe"><rect x="${a}" y="${b}" width="${c - a}" height="${d - b}" rx="10"/><text x="${(a + c) / 2}" y="${(b + d) / 2}">Inspektionskasten – antippen zum Öffnen</text></g>`;
  }
}
const netz230 = (s) => s.netz && s.sich.F9 && s.ok("LICHT.L", "LICHT.N", "L.F9", "N.F9");
const g2 = (s) => s.ok("DC.G2", "GND.G2");
const ab = (s) => s.gsmAn();
const NR_ADERN = [
  { kette: "Hausverteilung (Licht, vor Q1) → F9 → -X5.25 → Steckdose X600 L → Netzstecker → Netzteil L", f: "#151515", p: "M70 102H320V230", an: (s) => netz230(s) },
  { kette: "Hausverteilung (Licht, vor Q1) → F9 N → -X5.24 → Steckdose X600 N → Netzstecker → Netzteil N", f: "#2f78d0", p: "M70 126H305V230", an: (s) => netz230(s) },
  { kette: "Schutzleiter → -X5.23 → Steckdose X600 PE → Netzstecker → Netzteil", f: "#3f9a3a", p: "M70 150H290V230", an: () => false, still: "Schutzleiter: führt im Normalfall keinen Strom" },
  { kette: "Akku + (rot) → Stecker BAT → Feinsicherung F1 → Platine", f: "#d02020", p: "M312 470V446", p2: "M312 428V411H356", an: (s) => s.gsm.akkuDran },
  { kette: "Akku − (schwarz) → Stecker BAT → Platine", f: "#151515", p: "M334 470V446", an: (s) => s.gsm.akkuDran },
  { kette: "Gateway NRT a → Schrank → Hängekabel (weiß) → -X30.8 → -X17.4 → Sprechstelle a", f: "#f4f4ee", p: "M486 572V614H698V260H800", p2: "M800 260H850V230H905", f2: "#151515", an: ab },
  { kette: "Gateway NRT b → Schrank → Hängekabel (braun) → -X30.20 → -X17.3 → Sprechstelle b", f: "#8a5428", p: "M506 572V606H692V220H800", p2: "M800 220H842V210H905", f2: "#151515", an: ab },
  { kette: "Gateway MRT a (blau) → Telefon beim Schrank", f: "#2f78d0", p: "M414 572V684H480", an: ab },
  { kette: "Gateway MRT b (grau) → Telefon beim Schrank", f: "#8a8f96", p: "M434 572V664H480", an: ab },
  { kette: "Alarmkontakt (gelb) → FST Eingang PORT5 (X1.9)", f: "#e5c21a", p: "M605 572V594H212V360H170", an: (s) => !s.gsmAlarm() },
  { kette: "-X24.15 (GND) → Alarmkontakt (grün)", f: "#2f9a45", p: "M170 320H222V586H590V572", an: (s) => s.ok("GND.G1") },
  { kette: "Hausverteilung (Licht, vor Q1) → F21 → G2 → -X25.1 → Hängekabel → -X30.10 → -X13.1 → Sprechstelle +24 V", f: "#d02020", p: "M70 36H716V130H800", p2: "M800 130H878V160H905", f2: "#2f9a45", an: g2 },
  { kette: "Hausverteilung (Licht, vor Q1) → F21 → G2 − → -X25.6 → Hängekabel → -X30.11 → -X13.2 → Sprechstelle 0 V", f: "#1c3488", p: "M70 62H710V170H800", p2: "M800 170H868V180H905", f2: "#e5c21a", an: g2 },
  { kette: "Taster am Inspektionskasten → -X26.1 → -X13.3 → Sprechstelle", f: "#8a5428", p: "M770 497V360H800", p2: "M800 360H886V280H905", an: (s) => s.nrtAn() },
  { kette: "Taster am Inspektionskasten → -X26.2 → -X13.4 → Sprechstelle", f: "#f4f4ee", p: "M778 497V390H800", p2: "M800 390H894V300H905", an: (s) => s.nrtAn() },
  { kette: "Kabinen-Notruftaster (Tableau) → Fahrkorbsteuerung → Sprechstelle", f: "#e5c21a", p: "M947 476V350", an: (s) => s.nrtAn() },
  { kette: "Notruftaster Schachtgrube S24 → -X40.6 → Hängekabel → -X30.13 → Sprechstelle", f: "#7a4a9e", p: "M120 617V450H170", p2: "M170 450H200V626H704V300H858V250H905", an: (s) => s.nrtAn() },
  { kette: "Notruftaster Schachtgrube S24 → -X40.7 (Gegenader; ihr weiterer Weg steht nicht im Klemmenplan)", f: "#7a4a9e", p: "M100 617V420H170", an: (s) => s.nrtAn() },
  { ab: ["NR.koax", "Antennenkabel ab: kein Empfang, GSM blinkt. Nach 30 s öffnet der Alarmkontakt."], kette: "Koaxkabel: Funkmodul → FME-Buchse → Stabantenne", f: "#2b2d31", p: "M558 216V190H640V168", an: (s) => s.gsmBereit() }
];
const NETZ_AB = ["NR.netz", "Netzteil ohne 230 V: das Gateway läuft auf Akku (POWER blinkt grün)."];
const AKKU_AB = ["NR.akku", "Akku abgeklemmt: bei Stromausfall fällt das Gateway sofort aus. POWER rot, der Alarmkontakt öffnet."];
const NRT_AB = ["NR.nrt", "Sprechleitung unterbrochen: die Sprechstelle wählt vergeblich, kein Notruf kommt an."];
const MRT_AB = ["NR.mrt", "Das Telefon beim Schrank ist stumm. Der Notruf geht weiterhin raus."];
const ALARM_AB = ["NR.alarm", "Die FST sieht den Alarmkontakt offen: nach 30 s Fernabschaltung."];
const taste = (n) => [`NR.${n}`, "Dieser Notruftaster löst nichts mehr aus."];
[
  NETZ_AB,
  NETZ_AB,
  ["NR.pe", "Schutzleiter ab: alles läuft weiter, aber bei einem Isolationsfehler stünde das Gehäuse unter Spannung. Lebensgefährlich!"],
  AKKU_AB,
  AKKU_AB,
  NRT_AB,
  NRT_AB,
  MRT_AB,
  MRT_AB,
  ALARM_AB,
  ALARM_AB,
  ["DC.G2", "24 V zur Sprechstelle unterbrochen: sie läuft nur noch auf ihrem Pufferakku."],
  ["GND.G2", "0 V zur Sprechstelle unterbrochen: sie läuft nur noch auf ihrem Pufferakku."],
  taste("dach"),
  taste("dach"),
  taste("kabine"),
  taste("grube"),
  taste("grube")
].forEach((a, i) => {
  NR_ADERN[i].ab = a;
});
const PHASE = { aus: "kein Notruf", wahl: "Sprechstelle wählt …", spricht: "Sprechverbindung zur Zentrale", gespeichert: "Notruf gespeichert (12 Versuche ohne Verbindung)" };
class Notruf2D {
  constructor(root, sim2, brille, meldung, zieh) {
    __publicField(this, "root");
    __publicField(this, "sim");
    __publicField(this, "meldung");
    __publicField(this, "los", /* @__PURE__ */ new Set());
    __publicField(this, "zieh");
    // abgezogene Adern
    __publicField(this, "fest", null);
    __publicField(this, "schwebt", null);
    __publicField(this, "stand", "");
    __publicField(this, "phase", "aus");
    __publicField(this, "halt", /* @__PURE__ */ new Map());
    // gedrückte Notruftaster
    __publicField(this, "brille");
    __publicField(this, "svg");
    __publicField(this, "info");
    this.root = root;
    this.sim = sim2;
    this.brille = brille;
    this.meldung = meldung;
    this.zieh = zieh;
    root.innerHTML = `<div class="kk-kopf"><b>Notruf: Gateway B60, Sprechstelle, Taster</b><button class="kk-zoom">🔍 Zoom</button><button class="kk-x" title="Schließen">✕</button></div><div class="kk-bild nr-bild"><svg viewBox="0 0 1025 720">${zeichnung()}</svg></div><div class="kk-info"></div>`;
    this.svg = root.querySelector("svg");
    this.info = root.querySelector(".kk-info");
    root.querySelector(".kk-x").onclick = () => this.zu();
    root.querySelector(".kk-zoom").onclick = () => root.classList.toggle("gross");
    this.info.addEventListener("click", (e) => {
      if (e.target.closest(".zieh") && this.fest !== null) this.schalte(this.fest);
    });
    const ader2 = (e) => {
      var _a3;
      const i = (_a3 = e.target.closest("[data-a]")) == null ? void 0 : _a3.dataset.a;
      return i === void 0 || !this.brille() ? null : +i;
    };
    this.svg.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") {
        this.schwebt = ader2(e);
        this.neu();
      }
    });
    this.svg.addEventListener("pointerleave", () => {
      this.schwebt = null;
      this.fingerLos();
      this.neu();
    });
    this.svg.addEventListener("click", (e) => {
      var _a3;
      const griff = (_a3 = e.target.closest("[data-griff]")) == null ? void 0 : _a3.dataset.griff;
      if (griff) this.meldung(this.sim().gsmGriff(griff));
      else if (!e.target.closest("[data-halt]")) this.fest = ader2(e);
      this.neu();
    });
    this.svg.addEventListener("pointerdown", (e) => {
      const el = e.target.closest("[data-halt]");
      if (!el) return;
      e.preventDefault();
      if (!e.ctrlKey) this.druecken(el, true);
      else if (!strgHalten(el, () => this.druecken(el, false), () => this.abbrechen(el))) this.meldung("Mit Strg höchstens zwei Taster gleichzeitig.");
    });
    for (const art of ["pointerup", "pointercancel"]) this.svg.addEventListener(art, () => this.fingerLos());
    this.svg.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  schalte(i) {
    const [name2, folge] = NR_ADERN[i].ab;
    if (this.los.has(i)) this.los.delete(i);
    else this.los.add(i);
    for (const p of this.svg.querySelectorAll(`.nr-a[data-i="${i}"]`)) p.classList.toggle("los", this.los.has(i));
    this.zieh(`nr:${name2}`, NR_ADERN.some((a, j) => this.los.has(j) && a.ab[0] === name2));
    this.meldung(this.los.has(i) ? folge : "Ader wieder angeklemmt.");
    this.stand = "";
    this.neu();
  }
  /** neue Anlage: alles steckt wieder */
  stecken() {
    this.los.clear();
    this.stand = "";
    for (const p of this.svg.querySelectorAll(".nr-a.los")) p.classList.remove("los");
  }
  druecken(el, finger) {
    this.abbrechen(el);
    const von = el.dataset.halt, sek = von === "kabine" ? 5 : 3;
    el.classList.add("haelt");
    this.meldung(`Notruf: ${sek} Sekunden gedrückt halten …`);
    this.halt.set(el, { finger, timer: setTimeout(() => {
      this.halt.delete(el);
      el.classList.remove("haelt");
      this.meldung(notrufMeldung(this.sim().notrufTaster(von)));
      this.neu();
    }, sek * 1e3) });
  }
  abbrechen(el) {
    const h = this.halt.get(el);
    if (!h) return;
    clearTimeout(h.timer);
    el.classList.remove("haelt");
    this.halt.delete(el);
    this.meldung("Zu kurz gedrückt: Notruf nicht ausgelöst.");
  }
  fingerLos() {
    for (const [el, h] of this.halt) if (h.finger) this.abbrechen(el);
  }
  auf() {
    this.root.classList.remove("hidden");
    this.fest = this.schwebt = null;
    this.stand = "";
    this.neu();
  }
  zu() {
    for (const el of this.halt.keys()) this.abbrechen(el);
    this.root.classList.add("hidden");
  }
  /** Brille auf- oder abgesetzt: Auswahl weg, Text neu */
  brilleNeu() {
    this.fest = this.schwebt = null;
    this.stand = "";
    this.neu();
  }
  get offen() {
    return !this.root.classList.contains("hidden");
  }
  /** Anzeige nachführen (jeden Frame, zeichnet nur bei Änderungen) */
  neu() {
    const s = this.sim(), g = s.gsm, i = this.schwebt ?? this.fest, p = s.gsmPower(), l = s.gsmLed(), nr = s.notruf;
    if (nr.phase !== this.phase) {
      if (nr.phase === "spricht") this.meldung(`Zentrale: „${zentraleText(nr.von)}“`);
      this.phase = nr.phase;
    }
    const live2 = NR_ADERN.map((a) => +a.an(s)).join(""), akku = !g.akkuDran ? "abgeklemmt" : g.akkuAlt ? "VERBRAUCHT" : `${Math.round(g.akku * 100)} %`;
    const stand = [i, this.fest, this.brille(), this.los.size, live2, g.stecker, g.akkuDran, g.simKarte, g.antenne, p, l, nr.phase, nr.versuch, s.fernAus, akku].join();
    if (stand === this.stand) return;
    this.stand = stand;
    const q = (sel) => this.svg.querySelector(sel);
    this.svg.classList.toggle("spur", i !== null);
    const x = i === null ? null : NR_ADERN[i];
    q(".nr-hl").innerHTML = !x ? "" : [x.p, x.p2].filter(Boolean).map((p22) => `<path d="${p22}" class="${x.an(s) && !this.los.has(i) ? "live" : "dead"}"/>`).join("");
    for (const [sel, an] of [[".nr-stecker", g.stecker], [".nr-akku", g.akkuDran], [".nr-sim", g.simKarte], [".nr-ant", g.antenne]]) q(sel).classList.toggle("ab", !an);
    q(".nr-power").setAttribute("class", `nr-led nr-power ${p}`);
    q(".nr-gsm").setAttribute("class", `nr-led nr-gsm ${l}`);
    q(".nr-gelb").classList.toggle("an", nr.phase !== "aus");
    q(".nr-gruen").classList.toggle("an", nr.phase === "spricht");
    q(".nr-akkutext").textContent = `12 V 1,2 Ah · ${akku}`;
    const zustand = !s.gsmAn() ? "AUS (kein Netz, kein Akku)" : `${s.gsmNetz() ? "Netzbetrieb" : "AKKUBETRIEB"} · ${s.gsmBereit() ? "eingebucht, bereit" : "sucht das Mobilfunknetz"}`;
    this.info.innerHTML = i !== null ? `<b>${NR_ADERN[i].kette}</b><br>${this.los.has(i) ? "ABGEZOGEN" : NR_ADERN[i].an(s) ? "in Betrieb" : NR_ADERN[i].still ?? "ohne Spannung oder unterbrochen"}${i === this.fest ? `<br><button class="zieh">${this.los.has(i) ? "🔌 Ader wieder anklemmen" : "✂ Ader abziehen"}</button>` : ""}` : `<b>Gateway:</b> ${zustand}<br><b>Alarmkontakt zur FST:</b> ${s.gsmAlarm() ? "OFFEN" : "geschlossen"}${s.fernAus ? " → <b>Fernabschaltung: Aufzug gesperrt</b>" : ""}<br><b>Notruf:</b> ${PHASE[nr.phase]}<br><small>${this.brille() ? "Ader antippen: nur sie leuchtet." : "👓 Brille aufsetzen, um Adern zu verfolgen und abzuziehen."} Netzstecker, Akku, SIM und Antenne antippen. Notruftaster gedrückt halten.</small>`;
  }
}
function zeichnung() {
  const r = (x, y, w, h, c, attr = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${c}" ${attr}/>`;
  const t2 = (x, y, s2, c = "") => `<text x="${x}" y="${y}" class="${c}">${s2}</text>`;
  const kl = (x, y, name2) => `<circle cx="${x}" cy="${y}" r="5" class="nr-kl"/>` + t2(x, y - 8, name2, "kl");
  const taster = (x, y, von, name2, sek) => `<g data-halt="${von}" class="nr-taster"><circle cx="${x}" cy="${y}" r="24" class="nr-knopf"/><circle cx="${x}" cy="${y}" r="29" pathLength="100" class="nr-ring" style="animation-duration:${sek}s"/>` + t2(x, y + 6, "🔔", "gross") + t2(x, y + 46, `${name2} (${sek} s halten)`) + "</g>";
  let s = r(10, 6, 186, 464, "nr-feld") + t2(100, 248, "Schaltschrank", "kopf") + r(260, 80, 90, 90, "nr-dose") + t2(305, 75, "Steckdose X600", "kopf") + r(240, 200, 370, 375, "nr-gw") + t2(520, 505, "Notruf-Gateway B60", "kopf") + t2(520, 522, "(Deckel ab)", "kopf") + r(760, 105, 102, 302, "nr-feld") + t2(811, 100, "Inspektionskasten", "kopf") + r(905, 145, 85, 205, "nr-nrt") + t2(947, 139, "Sprechstelle FK-B60", "kopf") + r(688, 24, 32, 612, "nr-mantel") + t2(704, 656, "Hängekabel zum Fahrkorb", "kopf");
  s += r(20, 96, 50, 60, "nr-bau") + t2(45, 91, "F9") + r(20, 24, 50, 46, "nr-bau") + t2(45, 19, "G2 (aus F21)") + r(480, 648, 104, 48, "nr-bau") + t2(532, 669, "Telefon", "w") + t2(532, 685, "Triebwerksraum", "w");
  s += r(262, 230, 84, 100, "nr-netzteil") + t2(304, 284, "Netzteil", "w") + t2(304, 300, "230/12 V", "w") + r(520, 216, 76, 66, "nr-funk") + t2(558, 254, "Funkmodul", "w") + r(356, 402, 58, 18, "nr-f1") + t2(385, 396, "F1 T1A", "w") + r(455, 402, 60, 22, "nr-x") + t2(485, 396, "X402", "w") + r(296, 428, 54, 18, "nr-x") + t2(368, 441, "BAT", "w") + r(548, 402, 22, 22, "nr-x") + t2(559, 396, "SW401", "w");
  const zug = (p, f2, i) => `<path d="${p}" data-i="${i}" class="nr-a" style="stroke:${f2}"/><path d="${p}" class="nr-hit" data-a="${i}"/>`;
  s += NR_ADERN.map((a, i) => zug(a.p, a.f, i) + (a.p2 ? zug(a.p2, a.f2 ?? a.f, i) : "")).join("");
  for (const [x, y, n] of [
    [170, 36, "-X25.1"],
    [170, 62, "-X25.6"],
    [170, 102, "-X5.25"],
    [170, 126, "-X5.24"],
    [170, 150, "-X5.23"],
    [170, 320, "-X24.15"],
    [170, 360, "FST X1.9"],
    [170, 420, "-X40.7"],
    [170, 450, "-X40.6"],
    [800, 130, "-X13.1"],
    [800, 170, "-X13.2"],
    [800, 220, "-X30.20 / X17.3"],
    [800, 260, "-X30.8 / X17.4"],
    [800, 300, "-X30.13"],
    [800, 360, "-X13.3"],
    [800, 390, "-X13.4"]
  ]) s += kl(x, y, n);
  s += r(402, 548, 46, 24, "nr-klemme") + t2(425, 541, "MRT", "w") + r(470, 548, 52, 24, "nr-klemme") + t2(496, 541, "NRT", "w") + r(574, 548, 46, 24, "nr-klemme") + t2(584, 541, "ALARM", "w");
  s += `<g data-griff="stecker" class="nr-griff nr-stecker">${r(277, 92, 56, 66, "nr-plug")}${t2(385, 124, "Netzstecker", "kl")}</g><g data-griff="akku" class="nr-griff nr-akku">${r(262, 470, 130, 80, "nr-bat")}${t2(327, 506, "Akku", "w")}<text x="327" y="526" class="w nr-akkutext"></text></g><g data-griff="sim" class="nr-griff nr-sim">${r(528, 308, 66, 44, "nr-simk")}${t2(561, 335, "SIM")}${t2(561, 368, "SIM-Halter", "kl w")}</g><g data-griff="antenne" class="nr-griff nr-ant"><path d="M640 146V100" class="nr-stab"/>${r(626, 146, 28, 22, "nr-fme")}${t2(640, 92, "Antenne", "kl")}</g>`;
  s += `<circle cx="400" cy="300" r="11" class="nr-led nr-power"/>` + t2(400, 328, "POWER", "w") + `<circle cx="470" cy="300" r="11" class="nr-led nr-gsm"/>` + t2(470, 328, "GSM", "w");
  s += `<circle cx="928" cy="165" r="10" class="nr-gelb"/><circle cx="966" cy="165" r="10" class="nr-gruen"/>` + taster(774, 520, "dach", "Dach", 3) + taster(947, 500, "kabine", "Kabine", 5) + taster(110, 640, "grube", "Grube", 3);
  return s + '<g class="nr-hl"></g>';
}
const DET_TABS = [["gb", "Begrenzer"], ["sa", "Seilaufhängung"], ["fh", "Fanghebel"], ["sg", "Spanngewicht"], ["es", "Notendschalter"]];
const VMAX = 1.15;
const tip = (s) => ` data-tip="${s}"`;
const tx = (x, y, s, a = "start") => `<text x="${x}" y="${y}" class="dt-t" text-anchor="${a}">${s}</text>`;
const zeig = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" class="dt-l"/>`;
const mutter = (x, y, r = 6) => {
  let d = "";
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 3 * i + Math.PI / 6;
    d += (i ? "L" : "M") + (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1);
  }
  return `<path d="${d}Z" class="dt-verz"/>`;
};
const bolzen = (x, y) => `<circle cx="${x}" cy="${y}" r="7" class="dt-verz"/><circle cx="${x}" cy="${y}" r="3" class="dt-dunkel"/><path d="M${x - 9} ${y + 2}h18" class="dt-splint"/>`;
function feder(x1, y1, x2, y2, w = 8, n = 8) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
  let d = `M${x1.toFixed(1)} ${y1.toFixed(1)}`;
  for (let i = 1; i <= n; i++) {
    const f2 = (i - 0.5) / n, s = i % 2 ? w : -w;
    d += `L${(x1 + (x2 - x1) * f2 + nx * s).toFixed(1)} ${(y1 + (y2 - y1) * f2 + ny * s).toFixed(1)}`;
  }
  return d + `L${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
const CX$1 = 210, CY = 140, R$1 = 70;
function gb() {
  let nock = "";
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * Math.PI / 180, r0 = R$1 - 2, r1 = R$1 - 9;
    nock += `<path d="M${(CX$1 + r0 * Math.cos(a)).toFixed(1)} ${(CY + r0 * Math.sin(a)).toFixed(1)}L${(CX$1 + r1 * Math.cos(a)).toFixed(1)} ${(CY + r1 * Math.sin(a)).toFixed(1)}L${(CX$1 + r1 * Math.cos(a + 0.18)).toFixed(1)} ${(CY + r1 * Math.sin(a + 0.18)).toFixed(1)}Z" class="dt-dunkel"/>`;
  }
  return `<rect x="20" y="262" width="380" height="22" class="dt-blau"${tip("Blauer Maschinenrahmen über den Schienen")}/>
  <rect x="140" y="62" width="140" height="170" rx="10" class="dt-schwarz"${tip("Schwarzes Lagerschild hinter der Scheibe")}/>
  <path id="d-seilL" d="M${CX$1 - R$1} ${CY}V330" class="dt-seil"${tip("Begrenzerseil zur Spannrolle in der Grube")}/><path id="d-seilR" d="M${CX$1 + R$1} ${CY}V330" class="dt-seil"${tip("Begrenzerseil zum Fanghebel an der Kabine")}/>
  <g id="d-gbs"${tip("Gelbe Seilscheibe R 200: dreht mit der Kabinengeschwindigkeit, das Begrenzerseil liegt in der Rille")}>
    <circle cx="${CX$1}" cy="${CY}" r="${R$1}" class="dt-gelb"/><circle cx="${CX$1}" cy="${CY}" r="${R$1 - 4}" class="dt-rille"/>${nock}
    <circle cx="${CX$1}" cy="${CY}" r="46" class="dt-gelb2"/><text x="${CX$1}" y="${CY + 38}" class="dt-t" text-anchor="middle">R 200</text>
    <g id="d-fa"><rect x="${CX$1 - 6}" y="${CY - 42}" width="12" height="32" rx="5" class="dt-rot"${tip("Fliehgewicht: schwenkt mit steigender Drehzahl nach außen und stößt die Klinke an")}/><circle cx="${CX$1}" cy="${CY - 14}" r="3" class="dt-verz"/></g>
    <g id="d-fb"><rect x="${CX$1 - 6}" y="${CY + 10}" width="12" height="32" rx="5" class="dt-rot"${tip("Fliehgewicht (Gegenstück)")}/><circle cx="${CX$1}" cy="${CY + 14}" r="3" class="dt-verz"/></g>
    <path id="d-ff" class="dt-feder"${tip("Zugfeder zwischen den Fliehgewichten: bestimmt die Auslösedrehzahl")}/>
    <circle cx="${CX$1}" cy="${CY}" r="8" class="dt-verz"/><circle cx="${CX$1}" cy="${CY}" r="3" class="dt-dunkel"/>
  </g>
  <rect x="150" y="214" width="120" height="34" rx="3" class="dt-schwarz"${tip("Schwarzes Gehäuse unter der Scheibe")}/>
  <g id="d-rolle"${tip("Kleine Seil-Andrückrolle: hält das Seil in der Rille")}><circle cx="${CX$1}" cy="${CY + R$1 + 8}" r="8" class="dt-dunkel2"/><path d="M${CX$1 - 8} ${CY + R$1 + 8}h16M${CX$1} ${CY + R$1}v16" class="dt-speiche"/></g>
  <path d="M128 52H300V76" class="dt-deckel"${tip("Verzinktes Winkelblech über der Scheibe: 3 Muttern oben, 2 Löcher")}/>${mutter(160, 52)}${mutter(215, 52)}${mutter(270, 52)}
  <circle cx="188" cy="60" r="3" class="dt-loch"/><circle cx="242" cy="60" r="3" class="dt-loch"/>
  <g id="d-klinke"${tip("Rotbraune Klinke: greift in die Nocken der Scheibe und blockiert sie – das Seil bleibt stehen")}>
    <path d="M76 188L100 178L146 160L148 168L104 188L80 196Z" class="dt-rotbraun"/>${bolzen(100, 182)}</g>
  <rect x="62" y="118" width="44" height="40" rx="2" class="dt-verz"${tip("Y101 Fernauslösemagnet: verzinkter Würfel, zieht bei Spannung an (Taster S101 im Schrank)")}/><text x="84" y="142" class="dt-t" text-anchor="middle">Y101</text>
  <rect x="68" y="102" width="32" height="16" rx="2" class="dt-schwarz"${tip("Schwarzer Ventilstecker")}/><path d="M84 102C84 80 40 86 30 60" class="dt-kabel"${tip("Graues Kabel zum Schaltschrank (-X35)")}/>
  <rect id="d-st" x="80" y="158" width="8" height="16" class="dt-verz2"${tip("Runder Stößel: drückt auf die Blechlasche der Klinke")}/>
  <g${tip("S3.1 Begrenzerschalter: schwarzes Gehäuse, weiße Verschraubung, kleine Feder. Öffnet, wenn die Klinke einfällt. Zurück: FST Testmenü „Fang Reset“.")}>
    <rect x="52" y="214" width="46" height="40" rx="3" class="dt-schwarz"/><rect x="66" y="254" width="18" height="8" class="dt-weiss"/><path d="M75 262C75 280 50 285 40 300" class="dt-kabel"/>
    <rect id="d-s31p" x="72" y="198" width="6" height="18" class="dt-verz2"/><path id="d-s31f" class="dt-feder"/>
    <circle id="d-s31i" cx="88" cy="244" r="4" class="dt-ind"/></g>
  ${zeig(300, 98, 268, 110)}${tx(302, 100, "Auslösenocken")}${zeig(300, 122, 228, 132)}${tx(302, 124, "Fliehgewichte + Feder")}
  ${tx(306, 46, "Abdeckwinkel")}${zeig(300, 238, 218, 222)}${tx(302, 240, "Andrückrolle")}
  ${tx(8, 184, "Klinke")}${tx(8, 98, "Stecker")}${tx(8, 236, "S3.1")}${tx(284, 312, "zum Fanghebel ↓")}${tx(30, 312, "↓ zur Spannrolle")}<text id="d-gbt" x="8" y="20" class="dt-t"></text>`;
}
const HX = (i) => 65 + i * 48;
function sa() {
  let s = `<rect x="20" y="104" width="380" height="26" class="dt-blau"${tip("Blauer Rahmen (Treibwerksträger) mit den Aufhängungen")}/>`;
  for (let i = 0; i < 7; i++) {
    const x = HX(i);
    s += `<path d="M${x} 10V214" class="dt-stange"${tip("Gewindestange durch den Rahmen")}/><rect x="${x - 18}" y="98" width="36" height="6" class="dt-verz"${tip("Verzinkter Federteller (unten)")}/><path id="d-sf${i}" class="dt-feder dt-dick"${tip("Große schwarze Druckfeder: gleicht die Seilkräfte aus, wird bei Last kürzer")}/><g id="d-sk${i}"><rect x="${x - 18}" y="0" width="36" height="6" class="dt-verz"${tip("Federteller oben")}/>${mutter(x, -6)}${mutter(x, -16, 5)}<path d="M${x - 10} -24h20" class="dt-splint"${tip("Splint gegen Losdrehen")}/></g><path d="M${x - 9} 140L${x + 9} 140L${x + 6} 196L${x - 6} 196Z" class="dt-verz"${tip("Keilschloss (verzinkt): das Seil läuft um einen Keil und klemmt sich unter Last selbst fest")}/><circle cx="${x}" cy="148" r="5" class="dt-auge"${tip("Auge des Keilschlosses")}/><path d="M${x} 196V300" class="dt-seil2"${tip("Tragseil zur Kabine")}/><path d="M${x + 5} 196V216" class="dt-seil2"${tip("Totes Seilende, zurückgeführt")}/><rect x="${x - 6}" y="214" width="16" height="10" rx="2" class="dt-messing"${tip("Messing-Seilklemme (U-Bügel mit zwei Muttern): sichert das tote Seilende")}/>${mutter(x - 6, 219, 3)}${mutter(x + 10, 219, 3)}<rect x="${x - 3}" y="236" width="6" height="6" class="dt-weiss"/><rect x="${x - 3}" y="242" width="6" height="6" class="dt-schwarz"${tip("Markierungsband am Seil: zeigt, ob ein Seil im Keilschloss rutscht")}/>`;
  }
  let d = `M${HX(0)} 148`;
  for (let i = 1; i < 7; i++) d += `Q${(HX(i - 1) + HX(i)) / 2} 160 ${HX(i)} 148`;
  d += `C${HX(6) + 30} 150 ${HX(6) + 30} 182 ${HX(6)} 182H${HX(0)}C${HX(0) - 30} 182 ${HX(0) - 30} 150 ${HX(0)} 148`;
  s += `<path d="${d}" class="dt-ohrring"${tip("„Ohrring“: Stahldrahtring mit Schnappverschluss durch die Augen aller Keilschlösser – kein Schloss kann sich verdrehen oder lösen")}/><rect x="${HX(0) - 27}" y="164" width="9" height="14" rx="3" class="dt-verz2"${tip("Schnappverschluss des Ohrrings")}/>`;
  return `<g transform="translate(0 30)">${s}</g>${tx(10, 18, "Druckfedern auf Tellern, Muttern mit Splinten")}${tx(10, 312, "Keilschlösser mit Ohrring, Messingklemmen, Markierung")}<text id="d-sat" x="410" y="18" class="dt-t" text-anchor="end"></text>`;
}
function fh() {
  return `<rect x="350" y="0" width="14" height="320" class="dt-schiene"${tip("Führungsschiene (T-Profil)")}/>
  <rect x="290" y="10" width="40" height="300" class="dt-blau"${tip("Fangrahmen der Kabine (blau)")}/>
  <rect x="314" y="200" width="36" height="92" rx="3" class="dt-verz"${tip("Fanggehäuse an der Schiene")}/>
  <g id="d-keil"><path d="M328 282L349 282L349 214L336 228Z" class="dt-keil"${tip("Fangkeil: wird hochgezogen und klemmt die Kabine an der Schiene fest")}/></g>
  <path id="d-gbseil" d="M110 0V112" class="dt-seil"${tip("Begrenzerseil vom Begrenzer oben")}/>
  <path d="M60 64H180" class="dt-blau2"${tip("Haltewinkel für die Federstange")}/>
  <path id="d-fhf" class="dt-feder dt-dick"${tip("Druckfeder auf einer Stange: hält den Hebel in Ruhelage")}/>
  <g id="d-hebel">
    <path d="M100 136H256" class="dt-hebel"${tip("Fanghebel (verzinkter Flachstahl)")}/>
    <rect x="102" y="108" width="16" height="34" rx="3" class="dt-schwarz"${tip("Schwarze Hülse: hier endet das Begrenzerseil")}/>${bolzen(110, 136)}
    <path d="M150 136V70" class="dt-stange"${tip("Federstange")}/>
    <path d="M226 118L274 150" class="dt-hebel2"${tip("Zweiter verzinkter Flachhebel quer darüber auf dem Drehbolzen")}/>
  </g>${bolzen(250, 136)}
  <path id="d-zug" class="dt-stange2"${tip("Zugstange: hebt beim Auslösen die Fangkeile an")}/>
  <g${tip("S7.1 Fangschalter: öffnet, wenn die Fangkeile hochgezogen sind")}><rect x="222" y="270" width="40" height="30" rx="3" class="dt-grau"/><circle id="d-s71i" cx="252" cy="285" r="4" class="dt-ind"/></g>
  ${tx(10, 130, "Seil-Hülse")}${tx(10, 60, "Druckfeder")}${tx(222, 264, "S7.1")}${tx(284, 206, "Fangkeil", "end")}<text id="d-fht" x="10" y="20" class="dt-t"></text>`;
}
const AX = 362, AY = 176;
function sg() {
  return `<rect x="0" y="292" width="420" height="28" class="dt-boden"/><rect x="390" y="0" width="14" height="292" class="dt-schiene"${tip("Führungsschiene")}/>
  <path id="d-sgsl" class="dt-seil"${tip("Begrenzerseil, abwärts vom Begrenzer")}/><path id="d-sgsr" class="dt-seil"${tip("Begrenzerseil, hoch zum Fanghebel")}/>
  <rect x="352" y="150" width="38" height="60" class="dt-blau"${tip("Halter an der Schiene mit Drehpunkt")}/>
  <g id="d-arm"><path d="M${AX} ${AY}H70" class="dt-arm"${tip("Blauer Schwenkarm")}/>
    <g id="d-sgr"${tip("Gelbe Spannrolle Ø 200: das Begrenzerseil läuft unten herum")}><circle cx="230" cy="${AY}" r="40" class="dt-gelb"/><circle cx="230" cy="${AY}" r="36" class="dt-rille"/><path d="M190 ${AY}h80M230 ${AY - 40}v80" class="dt-speiche"/><circle cx="230" cy="${AY}" r="6" class="dt-verz"/></g>
    <rect x="40" y="160" width="50" height="50" rx="2" class="dt-blau"${tip("Gewicht am Armende: spannt das Seil")}/></g>${bolzen(AX, AY)}
  <g${tip("S10.1 Schlaffseilschalter am Drehpunkt: öffnet, wenn der Arm absinkt (Seil gelängt oder gerissen)")}><rect x="330" y="96" width="44" height="40" rx="3" class="dt-grau"/><rect x="342" y="136" width="18" height="8" class="dt-weiss"/><circle id="d-s101i" cx="364" cy="106" r="4" class="dt-ind"/><path id="d-s101h" d="M352 136L352 168" class="dt-stange"/></g>
  ${tx(40, 226, "Gewicht")}${tx(330, 90, "S10.1")}<text id="d-sgt" x="10" y="20" class="dt-t"></text>`;
}
const PX = 150, PY = 150, RX0 = 205, RY0 = 95;
function es() {
  return `<rect x="20" y="0" width="34" height="320" class="dt-blau"${tip("Kabinenrahmen (fährt mit)")}/><path d="M54 160H110" class="dt-blau2"${tip("Blaue Konsole seitlich am Kabinenrahmen")}/>
  <g id="d-kurve"><path d="M209 -700V-20L240 20V400" class="dt-kurve"${tip("Schaltkurve (Nocke) im Schacht: ab 12 cm über bzw. unter der Endhaltestelle drückt sie die Rolle weg")}/></g>
  <rect x="104" y="128" width="50" height="70" rx="4" class="dt-grau"${tip("S6.1 Notendschalter: graues Schaltergehäuse")}/><rect x="120" y="198" width="18" height="10" class="dt-weiss"${tip("Weiße Verschraubung")}/><path d="M129 208C129 240 90 250 60 270" class="dt-kabel"/>
  <circle id="d-es-i" cx="118" cy="140" r="4" class="dt-ind"/>
  <g id="d-eshebel"><path d="M${PX} ${PY}L${RX0} ${RY0}" class="dt-hebel"${tip("Schalthebel")}/>
    <g id="d-esrolle"${tip("Schwarze Gummirolle mit Speichen: läuft an der Schaltkurve auf")}><circle cx="${RX0}" cy="${RY0}" r="16" class="dt-gummi"/><path d="M${RX0 - 16} ${RY0}h32M${RX0} ${RY0 - 16}v32" class="dt-speiche"/><circle cx="${RX0}" cy="${RY0}" r="4" class="dt-verz"/></g></g>${bolzen(PX, PY)}
  ${tx(104, 222, "S6.1")}${tx(300, 40, "Schachtwand")}<text id="d-est" x="10" y="20" class="dt-t"></text>`;
}
const ZEICHNUNG = { gb, sa, fh, sg, es };
class Details {
  constructor(svg) {
    __publicField(this, "vAlt", 0);
    __publicField(this, "a", 0);
    __publicField(this, "fh", 0);
    __publicField(this, "arm", 0);
    __publicField(this, "es", 0);
    __publicField(this, "svg");
    __publicField(this, "tab", "gb");
    this.svg = svg;
  }
  zeige(t2) {
    this.tab = t2;
    this.svg.innerHTML = ZEICHNUNG[t2]();
  }
  set(id, attr, v) {
    var _a3;
    (_a3 = this.svg.querySelector("#" + id)) == null ? void 0 : _a3.setAttribute(attr, v);
  }
  an(id, cls, on) {
    var _a3;
    (_a3 = this.svg.querySelector("#" + id)) == null ? void 0 : _a3.classList.toggle(cls, on);
  }
  text(id, s) {
    const t2 = this.svg.querySelector("#" + id);
    if (t2) t2.textContent = s;
  }
  update(s, dt) {
    if (dt > 0) {
      this.a += ((s.v - this.vAlt) / dt - this.a) * Math.min(1, dt * 8);
      this.vAlt = s.v;
    }
    const k2 = Math.min(1, dt * 6), weg2 = s.carY, rad = Math.PI / 180;
    const s31 = s.glied("S3.1").closed, klinke = !s31 || s.y101T > 0;
    switch (this.tab) {
      case "gb": {
        this.set("d-gbs", "transform", `rotate(${(-weg2 / 0.1 / rad % 360).toFixed(1)} ${CX$1} ${CY})`);
        const phi = klinke ? 26 : 24 * Math.min(1, (s.v / VMAX) ** 2), p = phi * rad;
        this.set("d-fa", "transform", `rotate(${phi.toFixed(1)} ${CX$1} ${CY - 14})`);
        this.set("d-fb", "transform", `rotate(${phi.toFixed(1)} ${CX$1} ${CY + 14})`);
        const xa = CX$1 + 24 * Math.sin(p), ya = CY - 14 - 24 * Math.cos(p);
        this.set("d-ff", "d", feder(xa, ya, 2 * CX$1 - xa, 2 * CY - ya, 4, 12));
        this.set("d-rolle", "transform", `rotate(${(weg2 / 8e-3 / rad % 360).toFixed(1)} ${CX$1} ${CY + R$1 + 8})`);
        this.set("d-klinke", "transform", klinke ? "" : "rotate(14 100 182)");
        this.set("d-st", "transform", s.y101T > 0 ? "translate(0 8)" : "");
        this.set("d-s31p", "transform", klinke ? "translate(0 6)" : "");
        this.set("d-s31f", "d", feder(75, 204 + (klinke ? 6 : 0), 75, 214, 5, 5));
        this.an("d-s31i", "auf", !s31);
        this.set("d-seilL", "stroke-dashoffset", (-weg2 * 60).toFixed(1));
        this.set("d-seilR", "stroke-dashoffset", (weg2 * 60).toFixed(1));
        this.text("d-gbt", `v = ${Math.abs(s.v).toFixed(2)} m/s · Auslösung bei ${VMAX} m/s · S3.1 ${s31 ? "zu" : "OFFEN"}${s.y101T > 0 ? " · Y101 zieht an" : ""}`);
        break;
      }
      case "sa": {
        const F = (600 + 675 * s.last) * (9.81 + this.a) / 14;
        for (let i = 0; i < 7; i++) {
          const x = HX(i), h = 64 - 0.018 * F * (1 + (i % 3 - 1) * 0.04), top = 98 - h;
          this.set("d-sf" + i, "d", feder(x, 98, x, top, 13, 9));
          this.set("d-sk" + i, "transform", `translate(0 ${(top - 6).toFixed(1)})`);
        }
        this.text("d-sat", `≈ ${(F / 1e3).toFixed(2)} kN je Seil · Beladung ${Math.round(s.last * 100)} %`);
        break;
      }
      case "fh": {
        const zu = s.fangY !== null;
        this.fh += ((zu ? 1 : 0) - this.fh) * k2;
        const th = 12 * this.fh, r = th * rad;
        this.set("d-hebel", "transform", `rotate(${th.toFixed(2)} 250 136)`);
        this.set("d-gbseil", "d", `M110 0V${(112 - 140 * Math.sin(r)).toFixed(1)}`);
        this.set("d-fhf", "d", feder(150, 64, 150, 132 - 100 * Math.sin(r), 9, 9));
        const yz = 136 - 60 * Math.sin(r);
        this.set("d-zug", "d", `M190 ${yz.toFixed(1)}V${(240 - 20 * this.fh).toFixed(1)}H336`);
        this.set("d-keil", "transform", `translate(0 ${(-20 * this.fh).toFixed(1)})`);
        this.an("d-keil", "ein", this.fh > 0.5);
        this.set("d-gbseil", "stroke-dashoffset", (weg2 * 60).toFixed(1));
        this.an("d-s71i", "auf", !s.glied("S7.1").closed);
        this.text("d-fht", zu ? "Begrenzer blockiert: das Seil hält den Hebel fest, die Keile greifen" : "Ruhelage: die Feder hält den Hebel unten");
        break;
      }
      case "sg": {
        const schlaff = !s.glied("S10.1").closed;
        this.arm += ((schlaff ? 14 : 0) - this.arm) * k2;
        const a = this.arm * rad;
        this.set("d-arm", "transform", `rotate(${(-this.arm).toFixed(2)} ${AX} ${AY})`);
        this.set("d-sgr", "transform", `rotate(${(-weg2 / 0.1 / rad % 360).toFixed(1)} 230 ${AY})`);
        const cx = AX - 132 * Math.cos(a), cy = AY + 132 * Math.sin(a);
        this.set("d-sgsl", "d", `M${(cx - 40).toFixed(1)} 0V${cy.toFixed(1)}`);
        this.set("d-sgsr", "d", `M${(cx + 40).toFixed(1)} 0V${cy.toFixed(1)}`);
        this.set("d-sgsl", "stroke-dashoffset", (weg2 * 60).toFixed(1));
        this.set("d-sgsr", "stroke-dashoffset", (-weg2 * 60).toFixed(1));
        this.set("d-s101h", "transform", `rotate(${(-this.arm * 0.6).toFixed(2)} 352 136)`);
        this.an("d-s101i", "auf", schlaff);
        this.text("d-sgt", schlaff ? "Arm abgesackt: S10.1 offen (Seil gelängt?)" : "Arm waagerecht: Seil gespannt, S10.1 zu");
        break;
      }
      case "es": {
        const oben = s.carY - floorY(N - 1), unten2 = floorY(0) - s.carY, obenNah = oben >= unten2, u = obenNah ? oben : unten2;
        const T2 = Math.max(-2e3, Math.min(2e3, obenNah ? RY0 + (u - 0.12) * 400 : RY0 - (u - 0.12) * 400));
        this.set("d-kurve", "transform", obenNah ? `translate(0 ${T2.toFixed(1)})` : `translate(0 ${T2.toFixed(1)}) scale(1 -1)`);
        this.es += ((s.glied("S6.1").closed ? 0 : 1) - this.es) * k2;
        this.set("d-eshebel", "transform", `rotate(${(-12 * this.es).toFixed(2)} ${PX} ${PY})`);
        if (this.es > 0.05) this.set("d-esrolle", "transform", `rotate(${(weg2 / 0.04 / rad % 360).toFixed(1)} ${RX0} ${RY0})`);
        this.an("d-es-i", "auf", !s.glied("S6.1").closed);
        this.text("d-est", u >= 0 ? `${(u * 100).toFixed(0)} cm ${obenNah ? "über" : "unter"} der Endhaltestelle (S6.1 öffnet ab 12 cm)` : `${(-u).toFixed(2)} m bis zur ${obenNah ? "obersten" : "untersten"} Haltestelle (S6.1 öffnet 12 cm dahinter)`);
        break;
      }
    }
  }
}
const VW = 1640, VH = 1120;
const TOPM = floorY(N - 1) + 3.4;
const Y$1 = (m) => 1080 - m * 52;
const CAB = { x0: 900, x1: 1460, y0: 40, y1: 1100 };
const VL = 925, VR$1 = 1435;
const DUCT = [62, 200, 322, 464, 630, 715, 835, 945, 1075];
const RX$2 = 114, BAND = 22;
const PBX = 528;
const HKX = 160, HKC = 200, HKF = 8.6, HKL = 9.2;
const CAR0 = Y$1(floorY(0));
const GBX = 142, GBY = 84, TSX = 347;
const SL = 185, SR = TSX - 14, RR = 6.5, RY$1 = 35;
const pad$1 = (k2) => String(k2).padStart(2, "0");
const DL = 80, DC = 170, VW2 = VW + DC;
const XV = (x) => x + (x >= 890 ? DC : x >= 505 ? DL : 0);
const SPUR = 1.9, USVX = 1468, USVY = 818;
const EX$2 = [0, 0], EY$1 = [];
const LAGE = /* @__PURE__ */ new Map();
let OBEN$1 = 0;
const zusatz = (v, mitte, e, halb) => v > mitte + halb ? e : v >= mitte - halb ? e / 2 : 0;
function Z(x, y) {
  if (x < 890) return [XV(x), y];
  return [XV(x) + zusatz(x, VL, EX$2[0], 8) + zusatz(x, VR$1, EX$2[1], 8), EY$1.reduce((a, e, k2) => a + zusatz(y, DUCT[k2], e, 12), y)];
}
const KETTE = new Sim().chain;
const gi = (bmk) => KETTE.findIndex((g) => g.bmk === bmk);
const skO = (bmk) => SK_NETZ(gi(bmk)), skU = (bmk) => SK_NETZ(gi(bmk) + 1);
const SK_ENDE = SK_NETZ(KETTE.length);
const live = (s, n) => liveNetze(s).has(n);
const sch = (id) => (s) => !!s.schuetze()[id];
function glied(bmk, zone2, kind, x, y, w, h, o = {}) {
  const g = KETTE[gi(bmk)];
  return {
    id: bmk,
    name: `${bmk} ${g.name}`,
    zone: zone2,
    kind,
    x,
    y,
    w,
    h,
    o: [skO(bmk)],
    u: [skU(bmk)],
    an: (s) => s.glied(bmk).closed,
    zustand: (s) => s.glied(bmk).closed ? "Kontakt geschlossen" : "OFFEN – Sicherheitskreis unterbrochen",
    zweck: `${g.zweck} (${g.ort}, ${g.blatt})`,
    ...o
  };
}
const umschalten = (bmk) => (s) => {
  const g = s.glied(bmk);
  g.closed = !g.closed;
};
const sicherung = (id, x, y, pole, nenn, o, u, name2, zweck) => ({
  id,
  name: name2,
  zone: "cab",
  kind: "ls",
  x,
  y,
  w: 18 * pole,
  h: 92,
  o,
  u,
  nenn,
  zweck,
  an: (s) => s.sich[id],
  zustand: (s) => s.sich[id] ? "EIN" : "AUS",
  click: (s) => {
    s.sich[id] = !s.sich[id];
    return `${id} ${s.sich[id] ? "EIN" : "AUS"}`;
  }
});
const schuetz = (id, x, y, h, o, u, name2, zweck, zeit = false) => ({
  id,
  name: name2,
  zone: "cab",
  kind: "schuetz",
  x,
  y,
  w: 46,
  h,
  o,
  u,
  zweck,
  zeit,
  an: sch(id),
  zustand: (s) => sch(id)(s) ? "angezogen (grün)" : "abgefallen (rot)"
});
const klemme = (id, x, o, u, name2, zweck, y = 648, h = 52) => ({ id, name: name2, zone: "cab", kind: "klemme", x, y, w: 10 * Math.max(o.length, u.length), h, o, u, zweck });
const SKN = Array.from({ length: KETTE.length }, (_, i) => SK_NETZ(i + 1));
const PE_U = ["PE.Tuer", "PE.Platte", "PE.G1", "PE.Z1", "PE.F120", "PE.X0", "PE.X70", "PE.X110", "PE.X31", "PE.FU", "PE.USV", "PE.E72", "PE.E123"];
const held = (dir) => (s, down) => {
  s.held = down ? dir : s.held === dir ? null : s.held;
};
const DEVS = [
  // Reihe 1: Notbetrieb oben
  sicherung("F1001", 950, 88, 1, "C3", ["USV2.L"], ["L.F1001"], "F1001 Sicherung Notbetrieb-USV", "Sichert den Ausgang der Notbetrieb-USV für S1000, K1000 und den Notbetrieb-Monitor (Blatt 7)."),
  sicherung("F1002", 974, 88, 1, "C10", ["USV.L"], ["L.F1002"], "F1002 Sicherung Evakuierungs-USV", "Sichert den USV-Ausgang. Daran hängen über Q1 dauernd die ganze Steuerung und bei der Evakuierung über K1000.1 der Umrichter (Blatt 8). AUS = Steuerung tot."),
  schuetz(
    "K1000.1",
    1004,
    92,
    88,
    ["L.F1002", "N.USV"],
    ["L1.FU", "L2.FU"],
    "K1000.1 Schütz Notbetrieb (mit Zeitrelais)",
    "Bei Netzausfall: schaltet den Umrichter auf die USV, gegen K1002 verriegelt. Fällt 10 s nach der Evakuierung ab.",
    true
  ),
  schuetz(
    "K1002",
    1060,
    92,
    88,
    ["L1.Q1", "L2.Q1", "L3.Q1", "N.USV"],
    ["L1.FU", "L2.FU", "L3.FU"],
    "K1002 Schütz Normalbetrieb (mit Zeitrelais)",
    "Zieht an, solange F110 alle drei Phasen sieht. Speist den Umrichter aus dem Netz.",
    true
  ),
  {
    id: "F110",
    name: "F110 Phasenüberwachung",
    zone: "cab",
    kind: "phasen",
    x: 1118,
    y: 92,
    w: 36,
    h: 80,
    o: ["L1.Q1", "L2.Q1", "L3.Q1", "L.Lo"],
    u: [],
    an: (s) => ["L1.Q1", "L2.Q1", "L3.Q1"].every((n) => live(s, n)),
    zustand: (s) => ["L1.Q1", "L2.Q1", "L3.Q1"].every((n) => live(s, n)) ? "alle Phasen da, LED grün" : "Phase fehlt – K1002 fällt ab",
    zweck: "Überwacht L1, L2, L3 hinter Q1. Fehlt eine Phase, fällt K1002 ab und der Notbetrieb übernimmt."
  },
  { id: "B40", name: "B40 Thermostat Schaltschrank", zone: "cab", kind: "thermo", x: 1164, y: 96, w: 30, h: 60, o: [], u: [], zweck: "Schaltet die Schranklüftung bei zu hoher Temperatur." },
  schuetz("K140", 1204, 92, 84, ["L.K1000", "DC.A7.1", "L.S140"], ["L.K7", "DC.Y1.1", "N.F4"], "K140 Bremslüftung A", "Legt 230 V hinter K1000 an die Gleichrichter und die Gleichspannung an Bremsmagnet Y1.1. Lüftet nur mit K1000 oder S143."),
  schuetz("K141", 1258, 92, 84, ["L.K1000", "DC.A7.2", "L.S141"], ["L.K7", "DC.Y1.2", "N.F4"], "K141 Bremslüftung B", "Legt 230 V hinter K1000 an die Gleichrichter und die Gleichspannung an Bremsmagnet Y1.2. Lüftet nur mit K1000 oder S143."),
  {
    id: "H71",
    name: "H71 Schrankleuchte",
    zone: "cab",
    kind: "lampe",
    x: 1316,
    y: 100,
    w: 92,
    h: 22,
    o: ["L.F21", "N.F21", "PE.X70"],
    u: [],
    an: (s) => live(s, "L.F21"),
    zweck: "Beleuchtung im Schrank, hängt an F21 (fremdgespeist, vor Q1)."
  },
  // Tableau oben
  {
    id: "MON",
    name: "Notbetrieb-Monitor",
    zone: "cab",
    kind: "monitor",
    x: 950,
    y: 216,
    w: 126,
    h: 92,
    o: ["L.F1001"],
    u: [],
    zweck: "Zeigt bei Netzausfall: Netz, USV, Lage der Kabine (Zone) und die leichte Fahrtrichtung für die Bremslüftung."
  },
  {
    id: "X110",
    name: "X110 Steckdose Schaltschrank",
    zone: "cab",
    kind: "dose",
    x: 1088,
    y: 238,
    w: 40,
    h: 40,
    o: ["L.F9", "N.F9", "PE.X110"],
    u: [],
    an: (s) => live(s, "L.F9"),
    zweck: "Service-Steckdose, über F9 vor Q1 gespeist."
  },
  {
    id: "S1000",
    name: "S1000 Notbetrieb EIN",
    zone: "cab",
    kind: "schalter",
    x: 1142,
    y: 228,
    w: 44,
    h: 62,
    o: ["L.Q1N"],
    u: ["L.S1000"],
    an: (s) => s.s1000,
    zustand: (s) => s.s1000 ? "EIN" : "AUS",
    click: (s) => {
      s.s1000 = !s.s1000;
      return `S1000 Notbetrieb ${s.s1000 ? "EIN" : "AUS"}`;
    },
    zweck: "Schaltet K1000 über die Notbetrieb-USV ein, aber nur bei Q1 AUS. Erst dann wirken die Bremslüfttaster S140/S141."
  },
  {
    id: "S140",
    name: "S140 Bremslüftung A (Taster)",
    zone: "cab",
    kind: "taster",
    x: 1198,
    y: 228,
    w: 40,
    h: 62,
    col: "#1b1b1b",
    o: [skO("S140"), "L1.F4"],
    u: [skU("S140"), "L.S140"],
    an: (s) => s.s140,
    zustand: (s) => s.s140 ? "gedrückt" : "los",
    hold: (s, d) => {
      s.s140 = d;
    },
    zweck: "Gedrückt halten (zusammen mit S141): Bremse lüftet, die Kabine fährt durch das Ungleichgewicht. Öffner im Sicherheitskreis."
  },
  {
    id: "S141",
    name: "S141 Bremslüftung B (Taster)",
    zone: "cab",
    kind: "taster",
    x: 1248,
    y: 228,
    w: 40,
    h: 62,
    col: "#1b1b1b",
    o: ["L1.F4"],
    u: ["L.S141"],
    an: (s) => s.s141,
    zustand: (s) => s.s141 ? "gedrückt" : "los",
    hold: (s, d) => {
      s.s141 = d;
    },
    zweck: "Zweiter Bremslüfttaster (Zweihandbedienung)."
  },
  // Tableau unten
  {
    id: "Q1",
    name: "Q1 Hauptschalter",
    zone: "cab",
    kind: "q1",
    x: 953,
    y: 338,
    w: 78,
    h: 96,
    o: ["L1.F1", "L2.F1", "L3.F1", "L.F1002", "L.F1001", "N.USV2"],
    u: ["L1.Q1", "L2.Q1", "L3.Q1", "L.Lo", "L.Q1N", "N.Q1N"],
    an: (s) => s.q1,
    zustand: (s) => s.q1 ? "EIN (I)" : "AUS (0)",
    click: (s) => {
      s.q1 = !s.q1;
      return `Hauptschalter ${s.q1 ? "EIN" : "AUS"}`;
    },
    zweck: "Schaltet Antrieb, USV-Eingang und die Steuerspannung aus der USV. Schachtlicht, Fahrkorblicht, Steckdosen und die USV-Ausgänge bleiben unter Spannung (orange Adern)!"
  },
  {
    id: "K72",
    name: "K72 Stromstoßrelais Schachtlicht",
    zone: "cab",
    kind: "relais",
    x: 1040,
    y: 346,
    w: 22,
    h: 80,
    col: "#c9ccd0",
    o: ["L.F9", "N.F9", "L.S72"],
    u: ["L.K72"],
    an: (s) => s.k72,
    zustand: (s) => s.k72 ? "Schachtlicht EIN" : "Schachtlicht AUS",
    click: (s) => {
      s.k72 = !s.k72;
      return `Schachtlicht ${s.k72 ? "EIN" : "AUS"}`;
    },
    zweck: "Schaltet das Schachtlicht, jeder Tastendruck (S72 Grube/Inspektion) wechselt."
  },
  sicherung("F4", 1070, 340, 2, "C6", ["L.F4V", "N.F4V"], ["L.F4H", "N.F4H"], "F4 Steuerung (FI/LS)", "Sichert Netzteil G1, Steuerung und Sicherheitskreis."),
  {
    ...sicherung("F4.1", 1110, 340, 1, "B2", ["L1.F4"], [SK_NETZ(1)], "F4.1 Sicherheitskreis", ""),
    an: (s) => s.glied("F4.1").closed,
    zustand: (s) => s.glied("F4.1").closed ? "EIN" : "AUS – Sicherheitskreis ohne Spannung",
    click: (s) => {
      umschalten("F4.1")(s);
      return `F4.1 ${s.glied("F4.1").closed ? "EIN" : "AUS"}`;
    },
    zweck: KETTE[0].zweck
  },
  sicherung("F5", 1132, 340, 1, "C6", ["L.Lo"], ["L.F5"], "F5 Türantriebe", "Hängt an der Steuerspannung aus der USV, die Türen gehen also auch bei Netzausfall. Speist die Türantriebe auf dem Fahrkorb über das Hängekabel (X31)."),
  sicherung("F9", 1157, 340, 2, "B10", ["LICHT.L", "LICHT.N"], ["L.F9", "N.F9"], "F9 Schachtlicht und Steckdosen", "Eigene Zuleitung über -X5 (vor Q1): bleibt bei Hauptschalter AUS an."),
  {
    ...sicherung("F21", 1194, 340, 2, "B6", ["LICHT.L", "LICHT.N"], ["L.F21", "N.F21"], "F21 Fahrkorblicht", "Eigene Zuleitung über -X5 (vor Q1): Fahrkorblicht bleibt bei Q1 AUS an. Vor Arbeiten an der Leuchte F21 AUS!"),
    an: (s) => s.f21,
    zustand: (s) => s.f21 ? "EIN" : "AUS",
    click: (s) => {
      s.f21 = !s.f21;
      return `F21 ${s.f21 ? "EIN" : "AUS"}`;
    }
  },
  sicherung("F1000.1", 1234, 340, 1, "C16", ["L1.Q1"], ["L.F1000"], "F1000.1 USV-Eingang", "Hinter Q1. AUS = Netzausfall für die USV (USV-Test): sie läuft dann auf Akku."),
  {
    id: "S21",
    name: "S21 Rückholsteuerung",
    zone: "cab",
    kind: "schalter",
    x: 1262,
    y: 342,
    w: 48,
    h: 64,
    o: [skO("S21"), skU("S77.5")],
    u: [skU("S21"), skU("S3.1")],
    an: (s) => s.s21,
    zustand: (s) => s.s21 ? "Rückholung EIN" : "Normal",
    click: (s) => {
      s.s21 = !s.s21;
      return `Rückholung ${s.s21 ? "EIN" : "AUS"}`;
    },
    zweck: "Rückholbetrieb: AUF/AB gedrückt halten, sonst ist der Sicherheitskreis offen. Fangschalter, Notendschalter und Begrenzerschalter werden überbrückt (nicht bei Inspektion)."
  },
  {
    id: "RAUF",
    name: "Rückholung AUF",
    zone: "cab",
    kind: "taster",
    x: 1318,
    y: 350,
    w: 40,
    h: 46,
    col: "#2a2a2a",
    o: [],
    u: [],
    an: (s) => s.held === "up" && s.s21,
    hold: held("up"),
    zweck: "Nur mit S21 EIN: Kabine fährt langsam aufwärts, solange gedrückt."
  },
  {
    id: "RAB",
    name: "Rückholung AB",
    zone: "cab",
    kind: "taster",
    x: 1366,
    y: 350,
    w: 40,
    h: 46,
    col: "#2a2a2a",
    o: [],
    u: [],
    an: (s) => s.held === "down" && s.s21,
    hold: held("down"),
    zweck: "Nur mit S21 EIN: Kabine fährt langsam abwärts, solange gedrückt."
  },
  // FST, Netzteile
  {
    id: "A1",
    name: "A1 Aufzugsteuerung FST-2XT",
    zone: "cab",
    kind: "fst",
    x: 950,
    y: 478,
    w: 236,
    h: 136,
    o: ["L1.F4", "N.F4", "DC.G1", "GND.G1", SK_ENDE],
    u: ["SIG.BUS", "DC.X24", "L.K1F", "N.K"],
    zustand: (s) => !s.on() ? "aus" : s.blockiert ? `Störabschaltung: ${s.blockiert}` : "in Betrieb",
    zweck: "Steuert die Anlage, liest alle Sicherheitskreis-Punkte. Bedienung rechts im Feld „Steuerung FST“."
  },
  {
    id: "G1",
    name: "G1 Netzteil 230 V → 24 V DC",
    zone: "cab",
    kind: "netzteil",
    x: 1210,
    y: 490,
    w: 74,
    h: 112,
    o: ["L1.F4", "N.F4", "PE.G1"],
    u: ["DC.G1", "GND.G1"],
    an: (s) => live(s, "DC.G1"),
    zweck: "Wandler: Die 230-V-Ader endet hier. Die 24-V-Adern dahinter sind ein eigener Stromkreis."
  },
  {
    id: "G2",
    name: "G2 Hilfsstromgerät (Akku)",
    zone: "cab",
    kind: "hilf",
    x: 1300,
    y: 490,
    w: 74,
    h: 112,
    o: ["L.F21", "N.F21"],
    u: ["DC.G2", "GND.G2"],
    an: () => true,
    zweck: "Wandler, aus F21 geladen. Gepufferte 24 V für Notruf und Notlicht, auch bei Stromausfall."
  },
  { id: "TUER", name: "Erdungsband Schranktür", zone: "cab", kind: "pe-punkt", x: 1446, y: 560, w: 10, h: 10, o: ["PE.Tuer"], u: [], zweck: "Schutzleiter zur Schranktür (Tür ist Metall)." },
  { id: "MP", name: "PE Montageplatte", zone: "cab", kind: "pe-punkt", x: 903, y: 560, w: 10, h: 10, o: ["PE.Platte"], u: [], zweck: "Schutzleiter zur verzinkten Montageplatte." },
  // Klemmen
  klemme("X76", 950, ["DC.X24"], ["DC.X24"], "-X76 Klemmen Lastmessung 24 V", "1: +24 V Schacht aus der FST (4.1), 2: 0 V. Versorgt die Lastmessung im Schacht. Die Klemmen 3 bis 5a sind nicht beschriftet (vermutlich Telefonleitung mit Varistoren)."),
  klemme("X30", 972, ["DC.G1", "GND.G1", "SIG.BUS"], ["DC.X30", "GND.X30", "SIG.BUS"], "-X30 Hängekabel Signale", "24 V und Bus zum Inspektionskasten."),
  klemme(
    "X31",
    1017,
    ["N.USV", "PE.X31", "L.F5", "L.F21", "N.F21", "L.S72", "L.F9"],
    ["N.X31", "PE.X31", "L.F5", "L.F21", "N.F21", "L.S72", "L.F9"],
    "-X31 Hängekabel 230 V",
    "1 N, 2 Türantriebe, 5/6 Fahrkorblicht, 7/8 Schachtlicht-Taster, 9 PE."
  ),
  klemme(
    "X35",
    1094,
    ["DC.Y1.1", "GND.Y1.1", "DC.Y1.2", "GND.Y1.2", "L.S101"],
    ["DC.Y1.1", "GND.Y1.1", "DC.Y1.2", "GND.Y1.2", "L.S101"],
    "-X35 Bremse und Begrenzer",
    "21–26 Bremsmagnete, 38–40 Fernauslösung Begrenzer, 140–145 USV."
  ),
  klemme("X5", 1156, ["L.K72", "N.F9", "PE.X0", "PE.E72"], ["L.K72", "N.F9", "PE.X0", "PE.E72"], "-X5.12–15 Schachtklemmen", "Schachtlicht, Grubensteckdose und Schutzleiter der Schachtgeräte."),
  klemme("X1.6", 1207, ["L1.FU", "L2.FU", "L3.FU", "PE.FU"], ["L1.FU", "L2.FU", "L3.FU", "PE.FU"], "-X1.6–10 Umrichter-Einspeisung", "Leitung zum Umrichter im Schachtkopf."),
  klemme("X35.140", 1258, ["L.F1000", "USV.L", "N.USV", "PE.USV"], ["L.F1000", "USV.L", "N.USV", "PE.USV"], "-X35.140–145 USV-Klemmen", "Ein- und Ausgang der Evakuierungs-USV neben dem Schrank."),
  // Relaisreihe
  schuetz("K1000", 950, 734, 84, ["L.Lo", "N.USV", "L.Q1N", "N.Q1N", "L1.F4", "L.S1000"], ["L.F4V", "N.F4V", "L.K1000"], "K1000 Hilfsschütz Notbetrieb", "Zieht bei Q1 AUS mit S1000 an: schaltet die Steuerung auf die Notbetrieb-USV um und gibt die Bremslüftung frei."),
  {
    id: "K61",
    name: "K61 Koppelrelais Störung",
    zone: "cab",
    kind: "relais",
    x: 1008,
    y: 740,
    w: 18,
    h: 72,
    o: ["DC.G1"],
    u: ["GND.G1"],
    an: sch("K61"),
    zweck: "Meldet Störung oder offenen Sicherheitskreis an die Gebäudeleittechnik."
  },
  { ...glied("K90.1", "cab", "relais", 1032, 740, 18, 72), o: [skO("K90.1"), "DC.G1"], u: [skU("K90.1"), "GND.G1"], an: sch("K90.1") },
  { id: "K200", name: "K200 Koppelrelais Fahrt", zone: "cab", kind: "relais", x: 1056, y: 740, w: 18, h: 72, o: ["DC.G1"], u: ["GND.G1"], an: sch("K200"), zweck: "Meldet „Kabine fährt“." },
  { id: "P1", name: "P1 Fahrtenzähler", zone: "cab", kind: "zaehler", x: 1088, y: 744, w: 46, h: 34, o: [], u: [], zweck: "Zählt die Fahrten (FZ)." },
  { id: "P2", name: "P2 Betriebsstundenzähler", zone: "cab", kind: "zaehler", x: 1140, y: 744, w: 46, h: 34, o: [], u: [], zweck: "Zählt die Betriebsstunden (BS)." },
  {
    id: "A7.1",
    name: "A7.1 Bremsgleichrichter A",
    zone: "cab",
    kind: "gleichr",
    x: 1196,
    y: 740,
    w: 52,
    h: 72,
    o: ["L.K7", "N.F4"],
    u: ["DC.A7.1", "GND.Y1.1"],
    an: (s) => live(s, "DC.A7.1"),
    zweck: "Wandler: macht aus 230 V AC Gleichspannung für Bremsmagnet Y1.1 (Übererregung zum Lüften)."
  },
  {
    id: "A7.2",
    name: "A7.2 Bremsgleichrichter B",
    zone: "cab",
    kind: "gleichr",
    x: 1256,
    y: 740,
    w: 52,
    h: 72,
    o: ["L.K7", "N.F4"],
    u: ["DC.A7.2", "GND.Y1.2"],
    an: (s) => live(s, "DC.A7.2"),
    zweck: "Wandler: Gleichspannung für Bremsmagnet Y1.2."
  },
  // untere Reihe
  {
    id: "Z1",
    name: "Z1 Netzfilter",
    zone: "cab",
    kind: "filter",
    x: 950,
    y: 852,
    w: 72,
    h: 76,
    o: ["L.F4H", "N.F4H", "PE.Z1"],
    u: ["L1.F4", "N.F4"],
    an: (s) => live(s, "L1.F4"),
    zweck: "Hält Störungen des Umrichters von der Steuerung fern."
  },
  {
    id: "S101",
    name: "S101 Fernauslösung Begrenzer",
    zone: "cab",
    kind: "taster",
    x: 1036,
    y: 864,
    w: 32,
    h: 46,
    col: "#f4f4f0",
    o: ["L1.F4"],
    u: ["L.S101"],
    an: (s) => s.y101T > 0,
    click: (s) => {
      s.fangAusloesen();
      return s.fangY !== null ? "Y101 hat den Begrenzer blockiert – Fang eingerückt" : "Y101 zieht: Begrenzerkontakt S3.1 offen";
    },
    zweck: "Für die Fangprobe: Magnet Y101 blockiert den Begrenzer. Während der Abwärtsfahrt rückt der Fang ein."
  },
  {
    id: "S143",
    name: "S143 Prüftaster",
    zone: "cab",
    kind: "taster",
    x: 1074,
    y: 864,
    w: 32,
    h: 46,
    col: "#f4f4f0",
    o: ["L1.F4"],
    u: ["L.K7"],
    an: (s) => s.s143,
    zustand: (s) => s.s143 ? "gedrückt" : "los",
    hold: (s, d) => {
      s.s143 = d;
    },
    zweck: "Bremsprüfung: legt 230 V an beide Gleichrichter. Zusammen mit S140 oder S141 lüftet nur eine Bremse, die andere muss die Kabine allein halten."
  },
  {
    id: "F121",
    name: "F121 Überspannungs-Feinschutz",
    zone: "cab",
    kind: "uesp",
    x: 1116,
    y: 852,
    w: 58,
    h: 76,
    o: ["L.F4H", "N.F4H"],
    u: ["PE.F120"],
    an: () => true,
    zweck: "Feinschutz der Steuerspannung hinter F4: leitet Überspannung nach PE ab."
  },
  schuetz("K7.1", 1190, 852, 76, ["DC.A7.1", "DC.A7.2", "L.K1F"], ["DC.Y1.1", "DC.Y1.2", "N.K"], "K7.1 Bremshauptschütz", "Schaltet die Gleichspannung hinter den Gleichrichtern zu den Bremsmagneten. Zieht mit K1 und K2 an."),
  schuetz("K7", 1244, 852, 76, ["L1.F4", "L.XO3"], ["L.K7", "N.K"], "K7 Bremsschütz", "Schaltet 230 V auf beide Bremsgleichrichter, sobald der Umrichter die Bremse freigibt. K7 und K7.1 müssen beide ziehen, sonst bleibt die Bremse zu."),
  { id: "K1", name: "K1 Hilfsschütz Fahrt (STO A)", zone: "cab", kind: "relais", x: 1300, y: 852, w: 18, h: 72, o: ["L.K1F", "DC.STO"], u: ["N.K", "DC.STOA"], an: sch("K1"), zweck: "Zieht mit der Freigabe der FST an und gibt im Umrichter Kanal A der sicheren Abschaltung frei." },
  { id: "K2", name: "K2 Hilfsschütz Fahrt (STO B)", zone: "cab", kind: "relais", x: 1326, y: 852, w: 18, h: 72, o: ["L.K1F", "DC.STO"], u: ["N.K", "DC.STOB"], an: sch("K2"), zweck: "Wie K1, für Kanal B. Fällt eines ab, dreht der Motor nicht." },
  // Feld unten
  klemme("X100", 950, SKN, SKN, "-X100 Messklemmen Sicherheitskreis", "Jeder Punkt des Sicherheitskreises liegt hier auf einer Klemme (messen gegen N).", 962, 58),
  { ...glied("TKC", "cab", "bruecke", 1140, 968, 20, 44), click: void 0 },
  { ...glied("F120", "cab", "f120", 1168, 962, 34, 80), o: [skO("F120"), "L1.F1", "L2.F1", "L3.F1", "NETZ.N"], u: [skU("F120"), "PE.F120", "PE.E123"], click: umschalten("F120") },
  {
    id: "F1",
    name: "F1 Hauptsicherung (Neozed 25 A)",
    zone: "cab",
    kind: "neozed",
    x: 1212,
    y: 960,
    w: 66,
    h: 92,
    o: ["NETZ.L1", "NETZ.L2", "NETZ.L3"],
    u: ["L1.F1", "L2.F1", "L3.F1"],
    an: (s) => s.sich.F1,
    zustand: (s) => s.sich.F1 ? "Sicherungen drin" : "herausgeschraubt",
    click: (s) => {
      s.sich.F1 = !s.sich.F1;
      return `F1 ${s.sich.F1 ? "eingeschraubt" : "herausgeschraubt"}`;
    },
    zweck: "Erste Sicherung nach der Zuleitung. Danach: Q1 und alle fremdgespeisten Kreise."
  },
  klemme("X1", 1290, ["NETZ.L1", "NETZ.L2", "NETZ.L3", "NETZ.N", "PE.ein"], ["NETZ.L1", "NETZ.L2", "NETZ.L3", "NETZ.N", "PE.ein"], "-X1 Einspeisung", "Hier kommt die Zuleitung an.", 962, 58),
  { id: "PE", name: "PE-Schiene", zone: "cab", kind: "pe", x: 1350, y: 1e3, w: 70, h: 16, o: ["PE.ein"], u: PE_U, zweck: "Sternpunkt aller Schutzleiter im Schrank." },
  {
    id: "HV",
    name: "Zuleitung von der Hausverteilung",
    zone: "hv",
    kind: "hv",
    x: 1286,
    y: 1094,
    w: 60,
    h: 18,
    o: ["NETZ.L1", "NETZ.L2", "NETZ.L3", "NETZ.N", "PE.ein", "LICHT.L", "LICHT.N"],
    u: [],
    an: (s) => s.netz,
    zustand: (s) => s.netz ? "Netz da" : "NETZAUSFALL",
    click: (s) => {
      s.netz = !s.netz;
      return s.netz ? "Netz wieder da" : "Netzausfall!";
    },
    zweck: "5 × 6 mm² aus der Hausverteilung, dazu die eigene Lichtzuleitung an -X5 (F9, F21). Klick: Netzausfall ein/aus."
  },
  // USV
  {
    id: "USV",
    name: "A1000 USV (neben dem Schrank)",
    zone: "usv",
    kind: "usv",
    x: 1480,
    y: 834,
    w: 90,
    h: 240,
    o: ["L.F1000", "NETZ.N", "PE.USV"],
    u: ["USV.L", "N.USV"],
    an: (s) => s.usvOut(),
    zustand: (s) => !s.usvAn ? "aus" : s.usvIn() ? `Netzbetrieb, Akku ${Math.round(s.akku * 100)} %` : s.usvOut() ? `AKKUBETRIEB ${Math.round(s.akku * 100)} %` : "Akku leer",
    click: (s) => {
      s.usvAn = !s.usvAn;
      return `USV ${s.usvAn ? "EIN" : "AUS"}`;
    },
    zweck: "Hängt hinter Q1 und F1000.1. Versorgt dauernd die Steuerung und bei Netzausfall auch den Umrichter für die Evakuierungsfahrt. Klick: EIN/AUS-Taster (beide USV)."
  },
  {
    id: "USV2",
    name: "Notbetrieb-USV (-X70)",
    zone: "usv",
    kind: "usv2",
    x: 1480,
    y: 600,
    w: 90,
    h: 150,
    o: ["L.Lo", "N.USV"],
    u: ["USV2.L", "N.USV2"],
    an: (s) => s.usv2Out(),
    zustand: (s) => !s.usvAn ? "aus" : s.lo() ? `wird geladen, Akku ${Math.round(s.akku2 * 100)} %` : s.usv2Out() ? `AKKUBETRIEB ${Math.round(s.akku2 * 100)} %` : "Akku leer",
    zweck: "Zweite USV für die Befreiung von Hand: speist bei Q1 AUS über F1001, S1000 und K1000 Steuerung und Bremslüftung."
  },
  // Schachtkopf
  { ...glied("S3.1", "kopf", "endsch", GBX + 14, 96, 16, 14), zweck: "Begrenzerkontakt: öffnet bei Übergeschwindigkeit oder wenn Y101 den Begrenzer blockiert. Zurück: FST Testmenü „Fang Reset“." },
  {
    id: "Y101",
    name: "Y101 Fernauslösemagnet Begrenzer",
    zone: "kopf",
    kind: "bremse",
    x: GBX,
    y: 102,
    w: 14,
    h: 14,
    o: ["L.S101"],
    u: [],
    an: (s) => s.y101T > 0,
    zweck: "Verzinkter Würfel mit Stößel: blockiert den Begrenzer für die Fangprobe (S101 im Schrank)."
  },
  {
    id: "N1",
    name: "N1 Frequenzumrichter",
    zone: "kopf",
    kind: "fu",
    x: 444,
    y: 80,
    w: 52,
    h: 82,
    o: ["L1.FU", "L2.FU", "L3.FU", "PE.FU", "SIG.ENC", "L.K1F", "DC.STOA", "DC.STOB"],
    u: ["MOT.UVW", "PE.M1", "L.XO3", "DC.STO"],
    an: (s) => s.umrichter(),
    zustand: (s) => !live(s, "L1.FU") ? "aus" : s.faehrt() ? "Fahrt, Regelung aktiv" : "bereit",
    zweck: "Wandler: regelt Motor und Bremse. Im Notbetrieb über K1000.1 einphasig aus der USV."
  },
  {
    id: "M1",
    name: "M1 Antriebsmotor mit Treibscheibe",
    zone: "kopf",
    kind: "motor",
    x: TSX + 12,
    y: 64,
    w: 44,
    h: 36,
    o: ["MOT.UVW", "PE.M1"],
    u: ["SIG.ENC"],
    an: (s) => s.faehrt(),
    zweck: "Getriebeloser Motor, Treibscheibe vorn, Seile 2:1."
  },
  {
    id: "Y1.1",
    name: "Y1.1 Bremsmagnet A",
    zone: "kopf",
    kind: "bremse",
    x: TSX + 58,
    y: 64,
    w: 14,
    h: 16,
    o: ["DC.Y1.1", "GND.Y1.1"],
    u: [],
    an: (s) => live(s, "DC.Y1.1"),
    zustand: (s) => live(s, "DC.Y1.1") ? "gelüftet (offen)" : "eingefallen (hält)",
    zweck: "Bremskreis A. Jeder Bremskreis allein hält die Kabine."
  },
  {
    id: "Y1.2",
    name: "Y1.2 Bremsmagnet B",
    zone: "kopf",
    kind: "bremse",
    x: TSX + 62,
    y: 84,
    w: 14,
    h: 16,
    o: ["DC.Y1.2", "GND.Y1.2"],
    u: [],
    an: (s) => live(s, "DC.Y1.2"),
    zustand: (s) => live(s, "DC.Y1.2") ? "gelüftet (offen)" : "eingefallen (hält)",
    zweck: "Bremskreis B."
  },
  { id: "E123", name: "Potentialausgleich Schienen", zone: "kopf", kind: "pe-punkt", x: 176, y: 140, w: 10, h: 10, o: ["PE.E123"], u: [], zweck: "Führungsschienen und Maschinenrahmen an PE." },
  // Schacht
  {
    id: "LM",
    name: "Lastmessung (Auswertegerät)",
    zone: "schacht",
    kind: "lm",
    x: 158,
    y: 164,
    w: 26,
    h: 16,
    o: ["DC.X24"],
    u: [],
    zweck: "Sensoren an den Seilen oben, Anzeige in Prozent der Nennlast. Beladung oben im Balken einstellen."
  },
  { ...glied("S77", "schacht", "notstop", 120, Y$1(1.6), 20, 26), click: (s) => {
    umschalten("S77")(s);
    return `S77 ${s.glied("S77").closed ? "entriegelt" : "gedrückt"}`;
  } },
  {
    ...glied("S10.1", "schacht", "endsch", 166, Y$1(0.25), 14, 12),
    click: (s) => {
      if (s.glied("S10.1").closed) return "Spanngewicht hängt frei";
      s.glied("S10.1").closed = true;
      return "Spanngewicht nachgestellt, S10.1 zu";
    }
  },
  {
    ...glied("S130.1", "schacht", "lock", 200, Y$1(floorY(5) + 2.25), 10, Y$1(floorY(1) + 1.95) - Y$1(floorY(5) + 2.25)),
    tp: [[200, Y$1(floorY(5) + 2.1)], [200, Y$1(floorY(1) + 2.1)]]
  },
  {
    ...glied("S130.2", "schacht", "lock", 310, Y$1(floorY(4) + 2.25), 10, Y$1(floorY(0) + 1.95) - Y$1(floorY(4) + 2.25)),
    hinten: true,
    tp: [[310, Y$1(floorY(4) + 2.1)], [310, Y$1(floorY(0) + 2.1)]]
  },
  {
    id: "E72",
    name: "E72 Schachtleuchten",
    zone: "schacht",
    kind: "e72",
    x: 120,
    y: Y$1(17) - 6,
    w: 8,
    h: 12,
    o: ["L.K72", "N.F9", "PE.E72"],
    u: [],
    an: (s) => live(s, "L.K72"),
    zweck: "Schachtbeleuchtung, vor Q1 gespeist (F9) und über K72 geschaltet."
  },
  { id: "PETUER", name: "PE Schachttürrahmen", zone: "schacht", kind: "pe-punkt", x: 196, y: Y$1(floorY(5) + 1.2), w: 8, h: 8, o: ["PE.X0"], u: [], zweck: "Schutzleiter aller Schachttürzargen." },
  // Fahrkorb / Inspektionskasten (Lupe)
  {
    id: "FSM",
    name: "A20 Fahrkorbsteuermodul FSM-2",
    zone: "car",
    kind: "fsm",
    x: 574,
    y: 100,
    w: 130,
    h: 110,
    o: ["DC.X30", "GND.X30", "SIG.BUS"],
    u: [],
    an: (s) => live(s, "DC.X30"),
    zweck: "Im Inspektionskasten: Bus zur FST, Türsteuerung, Lichtgitter, Tableau."
  },
  {
    id: "K10",
    name: "K10 Relais Fahrkorblicht (FSM)",
    zone: "car",
    kind: "relais",
    x: 716,
    y: 104,
    w: 22,
    h: 56,
    col: "#c9ccd0",
    o: ["L.F21"],
    u: ["L.K10"],
    an: (s) => live(s, "L.K10"),
    zweck: "Schaltet die Fahrkorbleuchten."
  },
  {
    ...glied("S15", "car", "schalter", 760, 100, 50, 56),
    an: (s) => s.insp,
    zustand: (s) => s.insp ? "INSPEKTION" : "Normal",
    click: (s) => {
      s.insp = !s.insp;
      return `Inspektion ${s.insp ? "EIN" : "AUS"}`;
    }
  },
  { ...glied("S9", "car", "notstop", 762, 172, 46, 50), click: (s) => {
    umschalten("S9")(s);
    return `S9 ${s.glied("S9").closed ? "entriegelt" : "gedrückt"}`;
  } },
  {
    id: "IAUF",
    name: "Inspektion AUF",
    zone: "car",
    kind: "taster",
    x: 818,
    y: 172,
    w: 40,
    h: 36,
    col: "#2a2a2a",
    o: [],
    u: [],
    an: (s) => s.held === "up" && s.insp,
    hold: held("up"),
    zweck: "Nur mit Inspektion EIN: fährt langsam (0,3 m/s) aufwärts, solange gedrückt."
  },
  {
    id: "IAB",
    name: "Inspektion AB",
    zone: "car",
    kind: "taster",
    x: 818,
    y: 214,
    w: 40,
    h: 36,
    col: "#2a2a2a",
    o: [],
    u: [],
    an: (s) => s.held === "down" && s.insp,
    hold: held("down"),
    zweck: "Nur mit Inspektion EIN: fährt langsam abwärts."
  },
  { ...glied("S77.5", "car", "notstop", 580, 240, 44, 50), click: (s) => {
    umschalten("S77.5")(s);
    return `S77.5 ${s.glied("S77.5").closed ? "entriegelt" : "gedrückt"}`;
  } },
  {
    id: "S72",
    name: "S72 Taster Schachtlicht",
    zone: "car",
    kind: "taster",
    x: 640,
    y: 246,
    w: 34,
    h: 36,
    col: "#1f9a3e",
    o: ["L.F9"],
    u: ["L.S72"],
    click: (s) => {
      s.k72 = !s.k72;
      return `Schachtlicht ${s.k72 ? "EIN" : "AUS"}`;
    },
    zweck: "Schaltet K72 (Stromstoß)."
  },
  {
    id: "NOTRUF",
    name: "Notruf",
    zone: "car",
    kind: "taster",
    x: 690,
    y: 246,
    w: 34,
    h: 36,
    col: "#f2c200",
    o: ["DC.G2", "GND.G2"],
    u: [],
    an: () => true,
    zweck: "Notruftaster, gepuffert über G2."
  },
  {
    id: "TA",
    name: "Türantrieb A",
    zone: "car",
    kind: "tuerantrieb",
    x: 600,
    y: 440,
    w: 150,
    h: 22,
    o: ["L.F5", "N.X31", "PE.X31"],
    u: [],
    an: (s) => live(s, "L.F5"),
    zweck: "Öffnet und schließt Kabinentür A (230 V über F5 und X31.2)."
  },
  {
    id: "TB",
    name: "Türantrieb B (hinten)",
    zone: "car",
    kind: "tuerantrieb",
    x: 600,
    y: 470,
    w: 150,
    h: 22,
    o: ["L.F5", "N.X31", "PE.X31"],
    u: [],
    an: (s) => live(s, "L.F5"),
    hinten: true,
    zweck: "Kabinentür B auf der Rückseite (Durchlader)."
  },
  glied("S120.1", "car", "tk", 762, 440, 22, 22),
  { ...glied("S120.2", "car", "tk", 762, 470, 22, 22), hinten: true },
  {
    id: "E10",
    name: "E10 Fahrkorbleuchten",
    zone: "car",
    kind: "e10",
    x: 604,
    y: 506,
    w: 150,
    h: 14,
    o: ["L.K10", "N.F21", "PE.X31"],
    u: [],
    an: (s) => s.carLight(),
    zweck: "LED-Spots in der Decke. Hängt an F21, also vor Q1!"
  },
  { id: "COP", name: "Fahrkorbtableau", zone: "car", kind: "cop", x: 800, y: 580, w: 46, h: 196, o: [], u: [], zweck: "Innenrufe 00–05. Antippen = Ruf." },
  { ...glied("S192", "car", "endsch", 600, 1016, 24, 18) },
  { ...glied("S7.1", "car", "endsch", 652, 1016, 24, 18), zweck: "Fangschalter am Fahrkorb: öffnet, wenn die Fangkeile hochgezogen sind. Zurück: Rückholung AUF." },
  { ...glied("S6.1", "car", "endsch", 704, 1016, 24, 18), zweck: "Notendschalter mit Rolle am Fahrkorb: läuft oben und unten auf eine Schachtkurve und öffnet ±12 cm hinter der Endhaltestelle." }
];
const DEV = new Map(DEVS.map((d) => [d.id, d]));
const DET_VON = { "S3.1": "gb", Y101: "gb", "S7.1": "fh", "S10.1": "sg", "S6.1": "es" };
function klNr(d, i) {
  const l = LEISTE.get(d.id.split(".")[0]);
  for (const net2 of [d.o[i], d.u[i]]) {
    const sk = /^SK\.(\d+)$/.exec(net2 ?? ""), k2 = sk ? l == null ? void 0 : l.k.find((x) => {
      var _a3;
      return x.sk === ((_a3 = KETTE[+sk[1] - 1]) == null ? void 0 : _a3.bmk);
    }) : l == null ? void 0 : l.k.find((x) => x.netz === net2);
    if (k2) return k2.nr;
  }
  return "";
}
const QDEV = {
  "NETZ.L1": "HV",
  "NETZ.L2": "HV",
  "NETZ.L3": "HV",
  "NETZ.N": "HV",
  "PE.ein": "HV",
  "USV.L": "USV",
  "N.USV": "USV",
  "USV2.L": "USV2",
  "N.USV2": "USV2",
  "DC.A7.1": "A7.1",
  "DC.A7.2": "A7.2",
  "GND.Y1.1": "A7.1",
  "GND.Y1.2": "A7.2",
  "GND.G2": "G2",
  "DC.STO": "N1",
  "DC.G1": "G1",
  "GND.G1": "G1",
  "DC.G2": "G2",
  "SIG.BUS": "A1",
  "MOT.UVW": "N1",
  "SIG.ENC": "M1"
};
const devOf = (bmk) => DEV.get(bmk === "PE-Schiene" ? "PE" : bmk.startsWith("Umrichter ") ? "N1" : bmk.replace(/^-/, ""));
function punkt(e) {
  const d = e.d;
  if (d.tp) return d.tp[e.side === "o" ? e.i : d.o.length + e.i];
  if (d.zone === "cab") {
    const x = d.kind === "klemme" ? d.x + 10 * e.i + 5 : d.x + d.w * (e.i + 0.5) / (e.side === "o" ? d.o : d.u).length;
    return [x, e.side === "o" ? d.y : d.y + d.h];
  }
  const n = d.o.length + d.u.length, j = e.side === "o" ? e.i : d.o.length + e.i;
  if (d.zone === "schacht" || d.zone === "car") return [d.x, d.y + d.h * (j + 0.5) / n];
  return [d.x + d.w * (j + 0.5) / n, d.y];
}
const kanal = (e) => {
  const r = DUCT.findIndex((v, k2) => e.d.y >= v && e.d.y < DUCT[k2 + 1]);
  return e.side === "o" ? r : r + 1;
};
const ADERNR = new Map([...NETZE.keys()].map((id, i) => [id, i]));
const lane = (net2) => ADERNR.get(net2) % 29 - 14;
let S;
function haengekabel$2(l) {
  const cy = S.carY, lb = Math.max(0.35, (HKF + cy - HKL) / 2), r = (HKC - HKX) / 2, cx = HKX + r, yl = Y$1(lb), out = [];
  out.push([RX$2, Y$1(HKF) + l], [HKX - l, Y$1(HKF) + l]);
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * i / 8;
    out.push([cx - (r + l) * Math.cos(a), yl + (r + l) * Math.sin(a)]);
  }
  const yc = Y$1(cy);
  out.push([HKC + l, yc + 6 + l * 0.4], [187 + l * 0.4, yc + 6 + l * 0.4], [187 + l * 0.4, Y$1(cy + 2.3) - 7 - l * 0.4], [204, Y$1(cy + 2.3) - 7 - l * 0.4]);
  return out;
}
function feld(zone2, t2, net2) {
  const g = [VL, CAB.y0];
  switch (zone2) {
    case "kopf":
      return [[g, [VL, BAND], [t2[0], BAND], t2]];
    case "schacht":
      return [[g, [VL, BAND], [RX$2, BAND], [RX$2, t2[1]], t2]];
    case "car":
      return [[g, [VL, BAND], [RX$2, BAND], ...haengekabel$2(LAGE.get("hk|" + net2) ?? 0)], [[PBX, CAB.y0 + 20], [PBX, t2[1]], t2]];
    default:
      return [[[CAB.x1, DUCT[7]], [USVX, DUCT[7]], [USVX, USVY], [t2[0], USVY], t2]];
  }
}
const rev = (w) => w.slice().reverse().map((p) => p.slice().reverse());
function weg(a, b, net2) {
  const pa2 = punkt(a), pb = punkt(b), za = a.d.zone, zb = b.d.zone;
  if (za === "cab" && zb === "hv") {
    const y = DUCT[8];
    if (a.side === "u") return [[pa2, [pa2[0], y], [pb[0], y], pb]];
    const ya = DUCT[kanal(a)], vx = pa2[0] - VL + (pb[0] - VL) <= VR$1 - pa2[0] + (VR$1 - pb[0]) ? VL : VR$1;
    return [[pa2, [pa2[0], ya], [vx, ya], [vx, y], [pb[0], y], pb]];
  }
  if (za === "hv") return rev(weg(b, a, net2));
  if (za === "cab" && zb === "cab") {
    const ka = kanal(a), kb = kanal(b), ya = DUCT[ka], yb = DUCT[kb];
    if (ka === kb) return [[pa2, [pa2[0], ya], [pb[0], yb], pb]];
    const vx = pa2[0] - VL + (pb[0] - VL) <= VR$1 - pa2[0] + (VR$1 - pb[0]) ? VL : VR$1;
    return [[pa2, [pa2[0], ya], [vx, ya], [vx, yb], [pb[0], yb], pb]];
  }
  if (za === "cab") {
    const ya = DUCT[kanal(a)], vx = zb === "usv" ? VR$1 : VL;
    const hin = zb === "usv" ? [pa2, [pa2[0], ya], [vx, ya], [vx, DUCT[7]]] : [pa2, [pa2[0], ya], [vx, ya], [vx, CAB.y0]];
    const f2 = feld(zb, pb, net2);
    return [[...hin, ...f2[0]], ...f2.slice(1)];
  }
  if (zb === "cab") return rev(weg(b, a, net2));
  if (za === zb) {
    if (za === "kopf") {
      const y = Math.min(pa2[1], pb[1]) - 10 - (lane(net2) + 14) * 0.9;
      return [[pa2, [pa2[0], y], [pb[0], y], pb]];
    }
    const x = za === "car" ? PBX : za === "usv" ? USVX : RX$2;
    return [[pa2, [x, pa2[1]], [x, pb[1]], pb]];
  }
  return rev(feld(za, pa2, net2)).concat(feld(zb, pb, net2));
}
const KANAELE = [["x", VL], ["x", VR$1], ["x", RX$2], ["x", PBX], ["x", USVX], ["y", BAND], ["y", USVY], ...DUCT.map((y) => ["y", y])];
const kanalVon = (achse, v) => KANAELE.findIndex(([a, c]) => a === achse && Math.abs(c - v) < 0.01);
function verlegeSpuren(ks) {
  const belegt = KANAELE.map(() => /* @__PURE__ */ new Map()), jetzt = S.carY;
  for (const carY of [floorY(0), jetzt, floorY(N - 1)]) {
    S.carY = carY;
    for (const k2 of ks) for (const stueck of weg(k2.a, k2.b, k2.net)) for (let i = 1; i < stueck.length; i++) {
      const [ax, ay] = stueck[i - 1], [bx, by] = stueck[i];
      for (const [kan, u, v] of [[Math.abs(ax - bx) < 0.01 ? kanalVon("x", ax) : -1, ay, by], [Math.abs(ay - by) < 0.01 ? kanalVon("y", ay) : -1, ax, bx]]) {
        if (kan < 0) continue;
        const alt = belegt[kan].get(k2.net) ?? [Infinity, -Infinity];
        belegt[kan].set(k2.net, [Math.min(alt[0], u, v), Math.max(alt[1], u, v)]);
      }
    }
  }
  S.carY = jetzt;
  LAGE.clear();
  const korb = [...new Set(ks.filter((k2) => k2.a.d.zone === "car" || k2.b.d.zone === "car").map((k2) => k2.net))];
  korb.forEach((n, i) => LAGE.set("hk|" + n, (i - (korb.length - 1) / 2) * Math.min(0.8, 6 / korb.length)));
  const breite = belegt.map((netze, kan) => {
    const enden2 = [], nr = /* @__PURE__ */ new Map();
    for (const [net2, [von2, bis]] of [...netze].sort((a, b) => a[1][0] - b[1][0])) {
      let i = enden2.findIndex((e) => e < von2 - 30);
      if (i < 0) i = enden2.length;
      enden2[i] = bis;
      nr.set(net2, i);
    }
    for (const [net2, i] of nr) LAGE.set(kan + "|" + net2, (i - (enden2.length - 1) / 2) * SPUR);
    return enden2.length * SPUR;
  });
  const von = (a, c) => breite[kanalVon(a, c)];
  EX$2[0] = Math.max(0, von("x", VL) - 16);
  EX$2[1] = Math.max(0, von("x", VR$1) - 16);
  DUCT.forEach((y, k2) => {
    EY$1[k2] = Math.max(0, von("y", y) - 12);
  });
  const band = von("y", BAND), mitte = 34 - band / 2;
  for (const [key2, v] of LAGE) if (key2.startsWith(kanalVon("y", BAND) + "|")) LAGE.set(key2, v + mitte - BAND);
  OBEN$1 = Math.min(0, mitte - band / 2 - 34);
}
const gezeichnet = (w, net2) => w.map((stueck, i) => stueck.map(([x, y], j) => {
  const [X, Y2] = Z(x, y);
  if (i === 0 && j === 0 || i === w.length - 1 && j === stueck.length - 1) return [X, Y2];
  const quer = x < 890 && DUCT.includes(y) ? 0 : LAGE.get(kanalVon("y", y) + "|" + net2) ?? 0;
  return [X + (LAGE.get(kanalVon("x", x) + "|" + net2) ?? 0), Y2 + quer];
}));
function kanten() {
  var _a3;
  const ends = /* @__PURE__ */ new Map();
  for (const d of DEVS) for (const side of ["o", "u"]) (side === "o" ? d.o : d.u).forEach((n, i) => {
    if (!ends.has(n)) ends.set(n, []);
    ends.get(n).push({ d, side, i });
  });
  const out = [];
  for (const [net2, eps] of ends) {
    const q = QDEV[net2] ? DEV.get(QDEV[net2]) : void 0, v = VERB.find((c) => c.b === net2 && devOf(c.bmk));
    const hd = q ?? (v ? devOf(v.bmk) : void 0);
    const hub = eps.find((e) => e.d === hd && e.side === "u") ?? eps.find((e) => e.d === hd) ?? eps[0];
    const T2 = (_a3 = eps.find((e) => e.d.kind === "klemme" && e.d.o.includes(net2) && e.d.u.includes(net2) && e.side === "o")) == null ? void 0 : _a3.d;
    if (!T2) {
      for (const e of eps) if (e !== hub) out.push({ net: net2, a: hub, b: e });
      continue;
    }
    const To = eps.find((e) => e.d === T2 && e.side === "o"), Tu = eps.find((e) => e.d === T2 && e.side === "u");
    const innen = (e) => e.d.zone === "cab" && e.d !== T2;
    const hi = innen(hub) ? hub : To, hf = innen(hub) ? Tu : hub;
    for (const e of eps.filter(innen).concat(To)) if (e !== hi) out.push({ net: net2, a: hi, b: e });
    for (const e of eps.filter((e2) => e2.d.zone !== "cab").concat(Tu)) if (e !== hf) out.push({ net: net2, a: hf, b: e });
  }
  return out;
}
const istTeil = (k2, bmk) => {
  var _a3;
  return k2 === ((_a3 = devOf(bmk)) == null ? void 0 : _a3.id) || bmk === "A1000" && (k2 === "USV" || k2 === "USV2");
};
const alsAdern = (ks) => ks.map((k2, i) => ({ net: k2.net, a: k2.a.d.id, b: k2.b.d.id, i }));
function alsSchrank(adern) {
  const bmk = (id) => id === "USV" || id === "USV2" ? "A1000" : id === "X31" ? "X31.1" : id;
  const draehte = adern.map((d) => ({ netz: d.net, a: bmk(d.a), b: bmk(d.b), art: "ader", c: 0, r: 0, pts: [] }));
  return { schrank: { draehte, tot: /* @__PURE__ */ new Set(), neu() {
  }, ohneKlemmen: true } };
}
const pfadD = (w) => w.map((p) => "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")).join("");
const t = (x, y, s, c = "bl") => `<text x="${x}" y="${y}" class="${c}">${s}</text>`;
const rr = (x, y, w, h, c, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const schr = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" class="schr"/>`;
const artFarbe = (n) => {
  var _a3;
  const a = (_a3 = NETZE.get(n)) == null ? void 0 : _a3.art;
  return a === "PE" ? "url(#peS)" : a === "N" ? "#3d78d8" : "#b9bec4";
};
const KIND = {
  ls: (d) => {
    const n = Math.max(1, Math.round(d.w / 18));
    let s = rr(0, 0, d.w, d.h, "ls-b");
    for (let i = 0; i < n; i++) s += schr(i * 18 + 9, 6) + schr(i * 18 + 9, d.h - 6);
    return s + rr(2, d.h * 0.36, d.w - 4, d.h * 0.3, "ls-f") + rr(d.w / 2 - 4, d.h * 0.5, 8, d.h * 0.13, "hebel", 1.5) + rr(d.w / 2 - 3, d.h * 0.72, 6, 5, "ind", 1) + t(d.w / 2, d.h * 0.28, d.nenn ?? "", "bs");
  },
  neozed: (d) => {
    let s = "";
    for (let i = 0; i < 3; i++) s += rr(i * 22 + 1, 0, 20, d.h, "neo-b") + `<circle cx="${i * 22 + 11}" cy="${d.h / 2}" r="8" class="neo-k"/><circle cx="${i * 22 + 11}" cy="${d.h / 2}" r="3" class="neo-p"/>`;
    return s + rr(d.w / 2 - 3, d.h - 12, 6, 5, "ind", 1);
  },
  q1: (d) => rr(0, 0, d.w, d.h, "q1-p", 3) + `<circle cx="${d.w / 2}" cy="${d.h / 2 - 4}" r="${d.w * 0.3}" class="q1-r"/>` + rr(d.w / 2 - 5, d.h / 2 - 4 - d.w * 0.36, 10, d.w * 0.72, "griff", 4) + t(9, 13, "0", "q1t") + t(d.w / 2, 13, "I", "q1t") + t(d.w / 2, d.h - 6, "HAUPTSCHALTER", "q1s"),
  schuetz: (d) => {
    const w = d.w, h = d.h;
    let s = "";
    if (d.zeit) s += rr(4, -14, w - 8, 16, "ct-m") + `<circle cx="${w * 0.33}" cy="-6" r="4" class="knob"/><circle cx="${w * 0.67}" cy="-6" r="4" class="knob"/>`;
    s += rr(0, 0, w, h, "ct-b", 3) + rr(0, 0, w, 15, "ct-k", 3) + rr(0, h - 15, w, 15, "ct-k", 3);
    for (const yy of [8, h - 8]) for (let i = 0; i < 3; i++) s += schr(w * (i + 0.5) / 3, yy);
    return s + rr(w * 0.12, h * 0.25, w * 0.62, 11, "ct-l", 1) + t(w * 0.43, h * 0.25 + 8.5, d.id, "ct-t") + rr(w * 0.28, h * 0.45, w * 0.44, h * 0.3, "fenster") + rr(w * 0.32, h * 0.48, w * 0.36, h * 0.11, "ind", 1) + rr(w * 0.34, h * 0.61, w * 0.32, h * 0.08, "anker", 1) + rr(w - 8, h * 0.24, 7, h * 0.22, "varistor", 1);
  },
  relais: (d) => `<rect width="${d.w}" height="${d.h}" rx="2" class="rel-b"${d.col ? ` style="fill:${d.col}"` : ""}/>` + rr(2, d.h * 0.3, d.w - 4, 14, "ct-l", 1) + `<circle cx="${d.w / 2}" cy="8" r="2.6" class="led"/>`,
  gleichr: (d) => rr(0, 0, d.w, d.h, "gl-b", 3) + t(d.w / 2, d.h * 0.45, "≈ ⇒ ⎓", "gls") + t(d.w / 2, d.h * 0.7, d.id, "glt") + `<circle cx="${d.w - 7}" cy="7" r="2.6" class="led"/>`,
  zaehler: (d) => rr(0, 0, d.w, d.h, "za-b", 2) + rr(4, 6, d.w - 8, 14, "za-l", 1) + `<text x="${d.w - 6}" y="17" class="zt"></text>` + t(d.w / 2, d.h - 4, d.id, "zat"),
  klemme: (d) => {
    let s = "";
    const n = Math.max(d.o.length, d.u.length);
    for (let i = 0; i < n; i++) {
      const net2 = d.o[i] || d.u[i];
      s += `<rect x="${i * 10}" y="0" width="9" height="${d.h}" rx="1" class="kl" data-k="${i}" style="fill:${artFarbe(net2)}"/>` + schr(i * 10 + 4.5, 6) + schr(i * 10 + 4.5, d.h - 6) + `<text x="${i * 10 + 4.5}" y="${d.h / 2 + 2.5}" class="kn">${klNr(d, i)}</text>`;
    }
    return s;
  },
  taster: (d) => rr(0, 0, d.w, d.h, "tb-p", 4) + `<circle cx="${d.w / 2}" cy="${d.h * 0.42}" r="${Math.min(d.w, d.h) * 0.3}" class="knopf" style="fill:${d.col}"/>` + (d.id === "RAUF" || d.id === "IAUF" ? t(d.w / 2, d.h * 0.42 + 3, "▲", "tw") : d.id === "RAB" || d.id === "IAB" ? t(d.w / 2, d.h * 0.42 + 3, "▼", "tw") : ""),
  schalter: (d) => rr(0, 0, d.w, d.h, "tb-p", 4) + `<circle cx="${d.w / 2}" cy="${d.h * 0.45}" r="${d.w * 0.32}" class="sw-r"/>` + rr(d.w / 2 - 2.5, d.h * 0.45 - d.w * 0.26, 5, d.w * 0.52, "griff", 2) + t(d.w * 0.2, 10, "0", "q1t") + t(d.w * 0.8, 10, "I", "q1t"),
  fst: (d) => {
    let s = rr(0, 0, d.w, d.h, "fst-b", 4) + rr(10, 10, d.w - 20, 62, "lcd-b", 2);
    for (let i = 0; i < 4; i++) s += `<text x="16" y="${25 + i * 14}" class="lcd l${i}"></text>`;
    s += t(d.w / 2, 90, "FST-2XT", "fstt");
    ["SK", "STAT", "FEHL"].forEach((n, i) => {
      s += `<circle cx="${30 + i * 40}" cy="108" r="4" class="led f${i}"/>` + t(30 + i * 40, 124, n, "fstl");
    });
    return s + rr(d.w - 60, 98, 50, 28, "fst-k", 2) + t(d.w - 35, 116, "Tasten →", "fstl");
  },
  netzteil: (d) => {
    let s = rr(0, 0, d.w, d.h, "nt-b", 3);
    for (let i = 0; i < 7; i++) s += rr(8 + i * 8, 16, 3, 40, "nt-r", 1);
    return s + t(d.w / 2, 74, "24 V DC", "ntt") + t(d.w / 2, 88, d.id, "ntt") + `<circle cx="${d.w - 10}" cy="${d.h - 12}" r="3" class="led"/>`;
  },
  hilf: (d) => rr(0, 0, d.w, d.h, "nt-b", 3) + rr(16, 22, d.w - 32, 30, "akku", 2) + rr(d.w / 2 - 4, 18, 8, 4, "akku", 1) + t(d.w / 2, 74, "G2 24 V", "ntt") + t(d.w / 2, 88, d.id, "ntt") + `<circle cx="${d.w - 10}" cy="${d.h - 12}" r="3" class="led"/>`,
  filter: (d) => rr(0, 0, d.w, d.h, "fi-b", 3) + rr(8, 20, d.w - 16, 22, "fi-l", 1) + t(d.w / 2, 35, "NETZFILTER", "fit") + t(d.w / 2, d.h - 10, d.id, "ntt"),
  uesp: (d) => {
    let s = "";
    for (let i = 0; i < 4; i++) s += rr(i * 14.5, 0, 13.5, d.h, "ue-b", 1) + rr(i * 14.5 + 3, 14, 7.5, 7, "ind", 1);
    return s + t(d.w / 2, d.h - 8, "F121", "tw");
  },
  f120: (d) => rr(0, 0, d.w, d.h, "nt-b", 2) + rr(8, 20, d.w - 16, 10, "ind", 1) + t(d.w / 2, 50, "ÜSS", "ntt") + t(d.w / 2, 64, "Melde-", "fstl2") + t(d.w / 2, 72, "kontakt", "fstl2"),
  phasen: (d) => rr(0, 0, d.w, d.h, "nt-b", 2) + [0, 1, 2].map((i) => `<circle cx="${8 + i * 10}" cy="10" r="3.5" class="orange"/>`).join("") + `<circle cx="${d.w / 2}" cy="36" r="3.5" class="led"/>` + t(d.w / 2, 60, "L1 L2 L3", "fstl2"),
  thermo: (d) => rr(0, 0, d.w, d.h, "nt-b", 2) + `<circle cx="${d.w / 2}" cy="24" r="9" class="dial"/>` + t(d.w / 2, 48, "°C", "ntt"),
  monitor: (d) => {
    let s = rr(0, 0, d.w, d.h, "fst-b", 3) + rr(6, 6, d.w - 12, d.h - 22, "mon-b", 2);
    for (let i = 0; i < 4; i++) s += `<text x="11" y="${21 + i * 14}" class="mon m${i}"></text>`;
    return s + t(d.w / 2, d.h - 5, "NOTBETRIEB-MONITOR", "fstl");
  },
  dose: (d) => rr(0, 0, d.w, d.h, "dose", 4) + `<circle cx="${d.w / 2}" cy="${d.h / 2}" r="${d.w * 0.32}" class="dose-i"/><circle cx="${d.w / 2 - 5}" cy="${d.h / 2}" r="2" class="loch"/><circle cx="${d.w / 2 + 5}" cy="${d.h / 2}" r="2" class="loch"/>`,
  pe: (d) => {
    let s = rr(0, 0, d.w, d.h, "pe-b", 2);
    const n = d.u.length;
    for (let i = 0; i < n; i++) s += `<circle cx="${d.w * (i + 0.5) / n}" cy="${d.h - 4}" r="1.8" class="schr"/>`;
    return s + t(d.w / 2, 9, "PE", "pet");
  },
  lampe: (d) => rr(0, 0, d.w, d.h, "lamp-g", 3) + rr(4, 5, d.w - 8, d.h - 10, "tube", 3),
  hv: (d) => rr(d.w / 2 - 9, 0, 18, d.h + 10, "kabel", 3) + t(d.w / 2 + 16, d.h + 2, "Zuleitung 5×6 mm² von der Hausverteilung", "hvt") + rr(d.w / 2 - 6, 3, 12, 7, "ind", 1),
  bruecke: (d) => rr(0, 0, 9, d.h, "kl0", 1) + rr(11, 0, 9, d.h, "kl0", 1) + `<path d="M4.5 8 C4.5 -6 15.5 -6 15.5 8" class="bruecke"/>` + t(10, d.h + 9, "TKC", "lbl"),
  usv2: (d) => rr(0, 0, d.w, d.h, "usv-b", 6) + t(d.w / 2, d.h / 2 - 4, "USV NOT-", "usvt") + t(d.w / 2, d.h / 2 + 8, "BETRIEB", "usvt"),
  usv: (d) => {
    let s = rr(0, 0, d.w, d.h, "usv-b", 6) + rr(10, 16, d.w - 20, 46, "usv-l", 2) + `<text x="16" y="34" class="ut u0"></text><text x="16" y="52" class="ut u1"></text>`;
    s += `<circle cx="${d.w / 2 - 14}" cy="82" r="7" class="usv-k"/><circle cx="${d.w / 2 + 14}" cy="82" r="7" class="usv-k"/><circle cx="${d.w / 2}" cy="104" r="3.5" class="led"/>`;
    for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) s += `<circle cx="${14 + c * 12.4}" cy="${124 + r * 9}" r="2" class="loch2"/>`;
    return s + t(d.w / 2, d.h - 8, "USV A1000", "usvt");
  },
  fu: (d) => rr(0, 0, d.w, d.h * 0.45, "fu-w", 3) + rr(0, d.h * 0.45, d.w, d.h * 0.55, "fu-bl", 3) + rr(8, 8, d.w - 16, 14, "lcd-b", 1) + `<text x="12" y="19" class="fut"></text>` + t(d.w / 2, d.h * 0.75, "N1", "tw") + [0, 1, 2, 3, 4, 5].map((i) => rr(4 + i * 8, d.h + 6, 5, 22, "fin", 1)).join("") + `<circle cx="${d.w - 8}" cy="${d.h * 0.55}" r="2.6" class="led"/>`,
  motor: (d) => rr(0, 0, d.w, d.h, "mo-b", 8) + [0, 1, 2, 3].map((i) => rr(8 + i * 8, 4, 3, d.h - 8, "mo-r", 1)).join("") + t(d.w / 2 + 4, d.h / 2 + 3, "M1", "tw"),
  bremse: (d) => rr(0, 0, d.w, d.h, "br-b", 2) + rr(3, d.h / 2 - 2, d.w - 6, 4, "ind", 1),
  notstop: (d) => rr(0, 0, d.w, d.h, "ns-b", 3) + `<circle cx="${d.w / 2}" cy="${d.h / 2}" r="${Math.min(d.w, d.h) * 0.34}" class="pilz"/>`,
  endsch: (d) => rr(0, 0, d.w, d.h, "es-b", 2) + `<circle cx="${d.w / 2}" cy="${d.h}" r="2.5" class="gland"/>` + rr(2, 2, d.w - 4, 4, "ind", 1),
  lock: (d) => {
    const ks = d.hinten ? [4, 2, 0] : [5, 3, 1];
    let s = "";
    for (const k2 of ks) {
      const y = Y$1(floorY(k2) + 2.1) - d.y;
      s += rr(0, y - 5, d.w, 10, d.hinten ? "lock h" : "lock", 1) + rr(2, y - 1.5, d.w - 4, 3, `ind lk${k2}`, 1);
    }
    return s;
  },
  e72: () => "",
  "pe-punkt": (d) => `<circle cx="${d.w / 2}" cy="${d.h / 2}" r="${d.w / 2}" style="fill:url(#peS)" stroke="#333" stroke-width=".6"/>`,
  lm: (d) => rr(0, 0, d.w, d.h, "es-b", 2) + rr(3, 3, d.w - 6, d.h - 6, "lm-l", 1) + `<text x="${d.w - 5}" y="${d.h - 5}" class="lmt"></text>`,
  fsm: (d) => {
    let s = rr(0, 0, d.w, d.h, "pcb", 3);
    for (let i = 0; i < 4; i++) s += rr(12 + i * 28, 30, 20, 14, "chip", 1);
    return s + rr(8, d.h - 18, d.w - 16, 10, "klst", 1) + t(d.w / 2, 20, "A20 FSM-2", "tw") + `<circle cx="${d.w - 10}" cy="12" r="3" class="led"/>`;
  },
  tuerantrieb: (d) => rr(0, 0, d.w, d.h, d.hinten ? "ta-b h" : "ta-b", 3) + `<circle cx="16" cy="${d.h / 2}" r="7" class="ta-m"/><line x1="16" y1="${d.h / 2}" x2="${d.w - 10}" y2="${d.h / 2}" class="riemen"/>` + t(d.w / 2 + 10, d.h / 2 + 3, d.hinten ? "Türantrieb B" : "Türantrieb A", "tat"),
  tk: (d) => rr(0, 0, d.w, d.h, d.hinten ? "es-b h" : "es-b", 2) + rr(3, d.h / 2 - 2, d.w - 6, 4, "ind", 1),
  e10: (d) => [0.2, 0.5, 0.8].map((f2) => `<ellipse cx="${d.w * f2}" cy="${d.h / 2}" rx="12" ry="5" class="tube"/>`).join(""),
  cop: (d) => {
    let s = rr(0, 0, d.w, d.h, "cop", 3) + rr(6, 6, d.w - 12, 16, "lcd-b", 1) + `<text x="${d.w / 2}" y="18" class="copt"></text>`;
    for (let k2 = N - 1; k2 >= 0; k2--) {
      const y = 34 + (N - 1 - k2) * 24;
      s += `<g data-act="inn:${k2}"><circle cx="${d.w / 2}" cy="${y + 8}" r="9" class="copk ck${k2}"/>${t(d.w / 2, y + 11, pad$1(k2), "copn")}</g>`;
    }
    return s + `<circle cx="${d.w / 2}" cy="${d.h - 14}" r="8" class="notr"/>`;
  }
};
function devSvg(d, i) {
  const lbl = d.zone === "cab" && !["klemme", "bruecke", "hv", "pe-punkt", "q1", "fst", "monitor"].includes(d.kind) ? t(d.w / 2, d.h + (d.w < 30 && i % 2 ? 17 : 9), d.id, "lbl") : d.kind === "klemme" ? t(-3, d.h / 2 + 3, d.id, "lbl r") : "";
  const hinten = d.hinten && d.zone === "schacht" ? " hinten" : "";
  return `<g class="dev k-${d.kind}${hinten}" data-id="${d.id}" transform="translate(${Z(d.x, d.y).join(",")})">${KIND[d.kind](d)}${lbl}</g>`;
}
function schacht() {
  const yT = Y$1(TOPM), yP = Y$1(0);
  let s = `<text x="250" y="${OBEN$1 + 18}" class="ti">SCHACHT · Ansicht von Seite A</text>`;
  s += `<rect x="110" y="${yT}" width="310" height="${yP - yT}" class="sch-in"/>`;
  s += `<rect x="100" y="${yT - 10}" width="10" height="${yP - yT + 20}" class="wand"/><rect x="420" y="${yT - 10}" width="10" height="${yP - yT + 20}" class="wand"/>`;
  s += `<rect x="100" y="${yT - 10}" width="330" height="10" class="wand"/><rect x="100" y="${yP}" width="330" height="10" class="wand"/>`;
  for (const x of [182, 338]) s += `<rect x="${x - 1.5}" y="${yT}" width="3" height="${yP - yT}" class="schiene" data-tip="Führungsschiene Fahrkorb (T-Profil)"/>`;
  for (const x of [350, 400]) s += `<rect x="${x - 1.2}" y="${yT}" width="2.4" height="${yP - yT}" class="schiene" data-tip="Führungsschiene Gegengewicht"/>`;
  for (let k2 = 0; k2 < N; k2++) {
    const yf = Y$1(floorY(k2));
    s += `<rect x="0" y="${yf}" width="100" height="5" class="decke"/><rect x="430" y="${yf}" width="70" height="5" class="decke"/>`;
    s += t(4, yf - 70, pad$1(k2), "et") + t(4, yf - 56, `Tür ${sideOf(k2)}${sideOf(k2) === "B" ? " (hinten)" : " (vorn)"}`, "et2");
  }
  const k0 = Y$1(floorY(N - 1) + 0.12 + 1.2), k1 = Y$1(floorY(N - 1) + 1.2 + 0.8), u0 = Y$1(floorY(0) - 0.12 + 1.2), u1 = Y$1(floorY(0) + 1.2 - 0.8);
  s += `<path d="M341 ${k0} L347 ${k0 - 10} L347 ${k1} L341 ${k1}Z" class="kurve" data-tip="Schachtkurve oben für Notendschalter S6.1: die Rolle läuft auf, wenn die Kabine 12 cm über der obersten Haltestelle ist"/>`;
  s += `<path d="M341 ${u0} L347 ${u0 + 10} L347 ${u1} L341 ${u1}Z" class="kurve" data-tip="Schachtkurve unten für Notendschalter S6.1"/>`;
  s += `<rect x="341" y="${Y$1(floorY(N - 1) + 0.3)}" width="6" height="${0.3 * 52}" class="kurve2" data-tip="Inspektions-Endschalter: in Inspektion endet die Fahrt 1,2 m unter der obersten Haltestelle (Schutzraum)"/>`;
  for (const x of [236, 284]) s += `<rect x="${x}" y="${Y$1(0.45)}" width="14" height="${0.45 * 52}" class="puffer" data-tip="Puffer Fahrkorb (Öl, blau mit gelbem Kopf)"/><rect x="${x - 1}" y="${Y$1(0.45) - 4}" width="16" height="5" class="puffer-k"/>`;
  s += `<rect x="368" y="${Y$1(0.45)}" width="14" height="${0.45 * 52}" class="puffer" data-tip="Puffer Gegengewicht"/><rect x="367" y="${Y$1(0.45) - 4}" width="16" height="5" class="puffer-k"/>`;
  s += `<path d="M302 ${Y$1(0)} L302 ${Y$1(1.9)} M316 ${Y$1(0)} L316 ${Y$1(1.9)} ${[0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((m) => `M302 ${Y$1(m)} L316 ${Y$1(m)}`).join(" ")}" class="leiter" data-tip="Grubenleiter"/>`;
  s += `<rect x="${SL - 11}" y="${yT}" width="22" height="8" class="haenger" data-tip="Seilaufhängung Fahrkorbseite auf der linken Fahrkorbschiene: Keilschlösser an Gewindestangen, durch alle Ösen ein Stahldrahtring mit Karabiner (Seilsicherung), darunter Messingklemmen und die Lastmesssensoren"/>`;
  s += `<circle cx="${SL}" cy="${yT + 12}" r="6" class="ohrring" data-det="sa" data-tip="„Ohrring“: Stahldrahtring durch die Ösen aller Keilschlösser – hält die Seile, falls sich ein Schloss löst"/>`;
  s += `<rect x="380" y="${yT}" width="18" height="8" class="haenger" data-tip="Seilaufhängung Gegengewichtsseite mit Federn"/>`;
  s += `<rect x="${TSX - 26}" y="${yT}" width="96" height="8" class="traeger" data-tip="Treibwerksträger auf den Schienen"/>`;
  s += `<g id="ts" data-tip="Treibscheibe (7 Rillen), dreht doppelt so schnell wie die Kabine fährt (2:1)"><circle cx="${TSX}" cy="${GBY}" r="14" class="scheibe"/><path d="M${TSX - 14} ${GBY}L${TSX + 14} ${GBY}M${TSX} ${GBY - 14}L${TSX} ${GBY + 14}" class="speiche"/></g>`;
  s += `<rect x="${GBX - 20}" y="${GBY - 18}" width="44" height="34" rx="2" class="gb-pl" data-tip="Lagerplatte Geschwindigkeitsbegrenzer"/>`;
  s += `<g id="gbs" data-det="gb" data-tip="Geschwindigkeitsbegrenzer: gelbe Seilscheibe Ø 200 mm mit Fliehgewichten. Dreht mit der Kabinengeschwindigkeit."><circle cx="${GBX}" cy="${GBY}" r="11" class="gb-s"/><path d="M${GBX - 11} ${GBY}L${GBX + 11} ${GBY}M${GBX} ${GBY - 11}L${GBX} ${GBY + 11}" class="speiche"/><circle cx="${GBX - 6}" cy="${GBY}" r="2.5" class="flieh"/><circle cx="${GBX + 6}" cy="${GBY}" r="2.5" class="flieh"/></g>`;
  s += `<path d="M${GBX - 14} ${GBY - 16} L${GBX + 16} ${GBY - 16} L${GBX + 16} ${GBY - 10}" class="gb-deckel" data-tip="Verzinkter Abdeckwinkel mit 3 Muttern"/>`;
  s += `<path id="sperr" d="M${GBX + 8} ${GBY + 14} l7 -3 l-2 7 z" class="sperr" data-tip="Sperrklinke: fällt bei Übergeschwindigkeit in die Scheibe und blockiert das Begrenzerseil"/>`;
  s += `<rect id="stoessel" x="${GBX - 25}" y="${GBY + 30}" width="4" height="6" class="stoessel" data-tip="Stößel von Y101: drückt auf die Blechlasche und blockiert den Begrenzer"/>`;
  s += `<path d="M${GBX + 30} ${GBY + 26} l4 -3 l4 6 l4 -6 l4 6 l4 -3" class="feder" data-tip="Feder am Begrenzerschalter S3.1"/>`;
  s += `<line x1="${GBX - 11}" y1="${GBY}" x2="${GBX - 11}" y2="${Y$1(0.55)}" class="gbseil" data-tip="Begrenzerseil (Rückstrang)"/><line x1="${GBX + 11}" y1="${GBY}" x2="${GBX + 11}" y2="${Y$1(0.55)}" class="gbseil" data-tip="Begrenzerseil, am Fahrkorb am Fanghebel befestigt"/>`;
  s += `<g id="spann" data-det="sg" data-tip="Spanngewicht in der Grube: blauer Schwenkarm mit Gewichtsblock hält das Begrenzerseil straff"><line x1="114" y1="${Y$1(0.55)}" x2="${GBX + 30}" y2="${Y$1(0.55)}" class="arm"/><rect x="${GBX + 22}" y="${Y$1(0.55) - 6}" width="16" height="16" class="gewicht"/><circle id="spanns" cx="${GBX}" cy="${Y$1(0.55)}" r="11" class="gb-s"/><path d="M${GBX - 11} ${Y$1(0.55)}L${GBX + 11} ${Y$1(0.55)}" class="speiche"/></g>`;
  s += `<rect x="${HKX - 10}" y="${Y$1(HKF) - 4}" width="20" height="8" class="hk-schelle" data-tip="Festpunkt Hängekabel in Schachtmitte (orange Schelle)"/>`;
  return s;
}
function vorn$1() {
  let s = "";
  for (let k2 = 0; k2 < N; k2++) {
    const yf = Y$1(floorY(k2)), yt = Y$1(floorY(k2) + 2), a = sideOf(k2) === "A";
    s += `<clipPath id="cl${k2}"><rect x="215" y="${yt}" width="90" height="${yf - yt}"/></clipPath>`;
    s += `<g class="${a ? "ldA" : "ldB"}" data-tip="Schachttür ${pad$1(k2)} (Seite ${sideOf(k2)}): Klick = Außenruf"><rect x="211" y="${yt - 4}" width="98" height="${yf - yt + 4}" class="zarge" data-act="ruf:${k2}"/><g clip-path="url(#cl${k2})" data-act="ruf:${k2}"><rect id="ldl${k2}" x="215" y="${yt}" width="45" height="${yf - yt}" class="blatt"/><rect id="ldr${k2}" x="260" y="${yt}" width="45" height="${yf - yt}" class="blatt"/></g></g>`;
    s += `<path d="M256 ${yt - 10} l4 -7 l4 7z" class="dreikant" data-act="drei:${k2}" data-tip="Dreikant Schachttür ${pad$1(k2)}: Klick = mit dem Dreikantschlüssel entriegeln"/>`;
    s += `<g data-act="ruf:${k2}" data-tip="Außenruftaster ${pad$1(k2)}"><rect x="314" y="${yf - 62}" width="10" height="16" rx="2" class="ruf-p"/><circle cx="319" cy="${yf - 54}" r="3.3" class="ruf rf${k2}"/></g>`;
  }
  return s;
}
function kabine() {
  const yb = CAR0, yt = yb - 2.3 * 52, yr = yb + RY$1;
  let s = `<g id="car" data-tip="Fahrkorb (Kabine) mit Fahrkorbrahmen">`;
  s += `<rect x="184" y="${yt - 26}" width="6" height="${yb - yt + 44}" class="rahmen"/><rect x="330" y="${yt - 26}" width="6" height="${yb - yt + 44}" class="rahmen"/>`;
  s += `<rect x="184" y="${yt - 30}" width="152" height="8" class="rahmen"/><rect x="184" y="${yb + 12}" width="152" height="6" class="rahmen"/>`;
  s += `<rect x="192" y="${yt}" width="136" height="${yb - yt}" class="kab"/><rect id="licht" x="214" y="${yt + 6}" width="92" height="${yb - yt - 6}" class="kab-in"/>`;
  s += `<clipPath id="clc"><rect x="215" y="${yb - 104}" width="90" height="104"/></clipPath><g clip-path="url(#clc)"><rect id="cbl" x="215" y="${yb - 104}" width="45" height="104" class="kt-b"/><rect id="cbr" x="260" y="${yb - 104}" width="45" height="104" class="kt-b"/><rect id="cal" x="215" y="${yb - 104}" width="45" height="104" class="kt-a"/><rect id="car_" x="260" y="${yb - 104}" width="45" height="104" class="kt-a"/></g>`;
  s += `<rect x="215" y="${yb}" width="90" height="${0.75 * 52}" class="schuerze" data-tip="Schürze (Fußschutz) unter der Schwelle"/>`;
  s += `<path d="M196 ${yt}L196 ${yt - 18}L324 ${yt - 18}L324 ${yt}" class="gelaender" data-tip="Geländer auf dem Kabinendach"/>`;
  s += `<rect x="200" y="${yt - 12}" width="36" height="12" class="ibox" data-act="kasten" data-tip="Inspektionskasten: antippen zum Öffnen"/><circle id="ibled" cx="230" cy="${yt - 6}" r="2.4" class="led"/>`;
  s += `<rect id="fangL" x="179" y="${yb + 2}" width="14" height="10" class="fang" data-tip="Fangvorrichtung links (Keile)"/><rect id="fangR" x="327" y="${yb + 2}" width="14" height="10" class="fang" data-tip="Fangvorrichtung rechts"/>`;
  for (const [x, y] of [[179, yt - 26], [327, yt - 26], [179, yb + 18], [327, yb + 18]]) s += `<rect x="${x}" y="${y}" width="14" height="7" class="fuehrung"/>`;
  s += `<g id="gbh" data-det="fh" data-tip="Fanghebel: das Begrenzerseil hängt an einer schwarzen Hülse am Hebel; Druckfeder auf einer Stange hält ihn in Ruhelage, Bolzen mit Splint. Blockiert der Begrenzer, dreht der Hebel und zieht die Fangkeile hoch."><line x1="${GBX + 11}" y1="${yb - 8}" x2="184" y2="${yb - 8}" class="hebelstange"/><rect x="${GBX + 7}" y="${yb - 12}" width="8" height="8" class="huelse"/><path d="M168 ${yb - 4} l3 -4 l3 4 l3 -4 l3 4" class="feder"/></g>`;
  s += `<g id="s61" data-tip="Notendschalter S6.1 mit Gummirolle Ø 80 mm am blauen Halter"><rect x="330" y="${yb - 66}" width="8" height="12" class="halter"/><line id="s61h" x1="336" y1="${yb - 62}" x2="343" y2="${yb - 62}" class="hebelstange"/><circle id="s61r" cx="343" cy="${yb - 62}" r="3.5" class="rolle"/></g>`;
  for (const [id, x] of [["cs", SL + RR], ["cs2", SR - RR]]) s += `<g id="${id}" data-tip="Umlenkrolle unter dem Fahrkorb (2:1): das Tragseil läuft unten herum"><circle cx="${x}" cy="${yr}" r="${RR}" class="scheibe gelb"/><path d="M${x - RR} ${yr}L${x + RR} ${yr}M${x} ${yr - RR}L${x} ${yr + RR}" class="speiche"/></g>`;
  s += `<path d="M${SL} ${yr}A${RR} ${RR} 0 0 0 ${SL + RR} ${yr + RR}L${SR - RR} ${yr + RR}A${RR} ${RR} 0 0 0 ${SR} ${yr}" class="seil" data-tip="Tragseile unter dem Fahrkorb: von der linken Rolle unter dem Boden durch zur rechten Rolle"/>`;
  s += `<rect x="${HKC - 5}" y="${yb + 4}" width="10" height="6" class="hk-schelle" data-tip="Hängekabel unter dem Fahrkorb (orange Schelle)"/>`;
  return s + "</g>";
}
function ggw() {
  const yb = Y$1(0.6), h = 2.6 * 52;
  let s = `<g id="ggw" data-tip="Gegengewicht: blauer Rahmen, rotbraune Füllstücke, oben gelbe Umlenkrolle (2:1). Gewicht = Kabine + halbe Nennlast.">`;
  s += `<rect x="356" y="${yb - h}" width="38" height="${h}" class="ggw-r"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="359" y="${yb - h + 16 + i * 13}" width="32" height="10" class="ggw-f"/>`;
  s += `<g id="gs"><circle cx="375" cy="${yb - h - 10}" r="12" class="scheibe gelb"/><path d="M363 ${yb - h - 10}L387 ${yb - h - 10}" class="speiche"/></g>`;
  return s + "</g>";
}
function lupe() {
  let s = `<rect x="510" y="30" width="370" height="1070" rx="6" class="lupe"/>` + t(695, OBEN$1 + 18, "FAHRKORB · INSPEKTIONSKASTEN (Lupe)", "ti");
  s += `<rect x="560" y="70" width="310" height="320" rx="6" class="ibox-gross" data-act="kasten" data-tip="Inspektionskasten auf dem Kabinendach: antippen öffnet ihn mit allen Adern"/>` + t(715, 86, "Inspektionskasten ▸ öffnen", "tw");
  s += `<rect x="752" y="94" width="110" height="166" rx="6" class="pendel" data-tip="Inspektionsbirne (gelb)"/>`;
  s += `<rect x="590" y="530" width="270" height="470" class="kab gross"/><rect id="plicht" x="610" y="540" width="170" height="440" class="kab-in"/>`;
  s += `<clipPath id="clp"><rect x="620" y="700" width="150" height="280"/></clipPath><g clip-path="url(#clp)"><rect id="pbl" x="620" y="700" width="75" height="280" class="kt-b"/><rect id="pbr" x="695" y="700" width="75" height="280" class="kt-b"/><rect id="pal" x="620" y="700" width="75" height="280" class="kt-a"/><rect id="par" x="695" y="700" width="75" height="280" class="kt-a"/></g>`;
  s += t(695, 694, "Kabinentür A (vorn), gestrichelt B (hinten)", "et2c");
  s += t(560, 1050, "unter dem Fahrkorb: Arretierung, Fangschalter, Notendschalter", "et2");
  return s;
}
const feldRect = (x0, y0, x1, y1, attr) => {
  const [a, b] = Z(x0, y0), [c, d] = Z(x1, y1);
  return `<rect x="${a}" y="${b}" width="${c - a}" height="${d - b}" ${attr}/>`;
};
const zt = (x, y, text2, c) => t(...Z(x, y), text2, c);
function schrank() {
  let s = feldRect(CAB.x0, CAB.y0 - 8, CAB.x1, CAB.y1, 'rx="6" class="schrank"') + t(Z((CAB.x0 + CAB.x1) / 2, 0)[0], OBEN$1 + 18, "SCHALTSCHRANK · Flur Etage 05 (Seite A)", "ti");
  s += feldRect(CAB.x0 + 6, CAB.y0, CAB.x1 - 6, CAB.y1 - 6, 'class="platte"');
  s += feldRect(940, 206, 1420, 314, 'rx="3" class="tableau" data-tip="Tableau (Schwenkrahmen) oben"') + feldRect(940, 330, 1420, 456, 'rx="3" class="tableau" data-tip="Tableau unten: Achtung, orange Adern sind auch bei Q1 AUS unter Spannung"');
  s += feldRect(1330, 430, 1414, 450, 'class="warn" data-tip="Warnschild: fremdgespeiste Stromkreise"') + zt(1372, 444, "⚠ fremdgespeist", "warnt");
  s += feldRect(1385, 760, 1425, 816, 'rx="2" class="warn" data-tip="Evakuierungsanleitung an der Schranktür"') + zt(1405, 780, "EVAK.", "warnt") + zt(1405, 792, "Anlei-", "warnt") + zt(1405, 804, "tung", "warnt");
  return s;
}
function kanaele() {
  const k2 = (x, y, w, h, tip2, c = "kanal") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}" data-tip="${tip2}"/>`;
  const hoch = (i) => Math.max(22, EY$1[i] + 16), vl = Math.max(22, EX$2[0] + 18), vr2 = Math.max(22, EX$2[1] + 18);
  const x0 = Z(914, 0)[0], x1 = Z(1446, 0)[0], oben = Z(VL, DUCT[0])[1], unten2 = Z(VL, DUCT[8])[1];
  let s = "";
  DUCT.forEach((y, i) => {
    s += k2(x0, Z(VL, y)[1] - hoch(i) / 2, x1 - x0, hoch(i), "Verdrahtungskanal");
  });
  s += k2(Z(VL, 0)[0] - vl / 2, oben - 11, vl, unten2 - oben + 22, "Verdrahtungskanal links");
  s += k2(Z(VR$1, 0)[0] - vr2 / 2, oben - 11, vr2, unten2 - oben + 22, "Verdrahtungskanal rechts");
  s += k2(RX$2 - 16, OBEN$1 + 24, Z(VL, 0)[0] - RX$2 + 34, 38 - OBEN$1 - 24, "Kabelweg vom Schrank in den Schachtkopf", "kanal kk");
  s += k2(RX$2 - 16, 30, 32, Y$1(0.2) - 30, "Schachtleitung an der Wand", "kanal kk");
  s += k2(XV(PBX) - 24, CAB.y0 + 14, 48, 1040, "Adern aus dem Hängekabel im Inspektionskasten", "kanal kk");
  return s;
}
function aderFarbe(n) {
  return n.art === "PE" ? "grün-gelb" : n.art === "N" ? "hellblau" : n.fremd && n.art === "L" ? "orange (fremdgespeist, vor Q1)" : n.art === "L" ? "braun/schwarz" : n.art === "SK" ? "braun (Sicherheitskreis 230 V)" : n.art === "DC" ? "rot (24 V)" : n.art === "GND" ? "violett (GND)" : n.art === "MOT" ? "schwarz" : "rosa (Signal)";
}
function spannung(s, n, an) {
  if (n.art === "PE") return "Schutzleiter, 0 V";
  if (!an) return '<span class="no">0 V – spannungslos</span>';
  if (n.art === "N") return "Neutralleiter (führt Strom zurück)";
  if (n.art === "GND") return "0 V Bezugspotential";
  if (/^DC\.(A7|Y1)/.test(n.id)) return '<span class="ok">≈ 205 V DC Bremsspannung</span>';
  if (n.art === "DC") return '<span class="ok">24 V DC</span>';
  if (n.art === "MOT") return s.faehrt() ? '<span class="ok">0–400 V, variable Frequenz</span>' : "Ausgang gesperrt (Motor steht)";
  if (n.art === "SIG") return '<span class="ok">Datensignal</span>';
  return /^(NETZ\.)?L[123]\.|^NETZ\.L/.test(n.id) ? '<span class="ok">230 V gegen N, 400 V zwischen den Außenleitern</span>' : '<span class="ok">230 V AC gegen N</span>';
}
function startLab(exit) {
  let sim2 = new Sim(), fst2 = new Fst(sim2), brille = false, speed = 1, ablauf2 = null, fest = null, schwebt = null, spurT = 0;
  S = sim2;
  const root = document.createElement("div");
  root.id = "lab";
  const szen = `<option value="">Normalbetrieb</option><optgroup label="Prüfungen">${PRUEFUNGEN.map((p) => `<option value="${p.id}">${p.id} ${p.titel}</option>`).join("")}</optgroup><optgroup label="Störungen">${STOERUNGEN.map((x) => `<option value="${x.id}">${x.id} ${x.titel}</option>`).join("")}</optgroup>`;
  root.innerHTML = `<div id="labbar"><b>2D-Testmodus</b>
    <button id="lb-brille" title="Taste B">👓 Brille</button><button id="lb-adern" title="Alle Adern aus- und wieder einblenden, der Weg unter der Brille bleibt sichtbar">Verdrahtung ausblenden</button><button id="lb-netz">⚡ Netz</button>
    <label class="lbl-last">Beladung <input id="lb-last" type="range" min="0" max="100" step="5" value="0"><span id="lb-lastv">0 %</span></label>
    <select id="lb-szen">${szen}</select><button id="lb-speed" title="Zeitraffer">1×</button><span class="lb-ans"><button data-ans="0" title="Ganze Anlage">Alles</button><button data-ans="1">Schacht</button><button data-ans="2">Fahrkorb</button><button data-ans="3">Schrank</button></span>
    <button id="lb-det" title="Detail-Lupe: Begrenzer, Seilaufhängung mit Ohrring, Fanghebel, Spanngewicht, Notendschalter">🔍 Details</button><button id="lb-kasten" title="Inspektionskasten öffnen">📦 Kasten</button><button id="lb-notruf" title="Notruf-Gateway, Sprechstelle und Notruftaster">☎ Notruf</button><button id="lb-side">☰ Info</button><button id="lb-exit">✕ Menü</button></div>
    <div id="labmain"><svg id="labsvg" preserveAspectRatio="xMidYMid meet"></svg>
    <button id="labzieh" class="zieh hidden"></button><div id="labtoast" class="hidden"></div><div id="labkasten" class="hidden"></div><div id="labnotruf" class="hidden"></div><div id="labdet" class="hidden"><div class="dt-tabs">${DET_TABS.map(([k2, n]) => `<button data-tab="${k2}">${n}</button>`).join("")}<button class="dt-x" title="Schließen">✕</button></div><svg id="detsvg" viewBox="0 0 420 320"></svg></div>
    <div id="labside"><div class="sec"><h3>Info</h3><div id="labinfo"></div></div>
      <div class="sec" id="labprsec"><h3 id="labprt">Prüfung</h3><ol id="labsteps"></ol></div>
      <div class="sec"><h3>Steuerung FST</h3><canvas id="labfst"></canvas><div id="labfstkey">Klick = Taste. Strg halten und klicken: bis zu zwei Tasten bleiben gedrückt (Shift, dann ▲).</div></div></div></div>
    <div id="labtip" class="hidden"></div>`;
  document.body.append(root);
  const $2 = (id) => root.querySelector("#" + id);
  const svg = $2("labsvg"), info = $2("labinfo"), tip2 = $2("labtip");
  let basis2 = "Zeige mit der Maus auf ein Bauteil oder eine Ader. Schalter und Taster lassen sich anklicken.<br><b>Brille</b> (B) aufsetzen: Zeige auf eine Ader, dann leuchtet nur ihr Weg von der Einspeisung bis zum Verbraucher. Klick (am Handy antippen) hält ihn fest, ein Klick ins Leere löst ihn. Am festgehaltenen Weg kannst du die <b>Ader abziehen</b> und so einen Fehler bauen.<br><small>Mausrad oder zwei Finger = zoomen, Ziehen = verschieben, oben die Bereiche.</small>";
  info.innerHTML = basis2;
  const det = new Details($2("detsvg")), detBox = $2("labdet");
  const zeigeDet = (k2) => {
    detBox.classList.toggle("hidden", !k2);
    $2("lb-det").classList.toggle("on", !!k2);
    if (k2) {
      det.zeige(k2);
      detBox.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === k2));
    }
  };
  detBox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    zeigeDet(b.classList.contains("dt-x") ? null : b.dataset.tab);
  });
  $2("lb-det").onclick = () => zeigeDet(detBox.classList.contains("hidden") ? det.tab : null);
  const kasten = new Kasten2D($2("labkasten"), () => sim2, () => brille, spannung, zieheDort);
  const notruf = new Notruf2D($2("labnotruf"), () => sim2, () => brille, meldung, zieheDort);
  $2("lb-kasten").onclick = () => {
    notruf.zu();
    if (kasten.offen) kasten.zu();
    else kasten.auf();
  };
  $2("lb-notruf").onclick = () => {
    kasten.zu();
    if (notruf.offen) notruf.zu();
    else notruf.auf();
  };
  det.svg.addEventListener("pointermove", (e) => {
    const el = e.target.closest("[data-tip]");
    zeigeTip((el == null ? void 0 : el.dataset.tip) ?? "", e.clientX, e.clientY);
  });
  det.svg.addEventListener("pointerleave", () => tip2.classList.add("hidden"));
  info.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-ader]");
    if (b) halte(ADERN[+b.dataset.ader]);
  });
  $2("labzieh").onclick = () => {
    if (fest) ziehe(fest.i);
  };
  const KANTEN = kanten();
  verlegeSpuren(KANTEN);
  const BW2 = VW2 + EX$2[0] + EX$2[1], BH = Z(CAB.x0, VH)[1] - OBEN$1;
  svg.innerHTML = `<defs><pattern id="peS" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#2f9e44"/><rect width="3" height="6" fill="#f2d000"/></pattern></defs>
    <g id="bg">${schacht()}<g transform="translate(${DL},0)">${lupe()}</g>${schrank()}</g><g id="hinten"></g><g id="kanaele">${kanaele()}</g><g id="wires"></g><path id="hkj" class="hkj" data-tip="Hängekabel (flach, schwarz) vom Schacht zum Fahrkorb"/><g id="hl"></g>
    <g id="devs">${DEVS.map(devSvg).join("")}</g><g id="moving">${ggw()}${kabine()}<g id="seile"></g>${vorn$1()}</g>`;
  const wires = svg.querySelector("#wires"), hl = svg.querySelector("#hl");
  const mk2 = (tag, attrs, parent) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k2 in attrs) e.setAttribute(k2, attrs[k2]);
    parent.append(e);
    return e;
  };
  const ADERN = alsAdern(KANTEN), modell2 = alsSchrank(ADERN), gezogen = /* @__PURE__ */ new Map();
  const kant = KANTEN.map((k2) => {
    const pts = gezeichnet(weg(k2.a, k2.b, k2.net), k2.net), d = pfadD(pts), c = farbe(k2.net), dyn = k2.a.d.zone === "car" || k2.b.d.zone === "car";
    const els = [mk2("path", { d, class: "w", "data-net": k2.net, style: `stroke:${c < 0 ? "#2f9e44" : "#" + c.toString(16).padStart(6, "0")}` }, wires)];
    if (c < 0) els.push(mk2("path", { d, class: "w pe2", "data-net": k2.net }, wires));
    return { ...k2, dyn, els, pts };
  });
  const deko = (net2, pts) => {
    const c = farbe(net2);
    mk2("path", { d: pfadD([pts.map(([x, y]) => Z(x, y))]), class: "w", "data-net": net2, style: `stroke:#${c.toString(16).padStart(6, "0")}` }, wires);
  };
  deko(skO("S130.1"), [[200, Y$1(floorY(5) + 2.1)], [196, Y$1(floorY(5) + 2.1)], [196, Y$1(floorY(3) + 2.1)], [200, Y$1(floorY(3) + 2.1)]]);
  deko(skU("S130.1"), [[200, Y$1(floorY(3) + 2.1)], [194, Y$1(floorY(3) + 2.1)], [194, Y$1(floorY(1) + 2.1)], [200, Y$1(floorY(1) + 2.1)]]);
  deko(skO("S130.2"), [[320, Y$1(floorY(4) + 2.1)], [324, Y$1(floorY(4) + 2.1)], [324, Y$1(floorY(2) + 2.1)], [320, Y$1(floorY(2) + 2.1)]]);
  deko(skU("S130.2"), [[320, Y$1(floorY(2) + 2.1)], [326, Y$1(floorY(2) + 2.1)], [326, Y$1(floorY(0) + 2.1)], [320, Y$1(floorY(0) + 2.1)]]);
  deko("L.K72", [[124, Y$1(17)], [124, Y$1(2.5)]]);
  const lampen2 = [2.5, 6, 9.5, 13, 16.5].map((m) => mk2("circle", { cx: "124", cy: String(Y$1(m)), r: "3.4", class: "sl", "data-tip": "Schachtleuchte E72" }, svg.querySelector("#bg")));
  const seile = svg.querySelector("#seile");
  const seil = [0, 1, 2, 3].map(() => mk2("path", { class: "seil", "data-tip": "Tragseile (2:1): Festpunkt auf der linken Fahrkorbschiene → unter den zwei Rollen am Fahrkorb durch → über die Treibscheibe → unter der Gegengewichtsrolle durch → Festpunkt über dem Gegengewicht" }, seile));
  const hkj = svg.querySelector("#hkj");
  const devEl = /* @__PURE__ */ new Map();
  svg.querySelectorAll(".dev").forEach((g) => devEl.set(g.dataset.id, g));
  const q = (sel) => svg.querySelector(sel);
  const vb = { x: 0, y: OBEN$1, w: BW2, h: BH };
  const setVb = () => svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const toSvg = (cx, cy) => {
    const m = svg.getScreenCTM().inverse();
    const p = new DOMPoint(cx, cy).matrixTransform(m);
    return [p.x, p.y];
  };
  const zoomAt = (cx, cy, f2) => {
    const [x, y] = toSvg(cx, cy), w = Math.max(120, Math.min(BW2 * 1.4, vb.w * f2)), k2 = w / vb.w;
    vb.x = x - (x - vb.x) * k2;
    vb.y = y - (y - vb.y) * k2;
    vb.w = w;
    vb.h = vb.h * k2;
    setVb();
  };
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, e.deltaY > 0 ? 1.15 : 1 / 1.15);
  }, { passive: false });
  const ptr = /* @__PURE__ */ new Map();
  const holds = /* @__PURE__ */ new Map();
  let moved = false, pinch = 0, downEl = null;
  const ziel = (e) => e.target.closest("[data-act],[data-id],[data-net],[data-tip]");
  const holdDev = (el) => {
    const g = el && !el.closest("[data-act]") ? el.closest("[data-id]") : null;
    const d = g && DEV.get(g.dataset.id);
    return d && d.hold ? d : null;
  };
  svg.addEventListener("pointerdown", (e) => {
    try {
      svg.setPointerCapture(e.pointerId);
    } catch {
    }
    const el = ziel(e), d = holdDev(el);
    if (d) {
      if (!e.ctrlKey) {
        holds.set(e.pointerId, d);
        d.hold(sim2, true);
      } else if (!strgHalten(d, () => d.hold(sim2, true), () => {
        d.hold(sim2, false);
        neuRechnen();
      })) meldung("Mit Strg höchstens zwei Taster gleichzeitig.");
      zeigeInfo(el);
      neuRechnen();
      return;
    }
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (ptr.size === 1) {
      moved = false;
      downEl = el;
    } else pinch = 0;
  });
  svg.addEventListener("pointermove", (e) => {
    if (holds.has(e.pointerId)) return;
    const p = ptr.get(e.pointerId);
    if (!p) {
      if (e.pointerType === "mouse") hover2(e);
      return;
    }
    if (ptr.size === 2) {
      const [a, b] = [...ptr.values()], d0 = Math.hypot(a.x - b.x, a.y - b.y);
      p.x = e.clientX;
      p.y = e.clientY;
      const [a2, b2] = [...ptr.values()], d1 = Math.hypot(a2.x - b2.x, a2.y - b2.y);
      if (d0 > 0) zoomAt((a2.x + b2.x) / 2, (a2.y + b2.y) / 2, d0 / d1);
      pinch = 1;
      moved = true;
      return;
    }
    if (!moved && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 7) moved = true;
    if (moved) {
      const [x0, y0] = toSvg(p.x, p.y), [x1, y1] = toSvg(e.clientX, e.clientY);
      vb.x -= x1 - x0;
      vb.y -= y1 - y0;
      setVb();
    }
    p.x = e.clientX;
    p.y = e.clientY;
  });
  const up = (e) => {
    const h = holds.get(e.pointerId);
    if (h) {
      holds.delete(e.pointerId);
      h.hold(sim2, false);
      neuRechnen();
      return;
    }
    if (!ptr.delete(e.pointerId)) return;
    if (!moved && !pinch && ptr.size === 0) klick2(downEl, e);
    if (ptr.size === 0) pinch = 0;
  };
  svg.addEventListener("pointerup", up);
  svg.addEventListener("pointercancel", up);
  svg.addEventListener("pointerleave", () => {
    tip2.classList.add("hidden");
    zeige(null);
  });
  const teilName = (k2) => {
    var _a3;
    return ((_a3 = DEV.get(k2)) == null ? void 0 : _a3.name) ?? k2;
  };
  const aderText = (d) => {
    const n = NETZE.get(d.net);
    return `<b>Ader: ${n.name}</b><br>${spannung(sim2, n, liveNetze(sim2).has(d.net))} · ${aderFarbe(n)}<br><small>${teilName(d.a)} → ${teilName(d.b)}</small>`;
  };
  const naehe = (i, x, y) => Math.min(...kant[i].pts.map((p) => abstand(p, x, y)));
  function trifft(el, e) {
    var _a3, _b2;
    if (el == null ? void 0 : el.closest('[data-act]:not([data-act="kasten"])')) return null;
    const [x, y] = toSvg(e.clientX, e.clientY), px2 = 1 / (((_a3 = svg.getScreenCTM()) == null ? void 0 : _a3.a) || 1), id = (_b2 = el == null ? void 0 : el.closest("[data-id]")) == null ? void 0 : _b2.dataset.id;
    let best = null, min = (e.pointerType === "mouse" ? 8 : 18) * px2;
    if (id) {
      min = Infinity;
      kant.forEach((k2, i) => {
        for (const en of [k2.a, k2.b]) if (en.d.id === id) {
          const [ex, ey] = Z(...punkt(en)), m = Math.hypot(x - ex, y - ey);
          if (m < min) {
            min = m;
            best = ADERN[i];
          }
        }
      });
      return best;
    }
    if (!root.classList.contains("ohne-adern")) for (let i = 0; i < kant.length; i++) {
      const m = naehe(i, x, y);
      if (m < min) {
        min = m;
        best = ADERN[i];
      }
    }
    return best;
  }
  function tipText(el) {
    var _a3, _b2, _c;
    if (!el) return "";
    const id = (_a3 = el.closest("[data-id]")) == null ? void 0 : _a3.dataset.id;
    if (id) {
      const d = DEV.get(id);
      const z = ((_b2 = d.zustand) == null ? void 0 : _b2.call(d, sim2)) ?? (d.an ? d.an(sim2) ? "an" : "aus" : "");
      const ein = d.o.filter((n) => {
        var _a4, _b3, _c2;
        return ((_a4 = NETZE.get(n)) == null ? void 0 : _a4.art) !== "PE" && ((_b3 = NETZE.get(n)) == null ? void 0 : _b3.art) !== "N" && ((_c2 = NETZE.get(n)) == null ? void 0 : _c2.art) !== "GND";
      });
      const sp = ein.length ? `<br>Eingang: ${ein.some((n) => liveNetze(sim2).has(n)) ? '<span class="ok">Spannung da</span>' : '<span class="no">0 V</span>'}` : "";
      return `<b>${d.name}</b>${z ? `<br>Zustand: ${z}` : ""}${sp}${d.zweck ? `<br><small>${d.zweck}</small>` : ""}${d.click || d.hold ? '<br><small class="hint">' + (d.hold ? "gedrückt halten (Handy: mit zwei Fingern zwei Taster; PC: Strg halten und klicken, höchstens zwei)" : "Klick = schalten") + "</small>" : ""}`;
    }
    return ((_c = el.closest("[data-tip]")) == null ? void 0 : _c.dataset.tip) ?? "";
  }
  function zeigeTip(html, x, y) {
    tip2.classList.toggle("hidden", !html);
    if (html) {
      tip2.innerHTML = html;
      const r = root.getBoundingClientRect();
      tip2.style.left = `${Math.max(4, Math.min(x + 16, r.width - 310))}px`;
      tip2.style.top = `${Math.max(4, Math.min(y + 16, r.height - 140))}px`;
    }
  }
  const hover2 = (e) => {
    const el = ziel(e), d = brille ? trifft(el, e) : null;
    zeige(d);
    svg.style.cursor = d ? "pointer" : "";
    zeigeTip(d && !(el == null ? void 0 : el.closest("[data-id]")) ? aderText(d) : tipText(el), e.clientX, e.clientY);
  };
  function zeigeInfo(el) {
    const h = tipText(el);
    if (h && !fest) info.innerHTML = basis2 = h;
  }
  let notiz = "", notizT = 0;
  let toastT2 = 0;
  function meldung(m) {
    if (!m) return;
    $2("labtoast").textContent = m;
    $2("labtoast").classList.remove("hidden");
    clearTimeout(toastT2);
    toastT2 = window.setTimeout(() => $2("labtoast").classList.add("hidden"), 5e3);
    notiz = `<b>${m}</b><br>`;
    notizT = 6;
    basis2 = `<b>${m}</b>`;
    if (fest || schwebt) zeichneSpur(true);
    else info.innerHTML = basis2;
  }
  function ziehe(i) {
    const d = modell2.schrank.draehte[i], wieder = gezogen.has(i);
    const m = aendern(modell2, sim2, d, "b", { an: d.b, steckt: wieder });
    for (const el of kant[i].els) el.classList.toggle("los", !wieder);
    if (wieder) {
      gezogen.get(i).remove();
      gezogen.delete(i);
    } else {
      const [x, y] = kant[i].pts.at(-1).at(-1);
      gezogen.set(i, mk2("path", { d: `M${x - 4} ${y - 4}l8 8m0 -8l-8 8`, class: "losx" }, wires));
    }
    neuRechnen();
    tip2.classList.add("hidden");
    meldung(m);
  }
  function zieheDort(name2, ab2) {
    const m = ziehen(modell2, sim2, name2, ab2);
    neuRechnen();
    if (name2.startsWith("kk:")) meldung(m);
    return m;
  }
  function zeige(d) {
    if (d !== schwebt) {
      schwebt = d;
      spurT = 0;
      zeichneSpur();
    }
  }
  function halte(d) {
    fest = d;
    schwebt = null;
    spurT = 0;
    zeichneSpur();
  }
  function klick2(el, e) {
    var _a3, _b2;
    if (!el) {
      halte(null);
      return;
    }
    const act = el.closest("[data-act]");
    if ((act == null ? void 0 : act.dataset.act) === "kasten") {
      if (brille && trifft(el, e)) return halte(trifft(el, e));
      return kasten.auf();
    }
    if (!brille && el.closest('[data-id="NOTRUF"]')) return notruf.auf();
    if (act) {
      const [a, k2] = act.dataset.act.split(":"), n = +k2;
      if (a === "ruf") meldung(sim2.call(n, true) ? `Außenruf ${pad$1(n)} angenommen` : `Ruf ${pad$1(n)} gesperrt (${sim2.fst().a || "Steuerung aus"})`);
      if (a === "inn") meldung(sim2.call(n, true, true) ? `Innenruf ${pad$1(n)}` : `Innenruf ${pad$1(n)} gesperrt`);
      if (a === "drei") meldung(sim2.dreikant(n) ? `Schachttür ${pad$1(n)} mit dem Dreikant entriegelt – sie schließt von selbst wieder` : `Schachttür ${pad$1(n)} ${Sim.ANTRIEB_HAELT}`);
      return;
    }
    const id = (_a3 = el.closest("[data-id]")) == null ? void 0 : _a3.dataset.id;
    const dtab = ((_b2 = el.closest("[data-det]")) == null ? void 0 : _b2.dataset.det) ?? DET_VON[id ?? ""];
    if (dtab) zeigeDet(dtab);
    const d = id ? DEV.get(id) : void 0;
    if (d == null ? void 0 : d.click) {
      meldung(d.click(sim2));
      neuRechnen();
      if (fest) zeichneSpur(true);
    } else if (brille) halte(trifft(el, e));
    else if (d && !d.hold) info.innerHTML = basis2 = tipText(el);
    else if (!d && e.pointerType !== "mouse") info.innerHTML = basis2 = tipText(el) || basis2;
    if (id === "A1" && !brille) root.classList.add("side-on");
    if (e.pointerType !== "mouse") zeigeTip(brille && fest && !id ? aderText(fest) : tipText(el), e.clientX, e.clientY);
  }
  const leuchtet = /* @__PURE__ */ new Map();
  let bild2 = "";
  const hlD = (k2, rueck) => pfadD(rueck ? k2.pts.slice().reverse().map((p) => p.slice().reverse()) : k2.pts);
  function zeichneSpur(neu2 = false) {
    const d = schwebt ?? fest, knopf = $2("labzieh");
    knopf.classList.toggle("hidden", !fest);
    if (fest) knopf.textContent = `${gezogen.has(fest.i) ? "🔌 Ader wieder anklemmen" : "✂ Ader abziehen"} an ${teilName(fest.b)}`;
    if (!d) {
      if (bild2) {
        bild2 = "";
        hl.replaceChildren();
        leuchtet.clear();
        svg.classList.remove("spur");
        devEl.forEach((g) => g.classList.remove("weg"));
        info.innerHTML = basis2;
      }
      return;
    }
    const w = aderWeg(sim2, d, ADERN, istTeil), L = liveNetze(sim2);
    const zu = (i) => {
      var _a3;
      return ((_a3 = VERB.find((v) => v.a === w.netze[i] && v.b === w.netze[i + 1] && v.bmk === w.ueber[i])) == null ? void 0 : _a3.zu(sim2)) ?? true;
    };
    const stand = d.i + ":" + [...gezogen.keys()].join() + (schwebt ? "s" : "") + w.teile.map((t2) => t2.i + (L.has(t2.net) ? "+" : "-")).join() + w.netze.map((_, i) => +zu(i)).join("");
    if (stand === bild2 && !neu2) return;
    bild2 = stand;
    hl.replaceChildren();
    leuchtet.clear();
    svg.classList.add("spur");
    devEl.forEach((g) => g.classList.remove("weg"));
    let pos = "";
    w.teile.forEach((t2, i) => {
      var _a3;
      const nx = w.teile[i + 1], rueck = pos === t2.b || pos !== t2.a && !!nx && (nx.a === t2.a || nx.b === t2.a), k2 = kant[t2.i];
      pos = rueck ? t2.a : t2.b;
      leuchtet.set(k2, { el: mk2("path", { d: hlD(k2, rueck), class: `hl ${L.has(t2.net) ? "live" : "dead"}${t2.i === d.i ? " sel" : ""}` }, hl), rueck });
      for (const g of [t2.a, t2.b]) (_a3 = devEl.get(g)) == null ? void 0 : _a3.classList.add("weg");
    });
    const chips = [`<span class="chip q">${teilName(w.teile[0] ? [w.teile[0].a, w.teile[0].b].find((k2) => istTeil(k2, w.quelle)) ?? w.quelle : w.quelle)}</span>`];
    w.netze.forEach((n, i) => {
      if (i > 0) chips.push(`<span class="pf">➜</span><span class="chip b ${zu(i - 1) ? "zu" : "auf"}">${w.ueber[i - 1]}${zu(i - 1) ? "" : " ✖ offen"}</span>`);
      chips.push(`<span class="pf">➜</span><span class="chip n ${L.has(n) ? "zu" : "auf"}${n === d.net ? " sel" : ""}">${NETZE.get(n).name}</span>`);
    });
    const weiter2 = [...new Set(w.abzweige.map((a) => a.i))].slice(0, 12);
    info.innerHTML = (notizT > 0 ? notiz : "") + aderText(d) + `<br><small>${L.has(d.net) ? "Gelb = Strom fließt gerade, Laufrichtung = Stromrichtung." : "Spannungslos: grau = Weg laut Plan."}</small><div class="chips">${chips.join("")}</div><b>Endet bei:</b> ${teilName(w.ende)}` + (weiter2.length ? `<br><small>Abzweige (nicht mitgeleuchtet):</small><div class="wahl">${weiter2.map((i) => `<button data-ader="${i}">${teilName(ADERN[i].b)} <small>${NETZE.get(ADERN[i].net).name}</small></button>`).join("")}</div>` : "");
  }
  const setBrille = (on) => {
    brille = on;
    root.classList.toggle("brille", on);
    $2("lb-brille").classList.toggle("on", on);
    if (!on) {
      svg.style.cursor = "";
      halte(null);
    }
    kasten.brilleNeu();
    notruf.brilleNeu();
  };
  $2("lb-brille").onclick = () => setBrille(!brille);
  $2("lb-adern").onclick = () => {
    const aus = root.classList.toggle("ohne-adern"), b = $2("lb-adern");
    b.textContent = aus ? "Verdrahtung einblenden" : "Verdrahtung ausblenden";
    b.classList.toggle("on", aus);
  };
  $2("lb-netz").onclick = () => {
    sim2.netz = !sim2.netz;
    meldung(sim2.netz ? "Netz wieder da" : "Netzausfall: Zuleitung spannungslos");
  };
  const last2 = $2("lb-last");
  last2.oninput = () => {
    sim2.last = +last2.value / 100;
    $2("lb-lastv").textContent = `${last2.value} %`;
  };
  $2("lb-speed").onclick = () => {
    speed = speed === 1 ? 3 : speed === 3 ? 10 : 1;
    $2("lb-speed").textContent = `${speed}×`;
  };
  const sx2 = 890 + DC, sb = BW2 - sx2, oben = OBEN$1 + 24, hoehe = BH - 24, drittel = (i) => [sx2, oben + hoehe * i / 3, sb, hoehe / 3 + 20];
  const ANS = [[0, OBEN$1, BW2, BH], [0, oben, 450, hoehe], [490 + DL, oben, 410, hoehe], [sx2, oben, sb, hoehe], drittel(0), drittel(1), drittel(2)];
  let ans = 0;
  const zeigeAns = (i) => {
    const [x, y, w, h] = ANS[i];
    ans = i;
    Object.assign(vb, { x, y, w, h });
    setVb();
    root.querySelectorAll("[data-ans]").forEach((b) => b.classList.toggle("on", +b.dataset.ans === Math.min(i, 3)));
    root.querySelector('[data-ans="3"]').textContent = ["Schrank", "Schrank oben", "Schrank Mitte", "Schrank unten"][Math.max(0, i - 3)];
  };
  root.querySelectorAll("[data-ans]").forEach((b) => b.onclick = () => zeigeAns(+b.dataset.ans === 3 && ans >= 3 ? 3 + (ans - 2) % 4 : +b.dataset.ans));
  zeigeAns(innerWidth < innerHeight ? 1 : 0);
  $2("lb-side").onclick = () => root.classList.toggle(innerWidth > 1e3 ? "side-off" : "side-on");
  const szenSel = $2("lb-szen");
  szenSel.onchange = () => neu(szenSel.value);
  function neu(id) {
    strgLos();
    sim2 = S = new Sim();
    fst2 = new Fst(sim2);
    ablauf2 = null;
    halte(null);
    for (const i of [...gezogen.keys()]) {
      gezogen.get(i).remove();
      for (const el of kant[i].els) el.classList.remove("los");
      delete modell2.schrank.draehte[i].eb;
    }
    gezogen.clear();
    kasten.stecken();
    notruf.stecken();
    holds.clear();
    const p = PRUEFUNGEN.find((x) => x.id === id), st = STOERUNGEN.find((x) => x.id === id);
    if (p) {
      p.setup(sim2);
      ablauf2 = new Ablauf(p);
      info.innerHTML = basis2 = `<b>${p.titel}</b><br>${p.auftrag}`;
    }
    if (st) {
      st.setup(sim2);
      info.innerHTML = basis2 = `<b>${st.id} ${st.titel}</b><br>Kunde: ${st.kunde}`;
    }
    last2.value = String(Math.round(sim2.last * 100));
    $2("lb-lastv").textContent = `${last2.value} %`;
    $2("labprsec").classList.toggle("hidden", !p);
  }
  $2("labprsec").classList.add("hidden");
  const onKey = (e) => {
    if (e.code === "KeyB" && !e.repeat && !(e.target instanceof HTMLInputElement)) setBrille(!brille);
  };
  addEventListener("keydown", onKey);
  $2("lb-exit").onclick = () => {
    cancelAnimationFrame(raf);
    removeEventListener("keydown", onKey);
    strgLos();
    root.remove();
    exit();
  };
  const fc = $2("labfst"), fg = fc.getContext("2d");
  let fHover = null;
  const fingers2 = /* @__PURE__ */ new Map();
  const fKey = (e) => {
    const r = fc.getBoundingClientRect();
    return keyAt((e.clientX - r.left) / r.width * FW, (e.clientY - r.top) / r.height * FH);
  };
  fc.addEventListener("pointerdown", (e) => {
    const k2 = fKey(e);
    if (!k2) return;
    e.preventDefault();
    if (e.ctrlKey) {
      if (!strgTaste(fst2, k2)) meldung("Mit Strg höchstens zwei Tasten gleichzeitig.");
      return;
    }
    if (fst2.down.size && !fingers2.size) fst2.releaseAll();
    fst2.press(k2);
    fingers2.set(e.pointerId, k2);
    try {
      fc.setPointerCapture(e.pointerId);
    } catch {
    }
  });
  const fUp = (e) => {
    const k2 = fingers2.get(e.pointerId);
    if (k2) {
      fingers2.delete(e.pointerId);
      fst2.release(k2);
    }
  };
  fc.addEventListener("pointerup", fUp);
  fc.addEventListener("pointercancel", fUp);
  fc.addEventListener("pointermove", (e) => {
    fHover = fKey(e);
    fc.style.cursor = fHover ? "pointer" : "default";
    $2("labfstkey").textContent = fHover ? KEYS.find((b) => b.k === fHover).hilfe : "";
  });
  let raf = 0, tl = performance.now(), gbA = 0, tsA = 0;
  const rot = (el, a, cx, cy) => el.setAttribute("transform", `rotate(${(a * 180 / Math.PI).toFixed(1)} ${cx} ${cy})`);
  function frame2(now) {
    var _a3;
    raf = requestAnimationFrame(frame2);
    const dt = Math.min(0.05, (now - tl) / 1e3);
    tl = now;
    for (let i = 0; i < speed; i++) {
      sim2.step(dt);
      ablauf2 == null ? void 0 : ablauf2.step(sim2);
    }
    if (!detBox.classList.contains("hidden")) det.update(sim2, dt * speed);
    if (kasten.offen) kasten.neu();
    if (notruf.offen) notruf.neu();
    const s = sim2, L = liveNetze(s), cy = s.carY, off = Y$1(cy) - CAR0;
    q("#car").setAttribute("transform", `translate(0 ${off.toFixed(1)})`);
    const dA = s.carDoor.A * 44, dB = s.carDoor.B * 44;
    q("#cal").setAttribute("transform", `translate(${-dA} 0)`);
    q("#car_").setAttribute("transform", `translate(${dA} 0)`);
    q("#cbl").setAttribute("transform", `translate(${-dB} 0)`);
    q("#cbr").setAttribute("transform", `translate(${dB} 0)`);
    q("#pal").setAttribute("transform", `translate(${-s.carDoor.A * 73} 0)`);
    q("#par").setAttribute("transform", `translate(${s.carDoor.A * 73} 0)`);
    q("#pbl").setAttribute("transform", `translate(${-s.carDoor.B * 73} 0)`);
    q("#pbr").setAttribute("transform", `translate(${s.carDoor.B * 73} 0)`);
    q("#licht").classList.toggle("an", s.carLight());
    q("#plicht").classList.toggle("an", s.carLight());
    q("#ibled").classList.toggle("an", s.insp);
    q("#fangL").classList.toggle("ein", s.fangY !== null);
    q("#fangR").classList.toggle("ein", s.fangY !== null);
    q("#gbh").setAttribute("transform", s.fangY !== null ? `rotate(-12 184 ${CAR0 - 8})` : "");
    const ueber = Math.max(0, cy - (floorY(N - 1) + 0.12), floorY(0) - 0.12 - cy);
    q("#s61h").setAttribute("transform", `rotate(${(-Math.min(1, ueber / 0.1) * 40).toFixed(1)} 336 ${CAR0 - 62})`);
    q("#s61r").setAttribute("transform", `rotate(${(-Math.min(1, ueber / 0.1) * 40).toFixed(1)} 336 ${CAR0 - 62})`);
    const cwb = 0.6 + (floorY(N - 1) - cy), cwOff = Y$1(cwb) - Y$1(0.6), cwTop = Y$1(cwb + 2.6) - 10, yr = Y$1(cy) + RY$1;
    q("#ggw").setAttribute("transform", `translate(0 ${cwOff.toFixed(1)})`);
    seil[0].setAttribute("d", `M${SL} ${Y$1(TOPM) + 8}L${SL} ${yr}`);
    seil[1].setAttribute("d", `M${SR} ${yr}L${SR} ${GBY}`);
    seil[2].setAttribute("d", `M${TSX + 14} ${GBY}L363 ${cwTop}`);
    seil[3].setAttribute("d", `M387 ${cwTop}L387 ${Y$1(TOPM) + 8}`);
    gbA += s.v * dt * speed / 0.1;
    tsA += 2 * s.v * dt * speed / 0.14;
    rot(q("#gbs"), -gbA, GBX, GBY);
    rot(q("#ts"), -tsA, TSX, GBY);
    rot(q("#cs"), -gbA, SL + RR, CAR0 + RY$1);
    rot(q("#cs2"), -gbA, SR - RR, CAR0 + RY$1);
    rot(q("#gs"), -gbA * 0.7, 375, Y$1(0.6) - 2.6 * 52 - 10);
    const sp = q("#spann");
    sp.setAttribute("transform", s.glied("S10.1").closed ? "" : `rotate(8 114 ${Y$1(0.55)})`);
    q("#sperr").setAttribute("transform", s.glied("S3.1").closed ? "" : `rotate(35 ${GBX + 8} ${GBY + 14})`);
    q("#stoessel").setAttribute("transform", s.y101T > 0 ? "translate(0 5)" : "");
    hkj.setAttribute("d", pfadD([haengekabel$2(0).slice(1).map(([x, y]) => Z(x, y))]));
    for (const k2 of kant) if (k2.dyn) {
      k2.pts = gezeichnet(weg(k2.a, k2.b, k2.net), k2.net);
      const d = pfadD(k2.pts);
      for (const e of k2.els) e.setAttribute("d", d);
      const h = leuchtet.get(k2);
      h == null ? void 0 : h.el.setAttribute("d", hlD(k2, h.rueck));
    }
    for (let k2 = 0; k2 < N; k2++) {
      const o = s.doors[k2].open * 44;
      q(`#ldl${k2}`).setAttribute("transform", `translate(${-o} 0)`);
      q(`#ldr${k2}`).setAttribute("transform", `translate(${o} 0)`);
      q(`.rf${k2}`).classList.toggle("an", s.calls.has(k2));
      (_a3 = q(`.ck${k2}`)) == null ? void 0 : _a3.classList.toggle("an", s.innen.has(k2));
      const lk = q(`.lk${k2}`);
      lk == null ? void 0 : lk.classList.toggle("auf", s.doors[k2].open > 1e-3);
    }
    lampen2.forEach((l) => l.classList.toggle("an", L.has("L.K72")));
    for (const d of DEVS) {
      const g = devEl.get(d.id);
      if (d.an) g.classList.toggle("an", d.an(s));
      if (d.kind === "klemme" && brille) g.querySelectorAll(".kl").forEach((r2) => {
        const n = d.o[+r2.dataset.k] || d.u[+r2.dataset.k];
        r2.classList.toggle("live", L.has(n));
      });
    }
    const f2 = s.fst(), lines = f2.on ? [f2.a, f2.b, f2.c, f2.d] : ["", "", "", ""];
    for (let i = 0; i < 4; i++) q(`.lcd.l${i}`).textContent = (lines[i] ?? "").slice(0, 20);
    const ld = s.ledState();
    q(".led.f0").classList.toggle("an", !!ld.SKZU && s.on());
    q(".led.f1").classList.toggle("an", s.on() && s.bootT <= 0);
    q(".led.f2").classList.toggle("rot", s.on() && !!s.blockiert);
    const zone2 = s.inZone(), richt = s.last < 0.5 ? "↑ aufwärts (leer)" : "↓ abwärts (voll)";
    const mon = !L.has("L.F1001") ? ["", "", "", ""] : [
      `NETZ: ${s.netzOk() && s.q1 ? "OK" : "AUSFALL"}`,
      `USV: ${s.lo() ? "Netz" : "AKKU"} ${Math.round(s.akku2 * 100)}%`,
      zone2 ? "KABINE IN ZONE" : "KABINE AUSSERH. ZONE",
      `leicht: ${richt}`
    ];
    for (let i = 0; i < 4; i++) q(`.mon.m${i}`).textContent = mon[i];
    q('.k-zaehler[data-id="P1"] .zt').textContent = String(s.fz);
    q('.k-zaehler[data-id="P2"] .zt').textContent = `${s.bs}h`;
    const usv = s.usvOut() && s.usvAn;
    q(".ut.u0").textContent = usv ? s.usvIn() ? "230V NETZ" : "230V BATT" : "";
    q(".ut.u1").textContent = usv ? `${"▮".repeat(Math.ceil(s.akku * 5))}${"▯".repeat(5 - Math.ceil(s.akku * 5))} ${Math.round(s.akku * 100)}%` : "";
    devEl.get("USV").classList.toggle("akku", s.usvAn && !s.usvIn() && s.usvOut());
    q(".fut").textContent = !L.has("L1.FU") ? "" : s.faehrt() ? `${Math.abs(s.v * 50 / 1.6).toFixed(1)}Hz` : "RDY";
    q(".lmt").textContent = L.has("DC.X24") ? `${Math.round(s.last * 100)}%` : "";
    q(".copt").textContent = s.on() ? pad$1(s.near()) : "";
    notizT -= dt;
    if ((schwebt || fest) && (spurT += dt) > 0.3) {
      spurT = 0;
      zeichneSpur();
    }
    if (ablauf2) {
      $2("labprt").textContent = ablauf2.p.titel;
      $2("labsteps").innerHTML = ablauf2.p.schritte.map((x, i) => `<li class="${i < ablauf2.aktuell ? "ok" : i === ablauf2.aktuell ? "jetzt" : ""}">${i < ablauf2.aktuell ? "✔ " : ""}${x.text}${i === ablauf2.aktuell && x.hilfe ? `<br><small>${x.hilfe}</small>` : ""}${i < ablauf2.aktuell ? ` <small>(${Math.round(ablauf2.fertig[i])} s)</small>` : ""}</li>`).join("") + (ablauf2.erledigt ? '<li class="ok"><b>Prüfung bestanden – alle Schritte erledigt.</b></li>' : "");
    }
    const r = fc.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
    if (r.width && fc.width !== Math.round(r.width * dpr)) {
      fc.width = Math.round(r.width * dpr);
      fc.height = Math.round(r.width * FH / FW * dpr);
    }
    if (r.width) drawFront(fg, fc.width, fc.height, fst2, fHover);
  }
  raf = requestAnimationFrame(frame2);
}
const V$1 = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V$1(0, 1, 0), EX$1 = V$1(1, 0, 0);
const G = (p) => V$1(-0.4 - p.x, p.y, -p.z);
const X0$1 = -0.48, X1 = 0.08, Z0 = -0.39, Z1 = 0.11, Y0 = 2.541, Y1 = 2.741, T = 25e-4;
const IX = X0$1 + T, IW = X1 - X0$1 - 2 * T, YF = Y0 + T;
const BX = IX + 0.11 * IW, BZ = Z0 + T + 0.32 * (Z1 - Z0 - 2 * T), BW = 0.3, BD = 0.168, BY = YF + 96e-4;
const B = (bu, bv, h = 0) => V$1(BX + bu * BW, BY + h, BZ + bv * BD);
const ROOF = 2.406, EIN = 2.701, ZD = -0.358, SX0$1 = -0.476, SX1$1 = 0.074;
const yR = (r) => ROOF + 6e-3 + r + 5e-4, yF = (r) => YF + r + 3e-4, zW = (r) => Z0 - r - 8e-4;
const RX$1 = -85e-4, RY = YF + 75e-4, KP = 7e-3;
const LZ = Z0 - 3e-3, LY = Y1 + 2e-3, AUF = 1.8;
const ST = [
  ...[["X10", 9, 0.255], ["X11", 5, 0.38], ["X13", 4, 0.47], ["X14", 5, 0.56], ["X15", 4, 0.65], ["X16", 4, 0.73], ["X17", 4, 0.81]].map(([id, n, bu]) => ({ id, n, bu, bv: 0.035, dir: "z-", asc: false, art: "gruen" })),
  { id: "X12", n: 2, bu: 0.385, bv: 0.1, dir: "z-", asc: false, art: "gruen" },
  ...[["X9", 0.218], ["X8", 0.498], ["X7", 0.778]].map(([id, bv]) => ({ id, n: 6, bu: 0.025, bv, dir: "x-", asc: true, art: "gruen" })),
  ...[["X18", 5, 0.208], ["X19", 9, 0.517], ["X20", 5, 0.81]].map(([id, n, bv]) => ({ id, n, bu: 0.948, bv, dir: "x+", asc: false, art: "gruen" })),
  ...[["X6", 9, 0.145], ["X5", 5, 0.292], ["X4", 4, 0.405], ["X3", 6, 0.518], ["X2", 6, 0.651], ["X1", 9, 0.827]].map(([id, n, bu]) => ({ id, n, bu, bv: 0.965, dir: "z+", asc: true, art: "gruen" })),
  { id: "X22", n: 5, bu: 0.439, bv: 0.816, dir: "z-", asc: true, art: "orange" },
  { id: "X21", n: 9, bu: 0.686, bv: 0.815, dir: "z-", asc: true, art: "orange" },
  { id: "X27", n: 7, bu: 0.655, bv: 0.7, dir: "z-", asc: true, art: "gruen" },
  { id: "X24", n: 9, bu: 0.496, bv: 0.255, dir: "z-", asc: true, art: "gruen" },
  { id: "X26", n: 4, bu: 0.8, bv: 0.335, dir: "z+", asc: true, art: "gruen" },
  { id: "X32", n: 9, bu: 0.632, bv: 0.498, dir: "y", asc: true, art: "hebel", achse: "x" },
  { id: "X31", n: 9, bu: 0.88, bv: 0.3, dir: "y", asc: true, art: "stift", achse: "z" },
  { id: "X30", n: 22, bu: 0.73, bv: 0.194, dir: "y", asc: true, art: "header", achse: "x" }
];
const stMass = (s) => {
  const header = s.art === "header", p = header ? 381e-5 : 5e-3, L = (header ? 11 : s.n) * p + 3e-3;
  const D = header ? 0.012 : 0.0105, H = header ? 0.016 : s.art === "hebel" ? 0.014 : 0.0125;
  const ax = s.achse ?? (s.dir[0] === "z" ? "x" : "z");
  return { p, L, D, H, ax, w: ax === "x" ? L : D, d: ax === "x" ? D : L };
};
const RELAIS = [
  ["K1", 0.109, 0.853],
  ["K2", 0.109, 0.753],
  ["K3", 0.109, 0.65],
  ["K4", 0.109, 0.55],
  ["K5", 0.109, 0.45],
  ["K6", 0.109, 0.347],
  ["K7", 0.109, 0.249],
  ["K8", 0.109, 0.155],
  ["K10", 0.861, 0.678],
  ["K11", 0.861, 0.54],
  ["K9", 0.9, 0.83, true]
];
const JUMPER = [
  ["J81", 0.34, true],
  ["J71", 0.367, true],
  ["JK1", 0.444, null],
  ["JK2", 0.471, null],
  ["JK3", 0.498, null],
  ["JT", 0.527, false],
  ["J5", 0.58, false],
  ["J31", 0.622, true],
  ["J21", 0.652, true],
  ["J25", 0.262, false, 0.68],
  ["J112", 0.42, true, 0.68]
];
const LED_POS = [
  // id, Aufdruck, bu, bv, Farbe
  ["betr", "BETR", 0.6, 0.12, 3133519],
  ["bus", "BUS", 0.63, 0.12, 16761370],
  ["sk", "TÜR", 0.66, 0.12, 3133519],
  ["nh", "NH", 0.69, 0.12, 3133519],
  ["insp", "INSP", 0.72, 0.12, 16761370],
  ["k10", "K10", 0.79, 0.678, 16726570]
];
const TUER = (s) => ["+24 V", `Tür ${s} Endkontakt AUF`, "+24 V", `Tür ${s} Endkontakt ZU`, "+24 V", `Tür ${s} Reversierkontakt`, "+24 V zum Lichtgitter", `Lichtgitter ${s} frei`, "0 V"];
const TUER_AUS = (s, auf2, zu, dr) => [`gemeinsam ${zu}/${auf2}`, `${auf2} Tür ${s} öffnen`, `${zu} Tür ${s} schließen`, `${dr} Zwangsschließen, Schließer`, `${dr} Öffner`, `${dr} gemeinsam`];
const PINS = {
  X1: ["S77.5 Ausgang", "PE", "S77.5 Eingang", "S192.2 Ausgang", "PE", "S192.2 Eingang", "S192.1 Ausgang", "PE", "S192.1 Eingang"],
  X2: ["S6.1 Notendschalter Ausgang", "PE", "S6.1 Eingang", "S7.1 Fangschalter Ausgang", "PE", "S7.1 Eingang"],
  X3: ["S120.1 Tür A Ausgang", "PE", "S120.1 Tür A Eingang", "S120.2 Tür B Ausgang", "PE", "S120.2 Tür B Eingang"],
  X4: ["Gong +24 V", "Gong Ton 1", "Gong Ton 2", "0 V"],
  X5: ["+24 V", "Leerlast", "Volllast", "Überlast", "0 V"],
  X6: TUER("A"),
  X7: TUER_AUS("A", "K3", "K2", "K1"),
  X8: ["K5 Riegel A Öffner", "K5 Riegel A gemeinsam", "K5 Riegel A Schließer", "K4 Riegel B Öffner", "K4 Riegel B gemeinsam", "K4 Riegel B Schließer"],
  X9: TUER_AUS("B", "K8", "K7", "K6"),
  X10: TUER("B"),
  X11: ["+24 V", "externer Lichtsensor", "+24 V gepuffert (G2)", "+8 V", "0 V"],
  X12: ["Bus A zum Tableau", "Bus B zum Tableau"],
  X13: ["Notlicht +", "Notlicht −", "Notruftaster Öffner", "Notruftaster gemeinsam"],
  X14: ["+24 V für Zone A", "Zonenschalter A", "0 V", "+24 V für Zone B", "Zonenschalter B"],
  X15: ["Reserve Geber Takt +", "Reserve Geber Takt −", "Reserve Geber Daten +", "Reserve Geber Daten −"],
  X16: ["Sprechader D", "Sprechader C", "Sprechader B", "Sprechader A"],
  X17: ["Bündigschalter −", "Bündigschalter +", "Telefonleitung b", "Telefonleitung a"],
  X18: ["PE", "L3", "L2", "L1 Türantriebe", "N"],
  X19: ["L Licht hinter K10", "PE", "N Licht", "L Lüfter hinter K11", "PE", "N Lüfter", "L Licht Einspeisung", "PE", "N"],
  X20: ["Notruftaster unter dem Fahrkorb", "Notruftaster unter dem Fahrkorb", "K9 Notruf gemeinsam", "K9 Notruf Öffner", "K9 Notruf Schließer"],
  X21: ["Inspektion AUF", "Inspektion AB", "SK zur Birne (S15, Normalfahrt)", "Rückholung: Überbrückung X2", "SK zur Überbrückung (S15)", "SK zurück von der Birne", "N Steckdose", "PE", "L Steckdose"],
  X22: ["+24 V", "Inspektion EIN", "AUF", "AB", "SCHNELL"],
  X23: ["+5 V", "Senden", "Empfangen", "0 V"],
  X24: ["0 V", "E/A 72", "E/A 73 Spule K5", "E/A 74 Tür A AUF (über K5)", "E/A 75 Tür A ZU", "E/A 76 Tür B AUF (über K5)", "E/A 77 Tür B ZU", "E/A 78", "+24 V"],
  X25: ["Positionsgeber (Sub-D, 9 Stifte)"],
  X26: ["Notruftaster", "Notruftaster", "L Schachtlicht-Taster", "L Schachtlicht"],
  X27: ["Endschalter AUF", "Endschalter AUF", "Endschalter AB", "Endschalter AB", "Klappgeländer", "Klappgeländer", "N Sicherheitskreis"],
  X30: [
    "+24 V",
    "Bus A",
    "Geber Daten +",
    "Geber Takt −",
    "Sprechader A",
    "Sprechader C",
    "Zonengeber A",
    "Telefon a",
    "Bündig A",
    "G2 + (24 V gepuffert)",
    "0 V",
    "0 V",
    "Notruf",
    "Bus B",
    "Geber Daten −",
    "Geber Takt +",
    "Sprechader B",
    "Sprechader D",
    "Zonengeber B",
    "Telefon b",
    "Bündig B",
    "+24 V"
  ],
  X31: ["N", "L1 Türantriebe", "L2", "L3", "N Fahrkorblicht", "L Fahrkorblicht", "L Schachtlicht-Taster", "L Schachtlicht", "PE (dazu eine grün-gelbe Ader auf der Platinenschraube)"],
  X32: [
    "Tür A, zurück zur FST",
    "Tür B, Abgriff",
    "Türkreis Einspeisung (Tür C)",
    "NOT-HALT Fahrkorb, zurück",
    "Inspektion AUF (→ X27.1)",
    "Inspektion AB (→ X27.3)",
    "Normalfahrt (→ X27.5)",
    "Rückholung: Überbrückung X2",
    "N Sicherheitskreis"
  ]
};
const TITEL = {
  X1: "Sicherheitskreis Arretierung und S77.5",
  X2: "Fang- und Notendschalter",
  X3: "Fahrkorbtürkontakte",
  X4: "Gong",
  X5: "Lastmessung",
  X6: "Tür A Eingänge",
  X7: "Tür A Ausgänge",
  X8: "Riegelmagnete",
  X9: "Tür B Ausgänge",
  X10: "Tür B Eingänge",
  X11: "Lichtsensor",
  X12: "Bus zum Tableau",
  X13: "Notlicht und Notruftaster",
  X14: "Türzone",
  X15: "Reserveadern Positionsgeber",
  X16: "Reserveadern Sprechanlage",
  X17: "Bündigschalter und Telefon",
  X18: "Netz vom Hängekabel",
  X19: "Licht und Lüfter",
  X20: "Notruf K9",
  X21: "Inspektionsbirne 230 V",
  X22: "Inspektionsbirne 24 V",
  X23: "Service",
  X24: "Ein-/Ausgänge 72–78",
  X25: "Positionsgeber",
  X26: "Taster am Kasten",
  X27: "Inspektionsendschalter 230 V",
  X30: "Hängekabel 24 V und Bus",
  X31: "Hängekabel 230 V",
  X32: "Hängekabel Sicherheitskreis"
};
const ZWECK = {
  X32: "Hier kommt der Sicherheitskreis über das Hängekabel an. Er läuft über X27, die Birne (X21), die Schalter an X1 und X2 und die Türkontakte an X3 und wieder zurück zur FST.",
  X21: "Leitung zur Inspektionssteuerbirne: der Sicherheitskreis geht über den Inspektionsschalter S15 und den NOT-HALT S9 und kommt an Pin 6 zurück. Pin 4 und 5 führen über S15 zur Überbrückung für die Rückholung, Pin 7 und 9 speisen die Steckdose der Birne.",
  X1: "Schalter im Sicherheitskreis laut Plan: Arretierung S192.1 an 9/7, S192.2 an 6/4, NOT-STOP S77.5 an 3/1. S192.2 ist mit einer roten Brücke geschlossen.",
  X2: "Fangschalter S7.1 an 6/4, dann Notendschalter S6.1 an 3/1. Beide sind Öffner. Die Rückholung überbrückt sie zusammen (X32.8 → X32.4).",
  X3: "Türkontakte der Kabinentüren. Erst Tür B (4–6), dann Tür A (1–3); dazwischen geht ein Abgriff zur FST (X32.2).",
  X30: "24 V und Datenbus von der FST über das Hängekabel. Ohne 24 V ist das Modul aus.",
  X31: "230 V vom Schaltschrank: Türantriebe (F5) und Fahrkorblicht (F21). Der Schutzleiter kommt zweimal: schwarz auf Pin 9 und grün-gelb mit Ringöse auf der hinteren rechten Platinenschraube.",
  X18: "Reicht die Netzspannung der Türantriebe an die Hutschiene weiter: L an 34/36 und 41/43, N an 35/37 und 42/44.",
  X19: "Fahrkorblicht: K10 schaltet L zur Lichtdecke. Pin 7 und 9 versorgen das Netzteil.",
  X27: "Endschalter für die Inspektionsfahrt und Klappgeländer, alles 230 V. Hier nicht eingebaut, deshalb Drahtbrücken 1–2–4 und 5–6.",
  X14: "Zonenschalter S27 (Tür A) und S28 (Tür B) auf der Gegengewichtsseite des Dachs. Sie melden der FST über X30.7 und X30.19, dass die Kabine in der Türzone steht. In dieser Anlage prüft damit die UCM-Überwachung, ob sich die Kabine mit offener Tür bewegt.",
  X24: "Freie Ein- und Ausgänge. Port 73 schaltet K5 (Tür ganz offen), über K5 und die Klemmen 181–184 bekommen die Lichtgitter die Türstellung."
};
const NETZ_AN = {
  "X1.9": "SK.5",
  "X1.7": "SK.6",
  "X1.6": "SK.6",
  "X1.4": "SK.6",
  "X1.3": "SK.6",
  "X1.1": "SK.7",
  "X2.6": "SK.7",
  "X2.4": "SK.8",
  "X2.3": "SK.8",
  "X2.1": "SK.9",
  // S192 steht im Spiel für beide Arretierungen
  "X3.1": "SK.16",
  "X3.3": "SK.15",
  "X3.4": "SK.15",
  "X3.6": "SK.14",
  "X32.1": "SK.16",
  "X32.2": "SK.15",
  "X32.3": "SK.14",
  "X32.4": "SK.9",
  "X32.7": "SK.3",
  "X32.8": "SK.7",
  "X32.5": "SK.2",
  "X27.1": "SK.2",
  "X27.2": "SK.2",
  "X27.4": "SK.2",
  "X21.1": "SK.2",
  "X21.2": "SK.2",
  "X32.9": "N.F4",
  "X27.7": "N.F4",
  // Inspektionsweg ab FST X15.4 (Blatt 16)
  "X27.5": "SK.3",
  "X27.6": "SK.3",
  "X21.3": "SK.3",
  "X21.4": "SK.7",
  "X21.5": "SK.7",
  "X21.6": "SK.5",
  "X21.7": "N.F21",
  "X21.8": "PE.X31",
  "X21.9": "L.F21",
  "X12.1": "SIG.BUS",
  "X12.2": "SIG.BUS",
  "X11.3": "DC.G2",
  "X30.10": "DC.G2",
  "X31.8": "L.F9",
  "X26.4": "L.F9",
  "TS.14": "L.F9",
  "X31.7": "L.S72",
  "X26.3": "L.S72",
  "TS.13": "L.S72",
  ...Object.fromEntries(["X4.1", "X5.1", "X14.1", "X14.4", "X6.1", "X6.3", "X6.5", "X6.7", "X10.1", "X10.3", "X10.5", "X10.7", "X11.1", "X22.1", "X24.9", "K5.A1", "K.39", "K.46"].map((p) => [p, "DC.X30"])),
  ...Object.fromEntries(["X4.4", "X5.5", "X6.9", "X10.9", "X11.5", "X14.3", "X24.1"].map((p) => [p, "GND.X30"])),
  "X30.1": "DC.X30",
  "X30.22": "DC.X30",
  "X30.2": "SIG.BUS",
  "X30.14": "SIG.BUS",
  "X30.11": "GND.X30",
  "X30.12": "GND.X30",
  "X31.1": "N.X31",
  "X31.9": "PE.X31",
  "BP": "PE.X31",
  "X31.2": "L.F5",
  "X31.5": "N.F21",
  "X31.6": "L.F21",
  "X18.1": "PE.X31",
  "X18.4": "L.F5",
  "X18.5": "N.X31",
  "X19.1": "L.K10",
  "X19.2": "PE.X31",
  "X19.3": "N.F21",
  "X19.5": "PE.X31",
  "X19.6": "N.F21",
  "X19.7": "L.F21",
  "X19.8": "PE.X31",
  "X19.9": "N.F21",
  "X1.2": "PE.X31",
  "X1.5": "PE.X31",
  "X1.8": "PE.X31",
  "X2.2": "PE.X31",
  "X2.5": "PE.X31",
  "X3.2": "PE.X31",
  "X3.5": "PE.X31",
  ...Object.fromEntries(["34", "36", "41", "43"].map((k2) => [`K.${k2}`, "L.F5"])),
  ...Object.fromEntries(["35", "37", "42", "44"].map((k2) => [`K.${k2}`, "N.X31"])),
  ...Object.fromEntries(["38", "45", "PE1", "PE2", "PE3"].map((k2) => [`K.${k2}`, "PE.X31"])),
  "K10.11": "L.F21",
  "K10.14": "L.K10",
  "NT.L": "L.F21",
  "NT.N": "N.F21",
  "PE.B": "PE.X31"
};
const netzAn = (pin) => NETZ_AN[pin.replace(/^(K\.[^LR]+)[LR]$/, "$1")];
const ums = (d) => [V$1(0.034, YF + 0.03 + d, -0.297 - d), V$1(-0.05, YF + 0.05 + d, -0.3 - d)];
const zumNt = (d) => [V$1(-0.105 + d, YF + 0.034, -0.08), V$1(-0.125 + d, YF + 0.034, 5e-3)];
const vorn = (d) => [V$1(-0.355, YF + 0.013, 0.05), V$1(-0.33, YF + 4e-3 + d, 0.058 + d), V$1(-0.1, YF + 4e-3 + d, 0.058 + d), V$1(-0.065, YF + 0.012 + d, 0.02)];
const DRAEHTE = [
  ["X18.4", "K.34L", "bn"],
  ["X18.4", "K.41L", "bn", 0.04],
  ["X18.5", "K.35L", "bu"],
  ["X18.5", "K.42L", "bu", 0.04],
  ["X6.7", "K.39L", "rt", 0.05],
  ["X6.8", "K.40L", "rs", 0.053],
  ["X10.7", "K.46L", "rt", 0.05],
  ["X10.8", "K.47L", "rs", 0.053],
  ["X24.7", "K.181L", "rs", 0.05],
  ["X24.5", "K.183L", "rs", 0.053],
  ["X24.9", "K5.A1", "rt", 0.05],
  ["X24.3", "K5.A2", "rs", 0.053],
  ["K5.14", "X24.6", "rs", 0, [...ums(0), V$1(-0.24, YF + 0.045, -0.25)]],
  ["K5.24", "X24.4", "rs", 0, [...ums(3e-3), V$1(-0.24, YF + 0.048, -0.253)]],
  ["K5.11", "K.182L", "rs", 0, ums(6e-3)],
  ["K5.21", "K.184L", "rs", 0, ums(9e-3)],
  ["X19.7", "NT.L", "sw", 0, zumNt(0)],
  ["X19.9", "NT.N", "bu", 0, zumNt(4e-3)],
  ["NT.P", "K.1L", "sw", 0, vorn(0)],
  ["NT.M", "K.12L", "sw", 0, vorn(3e-3)],
  ["X26.1", "TN.13", "dbu", 0.055],
  ["X26.2", "TN.14", "dbu", 0.058],
  ["X26.3", "TS.13", "rt", 0.061],
  ["X26.4", "TS.14", "rt", 0.064]
];
const BRUECKEN = [
  ["X1.4", "X1.6"],
  ["X20.1", "X20.2"],
  ["X27.1", "X27.2", "bn"],
  ["X27.2", "X27.4", "bn"],
  ["X27.5", "X27.6", "bn"]
];
const BAHN = [
  // 24 V zu den Eingängen und Schutzleiter zur Platinenschraube
  ["X30.1", "X6.1"],
  ["X6.1", "X6.3"],
  ["X6.3", "X6.5"],
  ["X30.1", "X10.1"],
  ["X10.1", "X10.3"],
  ["X10.3", "X10.5"],
  ["X30.1", "X14.1"],
  ["X14.1", "X14.4"],
  ["X1.2", "X1.5"],
  ["X1.5", "X1.8"],
  ["X1.2", "BP"],
  ["X2.2", "X2.5"],
  ["X2.2", "BP"],
  ["X3.2", "X3.5"],
  ["X3.2", "BP"],
  ["X32.7", "X27.5"],
  ["X27.6", "X21.3"],
  ["X32.5", "X27.1"],
  ["X27.2", "X21.1"],
  ["X27.4", "X21.2"],
  ["X32.9", "X27.7"],
  ["X32.8", "X21.4"],
  ["X21.5", "X1.1"],
  ["X21.6", "X1.9"],
  ["X1.7", "X1.6"],
  ["X1.4", "X1.3"],
  ["X1.1", "X2.6"],
  ["X2.4", "X2.3"],
  ["X2.1", "X32.4"],
  ["X32.3", "X3.6"],
  ["X3.4", "X3.3"],
  ["X3.3", "X32.2"],
  ["X3.1", "X32.1"],
  ["X31.2", "X18.4"],
  ["X31.1", "X18.5"],
  ["X31.6", "K10.11"],
  ["X31.6", "X19.7"],
  ["K10.14", "X19.1"],
  ["X31.5", "X19.3"],
  ["X19.3", "X19.6"],
  ["X19.6", "X19.9"],
  ["X30.1", "X30.22"],
  ["X30.1", "X22.1"],
  ["X30.1", "X24.9"],
  ["X24.9", "X6.7"],
  ["X24.9", "X10.7"],
  ["X30.10", "X11.3"],
  ["X31.8", "X26.4"],
  ["X31.7", "X26.3"],
  ["X31.6", "X21.9"],
  ["X31.5", "X21.7"],
  ["X30.11", "X30.12"],
  ["X30.12", "X24.1"],
  ["X30.2", "X12.1"],
  ["X30.14", "X12.2"],
  ["X18.1", "X19.2"],
  ["X18.1", "X21.8"],
  ["X31.9", "X21.8"],
  ["BP", "X18.1"],
  ["X19.2", "X19.5"],
  ["X19.5", "X19.8"]
];
const stiftOff = (s, k2, p) => s.art === "header" ? [((k2 - 1) % 11 - 5) * p, (Math.floor((k2 - 1) / 11) - 0.5) * 5e-3] : [(s.asc ? 1 : -1) * (k2 - (s.n + 1) / 2) * p, 0];
const REIHE = [
  ...["184", "183", "182", "181", "47", "46", "45", "44", "43", "42", "41", "40", "39", "38", "37", "36", "35", "34"].map((n) => [n, ["35", "37", "42", "44"].includes(n) ? "blau" : ["38", "45"].includes(n) ? "pe" : "kl"]),
  ["X200", "end"],
  ["PE1", "pe"],
  ["PE2", "pe"],
  ["PE3", "pe"],
  ...Array.from({ length: 10 }, () => ["", "leer"]),
  ["12", "kl"],
  ["11", "kl"],
  ["2", "kl"],
  ["1", "kl"],
  ["X24", "end"]
];
const KAMM = [["34", "36"], ["35", "37"], ["41", "43"], ["42", "44"], ["11", "12"], ["1", "2"]];
const KL_TEXT = {
  "184": "Lichtgitter A: Tür AUF (über K5)",
  "183": "Lichtgitter A: Tür ZU",
  "182": "Lichtgitter B: Tür AUF (über K5)",
  "181": "Lichtgitter B: Tür ZU",
  "47": "Lichtgitter B Signal frei",
  "46": "Lichtgitter B +24 V",
  "45": "Lichtgitter B PE",
  "44": "Lichtgitter B N",
  "43": "Lichtgitter B L",
  "42": "Türantrieb B N",
  "41": "Türantrieb B L",
  "40": "Lichtgitter A Signal frei",
  "39": "Lichtgitter A +24 V",
  "38": "Lichtgitter A PE",
  "37": "Lichtgitter A N",
  "36": "Lichtgitter A L",
  "35": "Türantrieb A N",
  "34": "Türantrieb A L",
  PE1: "PE der Hutschiene (über das Gehäuse)",
  PE2: "PE Türantrieb A",
  PE3: "PE Türantrieb B",
  "12": "0 V vom Netzteil",
  "11": "0 V",
  "2": "+24 V",
  "1": "+24 V vom Netzteil"
};
const KARTE_ZEILE = (s) => s;
class Teile {
  constructor() {
    // sammelt Geometrien je Material und fasst sie am Ende zu wenigen Meshes zusammen
    __publicField(this, "m", /* @__PURE__ */ new Map());
  }
  add(mat, g) {
    let a = this.m.get(mat);
    if (!a) this.m.set(mat, a = []);
    a.push(g);
    return g;
  }
  box(mat, x, y, z, w, h, d, ry = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (ry) g.rotateY(ry);
    return this.add(mat, g.translate(x, y, z));
  }
  cyl(mat, x, y, z, r, h, axis = "y", seg2 = 12) {
    const g = new THREE.CylinderGeometry(r, r, h, seg2);
    if (axis === "x") g.rotateZ(Math.PI / 2);
    if (axis === "z") g.rotateX(Math.PI / 2);
    return this.add(mat, g.translate(x, y, z));
  }
  /** Zylinder von a nach b */
  stab(mat, a, b, r, seg2 = 10) {
    const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), seg2);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()));
    return this.add(mat, g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2));
  }
  rohr(mat, pts, r, rad = 6, schritt2 = 5e-3) {
    const c = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    return this.add(mat, new THREE.TubeGeometry(c, Math.max(2, Math.ceil(c.getLength() / schritt2)), r, rad, false));
  }
  fertig(parent) {
    for (const [mat, gs] of this.m) {
      const me = new THREE.Mesh(mergeGeometries(gs), mat);
      me.userData.noHit = true;
      me.raycast = () => {
      };
      parent.add(me);
      gs.forEach((g) => g.dispose());
    }
    this.m.clear();
  }
}
function rund(pts, r) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], b = pts[i], c = pts[i + 1], d1 = b.clone().sub(a), d2 = c.clone().sub(b), l1 = d1.length(), l2 = d2.length();
    if (l1 < 1e-6 || l2 < 1e-6) continue;
    d1.divideScalar(l1);
    d2.divideScalar(l2);
    if (d1.dot(d2) > 0.9995) {
      out.push(b);
      continue;
    }
    const t2 = Math.min(r, l1 * 0.45, l2 * 0.45), p1 = b.clone().addScaledVector(d1, -t2), p22 = b.clone().addScaledVector(d2, t2);
    for (let k2 = 0; k2 <= 4; k2++) {
      const s = k2 / 4;
      out.push(p1.clone().multiplyScalar((1 - s) ** 2).addScaledVector(b, 2 * s * (1 - s)).addScaledVector(p22, s * s));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function dicht(pts, schritt2 = 6e-3) {
  const q = pts.filter((p, i) => i === 0 || p.distanceTo(pts[i - 1]) > 1e-5), cu = new THREE.CatmullRomCurve3(q, false, "centripetal");
  return cu.getSpacedPoints(Math.max(2, Math.ceil(cu.getLength() / schritt2)));
}
function duenn(pts, d = 0.08) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = out[out.length - 1], l = pts[i].distanceTo(a);
    if (l < 3e-3) continue;
    if (l >= d || pts[i].clone().sub(a).normalize().dot(pts[i + 1].clone().sub(pts[i]).normalize()) < 0.985) out.push(pts[i]);
  }
  out.push(pts[pts.length - 1]);
  return out.map((p) => p.clone());
}
function heben(liste) {
  const C = 0.025, grid = /* @__PURE__ */ new Map();
  for (const k2 of liste) {
    const n = k2.pts.length, lift = new Float32Array(n);
    for (let it = 0; it < 3; it++) for (let i = 0; i < n; i++) {
      if (Math.abs(k2.pts[i].z - Z0) < 0.02) continue;
      const p = k2.pts[i], ix = Math.floor(p.x / C), iz = Math.floor(p.z / C), y = p.y + lift[i];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const q of grid.get(`${ix + a},${iz + b}`) ?? []) {
        const md = k2.r + q.r + 4e-4, dx = p.x - q.p.x, dz = p.z - q.p.z, h2 = dx * dx + dz * dz, dy = q.p.y - y;
        if (h2 >= md * md || dy <= -md || dy >= md + 0.02) continue;
        lift[i] = Math.max(lift[i], q.p.y + Math.sqrt(md * md - h2) - p.y);
      }
    }
    const W = 7, out = new Float32Array(n);
    for (let i = 0; i < n; i++) if (lift[i] > 0) for (let j = Math.max(0, i - W); j <= Math.min(n - 1, i + W); j++) {
      out[j] = Math.max(out[j], lift[i] * (0.5 + 0.5 * Math.cos(Math.PI * (j - i) / (W + 1))));
    }
    for (let i = 0; i < n; i++) k2.pts[i].y += out[i];
    for (const p of k2.pts) {
      const kk = `${Math.floor(p.x / C)},${Math.floor(p.z / C)}`;
      let a = grid.get(kk);
      if (!a) grid.set(kk, a = []);
      a.push({ p, r: k2.r });
    }
  }
}
function facher(d, n, rIn) {
  const a = Math.abs(d.y) < 0.9 ? UP : EX$1, u = a.clone().cross(d).normalize(), v = d.clone().cross(u).normalize();
  return Array.from({ length: n }, (_, i) => {
    const r = rIn * Math.sqrt((i + 0.5) / n), t2 = i * 2.39996;
    return u.clone().multiplyScalar(r * Math.cos(t2)).addScaledVector(v, r * Math.sin(t2));
  });
}
function leinwand$1(w, h, draw) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d"));
  const t2 = new THREE.CanvasTexture(cv);
  t2.colorSpace = THREE.SRGBColorSpace;
  t2.anisotropy = 8;
  return t2;
}
const ad = (an, f2, zu) => ({ an, f: f2, zu });
const joch = (x, r) => {
  const m = Math.max(6e-3, r * 1.15), zf = 0.15 + r + m, yj = 2.541 + r + m;
  return [V$1(x, yR(r), -zf - 0.02), V$1(x, yR(r), -zf), V$1(x, yj, -zf), V$1(x, yj, zf), V$1(x, yR(r), zf), V$1(x, yR(r), zf + 0.02)];
};
const BIRNE = [V$1(-0.36, LY + 0.0625, 0.19), V$1(0.25, 2.543, 0.42)];
const S15 = V$1(0, 0.03, 0.14), S9 = V$1(0.01, 0.01, -0.01), S775 = V$1(-0.01, 0.01, -0.01), TASTER = V$1(0, 0.02, 0.07), DOSE = V$1(0, 0.01, -0.15), GEH = V$1(0, -0.03, 0.1);
const KABEL = V$1(0.13, yR(55e-4), 0.57), SCHLAUFE = Array.from({ length: 21 }, (_, i) => {
  const a = 0.5 - i / 20 * 2 * Math.PI;
  return V$1(-0.025 + 0.12 * Math.cos(a), 2.466 + i * 6e-4, 0.525 + 0.095 * Math.sin(a));
});
const FREI$1 = [
  [KABEL, V$1(0.13, 2.445, 0.54), ...SCHLAUFE.slice(0, 13), V$1(-0.2, 2.5, 0.5), V$1(-0.31, 2.62, 0.54), V$1(-0.355, 2.75, 0.53), V$1(-0.36, BIRNE[0].y + 5e-3, 0.48), V$1(-0.36, BIRNE[0].y, 0.425)],
  [KABEL, V$1(0.13, 2.445, 0.54), ...SCHLAUFE, V$1(0.12, 2.475, 0.57), V$1(0.17, 2.51, 0.68), V$1(0.225, 2.54, 0.72), V$1(0.25, 2.543, 0.69), V$1(0.25, 2.543, 0.655)]
];
const E10 = [V$1(-0.05, 2.21, 0), V$1(-0.19, 2.26, 0.38)], TABLEAU = [V$1(-0.55, 2.24, 0.42), V$1(-0.16, 2.26, 0.41)];
function kabelListe() {
  const hk = [
    ..."bn gr ws ge bu sw gr ws ws bn bn bn bn rs bn gn rt vi rt bn ge bn".split(" ").map((f2, i) => ad(`X30.${i + 1}`, f2)),
    // zweifarbige Adern (7, 8, 9, 19, 20, 21) in der Grundfarbe
    ...Array.from({ length: 9 }, (_, i) => ad(`X31.${i + 1}`, "sw")),
    ad("BP", "gnye"),
    // schwarz nummeriert, die grün-gelbe Ader auf der Platinenschraube (Foto)
    ...Array.from({ length: 9 }, (_, i) => ad(`X32.${i + 1}`, i < 6 ? "bn" : "sw"))
  ];
  const liste = [
    {
      id: "W1",
      name: "Hängekabel vom Schaltschrank (40 Adern, Schirm)",
      mantel: "hk",
      r: 0.011,
      xe: -0.1834,
      xf: -0.1834,
      zl: -0.541,
      kopf: [V$1(0.25, -0.5, -0.6), V$1(0.25, -0.42, -0.6), V$1(0.25, -0.363, -0.6), V$1(0.592, -0.363, -0.6), V$1(0.592, yR(0.011), -0.6), V$1(0.37, yR(0.011), -0.6), ...joch(0.37, 0.011), V$1(0.37, yR(0.011), 0.541)],
      innen: [V$1(-0.1834, YF + 0.115, -0.356)],
      kern: [V$1(-0.181, YF + 0.1, -0.33), V$1(-0.177, YF + 0.088, -0.265), V$1(-0.175, YF + 0.085, -0.225)],
      adern: hk,
      gland: false
    },
    {
      id: "TB1",
      name: "Netzleitung Türantrieb B",
      mantel: "sw",
      r: 4e-3,
      xe: 0.05,
      zl: -0.593,
      kopf: [V$1(0.3435, 2.445, -0.741), V$1(0.3435, 2.44, -0.732), V$1(0.3435, 2.42, -0.722), V$1(0.3435, yR(4e-3), -0.7), ...joch(0.3435, 4e-3), V$1(0.3435, yR(4e-3), 0.593)],
      innen: [V$1(0.05, yF(4e-3), ZD), V$1(0.05, yF(4e-3), -0.21)],
      adern: [ad("K.41R", "bn"), ad("K.42R", "bu"), ad("K.PE3R", "gnye")]
    },
    {
      id: "TA1",
      name: "Netzleitung Türantrieb A",
      mantel: "sw",
      r: 4e-3,
      xe: 0.038,
      zl: -0.69,
      kopf: [V$1(-0.438, 2.445, 0.741), V$1(-0.438, 2.44, 0.732), V$1(-0.438, 2.42, 0.722), V$1(-0.438, yR(4e-3), 0.7)],
      innen: [V$1(0.038, yF(4e-3), ZD), V$1(0.038, yF(4e-3), -0.17)],
      adern: [ad("K.34R", "bn"), ad("K.35R", "bu"), ad("K.PE2R", "gnye")]
    },
    {
      id: "W6.1",
      name: "Leitung Notendschalter S6.1",
      mantel: "gr",
      r: 3e-3,
      xe: -0.459,
      zl: -0.685,
      kopf: [V$1(-0.664, 2.45, 0.172), V$1(-0.657, 2.447, 0.178), V$1(-0.655, 2.43, 0.2), V$1(-0.655, yR(3e-3), 0.24), V$1(-0.655, yR(3e-3), 0.685)],
      innen: [V$1(-0.459, yF(3e-3), ZD), V$1(-0.459, yF(3e-3), -0.05), V$1(-0.255, yF(3e-3), -0.05)],
      adern: [ad("X2.3", "sw"), ad("X2.1", "sw")],
      zu: [V$1(-0.72, 2.45, 0.172)]
    },
    {
      id: "W15",
      name: "Steuerleitung Inspektionsbirne (14 Adern)",
      mantel: "gr",
      r: 55e-4,
      xe: -0.0785,
      xf: -0.1335,
      zl: -0.5755,
      kopf: [KABEL, V$1(0.1, yR(55e-4), 0.5755)],
      innen: [V$1(-0.0785, yF(55e-4), ZD), V$1(-0.0785, yF(55e-4), -0.135)],
      adern: [
        ad("X21.1", "sw", [TASTER]),
        ad("X21.2", "sw", [TASTER]),
        ad("X21.3", "sw", [S15]),
        ad("X21.4", "sw", [S15]),
        ad("X21.5", "sw", [S15]),
        ad("X21.6", "sw", [S9]),
        ad("X21.7", "sw", [DOSE]),
        ad("X21.8", "gnye", [GEH]),
        ad("X21.9", "sw", [DOSE]),
        ad("X22.1", "sw", [TASTER]),
        ad("X22.2", "sw"),
        ad("X22.3", "sw"),
        ad("X22.4", "sw"),
        ad("X22.5", "sw")
      ]
    },
    {
      id: "W77.5",
      name: "Leitung NOT-STOP S77.5",
      mantel: "gr",
      r: 4e-3,
      xe: -0.089,
      xf: -0.144,
      zl: -0.565,
      kopf: [KABEL, V$1(0.1, yR(4e-3), 0.565)],
      innen: [V$1(-0.089, yF(4e-3), ZD), V$1(-0.089, yF(4e-3), -0.041), V$1(-0.17, yF(4e-3), -0.041)],
      adern: [ad("X1.3", "sw"), ad("X1.1", "sw"), ad("X1.2", "gnye")],
      zu: [S775]
    },
    {
      id: "W192",
      name: "Leitung Arretierung S192",
      mantel: "gr",
      r: 3e-3,
      xe: -0.098,
      xf: -0.153,
      zl: -0.5565,
      kopf: [V$1(0.44, 2.556, 0.0185), V$1(0.44, 2.5445, 0.04), V$1(0.44, 2.5445, 0.06), V$1(0.4, 2.5445, 0.06), V$1(0.4, 2.5445, 0.162), V$1(0.4, yR(3e-3), 0.162), V$1(0.4, yR(3e-3), 0.5565)],
      innen: [V$1(-0.098, yF(3e-3), ZD), V$1(-0.098, yF(3e-3), -0.05), V$1(-0.135, yF(3e-3), -0.05)],
      adern: [ad("X1.9", "sw"), ad("X1.7", "sw"), ad("X1.8", "gnye")],
      zu: [V$1(0.44, 2.565, 0)]
    },
    {
      id: "WLG",
      name: "Leitungen Lichtgitter B",
      mantel: "gr",
      r: 35e-4,
      xe: 0.069,
      zl: -0.524,
      kopf: [V$1(-0.277, 2.5, -0.7695), V$1(-0.277, 2.5, -0.755), V$1(-0.277, yR(35e-4), -0.7), V$1(-0.487, yR(35e-4), -0.7), V$1(-0.487, yR(35e-4), -0.66), ...joch(-0.487, 35e-4), V$1(-0.487, yR(35e-4), 0.524)],
      innen: [V$1(0.069, yF(35e-4), ZD), V$1(0.069, yF(35e-4), -0.262)],
      adern: [ad("K.43R", "sw"), ad("K.44R", "sw"), ad("K.45R", "gnye"), ad("K.46R", "sw"), ad("K.47R", "sw"), ad("K.181R", "sw"), ad("K.182R", "sw")]
    },
    {
      id: "WLA",
      name: "Leitungen Lichtgitter A",
      mantel: "gr",
      r: 35e-4,
      xe: 0.0605,
      zl: -0.6015,
      kopf: [V$1(0.16, 2.5, 0.7695), V$1(0.16, 2.5, 0.755), V$1(0.16, yR(35e-4), 0.72), V$1(0.16, yR(35e-4), 0.6015)],
      innen: [V$1(0.0605, yF(35e-4), ZD), V$1(0.0605, yF(35e-4), -0.2)],
      adern: [ad("K.36R", "sw"), ad("K.37R", "sw"), ad("K.38R", "gnye"), ad("K.39R", "sw"), ad("K.40R", "sw"), ad("K.183R", "sw"), ad("K.184R", "sw")]
    },
    {
      id: "TA2",
      name: "Signalleitung Türantrieb A (9 Adern)",
      mantel: "gr",
      r: 45e-4,
      xe: -0.441,
      zl: -0.6325,
      kopf: [V$1(-0.2, 2.445, 0.741), V$1(-0.2, 2.44, 0.732), V$1(-0.2, 2.42, 0.722), V$1(-0.2, yR(45e-4), 0.7), V$1(-0.2, yR(45e-4), 0.6325)],
      innen: [V$1(-0.441, yF(45e-4), ZD), V$1(-0.441, yF(45e-4), -0.125)],
      adern: ["X6.1", "X6.2", "X6.3", "X6.4", "X6.5", "X6.6", "X7.1", "X7.2", "X7.3"].map((p) => ad(p, "sw"))
    },
    {
      id: "TB2",
      name: "Signalleitung Türantrieb B (9 Adern)",
      mantel: "gr",
      r: 45e-4,
      xe: -0.451,
      zl: -0.524,
      kopf: [V$1(0.3525, 2.445, -0.741), V$1(0.3525, 2.44, -0.732), V$1(0.3525, 2.42, -0.722), V$1(0.3525, yR(45e-4), -0.7), ...joch(0.3525, 45e-4), V$1(0.3525, yR(45e-4), 0.524)],
      innen: [V$1(-0.451, yF(45e-4), ZD), V$1(-0.451, yF(45e-4), -0.255)],
      adern: ["X10.1", "X10.2", "X10.3", "X10.4", "X10.5", "X10.6", "X9.1", "X9.2", "X9.3"].map((p) => ad(p, "sw"))
    },
    {
      id: "W25",
      name: "Leitung Positionsgeber (Sub-D)",
      mantel: "dgr",
      r: 3e-3,
      xe: -0.415,
      xf: -0.425,
      zl: -0.6175,
      ohneFall: true,
      kopf: [V$1(-0.8, 2.385, -0.472), V$1(-0.8, 2.4, -0.472), V$1(-0.8, 2.43, -0.47), V$1(-0.775, 2.455, -0.46), V$1(-0.7, 2.44, -0.45), V$1(-0.655, yR(3e-3), -0.44), V$1(-0.51, yR(3e-3), -0.44), ...joch(-0.51, 3e-3), V$1(-0.51, yR(3e-3), 0.6175)],
      innen: [V$1(-0.4, YF + 0.16, -0.3), V$1(-0.27, YF + 0.15, -0.225), V$1(-0.2124, YF + 0.1, -0.185), V$1(-0.2124, YF + 0.0385, -0.1726)],
      adern: []
    },
    {
      id: "W7.1",
      name: "Leitung Fangschalter S7.1",
      mantel: "gr",
      r: 3e-3,
      xe: -0.067,
      xf: -0.122,
      zl: -0.585,
      kopf: [V$1(0.6, -0.375, 0.14), V$1(0.585, -0.34, 0.178), V$1(0.585, 2.435, 0.178), V$1(0.578, 2.43, 0.13), V$1(0.54, yR(3e-3), 0.13), V$1(0.4085, yR(3e-3), 0.13), V$1(0.4085, yR(3e-3), 0.585)],
      innen: [V$1(-0.067, yF(3e-3), ZD), V$1(-0.067, yF(3e-3), -0.032), V$1(-0.195, yF(3e-3), -0.032)],
      adern: [ad("X2.6", "sw"), ad("X2.4", "sw")],
      zu: [V$1(0.605, -0.375, 0.14)]
    },
    {
      id: "W120.1",
      name: "Leitung Türkontakt S120.1 (Tür A)",
      mantel: "hell",
      r: 3e-3,
      xe: -0.4655,
      zl: -0.6405,
      kopf: [V$1(-0.54, 2.4, 0.84), V$1(-0.515, 2.41, 0.84), V$1(-0.5025, 2.425, 0.832), V$1(-0.5025, yR(3e-3), 0.8), V$1(-0.5025, yR(3e-3), 0.6405)],
      innen: [V$1(-0.4655, yF(3e-3), ZD), V$1(-0.4655, yF(3e-3), -0.042), V$1(-0.3, yF(3e-3), -0.042)],
      adern: [ad("X3.1", "sw"), ad("X3.3", "sw"), ad("X3.2", "gnye")],
      zu: [V$1(-0.57, 2.4, 0.84)]
    },
    {
      id: "W120.2",
      name: "Leitung Türkontakt S120.2 (Tür B)",
      mantel: "hell",
      r: 3e-3,
      xe: -0.472,
      zl: -0.6245,
      kopf: [V$1(-0.54, 2.4, -0.84), V$1(-0.515, 2.41, -0.84), V$1(-0.5025, 2.425, -0.832), V$1(-0.5025, yR(3e-3), -0.8), ...joch(-0.5025, 3e-3), V$1(-0.5025, yR(3e-3), 0.6245)],
      innen: [V$1(-0.472, yF(3e-3), ZD), V$1(-0.472, yF(3e-3), -0.034), V$1(-0.29, yF(3e-3), -0.034)],
      adern: [ad("X3.4", "sw"), ad("X3.6", "sw"), ad("X3.5", "gnye")],
      zu: [V$1(-0.57, 2.4, -0.84)]
    },
    {
      id: "WNR",
      name: "Leitung Notrufgerät",
      mantel: "gr",
      r: 35e-4,
      xe: -0.29,
      xf: -0.265,
      zl: -0.61,
      kopf: [V$1(-0.4875, 2.513, -0.755), V$1(-0.4875, 2.49, -0.75), V$1(-0.4875, 2.45, -0.72), V$1(-0.495, yR(35e-4), -0.69), V$1(-0.495, yR(35e-4), -0.6), ...joch(-0.495, 35e-4), V$1(-0.495, yR(35e-4), 0.61)],
      innen: [V$1(-0.29, YF + 0.045, ZD), V$1(-0.29, YF + 0.045, -0.3)],
      adern: [ad("X13.1", "gn"), ad("X13.2", "ge"), ad("X13.3", "bn"), ad("X13.4", "ws"), ad("X17.4", "sw"), ad("X17.3", "sw")]
    },
    // 24 V gepuffert, Notruftaster, Leitung a/b vom Gateway
    {
      id: "WBUS",
      name: "Busleitung zum Fahrkorbtableau",
      mantel: "vi",
      r: 3e-3,
      xe: -0.25,
      xf: -0.24,
      zl: null,
      gland: false,
      kopf: [V$1(-0.16, 2.3, 0.408), V$1(-0.16, 2.43, 0.408)],
      innen: [V$1(-0.25, YF + 0.045, ZD), V$1(-0.3, YF + 0.045, -0.3)],
      adern: [ad("X12.1", "rt"), ad("X12.2", "sw")],
      zu: TABLEAU
    },
    {
      id: "WE10",
      name: "Leitung Lichtdecke",
      mantel: "sw",
      r: 35e-4,
      xe: -0.21,
      xf: -0.21,
      zl: null,
      gland: false,
      kopf: [V$1(-0.19, 2.3, 0.408), V$1(-0.19, 2.43, 0.408)],
      innen: [V$1(-0.21, yF(35e-4), ZD), V$1(-0.21, yF(35e-4), -0.3), V$1(-0.108, yF(35e-4), -0.3), V$1(-0.108, yF(35e-4), -0.19)],
      adern: [ad("X19.1", "bn"), ad("X19.3", "bu")],
      zu: E10
    },
    {
      id: "WE11",
      name: "Leitung Lüfter",
      mantel: "gr",
      r: 35e-4,
      xe: -0.23,
      xf: -0.225,
      zl: null,
      gland: false,
      kopf: [V$1(-0.175, 2.3, 0.408), V$1(-0.175, 2.43, 0.408)],
      innen: [V$1(-0.23, yF(35e-4), ZD), V$1(-0.23, yF(35e-4), -0.29), V$1(-0.1, yF(35e-4), -0.29), V$1(-0.1, yF(35e-4), -0.2)],
      adern: [ad("X19.4", "sw"), ad("X19.5", "gnye"), ad("X19.6", "sw")]
    },
    {
      id: "WZ",
      name: "Leitung Zonenschalter S27/S28",
      mantel: "hell",
      r: 3e-3,
      xe: -0.106,
      xf: -0.161,
      zl: -0.65,
      kopf: [V$1(0.622, 2.665, 0.036), V$1(0.6, 2.66, 0.045), V$1(0.575, 2.63, 0.06), V$1(0.548, 2.57, 0.08), V$1(0.53, 2.5455, 0.09), V$1(0.42, 2.5455, 0.09), V$1(0.42, 2.5455, 0.172), V$1(0.42, yR(3e-3), 0.172), V$1(0.42, yR(3e-3), 0.65)],
      innen: [V$1(-0.106, YF + 0.05, ZD), V$1(-0.15, YF + 0.055, -0.33), V$1(-0.24, YF + 0.05, -0.3)],
      adern: [ad("X14.1", "ws"), ad("X14.2", "bn"), ad("X14.4", "ge"), ad("X14.5", "gn")],
      zu: [V$1(0.638, 2.665, 0.045)]
    }
  ];
  return liste.map((k2) => {
    var _a3;
    return { ...k2, kopf: k2.kopf.map(G), zu: k2.id === "W77.5" ? k2.zu : (_a3 = k2.zu) == null ? void 0 : _a3.map(G), adern: k2.adern.map((a) => {
      var _a4;
      return { ...a, zu: k2.id === "W15" ? a.zu : (_a4 = a.zu) == null ? void 0 : _a4.map(G) };
    }) };
  });
}
function buildInspektion(w, c, birne) {
  const std2 = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const gnge = new THREE.MeshStandardMaterial({ roughness: 0.45, map: leinwand$1(4, 64, (g) => {
    g.fillStyle = "#e3c01c";
    g.fillRect(0, 0, 4, 64);
    g.fillStyle = "#2f9a45";
    g.fillRect(0, 6, 4, 18);
    g.fillRect(0, 38, 4, 18);
  }) });
  const M2 = {
    blau: std2(2051724, 0.45, 0.25),
    galv: std2(11120048, 0.4, 0.8),
    zinn: std2(13159632, 0.3, 0.85),
    schwarz: std2(1447446, 0.55),
    gummi: std2(2105376, 0.9),
    schaum: std2(1184274, 1),
    loch: std2(328965, 0.9),
    gruenKl: std2(3050319, 0.5),
    orange: std2(15234590, 0.45),
    grauKl: std2(10790819, 0.6),
    blauKl: std2(3042508, 0.5),
    gelb: std2(15909376, 0.45),
    rot: std2(13115418, 0.45),
    weiss: std2(15658730, 0.5),
    kupfer: std2(12876357, 0.35, 0.9),
    gold: std2(14267466, 0.3, 0.9),
    pcb: std2(1927992, 0.6),
    pcbRand: std2(2382900, 0.7),
    chip: std2(1973790, 0.45),
    relais: std2(1710618, 0.45),
    druck: std2(10132122, 0.6),
    relaisBlau: std2(2381488, 0.4),
    netzteil: std2(2302755, 0.5),
    elko: std2(2767498, 0.4),
    elkoKopf: std2(12106944, 0.3, 0.8),
    gelbKnopf: std2(15909376, 0.35),
    gruenKnopf: std2(3123279, 0.35)
  };
  const MANTEL = { hk: std2(1052688, 0.65), sw: std2(1842204, 0.55), dgr: std2(4935250, 0.6), gr: std2(9277588, 0.6), vi: std2(8015770, 0.55), hell: std2(14080212, 0.6) };
  const ADER = {
    sw: std2(1776411, 0.45),
    bn: std2(6962463, 0.5),
    bu: std2(3899344, 0.45),
    gr: std2(9211795, 0.5),
    ws: std2(15263970, 0.5),
    rt: std2(12853280, 0.45),
    dbu: std2(1848456, 0.45),
    ge: std2(15057434, 0.45),
    gn: std2(3119685, 0.5),
    vi: std2(8014494, 0.5),
    rs: std2(15178416, 0.5),
    gnye: gnge
  };
  const UNSICHT = new THREE.MeshBasicMaterial({ visible: false });
  const kasten = new THREE.Group(), innen = new THREE.Group(), deckel = new THREE.Group();
  const dreh = new THREE.Group();
  dreh.position.x = -0.4;
  dreh.rotation.y = Math.PI;
  dreh.add(kasten, innen, deckel);
  c.add(dreh);
  const tW = new Teile(), tK = new Teile(), tI = new Teile(), tD = new Teile();
  const adern = /* @__PURE__ */ new Map();
  const ader2 = (n, pts) => {
    if (!n) return;
    let a = adern.get(n);
    if (!a) adern.set(n, a = []);
    a.push(duenn(pts).map(G));
  };
  const pins = /* @__PURE__ */ new Map();
  const pin = (id) => {
    const q = pins.get(id);
    if (!q) throw new Error(`Inspektionskasten: Klemme ${id} fehlt`);
    return q;
  };
  const ziel = (parent, x, y, z, wx, hy, dz, hit, netze) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(wx, hy, dz), UNSICHT);
    m.position.set(x, y, z);
    m.userData.hit = hit;
    if (netze == null ? void 0 : netze.length) m.userData.netze = [...new Set(netze)];
    parent.add(m);
    return m;
  };
  const schild = (parent, lines, x, y, z, wx, hy, bg, fg, font, oben = true) => {
    const l = w.label(parent, lines, x, y, z, wx, hy, 0, bg, fg, font);
    if (oben) l.rotation.x = -Math.PI / 2;
    l.userData.noHit = true;
    l.raycast = () => {
    };
    return l;
  };
  const sim2 = w.sim, L = () => liveNetze(sim2);
  const k5an = () => L().has("DC.X30") && (sim2.carDoor.A >= 1 || sim2.carDoor.B >= 1);
  const v = (n) => spannung(sim2, NETZE.get(n), L().has(n));
  const yS0 = EIN - 0.0225, yS1 = EIN + 0.0225, xm = (X0$1 + X1) / 2, zm = (Z0 + Z1) / 2;
  tK.box(M2.blau, xm, Y0 + T / 2, zm, X1 - X0$1, T, Z1 - Z0);
  tK.box(M2.blau, xm, (Y0 + Y1) / 2, Z1 - T / 2, X1 - X0$1, Y1 - Y0, T);
  for (const x of [X0$1 + T / 2, X1 - T / 2]) tK.box(M2.blau, x, (Y0 + Y1) / 2, zm, T, Y1 - Y0, Z1 - Z0 - 2 * T);
  tK.box(M2.blau, xm, (Y0 + yS0) / 2, Z0 + T / 2, X1 - X0$1, yS0 - Y0, T);
  tK.box(M2.blau, xm, (yS1 + Y1) / 2, Z0 + T / 2, X1 - X0$1, Y1 - yS1, T);
  tK.box(M2.blau, (X0$1 + SX0$1) / 2, EIN, Z0 + T / 2, SX0$1 - X0$1, yS1 - yS0, T);
  tK.box(M2.blau, (SX1$1 + X1) / 2, EIN, Z0 + T / 2, X1 - SX1$1, yS1 - yS0, T);
  for (const [x, z, wx, dz] of [[xm, Z0 + 6e-3, X1 - X0$1, 0.012], [xm, Z1 - 6e-3, X1 - X0$1, 0.012], [X0$1 + 6e-3, zm, 0.012, Z1 - Z0 - 0.024], [X1 - 6e-3, zm, 0.012, Z1 - Z0 - 0.024]]) {
    tK.box(M2.blau, x, Y1 - 1e-3, z, wx, 2e-3, dz);
    tK.box(M2.gummi, x, Y1 + 1e-3, z, wx > 0.1 ? wx - 6e-3 : 6e-3, 2e-3, dz > 0.1 ? dz - 6e-3 : 6e-3);
  }
  tK.box(M2.schaum, (SX0$1 + SX1$1) / 2, EIN, Z0 + 0.023, SX1$1 - SX0$1, yS1 - yS0 - 1e-3, 0.054);
  tK.box(M2.galv, (SX0$1 + SX1$1) / 2, yS1 + 1e-3, Z0 + 0.031, SX1$1 - SX0$1, 15e-4, 0.058);
  tK.box(M2.galv, (SX0$1 + SX1$1) / 2, EIN - 2e-3, Z0 + 0.06, SX1$1 - SX0$1, yS1 - yS0 + 0.012, 15e-4);
  for (let x = SX0$1 + 0.04; x < SX1$1; x += 0.12) tK.cyl(M2.zinn, x, yS1 + 25e-4, Z0 + 0.04, 3e-3, 15e-4);
  for (const x of [X0$1 + 0.025, X1 - 0.025]) {
    tK.box(M2.blau, x, (ROOF + Y0) / 2, Z0 + 0.0215, 0.03, Y0 - ROOF, 3e-3);
    tK.box(M2.blau, x, (ROOF + Y0) / 2, Z0 + 0.035, 3e-3, Y0 - ROOF, 0.027);
    tK.box(M2.blau, x, ROOF + 15e-4, Z0 + 0.035, 0.045, 3e-3, 0.04);
    for (const dx of [-0.015, 0.015]) tK.cyl(M2.zinn, x + dx, ROOF + 4e-3, Z0 + 0.045, 35e-4, 2e-3, "y", 6);
  }
  for (const x of [X0$1 + 0.07, X1 - 0.07]) {
    tK.box(M2.galv, x, 2.5425, 0.125, 0.035, 3e-3, 0.03);
    tK.cyl(M2.zinn, x, 2.5455, 0.13, 4e-3, 3e-3, "y", 6);
  }
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) for (const [d, rr2] of [[2e-3, 0.0125], [45e-4, 0.0105], [-45e-4, 0.0115]])
    tK.cyl(M2.weiss, s < 0 ? X0$1 - d : X1 + d, Y1 - 0.055, Z0 + 0.075 + i * 0.05, rr2, 3e-3, "x", 16);
  const TX = [-0.1195, -0.1695], TY = Y0 + 0.09;
  tK.box(M2.gelb, -0.1445, Y0 + 0.098, Z1 + 1e-3, 0.11, 0.075, 2e-3);
  TX.forEach((x, i) => {
    tK.cyl(M2.schwarz, x, TY, Z1 + 5e-3, 0.0175, 6e-3, "z", 20);
    tK.cyl(i ? M2.gruenKnopf : M2.gelbKnopf, x, TY, Z1 + 0.011, 0.0135, 8e-3, "z", 20);
  });
  for (const [i, s] of ["Notruf", "Schachtlicht"].entries()) schild(kasten, [s], TX[i], Y0 + 0.122, Z1 + 22e-4, 0.045, 0.011, "#f2c200", "#111", 26, false).rotation.z = Math.PI;
  deckel.position.set(0, LY, LZ);
  const LW = X1 - X0$1 + 6e-3, LD = Z1 - LZ + 4e-3;
  tD.box(M2.blau, xm, 1e-3, LD / 2, LW, 2e-3, LD);
  tD.box(M2.blau, xm, -0.013, LD - 75e-5, LW, 0.028, 15e-4);
  for (const x of [X0$1 - 225e-5, X1 + 225e-5]) tD.box(M2.blau, x, -0.013, LD / 2 + 2e-3, 15e-4, 0.028, LD - 4e-3);
  for (const [x, s] of [[X0$1 - 3e-3, -1], [X1 + 3e-3, 1]]) tD.cyl(M2.schwarz, x + s * 4e-3, -0.013, LD / 2, 0.01, 8e-3, "x", 16);
  const lidStud = V$1(X0$1 + 0.05, -8e-3, 0.05);
  tD.cyl(M2.galv, lidStud.x, -4e-3, lidStud.z, 28e-4, 8e-3);
  tD.cyl(M2.zinn, lidStud.x, -75e-4, lidStud.z, 45e-4, 2e-3, "y", 6);
  schild(deckel, ["A20  Inspektionskasten", "Fahrkorbsteuermodul FSM-2"], xm + 0.12, 22e-4, 0.3, 0.17, 0.045, "#f4f4f0", "#111", 18);
  schild(deckel, ["Vorsicht 230 V"], xm - 0.16, 22e-4, 0.4, 0.09, 0.025, "#f2c200", "#111", 22);
  const schildMat = new THREE.MeshStandardMaterial({ color: 15909376, roughness: 0.7 });
  const plan = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.37).rotateX(Math.PI / 2), schildMat);
  plan.position.set(xm, -6e-4, LD / 2 + 0.02);
  plan.userData.noHit = true;
  plan.raycast = () => {
  };
  deckel.add(plan);
  tI.box(M2.pcbRand, BX + BW / 2, BY - 8e-4, BZ + BD / 2, BW, 16e-4, BD);
  const platte = new THREE.Mesh(new THREE.PlaneGeometry(BW, BD).rotateX(-Math.PI / 2), M2.pcb);
  platte.position.set(BX + BW / 2, BY + 5e-5, BZ + BD / 2);
  platte.userData.noHit = true;
  platte.raycast = () => {
  };
  innen.add(platte);
  for (const [bu, bv] of [[0.015, 0.025], [0.985, 0.025], [0.015, 0.975], [0.985, 0.975]]) {
    const p = B(bu, bv);
    tI.cyl(M2.galv, p.x, YF + 4e-3, p.z, 32e-4, 8e-3, "y", 6);
    tI.cyl(M2.zinn, p.x, BY + 8e-4, p.z, 28e-4, 16e-4);
  }
  pins.set("BP", { p: B(0.985, 0.025, 16e-4), o: UP.clone() });
  const dirV = (d) => d === "x-" ? V$1(-1, 0, 0) : d === "x+" ? V$1(1, 0, 0) : d === "z-" ? V$1(0, 0, -1) : d === "z+" ? V$1(0, 0, 1) : UP.clone();
  for (const s of ST) {
    const k0 = B(s.bu, s.bv), m = stMass(s), A = m.ax === "x" ? EX$1.clone() : V$1(0, 0, 1), Q = m.ax === "x" ? V$1(0, 0, 1) : EX$1.clone();
    const mat = s.art === "orange" ? M2.orange : s.art === "hebel" ? M2.grauKl : s.art === "header" || s.id === "X12" ? M2.weiss : M2.gruenKl;
    tI.box(mat, k0.x, BY + m.H / 2, k0.z, m.w, m.H, m.d);
    if (s.art !== "header") tI.box(M2.schwarz, k0.x, BY + 15e-4, k0.z, m.w + 1e-3, 3e-3, m.d + 1e-3);
    for (let k2 = 1; k2 <= s.n; k2++) {
      const [off, quer] = stiftOff(s, k2, m.p);
      const base = k0.clone().addScaledVector(A, off).addScaledVector(Q, quer);
      let p, o;
      if (s.dir === "y") {
        o = UP.clone();
        p = base.clone().addScaledVector(Q, s.art === "hebel" ? -18e-4 : 0).setY(BY + m.H);
        tI.box(M2.loch, p.x, p.y + 1e-4, p.z, 22e-4, 4e-4, 22e-4);
        if (s.art === "hebel") tI.box(M2.orange, base.x + Q.x * 28e-4, BY + m.H + 2e-3, base.z + Q.z * 28e-4, m.ax === "x" ? 34e-4 : 4e-3, 4e-3, m.ax === "x" ? 4e-3 : 34e-4);
        if (s.art === "stift") tI.cyl(M2.zinn, base.x + 55e-4, BY + m.H * 0.62, base.z, 14e-4, 1e-3, "x", 8);
      } else {
        o = dirV(s.dir);
        p = base.clone().addScaledVector(o, m.D / 2).setY(BY + 45e-4);
        tI.box(M2.loch, p.x + o.x * 2e-4, p.y, p.z + o.z * 2e-4, o.x ? 4e-4 : 32e-4, 32e-4, o.z ? 4e-4 : 32e-4);
        const sc = base.clone().addScaledVector(o, -15e-4);
        tI.box(M2.loch, sc.x, BY + m.H + 1e-4, sc.z, 34e-4, 4e-4, 34e-4);
        tI.cyl(M2.zinn, sc.x, BY + m.H - 4e-4, sc.z, 14e-4, 8e-4, "y", 8);
      }
      pins.set(`${s.id}.${k2}`, { p, o });
    }
  }
  {
    const p = B(0.68, 0.336);
    tI.box(M2.zinn, p.x, BY + 3e-3, p.z, 0.031, 6e-3, 0.0125);
    tI.box(M2.schwarz, p.x, BY + 0.017, p.z, 0.033, 0.022, 0.016);
    for (const dx of [-0.019, 0.019]) tI.cyl(M2.zinn, p.x + dx, BY + 0.012, p.z, 22e-4, 0.012, "y", 6);
  }
  {
    const p = B(0.375, 0.3);
    tI.box(M2.weiss, p.x, BY + 3e-3, p.z, 0.011, 6e-3, 5e-3);
  }
  for (const [id, bu, bv, quer] of RELAIS) {
    const p = B(bu, bv), [rw, rh, rd] = quer ? [0.0102, 0.0115, 0.02] : [0.029, 0.0157, 0.0127];
    tI.box(M2.relais, p.x, BY + rh / 2, p.z, rw, rh, rd);
    tI.box(M2.druck, p.x, BY + rh + 5e-5, p.z, rw * 0.6, 1e-4, rd * 0.45);
    if (!quer && bu < 0.5) {
      tI.box(M2.schwarz, p.x, BY + rh + 8e-4, p.z, 4e-3, 16e-4, rd + 1e-3);
      tI.box(M2.relaisBlau, p.x + rw / 2 + 15e-4, BY + 45e-4, p.z, 3e-3, 9e-3, rd);
      tI.box(M2.weiss, p.x + rw / 2 + 55e-4, BY + 6e-4, p.z - 3e-3, 16e-4, 12e-4, 8e-4);
      tI.cyl(M2.chip, p.x + rw / 2 + 55e-4, BY + 9e-4, p.z + 2e-3, 8e-4, 35e-4, "x", 6);
    }
    if (id === "K10") {
      pins.set("K10.11", { p: B(bu - 0.04, bv, 1e-3), o: UP.clone() });
      pins.set("K10.14", { p: B(bu + 0.04, bv, 1e-3), o: UP.clone() });
    }
  }
  {
    const p = B(0.452, 0.64);
    tI.box(M2.chip, p.x, BY + 8e-4, p.z, 0.014, 16e-4, 0.014);
    for (const [dx, dz, wx, dz2] of [[78e-4, 0, 16e-4, 0.012], [-78e-4, 0, 16e-4, 0.012], [0, 78e-4, 0.012, 16e-4], [0, -78e-4, 0.012, 16e-4]]) tI.box(M2.zinn, p.x + dx, BY + 2e-4, p.z + dz, wx, 4e-4, dz2);
  }
  for (const [bu, bv] of [[0.36, 0.55], [0.36, 0.62], [0.52, 0.4]]) {
    const p = B(bu, bv);
    tI.box(M2.chip, p.x, BY + 8e-4, p.z, 5e-3, 16e-4, 99e-4);
  }
  for (let i = 0; i < 8; i++) {
    const p = B(0.565 + i * 0.021, 0.42);
    tI.box(M2.chip, p.x, BY + 18e-4, p.z, 46e-4, 35e-4, 65e-4);
  }
  for (const [bu, bv] of [[0.585, 0.19], [0.605, 0.25]]) {
    const p = B(bu, bv);
    tI.cyl(M2.elko, p.x, BY + 55e-4, p.z, 4e-3, 0.011, "y", 14);
    tI.cyl(M2.elkoKopf, p.x, BY + 0.0111, p.z, 38e-4, 3e-4, "y", 14);
  }
  {
    const p = B(0.41, 0.46);
    tI.box(M2.zinn, p.x, BY + 18e-4, p.z, 0.011, 36e-4, 45e-4);
  }
  for (const [id, bv, steckt, bu = 0.25] of JUMPER) {
    const p = B(bu, bv);
    tI.box(M2.schwarz, p.x, BY + 125e-5, p.z, steckt ? 76e-4 : 5e-3, 25e-4, 25e-4);
    for (const dx of steckt ? [-254e-5, 0, 254e-5] : [-127e-5, 127e-5]) tI.box(M2.gold, p.x + dx, BY + 45e-4, p.z, 6e-4, 4e-3, 6e-4);
    if (steckt !== false) tI.box(M2.gelb, p.x + (steckt ? id === "J112" ? 127e-5 : -127e-5 : -25e-4), BY + 4e-3, p.z, 46e-4, 52e-4, 28e-4);
  }
  const leds = /* @__PURE__ */ new Map();
  const led2 = (id, farbe2, p, gr = [3e-3, 16e-4, 15e-4]) => {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(farbe2).multiplyScalar(0.35), emissive: farbe2, emissiveIntensity: 0, roughness: 0.3 });
    leds.set(id, m);
    tI.box(m, p.x, p.y + gr[1] / 2, p.z, gr[0], gr[1], gr[2]);
  };
  for (const [id, , bu, bv, f2] of LED_POS) led2(id, f2, B(bu, bv));
  const zR0 = -0.292, zR1 = -4e-3, zRm = (zR0 + zR1) / 2, lR = zR1 - zR0;
  tI.box(M2.galv, RX$1, YF + 5e-4, zRm, 0.025, 1e-3, lR);
  for (const s of [-1, 1]) {
    tI.box(M2.galv, RX$1 + s * 0.0125, YF + 375e-5, zRm, 1e-3, 75e-4, lR);
    tI.box(M2.galv, RX$1 + s * 0.015, RY - 5e-4, zRm, 5e-3, 1e-3, lR);
  }
  for (const z of [zR0 + 5e-3, zR1 - 4e-3]) tI.cyl(M2.zinn, RX$1, YF + 12e-4, z, 26e-4, 14e-4);
  const z5 = -0.2771;
  tI.box(M2.relaisBlau, RX$1, RY + 0.011, z5, 0.06, 0.022, 0.0158);
  tI.box(M2.relaisBlau, RX$1, RY + 0.038, z5, 0.028, 0.032, 0.0128);
  tI.box(M2.galv, RX$1, RY + 0.055, z5, 3e-3, 3e-3, 0.0135);
  led2("k5", 3133519, V$1(RX$1 + 8e-3, RY + 0.054, z5));
  for (const [nm, s, h, dz] of [["A1", -1, 8e-3, 4e-3], ["A2", -1, 8e-3, -4e-3], ["11", 1, 5e-3, 4e-3], ["21", 1, 5e-3, -4e-3], ["14", 1, 0.016, 4e-3], ["24", 1, 0.016, -4e-3]]) {
    tI.cyl(M2.zinn, RX$1 + s * (h > 0.01 ? 0.019 : 0.025), RY + 0.0222, z5 + dz, 18e-4, 1e-3, "y", 8);
    pins.set(`K5.${nm}`, { p: V$1(RX$1 + s * 0.03, RY + h, z5 + dz), o: V$1(s, 0, 0) });
  }
  const klZ = /* @__PURE__ */ new Map();
  let zk = -0.2692;
  for (const [id, art] of REIHE) {
    const zc = zk + KP / 2, wz = KP - 5e-4;
    zk += KP;
    klZ.set(id || `leer${zc}`, zc);
    if (art === "end") {
      tI.box(M2.grauKl, RX$1, RY + 0.025, zc, 0.05, 0.05, KP - 1e-3);
      continue;
    }
    const mat = art === "blau" ? M2.blauKl : art === "pe" ? M2.gruenKl : M2.grauKl;
    tI.box(mat, RX$1, RY + 0.023, zc, 0.024, 0.046, wz);
    for (const s of [-1, 1]) {
      tI.box(mat, RX$1 + s * 0.021, RY + 0.017, zc, 0.018, 0.034, wz);
      if (art === "leer") continue;
      tI.box(M2.loch, RX$1 + s * 0.021, RY + 0.0341, zc, 55e-4, 3e-4, 55e-4);
      tI.cyl(M2.zinn, RX$1 + s * 0.021, RY + 0.0325, zc, 21e-4, 12e-4, "y", 10);
      tI.box(M2.loch, RX$1 + s * 0.0301, RY + 0.012, zc, 3e-4, 45e-4, 45e-4);
      pins.set(`K.${id}${s < 0 ? "L" : "R"}`, { p: V$1(RX$1 + s * 0.03, RY + 0.012, zc), o: V$1(s, 0, 0) });
    }
    if (art === "pe") tI.box(M2.gelb, RX$1, RY + 0.023, zc, 0.0605, 6e-3, wz + 4e-4);
  }
  KAMM.forEach(([a, b], i) => tI.box(M2.rot, RX$1 - (i % 2 && i < 4 ? 0.0105 : 55e-4), RY + 0.0475, (klZ.get(a) + klZ.get(b)) / 2, 4e-3, 3e-3, Math.abs(klZ.get(a) - klZ.get(b)) + KP - 2e-3));
  const zK0 = -0.2692, zK1 = zk;
  const markMat = new THREE.MeshStandardMaterial({ color: 16053488, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 });
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.012, zK1 - zK0).rotateX(-Math.PI / 2), markMat);
  mark.position.set(RX$1 + 4e-3, RY + 0.0462, (zK0 + zK1) / 2);
  mark.userData.noHit = true;
  mark.raycast = () => {
  };
  innen.add(mark);
  const NX0 = -0.3155, NX1 = -0.1855, NZ0 = -0.0163, NZ1 = 0.0437, NH = 0.035;
  tI.box(M2.netzteil, (NX0 + NX1) / 2, YF + NH / 2, (NZ0 + NZ1) / 2, NX1 - NX0, NH, NZ1 - NZ0);
  for (const [s, x, z, rr2, na, nb] of [[-1, NX0, 0.03, 2e-3, "NT.P", "NT.M"], [1, NX1, 0.0184, 4e-3, "NT.L", "NT.N"]]) {
    tI.cyl(M2.gummi, x + s * 7e-3, YF + 0.013, z, rr2 + 25e-4, 0.014, "x", 10);
    tI.cyl(M2.schwarz, x + s * 0.016, YF + 0.013, z, rr2, 0.016, "x", 10);
    for (const [nm, dz] of [[na, -14e-4], [nb, 14e-4]]) pins.set(nm, { p: V$1(x + s * 0.024, YF + 0.013, z + dz), o: V$1(s, 0, 0) });
  }
  led2("nt", 3133519, V$1(NX0 + 0.01, YF + NH, NZ1 - 8e-3));
  schild(innen, ["Netzteil 24 V DC  50 W", "Eingang 100–240 V AC"], (NX0 + NX1) / 2 + 0.012, YF + NH + 6e-4, (NZ0 + NZ1) / 2, 0.085, 0.045, "#f4f4f0", "#111", 15);
  TX.forEach((x, i) => {
    const zc = Z1 - T - 0.015;
    tI.box(M2.schwarz, x, TY, zc, 0.019, 0.034, 0.03);
    tI.box(M2.grauKl, x, TY, Z1 - T - 15e-4, 0.03, 0.03, 3e-3);
    tI.cyl(M2.galv, x, TY, Z1 - T - 4e-3, 0.012, 2e-3, "z", 16);
    for (const [k2, dy] of [["13", 9e-3], ["14", -9e-3]]) {
      tI.cyl(M2.zinn, x, TY + dy, Z1 - T - 0.0302, 2e-3, 8e-4, "z", 8);
      pins.set(`${i ? "TS" : "TN"}.${k2}`, { p: V$1(x, TY + dy, Z1 - T - 0.03), o: V$1(0, 0, -1) });
    }
  });
  const peB = V$1(-0.4265, YF + 0.016, -0.328);
  tI.cyl(M2.kupfer, peB.x, YF + 9e-3, peB.z, 3e-3, 0.018, "y", 10);
  tI.cyl(M2.kupfer, peB.x, YF + 4e-3, peB.z, 45e-4, 3e-3, "y", 6);
  {
    const m = new THREE.Mesh(new THREE.CircleGeometry(85e-4, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: 0.6, map: leinwand$1(64, 64, (g) => {
      g.fillStyle = "#f4f4f0";
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = "#111";
      g.fillRect(30, 10, 4, 22);
      [[16, 32], [21, 40], [26, 48]].forEach(([x, y]) => g.fillRect(x, y, 64 - 2 * x, 4));
    }) }));
    m.position.set(-0.404, YF + 6e-4, peB.z);
    m.userData.noHit = true;
    m.raycast = () => {
    };
    innen.add(m);
  }
  pins.set("PE.B", { p: peB.clone(), o: UP.clone() });
  const ANF = { X21: [8e-3, 0.014], X22: [8e-3, 0.014] };
  const anfahrt = (id) => {
    const q = pin(id), [lang, hoch] = ANF[id.split(".")[0]] ?? [0.02, 0.012];
    const a2 = q.o.y > 0.5 ? q.p.clone().addScaledVector(q.o, 0.024) : q.p.clone().addScaledVector(q.o, lang).addScaledVector(UP, hoch);
    return { q, end: q.p.clone().addScaledVector(q.o, 3e-3), a1: q.p.clone().addScaledVector(q.o, 9e-3), a2 };
  };
  const huelse = (id) => {
    const q = pin(id);
    tI.stab(M2.rot, q.p.clone().addScaledVector(q.o, 5e-4), q.p.clone().addScaledVector(q.o, 55e-4), q.o.y > 0.5 ? 15e-4 : 18e-4, 8);
  };
  const einNetz = (a, b) => {
    const n = netzAn(a), m = netzAn(b);
    if (n && m && n !== m) throw new Error(`Inspektionskasten: ${a} (${n}) und ${b} (${m}) verbunden`);
    return n ?? m;
  };
  const draht = (a, b, f2, hMid = 0.035, via = []) => {
    const A = anfahrt(a), Bq = anfahrt(b), pts = [A.end, A.a1, A.a2, ...via, Bq.a2, Bq.a1, Bq.end];
    if (!via.length) {
      const m = A.a2.clone().lerp(Bq.a2, 0.5);
      m.y = Math.max(YF + hMid, A.a2.y + 4e-3, Bq.a2.y + 4e-3);
      pts.splice(3, 0, m);
    }
    tI.rohr(ADER[f2], pts, 13e-4, 5);
    huelse(a);
    huelse(b);
    ader2(einNetz(a, b), pts);
  };
  const bruecke = (a, b, f2 = "rt") => {
    const A = pin(a), Bq = pin(b), h = UP.clone().multiplyScalar(4e-3);
    const pts = [A.p.clone().addScaledVector(A.o, 3e-3), A.p.clone().addScaledVector(A.o, 0.011).add(h), Bq.p.clone().addScaledVector(Bq.o, 0.011).add(h), Bq.p.clone().addScaledVector(Bq.o, 3e-3)];
    tI.rohr(ADER[f2], pts, 11e-4, 5);
    huelse(a);
    huelse(b);
    ader2(einNetz(a, b), pts);
  };
  const freiW = [];
  const birnenAder = (n, k2, k22) => {
    const lagen = BIRNE.map((b, i) => [b.clone().add(k2), ...k22 ? [b.clone().add(k22)] : [b.clone().add(V$1(0, 0, 0.19)), ...duenn([...FREI$1[i]].reverse())]]);
    const arr = [...lagen[0]];
    let a = adern.get(n);
    if (!a) adern.set(n, a = []);
    a.push(arr);
    freiW.push({ arr, lagen });
  };
  const kab = kabelListe(), pfade = [];
  for (const k2 of kab) {
    const xf = k2.xf ?? k2.xe, fall = [...k2.xf === void 0 ? [] : [V$1(xf, 2.52, zW(k2.r)), V$1(k2.xe, EIN - 0.04, zW(k2.r))], V$1(k2.xe, EIN, zW(k2.r))];
    const ende = k2.zl === null ? fall : [V$1(xf, yR(k2.r), k2.zl), V$1(xf, yR(k2.r), zW(k2.r)), ...fall];
    const roh = [...k2.kopf, ...ende, V$1(k2.xe, EIN, -0.374), ...k2.ohneFall ? [] : [V$1(k2.xe, EIN - 0.028, ZD)], ...k2.innen];
    pfade.push({ id: k2.id, pts: dicht(rund(roh, Math.max(0.02, k2.r * 4))), r: k2.r });
  }
  heben(pfade);
  kab.forEach((k2, ki) => {
    const pts = pfade[ki].pts, r = k2.r, E = pts[pts.length - 1], d = E.clone().sub(pts[pts.length - 2]).normalize();
    const iIn = pts.findIndex((p) => p.z > Z0 + 0.03 && p.y > YF - 1e-3 && p.x > X0$1 && p.x < X1);
    const aus = iIn > 0 ? pts.slice(0, iIn + 1) : pts, rein = iIn > 0 ? pts.slice(iIn) : [];
    tK.rohr(MANTEL[k2.mantel], aus, r, r > 8e-3 ? 14 : 8, 8e-3);
    if (rein.length > 1) tI.rohr(MANTEL[k2.mantel], rein, r, r > 8e-3 ? 14 : 8, 6e-3);
    if (k2.gland !== false) {
      const g0 = pts[0], g1 = pts[3];
      tK.stab(M2.schwarz, g0, g0.clone().lerp(g1, 0.6), r + 3e-3, 12);
    }
    if (k2.id === "W25") tI.stab(M2.weiss, rein[Math.floor(rein.length * 0.55)], rein[Math.floor(rein.length * 0.55) + 4], r + 6e-4, 10);
    if (k2.id === "W1") {
      tI.add(M2.kupfer, new THREE.TorusGeometry(r - 3e-4, 17e-4, 6, 18).rotateX(Math.PI / 2).translate(E.x, E.y, E.z));
      tI.rohr(M2.kupfer, [E.clone().add(V$1(0.011, 2e-3, 0)), V$1(-0.165, YF + 0.118, -0.345), V$1(-0.15, YF + 0.13, -0.3355)], 16e-4, 6);
      tI.box(M2.galv, -0.15, YF + 0.13, -0.3345, 0.012, 0.012, 2e-3);
    }
    const n = k2.adern.length;
    if (!n) return;
    let wege;
    if (k2.kern) {
      const cu = new THREE.CatmullRomCurve3([E, ...k2.kern], false, "centripetal"), m = 12, fr = cu.computeFrenetFrames(m, false);
      const R2 = 11e-4 * 1.15 * Math.sqrt(n);
      wege = k2.adern.map((_, i) => {
        const rr2 = R2 * Math.sqrt((i + 0.5) / n), t2 = i * 2.39996, ox = rr2 * Math.cos(t2), oy = rr2 * Math.sin(t2);
        return Array.from({ length: m + 1 }, (_2, j) => cu.getPointAt(j / m).addScaledVector(fr.normals[j], ox).addScaledVector(fr.binormals[j], oy));
      });
    } else {
      const off = facher(d, n, Math.max(5e-4, r - 14e-4));
      wege = off.map((o) => [E.clone().add(o), E.clone().addScaledVector(d, 0.012).addScaledVector(o, 1.6)]);
    }
    k2.adern.forEach((a, i) => {
      const A = anfahrt(a.an), w0 = wege[i], last2 = w0[w0.length - 1], via = [];
      if (a.an.startsWith("X32")) via.push(V$1(-0.178, YF + 0.065, -0.135).add(last2.clone().sub(k2.kern.at(-1)).multiplyScalar(0.8)));
      else if (a.an === "BP") via.push(V$1(-0.145, YF + 0.06, -0.2));
      else if (!k2.kern) {
        const m = last2.clone().lerp(A.a2, 0.5);
        m.y = Math.max(m.y, YF + 0.035, A.a2.y + 6e-3);
        via.push(m);
      }
      const core = [...w0, ...via, A.a2, A.a1, A.end];
      tI.rohr(ADER[a.f], core, k2.kern ? 11e-4 : 12e-4, 5);
      huelse(a.an);
      const nz = netzAn(a.an), zu = a.zu ?? k2.zu ?? [], frei2 = k2.id === "W15" || k2.id === "W77.5";
      if (nz) ader2(nz, [...frei2 ? [] : zu, ...pts, ...core]);
      if (nz && frei2 && zu.length) birnenAder(nz, zu[0]);
    });
  });
  for (const [a, b, f2, h, via] of DRAEHTE) draht(a, b, f2, h, via);
  for (const [a, b, f2] of BRUECKEN) bruecke(a, b, f2);
  const fuss = (id) => {
    const q = pin(id);
    return (q.o.y > 0.5 ? q.p.clone() : q.p.clone().addScaledVector(q.o, -5e-3)).setY(BY + 4e-4);
  };
  for (const [a, b] of BAHN) {
    const pa2 = fuss(a), pb = fuss(b);
    ader2(einNetz(a, b), [pa2, V$1(pb.x, pa2.y, pa2.z), pb]);
  }
  for (const [id] of REIHE) {
    const n = netzAn(`K.${id}`);
    if (n && pins.has(`K.${id}L`)) ader2(n, [pin(`K.${id}L`).p, pin(`K.${id}R`).p]);
  }
  for (const [a, b] of [...KAMM, ["45", "38"], ["38", "PE1"], ["PE1", "PE2"], ["PE2", "PE3"]]) ader2(einNetz(`K.${a}`, `K.${b}`), [V$1(RX$1, RY + 0.012, klZ.get(a)), V$1(RX$1, RY + 0.012, klZ.get(b))]);
  ader2("PE.X31", [pin("BP").p, V$1(pin("BP").p.x, YF, -0.33), peB]);
  ader2("PE.X31", [V$1(pin("BP").p.x, YF, -0.33), V$1(RX$1, YF, -0.28), V$1(RX$1, YF, klZ.get("PE1")), V$1(RX$1, RY + 0.012, klZ.get("PE1"))]);
  birnenAder("SK.4", S15, S9);
  for (const [i, x] of [-0.3, -0.27].entries()) tW.add(MANTEL.hk, new THREE.TorusGeometry(0.075, 6e-3, 6, 28).rotateX(Math.PI / 2).translate(x, -0.21 - i * 0.013, 0.55));
  for (const z of [0.475, 0.625]) tW.box(M2.weiss, -0.285, -0.216, z, 4e-3, 0.032, 0.02);
  tW.box(M2.galv, 0.25, -0.395, -0.618, 0.045, 0.09, 4e-3);
  tW.box(M2.galv, 0.25, -0.352, -0.6, 0.045, 4e-3, 0.04);
  tW.add(M2.schwarz, new THREE.TorusGeometry(0.0125, 3e-3, 6, 20).rotateX(Math.PI / 2).translate(0.25, -0.43, -0.6));
  tW.box(M2.galv, 0.25, -0.43, -0.612, 8e-3, 8e-3, 0.012);
  for (const x of [-0.24, -0.225, -0.21]) {
    tK.add(M2.gummi, new THREE.TorusGeometry(55e-4, 19e-4, 6, 16).rotateX(Math.PI / 2).translate(x, ROOF + 15e-4, -0.4085));
    tK.cyl(M2.loch, x, ROOF + 2e-4, -0.4085, 5e-3, 4e-4, "y", 14);
  }
  const s192 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.042, 0.035), std2(9343382, 0.5));
  s192.position.set(0.44, 2.541 + 0.021, 0);
  c.add(s192);
  tW.box(M2.galv, 0.44, 2.5415, 0, 0.07, 3e-3, 0.045);
  tW.box(M2.gelb, 0.44, 2.5835, 0, 0.03, 2e-3, 0.02);
  tW.box(M2.schwarz, 0.468, 2.59, 0, 4e-3, 0.035, 4e-3);
  tW.cyl(M2.schwarz, 0.468, 2.607, 0, 7e-3, 6e-3, "z", 14);
  w.ankern("S192", s192, "korb");
  w.gliedObj.S192 = s192;
  w.hit(s192, { label: "S192 Arretierung Fahrkorb (Schutzraumstütze)", use: () => {
    const g = sim2.glied("S192");
    g.closed = !g.closed;
    w.act.toast(g.closed ? "Stütze eingeklappt: S192 geschlossen" : "Stütze ausgeklappt: S192 offen");
  }, info: () => w.gliedInfo("S192") });
  const GX = -0.8, GZ = -0.485;
  for (const s of [-1, 1]) {
    tW.box(M2.zinn, GX + s * 775e-5, 2.24, GZ, 0.0115, 0.247, 0.054);
    tW.box(M2.galv, GX + s * 0.0136, 2.24, GZ, 5e-4, 0.241, 3e-3);
  }
  tW.box(M2.zinn, GX, 2.24, GZ + 0.013, 45e-4, 0.247, 0.028);
  for (const y of [2.116, 2.364]) {
    for (const s of [-1, 1]) {
      tW.box(M2.gelb, GX + s * 3e-3, y, GZ - 0.015, 2e-3, 4e-3, 0.02);
      for (const z of [GZ - 0.023, GZ + 0.023]) tW.cyl(M2.schwarz, GX + s * 95e-4, y + (y > 2.2 ? 5e-4 : -5e-4), z, 22e-4, 2e-3, "y", 8);
    }
  }
  tW.cyl(M2.zinn, GX, 2.372, GZ + 0.013, 75e-4, 0.016, "y", 12);
  tW.box(M2.weiss, GX + 0.0141, 2.29, GZ + 3e-3, 4e-4, 0.09, 0.034);
  tW.box(M2.galv, GX + 0.076, 2.3, GZ + 0.0285, 0.125, 0.06, 3e-3);
  for (const y of [2.288, 2.312]) tW.box(M2.loch, GX + 0.09, y, GZ + 0.0302, 0.07, 7e-3, 4e-4);
  ziel(c, GX, 2.24, GZ, 0.034, 0.25, 0.058, { label: "Positionsgeber (Magnetband)", info: () => ({
    titel: "Positionsgeber am Magnetband",
    zustand: sim2.on() ? `liest die Position: ${sim2.carY.toFixed(3)} m` : "ohne Spannung",
    zweck: "Das Magnetband hängt an der freien Wand zwischen Schachtlicht und Tür B und läuft durch den Schlitz. Der Geber liest es und meldet der Steuerung, wo die Kabine steht. Die Leitung geht an X25 im Inspektionskasten."
  }) });
  ziel(
    c,
    0.25,
    -0.41,
    -0.6,
    0.06,
    0.12,
    0.05,
    { label: "Hängekabel W1 (Zugentlastung)", info: hkInfo },
    kab[0].adern.map((a) => netzAn(a.an)).filter((n) => !!n)
  );
  function hkInfo() {
    return {
      titel: "Hängekabel W1, 40 Adern mit Schirm",
      zustand: `24 V: ${v("DC.X30")}<br>Türantriebe: ${v("L.F5")}<br>Licht: ${v("L.F21")}`,
      zweck: "Kommt vom Schaltschrank über die Steigleitung, hängt in einer Schlaufe zum Fahrkorb, ist unter dem Boden zugentlastet und läuft am Fahrkorb hoch zum Inspektionskasten. Adern X30 (24 V, Bus), X31 (230 V), X32 (Sicherheitskreis), Ader 31.9 und die grün-gelbe Ader = PE.",
      blatt: "Blatt 17"
    };
  }
  let zielW = 0, ang = 0, tAlt = 0, texturen = false;
  const kastenInfo = () => ({
    titel: "A20 Inspektionskasten mit Fahrkorbsteuermodul FSM-2",
    zustand: `${zielW ? "Deckel offen" : "Deckel zu"} · ${L().has("DC.X30") ? "Modul in Betrieb, Bus zur FST aktiv" : "Modul ohne 24 V"}`,
    spannung: `24 V DC über das Hängekabel, Sicherheitskreis ${v("SK.3")}`,
    zweck: "Hier laufen alle Leitungen des Fahrkorbs zusammen: Hängekabel vom Schaltschrank, Inspektionsbirne, Schalter am Fahrkorb, beide Türantriebe, Licht, Lichtgitter, Notruf. E: Deckel öffnen oder schließen.",
    blatt: "Blatt 17"
  });
  const kastenHit = { get label() {
    return `Inspektionskasten A20 (${zielW ? "schließen" : "öffnen"})`;
  }, use: () => umschalten2(), info: kastenInfo };
  ziel(kasten, xm, (Y0 + Y1) / 2, Z1 - 4e-3, X1 - X0$1, Y1 - Y0, 8e-3, kastenHit);
  ziel(kasten, xm, (Y0 + Y1) / 2, Z0 + 4e-3, X1 - X0$1, Y1 - Y0, 8e-3, kastenHit);
  for (const x of [X0$1 + 4e-3, X1 - 4e-3]) ziel(kasten, x, (Y0 + Y1) / 2, zm, 8e-3, Y1 - Y0, Z1 - Z0, kastenHit);
  ziel(deckel, xm, -0.011, LD / 2, LW + 4e-3, 0.028, LD + 4e-3, kastenHit);
  const s72 = ziel(kasten, TX[1], TY, Z1 + 0.01, 0.036, 0.036, 0.02, {
    label: "Taster Schachtlicht",
    use: () => {
      sim2.k72 = !sim2.k72;
      w.act.toast(`Schachtlicht ${sim2.k72 ? "EIN" : "AUS"}`);
    },
    info: () => ({
      titel: "Taster Schachtlicht (am Inspektionskasten)",
      zustand: sim2.k72 ? "Schachtlicht EIN" : "Schachtlicht AUS",
      zweck: "Schaltet über X26 und das Hängekabel (X31.7/8) das Stromstoßrelais K72 im Schaltschrank: Schachtbeleuchtung ein oder aus.",
      blatt: "Blatt 25"
    })
  }, ["L.F9", "L.S72"]);
  s72.userData.klein = true;
  w.ankern("S72", s72, "korb");
  ziel(kasten, TX[0], TY, Z1 + 0.01, 0.036, 0.036, 0.02, {
    label: "Taster Notruf (3 s halten)",
    hold: w.notrufHalt("dach"),
    info: () => ({ titel: "Taster Notruf (am Inspektionskasten)", zustand: sim2.notruf.phase === "aus" ? "kein Notruf" : "Notruf läuft", zweck: "Löst vom Dach aus den Notruf aus, ohne Notruffilter (X26.1/2 → über X13 an die Sprechstelle)." })
  });
  const zeilen2 = (id) => (PINS[id] ?? []).map((t2, i) => {
    const n = NETZ_AN[`${id}.${i + 1}`];
    return `${i + 1}: ${t2}${n ? " – " + v(n) : ""}`;
  }).join("<br>");
  for (const s of ST) {
    const k0 = B(s.bu, s.bv), m = stMass(s), netze = PINS[s.id].map((_, i) => NETZ_AN[`${s.id}.${i + 1}`]).filter(Boolean);
    ziel(innen, k0.x, BY + m.H / 2 + 2e-3, k0.z, m.w + 3e-3, m.H + 6e-3, m.d + 3e-3, {
      label: `${s.id} ${TITEL[s.id]}`,
      info: () => ({ titel: `${s.id} ${TITEL[s.id]}`, zustand: zeilen2(s.id), zweck: ZWECK[s.id] ?? "Steckklemme auf dem FSM-2. Die Belegung steht auch auf dem Schild im Deckel.", blatt: "Blatt 17" })
    }, netze);
  }
  {
    const p = B(0.68, 0.336);
    ziel(innen, p.x, BY + 0.016, p.z, 0.036, 0.03, 0.02, { label: "X25 Positionsgeber (Sub-D)", info: () => ({
      titel: "X25 Positionsgeber",
      zustand: sim2.on() ? "Daten vom Magnetband kommen an" : "aus",
      zweck: "Sub-D-Stecker mit der Leitung zum Positionsgeber am Magnetband (links am Fahrkorb). Sechs Adern in der Haube: 8 rosa und 4 grau (Daten), 7 gelb und 2 grün (Takt), 6 braun (+24 V), 3 weiß (0 V). Weiter über X30.3/15 und X30.4/16 zur FST."
    }) });
  }
  for (const [id, bu, bv, quer] of RELAIS) {
    const p = B(bu, bv);
    ziel(
      innen,
      p.x,
      BY + 9e-3,
      p.z,
      quer ? 0.012 : 0.031,
      0.018,
      quer ? 0.022 : 0.015,
      { label: `Relais ${id}`, info: () => ({
        titel: `Relais ${id} auf dem FSM-2`,
        zustand: id === "K10" ? sim2.carLight() ? "angezogen: Fahrkorblicht EIN" : "abgefallen: Licht aus" : "schaltet je nach Befehl der FST",
        spannung: id === "K10" ? `Kontakt: ${v("L.F21")} → ${v("L.K10")}` : "24 V DC Spule",
        zweck: id === "K10" ? "Schaltet das Fahrkorblicht (L hinter F21) an X19.1 zur Lichtdecke." : id === "K11" ? "Schaltet den Kabinenlüfter (X19.4)." : id === "K9" ? "Notrufkontakt an X20.3–5." : "Ausgangsrelais für Türen und Meldungen."
      }) },
      id === "K10" ? ["L.F21", "L.K10"] : void 0
    );
  }
  ziel(
    innen,
    BX + BW / 2,
    BY + 15e-4,
    BZ + BD / 2,
    BW,
    3e-3,
    BD,
    { label: "Platine FSM-2", info: () => ({
      titel: "Fahrkorbsteuermodul FSM-2 (Platine)",
      zustand: L().has("DC.X30") ? "in Betrieb, LED BETR leuchtet" : "ohne 24 V",
      spannung: `24 V: ${v("DC.X30")}`,
      zweck: "Sammelt Türen, Lichtgitter, Birne, Notruf und Tableau und spricht über den Bus im Hängekabel mit der FST. Über die Platine läuft auch der Sicherheitskreis des Fahrkorbs (X32 → X27 → X21 → X1 → X2 → X3 → X32).",
      blatt: "Blatt 17"
    }) },
    ["SK.3", "SK.5", "SK.9", "SK.14", "SK.16", "DC.X30", "GND.X30", "SIG.BUS"]
  );
  for (const [id, art] of REIHE) {
    const z = klZ.get(id);
    if (art === "leer" || z === void 0) continue;
    const n = netzAn(`K.${id}`), titel = art === "end" ? `Endhalter ${id}` : `Klemme ${id.startsWith("PE") ? id : (id.length > 1 && +id > 12 ? "X200:" : "X24:") + id}`;
    ziel(innen, RX$1, RY + 0.024, z, 0.062, 0.05, KP - 2e-4, { label: titel, info: () => ({
      titel,
      zustand: art === "end" ? "hält die Klemmen auf der Schiene" : `${KL_TEXT[id] ?? "Reserve"}${n ? " – " + v(n) : ""}`,
      zweck: art === "end" ? "Endhalter mit Beschriftung der Klemmleiste." : "Reihenklemme auf der Hutschiene. Links die Adern von der Platine, rechts die Leitungen von draußen."
    }) }, n ? [n] : void 0);
  }
  ziel(innen, RX$1, RY + 0.03, z5, 0.062, 0.06, 0.017, { label: "K5 Koppelrelais Tür ganz offen", info: () => ({
    titel: "K5 Koppelrelais (Tür ganz offen)",
    zustand: k5an() ? "angezogen: Tür ganz offen" : "abgefallen",
    spannung: "24 V DC Spule: A1 an X24.9, A2 an X24.3 (Port 73)",
    blatt: "Blatt 30",
    zweck: "Zieht an, wenn eine Kabinentür ganz offen ist. Zwei Wechsler geben die Türstellung an die Lichtgitter: 11/14 an Klemme 182 (Tür B), 21/24 an Klemme 184 (Tür A)."
  }) });
  ziel(innen, (NX0 + NX1) / 2 + 5e-3, YF + NH / 2, (NZ0 + NZ1) / 2, NX1 - NX0 + 0.024, NH + 4e-3, NZ1 - NZ0 + 4e-3, { label: "Netzteil 24 V", info: () => ({
    titel: "Netzteil 24 V DC / 50 W",
    zustand: L().has("L.F21") ? "Ausgang 24 V, LED leuchtet" : "aus (F21 aus)",
    spannung: `Eingang über X19.7/9: ${v("L.F21")}`,
    zweck: "Hängt am Lichtstromkreis (F21) und bleibt an, wenn der Hauptschalter aus ist. Der Ausgang liegt auf den Klemmen X24:1/2 (+24 V) und 11/12 (0 V)."
  }) }, ["L.F21", "N.F21"]);
  TX.forEach((x, i) => ziel(innen, x, TY, Z1 - T - 0.015, 0.022, 0.036, 0.032, { label: `Kontaktblock ${i ? "Schachtlicht" : "Notruf"}`, info: () => ({
    titel: `Kontaktblock Taster ${i ? "Schachtlicht" : "Notruf"}`,
    zustand: i ? "Schließer, offen" : "Öffner, geschlossen",
    zweck: `Hinter dem Taster in der Frontwand. Die Adern gehen an X26.${i ? "3/4" : "1/2"}.`
  }) }));
  const iA = kab.findIndex((k2) => k2.id === "W1"), sA = pfade[iA].pts.find((p) => p.z > ZD + 1e-3 && p.z < Z1 && p.x > X0$1 && p.y > Y0);
  ziel(innen, sA.x, sA.y - 0.01, sA.z, 0.03, 0.04, 0.03, { label: "Hängekabel W1, abgemantelt", info: hkInfo }, kab[iA].adern.map((a) => netzAn(a.an)).filter((n) => !!n));
  const a20 = w.punkt(innen, B(0.73, 0.194).x, BY + 0.02, B(0.73, 0.194).z);
  a20.userData.klein = true;
  w.ankern("A20", a20, "korb");
  const k10 = w.punkt(innen, B(0.861, 0.678).x, BY + 0.016, B(0.861, 0.678).z);
  k10.userData.klein = true;
  w.ankern("K10", k10, "korb");
  tW.fertig(c);
  tK.fertig(kasten);
  tI.fertig(innen);
  tD.fertig(deckel);
  innen.visible = false;
  tW.box(M2.schwarz, 0.122, KABEL.y, 0.57, 0.03, 0.012, 0.022);
  tW.fertig(c);
  const kabelB = FREI$1.map((p) => {
    const g = new THREE.Group(), t2 = new Teile(), cu = new THREE.CatmullRomCurve3(p, false, "centripetal"), L0 = cu.getLength();
    c.add(g);
    t2.rohr(MANTEL.gr, p, 55e-4, 8, 0.012);
    for (let i = 0; i < 10; i++) {
      const u = 1 - i * 9e-3 / L0, a = cu.getPointAt(u);
      t2.stab(M2.gummi, a, cu.getPointAt(u - 6e-3 / L0), 0.0105, 10);
    }
    t2.fertig(g);
    return g;
  });
  let lage2 = 0;
  const birneLage = (weg2) => {
    lage2 = weg2;
    birne.position.copy(BIRNE[weg2]);
    kabelB.forEach((g, i) => {
      g.visible = i === weg2;
    });
    for (const { arr, lagen } of freiW) arr.splice(0, arr.length, ...lagen[weg2]);
  };
  birneLage(0);
  const band = new THREE.Mesh(new THREE.BufferGeometry(), gnge);
  band.userData.noHit = true;
  band.raycast = () => {
  };
  dreh.add(band);
  const bandNeu = () => {
    const a = peB.clone(), b = lidStud.clone().applyAxisAngle(EX$1, -ang).add(deckel.position), d = a.distanceTo(b);
    const m = a.clone().lerp(b, 0.5);
    m.z -= 4e-3;
    m.y -= Math.max(0, 0.17 - d) * 0.45;
    band.geometry.dispose();
    band.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().add(V$1(0, 0.012, 0)), m, b]), 20, 22e-4, 6, false);
  };
  bandNeu();
  function ladeTexturen() {
    M2.pcb.map = platineTex();
    M2.pcb.color.set(16777215);
    M2.pcb.needsUpdate = true;
    schildMat.map = schildTex();
    schildMat.color.set(16777215);
    schildMat.needsUpdate = true;
    markMat.map = leinwand$1(128, Math.round((zK1 - zK0) / 0.012 * 128), (g) => {
      const H = g.canvas.height, s = H / (zK1 - zK0);
      g.fillStyle = "#f4f4f0";
      g.fillRect(0, 0, 128, H);
      g.fillStyle = "#111";
      g.textAlign = "center";
      g.textBaseline = "middle";
      for (const [id, art] of REIHE) {
        const z = klZ.get(id);
        if (z === void 0 || art === "leer") continue;
        const y = (z - zK0) * s;
        g.font = `bold ${art === "end" ? 34 : id.length > 2 ? 46 : 54}px Arial`;
        if (art === "end") {
          g.fillStyle = "#ddd";
          g.fillRect(0, y - KP * s / 2, 128, KP * s);
          g.fillStyle = "#111";
        }
        g.fillText(id.startsWith("PE") ? "PE" : id, 64, y);
        g.fillRect(0, y + KP * s / 2 - 1, 128, 2);
      }
    });
    markMat.needsUpdate = true;
  }
  function umschalten2() {
    zielW = zielW ? 0 : AUF;
    if (zielW || !ang) birneLage(zielW ? 1 : 0);
    if (zielW && !texturen) {
      texturen = true;
      ladeTexturen();
    }
  }
  return {
    adern,
    kabel: pfade,
    frei: FREI$1,
    lage: () => lage2,
    offen(o) {
      if (o !== void 0 && (o ? !zielW : zielW)) umschalten2();
      return !!zielW;
    },
    update(t2) {
      const dt = Math.min(0.1, Math.max(0, t2 - tAlt));
      tAlt = t2;
      if (ang !== zielW) {
        ang += (zielW - ang) * Math.min(1, dt * 4.5);
        if (Math.abs(zielW - ang) < 3e-3) ang = zielW;
        if (!ang) birneLage(0);
        deckel.rotation.x = -ang;
        bandNeu();
      }
      innen.visible = ang > 0.01;
      if (!innen.visible) return;
      const Ln = L(), an = (id, on) => {
        leds.get(id).emissiveIntensity = on ? 1.8 : 0;
      };
      an("betr", Ln.has("DC.X30"));
      an("bus", Ln.has("SIG.BUS") && t2 * 3 % 1 < 0.5);
      an("sk", Ln.has("SK.16"));
      an("nh", Ln.has("SK.9"));
      an("insp", sim2.insp);
      an("k10", sim2.carLight());
      an("k5", k5an());
      an("nt", Ln.has("L.F21"));
    }
  };
}
function platineTex() {
  const W = 1500, H = 840, px2 = (bu) => bu * W, py = (bv) => bv * H, s = W / BW;
  return leinwand$1(W, H, (g) => {
    g.fillStyle = "#1b6535";
    g.fillRect(0, 0, W, H);
    let seed = 11;
    const rnd2 = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    g.lineCap = "round";
    g.lineJoin = "round";
    for (let i = 0; i < 260; i++) {
      g.strokeStyle = rnd2() < 0.5 ? "#25804a" : "#21763f";
      g.lineWidth = rnd2() < 0.15 ? 7 : 2.6;
      let x = rnd2() * W, y = rnd2() * H;
      g.beginPath();
      g.moveTo(x, y);
      for (let k2 = 0; k2 < 3; k2++) {
        if (rnd2() < 0.5) x += (rnd2() - 0.5) * 300;
        else y += (rnd2() - 0.5) * 170;
        g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = "#c9b25a";
      g.beginPath();
      g.arc(x, y, 3.6, 0, 7);
      g.fill();
    }
    g.strokeStyle = "#eeeeea";
    g.fillStyle = "#eeeeea";
    g.lineWidth = 3;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "bold 24px Arial";
    for (const st of ST) {
      const m = stMass(st), cx = px2(st.bu), cy = py(st.bv), ww = m.w * s + 10, hh = m.d * s + 10;
      g.strokeRect(cx - ww / 2, cy - hh / 2, ww, hh);
      const [tx2, ty] = st.dir === "z-" ? [cx, cy + hh / 2 + 16] : st.dir === "z+" ? [cx, cy - hh / 2 - 16] : st.dir === "x-" ? [cx + ww / 2 + 26, cy] : st.dir === "x+" ? [cx - ww / 2 - 26, cy] : [cx - ww / 2 - 26, cy - hh / 2 + 10];
      g.fillText(st.id, tx2, ty);
    }
    for (const [id, bu, bv, quer] of RELAIS) {
      const ww = (quer ? 0.0102 : 0.029) * s + 8, hh = (quer ? 0.02 : 0.0127) * s + 8;
      g.strokeRect(px2(bu) - ww / 2, py(bv) - hh / 2, ww, hh);
      g.fillText(id, px2(bu) + (quer ? -40 : ww / 2 + 22), py(bv));
    }
    g.font = "bold 18px Arial";
    for (const [id, bv, , bu = 0.25] of JUMPER) g.fillText(id, px2(bu) - 40, py(bv));
    for (const [, txt2, bu, bv] of LED_POS) g.fillText(txt2, px2(bu), py(bv) - 18);
    g.font = "bold 40px Arial";
    g.fillText("Alhamdan", px2(0.345), py(0.71));
    g.font = "bold 26px Arial";
    g.fillText("FSM-2  Rev. 2", px2(0.345), py(0.765));
    g.font = "bold 22px Arial";
    g.fillText("230 V~", px2(0.8), py(0.43));
    g.fillText("24 V", px2(0.6), py(0.3));
    g.fillStyle = "#f7f7f2";
    g.fillRect(px2(0.3) - 48, py(0.45) - 18, 96, 36);
    g.fillStyle = "#222";
    g.font = "bold 18px Arial";
    g.fillText("11/2015", px2(0.3), py(0.45));
    g.fillStyle = "#2e9d4c";
    g.fillRect(px2(0.53) - 52, py(0.585) - 17, 104, 34);
    g.fillStyle = "#fff";
    g.fillText("AOI geprüft", px2(0.53), py(0.585));
    g.fillStyle = "#f7f7f2";
    g.fillRect(px2(0.545) - 30, py(0.816) - 30, 60, 60);
    g.fillStyle = "#111";
    for (let i = 0; i < 100; i++) if (rnd2() < 0.5) g.fillRect(px2(0.545) - 25 + i % 10 * 5, py(0.816) - 25 + Math.floor(i / 10) * 5, 5, 5);
    for (const [x, y] of [[24, 24], [W - 24, 24], [24, H - 24], [W - 24, H - 24]]) {
      g.fillStyle = "#d9b44a";
      g.beginPath();
      g.arc(x, y, 20, 0, 7);
      g.fill();
      g.fillStyle = "#0b1d10";
      g.beginPath();
      g.arc(x, y, 10, 0, 7);
      g.fill();
    }
  });
}
function schildTex() {
  const W = 2048, H = 1462;
  return leinwand$1(W, H, (g) => {
    g.fillStyle = "#f2c200";
    g.fillRect(0, 0, W, H);
    g.strokeStyle = "#111";
    g.lineWidth = 8;
    g.strokeRect(8, 8, W - 16, H - 16);
    g.fillStyle = "#111";
    g.textBaseline = "middle";
    g.font = "bold 50px Arial";
    g.fillText("Alhamdan FSM-2  ·  Fahrkorbsteuermodul  ·  Klemmenplan", 40, 60);
    const ox = 40, oy = 110, sw = 760, sh = sw * BD / BW, k2 = sw;
    g.lineWidth = 3;
    g.strokeRect(ox, oy, sw, sh);
    g.font = "bold 17px Arial";
    g.textAlign = "center";
    for (const st of ST) {
      const m = stMass(st), ww = m.w / BW * k2, hh = m.d / BW * k2, cx = ox + st.bu * sw, cy = oy + st.bv * sh;
      g.strokeRect(cx - ww / 2, cy - hh / 2, ww, hh);
      g.fillText(st.id, cx, cy + (st.bv < 0.5 ? hh / 2 + 12 : -hh / 2 - 12));
    }
    for (const [id, bu, bv] of RELAIS) g.fillText(id, ox + bu * sw, oy + bv * sh);
    g.strokeRect(ox + sw + 40, oy + 20, 70, sh * 0.95);
    g.fillText("X200", ox + sw + 75, oy + 40);
    g.fillText("X24", ox + sw + 75, oy + sh * 0.9);
    g.strokeRect(ox + 230, oy + sh + 18, 260, 40);
    g.fillText("Netzteil 24 V", ox + 360, oy + sh + 38);
    g.textAlign = "left";
    g.font = "22px Arial";
    [
      "Sicherheitskreis im Fahrkorb:",
      "X32.7 → X27.5/6 → X21.3 → Birne (S15, S9) → X21.6 → X1.9 → S192.1",
      "→ X1.7/6 → S192.2 → X1.4/3 → S77.5 → X1.1 → X2.6 → S7.1",
      "→ X2.4/3 → S6.1 → X2.1 → X32.4 zurück zur FST.",
      "Türkreis: X32.3 → X3.6 → S120.2 → X3.4 → X3.3 → S120.1 → X3.1 → X32.1",
      "",
      "Hängekabel: X30 = 24 V und Bus, X31 = 230 V, X32 = Sicherheitskreis,",
      "PE: Ader 31.9 schwarz am Stecker, dazu grün-gelb auf der Platinenschraube.",
      "",
      "Vor Arbeiten im Kasten: Hauptschalter und F21 aus."
    ].forEach((t2, i) => g.fillText(t2, 900, 130 + i * 34));
    let x = 40, y = oy + sh + 100;
    const col = 284, lh = 19;
    const block = (titel, z) => {
      if (y + (z.length + 1) * lh > H - 30) {
        x += col;
        y = oy + sh + 100;
      }
      g.font = "bold 16px Arial";
      g.fillText(KARTE_ZEILE(titel), x, y);
      y += lh;
      g.font = "15px Arial";
      z.forEach((t2, i) => {
        g.fillText(`${String(i + 1).padStart(2, " ")}  ${t2}`, x + 6, y);
        y += lh;
      });
      y += 8;
    };
    for (const st of [...ST].sort((a, b) => +a.id.slice(1) - +b.id.slice(1))) block(`${st.id} ${TITEL[st.id]}`, PINS[st.id]);
    block("X200 / X24 Hutschiene", REIHE.filter(([id, a]) => id && a !== "end" && a !== "leer").map(([id]) => `${id}: ${KL_TEXT[id] ?? "Reserve"}`));
  });
}
const px = (...p) => p.map(([x, y]) => [0.26 - (1575 - x) * 275e-6, (1130 - y) * 275e-6]);
const std$1 = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const zink = std$1(14672612, 0.34, 0.55), gelbzink = std$1(15131595, 0.32, 0.55), wagen = std$1(2170139, 0.55, 0.3), alu = std$1(12896202, 0.35, 0.8), rolle = std$1(1052688, 0.45);
const messing = std$1(13280332, 0.35, 0.85), erde = std$1(9418026, 0.55);
const klar = new THREE.MeshStandardMaterial({ color: 14674674, roughness: 0.08, transparent: true, opacity: 0.3, depthWrite: false });
const druck = (bg, zeilen2, strich = false) => new THREE.MeshStandardMaterial({ roughness: 0.6, map: canvas$1(128, 128, (g) => {
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = "#111";
  g.font = "bold 13px Arial";
  zeilen2.forEach((t2, i) => g.fillText(t2, 6, 18 + i * 17));
  if (strich) for (let x = 12; x < 116; x += 2 + x * 7 % 3) g.fillRect(x, 92, 1 + x * 13 % 2, 26);
}) });
const schildA = druck("#f4f4f0", ["Alhamdan Türen", "S2R  1000 x 2100", "Blatt 39 mm", "RAL 7032", "EN 81-58  E120"], true);
const schildB = druck("#f4f4f0", ["Alhamdan Türen", "S2L  1000 x 2100", "Blatt 39 mm", "RAL 7032", "EN 81-58  E120"], true);
const typGelb = druck("#e8cf2a", ["Verriegelung für", "Schiebetüren", "Typ AH153-SX", "CE  0051", "Alhamdan"]);
const typWeiss = druck("#f4f4f0", ["Artikel", "AH153-05", "Alhamdan", "Datum 23/10"], true);
const einstell = new THREE.MeshStandardMaterial({ roughness: 0.6, map: canvas$1(128, 72, (g) => {
  g.fillStyle = "#141414";
  g.fillRect(0, 0, 128, 72);
  g.strokeStyle = "#ddd";
  g.lineWidth = 1.5;
  g.strokeRect(8, 8, 46, 34);
  g.beginPath();
  g.moveTo(18, 48);
  g.lineTo(18, 62);
  g.moveTo(44, 48);
  g.lineTo(44, 62);
  g.stroke();
  g.fillStyle = "#ddd";
  g.font = "bold 9px Arial";
  g.fillText("A", 4, 66);
  g.fillText("X", 24, 68);
  g.fillStyle = "#999";
  for (let y = 10; y < 66; y += 4) g.fillRect(62, y, 58 - y * 7 % 13, 1.6);
}) });
const spritz = new THREE.MeshStandardMaterial({ roughness: 0.6, map: canvas$1(96, 64, (g) => {
  g.fillStyle = "#f2c200";
  g.fillRect(0, 0, 96, 64);
  g.strokeStyle = "#c0261e";
  g.lineWidth = 6;
  g.beginPath();
  g.arc(48, 30, 22, 0, 7);
  g.moveTo(33, 15);
  g.lineTo(63, 45);
  g.stroke();
  g.fillStyle = "#111";
  g.font = "bold 10px Arial";
  g.fillText("nicht ölen", 26, 62);
}) });
const federn = /* @__PURE__ */ new Map();
function federForm(r, windungen, draht) {
  let g = federn.get(r);
  if (!g) {
    const c = new THREE.CatmullRomCurve3(Array.from({ length: windungen * 8 + 1 }, (_, n) => {
      const t2 = n / (windungen * 8), a = t2 * windungen * Math.PI * 2;
      return new THREE.Vector3(t2, r * Math.cos(a), r * Math.sin(a));
    }));
    federn.set(r, g = new THREE.TubeGeometry(c, windungen * 8, draht, 5, false));
  }
  return g;
}
function rahmen$1(w, g, sgn, zo = 0) {
  const Z2 = (a) => sgn * (a - zo), V2 = (u, v, a) => new THREE.Vector3(-u, v, Z2(a));
  const f2 = {
    g,
    Z: Z2,
    V: V2,
    box: (mat, u, v, a, b, h, t2) => w.box(g, mat, -u, v, Z2(a), b, h, t2),
    cyl: (mat, u, v, a, r, h, achse = "z", seg2 = 20) => w.cyl(g, mat, -u, v, Z2(a), r, h, achse, seg2),
    /** Blechteil: Umriss [u, v], |z| von a0 bis a1; Löcher [u, v, r] oder Langlöcher [u0, v, u1, r]; (ou, ov) = Nullpunkt der Gruppe */
    blech: (mat, umriss, a0, a1, loecher = [], ou = 0, ov = 0) => {
      const s = new THREE.Shape(umriss.map(([u, v]) => new THREE.Vector2(ou - u, v - ov)));
      for (const l of loecher) {
        const p = new THREE.Path();
        if (l.length === 3) p.absarc(ou - l[0], l[1] - ov, l[2], 0, Math.PI * 2, true);
        else {
          const x0 = ou - l[2], x1 = ou - l[0], y = l[1] - ov;
          p.absarc(x1, y, l[3], -Math.PI / 2, Math.PI / 2, false);
          p.absarc(x0, y, l[3], Math.PI / 2, -Math.PI / 2, false);
        }
        s.holes.push(p);
      }
      const geo = new THREE.ExtrudeGeometry(s, { depth: a1 - a0, bevelEnabled: false, curveSegments: 8 });
      geo.translate(0, 0, -(a1 - a0) / 2);
      const m = new THREE.Mesh(geo, mat);
      m.position.z = Z2((a0 + a1) / 2);
      g.add(m);
      return m;
    },
    /** Sechskantschraube mit Scheibe, Auflagefläche bei |z| = a, Kopf zur Kabine */
    schraube: (u, v, a, r = 55e-4) => {
      f2.cyl(M$1.galv, u, v, a - 8e-4, r * 1.6, 16e-4, "z", 16);
      f2.cyl(M$1.galv, u, v, a - 36e-4, r, 4e-3, "z", 6);
    },
    rohr: (mat, pts, r) => {
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([u, v, a]) => V2(u, v, a))), 24, r, 6), mat);
      g.add(m);
      return m;
    },
    /** Laufrolle mit schwarzem Kunststoffreifen, Nabe und Schraube, Vorderseite bei |z| = a0 */
    rad: (u, v, a0, a1, r) => {
      f2.cyl(rolle, u, v, (a0 + a1) / 2, r, a1 - a0, "z", 28);
      f2.cyl(wagen, u, v, a0 - 2e-4, r * 0.66, 6e-4, "z", 24);
      f2.cyl(M$1.galv, u, v, a0 - 6e-4, r * 0.42, 12e-4, "z", 20);
      f2.cyl(M$1.galv, u, v, a0 - 16e-4, r * 0.24, 22e-4, "z", 6);
    }
  };
  return f2;
}
function schachttuer(w, s, y, sgn) {
  const yh = y + DOOR_H;
  const blatt = (dz) => {
    const zp = SZ - 0.015 - dz, p = w.box(s, M$1.steel, CX + (dz ? -0.25 : 0.25), y + DOOR_H / 2, sgn * zp, DOOR_W / 2 + 0.02, DOOR_H, 0.025, true, true);
    w.box(p, M$1.ral7032, 0, 0, -sgn * 0.0135, DOOR_W / 2 + 0.02, DOOR_H, 2e-3).userData.noHit = true;
    const hg = new THREE.Group();
    hg.position.y = DOOR_H / 2;
    p.add(hg);
    return { p, hg, zp, f: rahmen$1(w, hg, sgn, zp) };
  };
  const slow = blatt(0), fast = blatt(0.035);
  const oese = (g, x, z) => {
    const o = new THREE.Mesh(new THREE.TorusGeometry(8e-3, 17e-4, 6, 16), M$1.galv);
    o.position.set(x, 0.137, z);
    g.add(o);
  };
  for (const b of [slow, fast]) {
    const f22 = b.f, a = b.zp - 0.0145, as = b === fast ? a + 18e-4 : a;
    f22.box(M$1.ral7032, 0, -1.12, a - 5e-4, 0.11, 1.8, 1e-3);
    for (const u of [-0.03, 0, 0.03]) f22.box(M$1.ral7032, u, -1.12, a - 15e-4, 0.014, 1.74, 3e-3);
    f22.box(M$1.ral7032, 0, -0.125, a - 15e-4, 0.5, 0.012, 3e-3);
    f22.box(M$1.ral7032, -0.244, -1.11, a - 15e-4, 0.026, 1.96, 3e-3);
    f22.box(M$1.ral7032, 0, -1.95, a - 15e-4, 0.36, 0.022, 3e-3);
    for (const u of [-0.19, 0.19]) {
      f22.box(rolle, u, -2.107, b.zp, 0.05, 0.016, 9e-3);
      f22.schraube(u, -2.07, a, 4e-3);
    }
    f22.box(sgn > 0 ? schildA : schildB, 6e-3, -0.055, a - 3e-4, 0.066, 0.07, 4e-4);
    for (const d of [-1, 1]) {
      for (const [u, v] of [[0.122, -0.016], [0.161, -0.01]]) f22.box(wagen, d * u, v, a - 3e-4, 0.028, 0.013, 4e-4);
      f22.schraube(d * 0.122, -0.016, as, 6e-3);
      f22.cyl(M$1.galv, d * 0.161, -0.01, a - 15e-4, 45e-4, 3e-3);
      f22.schraube(d * 0.181, -0.024, as, 6e-3);
      f22.schraube(d * 0.199, -7e-3, as, 0.011);
    }
  }
  const lochbild = [
    [-0.21, 0.115, 6e-3],
    [-0.18, 0.131, 25e-4],
    [-0.14, 0.131, 25e-4],
    [-0.11, 0.131, 25e-4],
    [-0.085, 0.106, -0.044, 6e-3],
    [-0.19, 0.076, 25e-4],
    [-0.16, 0.076, 25e-4],
    [-0.12, 0.076, 25e-4],
    [-0.09, 0.076, 25e-4],
    [0, 0.13, 3e-3],
    [0.02, 0.012, 25e-4],
    [-0.11, 0.012, 25e-4]
  ];
  const wagenForm = (f22, a0) => {
    f22.blech(wagen, [[-0.258, 0], [0.258, 0], [0.258, 0.146], [-0.258, 0.146]], a0, a0 + 4e-3, lochbild);
    f22.box(einstell, -0.071, 0.045, a0 - 3e-4, 0.088, 0.048, 4e-4);
    for (const u of [-0.2, 0.2]) {
      for (const d of [-42e-4, 42e-4]) f22.cyl(M$1.galv, u, 0.094, a0 + 0.0125 + d, 0.032, 36e-4, "z", 28);
      f22.cyl(M$1.galv, u, 0.094, a0 + 0.0125, 0.0285, 48e-4, "z", 28);
      f22.cyl(M$1.dark, u, 0.094, a0 + 0.0125, 0.013, 0.014, "z", 18);
      f22.cyl(M$1.galv, u, 1e-3, a0 + 0.0125, 0.011, 0.012, "z", 14);
      f22.schraube(u, 0.094, a0, 65e-4);
      f22.schraube(u, 4e-3, a0, 5e-3);
    }
  };
  wagenForm(slow.f, 0.9235);
  wagenForm(fast.f, 0.902);
  for (const d of [-1, 1]) fast.f.blech(wagen, [[d * 0.222, 4e-3], [d * 0.258, 4e-3], [d * 0.258, -0.025], [d * 0.222, -0.025]], 0.8845, 0.8855);
  for (const d of [-1, 1]) fast.f.schraube(d * 0.24, -0.011, 0.8845, 75e-4);
  const f2 = fast.f;
  f2.blech(
    gelbzink,
    px(
      [850, 470],
      [955, 478],
      [975, 575],
      [1180, 575],
      [1215, 660],
      [1215, 740],
      [1265, 800],
      [1265, 870],
      [1470, 875],
      [1470, 905],
      [1390, 965],
      [1290, 965],
      [1240, 1015],
      [1200, 1015],
      [1150, 965],
      [1050, 965],
      [1010, 1015],
      [965, 1015],
      [960, 960],
      [885, 900],
      [850, 600]
    ),
    0.899,
    0.902,
    [[0.092, 0.149, 26e-4], [0.139, 0.149, 26e-4], [0.101, 0.04, 33e-4], [0.165, 0.04, 33e-4]]
  );
  for (const [u, v] of px([1140, 645], [1140, 845], [940, 730], [900, 845])) f2.schraube(u, v, 0.899, 62e-4);
  f2.box(typGelb, 0.143, 0.1035, 0.8987, 0.028, 0.033, 4e-4);
  f2.box(typWeiss, 0.111, 0.086, 0.8987, 0.03, 0.034, 4e-4);
  {
    const [[u, v]] = px([918, 652]);
    f2.cyl(M$1.blueCable, u, v, 0.894, 0.0105, 0.01, "z", 24);
    f2.cyl(M$1.white, u, v, 0.8885, 55e-4, 2e-3);
    f2.cyl(M$1.red, u, v - 1e-3, 0.8872, 18e-4, 1e-3);
    const [[u2, v2]] = px([945, 735]);
    f2.cyl(M$1.galv, u2, v2, 0.894, 77e-4, 0.01);
    f2.cyl(M$1.dark, u2, v2, 0.8887, 34e-4, 1e-3);
  }
  f2.blech(gelbzink, px([1e3, 878], [1450, 872], [1470, 890], [1470, 915], [1420, 965], [1e3, 962]), 0.897, 0.899);
  for (const [x0, x1] of [[1040, 1145], [1165, 1275]]) {
    const [[u0, v], [u1]] = px([x0, 913], [x1, 913]);
    f2.box(M$1.dark, (u0 + u1) / 2, v, 0.8968, u1 - u0, 9e-3, 4e-4);
  }
  for (const [u, v] of px([1090, 915], [1220, 915])) {
    f2.schraube(u, v, 0.897, 58e-4);
    f2.box(M$1.red, u + 2e-3, v - 0.011, 0.8965, 3e-3, 8e-3, 5e-4);
  }
  {
    const [[u, v], [u2, v2]] = px([1355, 945], [1438, 895]);
    f2.rad(u, v, 0.88, 0.893, 0.019);
    f2.cyl(M$1.galv, u, v, 0.895, 6e-3, 6e-3);
    f2.schraube(u2, v2, 0.897, 48e-4);
  }
  f2.cyl(M$1.galv, 0.206, 0.021, 0.894, 45e-4, 0.042, "x", 10);
  f2.box(alu, 0.21, 0.021, 0.894, 0.015, 0.015, 0.014);
  f2.cyl(M$1.galv, 0.2215, 0.021, 0.894, 7e-3, 6e-3, "x", 6);
  f2.cyl(rolle, 0.236, 0.021, 0.894, 85e-4, 0.018, "x", 14);
  f2.box(alu, 0.2525, 0.035, 0.895, 0.015, 0.043, 0.012);
  for (const v of [0.046, 0.022]) f2.schraube(0.2525, v, 0.889, 65e-4);
  {
    const [[u, v]] = px([830, 1050]);
    f2.cyl(M$1.yellow, u, v, 0.9, 4e-3, 4e-3);
  }
  const PU = 0.073, PV = 0.171;
  const hebel = new THREE.Group();
  hebel.position.set(-PU, PV, 0);
  fast.hg.add(hebel);
  const h = rahmen$1(w, hebel, sgn, fast.zp);
  const H = (mat, umriss, a0, a1) => h.blech(mat, umriss, a0, a1, [], PU, PV);
  const rel = (...p) => px(...p).map(([u, v]) => [u - PU, v - PV]);
  H(zink, px(
    [675, 480],
    [868, 430],
    [880, 455],
    [955, 478],
    [972, 515],
    [975, 545],
    [1175, 552],
    [1190, 560],
    [1300, 590],
    [1375, 620],
    [1380, 645],
    [1355, 665],
    [1240, 640],
    [1175, 600],
    [975, 605],
    [890, 608],
    [888, 945],
    [762, 945],
    [728, 800],
    [705, 640],
    [690, 560]
  ), 0.8935, 0.8965);
  H(gelbzink, px([1169, 555], [1164, 484], [1287, 522], [1300, 590], [1190, 560]), 0.8936, 0.8964);
  H(zink, px(
    [1355, 645],
    [1500, 645],
    [1505, 690],
    [1540, 740],
    [1590, 745],
    [1600, 690],
    [1640, 700],
    [1665, 735],
    [1640, 780],
    [1560, 802],
    [1500, 800],
    [1440, 770],
    [1400, 720]
  ), 0.8937, 0.8963);
  h.box(rolle, 0.228 - PU, 0.1385 - PV, 0.888, 0.044, 7e-3, 0.014);
  for (const u of [0.216, 0.234]) h.cyl(messing, u - PU, 0.1475 - PV, 0.887, 22e-4, 0.011, "y", 10);
  h.box(messing, 0.225 - PU, 0.1432 - PV, 0.887, 0.022, 25e-4, 4e-3);
  for (const [u, v] of rel([1392, 655], [1505, 660])) h.schraube(u, v, 0.8935, 35e-4);
  {
    const [[u, v]] = rel([778, 642]);
    h.rad(u, v, 0.88, 0.893, 0.0198);
  }
  for (const [u, v] of rel([765, 545], [765, 742])) h.cyl(gelbzink, u, v, 0.892, 69e-4, 3e-3, "z", 20);
  h.cyl(gelbzink, 0, 0, 0.892, 0.0132, 3e-3, "z", 28);
  h.cyl(M$1.galv, 0, 0, 0.8895, 47e-4, 4e-3, "z", 16);
  {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(83e-4, 11e-4, 6, 20, Math.PI * 1.75), M$1.dark);
    ring.position.z = h.Z(0.8902);
    hebel.add(ring);
  }
  for (const [u, v] of rel([1190, 575], [1245, 575])) h.cyl(M$1.dark, u, v, 0.893, 36e-4, 15e-4, "z", 12);
  verschmelzen(hebel);
  {
    const m = slow.f, v = 0.175, R2 = 0.02, zm = 0.92;
    const xr = 0.235, xl = -0.325;
    for (const x of [xr, xl]) {
      m.cyl(rolle, -x, v, zm, 0.021, 0.012, "y", 24);
      m.cyl(M$1.galv, -x, v, zm, 65e-4, 0.018, "y", 12);
      m.cyl(M$1.galv, -x, v + 95e-4, zm, 45e-4, 3e-3, "y", 6);
    }
    m.box(M$1.galv, -xr, 0.158, 0.9255, 0.02, 0.028, 4e-3);
    m.schraube(-xr, 0.147, 0.9235, 4e-3);
    m.box(M$1.galv, 0.29, 0.157, 0.928, 0.11, 0.012, 3e-3);
    m.box(M$1.galv, -xl, 0.165, 0.928, 0.014, 0.02, 4e-3);
    m.schraube(0.245, 0.157, 0.9265, 4e-3);
    m.box(M$1.red, 0.262, 0.157, 0.9262, 0.014, 0.01, 4e-4);
    const pts = [];
    for (const [x, t0] of [[xr, -Math.PI / 2], [xl, Math.PI / 2]]) for (let i = 0; i <= 8; i++) {
      const t2 = t0 + Math.PI * i / 8;
      pts.push(new THREE.Vector3(x + R2 * Math.cos(t2), v, m.Z(zm + R2 * Math.sin(t2))));
    }
    const weg2 = new THREE.CurvePath();
    pts.forEach((p, i) => weg2.add(new THREE.LineCurve3(p, pts[(i + 1) % pts.length])));
    slow.hg.add(new THREE.Mesh(new THREE.TubeGeometry(weg2, 120, 18e-4, 6, true), M$1.rope));
    fast.f.box(M$1.galv, -0.2, 0.159, 0.905, 0.024, 0.04, 4e-3);
    fast.f.box(M$1.galv, -0.2, v, 0.9, 0.034, 0.018, 9e-3);
    for (const u of [-0.212, -0.188]) fast.f.schraube(u, v, 0.8955, 32e-4);
    m.cyl(M$1.galv, -0.22, 0.137, 0.931, 42e-4, 0.014);
    oese(slow.hg, 0.22, sgn * (0.935 - slow.zp));
  }
  for (const b of [slow, fast]) verschmelzen(b.hg === fast.hg ? stillGruppe(b.hg, hebel) : b.hg);
  const kg = new THREE.Group();
  kg.position.set(CX - 0.25, yh, 0);
  s.add(kg);
  const k2 = rahmen$1(w, kg, sgn);
  const uSt = CX - 0.25 - (SX1 - 3e-3), uZu = 0.42, uM = (uSt + uZu) / 2, L = uZu - uSt;
  k2.box(M$1.hdrKopf, uM, 0.157, 0.948, L, 0.334, 4e-3);
  for (const u of [0, -0.3, -0.55, -0.85, -1.15]) k2.box(M$1.dark, u, 0.262, 0.9458, 0.07, 0.015, 6e-4);
  for (const u of [-0.02, -0.48, -0.9]) k2.cyl(M$1.dark, u, 0.1, 0.9458, 0.012, 6e-4);
  k2.box(M$1.hdr, uM, 0.217, 0.9155, L, 4e-3, 0.061);
  k2.box(M$1.hdr, uM, 0.206, 0.8865, L, 0.022, 3e-3);
  for (const u of [0.32, 0.076, -0.48, -1.19]) {
    k2.box(M$1.dark, u, 0.2147, 0.912, 0.04, 6e-4, 0.016);
    k2.cyl(M$1.galv, u, 0.2137, 0.912, 0.011, 22e-4, "y", 18);
    k2.cyl(M$1.galv, u, 0.21, 0.912, 68e-4, 55e-4, "y", 6);
  }
  k2.cyl(rolle, 0.19, 0.209, 0.915, 0.019, 0.011, "y", 24);
  k2.cyl(M$1.dark, 0.19, 0.2032, 0.915, 0.013, 6e-4, "y", 24);
  k2.box(M$1.galv, uM, 0.292, 0.945, L + 0.06, 0.04, 2e-3);
  k2.box(M$1.dark, uM, 0.292, 0.9438, L + 0.06, 0.012, 6e-4);
  for (const x of [CX + 0.81, CX + 0.34, CX - 0.24, CX - 0.54]) {
    const u = CX - 0.25 - x;
    k2.box(M$1.galv, u, 0.292, 0.9405, 0.046, 0.172, 4e-3);
    for (const v of [0.245, 0.342]) k2.box(M$1.dark, u, v, 0.9383, 0.012, 0.045, 6e-4);
    k2.cyl(M$1.galv, u, 0.292, 0.9368, 0.022, 34e-4, "z", 24);
    k2.cyl(M$1.galv, u, 0.292, 0.9325, 0.0115, 58e-4, "z", 6);
    k2.cyl(M$1.galv, u, 0.292, 0.9275, 55e-4, 0.012, "z", 10);
  }
  k2.box(M$1.hdr, uSt + 0.09, 0.14, 0.9435, 0.075, 0.2, 4e-3);
  k2.box(sgn > 0 ? schildA : schildB, uSt + 0.09, 0.175, 0.9413, 0.066, 0.06, 4e-4);
  k2.box(typWeiss, uSt + 0.09, 0.098, 0.9413, 0.066, 0.075, 4e-4);
  for (const v of [0.06, 0.225]) k2.schraube(uSt + 0.09, v, 0.9415, 4e-3);
  const schiene = (a, u0) => {
    const um = (u0 + uSt + 0.012) / 2, l = u0 - uSt - 0.012;
    k2.box(M$1.galv, um, 0.037, a + 2e-3, l, 0.046, 45e-4);
    k2.cyl(M$1.galv, um, 0.059, a, 62e-4, l, "x", 14);
    k2.cyl(M$1.galv, um, 0.0165, a, 45e-4, l, "x", 10);
    for (let u = u0 - 0.04; u > uSt + 0.05; u -= 0.22) k2.cyl(M$1.dark, u, 0.037, a - 4e-4, 5e-3, 6e-4);
  };
  schiene(0.915, 0.27);
  schiene(0.937, -0.23);
  k2.box(alu, 0.262, 0.037, 0.905, 0.02, 0.074, 0.012);
  for (const v of [0.063, 0.012]) k2.schraube(0.262, v, 0.899, 6e-3);
  k2.box(rolle, -0.215, 0.037, 0.931, 0.03, 0.05, 0.012);
  for (const v of [0.052, 0.022]) k2.schraube(-0.215, v, 0.925, 45e-4);
  k2.box(spritz, -0.1, 0.037, 0.9126, 0.046, 0.03, 4e-4);
  k2.box(M$1.galv, -0.7, 0.175, 0.944, 0.09, 0.016, 4e-3);
  k2.box(M$1.galv, -0.7, 0.175, 0.939, 0.034, 0.018, 8e-3);
  for (const u of [-0.712, -0.688]) k2.schraube(u, 0.175, 0.935, 32e-4);
  k2.box(M$1.red, -0.735, 0.175, 0.9415, 0.016, 0.012, 4e-4);
  k2.box(M$1.galv, 0.288, 0.137, 0.942, 0.034, 0.03, 3e-3);
  k2.schraube(0.297, 0.137, 0.9405, 45e-4);
  oese(kg, -0.275, sgn * 0.935);
  k2.box(M$1.galv, 0.07, 0.137, 0.9215, 0.02, 0.046, 22e-4);
  k2.box(M$1.galv, 0.07, 0.159, 0.935, 0.02, 22e-4, 0.027);
  k2.box(gelbzink, 0.128, 0.169, 0.916, 0.036, 3e-3, 0.06);
  k2.box(gelbzink, 0.19, 0.169, 0.916, 0.02, 3e-3, 0.06);
  k2.box(gelbzink, 0.163, 0.169, 0.8875, 0.034, 3e-3, 3e-3);
  k2.box(gelbzink, 0.163, 0.169, 0.9235, 0.034, 3e-3, 0.045);
  k2.box(M$1.hdr, 0.275, 0.1725, 0.943, 0.15, 0.035, 6e-3);
  for (const u of [0.235, 0.31]) k2.schraube(u, 0.18, 0.94, 58e-4);
  k2.box(M$1.galv, 0.274, 0.164, 0.8985, 0.146, 0.016, 3e-3);
  k2.cyl(M$1.galv, 0.267, 0.181, 0.8985, 4e-3, 0.02, "y", 10);
  for (const v of [0.1755, 0.1835]) k2.cyl(M$1.galv, 0.267, v, 0.8985, 68e-4, 42e-4, "y", 6);
  k2.box(M$1.galv, 0.3315, 0.1425, 0.8935, 0.031, 0.057, 7e-3);
  for (const v of [0.122, 0.135, 0.15, 0.163]) k2.box(M$1.dark, 0.3315, v, 0.8899, 0.014, 55e-4, 4e-4);
  k2.box(M$1.galv, 0.323, 0.168, 0.921, 0.014, 6e-3, 0.05);
  for (const d of [-4e-3, 4e-3]) k2.rohr(M$1.white, [[0.228 + d * 3, 0.172, 0.894], [0.235 + d * 3, 0.19, 0.903], [0.265, 0.197 + d, 0.918], [0.33, 0.199 + d, 0.932]], 22e-4);
  k2.rohr(M$1.blueCable, [[0.33, 0.199, 0.932], [0.38, 0.215, 0.938], [0.43, 0.2, 0.938], [0.47, 0.17, 0.934]], 45e-4);
  k2.box(M$1.hdr, 0.47, 0.13, 0.929, 0.08, 0.1, 0.034);
  k2.box(M$1.dark, 0.47, 0.13, 0.9118, 0.062, 0.082, 6e-4);
  for (const [u, v] of [[0.443, 0.164], [0.497, 0.096]]) k2.cyl(M$1.galv, u, v, 0.911, 4e-3, 16e-4, "z", 10);
  k2.box(M$1.hdr, 0.291, -DOOR_H / 2, 0.9175, 0.058, DOOR_H, 0.057);
  k2.box(M$1.hdr, 0.291, 0.02, 0.912, 0.1, 4e-3, 0.064);
  k2.box(M$1.hdr, -0.78, -DOOR_H / 2, 0.949, 0.042, DOOR_H, 2e-3);
  k2.rohr(erde, [[-0.73, 0.03, 0.944], [-0.77, -0.06, 0.945], [-0.782, -0.14, 0.946], [-0.782, -0.3, 0.947]], 28e-4);
  for (const u of [0.36, -0.85]) for (const v of [-0.55, -1.6]) {
    k2.box(M$1.galv, u, v, 0.948, 0.14, 0.045, 4e-3);
    k2.box(M$1.dark, u, v, 0.9458, 0.07, 0.012, 6e-4);
    k2.schraube(u + 0.02, v, 0.946, 9e-3);
  }
  k2.box(M$1.galv, -0.25, -DOOR_H - 0.2, 0.8905, DOOR_W + 0.1, 0.32, 3e-3);
  k2.box(M$1.galv, -0.25, -DOOR_H - 0.382, 0.908, DOOR_W + 0.1, 3e-3, 0.042).rotation.x = sgn * 0.75;
  for (const u of [-0.75, -0.42, -0.08, 0.25]) k2.schraube(u, -DOOR_H - 0.075, 0.889, 45e-4);
  verschmelzen(kg);
  for (const o of kg.children) if (o.material === M$1.hdrKopf) o.userData.immer = true;
  const feder2 = new THREE.Mesh(federForm(95e-4, 165, 16e-4), M$1.galv);
  feder2.position.set(-0.275, 0.137, sgn * 0.935);
  feder2.scale.x = 0.995;
  kg.add(feder2);
  const lock2 = new THREE.Group();
  lock2.position.set(CX - 0.25 - 0.2285, yh + 0.1595, sgn * 0.888);
  s.add(lock2);
  const c = rahmen$1(w, lock2, sgn, 0.888);
  c.box(rolle, 0, 0, 0.894, 0.055, 0.027, 4e-3);
  for (const u of [-0.0125, 55e-4]) c.box(messing, u, -8e-3, 0.8895, 6e-3, 0.01, 3e-3);
  c.box(rolle, 0, 0.0115, 0.886, 0.055, 4e-3, 0.012);
  for (const [u, v] of [[-0.021, 8e-3], [0.021, 8e-3], [-0.021, -8e-3], [0.021, -8e-3]]) {
    c.cyl(M$1.galv, u, v, 0.881, 36e-4, 2e-3);
    c.box(M$1.dark, u, v, 0.8798, 5e-3, 11e-4, 4e-4);
  }
  const haube = c.box(klar, 0, 0, 0.886, 0.057, 0.029, 0.012);
  haube.userData.noHit = haube.userData.einzeln = true;
  const dirt = c.box(std$1(5913884, 1), -3e-3, -9e-3, 0.8796, 0.032, 9e-3, 16e-4);
  dirt.userData.einzeln = true;
  verschmelzen(lock2);
  return { slow: slow.p, fast: fast.p, hebel, feder: feder2, lock: lock2, dirt };
}
function stillGruppe(g, beweglich) {
  const still2 = new THREE.Group();
  for (const o of [...g.children]) if (o !== beweglich) still2.add(o);
  g.add(still2);
  return still2;
}
function schwert(w, hg, sgn) {
  const UC = 0.117, H = 0.065, B0 = Math.acos(0.056 / (2 * H)), B1 = Math.acos(0.123 / (2 * H)), VW3 = [0.07, 0.19];
  const teil = () => {
    const g = new THREE.Group();
    hg.add(g);
    return { g, f: rahmen$1(w, g, sgn, 0.865) };
  };
  const fest = teil();
  fest.f.box(M$1.galv, UC, 0.13, 0.876, 0.036, 0.19, 2e-3);
  for (const v of VW3) {
    fest.f.cyl(M$1.galv, UC, v, 0.879, 48e-4, 0.01);
    fest.f.schraube(UC, v, 0.877, 4e-3);
  }
  for (const v of [0.045, 0.215]) fest.f.schraube(UC, v, 0.875, 45e-4);
  verschmelzen(fest.g);
  const UR = sgn > 0 ? 0.3 : 0.12, dvA = 0.338 - VW3[1], arm = teil(), schloss = teil();
  arm.f.box(M$1.galv, 0, 0, 0.868, 1, 0.022, 4e-3);
  schloss.f.box(M$1.galv, 0, 0.338, 0.86, 0.042, 0.022, 0.012);
  for (const u of [-0.012, 0.012]) schloss.f.schraube(u, 0.338, 0.854, 3e-3);
  schloss.f.cyl(M$1.dark, 0, 0.352, 0.8705, 0.012, 8e-3);
  schloss.f.schraube(0, 0.352, 0.8755, 4e-3);
  verschmelzen(schloss.g);
  const wippen = VW3.map((v) => {
    const t2 = teil();
    t2.g.position.set(-UC, v, 0);
    t2.f.box(M$1.dark, 0, 0, 0.878, 2 * H + 0.016, 0.014, 2e-3);
    for (const u of [-H, H]) t2.f.cyl(M$1.galv, u, 0, 0.879, 42e-4, 6e-3);
    verschmelzen(t2.g);
    return t2.g;
  });
  const schienen = [-1, 1].map((d) => {
    const t2 = teil();
    t2.f.box(alu, 0, 0, 0.876, 4e-3, 0.19, 0.012);
    t2.f.box(alu, -d * 7e-3, 0, 0.8705, 0.012, 0.19, 15e-4);
    for (const e of [-1, 1]) {
      const spitze = t2.f.box(alu, -d * 65e-4, e * 0.114, 0.876, 4e-3, 0.042, 0.012);
      spitze.rotation.z = -d * e * 0.33;
    }
    for (const v of [-0.06, 0.06]) t2.f.schraube(-d * 6e-3, v, 0.874, 35e-4);
    verschmelzen(t2.g);
    return t2.g;
  });
  const feder2 = new THREE.Mesh(federForm(42e-4, 34, 9e-4), M$1.galv);
  feder2.position.z = sgn * (0.877 - 0.865);
  hg.add(feder2);
  const setze2 = (r) => {
    const b = B0 + (B1 - B0) * r, c = H * Math.cos(b), dv = H * (Math.sin(b) - Math.sin(B0));
    schienen[0].position.set(-(UC - c), 0.125 - dv, 0);
    schienen[1].position.set(-(UC + c), 0.125 + dv, 0);
    for (const g of wippen) g.rotation.z = -b;
    const u = UR + 0.07 * (1 - r), du = u - UC;
    schloss.g.position.x = -u;
    arm.g.position.set(-(UC + du / 2), VW3[1] + dvA / 2, 0);
    arm.g.rotation.z = Math.atan2(dvA, -du);
    arm.g.scale.x = Math.hypot(du, dvA);
    const ax = -(UC - c * 0.7), ay = VW3[0] - H * Math.sin(b) * 0.7, bx = -(UC + c * 0.7), by = VW3[1] + H * Math.sin(b) * 0.7;
    feder2.position.x = ax;
    feder2.position.y = ay;
    feder2.rotation.z = Math.atan2(by - ay, bx - ax);
    feder2.scale.x = Math.hypot(bx - ax, by - ay);
  };
  setze2(0);
  hg.traverse((o) => {
    o.userData.noHit = true;
  });
  return setze2;
}
const SX0 = -1.05, SX1 = 0.97, SZ = 0.95, WALL = 0.2, TOP = floorY(N - 1) + 3.4;
const CX = -0.05;
const DOOR_W = 1, DOOR_H = 2.1;
const GB_X = 0.64, GB_Z = 0.27, GB_Y = TOP - 0.25;
const FEDERN = [[-0.042, -0.025], [-0.042, 0.025], [0, -0.05], [0, 0], [0, 0.05], [0.042, -0.025], [0.042, 0.025]];
const HK_Y = (floorY(0) + floorY(N - 1)) / 2 + 1;
const LTG = { yt: floorY(N - 1) + 2.55, yq: TOP - 0.6, xk: SX0 + 0.03, zd: SZ - 0.03, xd: 0.86, xs: 1.75, zk: SZ + WALL + 0.04 };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), EX = V3(1, 0, 0), EY = V3(0, 1, 0), EZ = V3(0, 0, 1);
const HK_X = SX0 + 0.035, HK_XF = CX - 0.5, HK_Z = 0.55;
const HK_FEST = [V3(LTG.xk, 2, 0.89), V3(HK_X, 1.97, 0.78), V3(HK_X, 2.1, 0.69), V3(HK_X, 3, 0.69), V3(HK_X, HK_Y - 0.03, 0.69), V3(HK_X, HK_Y + 0.12, 0.685), V3(HK_X, HK_Y + 0.19, 0.62), V3(HK_X, HK_Y + 0.13, 0.555), V3(HK_X, HK_Y, HK_Z)];
const HK_KORB = [V3(HK_XF, -0.46, HK_Z), V3(HK_XF, -0.385, HK_Z), V3(HK_XF + 0.035, -0.35, HK_Z), V3(HK_XF + 0.07, -0.385, HK_Z), V3(HK_XF + 0.07, -0.56, HK_Z), V3(-0.42, -0.612, 0.46), V3(-0.3, -0.612, 0.1), V3(-0.28, -0.612, -0.12), V3(0.18, -0.612, -0.5), V3(0.24, -0.575, -0.585), V3(0.25, -0.5, -0.6)];
function haengekabel$1(carY) {
  const yl = (HK_Y + carY - 0.5 - 9.7) / 2, V2 = (x, y) => V3(x, y, HK_Z), xm = (HK_X + HK_XF) / 2, r = xm - HK_X;
  return [
    V2(HK_X, HK_Y),
    V2(HK_X, yl + r + 0.15),
    V2(HK_X, yl + r),
    V2(xm - r * 0.707, yl + r * 0.293),
    V2(xm, yl),
    V2(xm + r * 0.707, yl + r * 0.293),
    V2(HK_XF, yl + r),
    V2(HK_XF, Math.min(yl + r + 0.15, (yl + r + carY - 0.46) / 2)),
    V2(HK_XF, carY - 0.46)
  ];
}
function flachkabel(pts, n, breite) {
  const c = new THREE.CatmullRomCurve3(pts), pos = [], P = [];
  for (let i = 0; i <= n; i++) {
    const p = c.getPoint(i / n), T2 = c.getTangent(i / n), b = breite(i / n).clone().addScaledVector(T2, -breite(i / n).dot(T2)).normalize(), d = T2.cross(b).multiplyScalar(4e-3);
    b.multiplyScalar(0.025);
    P.push([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => p.clone().addScaledVector(b, u).addScaledVector(d, v)));
  }
  for (let i = 0; i < n; i++) for (let k2 = 0; k2 < 4; k2++) {
    const a = P[i][k2], b = P[i][(k2 + 1) % 4], e = P[i + 1][k2], f2 = P[i + 1][(k2 + 1) % 4];
    for (const q of [a, b, f2, a, f2, e]) pos.push(q.x, q.y, q.z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  g.computeVertexNormals();
  return g;
}
const ROPE_L = CX - 0.66, ROPE_R = 0.59, CAR_PR = 0.1, CAR_RZ = -0.22;
const SHEAVE_R = 0.12, SH_Y = TOP - 0.3, SH_X = ROPE_R + SHEAVE_R, CW_X = 0.78, CW_PR = 0.12, CW_PY = 2.93, CW_PZ = 0;
const FIX_Y = TOP - 0.69, FIX_Z = 0.105;
const RZ$1 = (k2) => CAR_RZ + 0.03 - 0.01 * k2, XC = (k2) => CW_X - 0.03 + 0.01 * k2;
class Bogen extends THREE.Curve {
  constructor(c, u, v, r, a0, a1) {
    super();
    __publicField(this, "c");
    __publicField(this, "u");
    __publicField(this, "v");
    __publicField(this, "r");
    __publicField(this, "a0");
    __publicField(this, "a1");
    this.c = c;
    this.u = u;
    this.v = v;
    this.r = r;
    this.a0 = a0;
    this.a1 = a1;
  }
  getPoint(t2, o = new THREE.Vector3()) {
    const a = this.a0 + (this.a1 - this.a0) * t2;
    return o.copy(this.c).addScaledVector(this.u, this.r * Math.cos(a)).addScaledVector(this.v, this.r * Math.sin(a));
  }
}
const _a$2 = V3(0, 0, 0), _b$1 = V3(0, 0, 0), _d = V3(0, 0, 0), _s = V3(1, 1, 1), _q = new THREE.Quaternion(), _m = new THREE.Matrix4();
const seilTube = (c, n) => new THREE.TubeGeometry(c, n, 35e-4, 6, false);
function verschmelzen(g) {
  const b = /* @__PURE__ */ new Map();
  g.updateMatrixWorld(true);
  const inv = g.matrixWorld.clone().invert(), alt = [];
  g.traverse((o) => {
    const m = o;
    if (!m.isMesh || m.userData.einzeln) return;
    const mat = m.material;
    if (!b.has(mat)) b.set(mat, []);
    const gg = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    gg.clearGroups();
    b.get(mat).push(gg.applyMatrix4(inv.clone().multiply(m.matrixWorld)));
    alt.push(m);
  });
  for (const m of alt) m.removeFromParent();
  for (const [mat, gs] of b) g.add(new THREE.Mesh(mergeGeometries(gs), mat));
}
function canvas$1(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"));
  const t2 = new THREE.CanvasTexture(c);
  t2.colorSpace = THREE.SRGBColorSpace;
  t2.anisotropy = 4;
  return t2;
}
function aufkleberTex() {
  return canvas$1(512, 320, (g) => {
    g.fillStyle = "#ffd21a";
    g.fillRect(0, 0, 512, 320);
    g.strokeStyle = "#111111";
    g.lineWidth = 12;
    g.strokeRect(20, 20, 472, 280);
    g.fillStyle = "#111111";
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (const [t2, y] of [["AUFZUG", 118], ["AUSSER BETRIEB", 212]]) {
      let px2 = 100;
      do
        g.font = `bold ${px2--}px Arial, sans-serif`;
      while (g.measureText(t2).width > 420);
      g.fillText(t2, 256, y);
    }
  });
}
const gnGe = () => new THREE.MeshStandardMaterial({ roughness: 0.55, map: canvas$1(4, 8, (g) => {
  g.fillStyle = "#3a9a3a";
  g.fillRect(0, 0, 4, 8);
  g.fillStyle = "#f0d01e";
  g.fillRect(0, 0, 4, 3);
}) });
function textTex(lines, w, h, bg, fg, font = 28, align = "left") {
  return canvas$1(w, h, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = fg;
    g.font = `bold ${font}px Arial, sans-serif`;
    g.textAlign = align;
    g.textBaseline = "middle";
    const widest = Math.max(...lines.map((l) => g.measureText(l).width));
    if (widest > w - 16) g.font = `bold ${Math.floor(font * (w - 16) / widest)}px Arial, sans-serif`;
    const lh = h / lines.length;
    lines.forEach((l, i) => g.fillText(l, align === "center" ? w / 2 : 8, lh * (i + 0.5)));
  });
}
const rnd = Math.random;
function nahtlos(S2, x, y, r, f2) {
  for (const dx of [-S2, 0, S2]) for (const dy of [-S2, 0, S2]) if (x + dx > -r && x + dx < S2 + r && y + dy > -r && y + dy < S2 + r) f2(x + dx, y + dy);
}
function fleck(g, x, y, r, rgb, a) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`);
  gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function korn(g, S2, amt) {
  const d = g.getImageData(0, 0, S2, S2), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const n = (rnd() - 0.5) * amt;
    p[i] += n;
    p[i + 1] += n;
    p[i + 2] += n;
  }
  g.putImageData(d, 0, 0);
}
const concreteT = canvas$1(1024, 1024, (g) => {
  const S2 = 1024;
  g.fillStyle = "#8e8c87";
  g.fillRect(0, 0, S2, S2);
  for (let i = 0; i < 420; i++) {
    const x = rnd() * S2, y = rnd() * S2, r = 20 + rnd() * 170, rgb = rnd() < 0.5 ? "62,60,56" : "180,178,170", a = 0.04 + rnd() * 0.07;
    nahtlos(S2, x, y, r, (x2, y2) => fleck(g, x2, y2, r, rgb, a));
  }
  for (let i = 0; i < 16; i++) {
    const x = rnd() * S2, y = rnd() * S2, h = 150 + rnd() * 450, w = 3 + rnd() * 9;
    nahtlos(S2, x, y, h, (x2, y2) => {
      const gr = g.createLinearGradient(0, y2, 0, y2 + h);
      gr.addColorStop(0, "rgba(48,46,42,0.12)");
      gr.addColorStop(1, "rgba(48,46,42,0)");
      g.fillStyle = gr;
      g.fillRect(x2, y2, w, h);
    });
  }
  korn(g, S2, 26);
  for (let i = 0; i < 260; i++) {
    const x = rnd() * S2, y = rnd() * S2, r = 0.8 + rnd() ** 3 * 4;
    nahtlos(S2, x, y, r + 1, (x2, y2) => {
      g.fillStyle = "rgba(34,33,31,0.6)";
      g.beginPath();
      g.arc(x2, y2, r, 0, 7);
      g.fill();
    });
  }
  g.fillStyle = "rgba(58,56,52,0.3)";
  g.fillRect(0, 0, S2, 2);
  g.fillRect(0, 0, 2, S2);
  g.fillRect(S2 / 2 - 1, 0, 2, S2);
  for (const x of [128, 384, 640, 896]) for (const y of [256, 768]) {
    g.strokeStyle = "rgba(175,172,164,0.45)";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(x, y, 9, 0, 7);
    g.stroke();
    g.fillStyle = "rgba(40,39,36,0.75)";
    g.beginPath();
    g.arc(x, y, 5, 0, 7);
    g.fill();
  }
});
const steelT = canvas$1(512, 512, (g) => {
  g.fillStyle = "#c9cbcd";
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5e3; i++) {
    const v = rnd() < 0.5 ? 110 : 245, a = rnd() * 0.18, h = 30 + rnd() * 200;
    nahtlos(512, rnd() * 512, rnd() * 512, h, (x, y) => {
      g.fillStyle = `rgba(${v},${v},${v},${a})`;
      g.fillRect(x, y, 0.7, h);
    });
  }
});
const tileT = canvas$1(1024, 1024, (g) => {
  const S2 = 1024, T2 = 256;
  for (let ty = 0; ty < 4; ty++) for (let tx2 = 0; tx2 < 4; tx2++) {
    const k2 = (rnd() - 0.5) * 14;
    g.fillStyle = `rgb(${217 + k2},${205 + k2},${181 + k2 * 0.8})`;
    g.fillRect(tx2 * T2, ty * T2, T2, T2);
    g.save();
    g.beginPath();
    g.rect(tx2 * T2, ty * T2, T2, T2);
    g.clip();
    for (let i = 0; i < 25; i++) fleck(g, tx2 * T2 + rnd() * T2, ty * T2 + rnd() * T2, 10 + rnd() * 50, rnd() < 0.5 ? "150,130,100" : "242,234,216", 0.1);
    g.restore();
  }
  korn(g, S2, 12);
  g.fillStyle = "#b3a68d";
  for (let i = 0; i <= 4; i++) {
    g.fillRect(i * T2 - 2, 0, 4, S2);
    g.fillRect(0, i * T2 - 2, S2, 4);
  }
});
const plasterT = canvas$1(512, 512, (g) => {
  const S2 = 512;
  g.fillStyle = "#eeece6";
  g.fillRect(0, 0, S2, S2);
  for (let i = 0; i < 160; i++) {
    const x = rnd() * S2, y = rnd() * S2, r = 15 + rnd() * 70, rgb = rnd() < 0.5 ? "190,186,176" : "255,255,252";
    nahtlos(S2, x, y, r, (x2, y2) => fleck(g, x2, y2, r, rgb, 0.08));
  }
  korn(g, S2, 10);
});
const deckeT = canvas$1(1024, 1024, (g) => {
  const S2 = 1024, T2 = 256;
  for (let ty = 0; ty < 4; ty++) for (let tx2 = 0; tx2 < 4; tx2++) {
    const k2 = (rnd() - 0.5) * 6;
    g.fillStyle = `rgb(${236 + k2},${235 + k2},${230 + k2})`;
    g.fillRect(tx2 * T2, ty * T2, T2, T2);
    g.fillStyle = "rgba(120,118,112,0.35)";
    for (let i = 0; i < 260; i++) g.fillRect(tx2 * T2 + 8 + rnd() * (T2 - 16), ty * T2 + 8 + rnd() * (T2 - 16), 1.6, 1.6);
  }
  korn(g, S2, 8);
  for (let i = 0; i <= 4; i++) {
    g.fillStyle = "#9a9890";
    g.fillRect(i * T2 - 6, 0, 12, S2);
    g.fillRect(0, i * T2 - 6, S2, 12);
    g.fillStyle = "#f7f7f4";
    g.fillRect(i * T2 - 4, 0, 8, S2);
    g.fillRect(0, i * T2 - 4, S2, 8);
  }
});
const granitT = canvas$1(512, 512, (g) => {
  g.fillStyle = "#34363a";
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9e3; i++) {
    const v = rnd() < 0.3 ? 150 + rnd() * 80 : 20 + rnd() * 40;
    g.fillStyle = `rgba(${v},${v},${v + 4},${0.4 + rnd() * 0.5})`;
    const x = rnd() * 512, y = rnd() * 512, r = 0.5 + rnd() * 1.8;
    nahtlos(512, x, y, r, (x2, y2) => g.fillRect(x2, y2, r, r));
  }
});
for (const t2 of [concreteT, steelT, tileT, plasterT, deckeT, granitT]) t2.wrapS = t2.wrapT = THREE.RepeatWrapping;
const M$1 = {
  concrete: Object.assign(new THREE.MeshStandardMaterial({ map: concreteT, roughness: 0.95 }), { userData: { tile: 2.4 } }),
  plaster: Object.assign(new THREE.MeshStandardMaterial({ map: plasterT, roughness: 0.9 }), { userData: { tile: 1.6 } }),
  granit: Object.assign(new THREE.MeshStandardMaterial({ map: granitT, roughness: 0.25, metalness: 0.1 }), { userData: { tile: 0.8 } }),
  decke: Object.assign(new THREE.MeshStandardMaterial({ map: deckeT, roughness: 0.95, emissive: 2763304, emissiveMap: deckeT }), { userData: { tile: 2.5 } }),
  // leicht selbst hell: die eine Flurlampe hängt fast an der Decke
  tile: Object.assign(new THREE.MeshStandardMaterial({ map: tileT, roughness: 0.35 }), { userData: { tile: 2.4 } }),
  leibung: new THREE.MeshStandardMaterial({ map: steelT, color: 15000802, emissive: 3815992, roughness: 0.45, metalness: 0.35 }),
  // Leibung: matter, sonst wirkt sie im Schatten wie ein schwarzer Spalt
  steel: Object.assign(new THREE.MeshStandardMaterial({ map: steelT, color: 16777215, roughness: 0.3, metalness: 0.85 }), { userData: { tile: 0.6 } }),
  ral7032: new THREE.MeshStandardMaterial({ color: 11907233, roughness: 0.6 }),
  blue: new THREE.MeshStandardMaterial({ color: 2051724, roughness: 0.5 }),
  teal: new THREE.MeshStandardMaterial({ color: 2787983, roughness: 0.45 }),
  yellow: new THREE.MeshStandardMaterial({ color: 15909376, roughness: 0.5 }),
  red: new THREE.MeshStandardMaterial({ color: 11740702, roughness: 0.55 }),
  galv: new THREE.MeshStandardMaterial({ color: 11120048, roughness: 0.45, metalness: 0.8 }),
  rail: new THREE.MeshStandardMaterial({ color: 2829099, roughness: 0.4, metalness: 0.6 }),
  railBlank: new THREE.MeshStandardMaterial({ color: 6974832, roughness: 0.22, metalness: 0.95 }),
  // gezogene, geölte Führungsfläche
  hdr: new THREE.MeshStandardMaterial({ color: 13026749, roughness: 0.55 }),
  // Türkämpfer RAL 7035
  riemen: new THREE.MeshStandardMaterial({ color: 2763306, roughness: 0.8, map: canvas$1(16, 4, (g) => {
    g.fillStyle = "#888";
    g.fillRect(0, 0, 16, 4);
    g.fillStyle = "#222";
    g.fillRect(0, 0, 10, 4);
  }) }),
  kette: new THREE.MeshStandardMaterial({ color: 3815994, roughness: 0.7, map: canvas$1(16, 4, (g) => {
    g.fillStyle = "#bbb";
    g.fillRect(0, 0, 16, 4);
    g.fillStyle = "#333";
    g.fillRect(1, 0, 13, 4);
  }) }),
  motorAlu: new THREE.MeshStandardMaterial({ color: 13159116, roughness: 0.35, metalness: 0.85 }),
  brass: new THREE.MeshStandardMaterial({ color: 13214283, metalness: 0.8, roughness: 0.35 }),
  hdrKopf: new THREE.MeshStandardMaterial({ color: 13026749, roughness: 0.55 }),
  feder: new THREE.MeshStandardMaterial({ map: canvas$1(8, 64, (g) => {
    g.fillStyle = "#9a9c9e";
    g.fillRect(0, 0, 8, 64);
    g.fillStyle = "#4a4c4e";
    for (let y = 0; y < 64; y += 4) g.fillRect(0, y, 8, 1.5);
  }), roughness: 0.4, metalness: 0.7 }),
  white: new THREE.MeshStandardMaterial({ color: 15856108, roughness: 0.7 }),
  blueCable: new THREE.MeshStandardMaterial({ color: 3108816, roughness: 0.6 }),
  dark: new THREE.MeshStandardMaterial({ color: 3816512, roughness: 0.7 }),
  black: new THREE.MeshStandardMaterial({ color: 1381653, roughness: 0.6 }),
  kanal: new THREE.MeshStandardMaterial({ color: 9343380, roughness: 0.6 }),
  // Kabelkanäle im Schacht
  puffer: new THREE.MeshStandardMaterial({ color: 15128972, roughness: 0.55 }),
  // blassgelber Kunststoff, auch die Ölschwämme
  grey: new THREE.MeshStandardMaterial({ color: 14211284, roughness: 0.6 }),
  bordeaux: new THREE.MeshStandardMaterial({ color: 5902368, roughness: 0.4 }),
  green: new THREE.MeshStandardMaterial({ color: 3116858, roughness: 0.5 }),
  pcb: new THREE.MeshStandardMaterial({ color: 2060090, roughness: 0.5 }),
  rope: new THREE.MeshStandardMaterial({ color: 5592405, roughness: 0.5, metalness: 0.7 }),
  led: new THREE.MeshStandardMaterial({ color: 16777215, emissive: 16774368, emissiveIntensity: 2 })
};
for (const [m, n] of [[M$1.riemen, 280], [M$1.kette, 30]]) {
  m.map.wrapS = THREE.RepeatWrapping;
  m.map.repeat.set(n, 1);
}
M$1.hdrKopf.userData.keinSchatten = true;
M$1.feder.map.wrapS = M$1.feder.map.wrapT = THREE.RepeatWrapping;
M$1.feder.map.repeat.set(1, 7);
const VN = `float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + 1.0), f.x), f.y); }
`;
function wolken(m, f2, a) {
  m.onBeforeCompile = (sh, r) => {
    THREE.Material.prototype.onBeforeCompile.call(m, sh, r);
    sh.fragmentShader = sh.fragmentShader.replace("void main() {", VN + "void main() {").replace(
      "#include <map_fragment>",
      `#include <map_fragment>
	{ vec2 q = vMapUv * ${f2.toFixed(2)}; diffuseColor.rgb *= ${(1 - a).toFixed(3)} + ${(2 * a).toFixed(3)} * (0.65 * vn2(q) + 0.35 * vn2(q * 2.7 + 5.1)); }`
    );
  };
  m.customProgramCacheKey = () => `wolken${f2}/${a}`;
}
wolken(M$1.concrete, 1.7, 0.13);
wolken(M$1.tile, 0.9, 0.05);
wolken(M$1.plaster, 1.2, 0.04);
function scaleUV(geo, x, y, z, tile) {
  const uv = geo.attributes.uv, p = geo.attributes.position;
  for (let i = 0; i < 24; i++) {
    const f2 = i >> 2;
    uv.setXY(i, (f2 < 2 ? p.getZ(i) + z : p.getX(i) + x) / tile, (f2 === 2 || f2 === 3 ? p.getZ(i) + z : p.getY(i) + y) / tile);
  }
}
class World {
  // Hand an einer Reihenklemme (main.ts: Adern abziehen und umstecken)
  constructor(sim2, act) {
    __publicField(this, "scene", new THREE.Scene());
    __publicField(this, "colliders", []);
    __publicField(this, "car", new THREE.Group());
    __publicField(this, "cw", new THREE.Group());
    __publicField(this, "landing", []);
    __publicField(this, "schwerter", {});
    __publicField(this, "carDoors");
    __publicField(this, "messKlemmen", []);
    // Klemmen mit Messpunkt im Sicherheitskreis (Klemme, Messpunkt)
    __publicField(this, "gliedObj", {});
    __publicField(this, "korb");
    // Inspektionskasten A20 (Deckel, Adern für die Brille)
    __publicField(this, "schachtLicht", M$1.led.clone());
    // E72, schaltet mit K72
    __publicField(this, "schachtLampen", []);
    __publicField(this, "hemi", new THREE.HemisphereLight(15790335, 4210752, 0.35));
    // Grundhelligkeit; im Schacht bei Schachtlicht AUS fast dunkel (licht.ts)
    __publicField(this, "lampe", new THREE.SpotLight(16774888, 0, 14, 0.45, 0.7, 1.2));
    // Taschenlampe (G), hängt an der Kamera
    __publicField(this, "fst");
    __publicField(this, "fstCanvas");
    __publicField(this, "fstTex");
    __publicField(this, "fstDrawn", -1);
    __publicField(this, "indicators", []);
    __publicField(this, "s77Head");
    __publicField(this, "roofStopHead");
    __publicField(this, "inspHandle");
    __publicField(this, "seile", []);
    // gerade Seilstücke: je Strang (siehe update) ein Satz, damit seine Textur eigens läuft
    __publicField(this, "dirt", []);
    __publicField(this, "stones", []);
    /** Türstopper je Etage und Platz: der Gummiklotz und der gelbe Platz, der leuchtet, solange man ihn in der Hand hat */
    __publicField(this, "stopperObj", []);
    __publicField(this, "stopperZeigen", false);
    // main.ts: Türstopper in der Hand
    __publicField(this, "aufkleberObj", []);
    __publicField(this, "stopperGummi", new THREE.MeshStandardMaterial({ color: 4145476, roughness: 0.95 }));
    __publicField(this, "stopperSchrift", new THREE.MeshStandardMaterial({ roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, map: canvas$1(512, 128, (g) => {
      g.fillStyle = "#3f4144";
      g.fillRect(0, 0, 512, 128);
      g.fillStyle = "#d2d4d6";
      g.font = "bold 78px Arial, sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("TÜRSTOPPER", 256, 68);
    }) }));
    __publicField(this, "aufkleberMat", new THREE.MeshStandardMaterial({ map: aufkleberTex(), roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    __publicField(this, "platzMat", new THREE.MeshBasicMaterial({ color: 16765466, transparent: true, opacity: 0.45, depthWrite: false }));
    __publicField(this, "lgDirt", {});
    __publicField(this, "lgLeds", []);
    __publicField(this, "tuerAnim", {});
    __publicField(this, "rollen", []);
    __publicField(this, "carSpots", []);
    __publicField(this, "carLamp");
    __publicField(this, "tasten", []);
    // Leuchttaster: leuchten, solange an() oder 0,4 s nach dem Drücken
    __publicField(this, "notruf", {
      halt: null,
      phase: "aus",
      versuch: 0,
      gelb: null,
      gruen: null
    });
    __publicField(this, "nrtUpdate", (_t2) => {
    });
    __publicField(this, "spannArm");
    // Spanngewicht: Hebel mit Rolle, Haube und Gewicht, Ursprung im Drehpunkt (mechanik.ts schwenkt ihn)
    __publicField(this, "cabinetDoor");
    __publicField(this, "cabUpdate");
    __publicField(this, "pitTerminals", []);
    __publicField(this, "mech");
    __publicField(this, "tAlt", 0);
    __publicField(this, "hk", new THREE.Mesh(new THREE.BufferGeometry(), M$1.black));
    __publicField(this, "hkY", NaN);
    __publicField(this, "brille", false);
    // Techniker-Brille auf (main.ts setzt es)
    /** Ankerpunkte für die Stromwege der Brille (Schlüssel = Betriebsmittelkennzeichen ohne „-“) */
    __publicField(this, "anker", /* @__PURE__ */ new Map());
    /** Schrank: Adern je Netz (lokale Polygonzüge, auch für die Brille) und Weg der Feldleitung aus dem Dach */
    __publicField(this, "schrank");
    // neu: Adern nach Abziehen/Umstecken neu zeichnen; tot: Klemmen ohne Spannung (abgetrennt)
    __publicField(this, "klemmeUse");
    __publicField(this, "dreh", new THREE.Quaternion());
    this.sim = sim2;
    this.act = act;
    this.scene.background = new THREE.Color(1118740);
    this.scene.add(this.hemi, this.lampe, this.lampe.target);
    this.buildShaft();
    this.buildFloors();
    this.buildCar();
    this.scene.add(this.hk);
    this.hk.userData.noHit = true;
    this.hk.raycast = () => {
    };
    this.buildLeitung();
    this.buildCounterweight();
    this.buildMachine();
    this.buildPit();
    this.mech = buildMechanik(this, { GB_X, GB_Y, GB_Z, TOP, ROPE_L, CW_X, FIX_Y, FIX_Z, CAR_Z: CAR_RZ, x0: CX - 0.625, x1: CX + 0.625, CX });
    this.fst = new Fst(sim2);
    const cab = buildCabinet(this, 1.75, floorY(5), SZ + WALL + 0.115);
    this.fstCanvas = cab.fstCanvas;
    this.fstTex = cab.fstTex;
    this.cabUpdate = cab.update;
    this.buildReport();
    this.scene.updateMatrixWorld(true);
    for (const c of this.colliders) if (!c.dynamic) c.box.setFromObject(c.obj);
  }
  /** Notruftaster gedrückt halten: Kabine 5 s (Aufkleber), Dach und Grube 3 s (Verzögerung der Sprechstelle). Ausgelöst wird in update */
  notrufHalt(von) {
    const sek = von === "kabine" ? 5 : 3;
    return (d) => {
      const n = this.notruf;
      if (d) {
        n.halt = { von, t0: performance.now(), aus: false };
        this.act.toast(`Notruf: ${sek} Sekunden gedrückt halten …`);
        piep();
      } else {
        if (n.halt && !n.halt.aus) this.act.toast(`Zu kurz gedrückt: Notruf nicht ausgelöst. ${sek} Sekunden halten.`);
        n.halt = null;
      }
    };
  }
  // ---------- Hilfen ----------
  box(parent, mat, x, y, z, w, h, d, solid = false, dynamic = false) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const tile = mat.userData.tile;
    if (tile) scaleUV(geo, x, y, z, tile);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    if (solid) this.colliders.push({ obj: m, box: new THREE.Box3(), dynamic, car: parent === this.car });
    return m;
  }
  cyl(parent, mat, x, y, z, r, h, axis = "y", seg2 = 20) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg2), mat);
    m.position.set(x, y, z);
    if (axis === "x") m.rotation.z = Math.PI / 2;
    if (axis === "z") m.rotation.x = Math.PI / 2;
    parent.add(m);
    return m;
  }
  label(parent, lines, x, y, z, w, h, ry = 0, bg = "#ffffff", fg = "#111111", font = 28) {
    const px2 = 256 * w / h;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: textTex(lines, Math.max(64, Math.round(px2)), 256, bg, fg, font * 256 / 64 / Math.max(1, lines.length) * 0.9), roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    parent.add(m);
    return m;
  }
  hit(obj, h) {
    obj.traverse((o) => {
      o.userData.hit = h;
    });
    return obj;
  }
  ankern(key2, obj, zone2 = "schacht") {
    var _a3;
    let a = this.anker.get(key2);
    if (!a) this.anker.set(key2, a = []);
    a.push({ obj, zone: zone2 });
    (_a3 = obj.userData).anker ?? (_a3.anker = key2);
    return obj;
  }
  /** gerades Stück von Seil k im Strang von a nach b; die Drehung um die Achse versetzt die Marken von Seil zu Seil. Gibt die Länge zurück */
  seil(strang, k2, ax, ay, az, bx, by, bz) {
    _a$2.set(ax, ay, az);
    _b$1.set(bx, by, bz);
    _d.subVectors(_b$1, _a$2);
    const l = Math.max(1e-3, _d.length());
    _q.setFromUnitVectors(EY, _d.divideScalar(l)).multiply(this.dreh.setFromAxisAngle(EY, k2 * 2.4));
    _m.compose(_a$2.add(_b$1).multiplyScalar(0.5), _q, _s.set(1, l, 1));
    this.seile[strang].setMatrixAt(k2, _m);
    return l;
  }
  punkt(parent, x, y, z) {
    const o = new THREE.Object3D();
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  /** Leuchttaster: Edelstahlrand und Druckfläche mit Schrift, Leuchtring und Schrift glühen, solange an() (Ruf gespeichert)
   *  und kurz nach jedem Drücken. ry dreht die Vorderseite (lokal +z) zum Raum. */
  taste(parent, x, y, z, ry, r, text2, an, hit, farbe2 = 14211804) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    parent.add(g);
    this.cyl(g, M$1.steel, 0, 0, 2e-3, r + 4e-3, 4e-3, "z", 28);
    this.cyl(g, new THREE.MeshStandardMaterial({ color: farbe2, metalness: 0.5, roughness: 0.35 }), 0, 0, 5e-3, r, 6e-3, "z", 28);
    const bild2 = (glut) => canvas$1(128, 128, (q) => {
      q.fillStyle = glut ? "#000" : "#" + farbe2.toString(16).padStart(6, "0");
      q.fillRect(0, 0, 128, 128);
      q.strokeStyle = glut ? "#fff" : "rgba(0,0,0,0.3)";
      q.lineWidth = 14;
      q.beginPath();
      q.arc(64, 64, 54, 0, 7);
      q.stroke();
      if (glut) return;
      q.fillStyle = "#1a1a1a";
      q.textAlign = "center";
      q.textBaseline = "middle";
      if (text2 === "Glocke") {
        q.beginPath();
        q.moveTo(36, 86);
        q.quadraticCurveTo(44, 78, 44, 56);
        q.quadraticCurveTo(46, 30, 64, 30);
        q.quadraticCurveTo(82, 30, 84, 56);
        q.quadraticCurveTo(84, 78, 92, 86);
        q.closePath();
        q.fill();
        q.beginPath();
        q.arc(64, 92, 8, 0, 7);
        q.fill();
      } else {
        q.font = `bold ${text2.length > 1 ? 44 : 64}px Arial`;
        q.fillText(text2, 64, 68);
      }
    });
    const mat = new THREE.MeshStandardMaterial({ map: bild2(false), emissiveMap: bild2(true), emissive: farbe2 === 14211804 ? 16742928 : 16724e3, emissiveIntensity: 0, metalness: 0.3, roughness: 0.4 });
    const face = new THREE.Mesh(new THREE.CircleGeometry(r, 28), mat);
    face.position.z = 9e-3;
    g.add(face);
    const tt = { mat, an, t: -1e9, farbe: farbe2 };
    this.tasten.push(tt);
    const h = { ...hit };
    if (hit.use) h.use = () => {
      tt.t = performance.now();
      hit.use();
    };
    if (hit.hold) h.hold = (d) => {
      if (d) tt.t = performance.now();
      hit.hold(d);
    };
    this.hit(g, h);
    return g;
  }
  /** lustiges Werbeplakat im Edelstahlrahmen (Kabinenwand), ry dreht die Vorderseite (lokal +z) zum Raum */
  plakat(parent, x, y, z, ry, art) {
    const W = 0.4, H = 0.56;
    const tex2 = canvas$1(400, 560, (g22) => {
      const zeilen2 = (t2, y0, px2, farbe2, lh = px2 * 1.2) => {
        g22.fillStyle = farbe2;
        g22.font = `bold ${px2}px Arial`;
        g22.textAlign = "center";
        t2.forEach((s, i) => g22.fillText(s, 200, y0 + i * lh));
      };
      if (art === "pizza") {
        g22.fillStyle = "#c8261e";
        g22.fillRect(0, 0, 400, 560);
        g22.fillStyle = "#f6e7c8";
        g22.fillRect(16, 16, 368, 528);
        zeilen2(["ALHAMDAN", "PIZZA"], 70, 44, "#c8261e", 46);
        g22.fillStyle = "#e0a040";
        g22.beginPath();
        g22.arc(200, 245, 92, 0, 7);
        g22.fill();
        g22.fillStyle = "#d23a22";
        g22.beginPath();
        g22.arc(200, 245, 80, 0, 7);
        g22.fill();
        g22.fillStyle = "#f2d36a";
        for (let i = 0; i < 9; i++) {
          g22.beginPath();
          g22.arc(200 + Math.cos(i * 2.4) * 52 * (i % 3 / 3 + 0.4), 245 + Math.sin(i * 2.4) * 52 * (i % 3 / 3 + 0.4), 10, 0, 7);
          g22.fill();
        }
        g22.fillStyle = "#8a1a10";
        for (let i = 0; i < 7; i++) {
          g22.beginPath();
          g22.arc(200 + Math.cos(i * 0.9) * 45, 245 + Math.sin(i * 0.9) * 45, 9, 0, 7);
          g22.fill();
        }
        g22.strokeStyle = "#f6e7c8";
        g22.lineWidth = 5;
        g22.beginPath();
        g22.moveTo(200, 245);
        g22.lineTo(292, 245);
        g22.stroke();
        g22.beginPath();
        g22.moveTo(200, 245);
        g22.lineTo(265, 180);
        g22.stroke();
        zeilen2(["Wir liefern in jede Etage.", "Sogar nach oben."], 378, 25, "#222", 32);
        zeilen2(["Beim Hochfahren bestellt,", "beim Runterfahren gegessen."], 448, 19, "#555", 25);
        zeilen2(["* Lieferung nicht in den Schacht."], 525, 14, "#999");
      } else {
        const gr = g22.createLinearGradient(0, 0, 0, 560);
        gr.addColorStop(0, "#1d5fa8");
        gr.addColorStop(1, "#0b2a50");
        g22.fillStyle = gr;
        g22.fillRect(0, 0, 400, 560);
        zeilen2(["ALHAMDAN", "FITNESS"], 64, 42, "#f2a900", 44);
        g22.strokeStyle = "#fff";
        g22.lineWidth = 12;
        g22.lineCap = "round";
        g22.beginPath();
        g22.arc(200, 175, 26, 0, 7);
        g22.stroke();
        g22.beginPath();
        g22.moveTo(200, 203);
        g22.lineTo(195, 280);
        g22.lineTo(255, 285);
        g22.lineTo(262, 340);
        g22.moveTo(198, 230);
        g22.lineTo(150, 262);
        g22.moveTo(198, 230);
        g22.lineTo(240, 250);
        g22.stroke();
        g22.strokeStyle = "#f2a900";
        g22.lineWidth = 10;
        g22.beginPath();
        g22.moveTo(140, 300);
        g22.lineTo(140, 340);
        g22.moveTo(140, 300);
        g22.lineTo(130, 300);
        g22.stroke();
        g22.fillStyle = "#9aa";
        g22.fillRect(70, 345, 90, 8);
        g22.fillRect(62, 332, 14, 34);
        g22.fillRect(154, 332, 14, 34);
        zeilen2(["Treppensteigen?", "Haben wir abgeschafft."], 405, 27, "#fff", 34);
        zeilen2(["Jetzt 1 Monat Aufzugfahren gratis!"], 480, 19, "#f2a900");
        zeilen2(["* Muskeln nicht im Preis inbegriffen."], 525, 14, "#8fb0d8");
      }
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: tex2, roughness: 0.3 }));
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    parent.add(g);
    m.position.z = 2e-3;
    g.add(m);
    for (const [dx, dy, w, h] of [[0, H / 2 + 6e-3, W + 0.024, 0.012], [0, -H / 2 - 6e-3, W + 0.024, 0.012], [W / 2 + 6e-3, 0, 0.012, H], [-W / 2 - 6e-3, 0, 0.012, H]]) this.box(g, M$1.steel, dx, dy, 3e-3, w, h, 6e-3);
    this.hit(g, { label: art === "pizza" ? "Werbung: Alhamdan Pizza" : "Werbung: Alhamdan Fitness", info: () => ({ titel: "Werbeplakat", zustand: art === "pizza" ? "Pizza in jede Etage" : "Treppensteigen abgeschafft", zweck: "Nur Werbung. Hat mit der Technik nichts zu tun." }) });
  }
  // ---------- Schacht ----------
  buildShaft() {
    const s = this.scene;
    const xw0 = SX0 - WALL, xw1 = SX1 + WALL;
    this.box(s, M$1.concrete, (SX0 + SX1) / 2, -0.1, 0, SX1 - SX0 + 0.4, 0.2, 2 * SZ + 0.4, true);
    this.box(s, M$1.concrete, (SX0 + SX1) / 2, TOP + 0.15, 0, SX1 - SX0 + 0.4, 0.3, 2 * SZ + 0.4, true);
    this.box(s, M$1.concrete, xw0 + WALL / 2, TOP / 2, 0, WALL, TOP, 2 * SZ + 2 * WALL, true);
    this.box(s, M$1.concrete, xw1 - WALL / 2, TOP / 2, 0, WALL, TOP, 2 * SZ + 2 * WALL, true);
    for (const sgn of [1, -1]) {
      const side = sgn > 0 ? "A" : "B";
      const z = sgn * (SZ + WALL / 2);
      const o0 = CX - DOOR_W / 2, o1 = CX + DOOR_W / 2;
      this.box(s, M$1.concrete, (xw0 + o0) / 2, TOP / 2, z, o0 - xw0, TOP, WALL, true);
      this.box(s, M$1.concrete, (o1 + xw1) / 2, TOP / 2, z, xw1 - o1, TOP, WALL, true);
      let y = 0;
      const openings = [...Array(N).keys()].filter((k2) => sideOf(k2) === side).map((k2) => floorY(k2));
      for (const oy of [...openings, TOP]) {
        if (oy > y) this.box(s, M$1.concrete, CX, (y + oy) / 2, z, DOOR_W, oy - y, WALL, true);
        y = oy + DOOR_H;
      }
    }
    const railH = TOP - 0.3, rg = new THREE.Group();
    s.add(rg);
    const trapez = (f2, d) => new THREE.ExtrudeGeometry(new THREE.Shape([[-0.02, -0.0175], [0.02, -0.0175], [0.0275, -8e-3], [0.0275, 8e-3], [0.02, 0.0175], [-0.02, 0.0175], [-0.0275, 8e-3], [-0.0275, -8e-3]].map(([a, b]) => new THREE.Vector2(a * f2, b * f2))), { depth: d, bevelEnabled: false });
    const kg = trapez(1, 0.01), kr = trapez(0.72, 0.012);
    const klemme2 = (x, y, z, ax, aus) => {
      const k2 = new THREE.Group();
      k2.position.set(x, y, z);
      k2.rotation.y = ax === "x" ? aus * Math.PI / 2 : aus > 0 ? 0 : Math.PI;
      k2.scale.setScalar(ax === "x" ? 1 : 0.62);
      rg.add(k2);
      k2.add(new THREE.Mesh(kg, M$1.galv), new THREE.Mesh(kr, M$1.motorAlu));
    };
    const kab = [];
    for (const [xm, inn] of [[CX - 0.72, 1], [CX + 0.69, -1]]) {
      const tip2 = xm + inn * 0.017, fb = tip2 - inn * 0.062;
      this.box(rg, M$1.rail, fb + inn * 5e-3, railH / 2, 0, 0.01, railH, 0.089);
      this.box(rg, M$1.rail, (fb + inn * 0.01 + tip2 - inn * 1e-3) / 2, railH / 2, 0, 0.051, railH, 0.016);
      this.box(rg, M$1.railBlank, tip2 - inn * 0.016, railH / 2, 0, 0.032, railH, 0.0165);
      for (let y = 5; y < railH; y += 5) {
        this.box(rg, M$1.rail, fb - inn * 6e-3, y, 0, 0.012, 0.25, 0.089);
        for (const dy of [-0.1, -0.04, 0.04, 0.1]) for (const z of [-0.03, 0.03]) this.cyl(rg, M$1.galv, fb + inn * 0.014, y + dy, z, 8e-3, 8e-3, "x", 6);
      }
      kab.push([fb, inn]);
    }
    const cwH = SH_Y - 0.3;
    for (const z of [-0.42, 0.42]) {
      this.box(rg, M$1.rail, 0.78, cwH / 2, z, 0.05, cwH, 5e-3);
      this.box(rg, M$1.rail, 0.78, cwH / 2, z + (z < 0 ? 0.02 : -0.02), 5e-3, cwH, 0.04);
      this.box(rg, M$1.railBlank, 0.78, cwH / 2, z + (z < 0 ? 0.03 : -0.03), 55e-4, cwH, 0.02);
    }
    const [fbL] = kab[0], [fbR] = kab[1];
    for (let y = 0.15, i = 0; y < TOP - 0.5; y = 1.2 + 2.5 * i++) {
      for (const x of [SX0 + 1e-3, SX1 - 1e-3]) this.box(rg, M$1.dark, x, y, 0, 2e-3, 0.03, 1);
      const xa = SX0 + 2e-3, xb = fbL - 8e-3;
      for (const sz of [-1, 1]) {
        this.box(rg, M$1.blue, xa + 4e-3, y, sz * 0.12, 8e-3, 0.1, 0.08);
        this.cyl(rg, M$1.galv, xa + 95e-4, y, sz * 0.125, 0.02, 3e-3, "x", 20);
        this.cyl(rg, M$1.galv, xa + 0.016, y, sz * 0.125, 0.0115, 0.01, "x", 6);
        this.cyl(rg, M$1.galv, xa + 0.03, y, sz * 0.125, 6e-3, 0.02, "x", 8);
        this.box(rg, M$1.blue, (xa + xb) / 2, y, sz * 0.082, xb - xa, 0.1, 7e-3);
        klemme2(fbL + 4e-3, y, sz * 0.055, "x", 1);
      }
      this.box(rg, M$1.blue, fbL - 4e-3, y, 0, 8e-3, 0.12, 0.171);
      for (const z of [-0.4325, 0.4325]) {
        this.box(rg, M$1.blue, (fbR + SX1) / 2, y, z, SX1 - fbR, 0.08, 0.02);
        this.box(rg, M$1.blue, SX1 - 4e-3, y, z + Math.sign(z) * 0.03, 8e-3, 0.14, 0.08);
        this.cyl(rg, M$1.galv, SX1 - 0.012, y, z + Math.sign(z) * 0.045, 0.012, 0.01, "x", 6);
        for (const x of [0.745, 0.815]) klemme2(x, y, z - Math.sign(z) * 0.012, "z", -Math.sign(z));
      }
      this.box(rg, M$1.blue, fbR + 6e-3, y, 0, 0.012, 0.12, 0.885);
      for (const z of [-0.3, -0.17, 0.17, 0.3]) this.box(rg, M$1.dark, fbR - 5e-4, y, z, 1e-3, 0.014, 0.05);
      for (const z of [-0.055, 0.055]) klemme2(fbR - 4e-3, y, z, "x", -1);
    }
    verschmelzen(rg);
    const lg = new THREE.Group(), lz = -0.4;
    s.add(lg);
    for (let y = 2.5; y < TOP; y += 3) {
      this.box(lg, M$1.grey, SX0 + 0.018, y, lz, 0.036, 1.27, 0.09);
      const w = new THREE.Mesh(new RoundedBoxGeometry(0.056, 1.25, 0.1, 2, 0.026), this.schachtLicht);
      w.position.set(SX0 + 0.062, y, lz);
      lg.add(w);
      for (const d of [-0.633, 0.633]) this.box(lg, M$1.grey, SX0 + 0.045, y + d, lz, 0.07, 0.024, 0.07);
      this.ankern("E72", this.punkt(s, SX0 + 0.062, y, lz));
      if (y + 3 > TOP) continue;
      this.cyl(lg, M$1.white, SX0 + 0.012, y + 1.5, lz, 4e-3, 1.74, "y", 6);
      this.box(lg, M$1.white, SX0 + 0.02, y + 1.2, lz, 0.032, 0.09, 0.036);
      for (const d of [0.9, 1.6, 2.1]) this.box(lg, M$1.grey, SX0 + 9e-3, y + d, lz, 0.018, 0.012, 0.022);
    }
    verschmelzen(lg);
    lg.traverse((o) => {
      o.userData.anker = "E72";
    });
    for (const y of [2.5, 9, 15.5]) {
      const l = new THREE.PointLight(16774368, 14, 12, 1.5);
      l.position.set(SX0 + 0.16, y, lz);
      s.add(l);
      this.schachtLampen.push(l);
    }
    const bg = new THREE.Group(), bx = CX - 0.75, bz = -0.5;
    s.add(bg);
    this.box(bg, M$1.black, bx, (0.31 + TOP - 0.06) / 2, bz, 2e-3, TOP - 0.37, 0.01);
    for (const [y, u] of [[TOP - 15e-4, -1], [15e-4, 1]]) {
      this.box(bg, M$1.galv, bx + 0.065, y, bz, 0.13, 3e-3, 0.04);
      this.box(bg, M$1.dark, bx + 0.075, y + u * 18e-4, bz, 0.075, 8e-4, 0.01);
      this.cyl(bg, M$1.galv, bx + 0.075, y + u * 3e-3, bz, 0.011, 2e-3, "y", 18);
      this.cyl(bg, M$1.galv, bx + 0.075, y + u * 7e-3, bz, 7e-3, 6e-3, "y", 6);
      this.box(bg, M$1.galv, bx, y + u * 0.024, bz, 3e-3, 0.048, 0.04);
    }
    this.box(bg, M$1.galv, bx, TOP - 0.055, bz, 0.012, 0.022, 0.016);
    this.cyl(bg, M$1.feder, bx, 0.105, bz, 0.012, 0.12, "y", 14);
    this.box(bg, M$1.galv, bx, 0.24, bz, 2e-3, 0.15, 0.018);
    this.box(bg, M$1.dark, bx, 0.27, bz, 24e-4, 0.03, 6e-3);
    this.box(bg, M$1.white, bx, 0.306, bz, 7e-3, 6e-3, 0.016);
    verschmelzen(bg);
    bg.traverse((o) => {
      o.userData.noHit = true;
    });
    for (const y of [floorY(0) + 0.3, floorY(N - 1) + 1.2]) this.ankern("B24", this.punkt(s, bx, y, bz));
    this.ankern("E123", this.punkt(s, CX - 0.74, 0.35, 0.06));
  }
  // ---------- Etagen (Flure) ----------
  buildFloors() {
    const s = this.scene, PB = 0.15, PS = 0.17;
    const bild2 = (w, h, draw) => new THREE.MeshStandardMaterial({ map: canvas$1(w, h, draw), transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    const kopfe = (g, w, h) => {
      g.fillStyle = "#6d6f70";
      for (const x of [14, w - 14]) for (const y of [14, h - 14]) {
        g.beginPath();
        g.arc(x, y, 5, 0, 7);
        g.fill();
      }
    };
    const rufBild = [true, false].map((brand) => bild2(200, 530, (g) => {
      kopfe(g, 200, 530);
      g.fillStyle = "#f4f4f0";
      g.beginPath();
      g.arc(100, 75, 42, 0, 7);
      g.fill();
      g.fillStyle = "#1a1a1a";
      g.fillRect(74, 56, 26, 40);
      g.fillStyle = "#f4f4f0";
      g.fillRect(86, 58, 2, 36);
      g.fillStyle = "#c8102e";
      g.beginPath();
      g.moveTo(118, 50);
      g.quadraticCurveTo(136, 74, 126, 92);
      g.quadraticCurveTo(118, 100, 110, 92);
      g.quadraticCurveTo(102, 76, 118, 50);
      g.fill();
      g.strokeStyle = "#c8102e";
      g.lineWidth = 9;
      g.beginPath();
      g.arc(100, 75, 42, 0, 7);
      g.moveTo(70, 45);
      g.lineTo(130, 105);
      g.stroke();
      g.textAlign = "center";
      g.fillStyle = brand ? "#c8102e" : "#333";
      g.font = "bold 20px Arial";
      g.fillText(brand ? "Brandfall" : "Aufzug", 100, 212);
      g.font = "18px Arial";
      g.fillText("Aus     Ein", 100, 236);
      g.fillStyle = "#a9a498";
      g.beginPath();
      g.arc(100, 268, 20, 0, 7);
      g.fill();
      g.fillRect(90, 280, 20, 38);
      g.fillStyle = "#222";
      g.fillRect(97, 256, 6, 24);
    }));
    const anzBild = bild2(200, 560, (g) => {
      kopfe(g, 200, 560);
      g.fillStyle = "#050505";
      g.fillRect(33, 213, 134, 134);
    });
    const service = bild2(160, 220, (g) => {
      g.fillStyle = "#cfd2d6";
      g.fillRect(0, 0, 160, 220);
      g.strokeStyle = "#26418f";
      g.lineWidth = 3;
      g.strokeRect(8, 8, 144, 204);
      g.textAlign = "center";
      g.fillStyle = "#26418f";
      g.font = "bold 20px Arial";
      g.fillText("ALHAMDAN", 80, 44);
      g.font = "11px Arial";
      ["Aufzugservice rund um die Uhr", "Bei Störungen bitte die", "Anlagennummer nennen:"].forEach((t2, i) => g.fillText(t2, 80, 70 + i * 16, 136));
      g.fillStyle = "#fff";
      g.fillRect(30, 114, 100, 18);
      g.fillRect(22, 158, 116, 42);
      g.fillStyle = "#222";
      g.font = "bold 14px Arial";
      g.fillText("LIFTSIM 01", 80, 128);
      g.font = "11px Arial";
      g.fillText("Aufzugswärter:", 80, 150);
      g.textAlign = "left";
      g.fillText("Name: ____________", 26, 174);
      g.fillText("Tel.: ______________", 26, 192);
    });
    const platten = new THREE.Group();
    s.add(platten);
    for (let k2 = 0; k2 < N; k2++) {
      const sgn = sideOf(k2) === "A" ? 1 : -1, y = floorY(k2);
      const z0 = sgn * (SZ + WALL), z1 = sgn * 6.5, zm = (z0 + z1) / 2, len = Math.abs(z1 - z0);
      const room = new THREE.Group();
      s.add(room);
      this.box(room, M$1.tile, 0, y - 0.125, zm, 7, 0.25, len, true);
      this.box(room, M$1.decke, 0, y + 2.9, zm, 7, 0.2, len, true);
      this.box(room, M$1.plaster, -3.5, y + 1.4, zm, 0.2, 2.8, len, true);
      this.box(room, M$1.plaster, 3.5, y + 1.4, zm, 0.2, 2.8, len, true);
      this.box(room, M$1.plaster, 0, y + 1.4, z1, 7, 2.8, 0.2, true);
      const zf = z0 + sgn * 0.01;
      const wallFace = (x0, x1, y0, y1) => {
        const geo = new THREE.PlaneGeometry(x1 - x0, y1 - y0), uv = geo.attributes.uv, T2 = M$1.plaster.userData.tile;
        for (let i = 0; i < 4; i++) uv.setXY(i, (x0 + uv.getX(i) * (x1 - x0)) / T2, (y0 + uv.getY(i) * (y1 - y0)) / T2);
        const p = new THREE.Mesh(geo, M$1.plaster);
        p.position.set((x0 + x1) / 2, (y0 + y1) / 2, zf);
        p.rotation.y = sgn > 0 ? 0 : Math.PI;
        room.add(p);
      };
      wallFace(-3.5, SX0 - WALL, y, y + 2.8);
      wallFace(SX1 + WALL, 3.5, y, y + 2.8);
      for (const [x0, x1] of [[-3.5, SX0 - WALL], [SX1 + WALL, 3.5]]) {
        const sperre = this.box(room, M$1.plaster, (x0 + x1) / 2, y + 1.4, z0 - sgn * 0.1, x1 - x0, 2.8, 0.2, true);
        sperre.visible = false;
        sperre.userData.noHit = true;
      }
      wallFace(SX0 - WALL, CX - DOOR_W / 2 - PB, y, y + 2.8);
      wallFace(CX + DOOR_W / 2 + PB, SX1 + WALL, y, y + 2.8);
      wallFace(CX - DOOR_W / 2 - PB, CX + DOOR_W / 2 + PB, y + DOOR_H + PS, y + 2.8);
      for (const zp of [1.5625, 3.4375]) this.box(room, M$1.led, 0.3125, y + 2.795, sgn * zp, 0.6, 0.01, 0.6);
      const l = new THREE.PointLight(16775408, 8, 10, 1.5);
      l.position.set(0, y + 2.5, sgn * 3);
      room.add(l);
      const deko = new THREE.Group();
      room.add(deko);
      const zb = z1 - sgn * 0.101, ryB = sgn > 0 ? Math.PI : 0;
      const schild = (w, h, draw, x, yy, z, ry2, px2 = 400) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: canvas$1(px2, Math.round(px2 * h / w), draw), roughness: 0.6, transparent: true }));
        m.position.set(x, yy, z);
        m.rotation.y = ry2;
        room.add(m);
        m.userData.noHit = true;
        return m;
      };
      schild(3.2, 0.9, (g) => {
        g.font = "bold 150px Arial";
        g.textAlign = "center";
        g.fillStyle = "#1d5fa8";
        g.fillText("Lift", 300, 165);
        g.fillStyle = "#f2a900";
        g.fillText("Sim", 600, 165);
        g.fillStyle = "#555";
        g.font = "34px Arial";
        g.fillText("Aufzug-Service-Simulator", 450, 235);
      }, 0.4, y + 1.85, zb, ryB, 900);
      for (const x of [-3.39, 3.39]) {
        this.box(deko, M$1.dark, x, y + 0.04, zm, 0.02, 0.08, len);
        this.box(deko, M$1.blueCable, x, y + 1.05, zm, 0.012, 0.06, len);
      }
      this.box(deko, M$1.dark, 0, y + 0.04, z1 - sgn * 0.11, 7, 0.08, 0.02);
      schild(
        0.9,
        0.9,
        (g) => {
          g.fillStyle = "#1d5fa8";
          g.font = "bold 300px Arial";
          g.textAlign = "center";
          g.fillText(String(k2), 200, 300);
          g.font = "bold 50px Arial";
          g.fillStyle = "#444";
          g.fillText("ETAGE", 200, 380);
        },
        -3.389,
        y + 1.75,
        sgn * 2.2,
        Math.PI / 2,
        400
      );
      const bz = sgn * 4.4;
      this.box(room, M$1.ral7032, 3.2, y + 0.45, bz, 0.4, 0.05, 1.4, true);
      for (const dz of [-0.6, 0.6]) this.box(deko, M$1.dark, 3.2, y + 0.21, bz + dz, 0.36, 0.42, 0.04);
      this.box(deko, M$1.ral7032, 3.37, y + 0.75, bz, 0.04, 0.35, 1.4);
      const pfz = sgn * 6.05;
      this.cyl(deko, M$1.dark, -3.05, y + 0.22, pfz, 0.18, 0.44, "y", 20);
      for (const [dx, dy, dz, r] of [[0, 0.75, 0, 0.26], [0.1, 0.95, 0.06, 0.2], [-0.08, 1.1, -0.05, 0.16], [0.02, 0.55, 0.1, 0.2]]) {
        const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M$1.green);
        b.position.set(-3.05 + dx, y + dy, pfz + dz);
        deko.add(b);
      }
      this.cyl(deko, M$1.red, 3.32, y + 0.55, sgn * 2.6, 0.075, 0.5, "y", 18);
      this.cyl(deko, M$1.black, 3.32, y + 0.84, sgn * 2.6, 0.02, 0.08, "y", 8);
      schild(
        0.2,
        0.2,
        (g) => {
          g.fillStyle = "#c8102e";
          g.fillRect(0, 0, 100, 100);
          g.fillStyle = "#fff";
          g.font = "bold 15px Arial";
          g.textAlign = "center";
          g.fillText("FEUER-", 50, 45);
          g.fillText("LÖSCHER", 50, 65);
        },
        3.389,
        y + 1.25,
        sgn * 2.6,
        -Math.PI / 2,
        100
      );
      schild(0.55, 0.75, (g) => {
        g.fillStyle = "#f7f7f4";
        g.fillRect(0, 0, 220, 300);
        g.strokeStyle = "#1d5fa8";
        g.lineWidth = 6;
        g.strokeRect(3, 3, 214, 294);
        g.fillStyle = "#1d5fa8";
        g.font = "bold 22px Arial";
        g.fillText("Alhamdan Aufzüge", 14, 36);
        g.fillStyle = "#333";
        g.font = "14px Arial";
        ["Im Brandfall Aufzug", "nicht benutzen.", "", "Störung? Notruf in der", "Kabine 5 s drücken.", "", "Wartung: monatlich", `Etage ${String(k2).padStart(2, "0")} · Seite ${sideOf(k2)}`].forEach((t2, i) => g.fillText(t2, 14, 70 + i * 26));
      }, -2.1, y + 1.5, zf + sgn * 2e-3, sgn > 0 ? 0 : Math.PI, 220);
      verschmelzen(deko);
      deko.traverse((o) => {
        o.userData.noHit = true;
      });
      const zz = sgn * (SZ + WALL + 5e-3);
      for (const d of [-1, 1]) this.box(room, M$1.steel, CX + d * (DOOR_W / 2 + PB / 2 - 1e-3), y + (DOOR_H + PS) / 2, zz, PB + 2e-3, DOOR_H + PS, 0.03);
      this.box(room, M$1.steel, CX, y + DOOR_H + PS / 2 - 1e-3, zz, DOOR_W - 6e-3, PS, 0.029);
      for (const dx of [-1, 1]) this.box(room, M$1.leibung, CX + dx * (DOOR_W / 2 - 15e-4), y + DOOR_H / 2, sgn * (SZ + WALL / 2), 2e-3, DOOR_H, WALL).userData.keinWurf = true;
      this.box(room, M$1.leibung, CX, y + DOOR_H - 15e-4, sgn * (SZ + WALL / 2), DOOR_W, 2e-3, WALL).userData.keinWurf = true;
      this.box(s, M$1.galv, CX, y - 0.018, sgn * (SZ + 0.07), DOOR_W + 0.1, 0.04, 0.26, true);
      const sx0 = CX - DOOR_W / 2 - 0.05, sx1 = SX1 - 0.02, sx2 = CX + DOOR_W / 2 + 0.05;
      this.box(s, M$1.galv, (sx2 + sx1) / 2, y - 0.018, sgn * (SZ - 0.0305), sx1 - sx2, 0.04, 0.059);
      if (k2) {
        const po = y - 0.4, pu = k2 > 1 ? floorY(k2 - 2) + DOOR_H + 0.39 : 0.5, h = po - pu;
        for (const d of [-1, 1]) {
          this.box(platten, M$1.grey, CX + d * 0.301, (po + pu) / 2, sgn * (SZ - 6e-3), 0.599, h, 0.012);
          for (let i = 0; i <= 3; i++) for (const x of [0.03, 0.57]) this.cyl(platten, M$1.black, CX + d * x, pu + 0.04 + i * (h - 0.08) / 3, sgn * (SZ - 0.0125), 5e-3, 2e-3, "z", 8);
        }
      }
      const tuer = schachttuer(this, s, y, sgn), { slow, fast, hebel, lock: lock2 } = tuer;
      const nr = String(k2).padStart(2, "0");
      const doorHit = {
        label: `Schachttür ${nr} (Seite ${sideOf(k2)})`,
        door: k2,
        info: () => {
          const d = this.sim.doors[k2];
          return {
            titel: `S130.${sideOf(k2) === "A" ? 1 : 2}-${nr} Sperrmittel Schachttür ${nr}, Seite ${sideOf(k2)}`,
            zustand: this.sim.lockBad === k2 ? "Kontakt OFFEN, obwohl die Tür zu ist: Kontaktbrücke verschmutzt / Riegel greift nicht ganz" : d.open < 0.01 && !d.manual && !d.riegel ? "Kontakt GESCHLOSSEN, Riegel eingerastet" : d.open < 0.01 ? "Kontakt OFFEN, Riegelhaken ausgehoben" : "Kontakt OFFEN, Tür entriegelt und auf",
            zweck: "Die Tür darf nur aufgehen, wenn die Kabine da ist. Der Riegelkontakt liegt im Sicherheitskreis.",
            blatt: "Blatt 19"
          };
        }
      };
      this.hit(slow, doorHit);
      this.hit(fast, doorHit);
      this.hit(hebel, { ...doorHit, label: `Riegelhebel Schachttür ${nr}`, info: () => ({
        ...doorHit.info(),
        zweck: "Die Hakennase sitzt im Fenster des Gegenstücks am Kämpfer, so lässt sich die Tür nicht aufschieben. Das schwere Blech links hält den Hebel unten. Hebt das Schwert der Kabine oder der Dreikant die Rolle an, kippt die Nase aus dem Fenster und die Messingbrücke zieht aus dem Kontakt: erst dann fährt das Blatt, und der Sicherheitskreis ist offen."
      }) });
      this.landing.push(tuer);
      this.dirt[k2] = tuer.dirt;
      this.ankern(sgn > 0 ? "S130.1" : "S130.2", lock2);
      this.hit(lock2, { ...doorHit, label: `Sperrmittel Schachttür ${nr} (reinigen)`, door: void 0, use: () => this.act.repair("lock", k2) });
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.018), new THREE.MeshStandardMaterial({ color: 7828332, roughness: 1 }));
      stone.position.set(CX - 0.42, y + 5e-3, sgn * (SZ + 0.02));
      s.add(stone);
      this.stones[k2] = stone;
      this.hit(stone, {
        label: `Steinchen in der Schwellennut ${String(k2).padStart(2, "0")} (entfernen)`,
        use: () => this.act.repair("stone", k2),
        info: () => ({
          titel: "Fremdkörper in der Türschwelle",
          zustand: "Blockiert die Türblattführung, Tür schließt nicht ganz",
          zweck: "Schon kleine Steinchen in der Nut verhindern, dass die Tür zugeht. Dann fehlt der Sperrmittelkontakt."
        })
      });
      for (const zn of [SZ - 0.05, SZ - 0.015]) this.box(s, M$1.black, (sx0 + sx1) / 2, y + 25e-4, sgn * zn, sx1 - sx0, 1e-3, 0.012).userData.immer = true;
      const G2 = 0.0245, plaetze = [["links", Sim.STOPPER.links - 0.51 - G2], ["rechts", Sim.STOPPER.rechts - 0.51 - G2]];
      if (k2 === 0) plaetze.push(["mitte", 0.01 + Sim.STOPPER.mitte + G2]);
      const ab2 = { links: "geht wieder zu", rechts: "geht wieder ganz zu", mitte: "lässt sich wieder öffnen" };
      this.stopperObj[k2] = {};
      for (const [seite, dx] of plaetze) {
        const stein = new THREE.Group();
        stein.position.set(CX + dx, y + 0.023, sgn * (SZ - 0.05));
        s.add(stein);
        stein.add(new THREE.Mesh(new RoundedBoxGeometry(0.046, 0.05, 0.016, 2, 4e-3), this.stopperGummi));
        for (const f2 of [1, -1]) {
          const t2 = new THREE.Mesh(new THREE.PlaneGeometry(0.042, 0.0105), this.stopperSchrift);
          t2.position.set(0, 0.012, f2 * 81e-4);
          t2.rotation.y = f2 > 0 ? 0 : Math.PI;
          stein.add(t2);
          for (const ry2 of [-4e-3, -0.011, -0.018]) this.box(stein, this.stopperGummi, 0, ry2, f2 * 8e-3, 0.038, 25e-4, 2e-3);
        }
        this.hit(stein, { label: `Türstopper ${{ links: "an den Türblättern", rechts: "an der Schließkante", mitte: "hinter dem Türblatt" }[seite]} (abziehen)`, use: () => {
          this.sim.stopper[k2].delete(seite);
          this.act.toast(`Türstopper abgezogen: Schachttür ${String(k2).padStart(2, "0")} ${ab2[seite]}.`);
        } });
        const platz = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.066, 0.036), this.platzMat);
        platz.position.copy(stein.position);
        platz.position.y += 8e-3;
        s.add(platz);
        this.hit(platz, { label: "Türstopper hier einsetzen", stopper: { k: k2, seite } });
        stein.visible = platz.visible = false;
        this.stopperObj[k2][seite] = { stein, platz };
      }
      this.hit(this.cyl(room, M$1.galv, CX - 0.36, y + DOOR_H - 4e-3, sgn * (SZ + 0.03), 0.0125, 4e-3), doorHit);
      this.hit(this.cyl(room, M$1.black, CX - 0.36, y + DOOR_H - 45e-4, sgn * (SZ + 0.03), 8e-3, 4e-3), doorHit);
      const pz = zf + sgn * 0.01, ry = sgn > 0 ? 0 : Math.PI, jx = CX + DOOR_W / 2 + PB / 2, jz = zz + sgn * 0.0155, ya = y + 1.8;
      const flach = (mat, x, yy, w, h, dz) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        m.position.set(x, yy, jz + sgn * dz);
        m.rotation.y = ry;
        m.userData.noHit = true;
        room.add(m);
      };
      const plate = this.box(room, M$1.motorAlu, jx, y + 1.08, jz + sgn * 1e-3, 0.1, 0.265, 2e-3);
      flach(rufBild[k2 ? 1 : 0], jx, y + 1.08, 0.1, 0.265, 22e-4);
      this.box(room, M$1.motorAlu, jx, ya, jz + sgn * 1e-3, 0.1, 0.28, 2e-3);
      flach(anzBild, jx, ya, 0.1, 0.28, 22e-4);
      if (sgn < 0) flach(service, 2 * CX - jx, y + 1.65, 0.08, 0.11, 8e-4);
      const btn = this.taste(room, jx, y + 1, jz + sgn * 25e-4, ry, 0.016, k2 === 0 ? "▲" : k2 === N - 1 ? "▼" : "▲▼", () => this.sim.calls.has(k2), { label: "Außenruf", ruf: k2, use: () => {
        if (!this.sim.call(k2, true)) this.act.toast("Ruf wird nicht angenommen.");
      } });
      this.hit(plate, btn.userData.hit);
      const kleb = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.05), this.aufkleberMat);
      kleb.position.set(jx, y + 1.005, jz + sgn * 0.014);
      kleb.rotation.y = ry;
      room.add(kleb);
      kleb.visible = false;
      kleb.userData.noHit = true;
      this.aufkleberObj[k2] = kleb;
      this.hit(kleb, { label: "Aufkleber „Aufzug außer Betrieb“ (abziehen)", ruf: k2, use: () => {
        this.sim.aufkleber.fill(false);
        this.act.toast("Aufkleber an allen Etagen abgezogen.");
      } });
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const tex2 = new THREE.CanvasTexture(c);
      tex2.colorSpace = THREE.SRGBColorSpace;
      const ind = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.064), new THREE.MeshBasicMaterial({ map: tex2 }));
      ind.position.set(jx, ya, jz + sgn * 3e-3);
      ind.rotation.y = ry;
      room.add(ind);
      this.indicators.push({ ctx: c.getContext("2d"), tex: tex2, last: "" });
      this.label(room, [`${String(k2).padStart(2, "0")}  Seite ${sideOf(k2)}`], CX - DOOR_W / 2 - 0.45, y + 1.6, pz, 0.5, 0.12, ry, "#f4f4f4", "#222");
      const st = this.box(room, new THREE.MeshStandardMaterial({ color: 9071176, roughness: 0.7 }), 2.2, y + 1.05, z1 - sgn * 0.11, 1, 2.1, 0.05);
      this.box(room, M$1.galv, 2.2, y + 1.08, z1 - sgn * 0.102, 1.1, 2.18, 0.03).userData.noHit = true;
      this.box(room, M$1.galv, 2.2 - 0.38, y + 1.02, z1 - sgn * 0.14, 0.13, 0.022, 0.03).userData.noHit = true;
      this.label(room, ["Treppenhaus"], 2.2, y + 2.3, z1 - sgn * 0.14, 0.6, 0.12, sgn > 0 ? Math.PI : 0, "#2f8f3a", "#fff");
      this.hit(st, { label: "Treppenhaus (Etage wählen)", use: () => this.act.stairs(k2) });
    }
    verschmelzen(platten);
    platten.traverse((o) => {
      o.userData.noHit = true;
    });
  }
  // ---------- Kabine ----------
  buildCar() {
    const tsgEtikett = new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvas$1(360, 190, (g) => {
      g.fillStyle = "#e8601e";
      g.fillRect(0, 0, 360, 190);
      g.strokeStyle = "#1a1a1a";
      g.fillStyle = "#1a1a1a";
      g.lineWidth = 1.2;
      g.font = "bold 13px Arial";
      g.fillText("DC-PWM Türsteuerung", 230, 18);
      g.font = "9px Arial";
      g.fillText("GESCHLOSSEN HALTEN", 140, 18);
      g.fillText("IP 54", 12, 40);
      g.strokeRect(140, 70, 80, 45);
      g.strokeRect(150, 80, 60, 25);
      for (let i = 0; i < 8; i++) {
        g.strokeRect(70, 32 + i * 9, 12, 8);
        g.beginPath();
        g.moveTo(40, 36 + i * 9);
        g.lineTo(70, 36 + i * 9);
        g.stroke();
      }
      for (let i = 0; i < 6; i++) {
        g.strokeRect(70, 112 + i * 9, 12, 8);
      }
      for (let i = 0; i < 4; i++) g.strokeRect(290, 40 + i * 9, 12, 8);
      g.beginPath();
      g.arc(320, 105, 12, 0, 7);
      g.stroke();
      g.fillText("E", 317, 108);
      g.beginPath();
      g.arc(320, 150, 12, 0, 7);
      g.stroke();
      g.fillText("M", 316, 153);
      g.beginPath();
      g.moveTo(82, 60);
      g.lineTo(140, 80);
      g.moveTo(220, 90);
      g.lineTo(290, 60);
      g.moveTo(220, 100);
      g.lineTo(308, 150);
      g.stroke();
      g.strokeRect(10, 172, 340, 14);
      g.font = "8px Arial";
      g.fillText("LEGENDE  Ka Öffnen  Kc Schließen  La/Lc Endkontakte  Kn Lichtgitter", 14, 182);
    }) });
    const c = this.car;
    this.scene.add(c);
    const W = 1.25, D = 1.65, x0 = CX - W / 2, x1 = CX + W / 2;
    this.box(c, M$1.granit, CX, -0.075, 0, W, 0.15, D, true, true);
    const ur = new THREE.Group();
    c.add(ur);
    this.box(ur, M$1.blue, CX, -0.153, 0, W - 0.02, 4e-3, D - 0.12);
    for (const sg2 of [1, -1]) for (let i = 0; i <= 5; i++) this.box(ur, M$1.blue, x0 + 0.09 + i * (W - 0.18) / 5, -0.175, sg2 * 0.56, 0.012, 0.04, 0.2);
    for (const sg2 of [1, -1]) for (const x of [x0 + 0.16, x1 - 0.16]) {
      this.cyl(ur, M$1.black, x, -0.339, sg2 * (D / 2 - 0.14), 0.035, 0.028, "y", 20);
      this.cyl(ur, M$1.brass, x, -0.355, sg2 * (D / 2 - 0.14), 0.055, 4e-3, "y", 3);
    }
    for (const dx of [-0.065, 0.065]) this.box(ur, M$1.blue, CX + dx, -0.3, 0, 0.02, 0.11, 0.06);
    this.box(ur, M$1.blue, CX, -0.358, 0, 0.15, 0.012, 0.15);
    this.cyl(ur, M$1.dark, CX, -0.3645, 0, 0.018, 1e-3, "y", 16);
    for (const x of [x0 + 0.04, x1 - 0.04]) {
      this.box(ur, M$1.blue, x, -0.24, 0, 0.08, 0.17, D - 0.2);
      this.box(ur, M$1.dark, x + (x < CX ? 0.0405 : -0.0405), -0.24, 0, 1e-3, 0.11, D - 0.22);
    }
    for (const z of [-0.6849999999999999, D / 2 - 0.14]) this.box(ur, M$1.blue, CX, -0.24, z, W, 0.17, 0.06);
    for (const z of [-0.45, 0.05, 0.42]) {
      this.box(ur, M$1.blue, CX, -0.2, z, W - 0.16, 0.09, 0.05);
      for (const x of [x0 + 0.1, x1 - 0.1]) this.cyl(ur, M$1.galv, x, -0.15, z, 8e-3, 0.012, "y", 6);
    }
    for (const sg2 of [1, -1]) {
      this.box(ur, M$1.galv, CX, -0.37, sg2 * (D / 2 + 0.012), DOOR_W + 0.1, 0.74, 3e-3);
      const sch2 = this.box(ur, M$1.galv, CX, -0.8, sg2 * (D / 2 - 0.02), DOOR_W + 0.1, 4e-3, 0.13);
      sch2.rotation.x = sg2 * 0.5;
      this.box(ur, M$1.yellow, CX - 0.3, -0.25, sg2 * (D / 2 + 0.0137), 0.12, 0.04, 5e-4);
      for (const y of [-0.3, -0.58]) this.box(ur, M$1.black, CX, y, sg2 * (D / 2 + 9e-3), DOOR_W + 0.02, 0.18, 2e-3);
      for (const x of [-0.45, 0.45]) {
        const st = this.box(ur, M$1.galv, CX + x, -0.41, sg2 * (D / 2 - 0.11), 0.03, 6e-3, 0.5);
        st.rotation.x = sg2 * 0.9;
      }
      for (const x of [-0.45, -0.15, 0.15, 0.45]) this.box(ur, M$1.dark, CX + x, -0.05, sg2 * (D / 2 + 0.0137), 0.012, 0.035, 5e-4);
    }
    verschmelzen(ur);
    this.box(c, M$1.dark, CX, 2.3, 0, W, 0.2, D, true, true);
    this.box(c, M$1.steel, x0 + 0.04, 1.1, 0, 0.08, 2.2, D, true, true);
    this.box(c, M$1.steel, x1 - 0.04, 1.1, 0, 0.08, 2.2, D, true, true);
    for (const sgn of [1, -1]) {
      const z = sgn * (D / 2 - 0.02);
      this.box(c, M$1.steel, CX, DOOR_H + 0.05, z, W, 0.1, 0.04);
      this.box(c, M$1.steel, (x0 + CX - DOOR_W / 2) / 2, 1.1, z, CX - DOOR_W / 2 - x0, 2.2, 0.04, true, true);
      this.box(c, M$1.steel, (x1 + CX + DOOR_W / 2) / 2, 1.1, z, x1 - CX - DOOR_W / 2, 2.2, 0.04, true, true);
      this.box(c, M$1.galv, CX, -0.018, sgn * (D / 2 + 0.015), DOOR_W + 0.1, 0.04, 0.07);
      for (const a of [0.835, 0.865]) this.box(c, M$1.dark, CX, 22e-4, sgn * a, DOOR_W + 0.1, 8e-4, 9e-3);
    }
    for (const [xw, si] of [[x0 + 0.081, 1], [x1 - 0.081, -1]]) {
      for (const dz of [-0.47, -0.16, 0.16, 0.47]) this.box(c, M$1.dark, xw, 1.1, dz, 2e-3, 2.2, 4e-3);
      this.box(c, M$1.steel, xw + si * 4e-3, 0.04, 0, 8e-3, 0.08, D - 0.08);
      this.box(c, M$1.dark, xw + si * 3e-3, 0.082, 0, 6e-3, 4e-3, D - 0.08);
      this.box(c, M$1.steel, xw + si * 4e-3, 2.16, 0, 8e-3, 0.07, D - 0.08);
      for (let z = -0.62; z < 0.7; z += 0.31) this.cyl(c, M$1.dark, xw + si * 9e-3, 2.16, z, 5e-3, 2e-3, "x", 8);
    }
    const sw = D - 0.1;
    const spiegel = new THREE.Mesh(new THREE.PlaneGeometry(sw, 1.17), new THREE.MeshStandardMaterial({ color: 14673642, metalness: 0.85, roughness: 0.12, envMapIntensity: 2.5, emissive: 2106920 }));
    spiegel.rotation.y = -Math.PI / 2;
    spiegel.position.set(x1 - 0.084, 1.535, 0);
    c.add(spiegel);
    for (const [dy, dz, h, d] of [[0.591, 0, 0.012, sw + 0.012], [-0.591, 0, 0.012, sw + 0.012], [0, sw / 2, 1.19, 0.012], [0, -sw / 2, 1.19, 0.012]]) this.box(c, M$1.steel, x1 - 0.086, 1.535 + dy, dz, 6e-3, h, d);
    this.cyl(c, M$1.steel, x1 - 0.13, 0.9, 0, 0.019, D - 0.3, "z");
    for (const dz of [-1.3499999999999999 / 2, (D - 0.3) / 2]) this.cyl(c, M$1.steel, x1 - 0.105, 0.9, dz, 0.019, 0.05, "x");
    for (const dz of [-0.5, 0, 0.5]) this.box(c, M$1.steel, x1 - 0.1, 0.9, dz, 0.05, 0.018, 0.018);
    this.plakat(c, x0 + 0.085, 1.5, -0.45, Math.PI / 2, "pizza");
    this.plakat(c, x0 + 0.085, 1.5, 0.03, Math.PI / 2, "fitness");
    const schlitze = (rows2, h) => new THREE.MeshStandardMaterial({
      transparent: true,
      roughness: 0.6,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
      map: canvas$1(48, Math.round(h * 1e3), (q) => {
        q.fillStyle = "#101010";
        for (let r = 0; r < rows2; r++) for (let k2 = 0; k2 < 3; k2++) q.fillRect(6 + k2 * 13, 6 + r * (h * 1e3 - 8) / rows2, 9, 5);
      })
    });
    const oben = schlitze(40, 0.6), unten2 = schlitze(16, 0.22);
    for (const sgn of [1, -1]) for (const x of [CX - DOOR_W / 2 - 0.0225, CX + DOOR_W / 2 + 0.0225]) for (const [m, y, h] of [[oben, 1.75, 0.6], [unten2, 0.24, 0.22]]) {
      const o = new THREE.Mesh(new THREE.PlaneGeometry(0.03, h), m);
      o.position.set(x, y, sgn * (D / 2 - 0.0405));
      o.rotation.y = sgn > 0 ? Math.PI : 0;
      o.userData.noHit = true;
      c.add(o);
    }
    const lampHit = { label: "Fahrkorbleuchte (LED-Spot tauschen)", use: () => this.act.repair("lamp"), info: () => ({
      titel: "E21 Fahrkorbbeleuchtung (LED-Spots)",
      zustand: this.sim.lampBad ? "Leuchte DEFEKT, kein Licht" : this.sim.f21 ? "leuchtet" : "aus, F21 ausgeschaltet",
      spannung: this.sim.f21 ? "230 V AC über F21 – auch bei Hauptschalter AUS!" : "0 V (F21 AUS)",
      zweck: "Ohne Kabinenlicht legt die FST die Anlage still (Fernabschaltung), damit niemand im Dunkeln fährt.",
      blatt: "Blatt 26"
    }) };
    for (const dx of [-0.3, 0.3]) for (const dz of [-0.45, 0, 0.45]) {
      const spot = this.cyl(c, M$1.led.clone(), CX + dx, 2.195, dz, 0.03, 0.01);
      this.hit(spot, lampHit);
      this.carSpots.push(spot);
    }
    const panel2 = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.2, D - 0.2), new THREE.MeshStandardMaterial({ color: 7632763, roughness: 0.4, metalness: 0.55 }));
    panel2.rotation.x = Math.PI / 2;
    panel2.position.set(CX, 2.198, 0);
    c.add(panel2);
    for (const [dx, dz, w2, d] of [[0, (D - 0.2) / 2, W - 0.16, 0.03], [0, -1.45 / 2, W - 0.16, 0.03], [(W - 0.2) / 2, 0, 0.03, D - 0.2], [-1.05 / 2, 0, 0.03, D - 0.2]]) this.box(c, M$1.steel, CX + dx, 2.192, dz, w2, 0.012, d);
    for (const sp of this.carSpots) this.cyl(c, M$1.steel, sp.position.x, 2.195, sp.position.z, 0.04, 6e-3).userData.noHit = true;
    this.hit(panel2, lampHit);
    this.ankern("E10", panel2, "korb");
    this.carLamp = new THREE.PointLight(16774368, 3, 4, 1.5);
    this.carLamp.position.set(CX, 2, 0);
    c.add(this.carLamp);
    const tab = new THREE.Group();
    tab.position.set(x0 + 0.085, 0, 0.45);
    tab.rotation.y = Math.PI;
    c.add(tab);
    const tx2 = 0, tz = 0;
    this.box(tab, M$1.steel, tx2, 1.33, tz, 0.01, 1.26, 0.25);
    this.box(tab, M$1.dark, tx2 + 3e-3, 1.33, tz, 0.012, 1.27, 0.26);
    this.label(tab, ["Seite A   Seite B"], tx2 - 75e-4, 1.3, tz, 0.22, 0.05, -Math.PI / 2, "#d0d0d0", "#222");
    const kc = document.createElement("canvas");
    kc.width = 128;
    kc.height = 64;
    const ktex = new THREE.CanvasTexture(kc);
    ktex.colorSpace = THREE.SRGBColorSpace;
    const kind = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), new THREE.MeshBasicMaterial({ map: ktex }));
    kind.rotation.y = -Math.PI / 2;
    kind.position.set(tx2 - 7e-3, 1.875, tz);
    tab.add(kind);
    this.indicators.push({ ctx: kc.getContext("2d"), tex: ktex, last: "" });
    const rows = [[5, 4], [3, 2], [1, 0]];
    rows.forEach(([nb, ab2], r) => {
      for (const [k2, dz] of [[nb, -0.055], [ab2, 0.055]]) {
        this.taste(
          tab,
          tx2 - 5e-3,
          1.24 - r * 0.08 - (dz > 0 ? 0.04 : 0),
          tz + dz,
          -Math.PI / 2,
          0.02,
          String(k2).padStart(2, "0"),
          () => this.sim.innen.has(k2),
          { label: `Fahrkorbruf ${String(k2).padStart(2, "0")}`, use: () => {
            if (!this.sim.call(k2, true, true)) this.act.toast("Ruf wird nicht angenommen.");
          } }
        );
      }
    });
    const n = this.notruf;
    this.taste(tab, tx2 - 5e-3, 0.82, tz - 0.05, -Math.PI / 2, 0.024, "Glocke", () => !!n.halt, { label: "Aufzugsnotruf (5 s gedrückt halten)", hold: this.notrufHalt("kabine") }, 15909376);
    const kragen = new THREE.Mesh(new THREE.TorusGeometry(0.033, 5e-3, 8, 32), M$1.steel);
    kragen.rotation.y = Math.PI / 2;
    kragen.position.set(tx2 - 8e-3, 0.82, tz - 0.05);
    kragen.userData.noHit = true;
    tab.add(kragen);
    this.taste(tab, tx2 - 5e-3, 0.82, tz + 0.05, -Math.PI / 2, 0.018, "✻", () => false, { label: "Lüftertaster S474.1", use: () => this.act.toast("S474.1 Ventilator: die FST zieht das Relais K11 für den Lüfter im Kabinendach an.") });
    for (const [auf2, dz, zeichen] of [[true, -0.04, "◀▶"], [false, 0.04, "▶◀"]])
      this.taste(tab, tx2 - 5e-3, 0.9, tz + dz, -Math.PI / 2, 0.018, zeichen, () => false, { label: auf2 ? "Tür auf (S466)" : "Tür zu (S467)", use: () => this.sim.tuerTaster(auf2) });
    this.label(tab, ["Vorzug"], tx2 - 75e-4, 1, tz, 0.07, 0.02, -Math.PI / 2, "#d0d0d0", "#222", 40);
    this.cyl(tab, M$1.galv, tx2 - 9e-3, 0.965, tz, 0.012, 8e-3, "x", 20);
    const bart = this.box(tab, M$1.dark, tx2 - 0.0135, 0.965, tz, 1e-3, 0.012, 3e-3);
    this.hit(bart, { label: "Schlüsselschalter S470.1 „Vorzug“", info: () => ({ titel: "S470.1 Vorzugsfahrt", zustand: "aus (Schlüssel abgezogen)", zweck: "Mit dem Schlüssel bekommt die Kabine Vorrang: sie nimmt nur noch die Innenrufe an.", blatt: "Blatt 30" }) });
    const symbol = (farbe2, dz, bild2) => {
      const t2 = canvas$1(64, 64, (q) => {
        q.fillStyle = "#262624";
        q.fillRect(0, 0, 64, 64);
        q.strokeStyle = "#fff";
        q.lineWidth = 4;
        q.beginPath();
        q.arc(32, 32, 30, 0, 7);
        q.stroke();
        q.translate(6.4, 6.4);
        q.scale(0.8, 0.8);
        q.fillStyle = q.strokeStyle = farbe2;
        q.lineCap = "round";
        bild2(q);
      });
      const m = new THREE.MeshStandardMaterial({ color: 6710880, map: t2, emissive: 16777215, emissiveMap: t2, emissiveIntensity: 0, roughness: 0.3 });
      this.cyl(tab, M$1.steel, tx2 - 65e-4, 1.71, tz + dz, 0.0145, 3e-3, "x").userData.noHit = true;
      const o = new THREE.Mesh(new THREE.CircleGeometry(0.0118, 32), m);
      o.rotation.y = -Math.PI / 2;
      o.position.set(tx2 - 82e-4, 1.71, tz + dz);
      o.userData.noHit = true;
      tab.add(o);
      return m;
    };
    n.gelb = symbol("#ffc400", -0.06, (q) => {
      q.lineWidth = 9;
      q.beginPath();
      q.arc(32, 46, 21, Math.PI * 1.15, Math.PI * 1.85);
      q.stroke();
      q.fillRect(7, 36, 15, 11);
      q.fillRect(42, 36, 15, 11);
    });
    n.gruen = symbol("#28ff50", 0.06, (q) => {
      q.beginPath();
      q.arc(24, 26, 10, 0, 7);
      q.fill();
      q.beginPath();
      q.moveTo(6, 58);
      q.quadraticCurveTo(24, 34, 42, 58);
      q.fill();
      q.lineWidth = 4;
      for (const r of [9, 16]) {
        q.beginPath();
        q.arc(38, 26, r, -0.7, 0.7);
        q.stroke();
      }
    });
    const loch = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.03), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.8, map: canvas$1(100, 60, (q) => {
      q.fillStyle = "#0d0d0d";
      for (let r = 0; r < 3; r++) for (let k2 = 0; k2 < 5; k2++) {
        q.beginPath();
        q.arc(10 + k2 * 20, 10 + r * 20, 4, 0, 7);
        q.fill();
      }
    }), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    loch.rotation.y = -Math.PI / 2;
    loch.position.set(tx2 - 76e-4, 1.665, tz);
    loch.userData.noHit = true;
    tab.add(loch);
    const kleber = new THREE.Mesh(new THREE.PlaneGeometry(0.107, 0.15), new THREE.MeshStandardMaterial({ roughness: 0.7, map: canvas$1(330, 450, (q) => {
      q.fillStyle = "#d9a514";
      q.fillRect(0, 0, 330, 450);
      q.fillStyle = "#111";
      q.textAlign = "center";
      q.font = "bold 34px Arial";
      q.fillText("AUFZUGSNOTRUF", 165, 52);
      q.font = "17px Arial";
      q.fillText("Dieser Aufzug ist rund um die Uhr", 165, 86);
      q.fillText("mit einer Notrufzentrale verbunden.", 165, 108);
      q.textAlign = "left";
      q.font = "bold 19px Arial";
      ["1. Ruhe bewahren.", "2. Notruftaste 5 Sekunden", "    drücken.", "3. Die Sprechverbindung", "    kommt von selbst.", "4. Den Anweisungen der", "    Zentrale folgen."].forEach((t2, i) => q.fillText(t2, 26, 148 + i * 30));
      q.textAlign = "center";
      q.fillStyle = "#1d5fa8";
      q.font = "bold 26px Arial";
      q.fillText("Alhamdan Aufzüge", 165, 420);
    }), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    kleber.rotation.y = -Math.PI / 2;
    kleber.position.set(tx2 - 75e-4, 1.565, tz - 65e-4);
    kleber.userData.noHit = true;
    tab.add(kleber);
    this.label(tab, ["Tragkraft", "675 kg", "9 Personen"], tx2 - 75e-4, 1.785, tz, 0.085, 0.086, -Math.PI / 2, "#f4f4f0", "#111", 36);
    this.cyl(tab, M$1.brass, tx2 - 7e-3, 1.935, tz, 85e-4, 4e-3, "x", 16).userData.noHit = true;
    this.box(tab, M$1.dark, tx2 - 92e-4, 1.935, tz, 6e-4, 9e-3, 18e-4).userData.noHit = true;
    const lgMatt = new THREE.MeshStandardMaterial({ color: 1513498, roughness: 0.6, metalness: 0.2 });
    const lgFenster = new THREE.MeshStandardMaterial({ color: 16777215, roughness: 0.15, map: canvas$1(16, 512, (g) => {
      g.fillStyle = "#2a0608";
      g.fillRect(0, 0, 16, 512);
      for (let y = 4; y < 512; y += 8) {
        g.fillStyle = "#7a1a1c";
        g.beginPath();
        g.arc(8, y, 2.2, 0, 7);
        g.fill();
      }
    }) });
    const lgHit = (s) => ({ label: `Lichtgitter Seite ${s} (reinigen)`, use: () => this.act.repair("lg", s), info: () => ({
      titel: `B${s === "A" ? 12 : 13} Lichtgitter Tür ${s} (Sender/Empfänger)`,
      zustand: this.sim.lgDirty === s ? "Strahlen dauerhaft unterbrochen, Status-LED ROT (Leiste verschmutzt)" : "frei, Status-LED grün",
      spannung: this.sim.on() ? "24 V DC vom FSM-2" : "0 V",
      zweck: "Überwacht die Türöffnung. Ist ein Strahl unterbrochen, reversiert die Tür.",
      blatt: `Blatt ${s === "A" ? 12 : 13}`
    }) });
    const lgLeiste = (s, fenster) => {
      const bar = new THREE.Group();
      this.box(bar, lgMatt, 0, 0, 0, 0.016, 2, 0.016);
      this.box(bar, lgFenster, fenster * 83e-4, 0, 0, 6e-4, 1.92, 0.01);
      for (const y of [-1.01, 1.01]) this.box(bar, M$1.black, 0, y, 0, 0.019, 0.024, 0.019);
      this.label(bar, [fenster > 0 ? "TX" : "RX"], -fenster * 85e-4, 0.9, 0, 0.012, 0.09, -fenster * Math.PI / 2, "#c9ccce", "#111", 40).userData.noHit = true;
      this.hit(bar, lgHit(s));
      return bar;
    };
    for (const s of ["A", "B"]) {
      const sgn = s === "A" ? 1 : -1;
      const fest = lgLeiste(s, 1);
      fest.position.set(CX - DOOR_W / 2 + 0.01, 1.05, sgn * (D / 2 - 0.06));
      c.add(fest);
      const d = this.box(c, new THREE.MeshStandardMaterial({ color: 7035450, roughness: 1 }), CX - DOOR_W / 2 + 0.019, 0.7, sgn * (D / 2 - 0.06), 3e-3, 0.25, 0.014);
      this.hit(d, lgHit(s));
      this.lgDirt[s] = d;
    }
    const blatt = new THREE.MeshStandardMaterial({ roughness: 0.55, map: canvas$1(256, 1024, (q) => {
      q.fillStyle = "#" + M$1.ral7032.color.getHexString();
      q.fillRect(0, 0, 256, 1024);
      const linie2 = (x, y, h) => {
        q.fillStyle = "rgba(0,0,0,.42)";
        q.fillRect(x, y, 2, h);
        q.fillStyle = "rgba(255,255,255,.4)";
        q.fillRect(x + 2, y, 2, h);
      };
      for (const x of [103, 120, 136, 150]) linie2(x, 0, 975);
      q.fillStyle = "rgba(0,0,0,.42)";
      q.fillRect(103, 975, 51, 2);
      for (const x of [14, 238]) linie2(x, 0, 1024);
    }) });
    const mk2 = (sgn, dz) => this.box(c, M$1.steel, 0, DOOR_H / 2, sgn * (D / 2 + 0.01 + dz), DOOR_W / 2 + 0.02, DOOR_H, 0.025, true, true);
    this.carDoors = { A: { slow: mk2(1, 0), fast: mk2(1, 0.03) }, B: { slow: mk2(-1, 0), fast: mk2(-1, 0.03) } };
    for (const s of ["A", "B"]) {
      const h = {
        label: `Kabinentür ${s}`,
        info: () => ({
          titel: `S120.${s === "A" ? 1 : 2} Fahrkorbtürschalter ${s}`,
          zustand: this.sim.carDoor[s] < 0.01 ? "Kontakt GESCHLOSSEN" : "Kontakt OFFEN, Tür auf",
          zweck: "Meldet, dass die Kabinentür zu ist. Erst dann darf die Kabine fahren.",
          blatt: "Blatt 19"
        })
      };
      this.hit(this.carDoors[s].slow, h);
      this.hit(this.carDoors[s].fast, h);
      const sgn = s === "A" ? 1 : -1, Z2 = (a) => sgn * a, ta = new THREE.Group();
      c.add(ta);
      const mir = (x) => sgn > 0 ? x : 2 * CX - x;
      for (const p of [this.carDoors[s].slow, this.carDoors[s].fast])
        this.box(p, blatt, 0, 0, sgn * 0.0128, DOOR_W / 2 + 0.02, DOOR_H, 6e-4).userData.noHit = true;
      const xa = CX - 0.82, xb = CX + 0.6, xm = (xa + xb) / 2;
      const fx = mir(CX - 0.52), f0 = Math.max(xa, fx - 0.075), f1 = Math.min(xb, fx + 0.075);
      this.box(ta, M$1.ral7032, (xa + f0) / 2, 2.45, Z2(0.826), f0 - xa, 0.5, 4e-3);
      if (xb - f1 > 5e-3) this.box(ta, M$1.ral7032, (f1 + xb) / 2, 2.45, Z2(0.826), xb - f1, 0.5, 4e-3);
      this.box(ta, M$1.ral7032, (f0 + f1) / 2, 2.27, Z2(0.826), f1 - f0, 0.14, 4e-3);
      this.box(ta, M$1.ral7032, (f0 + f1) / 2, 2.585, Z2(0.826), f1 - f0, 0.23, 4e-3);
      this.box(ta, M$1.ral7032, xm, 2.698, Z2(0.85), xb - xa, 4e-3, 0.05);
      for (let x = xa + 0.06; x < xb; x += 0.08) this.cyl(ta, M$1.dark, x, 2.66, Z2(0.8282), 4e-3, 1e-3, "z", 8);
      for (const x of [xa + 0.3, xa + 0.62, xa + 0.95, xa + 1.2]) {
        this.box(ta, M$1.dark, x, 2.6, Z2(0.8283), 0.11, 0.03, 6e-4);
        this.box(ta, M$1.dark, x + 0.1, 2.6, Z2(0.8283), 0.04, 0.01, 6e-4);
      }
      this.box(ta, M$1.galv, xm, 2.31, Z2(0.85), xb - xa, 0.012, 0.04);
      const xp = xa + 0.1, xq = xb - 0.08, yr = 2.47, rr2 = 0.032, zr = 0.858;
      this.box(ta, M$1.galv, xq + 0.04, yr, Z2(0.833), 0.07, 0.06, 0.01);
      this.cyl(ta, M$1.galv, xq + 0.055, yr, Z2(0.842), 8e-3, 8e-3, "z", 6);
      const winkel = new THREE.MeshStandardMaterial({ color: 12168554, metalness: 0.7, roughness: 0.4 });
      this.cyl(ta, M$1.galv, xp, yr, Z2(0.8), 0.014, 0.05, "z", 12);
      this.box(ta, M$1.motorAlu, xp + 5e-3, yr, Z2(0.762), 0.075, 0.08, 0.06);
      this.cyl(ta, M$1.galv, xp - 0.04, yr, Z2(0.762), 0.036, 0.012, "x", 24);
      for (let i = 0; i < 6; i++) this.cyl(ta, M$1.dark, xp - 0.047, yr + 0.022 * Math.cos(i * 1.047), Z2(0.762 + 0.022 * Math.sin(i * 1.047)), 5e-3, 3e-3, "x", 8);
      this.cyl(ta, M$1.galv, xp + 0.105, yr, Z2(0.762), 0.0315, 0.125, "x", 24);
      this.cyl(ta, M$1.white, xp + 0.105, yr, Z2(0.762), 0.032, 0.06, "x", 24);
      this.cyl(ta, M$1.black, xp + 0.185, yr, Z2(0.762), 0.027, 0.034, "x", 20);
      this.box(ta, winkel, xp + 0.07, yr - 0.043, Z2(0.772), 0.2, 6e-3, 0.1);
      const ltg = (pts, r = 4e-3, m = M$1.black) => ta.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => V3(q[0], q[1], Z2(q[2])))), 24, r, 6), m));
      const gxl = CX - 0.24;
      ltg([[gxl - 0.21, 2.6, 0.76], [gxl - 0.27, 2.62, 0.755], [xp + 0.24, 2.55, 0.76], [xp + 0.2, yr + 5e-3, 0.762]]);
      ltg([[xp + 0.2, yr - 0.01, 0.762], [xp + 0.26, 2.41, 0.77], [gxl - 0.2, 2.45, 0.77]], 25e-4, M$1.white);
      this.box(ta, M$1.galv, mir(CX - 0.1), 2.5, Z2(0.832), 0.02, 0.03, 8e-3);
      verschmelzen(ta);
      ta.traverse((o) => {
        o.userData.noHit = true;
      });
      if (sgn < 0) {
        ta.scale.x = -1;
        ta.position.x = 2 * CX;
      }
      const scheibe = (x) => {
        const g = new THREE.Group();
        g.position.set(x, yr, Z2(zr));
        c.add(g);
        this.cyl(g, M$1.black, 0, 0, 0, rr2 - 1e-3, 0.022, "z", 28);
        this.cyl(g, M$1.black, 0, 0, sgn * -0.012, rr2 + 4e-3, 3e-3, "z", 28);
        this.cyl(g, M$1.galv, 0, 0, sgn * -0.015, 0.011, 4e-3, "z", 6);
        for (let i = 0; i < 4; i++) this.cyl(g, M$1.galv, 0.021 * Math.cos(i * 1.571), 0.021 * Math.sin(i * 1.571), sgn * -0.0145, 4e-3, 3e-3, "z", 8);
        verschmelzen(g);
        g.traverse((o) => {
          o.userData.noHit = true;
        });
        return g;
      };
      const rollen = [scheibe(mir(xp)), scheibe(mir(xq))];
      const zahn = () => {
        const t2 = canvas$1(16, 16, (q) => {
          q.fillStyle = "#1c1c1e";
          q.fillRect(0, 0, 16, 16);
          q.fillStyle = "#4a4a4e";
          q.fillRect(2, 0, 7, 16);
        });
        t2.wrapS = THREE.RepeatWrapping;
        t2.repeat.x = (xq - xp) / 8e-3;
        return t2;
      };
      const trume = [-rr2, rr2].map((dy) => {
        const t2 = zahn(), b = this.box(c, new THREE.MeshStandardMaterial({ map: t2, roughness: 0.8 }), mir((xp + xq) / 2), yr + dy, Z2(zr), xq - xp, 5e-3, 0.015);
        b.userData.noHit = true;
        return t2;
      });
      const GL = 44, TEIL = 0.019, fest = CX - 0.1, KR = 0.055, yo = 2.5, yu = 2.39, kz = Z2(0.836);
      const kette2 = new THREE.InstancedMesh(new THREE.BoxGeometry(TEIL * 0.82, 0.016, 0.02), M$1.black, GL);
      kette2.userData.noHit = true;
      kette2.frustumCulled = false;
      c.add(kette2);
      const gm = new THREE.Matrix4(), gq = new THREE.Quaternion(), gp = V3(0, 0, 0), eins = V3(1, 1, 1), nichts = V3(0, 0, 0);
      const bewegen = (o) => {
        for (const r of rollen) r.rotation.z = o / rr2;
        trume[0].offset.x = sgn * o / 8e-3;
        trume[1].offset.x = -sgn * o / 8e-3;
        const bogen = CX + 0.05 + o / 2, mit = CX - 0.45 + o, l1 = bogen - fest, l2 = l1 + Math.PI * KR, l3 = l2 + bogen - mit;
        for (let i = 0; i < GL; i++) {
          const d = (i + 0.5) * TEIL;
          let a = 0;
          if (d < l1) gp.set(fest + d, yo, kz);
          else if (d < l2) {
            a = -(d - l1) / KR;
            gp.set(bogen + KR * Math.sin(-a), (yo + yu) / 2 + KR * Math.cos(a), kz);
          } else {
            a = Math.PI;
            gp.set(bogen - (d - l2), yu, kz);
          }
          gq.setFromAxisAngle(EZ, a);
          kette2.setMatrixAt(i, gm.compose(gp, gq, d <= l3 ? eins : nichts));
        }
        kette2.instanceMatrix.needsUpdate = true;
      };
      bewegen(0);
      this.tuerAnim[s] = bewegen;
      for (const [p, schnell] of [[this.carDoors[s].slow, false], [this.carDoors[s].fast, true]]) {
        const hg = new THREE.Group();
        hg.position.y = DOOR_H / 2;
        p.add(hg);
        this.box(hg, M$1.ral7032, 0, 0.045, 0, 0.5, 0.09, 0.018);
        this.box(hg, M$1.black, 0, 0.145, 0, 0.5, 0.11, 0.02);
        this.box(hg, M$1.black, 0, 0.22, sgn * 0.0115, 0.5, 0.11, 2e-3);
        for (const x of [-0.23, 0.23]) this.cyl(hg, M$1.galv, x, 0.12, sgn * 0.0115, 8e-3, 4e-3, "z", 6);
        this.box(hg, M$1.galv, 0.225, 0.045, sgn * 0.0105, 0.02, 0.02, 3e-3);
        this.cyl(hg, M$1.galv, 0.245, 0.045, 0, 4e-3, 0.03, "x", 8);
        this.cyl(hg, M$1.black, 0.264, 0.045, 0, 8e-3, 0.012, "x", 12);
        for (const x of [-0.17, 0.17]) {
          this.cyl(hg, M$1.black, x, 0.25, 0, 0.022, 0.014, "z", 20);
          this.cyl(hg, M$1.galv, x, 0.25, sgn * 0.013, 8e-3, 2e-3, "z", 6);
        }
        this.box(hg, M$1.white, 0.12, 0.08, sgn * 0.0105, 0.07, 0.04, 5e-4);
        if (!schnell) {
          for (const x of [-0.2, 0.2]) {
            this.cyl(hg, M$1.black, x, 0.17, -sgn * 0.022, 0.025, 0.012, "y", 20);
            this.cyl(hg, M$1.galv, x, 0.18, -sgn * 0.022, 6e-3, 6e-3, "y", 6);
          }
          for (const dz of [-0.047, 3e-3]) this.box(hg, M$1.rail, 0, 0.17, sgn * dz, 0.4, 3e-3, 3e-3);
        } else {
          this.box(hg, M$1.galv, -0.215, 0.3, -sgn * 0.022, 0.012, 0.07, 0.02);
          this.box(hg, M$1.black, -0.224, 0.3, -sgn * 0.025, 8e-3, 0.03, 0.022);
          for (const dy of [-8e-3, 8e-3]) this.cyl(hg, M$1.brass, -0.24, 0.3 + dy, -sgn * 0.025, 25e-4, 0.026, "x", 8);
        }
        verschmelzen(hg);
        hg.traverse((o) => {
          o.userData.noHit = true;
        });
        if (schnell) {
          this.schwerter[s] = schwert(this, hg, sgn);
          const bar = lgLeiste(s, -1);
          bar.position.set(-0.243, 0, -sgn * 0.031);
          p.add(bar);
        }
      }
      const gx = mir(CX - 0.24), gz = sgn * 0.781;
      const ctl = this.box(c, M$1.galv, gx, 2.55, gz, 0.42, 0.25, 0.08);
      const etk = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.19), tsgEtikett);
      etk.position.set(0, 0, -sgn * 0.0406);
      etk.rotation.y = sgn > 0 ? Math.PI : 0;
      ctl.add(etk);
      const rip = new THREE.Group();
      ctl.add(rip);
      for (let i = 0; i < 9; i++) this.box(rip, M$1.galv, -0.18 + i * 0.045, -0.122, 0, 0.012, 0.012, 0.07);
      for (const x of [-0.214, 0.214]) {
        this.box(rip, M$1.galv, x, 0, 0, 0.012, 0.2, 0.06);
        for (const y of [-0.07, 0.07]) this.cyl(rip, M$1.dark, x, y, -sgn * 0.031, 5e-3, 2e-3, "z", 8);
      }
      verschmelzen(rip);
      const folie = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.045), new THREE.MeshStandardMaterial({ roughness: 0.4, map: canvas$1(660, 90, (q) => {
        q.fillStyle = "#141416";
        q.fillRect(0, 0, 660, 90);
        q.fillStyle = "#e8e8e8";
        q.font = "bold 20px Arial";
        q.textAlign = "center";
        q.fillText("ON", 30, 76);
        q.fillText("OFF", 84, 76);
        q.fillStyle = "#3a0c0a";
        q.fillRect(122, 14, 92, 60);
        q.fillStyle = "#ff3a1e";
        q.font = "bold 50px monospace";
        q.fillText("CL", 168, 62);
        q.fillStyle = "#e8e8e8";
        q.font = "bold 18px Arial";
        ["AUTO", "MAN", "PROG"].forEach((t2, i) => {
          q.fillText(t2, 262 + i * 66, 76);
          q.fillStyle = i ? "#333" : "#ff2a1a";
          q.beginPath();
          q.arc(262 + i * 66, 34, 9, 0, 7);
          q.fill();
          q.fillStyle = "#e8e8e8";
        });
        for (let i = 0; i < 4; i++) {
          q.fillStyle = "#55585c";
          q.fillRect(450 + i * 40, 24, 30, 30);
          q.fillStyle = "#e8e8e8";
          q.fillText(String(i + 1), 465 + i * 40, 76);
        }
        q.fillStyle = "#fff";
        q.fillRect(608, 20, 46, 40);
        q.fillStyle = "#111";
        q.font = "bold 12px Arial";
        q.fillText("Alhamdan", 631, 44);
      }) }));
      folie.rotation.x = -Math.PI / 2;
      folie.rotation.z = sgn > 0 ? Math.PI : 0;
      folie.position.set(0, 0.1256, -sgn * 0.018);
      folie.userData.noHit = true;
      ctl.add(folie);
      this.box(c, M$1.galv, gx, 2.679, sgn * 0.815, 0.4, 4e-3, 0.014);
      const lx2 = sgn > 0 ? CX + 0.3 : -0.187, lz = sgn * 0.797;
      const lgs = new THREE.Group();
      c.add(lgs);
      this.box(lgs, M$1.black, lx2, 2.53, lz, 0.21, 0.105, 0.055);
      this.box(lgs, M$1.black, lx2, 2.605, sgn * 0.821, 0.21, 0.045, 6e-3);
      for (const dx of [-0.09, 0.09]) for (const dy of [2.49, 2.605]) this.cyl(lgs, M$1.galv, lx2 + dx, dy, sgn * (dy > 2.6 ? 0.817 : 0.768), 5e-3, 3e-3, "z", 8);
      this.label(lgs, ["TX / RX INPUT"], lx2 - 0.04, 2.55, sgn * 0.7693, 0.09, 0.02, sgn > 0 ? Math.PI : 0, "#f4f4f0", "#111", 40).userData.noHit = true;
      const linse = this.cyl(lgs, new THREE.MeshStandardMaterial({ color: 14680036, emissive: 2271795, roughness: 0.2 }), lx2 + sgn * -0.06, 2.515, sgn * 0.768, 0.012, 6e-3, "z", 20);
      this.lgLeds.push([s, linse]);
      linse.userData.einzeln = true;
      verschmelzen(lgs);
      this.hit(lgs, { label: `Lichtgitter-Steuergerät Tür ${s}`, info: () => ({
        titel: `Lichtgitter-Steuergerät Tür ${s}`,
        zustand: !this.sim.antrieb() ? "ohne Spannung" : this.sim.lgDirty === s ? "Linse ROT: Strahlen unterbrochen" : "Linse grün: frei",
        spannung: this.sim.antrieb() ? "230 V AC über F5" : "0 V",
        zweck: "Wertet Sender- und Empfängerleiste dieser Tür aus und meldet „frei“ an den Inspektionskasten.",
        blatt: `Blatt ${s === "A" ? 12 : 13}`
      }) });
      const kx = CX - 0.52;
      const tk = this.box(c, M$1.dark, kx, 2.4, sgn * 0.84, 0.06, 0.03, 0.025);
      this.box(tk, new THREE.MeshStandardMaterial({ color: 14542570, transparent: true, opacity: 0.45 }), 0, 0, -sgn * 0.014, 0.052, 0.024, 4e-3);
      this.box(tk, winkel, 0, 0, -sgn * 5e-4 + sgn * -0.0105, 0.085, 0.055, 2e-3);
      for (const dx of [-0.036, 0.036]) for (const dy of [-0.021, 0.021]) this.cyl(tk, M$1.galv, dx, dy, -sgn * 0.013, 4e-3, 3e-3, "z", 8);
      this.box(tk, M$1.yellow, -0.052, 0, -sgn * 0.013, 0.016, 0.016, 1e-3);
      this.ankern(s === "A" ? "S120.1" : "S120.2", tk, "korb");
      this.ankern(s === "A" ? "TA" : "TB", ctl, "korb");
      this.hit(tk, {
        label: `S120.${s === "A" ? 1 : 2} Fahrkorbtürkontakt ${s} (tauschen)`,
        use: () => this.act.repair("tkb", s),
        info: () => {
          const i = this.sim.idx(s === "A" ? "S120.1" : "S120.2"), L = this.sim.live(), v = (b) => b ? "230 V AC" : "0 V";
          return {
            titel: `S120.${s === "A" ? 1 : 2} Fahrkorbtürschalter ${s}`,
            zustand: s === "B" && this.sim.tkbBad ? "Kontakt OFFEN, obwohl die Tür zu ist: Kontakt defekt" : this.sim.carDoor[s] < 0.01 ? "Kontakt GESCHLOSSEN" : "Kontakt OFFEN, Tür auf",
            spannung: `Eingang ${v(L[i])}, Ausgang ${v(L[i + 1])} (gegen N)`,
            zweck: "Meldet: Kabinentür zu. Liegt vorher Spannung an und danach nicht, obwohl die Tür zu ist, ist der Kontakt defekt.",
            blatt: "Blatt 19"
          };
        }
      });
      this.hit(ctl, { label: `Türsteuergerät ${s}`, info: () => ({
        titel: `Türantrieb ${s}, Steuergerät DC-PWM`,
        zustand: this.sim.carDoor[s] > 0.01 ? "Tür bewegt sich / offen" : "Tür geschlossen, Antrieb hält zu",
        spannung: this.sim.antrieb() ? "Versorgung 230 V AC über F5" : "0 V (keine Versorgung)",
        zweck: "Öffnet und schließt die Kabinentür, die Schachttür wird über das Schwert mitgenommen.",
        blatt: `Blatt ${s === "A" ? 12 : 13}`
      }) });
      const haube = new THREE.Group(), hx = mir(CX - 0.395);
      c.add(haube);
      this.box(haube, M$1.galv, 0, 0, -sgn * 0.055, 0.84, 3e-3, 0.11);
      this.box(haube, M$1.galv, 0, -0.135, -sgn * 0.11, 0.82, 0.27, 3e-3);
      for (const dx of [-0.39, 0.39]) {
        this.cyl(haube, M$1.rail, dx, 4e-3, -sgn * 0.03, 9e-3, 6e-3, "y", 6);
        this.cyl(haube, M$1.rail, dx, -0.05, -sgn * 0.113, 9e-3, 6e-3, "z", 6);
      }
      this.box(haube, M$1.yellow, sgn * 0.1, 25e-4, -sgn * 0.055, 0.13, 1e-3, 0.09);
      this.label(haube, ["⚠ Vor Arbeiten am Antrieb", "Spannung abschalten"], sgn * -0.08, -0.13, -sgn * 0.1125, 0.21, 0.09, sgn > 0 ? Math.PI : 0, "#f4f4f0", "#8c1210", 30).userData.noHit = true;
      verschmelzen(haube);
      let ab2 = false;
      const haubeLage = () => {
        if (ab2) {
          haube.position.set(CX + 0.01, sgn > 0 ? 2.601 : 2.595, sgn > 0 ? -0.465 : -0.195);
          haube.rotation.x = -sgn * Math.PI / 2;
        } else {
          haube.position.set(hx, 2.702, sgn * 0.823);
          haube.rotation.x = 0;
        }
      };
      haubeLage();
      this.hit(haube, {
        label: `Haube Türantrieb ${s} (abnehmen / aufsetzen)`,
        use: () => {
          ab2 = !ab2;
          haubeLage();
          this.act.toast(ab2 ? "Haube abgenommen, sie liegt auf dem Dach an Seite B." : "Haube wieder aufgesetzt.");
        },
        info: () => ({ titel: "Schutzhaube Türantrieb", zustand: ab2 ? "abgenommen" : "montiert", zweck: "Deckt Steuergerät und Motor gegen herabfallende Teile und Berührung ab." })
      });
    }
    const roofY = 2.4;
    const da = new THREE.Group();
    c.add(da);
    this.box(da, M$1.blue, CX, roofY + 3e-3, 0, W - 0.02, 6e-3, D - 0.02);
    for (const x of [CX - 0.42, CX + 0.42]) this.box(da, M$1.blue, x, roofY + 9e-3, 0, 0.05, 6e-3, D - 0.03);
    for (const sg2 of [1, -1]) {
      this.box(da, M$1.blue, CX, roofY + 9e-3, sg2 * 0.27, W - 0.03, 6e-3, 0.05);
      for (let i = 0; i < 4; i++) this.box(da, M$1.blue, CX, roofY + 9e-3, sg2 * (0.63 + i * 0.05), W - 0.05, 6e-3, 0.016);
      for (const x of [CX - 0.36, CX - 0.03, CX + 0.12, CX + 0.52]) {
        this.box(da, M$1.ral7032, x, roofY + 0.055, sg2 * 0.819, 0.09, 0.1, 4e-3);
        this.box(da, M$1.ral7032, x, roofY + 0.014, sg2 * 0.775, 0.09, 4e-3, 0.09);
        for (let i = 0; i < 4; i++) this.cyl(da, M$1.dark, x, roofY + 0.03 + i * 0.018, sg2 * 0.8165, 5e-3, 1e-3, "z", 8);
        for (const dx of [-0.02, 0.02]) this.cyl(da, M$1.galv, x + dx, roofY + 0.018, sg2 * 0.76, 0.0115, 4e-3, "y", 12);
      }
    }
    for (const [x, z] of [[-0.3, 0.45], [0.3, 0.45], [-0.3, -0.45], [0.3, -0.45], [-0.3, 0], [0.3, 0], [0, 0.45]]) {
      this.box(da, M$1.galv, CX + x, roofY + 0.031, z, 0.13, 0.05, 0.13);
      for (const s of [-1, 1]) for (const dz of [-0.035, 0, 0.035]) this.box(da, M$1.dark, CX + x + s * 0.0655, roofY + 0.031, z + dz, 1e-3, 0.03, 0.01);
      this.cyl(da, M$1.galv, CX + x, roofY + 0.064, z, 4e-3, 0.016, "y", 8);
      this.box(da, M$1.galv, CX + x, roofY + 0.073, z, 0.022, 8e-3, 4e-3);
    }
    for (const x of [x0 - 0.021, x1 + 0.021]) this.box(da, M$1.blue, x, 1.195, 0, 0.04, 2.67, 0.15);
    for (const sg2 of [1, -1]) {
      this.box(da, M$1.blue, CX, roofY + 0.07, sg2 * 0.103, W + 0.08, 0.14, 6e-3);
      for (const y of [3e-3, 0.137]) this.box(da, M$1.blue, CX, roofY + y + 1e-3, sg2 * 0.125, W + 0.08, 8e-3, 0.05);
      for (const x of [x0 + 0.1, x1 - 0.1]) {
        this.box(da, M$1.blue, x, roofY + 0.075, sg2 * 0.165, 0.09, 0.12, 8e-3);
        this.box(da, M$1.blue, x, roofY + 0.04, sg2 * 0.21, 0.09, 8e-3, 0.09);
        this.cyl(da, M$1.black, x, roofY + 0.022, sg2 * 0.21, 0.05, 0.028, "y", 20);
        this.cyl(da, M$1.brass, x, roofY + 8e-3, sg2 * 0.21, 0.06, 4e-3, "y", 3);
        this.cyl(da, M$1.galv, x, roofY + 0.05, sg2 * 0.21, 0.012, 0.012, "y", 6);
      }
    }
    for (const [x, b] of [[x0 + 0.02, 0.13], [x1 - 0.02, 0.13], [0.44, 0.07]]) {
      this.box(da, M$1.blue, x, roofY + 0.1375, 0, b, 7e-3, 0.33);
      for (const z of [-0.13, -0.11, 0.11, 0.13]) this.cyl(da, M$1.galv, x, roofY + 0.144, z, 9e-3, 6e-3, "y", 6);
    }
    const guss = new THREE.MeshStandardMaterial({ color: 12172737, metalness: 0.75, roughness: 0.45 });
    const oel = new THREE.MeshStandardMaterial({ color: 4176046, roughness: 0.2, transparent: true, opacity: 0.6 });
    for (const [xu, tip2, aus] of [[x0 - 0.041, CX - 0.703, -1], [x1 + 0.041, CX + 0.673, 1]]) {
      const xb = tip2 - aus * 2e-3, xe = tip2 + aus * 0.037;
      this.box(da, guss, (xu + xb) / 2, roofY + 0.04, 0, Math.abs(xb - xu), 0.12, 0.1);
      this.box(da, guss, (xu + xb) / 2, roofY + 0.102, 0, Math.abs(xb - xu), 4e-3, 0.02);
      for (const z of [-0.02, 0.02]) this.box(da, guss, (xb + xe) / 2, roofY + 0.04, z, 0.039, 0.12, 0.02);
      this.box(da, guss, xu + aus * 4e-3, roofY + 0.04, 0, 8e-3, 0.13, 0.11);
      for (const z of [-0.043, 0.043]) this.cyl(da, M$1.dark, xu + aus * 0.01, roofY + 0.09, z, 8e-3, 6e-3, "x", 6);
      const ox = tip2 + aus * 0.018;
      if (aus > 0) {
        const zg = new THREE.Group();
        c.add(zg);
        for (const s of [-1, 1]) {
          this.box(zg, M$1.black, 0.645, roofY + 0.2275, s * 0.0635, 4e-3, 0.165, 0.103);
          for (const y of [0.146, 0.309]) this.box(zg, M$1.black, 0.606, roofY + y, s * 0.0635, 0.078, 4e-3, 0.103);
          for (const y of [0.17, 0.215]) this.cyl(zg, M$1.galv, 0.641, roofY + y, s * 0.03, 7e-3, 6e-3, "x", 6);
          this.cyl(zg, M$1.galv, 0.6, roofY + 0.151, s * 0.032, 8e-3, 6e-3, "y", 6);
          this.cyl(zg, M$1.galv, 0.6, roofY + 0.302, s * 0.032, 8e-3, 0.01, "y", 6);
          this.box(zg, M$1.dark, 0.6395, roofY + 0.265, s * 0.045, 7e-3, 0.05, 0.022);
          for (const y of [0.258, 0.272]) this.cyl(zg, M$1.red, 0.63, roofY + y, s * 0.036, 35e-4, 0.018, "x", 8);
        }
        verschmelzen(zg);
        this.hit(zg, { label: "S27/S28 Zonenschalter", info: () => ({
          titel: "S27 (Tür A) und S28 (Tür B) Zonenschalter",
          zustand: this.sim.inZone() ? "Kabine in der Türzone" : "außerhalb der Türzone",
          spannung: this.sim.on() ? "24 V DC vom FSM-2 (X14.1 und X14.4)" : "0 V",
          zweck: "Zwei flache Magnetschalter links und rechts vom Schienenkopf. Sie melden über X14 im Inspektionskasten und X30.7/X30.19 im Hängekabel, dass die Kabine in der Türzone steht.",
          blatt: "Blatt 19"
        }) });
        this.box(da, M$1.white, 0.598, roofY + 0.339, 0, 0.11, 0.055, 0.17);
        this.box(da, M$1.white, 0.598, roofY + 0.369, 0, 0.114, 5e-3, 0.176);
      } else {
        this.box(da, oel, ox, roofY + 0.17, 0, 0.1, 0.13, 0.11);
        this.box(da, M$1.brass, ox, roofY + 0.12, 0, 0.094, 0.026, 0.104);
        this.box(da, M$1.black, ox, roofY + 0.241, 0, 0.11, 0.012, 0.12);
      }
    }
    verschmelzen(da);
    const lochMat = (hoch) => {
      const t2 = canvas$1(64, 64, (q) => {
        q.fillStyle = "#b7bbbe";
        q.fillRect(0, 0, 64, 64);
        q.fillStyle = "#17191b";
        q.beginPath();
        if (hoch) q.roundRect(23, 10, 18, 44, 9);
        else q.roundRect(10, 23, 44, 18, 9);
        q.fill();
      });
      t2.wrapS = t2.wrapT = THREE.RepeatWrapping;
      return new THREE.MeshStandardMaterial({ map: t2, metalness: 0.5, roughness: 0.5 });
    };
    const lochH = lochMat(true), lochQ = lochMat(false), gg = new THREE.Group();
    c.add(gg);
    const schiene = (hoch, len, x, y, z) => {
      const m = this.box(gg, hoch ? lochH : lochQ, x, y, z, 0.041, hoch ? len : 0.041, hoch ? 0.041 : len), uv = m.geometry.attributes.uv;
      for (let i = 0; i < uv.count; i++) if (hoch) uv.setY(i, uv.getY(i) * len / 0.05);
      else uv.setX(i, uv.getX(i) * len / 0.05);
    };
    const gel = (x, za, zb) => {
      const L = zb - za;
      for (let i = 0; i < 4; i++) schiene(true, 0.7, x, roofY + 0.35, za + i * L / 3);
      for (const [h, a, b] of [[0.7, za, zb], [0.4, za, -0.17], [0.4, 0.17, zb], [0.085, za, -0.17], [0.085, 0.17, zb]]) {
        if (b - a < 0.05) continue;
        schiene(false, b - a + 0.041, x, roofY + h, (a + b) / 2);
      }
      for (let i = 0; i < 4; i++) this.cyl(gg, M$1.galv, x + (x < CX ? 0.022 : -0.022), roofY + 0.7, za + i * L / 3, 8e-3, 4e-3, "x", 12);
      this.label(c, ["Nicht über das Geländer beugen"], x + (x < CX ? 0.0212 : -0.0212), roofY + 0.7, (za + zb) / 2, Math.min(0.35, L / 3 - 0.035), 0.03, x < CX ? Math.PI / 2 : -Math.PI / 2, "#f2c200", "#111", 26).userData.noHit = true;
    };
    gel(x0 + 0.05, -0.72, 0.72);
    gel(x1 - 0.05, -0.1, 0.72);
    verschmelzen(gg);
    this.nrtUpdate = buildNrt(this, c, roofY);
    const px2 = CX + 0.25, py = roofY + 0.42, fz = 0.28, YP = (d) => (0.2 - d) * 2e3;
    const pg = new THREE.Group(), pi = new THREE.Group();
    c.add(pg);
    pg.add(pi);
    pg.rotation.set(-Math.PI / 2, 0, Math.PI);
    pi.position.set(-px2, -py, -0.25);
    this.box(pi, M$1.black, px2, py, 0.22, 0.121, 0.396, 0.06);
    const pend = new THREE.Mesh(new RoundedBoxGeometry(0.125, 0.4, 0.03, 3, 0.014), M$1.yellow);
    pend.position.set(px2, py, 0.265);
    pi.add(pend);
    const druck2 = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.374), new THREE.MeshStandardMaterial({ roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1, map: canvas$1(200, 748, (g) => {
      g.fillStyle = "#f2c200";
      g.fillRect(0, 0, 200, 748);
      g.translate(0, -26);
      g.fillStyle = "#1a1a1a";
      g.textAlign = "center";
      g.font = "bold 15px Arial";
      g.fillText("0  NORMAL", 100, YP(0.183));
      g.fillText("I  INSPEKTION", 100, YP(0.094));
      g.font = "bold 14px Arial";
      g.fillText("AUF", 54, YP(0.036));
      g.fillText("AB", 146, YP(0.036));
      g.font = "bold 22px Arial";
      "STOP".split("").forEach((ch, i) => {
        g.fillText(ch, 10, 368 + i * 30);
        g.fillText(ch, 190, 368 + i * 30);
      });
      g.font = "bold 12px Arial";
      g.fillText("COMMON", 64, YP(-0.065));
      g.fillText("SCHNELL", 140, YP(-0.065));
      g.font = "11px Arial";
      g.fillText("230 V AC / 10 A", 100, YP(-0.112));
      g.font = "bold 20px Arial";
      g.fillText("FST-2", 100, 766);
    }) }));
    druck2.position.set(px2, py, fz + 4e-4);
    pi.add(druck2);
    druck2.userData.noHit = true;
    for (const [dx, dy] of [[-0.049, 0.186], [0.049, 0.186], [-0.049, -0.186], [0.049, -0.186]]) this.cyl(pi, M$1.galv, px2 + dx, py + dy, fz + 1e-3, 4e-3, 2e-3, "z", 8);
    this.cyl(pi, M$1.black, px2, py + 0.21, 0.25, 0.014, 0.024, "y", 12);
    this.cyl(pi, M$1.yellow, px2, py + 0.14, fz + 8e-3, 0.03, 0.016, "z", 24);
    this.cyl(pi, M$1.dark, px2, py + 0.14, fz + 0.0165, 0.023, 2e-3, "z", 24);
    this.cyl(pi, M$1.black, px2, py + 0.14, fz + 0.022, 0.014, 0.012, "z", 18);
    this.ankern("S9", pend, "korb");
    this.hit(pend, { label: "Inspektionssteuerbirne", info: () => ({
      titel: "Inspektionssteuerbirne (S15, S16, S17, S19, S9)",
      zustand: this.sim.insp ? "Inspektion EIN" : "Inspektion AUS",
      zweck: "Fahren vom Dach aus: Schalter auf Inspektion, dann Freigabe + AUF oder AB halten. Max. 0,63 m/s.",
      blatt: "Blatt 16"
    }) });
    for (const dx of [-0.036, 0.036]) this.box(pi, M$1.yellow, px2 + dx, py - 0.01, fz + 9e-3, 0.014, 0.06, 0.018);
    this.roofStopHead = this.cyl(pi, M$1.red.clone(), px2, py - 0.01, fz + 0.022, 0.028, 0.02, "z", 28);
    for (const dx of [-0.017, 0.017]) this.box(this.roofStopHead, M$1.teal, dx, 0, 98e-4, 8e-3, 9e-3, 1e-3).userData.noHit = true;
    this.hit(this.roofStopHead, { label: "S77.5 NOT-STOP Fahrkorbdach", use: () => {
      const g = this.sim.glied("S77.5");
      g.closed = !g.closed;
      this.act.toast(g.closed ? "S77.5 entriegelt" : "S77.5 gedrückt");
    }, info: () => this.gliedInfo("S77.5") });
    this.gliedObj["S77.5"] = this.roofStopHead;
    this.ankern("S77.5", this.roofStopHead, "korb");
    this.inspHandle = this.box(pi, M$1.black, px2, py + 0.14, fz + 0.03, 0.032, 8e-3, 0.012);
    this.hit(this.inspHandle, { label: "Schalter Inspektion S15 (NORMAL / INSPEKTION)", use: () => {
      this.sim.insp = !this.sim.insp;
      this.act.toast(this.sim.insp ? "Inspektion EIN" : "Inspektion AUS");
    }, info: () => this.gliedInfo("S15") });
    this.ankern("S15", this.inspHandle, "korb");
    for (const [lab, dir, dx, mat, bg, fg, pf] of [["AUF", "up", -0.023, M$1.white, "#f4f4f0", "#111", "↑"], ["AB", "down", 0.023, M$1.dark, "#2a2a2a", "#ddd", "↓"]]) {
      this.cyl(pi, M$1.black, px2 + dx, py + 0.07, fz + 4e-3, 0.019, 8e-3, "z", 20);
      const b = this.cyl(pi, mat, px2 + dx, py + 0.07, fz + 0.01, 0.014, 0.012, "z", 20);
      this.label(pi, [pf], px2 + dx, py + 0.07, fz + 0.0162, 0.016, 0.016, 0, bg, fg, 48).userData.noHit = true;
      this.hit(b, { label: `Inspektion ${lab} (gedrückt halten, inkl. Freigabe)`, hold: (d) => {
        this.sim.held = d ? dir : null;
        if (d && !this.sim.insp) this.act.toast("Ohne Inspektion EIN passiert nichts.");
      } });
    }
    this.box(pi, M$1.black, px2, py - 0.09, fz + 3e-3, 0.082, 0.034, 6e-3);
    this.box(pi, M$1.blue, px2 - 0.019, py - 0.09, fz + 8e-3, 0.036, 0.026, 8e-3);
    this.box(pi, M$1.white, px2 + 0.019, py - 0.09, fz + 8e-3, 0.036, 0.026, 8e-3);
    this.box(pi, M$1.black, px2, py - 0.15, fz + 6e-3, 0.066, 0.06, 0.012);
    this.box(pi, M$1.black, px2, py - 0.145, fz + 0.016, 0.058, 0.04, 8e-3);
    this.cyl(pi, M$1.dark, px2, py - 0.122, fz + 0.016, 4e-3, 0.06, "x", 8);
    this.korb = buildInspektion(this, c, pg);
    for (const [T2, a] of [[CX - 0.703, 1], [CX + 0.673, -1]]) {
      const fg = new THREE.Group();
      c.add(fg);
      const xa = T2 - a * 0.045, xb = T2 + a * 0.065, xm = (xa + xb) / 2, bw = Math.abs(xb - xa);
      for (const sz of [1, -1]) {
        this.box(fg, M$1.galv, xm, -0.3, sz * 0.046, bw, 0.2, 0.068);
        for (const [dx, dy] of [[-0.03, 0.065], [0.03, 0.065], [-0.03, -0.065], [0.03, -0.065], [0, -0.03]]) this.cyl(fg, M$1.black, xm + dx, -0.3 + dy, sz * 0.081, 0.011, 4e-3, "z", 16);
        this.box(fg, M$1.white, xm, -0.28, sz * 0.0803, 0.03, 0.05, 1e-3);
      }
      const fv = this.box(fg, M$1.galv, (T2 + a * 4e-3 + xb) / 2, -0.3, 0, Math.abs(xb - T2 - a * 4e-3), 0.2, 0.024);
      fv.userData.einzeln = true;
      for (const dz of [-0.05, 0.05]) this.cyl(fg, M$1.galv, xm, -0.197, dz, 9e-3, 6e-3, "y", 6);
      this.box(fg, M$1.blue, a > 0 ? x0 - 0.021 : x1 + 0.021, -0.17, 0, 0.04, 0.06, 0.15);
      const xe = T2 - a * 0.037;
      this.box(fg, guss, (xb + T2 + a * 2e-3) / 2, -0.46, 0, Math.abs(xb - T2 - a * 2e-3), 0.1, 0.1);
      for (const z of [-0.02, 0.02]) this.box(fg, guss, (T2 + xe) / 2, -0.46, z, 0.039, 0.1, 0.02);
      this.box(fg, guss, xb + a * 6e-3, -0.46, 0, 0.012, 0.09, 0.012);
      for (const z of [-0.034, 0.034]) this.cyl(fg, M$1.galv, xb + a * 4e-3, -0.46, z, 9e-3, 8e-3, "x", 6);
      const kn = new THREE.Shape([[0.075, 0.06], [0.04, 0.1], [-0.03, 0.1], [-0.055, 0.075], [-0.055, 0.014], [3e-3, 0.014], [3e-3, -0.014], [-0.055, -0.014], [-0.055, -0.075], [-0.03, -0.1], [0.04, -0.1], [0.075, -0.06]].map(([x, z]) => new THREE.Vector2(T2 + a * x, z)));
      for (const [x, z] of [[-0.02, 0.07], [-0.02, -0.07], [0.045, 0.06], [0.045, -0.06]]) kn.holes.push(new THREE.Path().absarc(T2 + a * x, z, 9e-3, 0, Math.PI * 2, true));
      const kp = new THREE.Mesh(new THREE.ExtrudeGeometry(kn, { depth: 6e-3, bevelEnabled: false, curveSegments: 6 }).rotateX(Math.PI / 2), M$1.blue);
      kp.position.y = -0.4015;
      fg.add(kp);
      this.box(fg, M$1.galv, xb + a * 3e-3, -0.3275, 0, 6e-3, 0.145, 0.2);
      for (const z of [-0.082, 0.082]) for (const y of [-0.28, -0.378]) this.cyl(fg, M$1.black, xb + a * 0.01, y, z, 0.013, 0.01, "x", 6);
      verschmelzen(fg);
      this.hit(fg, { label: "Fangvorrichtung", info: () => this.gliedInfo("S7.1") });
      if (a < 0) this.ankern("S7.1", fv, "korb");
    }
    for (const px22 of [ROPE_L + CAR_PR, ROPE_R - CAR_PR]) {
      const r = new THREE.Group();
      r.position.set(px22, -0.45, CAR_RZ);
      c.add(r);
      this.rollen.push([r, "z", 1 / CAR_PR]);
      this.cyl(r, M$1.yellow, 0, 0, 0, CAR_PR - 3e-3, 0.13, "z", 32);
      for (let k2 = 0; k2 < 7; k2++) this.cyl(r, M$1.dark, 0, 0, RZ$1(k2) - CAR_RZ, CAR_PR - 2e-3, 5e-3, "z", 32);
      for (const dz of [-0.068, 0.068]) this.cyl(r, M$1.yellow, 0, 0, dz, CAR_PR + 6e-3, 6e-3, "z", 32);
      for (const dz of [-0.0715, 0.0715]) for (let i = 0; i < 4; i++) this.cyl(r, M$1.dark, 0.055 * Math.cos(i * Math.PI / 2), 0.055 * Math.sin(i * Math.PI / 2), dz, 0.022, 1e-3, "z", 12);
      verschmelzen(r);
      this.cyl(c, M$1.galv, px22, -0.45, CAR_RZ, 0.02, 0.16, "z");
      this.cyl(c, M$1.blue, px22 + (px22 < CX ? -0.083 : 0.083), -0.533, CAR_RZ, 0.01, 0.19, "z", 12);
      this.box(c, M$1.blue, px22, -0.33, CAR_RZ, 0.06, 0.1, 0.2);
      this.box(c, M$1.galv, px22 + (px22 < CX ? 0.06 : -0.06), -0.4, CAR_RZ, 4e-3, 0.12, 0.15);
    }
    this.box(c, M$1.galv, (ROPE_L + ROPE_R) / 2, -0.578, CAR_RZ, ROPE_R - ROPE_L + 0.06, 4e-3, 0.2);
    for (const dz of [-0.09, 0.09]) for (const px22 of [ROPE_L, CX - 0.2, CX + 0.2, ROPE_R]) this.cyl(c, M$1.dark, px22, -0.581, CAR_RZ + dz, 8e-3, 3e-3, "y", 6);
    for (const px22 of [ROPE_L - 0.025, ROPE_R + 0.025]) this.box(c, M$1.galv, px22, -0.515, CAR_RZ, 4e-3, 0.125, 0.2);
    this.box(c, M$1.blue, CX, -0.33, CAR_RZ, 1.1, 0.06, 0.12);
    const gs = [];
    for (let k2 = 0; k2 < 7; k2++) {
      const z = RZ$1(k2), a = ROPE_L + CAR_PR, b = ROPE_R - CAR_PR;
      gs.push(
        seilTube(new Bogen(V3(a, -0.45, z), EX, EY, CAR_PR, Math.PI, 1.5 * Math.PI), 10),
        seilTube(new THREE.LineCurve3(V3(a, -0.55, z), V3(b, -0.55, z)), 1),
        seilTube(new Bogen(V3(b, -0.45, z), EX, EY, CAR_PR, 1.5 * Math.PI, 2 * Math.PI), 10)
      );
    }
    const sk = new THREE.Mesh(mergeGeometries(gs), M$1.rope);
    sk.userData.noHit = true;
    sk.raycast = () => {
    };
    c.add(sk);
  }
  gliedInfo(bmk) {
    const s = this.sim, i = s.idx(bmk), g = s.chain[i], L = s.live();
    const v = (b) => b ? "230 V AC" : "0 V";
    return {
      titel: `${g.bmk} ${g.name}`,
      zustand: g.closed ? "Kontakt GESCHLOSSEN" : "Kontakt OFFEN",
      spannung: `Eingang ${v(L[i])}, Ausgang ${v(L[i + 1])} (gegen N)`,
      zweck: g.zweck,
      blatt: `${g.blatt}, Ort: ${g.ort}`
    };
  }
  // ---------- Gegengewicht ----------
  buildCounterweight() {
    const g = this.cw;
    this.scene.add(g);
    const x = CW_X;
    const st = new THREE.Group();
    g.add(st);
    for (const z of [-0.33, 0.33]) this.box(st, M$1.blue, x, 1.4, z, 0.12, 2.8, 0.04);
    this.box(st, M$1.blue, x, 2.75, 0, 0.12, 0.1, 0.7);
    for (const e of [-1, 1]) {
      this.box(st, M$1.blue, x + e * 0.055, 0.06, 0, 0.01, 0.12, 0.7);
      for (const z of [-0.31, -0.27, -0.07, 0.07, 0.27, 0.31]) for (const y of [0.035, 0.085]) this.cyl(st, M$1.galv, x + e * 0.0625, y, z, 9e-3, 6e-3, "x", 6);
    }
    this.box(st, M$1.blue, x, 1e-3, 0, 0.13, 0.018, 0.16);
    this.cyl(st, M$1.dark, x, -83e-4, 0, 0.012, 6e-4, "y", 16);
    const lagen = (farbe2, n) => new THREE.MeshStandardMaterial({ roughness: 0.75, map: canvas$1(64, 1024, (q) => {
      q.fillStyle = farbe2;
      q.fillRect(0, 0, 64, 1024);
      const h = 1024 / n;
      for (let i = 0; i < n; i++) {
        q.fillStyle = `rgba(${rnd() < 0.5 ? "40,16,10" : "225,150,120"},${0.05 + rnd() * 0.14})`;
        q.fillRect(0, i * h, 64, h);
        q.fillStyle = "rgba(25,10,8,0.65)";
        q.fillRect(0, i * h, 64, Math.max(1, h * 0.16));
      }
    }) });
    this.box(st, lagen("#a5483a", 170), x, 1.17, 0, 0.098, 2.1, 0.61);
    this.box(st, lagen("#cfc4a4", 9), x, 2.33, 0, 0.1, 0.22, 0.615);
    this.box(st, M$1.blue, x, 2.445, 0, 0.09, 6e-3, 0.61);
    for (const e of [-1, 1]) this.box(st, M$1.blue, x + e * 0.042, 2.465, 0, 6e-3, 0.04, 0.61);
    for (const z of [-0.285, 0.285]) {
      this.box(st, M$1.galv, x, 2.462, z, 0.07, 0.028, 0.045);
      this.cyl(st, M$1.galv, x, 2.485, z, 0.01, 0.022, "y", 6);
    }
    verschmelzen(st);
    const r = new THREE.Group();
    r.position.set(x, CW_PY, CW_PZ);
    g.add(r);
    this.rollen.push([r, "x", -1 / CW_PR]);
    this.cyl(r, M$1.yellow, 0, 0, 0, CW_PR - 3e-3, 0.09, "x", 32);
    for (let k2 = 0; k2 < 7; k2++) this.cyl(r, M$1.dark, XC(k2) - x, 0, 0, CW_PR - 15e-4, 5e-3, "x", 32);
    for (const dx of [-0.0455, 0.0455]) for (let i = 0; i < 3; i++) this.cyl(r, M$1.dark, dx, 0.07 * Math.cos(i * Math.PI * 2 / 3), 0.07 * Math.sin(i * Math.PI * 2 / 3), 0.022, 1e-3, "x", 12);
    verschmelzen(r);
    for (const m of r.children) m.userData.einzeln = true;
    this.cyl(g, M$1.galv, x, CW_PY, CW_PZ, 0.025, 0.13, "x");
    for (const dx of [-0.054, 0.054]) this.box(g, M$1.blue, x + dx, CW_PY - 0.06, CW_PZ, 0.012, 0.24, 0.3);
    this.box(g, M$1.galv, x, CW_PY + CW_PR + 0.02, CW_PZ, 0.12, 6e-3, 0.18);
    const gs = [];
    for (let k2 = 0; k2 < 7; k2++) gs.push(seilTube(new Bogen(V3(XC(k2), CW_PY, CW_PZ), EZ, EY, CW_PR, Math.PI, 2 * Math.PI), 16));
    const sg2 = new THREE.Mesh(mergeGeometries(gs), M$1.rope);
    sg2.userData.noHit = true;
    sg2.raycast = () => {
    };
    g.add(sg2);
    for (const z of [-0.39, 0.39]) for (const y of [0.1, 2.7]) this.box(g, M$1.teal, x, y, z, 0.06, 0.15, 0.04);
    this.hit(g, { label: "Gegengewicht", info: () => ({
      titel: "Gegengewicht (Aufhängung 2:1)",
      zustand: `Unterkante ${this.cw.position.y.toFixed(2)} m über Grubenboden`,
      zweck: "Gleicht Kabine plus halbe Nennlast aus. Steht die Kabine oben, ist das Gegengewicht unten."
    }) });
  }
  // ---------- Treibwerk im Schachtkopf ----------
  buildMachine() {
    const s = this.scene;
    const my = SH_Y, Z2 = CAR_RZ, bt = SH_Y - 0.14, bb = bt - 0.11;
    const tealD = new THREE.MeshStandardMaterial({ color: 2324348, roughness: 0.5 });
    const alu2 = new THREE.MeshStandardMaterial({ color: 13225168, roughness: 0.35, metalness: 0.6 });
    const edel = new THREE.MeshStandardMaterial({ color: 12104358, roughness: 0.25, metalness: 0.8 });
    const scheibe = new THREE.MeshStandardMaterial({ color: 12762528, roughness: 0.3, metalness: 0.8 });
    const tg = new THREE.Group();
    s.add(tg);
    const bz = -0.06, bl = 1.12;
    for (const [x, aus] of [[0.7, -1], [0.86, 1]]) {
      this.box(tg, M$1.blue, x, bt - 0.055, bz, 8e-3, 0.11, bl, true);
      for (const y of [bt - 4e-3, bb + 4e-3]) this.box(tg, M$1.blue, x + aus * 0.022, y, bz, 0.036, 8e-3, bl);
      for (const z of [-0.56, -0.33, 0.2, 0.44]) this.box(tg, M$1.blue, x + aus * 0.02, bt - 0.055, z, 0.032, 0.094, 6e-3);
    }
    for (const z of [bz - bl / 2, bz + bl / 2]) this.box(tg, M$1.blue, 0.78, bt - 0.055, z, 0.168, 0.11, 8e-3);
    for (const z of [-0.42, 0.42]) {
      this.box(tg, M$1.black, 0.78, bb - 0.02, z, 0.13, 0.04, 0.09);
      this.box(tg, M$1.blue, 0.78, bb - 0.044, z, 0.15, 8e-3, 0.11);
      this.box(tg, M$1.blue, 0.84, bb - 0.11, z, 6e-3, 0.12, 0.1);
      for (const x of [0.73, 0.83]) this.cyl(tg, M$1.galv, x, bb + 0.012, z, 0.01, 8e-3, "y", 6);
    }
    verschmelzen(tg);
    const mg = new THREE.Group();
    s.add(mg);
    const motor = this.cyl(mg, M$1.teal, SH_X, my, -0.385, 0.126, 0.2, "z", 36);
    motor.userData.einzeln = true;
    for (const z of [-0.29, -0.472]) {
      const f2 = new THREE.Mesh(new RoundedBoxGeometry(0.252, 0.252, 0.026, 3, 0.06), M$1.teal);
      f2.position.set(SH_X, my, z);
      mg.add(f2);
      for (const dx of [-0.095, 0.095]) for (const dy of [-0.095, 0.095]) this.cyl(mg, M$1.dark, SH_X + dx, my + dy, z + (z > -0.4 ? 0.014 : -0.014), 0.011, 4e-3, "z", 6);
    }
    for (const z of [-0.34, -0.43]) this.cyl(mg, tealD, SH_X, my, z, 0.13, 0.012, "z", 36);
    this.box(mg, M$1.blue, SH_X, bt + 6e-3, -0.385, 0.23, 0.012, 0.23);
    for (const dx of [-0.085, 0.085]) {
      this.box(mg, M$1.teal, SH_X + dx, my - 0.105, -0.385, 0.045, 0.06, 0.18);
      this.box(mg, M$1.teal, SH_X + dx, bt + 0.02, -0.385, 0.07, 0.016, 0.21);
      for (const z of [-0.305, -0.465]) this.cyl(mg, M$1.rail, SH_X + dx, bt + 0.033, z, 0.012, 0.012, "y", 6);
    }
    this.box(mg, M$1.teal, SH_X, my + 0.138, -0.36, 0.07, 0.03, 0.07);
    this.cyl(mg, edel, SH_X, my + 0.172, -0.36, 0.018, 0.04, "y", 16);
    for (const s2 of [-1, 1]) {
      const b = this.box(mg, M$1.teal, SH_X + s2 * 0.05, my + 0.127, -0.38, 0.105, 0.012, 0.19);
      b.rotation.z = -s2 * 0.28;
    }
    const oese = new THREE.Mesh(new THREE.TorusGeometry(0.022, 7e-3, 6, 14), M$1.teal);
    oese.position.set(SH_X, my + 0.148, -0.45);
    mg.add(oese);
    this.cyl(mg, M$1.black, SH_X, my, -0.498, 0.118, 0.026, "z", 36);
    this.cyl(mg, scheibe, SH_X, my, -0.526, 0.112, 0.03, "z", 36);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + 0.3;
      this.cyl(mg, M$1.galv, SH_X + 0.094 * Math.cos(a), my + 0.094 * Math.sin(a), -0.546, 9e-3, 0.01, "z", 12);
      this.cyl(mg, M$1.black, SH_X + 0.094 * Math.cos(a), my + 0.094 * Math.sin(a), -0.5512, 45e-4, 1e-3, "z", 6);
    }
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      this.cyl(mg, M$1.black, SH_X + 0.065 * Math.cos(a), my + 0.065 * Math.sin(a), -0.542, 5e-3, 4e-3, "z", 8);
    }
    for (const a of [0.9, 2.3]) {
      this.box(mg, M$1.dark, SH_X + 0.1 * Math.cos(a), my + 0.1 * Math.sin(a), -0.5405, 0.042, 0.032, 2e-3);
      this.box(mg, M$1.white, SH_X + 0.1 * Math.cos(a), my + 0.1 * Math.sin(a), -0.545, 0.03, 0.016, 0.01);
    }
    const ad2 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.068, 0.034, 4).rotateX(-Math.PI / 2), alu2);
    ad2.position.set(SH_X, my, -0.558);
    mg.add(ad2);
    this.cyl(mg, edel, SH_X, my, -0.588, 0.035, 0.034, "z", 24);
    this.cyl(mg, M$1.red, SH_X, my + 0.016, -0.606, 4e-3, 3e-3, "z", 8);
    for (const dx of [-0.05, 0.05]) this.cyl(mg, edel, SH_X + dx, my + 0.13, -0.52, 0.015, 0.06, "y", 16);
    this.cyl(mg, M$1.galv, SH_X, my, -0.274, 0.05, 0.03, "z", 24);
    const sheave = new THREE.Group();
    sheave.position.set(SH_X, my, 0);
    mg.add(sheave);
    this.rollen.push([sheave, "z", -2 / SHEAVE_R]);
    this.cyl(sheave, M$1.yellow, 0, 0, Z2, SHEAVE_R - 3e-3, 0.092, "z", 40);
    for (let k2 = 0; k2 < 7; k2++) this.cyl(sheave, M$1.dark, 0, 0, RZ$1(k2), SHEAVE_R - 15e-4, 5e-3, "z", 40);
    for (const dz of [-0.043, 0.043]) this.cyl(sheave, M$1.yellow, 0, 0, Z2 + dz, SHEAVE_R + 5e-3, 6e-3, "z", 40);
    this.cyl(sheave, M$1.yellow, 0, 0, Z2 + 0.052, 0.045, 0.012, "z", 24);
    for (let i = 0; i < 3; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 3;
      this.cyl(sheave, M$1.galv, 0.025 * Math.cos(a), 0.025 * Math.sin(a), Z2 + 0.061, 8e-3, 8e-3, "z", 6);
      this.cyl(sheave, M$1.dark, 0.075 * Math.cos(a), 0.075 * Math.sin(a), Z2 + 0.0465, 0.014, 1e-3, "z", 12);
    }
    verschmelzen(sheave);
    for (const m of sheave.children) m.userData.einzeln = true;
    this.box(mg, M$1.galv, 0.579, my - 0.04, Z2, 4e-3, 0.18, 0.13);
    for (const dz of [-0.063, 0.063]) this.box(mg, M$1.galv, 0.589, my - 0.04, Z2 + dz, 0.02, 0.18, 3e-3);
    this.box(mg, M$1.galv, 0.841, my - 0.05, Z2, 4e-3, 0.13, 0.11);
    for (const [x, y, w, h] of [[SH_X, my + 0.133, 0.03, 0.012], [SH_X + 0.092, my + 0.096, 0.02, 0.02]]) {
      this.box(mg, M$1.yellow, x, y, Z2, w, h, 0.1);
      this.box(mg, M$1.yellow, x, y, -0.29, w, h, 0.05);
    }
    this.box(mg, M$1.galv, 0.61, my - 0.11, -0.287, 0.066, 0.02, 6e-3);
    for (const z of [0.02, 0.5]) {
      const o = new THREE.Mesh(new THREE.TorusGeometry(0.035, 5e-3, 6, 20), M$1.rope);
      o.scale.y = 1.7;
      o.position.set(0.84, TOP - 0.06, z);
      mg.add(o);
      this.cyl(mg, M$1.galv, 0.84, TOP - 4e-3, z, 0.022, 8e-3, "y", 16);
    }
    const kabel = (p, r, c) => {
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => V3(q[0], q[1], q[2]))), 48, r, 6, false), c < 0 ? gnGe() : new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
      mg.add(m);
    };
    kabel([[SH_X, my + 0.02, -0.61], [0.76, my + 0.2, -0.6], [0.93, 19.46, -0.3], [0.93, 19.46, 0.3], [0.93, 19.42, 0.62], [0.952, 19.3, 0.88], [0.952, 18.9, 0.92], [0.952, 18.66, 0.93], [0.952, 18.62, 0.955]], 45e-4, 7323450);
    kabel([[SH_X - 0.05, my + 0.16, -0.52], [0.73, my + 0.24, -0.5], [0.94, 19.45, -0.25], [0.94, 19.45, 0.3], [0.943, 19.4, 0.66], [0.943, 19.28, 0.89], [0.943, 18.9, 0.917], [0.943, 18.66, 0.927], [0.943, 18.62, 0.955]], 4e-3, 10132896);
    kabel([[SH_X, my + 0.19, -0.36], [0.78, 19.45, -0.3], [0.92, 19.44, -0.1], [0.92, 19.42, 0.58], [0.944, 19.3, 0.88], [0.944, 18.9, 0.93], [0.944, 18.66, 0.932], [0.944, 18.62, 0.955]], 7e-3, 14181418);
    kabel([[SH_X + 0.05, my + 0.13, -0.34], [SH_X + 0.12, my + 0.1, -0.24], [0.88, my - 0.05, -0.16], [0.89, bt - 0.02, -0.15]], 35e-4, -1);
    verschmelzen(mg);
    this.hit(mg, { label: "Treibwerk", info: () => motorInfo() });
    this.box(s, M$1.blue, ROPE_L - 0.015, TOP - 0.28, CAR_RZ + 0.03, 0.15, 0.06, 0.36);
    this.box(s, M$1.blue, ROPE_L - 0.04, TOP - 0.5, CAR_RZ + 0.1, 0.02, 0.38, 0.3);
    {
      const h = new THREE.Group(), x = ROPE_L - 0.04;
      s.add(h);
      for (const y of [0.13, 0.03, -0.07, -0.15]) {
        this.box(h, M$1.dark, x + 0.0102, TOP - 0.5 + y, CAR_RZ + 0.03, 5e-4, 0.014, 0.06);
        for (const z of [-0.028, 0.028]) {
          this.box(h, M$1.galv, x + 0.0125, TOP - 0.5 + y, z - 0.012, 5e-3, 0.035, 0.028);
          this.cyl(h, M$1.galv, x + 0.019, TOP - 0.5 + y, z - 0.012, 9e-3, 8e-3, "x", 6);
        }
      }
      for (const z of [CAR_RZ - 0.04, CAR_RZ + 0.24]) this.box(h, M$1.blue, x + 0.035, TOP - 0.335, z, 0.05, 0.05, 8e-3);
      verschmelzen(h);
    }
    this.hit(sheave, { label: "Treibscheibe", info: () => ({
      titel: "Treibscheibe Ø 240 mit 7 Rillen",
      zustand: this.sim.v !== 0 ? "dreht" : "steht",
      zweck: "Die Seile liegen in den Rillen. Durch Reibung wird die Kabine bewegt (Treibfähigkeit)."
    }) });
    this.ankern("M1", motor);
    const motorInfo = () => ({
      titel: "M1 Getriebeloser Synchronmotor mit Treibscheibe Ø 240",
      zustand: this.sim.v !== 0 ? `dreht, Kabine ${Math.abs(this.sim.v).toFixed(2)} m/s` : "steht, Bremse eingefallen",
      spannung: this.sim.v !== 0 ? "Motor bis 3×400 V vom Umrichter" : "Bremse 0 V (eingefallen)",
      zweck: "Treibt über 7 Seile Kabine und Gegengewicht an (2:1). Zweikreisbremse A/B mit Lüftüberwachung.",
      blatt: "Blatt 9–11"
    });
    const gb2 = this.cyl(s, M$1.yellow.clone(), GB_X, GB_Y, GB_Z, 0.1, 0.03, "x");
    this.hit(gb2, { label: "Geschwindigkeitsbegrenzer", info: () => this.gliedInfo("S3.1") });
    this.gliedObj["S3.1"] = gb2;
    this.ankern("S3.1", gb2);
    this.buildUmrichter();
    const gs = [];
    for (let k2 = 0; k2 < 7; k2++) gs.push(seilTube(new Bogen(V3(SH_X, SH_Y, RZ$1(k2)), EX, EY, SHEAVE_R, Math.PI, 0), 16));
    const st = new THREE.Mesh(mergeGeometries(gs), M$1.rope);
    st.userData.noHit = true;
    st.raycast = () => {
    };
    s.add(st);
    const stueck = new THREE.CylinderGeometry(35e-4, 35e-4, 1, 6), marken = canvas$1(32, 256, (g) => {
      g.fillStyle = "#a8a8a8";
      g.fillRect(0, 0, 32, 256);
      for (const [y, h, farbe2] of [[0, 14, "#ffffff"], [60, 6, "#505050"], [96, 22, "#ffffff"], [170, 9, "#505050"], [205, 10, "#ffffff"]]) {
        g.fillStyle = farbe2;
        for (let x = 0; x < 32; x++) {
          const v = (y + x * 8) % 256;
          g.fillRect(x, v, 1, h);
          g.fillRect(x, v - 256, 1, h);
        }
      }
    });
    for (let strang = 0; strang < 4; strang++) {
      const map = marken.clone(), mat = M$1.rope.clone();
      map.wrapT = THREE.RepeatWrapping;
      mat.map = map;
      mat.color.set(9079434);
      const im = new THREE.InstancedMesh(stueck, mat, 7);
      im.frustumCulled = false;
      im.userData.noHit = true;
      im.raycast = () => {
      };
      s.add(im);
      this.seile.push(im);
    }
  }
  // ---------- Frequenzumrichter N1 mit Bremswiderstand über der Tür A, im Drittel zum Gegengewicht (Fotos 102632–102643, 103021) ----------
  // Lokal je Bauteil: x = Breite (von vorn gesehen nach rechts, Welt −x), y = Höhe, z = aus der Wand (Welt −z). Platz: oben die Schachtdecke, unten der
  // Kabelkanal, vorn Welt-z 0,83: davor fährt bei Überfahrt der Türantrieb der Kabine hoch. Deshalb ist das Gerät verkleinert (FH, FT).
  buildUmrichter() {
    const yb = LTG.yt + 0.305, xc = 0.34, W = 0.35, D = 0.17, FH2 = 0.82, FT = 0.68;
    const wand = (x, y) => {
      const g = new THREE.Group();
      g.position.set(x, y, SZ);
      g.rotation.y = Math.PI;
      this.scene.add(g);
      return g;
    };
    const std2 = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const blau = std2(2372751, 0.42), weiss = std2(15132386), schlitz = std2(725043, 0.8), alu2 = std2(13225425, 0.35, 0.7);
    const rund2 = (p, mat, x, y, z, w, h, d, r) => {
      const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
      m.position.set(x, y, z);
      p.add(m);
      return m;
    };
    const druck2 = (p, x, y, z, w, h, draw) => {
      const cw = Math.round(256 * w / h), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: canvas$1(cw, 256, (g) => draw(g, cw)), transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
      m.position.set(x, y, z);
      p.add(m);
      return m;
    };
    const ader2 = (p, pts, r, mat) => p.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => V3(q[0], q[1], q[2]))), 24, r, 8, false), mat));
    const grau = std2(10132896, 0.6);
    const fuAn = () => this.sim.k1002() || this.sim.k1000_1();
    const fu = wand(xc, yb);
    fu.scale.set(FH2, FH2, FT);
    this.box(fu, blau, 0, 6e-3, 0.025, W + 0.024, 0.012, 0.05);
    for (const x of [-W / 2 - 6e-3, W / 2 + 6e-3]) this.cyl(fu, M$1.galv, x, 0.0155, 0.025, 6e-3, 7e-3, "y", 6);
    this.box(fu, blau, 0, 0.052, (D - 0.045) / 2, W - 0.02, 0.08, D - 0.045);
    const gitter = new THREE.MeshStandardMaterial({ roughness: 0.6, map: canvas$1(128, 128, (g) => {
      g.fillStyle = "#080b26";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#2a3a9a";
      g.lineWidth = 5;
      for (let i = -128; i <= 256; i += 18) {
        g.beginPath();
        g.moveTo(i, 0);
        g.lineTo(i + 128, 128);
        g.moveTo(i + 128, 0);
        g.lineTo(i, 128);
        g.stroke();
      }
      g.lineWidth = 10;
      g.beginPath();
      g.arc(64, 64, 59, 0, 7);
      g.stroke();
    }) });
    for (const x of [-0.08, 0.08]) {
      const f2 = new THREE.Mesh(new THREE.CircleGeometry(0.032, 24), gitter);
      f2.position.set(x, 0.052, D - 0.0445);
      fu.add(f2);
    }
    rund2(fu, weiss, 0, 0.21, (D - 0.015) / 2, W + 6e-3, 0.16, D - 0.015, 6e-3);
    this.box(fu, weiss, 0, 0.112, (D + 2e-3) / 2, W - 0.05, 0.044, D + 2e-3);
    for (const e of [-1, 1]) this.box(fu, weiss, e * 0.14, 0.21, D - 65e-4, 0.076, 0.16, 0.019);
    this.box(fu, weiss, 0, 0.283, D - 65e-4, 0.205, 0.014, 0.019);
    this.box(fu, weiss, 0, 0.138, D - 65e-4, 0.205, 0.016, 0.019);
    this.box(fu, weiss, 0, 0.152, D - 65e-4, 0.07, 0.016, 0.019);
    rund2(fu, blau, 0, 0.445, D / 2, W, 0.35, D, 0.03);
    rund2(fu, blau, 0.091, 0.44, D + 15e-4, 0.108, 0.28, 5e-3, 2e-3);
    this.box(fu, schlitz, 0.034, 0.445, D + 8e-4, 3e-3, 0.29, 2e-3);
    for (const sx2 of [-1, 1]) {
      for (let i = 0; i < 7; i++) this.box(fu, schlitz, sx2 * (W / 2 + 5e-4), 0.33 + i * 0.037, 0.105, 2e-3, 0.011, 0.05);
      for (const y of [0.16, 0.21]) this.box(fu, schlitz, sx2 * (W / 2 + 35e-4), y, 0.105, 2e-3, 0.011, 0.05);
    }
    druck2(fu, -0.06, 0.555, D + 5e-4, 0.16, 0.06, (g, w) => {
      g.fillStyle = "#ffffff";
      g.font = "bold 104px Arial, sans-serif";
      g.fillText("ALHAMDAN", 8, 112, w - 16);
      g.font = "bold 72px Arial, sans-serif";
      g.fillText("Lift-FU 4", 60, 222);
    });
    druck2(fu, 0.091, 0.53, D + 45e-4, 0.05, 0.05, (g, w) => {
      g.fillStyle = "#f7f5ee";
      g.beginPath();
      g.arc(w / 2, 128, w / 2 - 8, 0, 7);
      g.fill();
      g.strokeStyle = "#b8962e";
      g.lineWidth = 12;
      g.stroke();
      g.fillStyle = "#8a6d1d";
      g.textAlign = "center";
      g.font = "bold 46px Arial, sans-serif";
      g.fillText("GEPRÜFT", w / 2, 132, w - 56);
      g.font = "30px Arial, sans-serif";
      g.fillText("Qualität", w / 2, 176);
    });
    this.label(fu, ["STO", "SIL 3"], -0.115, 0.33, D + 12e-4, 0.045, 0.045, 0, "#ffffff", "#24348f");
    for (const x of [-0.075, 0.075]) for (const y of [0.175, 0.255]) this.cyl(fu, weiss, x, y, D - 0.0125, 6e-3, 5e-3, "z", 3);
    this.cyl(fu, M$1.galv, 0, 0.262, D - 0.0135, 5e-3, 3e-3, "z", 12);
    for (const [x, b] of [[-0.125, 0.04], [-0.088, 0.016], [0, 0.02], [0.11, 0.05]]) druck2(fu, x, 0.111, D + 25e-4, b, 0.04, (g, w) => {
      g.fillStyle = "#111";
      g.beginPath();
      g.moveTo(0, 256);
      g.arc(w / 2, w / 2, w / 2, Math.PI, 0);
      g.lineTo(w, 256);
      g.closePath();
      g.fill();
    });
    druck2(fu, 0, 0.215, D - 0.0145, 0.07, 0.035, (g, w) => {
      g.fillStyle = "#a7a9ab";
      g.fillRect(0, 0, w, 256);
      g.fillStyle = "#1a1a1a";
      g.textAlign = "center";
      g.font = "bold 44px Arial, sans-serif";
      g.fillText("0", 24, 146);
      g.fillText("I", 128, 40);
      g.beginPath();
      g.arc(128, 132, 58, 0, 7);
      g.fill();
      g.strokeStyle = "#e8e8e8";
      g.lineWidth = 16;
      g.beginPath();
      g.moveTo(128, 132);
      g.lineTo(76, 132);
      g.stroke();
      g.fillStyle = "#efefef";
      g.fillRect(268, 6, 238, 120);
      g.fillStyle = "#f4d000";
      g.fillRect(268, 130, 238, 120);
      g.strokeStyle = "#1a1a1a";
      g.lineWidth = 6;
      g.beginPath();
      g.arc(387, 62, 46, 0, 7);
      g.stroke();
      g.beginPath();
      g.moveTo(387, 62);
      g.lineTo(387, 28);
      g.moveTo(387, 62);
      g.lineTo(414, 48);
      g.stroke();
      g.fillStyle = "#1a1a1a";
      g.font = "bold 22px Arial, sans-serif";
      g.fillText("3 min", 387, 98);
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(387, 142);
      g.lineTo(447, 240);
      g.lineTo(327, 240);
      g.closePath();
      g.stroke();
      g.beginPath();
      g.moveTo(394, 162);
      g.lineTo(372, 202);
      g.lineTo(390, 202);
      g.lineTo(378, 232);
      g.lineTo(404, 192);
      g.lineTo(386, 192);
      g.closePath();
      g.fill();
    });
    const res = wand(0.7, yb + 0.02);
    this.box(res, alu2, 0, 0.16, 0.017, 0.09, 0.32, 0.01);
    for (let i = 0; i <= 8; i++) {
      const rand = i === 0 || i === 8;
      this.box(res, alu2, -0.045 + i * 0.01125, 0.16, rand ? 0.031 : 0.036, rand ? 4e-3 : 22e-4, rand ? 0.33 : i % 2 ? 0.31 : 0.322, rand ? 0.038 : 0.028);
    }
    this.box(res, M$1.galv, 0, 0.06, 0.051, 0.1, 0.1, 2e-3);
    for (const x of [-0.03, -0.01, 0.01, 0.03]) this.box(res, M$1.dark, x, 0.097, 0.0522, 0.01, 0.012, 1e-3);
    for (const x of [-0.036, 0.036]) this.cyl(res, M$1.galv, x, 0.103, 0.0535, 5e-3, 3e-3, "z", 6);
    druck2(res, 0, 0.05, 0.0525, 0.08, 0.065, (g, w) => {
      g.fillStyle = "#f4d000";
      g.fillRect(0, 0, w, 256);
      const m = w / 2;
      g.fillStyle = "#111";
      g.beginPath();
      g.moveTo(m, 10);
      g.lineTo(m + 62, 118);
      g.lineTo(m - 62, 118);
      g.closePath();
      g.fill();
      g.fillStyle = "#f4d000";
      g.beginPath();
      g.moveTo(m, 32);
      g.lineTo(m + 44, 108);
      g.lineTo(m - 44, 108);
      g.closePath();
      g.fill();
      g.strokeStyle = "#111";
      g.fillStyle = "#111";
      g.lineWidth = 5;
      for (const dx of [-13, 0, 13]) {
        g.beginPath();
        g.moveTo(m + dx, 94);
        g.bezierCurveTo(m + dx - 8, 82, m + dx + 8, 72, m + dx, 60);
        g.stroke();
      }
      g.fillRect(m - 24, 99, 48, 5);
      g.textAlign = "center";
      g.font = "bold 34px Arial, sans-serif";
      ["ACHTUNG", "HEISSE", "OBERFLÄCHE"].forEach((t2, i) => g.fillText(t2, m, 160 + i * 38, w - 20));
    });
    for (const y of [0.07, 0.24]) {
      this.box(res, M$1.galv, 0.071, y, 15e-4, 0.048, 0.075, 3e-3);
      this.box(res, M$1.galv, 0.0485, y, 0.016, 3e-3, 0.075, 0.029);
      for (const dy of [-0.018, 0.018]) this.cyl(res, M$1.dark, 0.083, y + dy, 32e-4, 6e-3, 1e-3, "z", 12);
      this.cyl(res, M$1.galv, 0.083, y + 0.018, 45e-4, 55e-4, 3e-3, "z", 6);
    }
    this.cyl(res, std2(12618314, 0.4, 0.6), 0.083, 0.052, 45e-4, 65e-4, 2e-3, "z", 12);
    this.cyl(res, M$1.galv, 0.083, 0.052, 65e-4, 45e-4, 3e-3, "z", 6);
    ader2(res, [[0.083, 0.046, 5e-3], [0.08, 0, 0.012], [0.07, -0.12, 0.02], [0.065, -0.265, 0.025]], 45e-4, gnGe());
    const heiss = druck2(res, 0.0481, 0.155, 0.031, 0.036, 0.09, (g, w) => {
      g.save();
      g.translate(w / 2, 128);
      g.rotate(-Math.PI / 2);
      g.fillStyle = "#222";
      g.textAlign = "center";
      g.font = "bold 52px Arial, sans-serif";
      g.fillText("HEISS!", 0, 18, 230);
      g.restore();
    });
    heiss.rotation.y = Math.PI / 2;
    ader2(res, [[0, 0.01, 0.017], [0, -0.03, 0.03], [0, -0.075, 0.03], [0, -0.12, 0.03], [-4e-3, -0.265, 0.025]], 25e-4, std2(13027526, 0.6));
    const fe = new THREE.Mesh(new THREE.TorusGeometry(85e-4, 35e-4, 8, 16), std2(4868684, 0.7));
    fe.position.set(0, -0.075, 0.03);
    fe.rotation.x = Math.PI / 2;
    res.add(fe);
    for (const a of [0, 1.05, 2.1]) {
      const t2 = new THREE.Mesh(new THREE.TorusGeometry(8e-3, 22e-4, 6, 14), grau);
      t2.position.set(85e-4 * Math.cos(a), -0.075, 0.03 + 85e-4 * Math.sin(a));
      t2.rotation.y = -a;
      res.add(t2);
    }
    const kab = wand(xc, yb), yk = (LTG.yt - yb) / FH2;
    kab.scale.set(FH2, FH2, FT);
    for (const [x, r, mat] of [
      [-0.135, 65e-4, grau],
      [-0.119, 65e-4, grau],
      [-0.088, 5e-3, gnGe()],
      [-5e-3, 28e-4, std2(13027526, 0.6)],
      [3e-3, 28e-4, std2(13027526, 0.6)],
      [9e-3, 2e-3, gnGe()],
      [0.092, 3e-3, std2(2776256, 0.5)],
      [0.104, 4e-3, grau],
      [0.119, 75e-4, std2(14181418, 0.55)],
      [0.131, 4e-3, grau]
    ])
      ader2(kab, [[x, 0.11, D - 0.012], [x, 0.07, 0.135], [x * 1.02, 0.02, 0.085], [x * 1.02, -0.1, 0.05], [x * 1.02, yk, 0.045]], r, mat);
    ader2(kab, [
      [0.14, 0.11, D - 0.012],
      [0.146, 0.065, 0.13],
      [0.18, 5e-3, 0.075],
      [0.225, 0.03, 0.03],
      [0.235, 0.2, 0.02],
      [0.26, 0.43, 0.02],
      [0.35, 0.5, 0.02],
      [0.43, 0.41, 0.02],
      [0.45, 0.2, 0.02],
      [0.4, 0.05, 0.02],
      [0.31, 0.02, 0.035],
      [0.25, 0.1, 0.035],
      [0.242, 0.35, 0.035],
      [0.232, 0.58, 0.03],
      [0.17, 0.648, 0.03],
      [0, 0.652, 0.03],
      [-0.2, 0.645, 0.03],
      [-0.34, 0.56, 0.03],
      [-0.52, 0.52, 0.03],
      [-0.7, 0.5, 0.04],
      [-0.735, 0.38, 0.05]
    ], 65e-4, std2(7323450, 0.55));
    for (const [x, y] of [[0.24, 0.13], [0.243, 0.36], [0.445, 0.27], [0.17, 0.648], [-0.34, 0.56]]) this.box(kab, M$1.white, x, y, 0.026, 0.026, 8e-3, 0.036);
    this.box(this.scene, M$1.kanal, SX1 - 0.03, LTG.yt + 0.34, SZ - 0.035, 0.06, 0.6, 0.07);
    const pas = new THREE.Group(), pz = 0.68, py = yb + 0.02;
    this.scene.add(pas);
    this.box(pas, M$1.grey, SX1 - 0.014, py, pz, 0.028, 0.036, 0.14);
    for (let i = 0; i < 4; i++) {
      this.cyl(pas, M$1.galv, SX1 - 0.029, py + 8e-3, pz - 0.045 + i * 0.03, 5e-3, 3e-3, "x", 6);
      ader2(pas, [[SX1 - 0.018, py - 0.016, pz - 0.045 + i * 0.03], [SX1 - 0.018, py - 0.06 - i * 8e-3, pz + i * 0.02], [SX1 - 0.02, py - 0.05 - i * 0.012, pz + 0.13], [SX1 - 0.03, py - 0.03 - i * 0.012, SZ - 0.06]], 3e-3, gnGe());
    }
    verschmelzen(pas);
    this.hit(pas, { label: "Potentialausgleichsschiene", info: () => ({
      titel: "Potentialausgleichsschiene im Schachtkopf",
      zustand: "Schutzleiter angeschlossen",
      spannung: "0 V",
      zweck: "Verbindet Schienen, Maschinenträger, Umrichter und Bremswiderstand mit dem Schutzleiter, damit bei einem Fehler kein Metallteil unter Spannung bleibt."
    }) });
    this.ankern("N1", this.punkt(this.scene, xc, LTG.yt, LTG.zd));
    for (const g of [fu, res, kab]) verschmelzen(g);
    this.hit(fu, { label: "Frequenzumrichter N1", info: () => ({
      titel: "Frequenzumrichter N1 (Aufzug-Umrichter mit STO)",
      zustand: fuAn() ? this.sim.v ? "Fahrt, Regelung aktiv" : "Bereit, STO aktiv" : "Aus",
      spannung: fuAn() ? this.sim.k1000_1() ? "Eingang aus der USV (Notbetrieb)" : "Eingang 3×400 V AC" : "0 V am Eingang, Zwischenkreis bis zu 3 min geladen",
      zweck: "Regelt Motor und Bremse. Freigabe über STO nur bei geschlossenem Sicherheitskreis. Unten saugen zwei Lüfter Luft an, die Wärme geht oben durch die Schlitze hinaus. Aufkleber: nach dem Freischalten (Q1 AUS und USV aus) mindestens 3 Minuten warten, so lange bleibt der Zwischenkreis geladen.",
      blatt: "Blatt 9–10"
    }) });
    this.hit(res, { label: "Bremswiderstand", info: () => ({
      titel: "Bremswiderstand am Umrichter N1",
      zustand: this.sim.v ? "wird warm (Fahrt)" : "kühlt ab",
      spannung: fuAn() ? "beim Bremsen bis etwa 750 V DC aus dem Zwischenkreis" : "0 V",
      zweck: "Bremst der Motor oder zieht die Last ihn mit, arbeitet er als Generator. Der Umrichter leitet diese Energie in den Widerstand, der sie in Wärme umwandelt. Die Alu-Rippen geben sie an die Luft ab. Vorsicht: die Oberfläche wird sehr heiß.",
      blatt: "Blatt 9–10"
    }) });
    this.hit(kab, { label: "Leitungen am Umrichter", info: () => ({
      titel: "Leitungen am Umrichter N1",
      zustand: fuAn() ? "Einspeisung unter Spannung" : "Einspeisung aus",
      spannung: fuAn() ? "Einspeisung 3×400 V AC, Motorleitung bis 3×400 V" : "0 V",
      zweck: "Am Umrichter: grau dick die Einspeisung L1/L2/L3 vom Schrank (-X3), orange die geschirmte Motorleitung U/V/W, grün das Geberkabel vom Motor, grau dünn die Steuerleitung (Fahrbefehle, STO) und blau die Störmeldung zum Schrank, hellgrau der Bremswiderstand, grün-gelb der Schutzleiter. Alle Leitungen laufen im Kabelkanal über der Schachttür und von dort durch die Wand zum Schrank, zum Treibwerk geht es im Steigkanal in der Ecke hoch. Das Geberkabel liegt in einer Schlaufe neben dem Umrichter und läuft oben darüber zum Motor. Die graue Bremsleitung vom Motor läuft im Steigkanal direkt zum Schrank.",
      blatt: "Blatt 8–10"
    }) });
  }
  // ---------- Grube ----------
  /** Kabelkanäle nach Fotos 102839, 104416, 110358: senkrecht in beiden Ecken der freien Wand, oben an der freien Wand, am Grubenboden und
   *  über der Tür A, dort durch die Wand und im Flur in den Schaltschrank. Die Türkontakte gehen mit blauer Leitung in den Eckkanal.
   *  Das Hängekabel läuft im Eckkanal A nach unten, kommt über Etage 00 an der roten Brandabschottung heraus, geht an der freien Wand hoch
   *  zu zwei orangen Keilklemmen (Foto 104416) und hängt von dort in der Schlaufe zum Fahrkorb. */
  buildLeitung() {
    const g = new THREE.Group();
    this.scene.add(g);
    const { yt, yq, xk, zd, xd } = LTG;
    const kanal2 = (x, y, z, w, h, d, dx, dz) => {
      this.box(g, M$1.kanal, x, y, z, w, h, d);
      const lang = Math.max(w, h, d), q = (v) => v === lang ? v : 3e-3;
      this.box(g, M$1.dark, x + dx * w / 2, y + (h === lang ? 0 : 0.02), z + dz * d / 2 + (h === lang && dx ? 0.02 : 0), dx ? 1e-3 : q(w), q(h), dz ? 1e-3 : q(d));
    };
    for (const e of [-1, 1]) kanal2(xk, (yq + 0.03) / 2, e * zd, 0.06, yq + 0.03, 0.06, 1, 0);
    for (const y of [yq, 0.03]) kanal2(xk, y, 0, 0.06, 0.06, 2 * zd - 0.06, 1, 0);
    kanal2((xk + 0.03 + SX1) / 2, yt, zd, SX1 - xk - 0.03, 0.08, 0.06, 0, -1);
    for (let k2 = 0; k2 < N; k2++) {
      const e = sideOf(k2) === "A" ? 1 : -1;
      this.cyl(g, M$1.blueCable, CX - 0.85, floorY(k2) + DOOR_H + 0.13, e * 0.929, 45e-4, 0.19, "x", 8);
    }
    this.cyl(g, M$1.white, SX0 + 6e-3, 2.4 + (yq - 2.4) / 2, 0.86, 4e-3, yq - 2.4, "y", 6);
    for (let y = 2.6; y < yq; y += 1) this.box(g, M$1.grey, SX0 + 7e-3, y, 0.86, 0.014, 0.012, 0.02);
    const zk = LTG.zk, yc = floorY(N - 1) + 2.03;
    this.box(g, M$1.grey, (xd + 1.75) / 2, yt, zk, 1.75 - xd + 0.06, 0.06, 0.06);
    this.box(g, M$1.grey, 1.75, (yt + yc) / 2, zk, 0.06, yt - yc, 0.06);
    this.box(g, M$1.white, (xd + 1.75) / 2, yt, zk + 0.0301, 1.75 - xd, 3e-3, 5e-4);
    const orange = new THREE.MeshStandardMaterial({ color: 15759898, roughness: 0.55 });
    const keil = (p, x, y, z, ry) => {
      const k2 = new THREE.Group();
      k2.position.set(x, y, z);
      k2.rotation.y = ry;
      p.add(k2);
      this.box(k2, orange, -0.022, 0, 0, 0.012, 0.11, 0.055);
      for (const dz of [-0.026, 0, 0.026]) this.box(k2, orange, 0, 0, dz, 0.056, 0.11, dz ? 4e-3 : 0.012);
      for (const dy of [-0.053, -0.018, 0.018, 0.053]) this.box(k2, orange, 0, dy, 0, 0.05, 4e-3, 0.052);
    };
    keil(g, HK_X, HK_Y - 0.03, 0.69, 0);
    keil(g, HK_X, HK_Y + 0.01, HK_Z, 0);
    this.box(g, M$1.red, SX0 + 4e-3, 2, 0.8, 8e-3, 0.11, 0.13);
    g.add(new THREE.Mesh(flachkabel(HK_FEST, 120, () => EX), M$1.black));
    verschmelzen(g);
    const u = new THREE.Group();
    this.car.add(u);
    keil(u, HK_XF, -0.42, HK_Z, Math.PI / 2);
    this.box(u, M$1.galv, HK_XF, -0.32, HK_Z - 0.105, 0.05, 0.16, 4e-3);
    this.box(u, M$1.galv, HK_XF, -0.398, HK_Z - 0.066, 0.05, 4e-3, 0.078);
    this.box(u, M$1.galv, -0.29, -0.604, 0, 0.09, 3e-3, 0.02);
    const quer = [EZ, EZ, EZ, EZ, EZ, V3(1, 0, 0.33), V3(1, 0, 0.2), V3(1, 0, 0.5), V3(0.8, 0, 1), V3(1, 0, 0.3), V3(1, 0, 0)], nq = quer.length - 1;
    u.add(new THREE.Mesh(flachkabel(HK_KORB, 90, (t2) => {
      const i = Math.min(nq - 1, Math.floor(t2 * nq));
      return quer[i].clone().lerp(quer[i + 1], t2 * nq - i);
    }), M$1.black));
    verschmelzen(u);
    u.traverse((o) => {
      o.userData.noHit = true;
    });
  }
  buildPit() {
    const s = this.scene;
    const pg = new THREE.Group();
    s.add(pg);
    const tuch = new THREE.MeshStandardMaterial({ color: 4865064, roughness: 0.85 });
    const wanne = (x, z, w, d) => {
      this.box(pg, M$1.blue, x, 2e-3, z, w, 4e-3, d);
      this.box(pg, tuch, x, 9e-3, z, w - 0.01, 0.01, d - 0.01);
      for (const e of [-1, 1]) {
        this.box(pg, M$1.blue, x + e * (w / 2 - 15e-4), 0.016, z, 3e-3, 0.032, d);
        this.box(pg, M$1.blue, x, 0.016, z + e * (d / 2 - 15e-4), w, 0.032, 3e-3);
      }
    };
    wanne(CX - 0.015, 0, 1.3, 0.135);
    wanne(0.79, 0, 0.135, 0.78);
    for (const [x, hs] of [[CX, 0.36], [0.78, 0.2]]) {
      this.box(pg, M$1.blue, x, hs * 0.2, 0, 0.1, hs * 0.4, 0.1);
      this.box(pg, M$1.blue, x, hs / 2, 0, 0.088, hs, 0.088);
      this.cyl(pg, M$1.blue, x, hs + 6e-3, 0, 0.072, 0.012, "y", 28);
      this.cyl(pg, M$1.puffer, x, hs + 0.052, 0, 0.0575, 0.08, "y", 28);
      this.cyl(pg, M$1.puffer, x, hs + 0.1, 0, 0.049, 0.016, "y", 28);
      this.cyl(pg, tuch, x, hs + 0.1082, 0, 0.014, 5e-4, "y", 16);
    }
    for (const [z0, z1] of [[-0.5, -0.05], [0.05, 0.35]]) {
      this.box(pg, M$1.galv, 0.709, 1.15, (z0 + z1) / 2, 3e-3, 2, z1 - z0);
      for (const z of [z0, z1]) this.box(pg, M$1.galv, 0.703, 1.15, z, 0.01, 2, 3e-3);
      for (const z of [z0 + 0.04, z1 - 0.04]) for (const y of [0.5, 1.05, 2]) for (const dy of [-0.05, 0, 0.05]) this.box(pg, M$1.dark, 0.709, y + dy, z, 36e-4, 0.035, 5e-3);
    }
    for (const x of [CX - 0.7, CX + 0.67]) {
      this.cyl(pg, M$1.teal, x, 0.046, 0, 0.058, 0.06, "y", 14);
      this.cyl(pg, M$1.teal, x, 0.073, 0, 0.061, 6e-3, "y", 28);
      const sw2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.048, 1), M$1.puffer);
      sw2.position.set(x, 0.078, 0);
      sw2.scale.y = 0.6;
      pg.add(sw2);
    }
    pg.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(CX - 0.765, 0.32, 0.05), V3(CX - 0.8, 0.06, 0.1), V3(CX - 0.85, 8e-3, 0.3), V3(CX - 0.9, 8e-3, 0.6), V3(SX0 + 0.05, 0.02, 0.86)]), 24, 4e-3, 6), gnGe()));
    verschmelzen(pg);
    const PY2 = 0.3, PZ2 = 0.1, XA = GB_X - 0.031, PX2 = 0.691;
    this.box(s, M$1.blue, PX2, PY2, 0.045, 8e-3, 0.16, 0.19);
    for (const dy of [-0.045, 0.045]) {
      this.box(s, M$1.galv, PX2 - 0.015, PY2 + dy, 0.055, 0.018, 0.04, 0.03);
      this.cyl(s, M$1.galv, PX2 - 0.027, PY2 + dy, 0.061, 9e-3, 8e-3, "x", 6);
    }
    this.box(s, M$1.blue, (PX2 + 4e-3 + XA + 6e-3) / 2, PY2, PZ2, PX2 - 2e-3 - XA, 0.07, 0.06);
    this.cyl(s, M$1.galv, PX2 + 8e-3, PY2, PZ2, 0.016, 8e-3, "x", 6);
    const arm = new THREE.Group();
    arm.position.set(XA, PY2, PZ2);
    arm.scale.x = -1;
    s.add(arm);
    this.spannArm = arm;
    this.box(arm, M$1.blue, 0, 0, 0.26, 0.012, 0.06, 0.52);
    this.cyl(arm, M$1.blue, 0, 0, 0, 0.035, 0.012, "x", 20);
    const rx = XA - GB_X, rz = GB_Z - PZ2;
    const sp = this.cyl(arm, M$1.yellow.clone(), rx, 0, rz, 0.097, 0.03, "x", 32);
    for (const dx of [-0.017, 0.017]) this.cyl(arm, M$1.yellow, rx + dx, 0, rz, 0.112, 4e-3, "x", 32);
    this.cyl(arm, M$1.yellow, rx + 0.0205, 0, rz, 0.065, 3e-3, "x", 32);
    this.cyl(arm, M$1.galv, rx, 0, rz, 0.012, 0.07, "x", 12);
    const seilU = new THREE.TorusGeometry(0.1, 3e-3, 5, 16, Math.PI);
    seilU.rotateZ(Math.PI);
    seilU.rotateY(Math.PI / 2);
    const su = new THREE.Mesh(seilU, M$1.rope);
    su.position.set(rx, 0, rz);
    arm.add(su);
    const hg = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.09, -0.03], [0.09, -0.03], [0.09, 0.085], [0.05, 0.125], [-0.05, 0.125], [-0.09, 0.085]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: 3e-3, bevelEnabled: false });
    hg.rotateY(-Math.PI / 2);
    const hm = new THREE.Mesh(hg, M$1.galv);
    hm.position.set(9e-3, 0, rz);
    arm.add(hm);
    this.box(arm, M$1.galv, -0.03, 0.125, rz, 0.072, 3e-3, 0.1);
    for (const sg2 of [-1, 1]) this.box(arm, M$1.galv, -0.03, 0.105, rz + sg2 * 0.07, 0.072, 3e-3, 0.057).rotation.x = sg2 * Math.PI / 4;
    this.cyl(arm, M$1.galv, 0.013, 0, rz, 0.015, 8e-3, "x", 6);
    for (const dz of [-0.065, 0.065]) this.cyl(arm, M$1.galv, 0.011, 0, rz + dz, 7e-3, 6e-3, "x", 6);
    this.box(arm, M$1.blue, -0.016, -0.06, 0.6, 0.07, 0.28, 0.28);
    for (const dx of [-0.012, 0.012]) this.box(arm, M$1.dark, -0.016 + dx, 0.0805, 0.6, 15e-4, 2e-3, 0.28);
    for (const dz of [-0.04, 0.04]) this.cyl(arm, M$1.galv, 0.021, -0.05, 0.6 + dz, 0.012, 6e-3, "x", 6);
    const sw = this.box(s, M$1.black, XA, PY2 - 0.0595, 0.17, 0.03, 0.055, 0.032);
    this.cyl(s, M$1.black, XA, PY2 - 0.03, 0.17, 5e-3, 6e-3, "y", 8);
    this.cyl(s, M$1.white, XA, PY2 - 0.1, 0.17, 9e-3, 0.025, "y", 12);
    this.box(s, M$1.galv, XA - 0.023, PY2 - 0.0365, 0.13, 0.034, 3e-3, 0.05);
    this.box(s, M$1.galv, XA - 0.014, PY2 - 0.062, 0.1525, 0.052, 0.052, 3e-3);
    s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(XA, PY2 - 0.112, 0.17), V3(XA, 0.05, 0.168), V3(XA - 0.06, 8e-3, 0.17), V3(0, 8e-3, 0.17), V3(SX0 + 0.1, 8e-3, 0.17), V3(SX0 + 0.05, 0.03, 0.17)]), 32, 4e-3, 6), M$1.white));
    this.hit(sp, { label: "Spanngewicht Begrenzerseil (nachstellen / Schalter zurückstellen)", use: () => this.act.repair("gb"), info: () => {
      const i2 = this.gliedInfo("S10.1");
      return this.sim.glied("S10.1").closed ? i2 : { ...i2, zustand: "Kontakt OFFEN: Spanngewicht sitzt auf, Seil gelängt" };
    } });
    this.hit(arm, sp.userData.hit);
    this.hit(sw, sp.userData.hit);
    this.gliedObj["S10.1"] = sp;
    this.ankern("S10.1", sw);
    for (const z of [GB_Z - 0.1, GB_Z + 0.1]) this.cyl(s, M$1.rope, GB_X, (GB_Y + PY2) / 2, z, 3e-3, GB_Y - PY2, "y", 5);
    const lad = new THREE.Group();
    s.add(lad);
    const lu = floorY(0) + 0.15, lo = lu + 1.95;
    for (const [x, z0, z1, u, o] of [[SX0 + 0.04, -0.83, -0.49, lu, lo], [SX0 + 0.07, -0.805, -0.515, lu + 0.75, lo - 0.05]]) {
      for (const z of [z0, z1]) {
        this.box(lad, M$1.motorAlu, x, (u + o) / 2, z, 0.028, o - u, 0.02);
        this.box(lad, M$1.black, x, u - 0.01, z, 0.032, 0.025, 0.024);
      }
      for (let y = u + 0.13; y < o - 0.05; y += 0.28) this.box(lad, M$1.motorAlu, x, y, (z0 + z1) / 2, 0.026, 0.024, z1 - z0);
    }
    for (const y of [lu + 0.42, lo - 0.25]) this.box(lad, M$1.galv, SX0 + 0.045, y, -0.66, 0.09, 0.03, 0.05);
    this.box(lad, M$1.motorAlu, SX0 + 0.089, lu + 0.95, -0.66, 6e-3, 0.05, 0.33);
    this.cyl(lad, M$1.dark, SX0 + 0.09, (lu + lo) / 2, -0.79, 3e-3, 1.7, "y", 5);
    verschmelzen(lad);
    this.hit(lad, { label: "Leiter: aus der Grube steigen", use: () => this.act.climbOut() });
    const gx = SX0 + 0.07, gy = floorY(0) - 0.1, gz = -0.835;
    const gs = new THREE.Group();
    s.add(gs);
    this.box(gs, M$1.grey, SX0 + 0.0225, gy, gz, 0.045, 0.2, 0.08);
    this.box(gs, M$1.yellow, SX0 + 0.0575, gy, gz, 0.025, 0.2, 0.08);
    for (const y of [-0.09, 0.09]) for (const z of [-0.032, 0.032]) this.cyl(gs, M$1.dark, gx + 5e-4, gy + y, gz + z, 4e-3, 2e-3, "x", 10);
    this.box(gs, M$1.black, gx + 3e-3, gy - 5e-3, gz, 6e-3, 0.032, 0.058);
    this.box(gs, M$1.dark, gx + 65e-4, gy - 5e-3, gz, 2e-3, 0.018, 7e-3);
    this.cyl(gs, M$1.grey, SX0 + 0.03, gy + 0.11, gz + 0.01, 9e-3, 0.022, "y", 12);
    gs.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(SX0 + 0.03, gy + 0.12, gz + 0.01), V3(SX0 + 0.03, gy + 0.145, gz - 0.01), V3(SX0 + 0.03, gy + 0.14, gz - 0.045), V3(SX0 + 0.03, gy + 0.125, -0.9)]), 16, 45e-4, 8), M$1.grey));
    verschmelzen(gs);
    gs.traverse((o) => {
      o.userData.anker = "S77";
    });
    this.s77Head = this.cyl(s, M$1.red.clone(), gx + 0.022, gy + 0.05, gz, 0.02, 0.03, "x");
    this.box(this.s77Head, M$1.yellow, 0, -0.0152, 0, 0.022, 1e-3, 4e-3);
    for (const e of [-1, 1]) this.box(this.s77Head, M$1.yellow, 8e-3, -0.0152, e * 35e-4, 0.01, 1e-3, 3e-3).rotation.y = e * 0.7;
    this.hit(this.s77Head, { label: "S77 NOT-STOP Schachtgrube (drücken / drehen zum Entriegeln)", use: () => {
      const g = this.sim.glied("S77");
      g.closed = !g.closed;
      this.act.toast(g.closed ? "S77 entriegelt: Anlage ist fahrbereit!" : "S77 gedrückt");
      this.act.s77Toggled();
    }, info: () => this.gliedInfo("S77") });
    this.gliedObj.S77 = this.s77Head;
    this.ankern("S77", this.s77Head);
    this.label(s, ["STOP"], gx + 3e-4, gy + 0.084, gz, 0.036, 0.012, Math.PI / 2, "#f2c200", "#111");
    const symbol = (glocke) => new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvas$1(64, 80, (g) => {
      g.fillStyle = glocke ? "#e79a1c" : "#1b1c1e";
      g.fillRect(0, 0, 64, 80);
      g.strokeStyle = glocke ? "#222" : "#e8e8e8";
      g.lineWidth = 3;
      g.beginPath();
      if (glocke) {
        g.moveTo(14, 54);
        g.quadraticCurveTo(22, 46, 22, 34);
        g.quadraticCurveTo(24, 20, 32, 20);
        g.quadraticCurveTo(40, 20, 42, 34);
        g.quadraticCurveTo(42, 46, 50, 54);
        g.closePath();
        g.moveTo(28, 60);
        g.lineTo(36, 60);
      } else {
        g.arc(32, 38, 10, 0, 7);
        for (let i2 = 0; i2 < 8; i2++) {
          const a = i2 * Math.PI / 4;
          g.moveTo(32 + 14 * Math.cos(a), 38 + 14 * Math.sin(a));
          g.lineTo(32 + 20 * Math.cos(a), 38 + 20 * Math.sin(a));
        }
      }
      g.stroke();
    }) });
    const druck2 = (dz, glocke) => this.box(s, symbol(glocke), gx + 8e-3, gy - 5e-3, gz + dz, 6e-3, 0.026, 0.022);
    this.hit(druck2(-0.0155, false), {
      label: "Taster Schachtlicht S72 (Grube)",
      use: () => {
        this.sim.k72 = !this.sim.k72;
        this.act.toast(`Schachtlicht ${this.sim.k72 ? "EIN" : "AUS"}`);
      },
      info: () => ({
        titel: "Taster Schachtlicht S72 an der Grubensteuerstelle",
        zustand: this.sim.k72 ? "Schachtlicht EIN" : "Schachtlicht AUS",
        blatt: "Blatt 25",
        zweck: "Schaltet über -X5.10/11 das Stromstoßrelais K72 im Schaltschrank: jeder Druck wechselt die Schachtbeleuchtung zwischen EIN und AUS."
      })
    });
    this.hit(druck2(0.0155, true), {
      label: "Notruftaster Schachtgrube (3 s halten)",
      hold: this.notrufHalt("grube"),
      info: () => ({
        titel: "Notruftaster Schachtgrube S24",
        zustand: this.sim.notruf.phase === "aus" ? "kein Notruf" : "Notruf läuft",
        blatt: "Blatt 22",
        zweck: "Wer in der Grube eingeschlossen ist, ruft hier die Notrufzentrale, ohne Notruffilter. Geht über die FST an die Sprechstelle auf dem Fahrkorbdach."
      })
    });
    const sd = this.box(s, M$1.blueCable, gx + 5e-3, gy - 0.056, gz, 0.01, 0.052, 0.052);
    this.box(sd, M$1.blueCable, 9e-3, 4e-3, 0, 0.01, 0.052, 0.03);
    this.cyl(sd, M$1.blueCable, 7e-3, -2e-3, 0, 0.024, 6e-3, "x", 24);
    this.ankern("X72G", sd);
    const i = this.sim.idx("S77");
    this.pitTerminals = [i, i + 1].map((p, n) => {
      const t2 = this.box(s, M$1.grey.clone(), SX0 + 0.03, gy + 0.05 - n * 0.06, gz + 0.065, 0.06, 0.05, 0.04);
      this.hit(t2, { label: `Grubensteuerstelle -X100.${p + 1} (${this.sim.pointName(p)})`, point: p, info: () => this.pointInfo(p) });
      return t2;
    });
  }
  pointInfo(p) {
    const on = this.sim.live()[p];
    return {
      titel: `Messpunkt Sicherheitskreis: ${this.sim.pointName(p)}`,
      zustand: on ? "Spannung liegt an" : "spannungslos",
      spannung: on ? "230 V AC gegen N" : "0 V gegen N",
      zweck: "Hier misst man, bis wohin der Sicherheitskreis Spannung hat. Der Fehler liegt zwischen dem letzten Punkt mit 230 V und dem ersten mit 0 V.",
      blatt: "Blatt 15–19"
    };
  }
  // ---------- Arbeitsbericht neben dem Schaltschrank (oberste Etage, Flur; Schrank selbst: cabinet.ts) ----------
  buildReport() {
    const s = this.scene, y0 = floorY(5), x = 1.75, z = SZ + WALL + 0.13;
    const rep = this.box(s, M$1.grey, x + 0.55, y0 + 1.3, z - 0.12, 0.21, 0.3, 0.01);
    this.label(s, ["ARBEITSBERICHT", "", "Auftrag", "abschließen"], x + 0.55, y0 + 1.3, z - 0.114, 0.2, 0.28, 0, "#ffffff", "#111", 30);
    this.hit(rep, { label: "Arbeitsbericht: Auftrag abschließen", use: () => this.act.finish() });
    const wz = z - 0.125, oy = y0 + 0.86, ordner = new THREE.Group();
    s.add(ordner);
    this.box(ordner, new THREE.MeshStandardMaterial({ color: 1916810, roughness: 0.55 }), x + 0.55, oy, wz + 0.033, 0.235, 0.315, 0.055);
    this.label(ordner, ["SCHALTPLAN", "Anlage LiftSim", "FST-2XT", "Alhamdan"], x + 0.55, oy + 0.075, wz + 0.0615, 0.19, 0.12, 0, "#ffffff", "#10224a", 50);
    this.box(ordner, M$1.grey, x + 0.55, oy - 0.085, wz + 0.066, 0.27, 0.15, 6e-3);
    this.box(ordner, M$1.grey, x + 0.55, oy - 0.16, wz + 0.035, 0.27, 6e-3, 0.066);
    this.label(ordner, ["Schaltplan", "E: aufschlagen"], x + 0.55, oy - 0.085, wz + 0.0695, 0.2, 0.07, 0, "#d8d8d4", "#333", 40);
    this.hit(ordner, { label: "Schaltplan-Ordner (E: aufschlagen)", use: () => this.act.ordner() });
  }
  // ---------- pro Frame ----------
  update(t2) {
    const s = this.sim;
    this.car.position.y = s.carY;
    if (!(Math.abs(s.carY - this.hkY) <= 0.01)) {
      this.hkY = s.carY;
      this.hk.geometry.dispose();
      const pts = haengekabel$1(s.carY);
      this.hk.geometry = flachkabel(pts, 96, (t22) => {
        const w = Math.min(1, t22 * (pts.length - 1)) * Math.PI / 2;
        return V3(Math.cos(w), 0, Math.sin(w));
      });
    }
    this.cw.position.y = floorY(N - 1) - s.carY + 0.45;
    for (const [r, achse, k2] of this.rollen) r.rotation[achse] = s.carY * k2;
    const slide = (p, o) => {
      p.slow.position.x = CX + 0.25 + o * 0.5;
      p.fast.position.x = CX - 0.25 + o * 1;
    };
    const da = s.inZone() ? s.near() : -1;
    this.landing.forEach((p, k2) => {
      const d = s.doors[k2];
      slide(p, d.open);
      p.feder.scale.x = 0.995 + 0.5 * d.open;
      let r = k2 === da && !d.manual ? Math.max(0, d.riegel * 4 - 3) : d.riegel;
      if (d.open > 0 && d.holdT <= 0 && (d.manual || k2 !== da)) r = d.open > 0.03 ? 0 : 0.6;
      if (s.lockBad === k2 && !d.open) r = Math.max(r, 0.12);
      p.hebel.rotation.z = 0.245 * r;
    });
    slide(this.carDoors.A, s.carDoor.A);
    slide(this.carDoors.B, s.carDoor.B);
    for (const side of ["A", "B"]) this.tuerAnim[side](s.carDoor[side]);
    for (const side of ["A", "B"]) this.schwerter[side](da >= 0 && sideOf(da) === side && !s.doors[da].manual ? s.doors[da].riegel : 0);
    const fix = TOP - 0.46, py = s.carY - 0.45, cwP = this.cw.position.y + CW_PY;
    const lang = [0, 0, 0, 0];
    for (let k2 = 0; k2 < 7; k2++) {
      const z = RZ$1(k2), x = XC(k2), [fx, fz] = FEDERN[k2];
      lang[0] = this.seil(0, k2, ROPE_L, fix, CAR_RZ + 0.075 - 0.025 * k2, ROPE_L, py, z);
      lang[1] = this.seil(1, k2, ROPE_R, py, z, ROPE_R, SH_Y, z);
      lang[2] = this.seil(2, k2, SH_X + SHEAVE_R, SH_Y, z, x, cwP, CW_PZ - CW_PR);
      lang[3] = this.seil(3, k2, x, cwP, CW_PZ + CW_PR, CW_X + fx, FIX_Y, FIX_Z + fz);
    }
    this.seile.forEach((im, strang) => {
      const map = im.material.map;
      map.repeat.y = lang[strang] / SEIL_BILD;
      map.offset.y = seilVersatz(strang, s.carY, lang[strang]);
      im.instanceMatrix.needsUpdate = true;
    });
    this.dirt.forEach((d, k2) => {
      d.visible = s.lockBad === k2;
      d.traverse((o) => {
        o.userData.noHit = !d.visible;
      });
    });
    this.stones.forEach((st, k2) => {
      st.visible = s.jam === k2;
      st.traverse((o) => {
        o.userData.noHit = !st.visible;
      });
    });
    const frei2 = this.stopperZeigen && s.stopperFrei() > 0;
    this.platzMat.opacity = 0.35 + 0.2 * Math.sin(t2 * 6);
    this.stopperObj.forEach((o, k2) => {
      for (const [p, { stein, platz }] of Object.entries(o)) {
        const an2 = s.stopper[k2].has(p), zeig2 = frei2 && s.stopperPasst(k2, p);
        stein.visible = an2;
        stein.traverse((m) => {
          m.userData.noHit = !an2;
        });
        platz.visible = zeig2;
        platz.userData.noHit = !zeig2;
      }
    });
    this.aufkleberObj.forEach((m, k2) => {
      m.visible = s.aufkleber[k2];
      m.userData.noHit = !s.aufkleber[k2];
    });
    for (const side of ["A", "B"]) this.lgDirt[side].visible = s.lgDirty === side;
    for (const [side, led2] of this.lgLeds) led2.material.emissive.setHex(!s.antrieb() ? 0 : s.lgDirty === side ? 16719904 : 2271795);
    const light = s.carLight();
    this.carLamp.intensity = light ? 3 : 0;
    for (const sp of this.carSpots) sp.material.emissiveIntensity = light ? 2 : 0;
    this.cabUpdate(t2);
    this.mech.update(t2 - this.tAlt);
    this.tAlt = t2;
    this.korb.update(t2);
    this.schachtLicht.emissiveIntensity = s.schachtLicht() ? 2 : 0;
    for (const l of this.schachtLampen) l.intensity = s.schachtLicht() ? 14 : 0;
    this.inspHandle.rotation.z = s.insp ? 0.8 : -0.8;
    this.s77Head.position.x = SX0 + 0.07 + (s.glied("S77").closed ? 0.022 : 0.012);
    this.roofStopHead.position.z = 0.28 + (s.glied("S77.5").closed ? 0.022 : 0.016);
    const jetzt = performance.now(), n = this.notruf;
    for (const tt of this.tasten) {
      const an2 = tt.an() || jetzt - tt.t < 400;
      tt.mat.emissiveIntensity = an2 ? 2 : 0;
    }
    const h = n.halt;
    if (h && !h.aus && jetzt - h.t0 >= (h.von === "kabine" ? 5e3 : 3e3)) {
      h.aus = true;
      const r = s.notrufTaster(h.von);
      this.act.toast(notrufMeldung(r));
      if (r === "wahl") klingeln();
    }
    const nr = s.notruf;
    if (nr.phase !== n.phase || nr.versuch !== n.versuch) {
      if (nr.phase === "spricht" && n.phase !== "spricht") {
        const text2 = zentraleText(nr.von);
        this.act.toast(`Grünes Symbol: Sprechverbindung. Zentrale: „${text2.slice(text2.indexOf(". ") + 2)}“`);
        if (!stumm && "speechSynthesis" in window) {
          const u = new SpeechSynthesisUtterance(text2);
          u.lang = "de-DE";
          u.rate = 1.02;
          speechSynthesis.speak(u);
        }
      } else if (nr.phase === "wahl" && n.phase === "wahl" && nr.versuch > n.versuch) this.act.toast(`Keine Verbindung zur Zentrale. Neuer Wahlversuch ${nr.versuch} von 12 …`);
      else if (nr.phase === "gespeichert") this.act.toast("Notruf gespeichert: 12 Wahlversuche ohne Verbindung. Notruf-Gateway prüfen!");
      else if (nr.phase === "aus" && n.phase === "spricht") this.act.toast("Die Notrufzentrale hat das Gespräch beendet.");
      n.phase = nr.phase;
      n.versuch = nr.versuch;
    }
    const wechsel = nr.phase === "aus" && s.fernAus && !s.gsmBereit(), b = Math.sin(jetzt / 250) > 0;
    n.gelb.emissiveIntensity = nr.phase !== "aus" || wechsel && b ? 1.6 : 0;
    n.gruen.emissiveIntensity = nr.phase === "spricht" || wechsel && !b ? 1.6 : 0;
    this.nrtUpdate(s.t);
    const f2 = s.atFloor(), near = Math.round((s.carY - floorY(0)) / 3);
    const an = s.on(), zu = an && s.gesperrt(), txt2 = !an ? "" : zu ? " --" : `${s.v > 0.01 ? "▲" : s.v < -0.01 ? "▼" : " "}${String(f2 >= 0 ? f2 : Math.max(0, Math.min(5, near))).padStart(2, "0")}`;
    const offen = f2 >= 0 && s.v === 0 && s.doors[f2].open > 0.5, ziele = [...s.calls];
    const aussen = !an || zu ? txt2 : s.insp || s.s21 ? "balken" : !offen ? txt2 : f2 === 0 || f2 < N - 1 && ziele.some((z) => z > f2) ? "▲" : "▼";
    for (const ind of this.indicators) if (ind.ctx.canvas.height === 128 && ind.last !== aussen) {
      ind.last = aussen;
      const g = ind.ctx;
      g.fillStyle = "#050505";
      g.fillRect(0, 0, 128, 128);
      g.fillStyle = g.strokeStyle = zu ? "#ff3030" : "#25f0c4";
      g.textAlign = "center";
      g.textBaseline = "middle";
      if (aussen === "balken") {
        g.lineWidth = 12;
        g.beginPath();
        g.arc(64, 64, 46, 0, 7);
        g.stroke();
        g.fillRect(34, 56, 60, 16);
      } else if (aussen === "▲" || aussen === "▼") {
        const q = aussen === "▲" ? 1 : -1, Y2 = (v) => 64 + q * v;
        g.beginPath();
        g.moveTo(64, Y2(-52));
        g.lineTo(108, Y2(-4));
        g.lineTo(20, Y2(-4));
        g.closePath();
        g.fill();
        g.fillRect(44, q > 0 ? 58 : 14, 40, 56);
      } else {
        g.font = "bold 58px monospace";
        g.fillText(aussen, 64, 68, 124);
      }
      g.fillStyle = "rgba(0,0,0,0.55)";
      for (let i = 0; i < 128; i += 8) {
        g.fillRect(i, 0, 2, 128);
        g.fillRect(0, i, 128, 2);
      }
      ind.tex.needsUpdate = true;
    }
    for (const ind of this.indicators) if (ind.ctx.canvas.height !== 128 && ind.last !== txt2) {
      ind.last = txt2;
      const g = ind.ctx;
      g.fillStyle = "#050505";
      g.fillRect(0, 0, 128, 64);
      g.fillStyle = zu ? "#ff3030" : "#30ff60";
      g.font = "bold 44px monospace";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(txt2, 64, 34);
      ind.tex.needsUpdate = true;
    }
    if (t2 - this.fstDrawn > 0.25) {
      this.fstDrawn = t2;
      this.drawFst();
    }
    for (const c of this.colliders) if (c.dynamic) {
      c.obj.updateWorldMatrix(true, false);
      c.box.setFromObject(c.obj);
    }
  }
  drawFst() {
    drawFront(this.fstCanvas.getContext("2d"), this.fstCanvas.width, this.fstCanvas.height, this.fst);
    this.fstTex.needsUpdate = true;
  }
}
const R = 0.22, STEP = 0.36;
const HOEHE$1 = [1.8, 1.15, 0.45], AUGE = [1.7, 1, 0.28];
class Player {
  constructor(cam, world2) {
    __publicField(this, "pos", new THREE.Vector3());
    // Füße
    __publicField(this, "yaw", 0);
    __publicField(this, "pitch", 0);
    __publicField(this, "vy", 0);
    __publicField(this, "haltung", 0);
    __publicField(this, "soll", 0);
    __publicField(this, "onCar", false);
    __publicField(this, "fallFrom", 0);
    __publicField(this, "keys", /* @__PURE__ */ new Set());
    __publicField(this, "free", false);
    __publicField(this, "freePos", new THREE.Vector3());
    __publicField(this, "freeYaw", 0);
    __publicField(this, "freePitch", 0);
    __publicField(this, "stick", new THREE.Vector2());
    // Daumen-Joystick am Handy: x rechts, y vor, Länge ≤ 1 = Tempo
    __publicField(this, "eyeH", 1.7);
    // Augenhöhe, gleitet beim Ducken
    __publicField(this, "bobT", 0);
    __publicField(this, "bobA", 0);
    // Schrittphase (rad) und Schrittstärke 0…1, auch für Körper und Hände
    __publicField(this, "tempo", 0);
    // Gehtempo m/s
    __publicField(this, "vrAuge", 0);
    // VR: Augenhöhe aus der Brille (0 = keine VR), daraus die Haltung
    __publicField(this, "vrY", 0);
    // VR: Boden des Rigs (Füße plus Stufenausgleich)
    __publicField(this, "vrSchritt", new THREE.Vector3());
    // VR: echter Schritt im Raum, wird wie Laufen gegen Wände geprüft
    __publicField(this, "sprung", 0);
    // zählt Versetzen (place, bewege, Teleport): VR stellt dann den Kopf über die Füße
    __publicField(this, "stepOff", 0);
    __publicField(this, "dip", 0);
    __publicField(this, "amBoden", true);
    __publicField(this, "warAufKabine", false);
    __publicField(this, "anim", null);
    this.cam = cam;
    this.world = world2;
    addEventListener("keydown", (e) => this.keys.add(e.code));
    addEventListener("keyup", (e) => this.keys.delete(e.code));
    addEventListener("blur", () => {
      this.keys.clear();
      this.stick.set(0, 0);
    });
    addEventListener("mousemove", (e) => {
      if (document.pointerLockElement) this.look(e.movementX, e.movementY, 22e-4);
    });
  }
  // 0 stehen, 1 hocken (Strg), 2 am Boden liegen (C); soll = gewünscht, haltung folgt, wenn über dem Kopf Platz ist
  get crouch() {
    return this.haltung > 0;
  }
  /** Umsehen um dx/dy Pixel (Maus oder Finger); beim Zoomen entsprechend feiner */
  look(dx, dy, k2) {
    k2 *= this.cam.fov / 70;
    if (this.free) {
      this.freeYaw -= dx * k2;
      this.freePitch = clampPitch(this.freePitch - dy * k2);
    } else {
      this.yaw -= dx * k2;
      this.pitch = clampPitch(this.pitch - dy * k2);
    }
  }
  eye() {
    return this.eyeH;
  }
  get steigt() {
    return !!this.anim;
  }
  height() {
    return HOEHE$1[this.haltung];
  }
  place(x, y, z, yaw) {
    this.pos.set(x, y, z);
    this.vrY = y;
    this.sprung++;
    this.yaw = yaw;
    this.pitch = 0;
    this.vy = 0;
    this.fallFrom = y;
    this.anim = null;
    this.stepOff = 0;
    this.dip = 0;
  }
  /** Steigen statt Teleport: Füße gleiten über einen Bogen (erst hoch, dann hinüber) zum Ziel, Blick dreht mit */
  bewege(x, y, z, yaw, fertig) {
    if (this.vrAuge) {
      this.place(x, y, z, this.yaw);
      this.haltung = this.soll = 0;
      fertig == null ? void 0 : fertig();
      return;
    }
    const a = this.pos.clone(), b = new THREE.Vector3(x, y, z), top = Math.max(a.y, b.y) + 0.35;
    const T2 = Math.min(2.2, 0.7 + a.distanceTo(b) * 0.35);
    let d = yaw - this.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.anim = { p: [a, new THREE.Vector3(a.x, top, a.z), new THREE.Vector3(b.x, top, b.z), b], yaw0: this.yaw, yaw1: this.yaw + d, t: 0, T: T2, fertig };
    this.vy = 0;
    this.haltung = this.soll = 0;
  }
  toggleFree() {
    this.free = !this.free;
    if (this.free) {
      this.freePos.copy(this.pos).y += this.eyeH;
      this.freeYaw = this.yaw;
      this.freePitch = this.pitch;
    }
  }
  /** Mit der Kabine mitfahren, wenn nicht gelaufen wird (FreeCam, FST-Bedienteil offen): sonst bleibt der Körper in der alten Höhe und stürzt ab */
  mitfahren() {
    if (!this.onCar || this.anim) return;
    const g = this.ground();
    if (g.car) this.pos.y = this.fallFrom = this.vrY = g.y;
  }
  wish(speed, yaw) {
    const f2 = (this.keys.has("KeyW") ? 1 : 0) - (this.keys.has("KeyS") ? 1 : 0);
    const r = (this.keys.has("KeyD") ? 1 : 0) - (this.keys.has("KeyA") ? 1 : 0);
    const v = new THREE.Vector3(r, 0, -f2);
    if (v.lengthSq()) v.normalize();
    else v.set(this.stick.x, 0, -this.stick.y);
    return v.multiplyScalar(speed).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  }
  blocked(x, z) {
    const feet = this.pos.y, top = feet + this.height();
    const hits = (b, px2, pz) => b.max.y > feet + STEP && b.min.y < top && px2 + R > b.min.x && px2 - R < b.max.x && pz + R > b.min.z && pz - R < b.max.z;
    return this.world.colliders.some(({ box: b }) => hits(b, x, z) && !hits(b, this.pos.x, this.pos.z));
  }
  ground() {
    let y = -50, car = false;
    const x = this.pos.x, z = this.pos.z, r = 0.12;
    for (const c of this.world.colliders) {
      const b = c.box;
      if (x + r > b.min.x && x - r < b.max.x && z + r > b.min.z && z - r < b.max.z && b.max.y <= this.pos.y + STEP && b.max.y > y) {
        y = b.max.y;
        car = !!c.car;
      }
    }
    return { y, car };
  }
  /** Gibt die Fallhöhe zurück, wenn der Spieler gerade gelandet ist. */
  update(dt) {
    if (this.anim) return this.steigen(dt);
    if (this.free) {
      this.mitfahren();
      const sp2 = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") ? 0.8 : 4;
      this.freePos.add(this.wish(sp2, this.freeYaw).multiplyScalar(dt));
      this.freePos.y += ((this.keys.has("Space") ? 1 : 0) - (this.keys.has("ControlLeft") || this.keys.has("ControlRight") ? 1 : 0)) * sp2 * dt;
      this.cam.position.copy(this.freePos);
      this.cam.rotation.set(this.freePitch, this.freeYaw, 0, "YXZ");
      return 0;
    }
    if (this.vrAuge) this.soll = this.vrAuge < 0.7 ? 2 : this.vrAuge < 1.35 ? 1 : 0;
    if (this.soll < this.haltung) {
      const { x, y, z } = this.pos, h0 = HOEHE$1[this.haltung] - 0.05, h1 = HOEHE$1[this.soll];
      if (!this.world.colliders.some(({ box: b }) => b.min.y < y + h1 && b.min.y > y + h0 && x + R > b.min.x && x - R < b.max.x && z + R > b.min.z && z - R < b.max.z)) this.haltung = this.soll;
    } else this.haltung = this.soll;
    const sp = this.haltung === 2 ? 0.5 : this.haltung === 1 ? 1.2 : this.keys.has("ShiftLeft") ? 4.5 : 2.6;
    const m = this.wish(sp, this.yaw).multiplyScalar(dt).add(this.vrSchritt), x0 = this.pos.x, z0 = this.pos.z;
    if (!this.blocked(this.pos.x + m.x, this.pos.z)) this.pos.x += m.x;
    if (!this.blocked(this.pos.x, this.pos.z + m.z)) this.pos.z += m.z;
    this.tempo = dt > 0 ? Math.hypot(this.pos.x - x0, this.pos.z - z0) / dt : 0;
    let landed = 0;
    const g = this.ground(), y0 = this.pos.y;
    const stufeAb = this.amBoden && this.vy <= 0 && this.pos.y - g.y > 0.03 && this.pos.y - g.y <= STEP;
    if (!stufeAb && (this.pos.y > g.y + 0.03 || this.vy > 0)) {
      this.vy -= 9.81 * dt;
      this.pos.y += this.vy * dt;
      if (this.pos.y <= g.y) {
        landed = this.fallFrom - g.y;
        this.pos.y = g.y;
        this.vy = 0;
      }
    } else {
      if (this.fallFrom - g.y > 0.4) landed = this.fallFrom - g.y;
      this.pos.y = g.y;
      this.vy = 0;
      this.fallFrom = g.y;
      if (this.keys.has("Space") && !this.haltung) this.vy = 3.2;
      if (!(g.car && this.warAufKabine) && Math.abs(this.pos.y - y0) > 4e-3) this.stepOff = Math.max(-0.4, Math.min(0.4, this.stepOff + y0 - this.pos.y));
    }
    if (this.vy <= 0 && this.pos.y > this.fallFrom) this.fallFrom = this.pos.y;
    this.onCar = g.car && this.pos.y - g.y < 0.05;
    this.amBoden = this.pos.y - g.y < 0.01 && this.vy === 0;
    this.warAufKabine = this.onCar;
    if (landed > 0.25) this.dip = Math.min(0.22, 0.05 + landed * 0.06);
    this.kopf(dt, this.amBoden ? this.tempo : 0);
    return landed;
  }
  steigen(dt) {
    var _a3;
    const a = this.anim;
    a.t = Math.min(a.T, a.t + dt);
    const u = a.t / a.T, k2 = u * u * (3 - 2 * u), [p0, p1, p22, p3] = a.p, w = 1 - k2;
    this.pos.copy(p0).multiplyScalar(w * w * w).addScaledVector(p1, 3 * w * w * k2).addScaledVector(p22, 3 * w * k2 * k2).addScaledVector(p3, k2 * k2 * k2);
    this.yaw = a.yaw0 + (a.yaw1 - a.yaw0) * k2;
    this.kopf(dt, 1.6 * Math.sin(Math.PI * u));
    if (a.t >= a.T) {
      this.anim = null;
      this.vy = 0;
      this.fallFrom = this.pos.y;
      this.amBoden = true;
      (_a3 = a.fertig) == null ? void 0 : _a3.call(a);
    }
    return 0;
  }
  /** Kamera: Augenhöhe, Stufenausgleich, Kopfwippen, Landefedern */
  kopf(dt, tempo) {
    const f2 = (r) => Math.min(1, dt * r);
    this.eyeH += (AUGE[this.haltung] - this.eyeH) * f2(9);
    this.stepOff += (0 - this.stepOff) * f2(11);
    this.dip += (0 - this.dip) * f2(7);
    this.bobA += (Math.min(1, tempo / 2.6) - this.bobA) * f2(8);
    this.bobT += tempo * dt * (Math.PI * 2 / 1.4);
    if (this.vrAuge) {
      this.eyeH = this.vrAuge;
      this.vrY = this.pos.y + this.stepOff;
      return;
    }
    const by = Math.sin(this.bobT * 2) * 0.022 * this.bobA, bx = Math.sin(this.bobT) * 0.014 * this.bobA;
    this.cam.position.set(this.pos.x + Math.cos(this.yaw) * bx, this.pos.y + this.eyeH + this.stepOff - this.dip + by, this.pos.z - Math.sin(this.yaw) * bx);
    this.cam.rotation.set(this.pitch, this.yaw, Math.sin(this.bobT) * 6e-3 * this.bobA, "YXZ");
  }
}
const clampPitch = (p) => Math.max(-1.5, Math.min(1.5, p));
const RX = 0.94, RZ = 0.915, R_IN = 3e-3, R_OUT = 0.012;
const ist = (k2, bmk) => {
  const b = bmk === "USV2" ? "A1000" : key(bmk);
  return k2 === b || LEISTE.has(b) && k2.startsWith(b + ".");
};
const name = (k2) => k2 === "HV" ? "Hausverteilung" : k2.startsWith("raus") ? "Kabeleinführung" : "-" + k2;
class Stromweg3D {
  // Adern im Fahrkorb: hängen an der Kabine, beim Fahren kein Neuaufbau
  constructor(world2, box2) {
    __publicField(this, "fest", null);
    __publicField(this, "schwebt", null);
    __publicField(this, "alle", []);
    __publicField(this, "stand", "");
    __publicField(this, "draht", /* @__PURE__ */ new Map());
    __publicField(this, "nr", -1);
    __publicField(this, "zuletzt", 0);
    __publicField(this, "suche", /* @__PURE__ */ new WeakMap());
    // Polygonzüge mit Hüllkugel: die meisten liegen weit neben dem Strahl
    __publicField(this, "group", new THREE.Group());
    __publicField(this, "mats", {
      live: new THREE.MeshBasicMaterial({ color: 16765500, transparent: true, opacity: 0.9, depthTest: false, depthWrite: false }),
      plan: new THREE.MeshBasicMaterial({ color: 10135218, transparent: true, opacity: 0.5, depthTest: false, depthWrite: false }),
      pe: new THREE.MeshBasicMaterial({ color: 4182122, transparent: true, opacity: 0.85, depthTest: false, depthWrite: false })
    });
    __publicField(this, "sig", "");
    __publicField(this, "sigK", "");
    __publicField(this, "korbGrp", new THREE.Group());
    this.world = world2;
    this.box = box2;
    world2.scene.add(this.group);
    world2.car.add(this.korbGrp);
  }
  /** Adern an einem angeklickten Teil */
  netzeVon(obj, hit) {
    if (hit.point !== void 0) return [SK_NETZ(hit.point)];
    for (let o = obj; o; o = o.parent) if (o.userData.netze) return o.userData.netze;
    let k2;
    if (hit.door !== void 0) k2 = sideOf(hit.door) === "A" ? "S130.1" : "S130.2";
    for (let o = obj; o && !k2; o = o.parent) k2 = o.userData.anker;
    if (!k2) return [];
    const kk = key(k2);
    return [...NETZE.keys()].filter((n) => enden(n).includes(kk));
  }
  get an() {
    return !!(this.schwebt ?? this.fest);
  }
  /** alle Adern mit ihrem Verlauf; neu nur, wenn sich die Kabine bewegt hat */
  adern() {
    var _a3, _b2;
    const stand = this.world.sim.carY.toFixed(1) + this.world.korb.lage();
    if (stand === this.stand) return this.alle;
    this.stand = stand;
    const S2 = this.world.schrank.obj, out = [], knoten = /* @__PURE__ */ new Map();
    this.world.schrank.draehte.forEach((d, i) => {
      const [a, b] = [d.a, d.b].map((x) => x === "raus" ? `raus#${i}` : x), net2 = d.netz ?? "";
      let pts = this.draht.get(d);
      if (!pts) this.draht.set(d, pts = d.pts.map((p) => ({ p: S2.localToWorld(p.clone()), r: R_IN })));
      out.push({ nr: out.length, net: net2, a, b, linien: [pts], pin: d.pin });
      if (net2) knoten.set(net2, [...knoten.get(net2) ?? [], a, b]);
    });
    this.world.car.updateWorldMatrix(true, false);
    for (const n of NETZE.keys()) {
      const da = knoten.get(n) ?? [], zone2 = (k2) => {
        var _a4;
        return (_a4 = this.world.anker.get(k2)) == null ? void 0 : _a4[0].zone;
      };
      const feld2 = enden(n).filter((k2) => zone2(k2) && zone2(k2) !== "cab" && !da.includes(k2)), raus = da.filter((k2) => k2.startsWith("raus"));
      for (const k2 of feld2) for (const von of raus.length ? raus : [da[0] ?? feld2[0]]) if (k2 !== von) out.push({
        nr: out.length,
        net: n,
        a: von,
        b: k2,
        kabel: von.startsWith("raus"),
        linien: [this.weg(von, k2, zone2(k2) !== "korb")],
        korb: zone2(k2) === "korb" ? (_a3 = this.world.korb.adern.get(n)) == null ? void 0 : _a3.map((w) => w.map((p) => this.world.car.localToWorld(p.clone()))) : void 0
      });
      for (const k2 of new Set(da)) if (((_b2 = klemme$1(k2)) == null ? void 0 : _b2.k.art) === "PE") out.push({ nr: out.length, net: n, a: "X1", b: k2, kabel: true, linien: [] });
    }
    return this.alle = out;
  }
  naechste(ray2, adern, max, tol) {
    const s = new THREE.Vector3(), q = new THREE.Vector3();
    let best = null, min = 1;
    const rand = tol(max);
    for (const a of adern) {
      let zuege = this.suche.get(a);
      if (!zuege) this.suche.set(a, zuege = [...a.linien.map((l) => l.map((x) => x.p)), ...a.korb ?? []].map((l) => [l, new THREE.Sphere().setFromPoints(l)]));
      for (const [l, kugel] of zuege) {
        if (ray2.distanceSqToPoint(kugel.center) > (kugel.radius + rand) ** 2) continue;
        for (let i = 1; i < l.length; i++) {
          const d2 = ray2.distanceSqToSegment(l[i - 1], l[i], s, q), t2 = s.distanceTo(ray2.origin);
          if (t2 > max) continue;
          const m = d2 / tol(t2) ** 2;
          if (m < min) {
            min = m;
            best = a;
          }
        }
      }
    }
    return best;
  }
  /** worauf zeigt der Strahl: die nächste Ader, sonst am angezielten Gerät seine nächstliegende. Ohne Strahl: nichts */
  zeigt(ray2, weit = 0, ziel = null) {
    if (!ray2) {
      this.schwebt = null;
      return;
    }
    const max = weit + 0.2;
    this.schwebt = this.naechste(ray2, this.adern(), max, (t2) => Math.max(6e-3, 0.01 * t2));
    if (this.schwebt || !ziel) return;
    const netze = new Set(this.netzeVon(ziel.obj, ziel.hit));
    if (netze.size) this.schwebt = this.naechste(ray2, this.adern().filter((a) => netze.has(a.net)), max, () => 10);
  }
  /** Klick: die Ader unter dem Zeiger festhalten, ins Leere löst sie */
  halte() {
    this.fest = this.schwebt;
    return !!this.fest;
  }
  aus() {
    this.fest = this.schwebt = null;
  }
  clear(g = this.group) {
    for (const c of [...g.children]) {
      c.geometry.dispose();
      g.remove(c);
    }
  }
  update(t2) {
    const d = this.schwebt ?? this.fest;
    if (!d) {
      if (this.sig) {
        this.clear();
        this.clear(this.korbGrp);
        this.box.classList.add("hidden");
        this.sig = this.sigK = "";
        this.nr = -1;
      }
      return;
    }
    this.mats.live.opacity = 0.65 + 0.3 * Math.sin(t2 * 6);
    if (d.nr === this.nr && t2 - this.zuletzt < 0.15) return;
    this.nr = d.nr;
    this.zuletzt = t2;
    const s = this.world.sim, L = liveNetze(s), adern = this.adern(), a = adern[d.nr], w = this.wegVon(a, adern);
    const imKorb = new Set(w.teile.filter((x) => x.korb).map((x) => x.net));
    const sigK = a.nr + ":" + w.teile.map((x) => x.nr + (L.has(x.net) ? "+" : "-")).join() + w.netze.join() + this.world.korb.lage(), sig = sigK + this.stand;
    if (sig === this.sig) return;
    const neuK = sigK !== this.sigK;
    this.sig = sig;
    this.sigK = sigK;
    this.clear();
    if (neuK) this.clear(this.korbGrp);
    const leer = () => ({ live: [], plan: [], pe: [] }), geo = leer(), geoK = leer();
    const mat = (n) => {
      var _a3;
      return ((_a3 = NETZE.get(n)) == null ? void 0 : _a3.art) === "PE" ? "pe" : L.has(n) ? "live" : "plan";
    }, punkte = /* @__PURE__ */ new Map();
    for (const x of w.teile) {
      const dick = x.nr === a.nr ? 1.7 : 1;
      for (const l of x.linien) this.linie(l, dick, geo[mat(x.net)]);
      for (const k2 of [x.a, x.b]) punkte.set(k2, x.net);
    }
    if (neuK) for (const n of imKorb) for (const l of this.world.korb.adern.get(n) ?? []) this.linie(l.map((p) => ({ p, r: R_IN })), 1, geoK[mat(n)]);
    for (const [k2, n] of punkte) for (const x of this.world.anker.get(k2) ?? []) {
      const p = x.obj.getWorldPosition(new THREE.Vector3()), r = (x.zone === "cab" || x.obj.userData.klein ? R_IN : R_OUT) * 2.6;
      geo[mat(n)].push(new THREE.SphereGeometry(r, 10, 6).translate(p.x, p.y, p.z));
    }
    for (const [g, grp] of [[geo, this.group], [geoK, this.korbGrp]]) for (const [m, gs] of Object.entries(g)) if (gs.length) {
      const mesh = new THREE.Mesh(mergeGeometries(gs), this.mats[m]);
      mesh.renderOrder = 20;
      mesh.userData.noHit = true;
      mesh.raycast = () => {
      };
      mesh.frustumCulled = false;
      grp.add(mesh);
      gs.forEach((g22) => g22.dispose());
    }
    this.text(s, a, w, L);
  }
  wegVon(a, adern) {
    if (a.net) return aderWeg(this.world.sim, a, adern, ist);
    return { teile: [a], netze: [], ueber: [], quelle: "", ende: a.b, abzweige: [], luecken: [] };
  }
  linie(pts, dick, out) {
    const Y2 = new THREE.Vector3(0, 1, 0);
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1].p, b = pts[i].p, d = b.clone().sub(a), l = d.length(), r = Math.min(pts[i - 1].r, pts[i].r) * dick;
      if (l < 1e-5) continue;
      const g = new THREE.CylinderGeometry(r, r, l, 6, 1, true);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y2, d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      out.push(g);
      if (i > 1 && d.dot(a.clone().sub(pts[i - 2].p).normalize()) < 0.97) out.push(new THREE.SphereGeometry(r, 6, 4).translate(a.x, a.y, a.z));
    }
  }
  /** Weg von Bauteil a zu Bauteil b; Mehrfach-Anker (Sperrmittel aller Türen, Schachtleuchten) werden in Reihe durchlaufen */
  weg(ka, kb, reihe) {
    const A = this.world.anker.get(ka) ?? [{ obj: this.world.schrank.obj, zone: "cab" }], B2 = this.world.anker.get(kb);
    const a = this.byY(A).at(-1), b = this.byY(B2)[0];
    const pa2 = this.hoch(a, ka), pb = this.hoch(b, kb);
    let pts;
    if (a.zone === "korb" && b.zone === "korb") pts = [a, b].map((x) => ({ p: x.obj.getWorldPosition(new THREE.Vector3()), r: R_OUT }));
    else pts = [...pa2, ...pb.reverse()];
    if (reihe && B2.length > 1) {
      const s = this.byY(B2), tuer = kb.startsWith("S130");
      for (let i = 1; i < s.length; i++) pts.push(...tuer ? [...this.tuer(s[i - 1]).slice(1), ...this.tuer(s[i]).reverse()] : [{ p: s[i].obj.getWorldPosition(new THREE.Vector3()), r: R_OUT }]);
    }
    return pts;
  }
  byY(a) {
    return [...a].sort((x, y) => y.obj.getWorldPosition(new THREE.Vector3()).y - x.obj.getWorldPosition(new THREE.Vector3()).y);
  }
  /** Sperrmittel → Abzweigdose → Eckkanal (wie in world.buildLeitung verlegt) */
  tuer(a) {
    const p = a.obj.getWorldPosition(new THREE.Vector3()), z = Math.sign(p.z), V2 = (x, y, zz) => ({ p: new THREE.Vector3(x, y, zz), r: R_OUT });
    return [V2(p.x, p.y, p.z), V2(p.x - 0.24, p.y - 0.03, z * 0.929), V2(LTG.xk, p.y - 0.03, z * LTG.zd)];
  }
  /** Weg von einem Bauteil bis zur Wanddurchführung auf Etage 5, dem Treffpunkt aller Wege zum Schaltschrank */
  hoch(a, k2) {
    const s = this.world.sim, p = a.obj.getWorldPosition(new THREE.Vector3()), V2 = (x, y, z) => ({ p: new THREE.Vector3(x, y, z), r: R_OUT });
    const { yt, yq, xk, zd, xd, xs, zk } = LTG, ende = V2(xd, yt, zd);
    const kanal2 = (z) => [...z < 0 ? [V2(xk, yq, -zd), V2(xk, yq, zd)] : [], V2(xk, yt, zd), ende];
    if (a.zone === "cab") {
      const raus = this.world.schrank.raus.map((v) => ({ p: this.world.schrank.obj.localToWorld(v.clone()), r: R_OUT })), e = raus.at(-1).p;
      return [...raus, V2(e.x, yt, zk), V2(xs, yt, zk), V2(xd, yt, zk), ende];
    }
    if (a.zone === "schacht") {
      if (k2.startsWith("S130")) return [...this.tuer(a), ...kanal2(p.z)];
      if (p.x < 0) return [V2(p.x, p.y, p.z), V2(xk, p.y, p.z < 0 ? -zd : zd), ...kanal2(p.z)];
      if (p.y < 2) return [V2(p.x, p.y, p.z), V2(p.x, 0.01, p.z), V2(xk, 0.03, p.z), V2(xk, 0.03, zd), ...kanal2(1)];
      return [V2(p.x, p.y, p.z), V2(RX, p.y, RZ), V2(RX, yt, RZ), ende];
    }
    const hk = [...HK_KORB.map((q) => q.clone().setY(q.y + s.carY)).reverse(), ...haengekabel$1(s.carY).reverse(), ...[...HK_FEST].reverse()];
    return [...hk.map((q) => ({ p: q, r: R_OUT })), V2(xk, 2, zd), ...kanal2(1)];
  }
  text(s, a, w, L) {
    const n = NETZE.get(a.net), wo2 = `<small>${name(a.a)} → ${name(a.b)}</small>`;
    if (!n) this.box.innerHTML = `<b>👓 Signalader der FST${a.pin ? ` (Pin ${a.pin})` : ""}</b><br>${wo2}<br><small>Nicht in der Netzliste. Ins Leere klicken = aus.</small>`;
    else {
      const chips = [`<span class="g q">${w.quelle ? name(w.quelle) : w.netze[0]}</span>`];
      w.netze.forEach((x, i) => {
        var _a3;
        if (i > 0) {
          const zu = ((_a3 = VERB.find((v) => v.a === w.netze[i - 1] && v.b === x && v.bmk === w.ueber[i - 1])) == null ? void 0 : _a3.zu(s)) ?? true;
          chips.push(`<span class="ar ${zu ? "" : "off"}">➜</span><span class="g ${zu ? "on" : "bad"}">${w.ueber[i - 1]}${zu ? "" : " ✖ offen"}</span>`);
        }
        chips.push(`<span class="ar ${L.has(x) ? "" : "off"}">➜</span><span class="g n ${L.has(x) ? "on" : "off"}${x === a.net ? " sel" : ""}">${NETZE.get(x).name}</span>`);
      });
      this.box.innerHTML = `<b>👓 Ader: ${n.name}</b> <small>(${n.id})</small><br>${wo2} · ${spannung(s, n, L.has(n.id))} · <small>${L.has(n.id) ? "Gelb = Strom fließt gerade." : "Spannungslos: grau = Weg laut Plan."} Ins Leere klicken = aus.</small><div class="chips">${chips.join("")}</div><b>Endet bei:</b> ${name(w.ende)}`;
    }
    this.box.classList.remove("hidden");
  }
  /** Selbstprüfung (DEV): jede Ader braucht im 3D-Modell mindestens zwei Enden */
  pruefung() {
    var _a3, _b2, _c;
    const f2 = [], fehlt = /* @__PURE__ */ new Set();
    for (const n of NETZE.keys()) {
      const ks = enden(n);
      ks.filter((k2) => !this.world.anker.has(k2)).forEach((k2) => fehlt.add(k2));
      if (ks.filter((k2) => this.world.anker.has(k2)).length < 2) f2.push(`Ader ${n}: nur ${ks.filter((k2) => this.world.anker.has(k2)).join(", ") || "keine"} im 3D-Modell`);
      const c = ks.filter((k2) => {
        var _a4;
        return ((_a4 = this.world.anker.get(k2)) == null ? void 0 : _a4[0].zone) === "cab";
      }).length, aus = ks.length > c;
      if ((c > 1 || c && aus) && !((_a3 = this.world.schrank.adern.get(n)) == null ? void 0 : _a3.length)) f2.push(`Ader ${n}: im Schrank nicht verlegt`);
      if (ks.some((k2) => {
        var _a4;
        return ((_a4 = this.world.anker.get(k2)) == null ? void 0 : _a4[0].zone) === "korb";
      }) && !((_b2 = this.world.korb.adern.get(n)) == null ? void 0 : _b2.length)) f2.push(`Ader ${n}: im Fahrkorb nicht verlegt`);
    }
    if (fehlt.size) f2.push(`ohne 3D-Anker: ${[...fehlt].join(", ")}`);
    for (const d of this.world.schrank.draehte) if ((d.a === "A1" || d.b === "A1") && !d.pin) f2.push(`Ader ${d.netz ?? ""} ${d.a}–${d.b}: ohne Pin an der FST`);
    for (const l of LEISTEN) for (const kk of l.k) {
      const t2 = `${l.id}.${kk.nr}`, b = this.world.schrank.belegt.get(t2) ?? [];
      if (!b.length) f2.push(`Klemme ${t2}: keine Ader`);
      else if (l.feld && !kk.innen && !b.includes("feld")) f2.push(`Klemme ${t2}: Feldader fehlt`);
      else if (((_c = l.br) == null ? void 0 : _c.some((p) => p.includes(kk.nr))) && !b.includes("bruecke")) f2.push(`Klemme ${t2}: Brücke fehlt`);
    }
    const adern = this.adern(), s = this.world.sim, kreis = /* @__PURE__ */ new Map();
    for (const a of adern) {
      if (!a.net) continue;
      const w = this.wegVon(a, adern), wer = `Weg ${a.net} ${a.a}–${a.b}`, grad = /* @__PURE__ */ new Map(), q = w.teile[0];
      for (const x of w.teile) for (const k2 of [x.a, x.b]) grad.set(x.net + "|" + k2, (grad.get(x.net + "|" + k2) ?? 0) + 1);
      if (w.luecken.length) f2.push(`${wer}: reißt ab in ${w.luecken.join(", ")}`);
      if (!w.teile.includes(a)) f2.push(wer + ": die Ader selbst fehlt");
      if (!q || !(ist(q.a, w.quelle) || ist(q.b, w.quelle))) f2.push(`${wer}: beginnt nicht an der Quelle ${w.quelle}`);
      if ([...grad.values()].some((g) => g > 2)) f2.push(wer + ": verzweigt");
      if (w.teile.some((x, i) => {
        const y = w.teile[i + 1];
        return x.kabel && (y == null ? void 0 : y.kabel) && x.net === y.net && x.b === y.b && w.teile.indexOf(x) > w.teile.indexOf(a);
      })) f2.push(wer + ": läuft vom Gerät zurück in den Schrank");
      if (a.net.startsWith("SK.")) kreis.set(a.net, kreis.get(a.net) || w.netze.includes(SK_NETZ(s.chain.length)));
      if (new Set(w.netze).size !== w.netze.length) f2.push(wer + ": ein Netz zweimal");
    }
    for (const [n, bis] of kreis) if (!bis) f2.push(`Weg ${n}: keine Ader führt bis ans Ende des Sicherheitskreises`);
    if (!s.adernLos) {
      auswerten(this.world, s);
      f2.push(...[...s.offen].map((p) => `Adernmodell: Sicherheitskreis SK.${p} zerfällt`), ...[...s.ab].map((n) => `Adernmodell: ${n} zerfällt`));
    }
    return f2;
  }
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const std = (color, roughness = 0.6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const M = {
  strick: std(6120299, 0.95),
  nitril: std(2500909, 0.55),
  bundRand: std(15234590, 0.8),
  jacke: std(16777215, 0.42),
  jackeDunkel: std(723466, 0.5),
  reflex: std(13619926, 0.25, 0.7),
  orange: std(15234590, 0.7),
  hose: std(2041474, 0.85),
  stoff: std(1381915, 0.9),
  guertel: std(5124896, 0.55),
  muetze: std(1514294, 0.85),
  schuh: std(1644827, 0.55),
  sohle: std(2829099, 0.95),
  kappe: std(3816770, 0.45, 0.2),
  senkel: std(9408399, 0.8),
  metall: std(11843772, 0.3, 0.85),
  haut: std(13145204, 0.7),
  haar: std(2891026, 0.9),
  augweiss: std(15657700, 0.4),
  lippe: std(10248014, 0.6),
  rot: std(12853280, 0.5),
  gelb: std(15909376, 0.55),
  schwarz: std(1447446, 0.6),
  grau: std(3882563, 0.5),
  dunkel: std(789516, 0.4)
};
const mk = (p, g, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.userData.noHit = true;
  o.raycast = () => {
  };
  p.add(o);
  return o;
};
const rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
const zyl = (r0, r1, l, achse = "y", seg2 = 14) => {
  const g = new THREE.CylinderGeometry(r0, r1, l, seg2);
  if (achse === "x") g.rotateZ(Math.PI / 2);
  if (achse === "z") g.rotateX(Math.PI / 2);
  return g;
};
const kapsel = (r, len) => new THREE.CapsuleGeometry(r, len, 3, 10).rotateX(-Math.PI / 2).translate(0, 0, -len / 2);
const gruppe = (p, x = 0, y = 0, z = 0) => {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
};
function lage(F, U2) {
  const z = F.clone().normalize().negate(), x = U2.clone().cross(z).normalize(), y = z.clone().cross(x);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const rohr = (pts, r, seg2 = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg2, r, 6, false);
const POSE = {
  offen: { f: [[0.25, 0.3, 0.15], [0.35, 0.4, 0.2], [0.45, 0.45, 0.25], [0.55, 0.5, 0.3]], d: [0.25, 0.15, 0.1], sp: [-0.06, 0, 0.05, 0.12] },
  zeigen: { f: [[0, 0.04, 0.04], [1.45, 1.6, 1], [1.5, 1.6, 1], [1.5, 1.55, 1]], d: [0.6, 0.5, 0.35] },
  faust: { f: [[1.2, 1.5, 0.9], [1.25, 1.55, 0.9], [1.3, 1.55, 0.9], [1.35, 1.5, 0.9]], d: [0.55, 0.45, 0.35], sp: [-0.04, -0.12, 0.12, 0.14] },
  locker: { f: [[0.35, 0.5, 0.3], [0.5, 0.7, 0.4], [0.65, 0.85, 0.5], [0.75, 0.9, 0.55]], d: [0.3, 0.25, 0.2] },
  kneif: { f: [[0.5, 0.7, 0.5], [0.75, 0.9, 0.55], [1.05, 1.15, 0.7], [1.15, 1.2, 0.7]], d: [0.5, 0.5, 0.4] },
  // kleines Teil zwischen Daumen und Zeigefinger
  stift: { f: [[0.45, 0.55, 0.3], [0.75, 0.9, 0.55], [1.25, 1.45, 0.9], [1.35, 1.45, 0.9]], d: [0.5, 0.3, 0.15] },
  halten: { f: [[0.2, 0.55, 0.7], [0.18, 0.55, 0.7], [0.2, 0.55, 0.7], [0.3, 0.6, 0.7]], d: [0.3, 0.55, 0.6] }
  // Gerät in der Hand, Fingerkuppen greifen darum
};
function baueHand(links) {
  const s = links ? -1 : 1, g = new THREE.Group();
  mk(g, rb(0.084, 0.027, 0.09, 0.011), M.nitril, 0, 0, -0.05);
  mk(g, rb(0.079, 0.012, 0.08, 5e-3), M.strick, 0, 85e-4, -0.047);
  mk(g, rb(0.078, 8e-3, 0.016, 4e-3), M.nitril, 0, 0.0115, -0.088);
  mk(g, new THREE.SphereGeometry(0.02, 12, 8).scale(1, 0.6, 1.3), M.nitril, -0.024 * s, -8e-3, -0.03);
  mk(g, zyl(0.04, 0.037, 0.045, "z", 18).scale(1.13, 0.82, 1), M.strick, 0, 0, 0.015).userData.bund = true;
  mk(g, zyl(0.0412, 0.0412, 8e-3, "z", 18).scale(1.13, 0.82, 1), M.bundRand, 0, 0, 0.026).userData.bund = true;
  const X = [-0.03, -98e-4, 0.0102, 0.029], Z2 = [-0.092, -0.095, -0.092, -0.085];
  const L = [[0.042, 0.026, 0.021], [0.046, 0.029, 0.022], [0.043, 0.027, 0.021], [0.034, 0.021, 0.018]], R2 = [92e-4, 95e-4, 9e-3, 8e-3];
  const f2 = X.map((x, i) => {
    let p22 = g;
    const k2 = [];
    for (let j = 0; j < 3; j++) {
      const jg = j ? gruppe(p22, 0, 0, -L[i][j - 1]) : gruppe(p22, x * s, 2e-3, Z2[i]);
      mk(jg, kapsel(R2[i] * (1 - 0.07 * j), L[i][j]), M.nitril);
      if (j === 2) mk(jg, new THREE.SphereGeometry(R2[i] * 0.9, 8, 6).scale(1, 0.75, 1.1), M.nitril, 0, -1e-3, -L[i][j] + 2e-3);
      k2.push(jg);
      p22 = jg;
    }
    return k2;
  });
  const db = gruppe(g, -0.036 * s, -6e-3, -0.026);
  db.rotation.set(-0.35, 0.75 * s, -0.6 * s);
  let p = db;
  const d = [];
  [[0.034, 0.0125], [0.03, 0.0105], [0.024, 98e-4]].forEach(([l, r], j, a) => {
    const jg = j ? gruppe(p, 0, 0, -a[j - 1][0]) : gruppe(p);
    mk(jg, kapsel(r, l), M.nitril);
    d.push(jg);
    p = jg;
  });
  return { g, f: f2, d, s };
}
function stelle(h, pose, k2) {
  h.f.forEach((fi, i) => fi.forEach((jg, j) => {
    var _a3;
    jg.rotation.x += (-pose.f[i][j] - jg.rotation.x) * k2;
    if (j === 0) jg.rotation.y += ((((_a3 = pose.sp) == null ? void 0 : _a3[i]) ?? 0) * h.s - jg.rotation.y) * k2;
  }));
  h.d.forEach((jg, j) => {
    jg.rotation.y += (-pose.d[j] * h.s - jg.rotation.y) * k2;
    jg.rotation.x += (-pose.d[j] * 0.45 - jg.rotation.x) * k2;
  });
}
function baueArm(links) {
  const arm = new THREE.Group(), hand2 = baueHand(links), unter = new THREE.Group();
  arm.add(hand2.g, unter);
  unter.add(...hand2.g.children.filter((c) => c.userData.bund));
  mk(hand2.g, new THREE.SphereGeometry(0.035, 14, 10).scale(1.13, 0.82, 1), M.strick);
  mk(unter, zyl(0.048, 0.06, 0.62, "z", 18).translate(0, 0, 0.332), M.jacke);
  mk(unter, zyl(0.051, 0.051, 0.03, "z", 18), M.jackeDunkel, 0, 0, 0.038);
  mk(unter, new THREE.TorusGeometry(0.051, 16e-4, 5, 24), M.jackeDunkel, 0, 0, 0.066);
  mk(unter, rohr([V(0, 0.049, 0.07), V(0, 0.053, 0.25), V(0, 0.059, 0.55)], 16e-4, 8), M.jackeDunkel);
  mk(unter, new THREE.BoxGeometry(4e-3, 3e-3, 0.05), M.metall, links ? -0.022 : 0.022, 0.046, 0.1);
  return { arm, hand: hand2, unter };
}
function ellbogen(a, x, y, z) {
  a.unter.quaternion.setFromUnitVectors(V(0, 0, 1), V(x, y, z).sub(a.arm.position).normalize()).premultiply(a.arm.quaternion.clone().invert());
}
function hosenTex(teil, s) {
  const BLAU = "#1f2682", DUNKEL = "#14151a", SILBER = "#c9cdd3";
  return canvas$1(512, 512, (g) => {
    const d = s > 0 ? -1 : 1, U2 = (u) => (0.5 + d * u) * 512;
    const zug = (pts) => {
      g.beginPath();
      pts.forEach(([u, v], i) => i ? g.lineTo(U2(u), v * 512) : g.moveTo(U2(u), v * 512));
    };
    const flaeche = (farbe2, pts) => {
      g.fillStyle = farbe2;
      zug(pts);
      g.closePath();
      g.fill();
    };
    const linie2 = (farbe2, dick, pts, strich = []) => {
      g.strokeStyle = farbe2;
      g.lineWidth = dick;
      g.setLineDash(strich);
      zug(pts);
      g.stroke();
      g.setLineDash([]);
    };
    g.fillStyle = BLAU;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6e3; i++) {
      g.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)";
      g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    for (const u of [0.25, -0.25]) {
      linie2("rgba(0,0,0,0.5)", 3, [[u, 0], [u, 1]]);
      linie2("rgba(255,255,255,0.18)", 1.5, [[u + 0.016, 0], [u + 0.016, 1]], [7, 5]);
    }
    if (teil === "ober") {
      flaeche(DUNKEL, [[0.15, 0], [0.36, 0], [0.28, 0.24], [0.2, 0.2]]);
      linie2(SILBER, 5, [[0.03, 0.03], [0.2, 0.26]]);
      flaeche(DUNKEL, [[-0.3, 0.72], [0, 0.78], [0.34, 0.66], [0.34, 0.88], [0, 0.97], [-0.3, 0.9]]);
      linie2("rgba(255,255,255,0.16)", 1.5, [[0, 0.05], [0, 0.75]], [6, 5]);
      if (s < 0) {
        g.fillStyle = SILBER;
        g.font = "bold 25px Arial";
        g.textAlign = "center";
        g.fillText("» Alhamdan «", U2(0), 250);
      }
    } else {
      linie2("rgba(0,0,0,0.55)", 3, [[-0.16, 0.02], [0.16, 0.02], [0.16, 0.42], [0, 0.46], [-0.16, 0.42], [-0.16, 0.02]]);
      linie2("rgba(255,255,255,0.18)", 1.5, [[-0.145, 0.04], [0.145, 0.04], [0.145, 0.405], [0, 0.44], [-0.145, 0.405], [-0.145, 0.04]], [7, 5]);
      flaeche(DUNKEL, [[-0.02, 0.93], [0.2, 0.52], [0.4, 0.93]]);
      linie2(SILBER, 6, [[-0.02, 0.93], [0.2, 0.52]]);
      g.fillStyle = DUNKEL;
      g.fillRect(0, 0.91 * 512, 512, 0.09 * 512);
    }
  });
}
const STIFT_P = V(-0.028, -0.042, -0.118), STIFT_D = V(0.25, -0.3, -0.92).normalize();
const HALT_P = V(0, -0.035, -0.115);
function aufStift(o) {
  o.position.copy(STIFT_P);
  o.quaternion.setFromUnitVectors(V(0, 0, -1), STIFT_D);
  return o;
}
function inHand$1(o) {
  o.position.copy(HALT_P);
  o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-1, 0, 0), V(0, 0, -1), V(0, -1, 0)));
  return o;
}
function lcd(w, h) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const tex2 = new THREE.CanvasTexture(cv);
  tex2.colorSpace = THREE.SRGBColorSpace;
  return { g: cv.getContext("2d"), tex: tex2, alt: "?" };
}
function messspitze(farbe2) {
  const o = new THREE.Group();
  mk(o, zyl(55e-4, 6e-3, 0.1, "z", 12), farbe2, 0, 0, 0.012);
  mk(o, zyl(95e-4, 95e-4, 4e-3, "z", 16), farbe2, 0, 0, -0.04);
  mk(o, zyl(35e-4, 55e-4, 0.016, "z", 10), farbe2, 0, 0, -0.05);
  mk(o, zyl(11e-4, 11e-4, 0.02, "z", 6), M.metall, 0, 0, -0.068);
  for (let i = 0; i < 5; i++) mk(o, zyl(62e-4, 62e-4, 2e-3, "z", 12), M.dunkel, 0, 0, -5e-3 + i * 8e-3);
  return o;
}
function schraubendreher(farbe2) {
  const o = new THREE.Group();
  mk(o, zyl(0.012, 0.0135, 0.085, "z", 14), farbe2, 0, 0, 0.012);
  for (const z of [0, 0.018, 0.036]) mk(o, zyl(0.0141, 0.0141, 8e-3, "z", 14), M.schwarz, 0, 0, z);
  mk(o, zyl(75e-4, 9e-3, 0.012, "z", 12), M.schwarz, 0, 0, -0.036);
  mk(o, zyl(38e-4, 38e-4, 0.09, "z", 8), M.metall, 0, 0, -0.085);
  mk(o, new THREE.BoxGeometry(65e-4, 14e-4, 0.012), M.metall, 0, 0, -0.134);
  return o;
}
function krokodil() {
  const o = new THREE.Group();
  mk(o, zyl(5e-3, 9e-3, 0.045, "z", 12), M.rot, 0, 0, 0.01);
  for (const s of [1, -1]) {
    const b = mk(o, new THREE.BoxGeometry(9e-3, 18e-4, 0.042), M.metall, 0, s * 35e-4, -0.03);
    b.rotation.x = s * 0.1;
    for (let i = 0; i < 5; i++) mk(b, new THREE.BoxGeometry(8e-3, 16e-4, 16e-4), M.metall, 0, -s * 15e-4, -0.018 + i * 6e-3);
  }
  mk(o, new THREE.TorusGeometry(4e-3, 12e-4, 5, 10).rotateY(Math.PI / 2), M.metall, 0, 0, -9e-3);
  return o;
}
const DAUER = { druck: 0.35, greif: 0.7, dreh: 0.8, schraub: 0.9 };
const WEG = { druck: V(-0.07, 0.06, -0.12), greif: V(-0.08, 0.1, -0.13), dreh: V(-0.08, 0.08, -0.1), schraub: V(-0.11, 0.1, -0.1) };
function gesteFuer(h) {
  if (h.hold) return "druck";
  if (h.door !== void 0 || /^(Haube|Kanaldeckel|Tableau-Abdeckung|Inspektionskasten|Notruf-Gateway|Arbeitsbericht|Schaltplan|Leiter|Spanngewicht|Lichtgitter|Sperrmittel)|Netzstecker|Arretierung/.test(h.label)) return "greif";
  if (/Hauptschalter|Schalter Inspektion/.test(h.label)) return "dreh";
  if (/tauschen|abschrauben/.test(h.label)) return "schraub";
  return "druck";
}
class Koerper {
  constructor(player2, env) {
    __publicField(this, "body", new THREE.Group());
    __publicField(this, "vm", new THREE.Scene());
    __publicField(this, "rig", new THREE.Group());
    __publicField(this, "R", baueArm(false));
    __publicField(this, "Lk", baueArm(true));
    __publicField(this, "werkzeug", []);
    __publicField(this, "nurLinks", new THREE.Group());
    __publicField(this, "aktuell", 0);
    __publicField(this, "ziel", 0);
    __publicField(this, "wechsel", 1);
    __publicField(this, "gesteT", 1);
    __publicField(this, "geste", "druck");
    __publicField(this, "sinken", 0);
    __publicField(this, "haltungQ", new THREE.Quaternion());
    __publicField(this, "dreher", new THREE.Group());
    __publicField(this, "schwX", 0);
    __publicField(this, "schwY", 0);
    __publicField(this, "yawAlt", 0);
    __publicField(this, "pitchAlt", 0);
    __publicField(this, "t", 0);
    __publicField(this, "meter", lcd(128, 64));
    __publicField(this, "scan", lcd(256, 160));
    __publicField(this, "leds", []);
    __publicField(this, "jack", new THREE.Object3D());
    __publicField(this, "spitzeHinten", new THREE.Object3D());
    __publicField(this, "leitung");
    __publicField(this, "bein", []);
    __publicField(this, "huefte");
    __publicField(this, "rumpf");
    __publicField(this, "freiTeile", []);
    __publicField(this, "armK", []);
    this.player = player2;
    this.vm.environment = env;
    this.vm.environmentIntensity = 0.3;
    this.vm.add(this.rig, new THREE.HemisphereLight(16053503, 4210760, 1.2));
    const sonne = new THREE.DirectionalLight(16777215, 1.6);
    sonne.position.set(0.5, 1, 0.6);
    this.rig.add(sonne, sonne.target);
    this.rig.add(this.R.arm, this.Lk.arm);
    this.leitung = mk(this.rig, new THREE.BufferGeometry(), M.rot);
    this.bauWerkzeug();
    this.huefte = gruppe(this.body);
    this.rumpf = gruppe(this.huefte, 0, 0.06, 0);
    this.bauKoerper();
  }
  // ---------- Werkzeuge in der rechten Hand (Index wie die Werkzeugleiste) ----------
  bauWerkzeug() {
    const H = this.R.hand.g, w = (o) => {
      const g = new THREE.Group();
      g.add(o);
      H.add(g);
      this.werkzeug.push(g);
      return g;
    };
    w(new THREE.Group());
    const sp = aufStift(messspitze(M.rot));
    sp.add(this.spitzeHinten);
    this.spitzeHinten.position.set(0, 0, 0.062);
    w(sp);
    const mm = inHand$1(new THREE.Group());
    mk(mm, rb(0.082, 0.16, 0.042, 0.013), M.gelb);
    mk(mm, rb(0.068, 0.145, 6e-3, 4e-3), M.grau, 0, 0, 0.0195);
    const lcdM = new THREE.MeshStandardMaterial({ map: this.meter.tex, emissive: 16777215, emissiveMap: this.meter.tex, emissiveIntensity: 0.35, roughness: 0.4 });
    mk(mm, new THREE.PlaneGeometry(0.054, 0.032), lcdM, 0, 0.044, 0.0228);
    mk(mm, zyl(0.017, 0.017, 7e-3, "z", 24), M.schwarz, 0, -0.012, 0.024);
    mk(mm, new THREE.BoxGeometry(3e-3, 0.014, 2e-3), M.gelb, 0, -5e-3, 0.0285);
    for (let i = 0; i < 4; i++) mk(mm, rb(0.012, 7e-3, 3e-3, 15e-4), i === 0 ? M.gelb : M.schwarz, -0.024 + i * 0.016, 0.019, 0.0235);
    [-0.025, -8e-3, 8e-3, 0.025].forEach((x, i) => {
      mk(mm, zyl(55e-4, 55e-4, 3e-3, "z", 12), i === 3 ? M.rot : M.schwarz, x, -0.058, 0.0235);
      mk(mm, zyl(22e-4, 22e-4, 4e-3, "z", 8), M.dunkel, x, -0.058, 0.0245);
    });
    mm.add(this.jack);
    this.jack.position.set(0.025, -0.058, 0.03);
    mk(mm, rohr([V(-8e-3, -0.058, 0.03), V(-0.01, -0.09, 0.05), V(0.01, -0.16, 0.03), V(0.05, -0.3, -0.05)], 22e-4), M.schwarz);
    this.Lk.hand.g.add(this.nurLinks);
    this.nurLinks.add(mm);
    const br = new THREE.Group();
    br.add(aufStift(krokodil()));
    const ende = STIFT_P.clone().addScaledVector(STIFT_D, 0.035);
    mk(br, rohr([ende, ende.clone().add(V(0.01, -0.03, 0.03)), V(0.03, -0.14, 0.02), V(0, -0.2, -0.06), V(-0.04, -0.17, -0.1)], 22e-4, 32), M.rot);
    const k2 = krokodil();
    k2.position.set(-0.04, -0.17, -0.1);
    k2.rotation.set(1.2, 0.4, 0);
    br.add(k2);
    w(br);
    const dk = new THREE.Group();
    dk.position.set(0, -0.028, -0.088);
    mk(dk, zyl(0.0105, 0.0105, 0.108, "x", 14), M.schwarz);
    for (let i = 0; i < 9; i++) mk(dk, zyl(0.0112, 0.0112, 2e-3, "x", 14), M.dunkel, -0.04 + i * 0.01, 0, 0);
    mk(dk, zyl(55e-4, 55e-4, 0.12, "y", 10).translate(0, -0.066, 0), M.metall);
    mk(dk, zyl(85e-4, 85e-4, 0.022, "y", 3).translate(0, -0.135, 0), M.metall);
    mk(dk, new THREE.TorusGeometry(9e-3, 15e-4, 6, 16).rotateY(Math.PI / 2), M.metall, 0.062, 0, 0);
    w(dk);
    const pr = aufStift(new THREE.Group());
    mk(pr, zyl(75e-4, 85e-4, 0.11, "z", 14), M.gelb, 0, 0, 0.01);
    mk(pr, zyl(88e-4, 88e-4, 0.035, "z", 14), M.schwarz, 0, 0, -0.025);
    mk(pr, new THREE.BoxGeometry(3e-3, 4e-3, 0.05), M.schwarz, 0, 9e-3, 0.035);
    const led2 = new THREE.MeshStandardMaterial({ color: 16773792, emissive: 16765500, emissiveIntensity: 0, transparent: true, opacity: 0.85, roughness: 0.2 });
    this.leds.push(led2);
    mk(pr, new THREE.ConeGeometry(65e-4, 0.022, 14).rotateX(-Math.PI / 2), led2, 0, 0, -0.054);
    w(pr);
    const sc = inHand$1(new THREE.Group());
    mk(sc, rb(0.074, 0.13, 0.024, 0.011), M.grau);
    mk(sc, rb(0.066, 0.095, 4e-3, 3e-3), M.schwarz, 0, 0.012, 0.0115);
    const scM = new THREE.MeshStandardMaterial({ map: this.scan.tex, emissive: 16777215, emissiveMap: this.scan.tex, emissiveIntensity: 0.9, roughness: 0.3 });
    mk(sc, new THREE.PlaneGeometry(0.058, 0.08), scM, 0, 0.013, 0.0138);
    for (let i = 0; i < 3; i++) mk(sc, zyl(45e-4, 45e-4, 3e-3, "z", 12), i === 1 ? M.orange : M.schwarz, -0.018 + i * 0.018, -0.048, 0.0125);
    const fenster = new THREE.MeshStandardMaterial({ color: 4194304, emissive: 16719888, emissiveIntensity: 0.6 });
    this.leds.push(fenster);
    mk(sc, rb(0.03, 8e-3, 0.01, 3e-3), fenster, 0, 0.066, 0);
    w(sc);
    const ts = inHand$1(new THREE.Group()), gummi = new THREE.MeshStandardMaterial({ color: 4145476, roughness: 0.95 });
    mk(ts, rb(0.046, 0.05, 0.016, 4e-3), gummi, 0, 0.035, 0.02);
    for (const y of [0.031, 0.024, 0.017]) mk(ts, new THREE.BoxGeometry(0.038, 25e-4, 2e-3), gummi, 0, y, 0.028);
    mk(ts, new THREE.BoxGeometry(0.04, 8e-3, 6e-4), new THREE.MeshStandardMaterial({ color: 13817046, roughness: 0.8 }), 0, 0.047, 0.0283);
    w(ts);
    const ak = inHand$1(new THREE.Group());
    mk(ak, rb(0.086, 0.056, 1e-3, 2e-3), new THREE.MeshStandardMaterial({ color: 15921902, roughness: 0.8 }), 0, 0.035, 0.016);
    mk(ak, new THREE.PlaneGeometry(0.08, 0.05), new THREE.MeshStandardMaterial({ map: aufkleberTex(), roughness: 0.5 }), 0, 0.035, 0.0166);
    w(ak);
    this.werkzeug.forEach((g, i) => {
      g.visible = i === 0;
    });
    this.dreher.add(aufStift(schraubendreher(M.rot)));
    this.dreher.visible = false;
    H.add(this.dreher);
  }
  // ---------- Körper (steht in der Welt, Blick nach −z, Füße im Ursprung) ----------
  bauKoerper() {
    const H = this.huefte, Rm = this.rumpf;
    M.jacke.map = canvas$1(256, 256, (g) => {
      g.fillStyle = "#1b1919";
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2600; i++) {
        g.fillStyle = Math.random() < 0.5 ? "rgba(150,140,135,0.11)" : "rgba(0,0,0,0.35)";
        g.beginPath();
        g.arc(Math.random() * 256, Math.random() * 256, 0.6 + Math.random() * 1.8, 0, 7);
        g.fill();
      }
    });
    const gelenk = (p, x = 0, y = 0, z = 0) => {
      const g = gruppe(p, x, y, z);
      g.userData.gelenk = true;
      return g;
    };
    const form = (r, y0, y1, tiefe = 1, seg2 = 22) => new THREE.LatheGeometry(r.map((x, i) => new THREE.Vector2(x, y0 + (y1 - y0) * i / (r.length - 1))), seg2).scale(1, 1, tiefe);
    const kugel = (r) => new THREE.SphereGeometry(r, 16, 12);
    mk(H, form([1e-3, 0.12, 0.158, 0.163, 0.158], -0.1, 0.075, 0.66), M.hose);
    mk(H, form([0.16, 0.16], 0.045, 0.092, 0.67), M.stoff);
    mk(H, form([0.166, 0.166], 0.056, 0.083, 0.67), M.guertel);
    mk(H, rb(0.052, 0.036, 0.01, 4e-3), M.metall, 0, 0.07, -0.114);
    mk(H, rb(0.03, 0.02, 0.012, 3e-3), M.guertel, 0, 0.07, -0.115);
    for (const x of [-0.095, -0.05, 0.05, 0.095]) mk(H, rb(0.014, 0.052, 8e-3, 2e-3), M.hose, x, 0.07, -Math.sqrt(1 - (x / 0.166) ** 2) * 0.112);
    mk(H, rohr([V(4e-3, 0.045, -0.109), V(4e-3, -0.02, -0.108), V(0.022, -0.055, -0.098)], 16e-4, 10), M.stoff);
    for (const s of [-1, 1]) mk(H, rohr([V(s * 0.065, 0.045, -0.104), V(s * 0.11, 0.02, -0.086), V(s * 0.143, -0.03, -0.056)], 24e-4, 10), M.reflex);
    mk(H, rb(0.055, 0.155, 0.105, 0.018), M.stoff, 0.19, -0.035, 5e-3);
    mk(H, rb(0.058, 0.05, 0.11, 0.012), M.guertel, 0.19, -0.09, 5e-3);
    mk(H, rb(0.02, 0.06, 0.024, 4e-3), M.guertel, 0.17, 0.045, 5e-3);
    [[M.rot, -0.03], [M.gelb, 2e-3]].forEach(([m, z]) => {
      const s = schraubendreher(m);
      s.position.set(0.195, 0.05, z);
      s.rotation.x = -Math.PI / 2;
      H.add(s);
    });
    for (const s of [-1, 1]) {
      mk(H, zyl(65e-4, 75e-4, 0.085, "y", 8), M.rot, 0.197 + s * 0.011, 0.07, 0.036).rotation.z = -s * 0.1;
    }
    mk(H, rb(0.02, 0.022, 0.012, 3e-3), M.metall, 0.197, 0.02, 0.036);
    mk(H, zyl(7e-3, 7e-3, 0.11, "y", 8), M.gelb, 0.175, 0.045, -0.04);
    mk(H, zyl(75e-4, 75e-4, 0.02, "y", 8), M.schwarz, 0.175, 0.1, -0.04);
    mk(H, new THREE.TorusGeometry(0.018, 3e-3, 6, 16), M.metall, -0.17, 0.035, -0.06);
    for (let i = 0; i < 3; i++) {
      const k2 = mk(H, rb(8e-3, 0.045, 2e-3, 1e-3), M.metall, -0.175 + i * 6e-3, 5e-3, -0.06);
      k2.rotation.z = (i - 1) * 0.2;
    }
    mk(H, rb(0.035, 0.068, 0.068, 0.02), M.gelb, -0.18, 0.02, 0.02);
    mk(H, zyl(0.022, 0.022, 0.038, "x"), M.schwarz, -0.18, 0.02, 0.02);
    const RY2 = [0, 0.06, 0.12, 0.18, 0.24, 0.3, 0.36, 0.42, 0.47, 0.485], RR2 = [0.168, 0.16, 0.166, 0.182, 0.198, 0.207, 0.204, 0.185, 0.13, 1e-3];
    const rad = (y) => {
      const i = Math.max(0, RY2.findIndex((v) => v >= y) - 1);
      return RR2[i] + (RR2[i + 1] - RR2[i]) * (y - RY2[i]) / (RY2[i + 1] - RY2[i]);
    };
    const an = (x, y) => V(x, y, -Math.sqrt(Math.max(0, 1 - (x / rad(y)) ** 2)) * rad(y) * 0.62 - 2e-3);
    const naht = (pts, r, m) => mk(Rm, rohr(pts.map(([x, y]) => an(x, y)), r, 24), m);
    mk(Rm, new THREE.LatheGeometry(RY2.map((y, i) => new THREE.Vector2(RR2[i], y)), 28).scale(1, 1, 0.62), M.jacke);
    mk(Rm, form([0.166, 0.172, 0.17], -0.012, 0.045, 0.63), M.jackeDunkel);
    naht([[0, 0.02], [0, 0.12], [0, 0.22], [0, 0.32], [0, 0.42], [0, 0.465]], 36e-4, M.metall);
    mk(Rm, rb(0.012, 0.03, 5e-3, 2e-3), M.metall, 0, 0.43, an(0, 0.43).z - 4e-3);
    for (const s of [-1, 1]) {
      naht([[s * 0.012, 0.02], [s * 0.014, 0.16], [s * 0.016, 0.3], [s * 0.02, 0.45]], 22e-4, M.jackeDunkel);
      naht([[s * 0.02, 0.35], [s * 0.08, 0.37], [s * 0.17, 0.39]], 2e-3, M.jackeDunkel);
      naht([[s * 0.085, 0.06], [s * 0.105, 0.11], [s * 0.128, 0.16]], 38e-4, M.stoff);
      naht([[s * 0.084, 0.058], [s * 0.088, 0.066]], 46e-4, M.metall);
    }
    naht([[0.045, 0.31], [0.08, 0.32], [0.125, 0.325]], 34e-4, M.metall);
    const oben = gelenk(Rm);
    this.freiTeile.push(oben);
    mk(oben, form([0.085, 0.078, 0.07], 0.45, 0.53, 0.85), M.jackeDunkel);
    for (const s of [-1, 1]) {
      const k2 = mk(oben, rb(0.085, 0.01, 0.055, 4e-3), M.jacke, s * 0.055, 0.468, -0.072);
      k2.rotation.set(0.6, s * 0.35, -s * 0.35);
      mk(oben, kugel(0.076).scale(1, 0.85, 0.85), M.jacke, s * 0.18, 0.415, 0);
    }
    const kopf = gelenk(Rm, 0, 0.515, 0);
    this.freiTeile.push(kopf);
    mk(kopf, zyl(0.052, 0.062, 0.09, "y", 16), M.haut, 0, 0.035, 0);
    mk(kopf, kugel(0.098).scale(0.92, 1.12, 1), M.haut, 0, 0.155, -8e-3);
    mk(kopf, kugel(0.052).scale(1.1, 0.8, 0.9), M.haut, 0, 0.098, -0.048);
    for (const s of [-1, 1]) {
      mk(kopf, kugel(0.022).scale(0.45, 1.1, 0.8), M.haut, s * 0.091, 0.155, 0);
      mk(kopf, kugel(0.012).scale(1.2, 0.75, 0.6), M.augweiss, s * 0.033, 0.172, -0.096);
      mk(kopf, kugel(55e-4), M.dunkel, s * 0.033, 0.172, -0.104);
      mk(kopf, rb(0.036, 8e-3, 0.01, 3e-3), M.haar, s * 0.034, 0.192, -0.099);
    }
    mk(kopf, new THREE.ConeGeometry(0.015, 0.045, 10), M.haut, 0, 0.148, -0.108).rotation.x = -0.25;
    mk(kopf, rb(0.038, 7e-3, 8e-3, 3e-3), M.lippe, 0, 0.11, -0.095);
    mk(kopf, new THREE.SphereGeometry(0.102, 18, 12, -0.25, Math.PI + 0.5, 0.5, 1.5).scale(0.95, 1.1, 1), M.haar, 0, 0.158, -4e-3);
    mk(kopf, new THREE.SphereGeometry(0.108, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.95, 0.82, 1.03), M.muetze, 0, 0.197, -6e-3);
    mk(kopf, new THREE.CylinderGeometry(0.082, 0.082, 8e-3, 20, 1, false, Math.PI / 2, Math.PI).scale(1, 1, 1.15), M.muetze, 0, 0.2, -0.085).rotation.x = 0.14;
    mk(kopf, kugel(0.011), M.muetze, 0, 0.286, -6e-3);
    for (const s of [-1, 1]) {
      const sh = gelenk(Rm, s * 0.215, 0.43, 0);
      this.freiTeile.push(sh);
      this.armK.push(sh);
      mk(sh, form([0.044, 0.048, 0.052, 0.056, 0.053], -0.28, 0, 1, 16), M.jacke);
      const el = gelenk(sh, 0, -0.28, 0);
      el.rotation.x = -0.25;
      mk(el, kugel(0.044), M.jacke);
      mk(el, form([0.036, 0.04, 0.046, 0.044], -0.23, 0, 1, 16), M.jacke);
      mk(el, zyl(0.041, 0.041, 0.035, "y", 16), M.jackeDunkel, 0, -0.215, 0);
      const h = baueHand(s < 0);
      stelle(h, POSE.locker, 1);
      h.g.position.set(0, -0.25, 0);
      h.g.rotation.set(-Math.PI / 2, s * Math.PI / 2, 0);
      h.g.userData.gelenk = true;
      el.add(h.g);
      h.g.traverse((o) => {
        o.userData.noHit = true;
        o.raycast = () => {
        };
      });
    }
    for (const s of [-1, 1]) {
      const o = gelenk(H, s * 0.092, -0.02, 0), k2 = gelenk(o, 0, -0.43, 0), f2 = gelenk(k2, 0, -0.42, 0);
      const stoff = (teil) => new THREE.MeshStandardMaterial({ map: hosenTex(teil, s), roughness: 0.85 });
      mk(o, form([0.068, 0.07, 0.076, 0.084, 0.089, 0.088, 0.076], -0.43, 0.02), stoff("ober"));
      mk(k2, kugel(0.069), M.stoff);
      mk(k2, form([0.058, 0.06, 0.066, 0.073, 0.07, 0.066, 0.07], -0.42, 0), stoff("unter"));
      mk(k2, rb(0.092, 0.13, 0.026, 0.012), M.hose, 0, -0.085, -0.062);
      mk(k2, rb(0.094, 0.012, 0.03, 4e-3), M.stoff, 0, -0.022, -0.065);
      if (s < 0) {
        mk(o, rb(0.028, 0.14, 0.105, 0.01), M.hose, -0.084, -0.23, 0);
        mk(o, rb(0.032, 0.035, 0.11, 8e-3), M.stoff, -0.085, -0.158, 0);
        mk(o, kugel(5e-3), M.metall, -0.102, -0.168, 0);
      } else {
        mk(o, rb(0.02, 0.16, 0.052, 8e-3), M.stoff, 0.085, -0.27, -0.022);
        mk(o, rb(0.016, 0.15, 0.033, 3e-3), M.gelb, 0.087, -0.175, -0.022);
        for (const z of [-0.031, -0.022, -0.013]) mk(o, new THREE.BoxGeometry(0.0172, 0.15, 12e-4), M.dunkel, 0.087, -0.175, z);
        for (const y of [-0.108, -0.17]) mk(o, zyl(4e-3, 4e-3, 0.018, "x", 8), M.metall, 0.087, y, -0.022);
        mk(o, rb(0.018, 0.012, 0.035, 3e-3), M.metall, 0.087, -0.098, -0.022);
      }
      mk(f2, rb(0.105, 0.11, 0.25, 0.035), M.schuh, 0, 0, -0.04);
      mk(f2, rb(0.116, 0.03, 0.275, 0.012), M.sohle, 0, -0.065, -0.042);
      mk(f2, rb(0.107, 0.062, 0.075, 0.026), M.kappe, 0, -0.025, -0.13);
      mk(f2, zyl(0.057, 0.06, 0.05, "y", 16), M.stoff, 0, 0.065, 0.01);
      mk(f2, rb(0.04, 0.09, 0.012, 5e-3), M.schuh, 0, 0.03, -0.075).rotation.x = -0.5;
      for (let i = 0; i < 4; i++) mk(f2, new THREE.BoxGeometry(0.06, 3e-3, 4e-3), M.senkel, 0, 0.045 - i * 0.012, -0.04 - i * 0.015);
      this.bein.push({ o, k: k2, f: f2 });
    }
    const gelenke = [H, Rm];
    this.body.traverse((o) => {
      if (o.userData.gelenk && o !== Rm) gelenke.push(o);
    });
    for (const g of gelenke) {
      const teil = new THREE.Group();
      for (const c of [...g.children]) if (!c.userData.gelenk && c !== H && c !== Rm) teil.add(c);
      verschmelzen(teil);
      for (const m of [...teil.children]) {
        m.userData.noHit = true;
        m.raycast = () => {
        };
        g.add(m);
      }
    }
  }
  /** Werkzeug oder Hand stößt kurz vor (Benutzen) */
  stoss(art = "druck") {
    if (this.gesteT >= 1) {
      this.geste = art;
      this.gesteT = 0;
    }
  }
  update(dt, z) {
    const P = this.player, cam = P.cam, k2 = (r) => Math.min(1, dt * r);
    this.t += dt;
    const c = Math.max(0, Math.min(1, (1.7 - P.eyeH) / 0.7)), a = P.bobA, back = 0.13 + 0.16 * c + (P.free ? 0 : 0.12 * Math.max(0, -P.pitch));
    this.body.position.set(P.pos.x + Math.sin(P.yaw) * back, P.pos.y, P.pos.z + Math.cos(P.yaw) * back);
    this.body.rotation.y = P.yaw;
    this.body.visible = P.haltung !== 2;
    this.huefte.position.y = 0.93 - 0.48 * c + Math.cos(P.bobT * 2) * 0.012 * a;
    this.rumpf.rotation.x = -(0.05 * a + 0.28 * c);
    this.bein.forEach((b, i) => {
      const ph = P.bobT + i * Math.PI, th = Math.sin(ph) * 0.5 * a + 1.35 * c, kn = -(Math.max(0, Math.cos(ph)) * 0.75 + 0.06) * a - 2.2 * c;
      b.o.rotation.x = th;
      b.k.rotation.x = kn;
      b.f.rotation.x = -(th + kn) * 0.8;
    });
    this.armK.forEach((sh, i) => {
      sh.rotation.x = -Math.sin(P.bobT + i * Math.PI) * 0.4 * a;
    });
    for (const o of this.freiTeile) o.visible = P.free;
    if (z.tool !== this.ziel) {
      this.ziel = z.tool;
      this.wechsel = 0;
    }
    if (this.wechsel < 1) {
      const vor = this.wechsel;
      this.wechsel = Math.min(1, this.wechsel + dt * 3.2);
      if (vor < 0.5 && this.wechsel >= 0.5) {
        this.aktuell = this.ziel;
        this.werkzeug.forEach((g22, i) => {
          g22.visible = i === this.aktuell;
        });
      }
    }
    if (this.gesteT < 1) this.gesteT = Math.min(1, this.gesteT + dt / DAUER[this.geste]);
    this.sinken += ((z.zoom ? 0.4 : 0) - this.sinken) * k2(10);
    let dy = P.yaw - this.yawAlt;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    const dp = P.pitch - this.pitchAlt;
    this.yawAlt = P.yaw;
    this.pitchAlt = P.pitch;
    this.schwX += (Math.max(-0.05, Math.min(0.05, dy * 0.9)) - this.schwX) * k2(9);
    this.schwY += (Math.max(-0.05, Math.min(0.05, -dp * 0.9)) - this.schwY) * k2(9);
    const T2 = this.aktuell, runter = Math.sin(Math.PI * this.wechsel) * 0.3 + this.sinken;
    const bx = Math.sin(P.bobT) * 0.012 * a, by = -Math.abs(Math.cos(P.bobT)) * 0.012 * a + Math.sin(this.t * 1.7) * 3e-3;
    const g = this.gesteT < 1 ? this.geste : null, u = this.gesteT;
    const s = (von, bis) => {
      const x = Math.max(0, Math.min(1, (u - von) / (bis - von)));
      return x * x * (3 - 2 * x);
    };
    const nah = !g ? 0 : g === "druck" ? Math.sin(Math.PI * u) : s(0, 0.3) * (1 - s(0.75, 1));
    const zug = g === "greif" ? 0.08 * s(0.45, 0.7) * (1 - s(0.75, 1)) : 0;
    const halt = g === "schraub" ? SCHRAUBHALT : HALT[T2];
    const pose = g === "greif" && T2 === 0 ? POSE[u < 0.35 ? "offen" : "faust"] : T2 === 0 && (z.halten || g === "druck") ? POSE.zeigen : POSE[halt.pose];
    let winkel = 0, achse = V(0, 0, 1), um = V(0, 0, 0);
    if (g === "dreh") {
      winkel = -0.95 * s(0.3, 0.7) * (1 - s(0.8, 1));
      if (T2 === 3) {
        achse = V(0, 1, 0);
        um = V(0, 0, -0.088);
      }
    }
    if (g === "schraub") {
      winkel = Math.sin(u * Math.PI * 6) * 0.7 * nah;
      achse = STIFT_D;
      um = STIFT_P;
    }
    const dreh = new THREE.Quaternion().setFromAxisAngle(achse, winkel);
    this.haltungQ.slerp(halt.q, k2(12));
    this.R.arm.quaternion.copy(this.haltungQ).multiply(dreh);
    this.R.arm.position.copy(halt.p).add(V(this.schwX + bx, this.schwY + by - runter, zug - (z.halten ? 0.045 : 0))).add(um.clone().sub(um.clone().applyQuaternion(dreh)).applyQuaternion(this.haltungQ));
    if (g) this.R.arm.position.addScaledVector(WEG[g], nah);
    const mit = g ? WEG[g].x * nah * 0.5 : 0;
    ellbogen(this.R, 0.44 + mit, -0.5 - runter, -0.14);
    stelle(this.R.hand, pose, k2(14));
    this.werkzeug.forEach((w, i) => {
      w.visible = i === T2 && g !== "schraub";
    });
    this.dreher.visible = g === "schraub";
    const beide = T2 === 0 && g === "greif";
    this.Lk.arm.visible = T2 === 1 || beide;
    this.nurLinks.visible = T2 === 1;
    if (T2 === 1) {
      this.Lk.arm.position.copy(LINKS.p).add(V(this.schwX * 0.8 - bx, this.schwY + by - runter, 0));
      this.Lk.arm.quaternion.copy(LINKS.q);
      stelle(this.Lk.hand, POSE.halten, k2(14));
    } else if (beide) {
      this.Lk.arm.position.set(-0.22, -0.42, -0.3).lerp(V(-0.12, -0.11, -0.44), nah).add(V(0, -runter, zug));
      this.Lk.arm.quaternion.copy(LINKS_FREI);
      stelle(this.Lk.hand, pose, k2(14));
    }
    ellbogen(this.Lk, -0.44 - mit, -0.5 - runter, -0.14);
    if (T2 === 1 && this.meter.alt !== z.anzeige) {
      const { g: g22, tex: tex2 } = this.meter;
      this.meter.alt = z.anzeige;
      g22.fillStyle = "#b9c7a6";
      g22.fillRect(0, 0, 128, 64);
      g22.fillStyle = "#111";
      g22.font = "bold 38px monospace";
      g22.textAlign = "right";
      g22.fillText(z.anzeige, 110, 46);
      g22.font = "bold 14px sans-serif";
      g22.fillText("V~", 124, 18);
      g22.textAlign = "left";
      g22.fillText("AUTO", 6, 16);
      tex2.needsUpdate = true;
    }
    if (T2 === 5 && this.scan.alt !== z.ziel) {
      const { g: g22, tex: tex2 } = this.scan;
      this.scan.alt = z.ziel;
      g22.fillStyle = "#0d2233";
      g22.fillRect(0, 0, 256, 160);
      g22.fillStyle = "#3fb8ff";
      g22.font = "bold 18px sans-serif";
      g22.fillText("SCANNER", 12, 26);
      g22.fillRect(12, 34, 232, 2);
      g22.fillStyle = "#e8f4ff";
      g22.font = "16px sans-serif";
      const w = (z.ziel || "Auf ein Bauteil zielen").split(" ");
      let line = "", y = 62;
      for (const s2 of w) {
        if (g22.measureText(line + s2).width > 228 && line) {
          g22.fillText(line, 12, y);
          y += 22;
          line = "";
        }
        line += s2 + " ";
      }
      g22.fillText(line, 12, y);
      tex2.needsUpdate = true;
    }
    this.leds[0].emissiveIntensity = z.leuchte ? 2.5 : 0;
    this.leds[1].emissiveIntensity = z.ziel ? 1.5 : 0.4;
    this.rig.position.copy(cam.position);
    this.rig.quaternion.copy(cam.quaternion);
    this.rig.updateMatrixWorld(true);
    if (T2 === 1) {
      const a1 = this.rig.worldToLocal(this.jack.getWorldPosition(V(0, 0, 0))), b1 = this.rig.worldToLocal(this.spitzeHinten.getWorldPosition(V(0, 0, 0)));
      const m = a1.clone().lerp(b1, 0.5);
      m.y = Math.min(a1.y, b1.y) - 0.12;
      this.leitung.geometry.dispose();
      this.leitung.geometry = rohr([a1, a1.clone().add(V(0, -0.03, 0.01)), m, b1.clone().add(V(0.01, -0.02, 0.02)), b1], 22e-4, 28);
    }
    this.leitung.visible = T2 === 1 && g !== "schraub";
  }
  /** Hände nach der Welt zeichnen, ohne Tiefe der Welt */
  zeichne(r, cam) {
    const ac2 = r.autoClear;
    r.autoClear = false;
    r.clearDepth();
    r.render(this.vm, cam);
    r.autoClear = ac2;
  }
}
const STIFTHALT = { p: V(0.17, -0.2, -0.3), q: lage(V(-0.3, 0.15, -1), V(0.85, 0.5, 0)), pose: "stift" };
const SCHRAUBHALT = { p: V(0.17, -0.18, -0.34), q: lage(V(-0.85, 0.25, -0.5), V(0.3, 0.95, 0.05)), pose: "stift" };
const HALT = [
  { p: V(0.19, -0.19, -0.33), q: lage(V(-0.3, 0.45, -0.85), V(0.8, 0.6, 0.1)), pose: "locker" },
  STIFTHALT,
  STIFTHALT,
  { p: V(0.15, -0.19, -0.34), q: lage(V(-0.55, 0.8, -0.2), V(0.6, 0.35, 0.72)), pose: "faust" },
  // Faust schräg, Schaft zeigt nach vorn links
  STIFTHALT,
  { p: V(0.15, -0.28, -0.3), q: lage(V(-0.25, 0.75, -0.6), V(0, 0.6, -0.8)), pose: "halten" }
];
const KNEIF = { ...HALT[5], p: V(0.14, -0.23, -0.32), pose: "kneif" };
HALT.push(KNEIF, KNEIF);
const LINKS = { p: V(-0.16, -0.28, -0.3), q: lage(V(0.25, 0.75, -0.6), V(0, 0.6, -0.8)) };
const LINKS_FREI = lage(V(0.3, 0.45, -0.85), V(-0.8, 0.6, 0.1));
const Y = new THREE.Vector3(0, 1, 0), TW = 1024, TH = 1024, UW = 512, UH = 640, GRUEN = 4251760, ROT = 14696512;
const _o = new THREE.Vector3(), _v = new THREE.Vector3(), _a$1 = new THREE.Vector3(), _t = new THREE.Vector3(), _k = new THREE.Vector3(), _e = new THREE.Euler(), _r = new THREE.Ray();
function zeilen(g, text2, w) {
  const out = [];
  for (const abs of text2.replace(/\t/g, "  ").split("\n")) {
    let z = "";
    for (const wort of abs.trim().split(/ +/)) {
      if (z && g.measureText(`${z} ${wort}`).width > w) {
        out.push(z);
        z = wort;
      } else z = z ? `${z} ${wort}` : wort;
    }
    if (z || out.length && out[out.length - 1] !== "") out.push(z);
  }
  return out;
}
function leinwand(w, h, breite) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const tex2 = new THREE.CanvasTexture(c);
  tex2.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(breite, breite * h / w), new THREE.MeshBasicMaterial({ map: tex2, toneMapped: false }));
  m.userData.noHit = true;
  m.visible = false;
  return { g: c.getContext("2d"), tex: tex2, m };
}
const basis = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function modell(was) {
  const g = new THREE.Group(), dunkel = new THREE.MeshStandardMaterial({ color: 2040358, roughness: 0.6, metalness: 0.2 });
  const zyl2 = (r1, r2, l, z, mat, n = 14) => g.add(new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, l, n).rotateX(Math.PI / 2).translate(0, 0, z), mat));
  if (was === "dreikant") {
    const stahl = new THREE.MeshStandardMaterial({ color: 10791342, roughness: 0.35, metalness: 0.8 });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 0.024), dunkel));
    zyl2(5e-3, 5e-3, 0.08, -0.05, stahl, 10);
    zyl2(68e-4, 68e-4, 0.02, -0.098, stahl, 3);
  } else {
    zyl2(0.016, 0.015, 0.13, -0.02, dunkel);
    zyl2(0.022, 0.016, 0.035, -0.1, dunkel);
    g.add(new THREE.Mesh(new THREE.CircleGeometry(0.019, 16).rotateY(Math.PI).translate(0, 0, -0.1185), basis(5592405)));
  }
  g.traverse((o) => {
    o.userData.noHit = true;
  });
  g.visible = false;
  return g;
}
document.head.append(Object.assign(document.createElement("style"), { textContent: ".vrtext button,.vrtext canvas,.vrtext select{display:none!important}" }));
class VR {
  constructor(renderer2, cam) {
    __publicField(this, "rig", new THREE.Group());
    __publicField(this, "testAn", false);
    __publicField(this, "hs", []);
    __publicField(this, "p", null);
    __publicField(this, "yaw", 0);
    __publicField(this, "kopfYaw", 0);
    __publicField(this, "sprung", -1);
    __publicField(this, "anlauf", 0);
    __publicField(this, "bogen");
    __publicField(this, "marke");
    __publicField(this, "ziel", null);
    __publicField(this, "tafel", leinwand(TW, TH, 0.8));
    __publicField(this, "tafelSrc", null);
    __publicField(this, "tafelT", 0);
    __publicField(this, "tafelSig", "");
    __publicField(this, "ziele", []);
    // am Oberschenkel: rechts der Dreikant, links die Lampe. Griff dort = nehmen (solange gehalten), loslassen = zurück ans Bein
    __publicField(this, "dinge", ["dreikant", "lampe"].map((name2, i) => ({ name: name2, m: modell(name2), seite: i ? -1 : 1, platz: new THREE.Vector3(), hand: null })));
    // Bildrate: höchste der Brille bis 120 Hz, kommt sie nicht mit (über 10 % Bilder zu spät), eine Stufe tiefer
    __publicField(this, "raten", []);
    __publicField(this, "rateI", 0);
    __publicField(this, "letzt", 0);
    __publicField(this, "bilder", 0);
    __publicField(this, "spaet", 0);
    __publicField(this, "uhr", leinwand(UW, UH, 0.15));
    __publicField(this, "uhrT", 0);
    __publicField(this, "uhrAlt", "");
    __publicField(this, "blendeM", new THREE.MeshBasicMaterial({ color: 3801088, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, toneMapped: false }));
    __publicField(this, "blendeK", new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 8), this.blendeM));
    __publicField(this, "rc", new THREE.Raycaster());
    this.renderer = renderer2;
    this.cam = cam;
    renderer2.xr.enabled = true;
    this.rig.add(cam, this.tafel.m, ...this.dinge.map((d) => d.m));
    this.blendeK.renderOrder = 999;
    this.blendeK.visible = false;
    this.blendeK.userData.noHit = true;
    cam.add(this.blendeK);
    for (let i = 0; i < 2; i++) {
      const ray2 = renderer2.xr.getController(i), grip = renderer2.xr.getControllerGrip(i);
      const laser = new THREE.Mesh(new THREE.CylinderGeometry(12e-4, 12e-4, 1, 6).translate(0, 0.5, 0).rotateX(-Math.PI / 2), basis(16777215));
      const punkt2 = new THREE.Mesh(new THREE.SphereGeometry(5e-3, 10, 6), basis(16777215));
      const griff = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.03, 0.1), new THREE.MeshStandardMaterial({ color: 2764083, roughness: 0.6 }));
      griff.position.z = 0.02;
      for (const m of [laser, punkt2, griff]) {
        m.userData.noHit = true;
        m.visible = m === griff;
      }
      ray2.add(laser, punkt2);
      grip.add(griff);
      this.rig.add(ray2, grip);
      const h = { ray: ray2, grip, laser, punkt: punkt2, alt: [], neu: [], dreh: false, zielt: false, halt: null, hover: null };
      ray2.addEventListener("connected", (e) => {
        h.src = e.data;
      });
      ray2.addEventListener("disconnected", () => {
        h.src = void 0;
      });
      this.hs.push(h);
    }
    this.bogen = new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(50 * 3), 3)), new THREE.LineBasicMaterial({ color: GRUEN, toneMapped: false }));
    this.marke = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.22, 32).rotateX(-Math.PI / 2), basis(GRUEN));
    for (const o of [this.bogen, this.marke]) {
      o.matrixAutoUpdate = false;
      o.matrixWorldAutoUpdate = false;
      o.frustumCulled = false;
      o.visible = false;
      o.userData.noHit = true;
      this.rig.add(o);
    }
    renderer2.xr.addEventListener("sessionstart", () => {
      this.anlauf = 3;
      cam.position.set(0, 1.6, 0);
      cam.quaternion.identity();
    });
    renderer2.xr.addEventListener("sessionend", () => this.aus());
  }
  // DEV: VR ohne Brille durchspielen (Controller von Hand gesetzt)
  get test() {
    return this.testAn;
  }
  set test(an) {
    this.testAn = an;
    if (an) this.anlauf = 3;
    else this.aus();
  }
  /** zurück an den Bildschirm: Rig auf null, Tafel, Anzeige, Strahlen und Bogen weg, der Spieler steuert wieder die Kamera */
  aus() {
    this.rig.position.set(0, 0, 0);
    this.rig.rotation.set(0, 0, 0);
    this.rig.updateMatrixWorld(true);
    this.tafel.m.visible = this.uhr.m.visible = this.blendeK.visible = this.bogen.visible = this.marke.visible = false;
    this.tafelSrc = null;
    for (const h of this.hs) {
      h.laser.visible = h.punkt.visible = false;
      h.zielt = false;
      h.halt = null;
    }
    for (const d of this.dinge) {
      this.rig.add(d.m);
      d.hand = null;
      d.m.visible = false;
    }
    if (this.p) {
      this.p.vrAuge = 0;
      this.p.vrSchritt.set(0, 0, 0);
    }
  }
  get an() {
    return this.renderer.xr.isPresenting || this.test;
  }
  static async moeglich() {
    var _a3;
    try {
      return !!await ((_a3 = navigator.xr) == null ? void 0 : _a3.isSessionSupported("immersive-vr"));
    } catch {
      return false;
    }
  }
  async start() {
    var _a3;
    await this.renderer.xr.setSession(await navigator.xr.requestSession("immersive-vr", { optionalFeatures: ["local-floor", "bounded-floor"] }));
    this.raten = [...((_a3 = this.renderer.xr.getSession()) == null ? void 0 : _a3.supportedFrameRates) ?? []].filter((r) => r <= 120).sort((a, b) => b - a);
    this.rate(0);
  }
  ende() {
    var _a3;
    void ((_a3 = this.renderer.xr.getSession()) == null ? void 0 : _a3.end());
  }
  rate(i) {
    var _a3;
    this.rateI = i;
    this.bilder = this.spaet = 0;
    if (this.raten[i]) (_a3 = this.renderer.xr.getSession()) == null ? void 0 : _a3.updateTargetFrameRate(this.raten[i]).catch(() => {
    });
  }
  hand(x) {
    return this.hs.find((h) => {
      var _a3;
      return ((_a3 = h.src) == null ? void 0 : _a3.handedness) === x;
    });
  }
  /** was die Hand vom Bein genommen hat */
  inHand(x) {
    var _a3;
    const h = this.hand(x);
    return ((_a3 = this.dinge.find((d) => d.hand && d.hand === h)) == null ? void 0 : _a3.name) ?? null;
  }
  /** Taste i (0 Abzug, 1 Griff, 3 Stick, 4 A/X, 5 B/Y) gerade gedrückt bzw. losgelassen */
  gedrueckt(x, i) {
    const h = typeof x === "string" ? this.hand(x) : x;
    return !!(h == null ? void 0 : h.neu[i]) && !h.alt[i];
  }
  los(x, i) {
    const h = typeof x === "string" ? this.hand(x) : x;
    return !!h && !h.neu[i] && !!h.alt[i];
  }
  /** Zeigestrahl eines Controllers in Weltkoordinaten, bei Dreikant/Lampe ab der Spitze in ihre Richtung (false, wenn keine Hand sie hält) */
  strahl(r, x = "right") {
    var _a3;
    const d = this.dinge.find((d2) => d2.name === x), m = d ? d.hand && d.m.matrixWorld : (_a3 = this.hand(x)) == null ? void 0 : _a3.ray.matrixWorld;
    if (!m) return false;
    r.origin.set(0, 0, d ? -0.11 : 0).applyMatrix4(m);
    r.direction.set(0, 0, -1).transformDirection(m);
    return true;
  }
  /** vor player.update: Tasten lesen, drehen, Teleport zielen und springen, Körper folgt dem Kopf, Bücken = hocken */
  vor(p, w, spielt) {
    var _a3, _b2, _c;
    this.p = p;
    this.rig.updateMatrixWorld(true);
    for (const h of this.hs) {
      h.alt = h.neu;
      h.neu = ((_a3 = h.src) == null ? void 0 : _a3.gamepad) ? [...h.src.gamepad.buttons].map((b) => b.pressed) : [];
      h.laser.visible = h.punkt.visible = false;
    }
    const c = this.cam, kopfYaw = _e.setFromQuaternion(c.quaternion, "YXZ").y;
    const jetzt = performance.now(), dms = jetzt - this.letzt;
    this.letzt = jetzt;
    if (this.rateI + 1 < this.raten.length && dms < 500) {
      this.bilder++;
      if (dms > 1400 / this.raten[this.rateI]) this.spaet++;
      if (this.bilder >= 300) {
        if (this.spaet > 30) this.rate(this.rateI + 1);
        else this.bilder = this.spaet = 0;
      }
    }
    const cy = Math.cos(kopfYaw), sy2 = Math.sin(kopfYaw);
    for (const d of this.dinge) {
      d.platz.set(c.position.x + cy * d.seite * 0.17 - sy2 * 0.06, c.position.y * 0.52, c.position.z - sy2 * d.seite * 0.17 - cy * 0.06);
      if (d.hand && !d.hand.neu[1]) {
        this.rig.add(d.m);
        d.hand = null;
      }
      if (!d.hand) {
        for (const h of this.hs) if (this.gedrueckt(h, 1) && !this.dinge.some((e) => e.hand === h) && h.grip.position.distanceTo(d.platz) < 0.2) {
          d.hand = h;
          h.grip.add(d.m);
          d.m.position.set(0, 0, 0);
          d.m.rotation.set(0, 0, 0);
          break;
        }
      }
      if (!d.hand) {
        d.m.position.copy(d.platz);
        d.m.rotation.set(-Math.PI / 2, kopfYaw, 0, "YXZ");
      }
      d.m.visible = true;
      if (d.name === "lampe") d.m.children[2].material.color.setHex(d.hand ? 16774348 : 5592405);
    }
    this.yaw = p.yaw - this.kopfYaw;
    const kopf = _k.copy(c.position).applyMatrix4(this.rig.matrixWorld);
    this.bogen.visible = this.marke.visible = false;
    for (const h of this.hs) {
      const ax = (_c = (_b2 = h.src) == null ? void 0 : _b2.gamepad) == null ? void 0 : _c.axes, x = (ax == null ? void 0 : ax[2]) ?? 0, y = (ax == null ? void 0 : ax[3]) ?? 0;
      if (!spielt || p.steigt) {
        h.zielt = false;
        continue;
      }
      if (Math.abs(x) > 0.7 && Math.abs(x) > Math.abs(y)) {
        if (!h.dreh) {
          h.dreh = true;
          this.drehen(x > 0 ? -Math.PI / 4 : Math.PI / 4, kopf);
        }
      } else if (Math.abs(x) < 0.4) h.dreh = false;
      if (y < -0.6) {
        h.zielt = true;
        this.ziel = this.zielen(h, p, w);
      } else if (h.zielt && y > -0.3) {
        h.zielt = false;
        if (this.ziel) {
          p.pos.copy(this.ziel);
          p.vy = 0;
          p.sprung++;
        }
        this.ziel = null;
      }
    }
    p.yaw = this.yaw + kopfYaw;
    this.kopfYaw = kopfYaw;
    p.vrAuge = Math.max(0.2, c.position.y);
    _v.set(kopf.x - p.pos.x, 0, kopf.z - p.pos.z);
    const L = _v.length(), springt = p.sprung !== this.sprung || this.anlauf > 0;
    p.vrSchritt.copy(L > 0.35 && !springt ? _v.multiplyScalar(Math.min(L - 0.35, 0.3) / L) : _v.set(0, 0, 0));
  }
  /** 45° um den Kopf drehen: das Rig rückt so, dass der Kopf an seiner Stelle bleibt */
  drehen(d, kopf) {
    this.yaw += d;
    _o.set(this.cam.position.x, 0, this.cam.position.z).applyAxisAngle(Y, this.yaw);
    this.rig.position.x = kopf.x - _o.x;
    this.rig.position.z = kopf.z - _o.z;
  }
  /** Wurfbogen vom Controller über die Kollisionskisten; gültig, wenn er oben auf einer Fläche landet, die frei ist und höchstens 70 cm höher liegt */
  zielen(h, p, w) {
    const pos = this.bogen.geometry.attributes.position, m = h.ray.matrixWorld;
    _o.setFromMatrixPosition(m);
    _v.set(0, 0, -1).transformDirection(m).multiplyScalar(7);
    let n = 0, treff = null;
    pos.setXYZ(n++, _o.x, _o.y, _o.z);
    while (n < pos.count && _o.y > p.pos.y - 20) {
      _t.copy(_o);
      _v.y -= 9.81 * 0.03;
      _o.addScaledVector(_v, 0.03);
      _r.origin.copy(_t);
      _r.direction.subVectors(_o, _t);
      let best = _r.direction.length();
      _r.direction.divideScalar(best);
      for (const { box: box2 } of w.colliders) if (_r.intersectBox(box2, _a$1)) {
        const d = _a$1.distanceTo(_t);
        if (d <= best) {
          best = d;
          _o.copy(_a$1);
          treff = box2;
        }
      }
      pos.setXYZ(n++, _o.x, _o.y, _o.z);
      if (treff) break;
    }
    pos.needsUpdate = true;
    this.bogen.geometry.setDrawRange(0, n);
    const ok = !!treff && Math.abs(_o.y - treff.max.y) < 5e-3 && _o.y - p.pos.y < 0.7 && w.colliders.every(({ box: b }) => !(b.max.y > _o.y + STEP && b.min.y < _o.y + 1 && _o.x + R > b.min.x && _o.x - R < b.max.x && _o.z + R > b.min.z && _o.z - R < b.max.z));
    this.bogen.material.color.setHex(ok ? GRUEN : ROT);
    this.marke.material.color.setHex(ok ? GRUEN : ROT);
    this.bogen.visible = true;
    this.marke.visible = !!treff;
    this.marke.matrixWorld.makeTranslation(_o.x, _o.y + 0.01, _o.z);
    return ok ? _o.clone() : null;
  }
  /** nach player.update: Rig unter den Spieler. Nach einem Sprung (Teleport, Treppe, Steigen) steht der Kopf über den Füßen,
   *  sonst darf er bis 60 cm vor den Füßen sein, wer weiter in eine Wand läuft, wird zurückgeschoben */
  nach(p) {
    const c = this.cam;
    _o.set(c.position.x, 0, c.position.z).applyAxisAngle(Y, this.yaw);
    if (p.sprung !== this.sprung || this.anlauf > 0) {
      this.sprung = p.sprung;
      this.anlauf = Math.max(0, this.anlauf - 1);
      this.rig.position.x = p.pos.x - _o.x;
      this.rig.position.z = p.pos.z - _o.z;
    } else {
      const kx = this.rig.position.x + _o.x - p.pos.x, kz = this.rig.position.z + _o.z - p.pos.z, L = Math.hypot(kx, kz);
      if (L > 0.6) {
        this.rig.position.x -= kx * (L - 0.6) / L;
        this.rig.position.z -= kz * (L - 0.6) / L;
      }
    }
    this.rig.position.y = p.vrY;
    this.rig.rotation.y = this.yaw;
    this.rig.updateMatrixWorld(true);
  }
  /** Strahl des rechten Controllers bis zum Ziel, grün, wenn man es benutzen kann */
  laser(d, treffer) {
    const h = this.hand("right");
    if (!h || h.zielt) return;
    h.laser.visible = h.punkt.visible = true;
    h.laser.scale.z = d;
    h.punkt.position.z = -d;
    h.laser.material.color.setHex(treffer ? 5308288 : 16777215);
  }
  blende(o) {
    this.blendeM.opacity = o;
    this.blendeK.visible = o > 0.01;
  }
  /** Fenster als Tafel vor dem Kopf: Bild (Canvas), Text und Knöpfe aus dem HTML. Mit beiden Controllern zielen, Abzug = klicken,
   *  auf einem Canvas (FST-Bedienteil) wie ein Finger: jede Hand drückt ihre Taste, solange der Abzug gehalten wird (Shift + ▲) */
  zeigeTafel(src, dt) {
    const t2 = this.tafel;
    if (!src) {
      t2.m.visible = false;
      this.tafelSrc = null;
      return;
    }
    if (src !== this.tafelSrc) {
      this.tafelSrc = src;
      this.tafelT = 0;
      t2.m.visible = true;
      const c = this.cam, y = _e.setFromQuaternion(c.quaternion, "YXZ").y;
      t2.m.position.set(c.position.x - Math.sin(y) * 0.7, c.position.y - 0.12, c.position.z - Math.cos(y) * 0.7);
      t2.m.rotation.set(0, y, 0);
      t2.m.updateMatrixWorld(true);
      this.zeichneTafel(src);
      return;
    }
    let neu = false;
    this.hs.forEach((h, i) => {
      if (!h.src) return;
      this.rc.ray.origin.setFromMatrixPosition(h.ray.matrixWorld);
      this.rc.ray.direction.set(0, 0, -1).transformDirection(h.ray.matrixWorld);
      const hit = this.rc.intersectObject(t2.m)[0];
      h.laser.visible = true;
      h.laser.scale.z = hit ? hit.distance : 0.5;
      h.laser.material.color.setHex(16777215);
      const px2 = (hit == null ? void 0 : hit.uv) ? hit.uv.x * TW : -1, py = (hit == null ? void 0 : hit.uv) ? (1 - hit.uv.y) * TH : -1;
      const z = this.ziele.find((z2) => px2 >= z2.x && px2 <= z2.x + z2.w && py >= z2.y && py <= z2.y + z2.h) ?? null;
      if (((z == null ? void 0 : z.el) ?? null) !== h.hover) {
        h.hover = (z == null ? void 0 : z.el) ?? null;
        neu = true;
      }
      if ((z == null ? void 0 : z.el) instanceof HTMLCanvasElement) zeiger("pointermove", z, px2, py, i);
      if (this.gedrueckt(h, 0) && (z == null ? void 0 : z.el.isConnected)) {
        if (z.el instanceof HTMLCanvasElement) {
          zeiger("pointerdown", z, px2, py, i);
          h.halt = z;
        } else {
          z.el.click();
          this.tafelT = 0;
        }
      }
      if (this.los(h, 0) && h.halt) {
        zeiger("pointerup", h.halt, px2, py, i);
        h.halt = null;
      }
    });
    if ((this.tafelT -= dt) <= 0 || neu) {
      this.tafelT = 0.12;
      const sig = src.innerHTML + (src.querySelector("canvas") ? Math.floor(performance.now() / 200) : "");
      if (neu || sig !== this.tafelSig) {
        this.tafelSig = sig;
        this.zeichneTafel(src);
      }
    }
  }
  zeichneTafel(src) {
    const { g, tex: tex2 } = this.tafel, rand = 28;
    this.ziele = [];
    g.fillStyle = "#141b23";
    g.fillRect(0, 0, TW, TH);
    g.strokeStyle = "#3fb8ff";
    g.lineWidth = 4;
    g.strokeRect(2, 2, TW - 4, TH - 4);
    let y = rand;
    const cv = src.querySelector("canvas");
    if (cv && cv.width && cv.offsetParent !== null) {
      const s = Math.min((TW - 2 * rand) / cv.width, TH * 0.58 / cv.height), w = cv.width * s, h = cv.height * s, x = (TW - w) / 2;
      g.drawImage(cv, x, y, w, h);
      this.ziele.push({ x, y, w, h, el: cv });
      y += h + 10;
    }
    const knoepfe = [...src.querySelectorAll("button")].filter((b) => !b.disabled && b.offsetParent !== null);
    src.classList.add("vrtext");
    const text2 = src.innerText;
    src.classList.remove("vrtext");
    const sp = knoepfe.length > 8 ? 3 : 2, bh = knoepfe.length > 12 ? 50 : 62, oben = TH - rand - Math.ceil(knoepfe.length / sp) * (bh + 10);
    g.font = "26px sans-serif";
    g.fillStyle = "#e8eef5";
    for (const z of zeilen(g, text2, TW - 2 * rand)) {
      if (y + 32 > oben - 6) break;
      g.fillText(z, rand, y += 32);
    }
    const bw = (TW - 2 * rand - (sp - 1) * 10) / sp;
    g.font = "24px sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    knoepfe.forEach((b, i) => {
      const x = rand + i % sp * (bw + 10), by = oben + Math.floor(i / sp) * (bh + 10);
      g.fillStyle = this.hs.some((h) => h.hover === b) ? "#2f7fd0" : "#2a3542";
      g.fillRect(x, by, bw, bh);
      let s = b.innerText.replace(/\s+/g, " ").trim();
      while (s.length > 3 && g.measureText(s).width > bw - 16) s = s.slice(0, -2) + "…";
      g.fillStyle = "#fff";
      g.fillText(s, x + bw / 2, by + bh / 2);
      this.ziele.push({ x, y: by, w: bw, h: bh, el: b });
    });
    g.textAlign = "left";
    g.textBaseline = "alphabetic";
    tex2.needsUpdate = true;
  }
  /** Anzeige am linken Controller: Meldung, Werkzeug, Ziel, Messwert, Aufgaben (aus dem HUD gelesen), unten die Tasten */
  zeigeUhr(an, dt) {
    var _a3, _b2;
    const u = this.uhr, links = this.hand("left");
    u.m.visible = an && !!links;
    if (!links || !an) return;
    if (u.m.parent !== links.grip) {
      links.grip.add(u.m);
      u.m.position.set(0, 0.075, 0.03);
      u.m.rotation.set(-0.75, 0, 0);
    }
    if ((this.uhrT -= dt) > 0) return;
    this.uhrT = 0.25;
    const text2 = (s) => {
      const e = document.querySelector(s);
      return e && !e.classList.contains("hidden") ? e.innerText.trim() : "";
    };
    const teile = [
      document.querySelector("#toast.on") ? text2("#toast") : "",
      ((_b2 = (_a3 = document.querySelector("#tools .sel")) == null ? void 0 : _a3.textContent) == null ? void 0 : _b2.replace(/^\d+\s*/, "")) ?? "",
      text2("#hover"),
      text2("#meter") || text2("#card"),
      text2("#pruef")
    ];
    const alle2 = teile.join("|");
    if (alle2 === this.uhrAlt) return;
    this.uhrAlt = alle2;
    const { g, tex: tex2 } = u, rand = 18, unten2 = UH - 96;
    let y = rand;
    g.fillStyle = "#10161d";
    g.fillRect(0, 0, UW, UH);
    g.strokeStyle = "#3fb8ff";
    g.lineWidth = 3;
    g.strokeRect(1.5, 1.5, UW - 3, UH - 3);
    const block = (s, font, farbe2, zh) => {
      g.font = font;
      g.fillStyle = farbe2;
      for (const z of zeilen(g, s, UW - 2 * rand)) {
        if (y + zh > unten2) return;
        g.fillText(z, rand, y += zh);
      }
      y += 8;
    };
    if (teile[0]) block(teile[0], "bold 23px sans-serif", "#ffd84a", 27);
    block(`Werkzeug: ${teile[1]}`, "bold 25px sans-serif", "#7fd0ff", 29);
    if (teile[2]) block(teile[2], "22px sans-serif", "#ffffff", 26);
    if (teile[3]) block(teile[3], "21px sans-serif", "#b9f5b9", 25);
    if (teile[4]) block(teile[4], "19px sans-serif", "#c8d0d8", 23);
    g.font = "17px sans-serif";
    g.fillStyle = "#8fa3b6";
    y = unten2;
    for (const z of ["Abzug: Werkzeug · Griff: Hand (halten = Taster)", "A: Messgerät · B: Brücke · X: Brille · Y: Stopper", "Am Bein greifen: rechts Dreikant, links Lampe", "Stick vor: Teleport · seitlich: drehen · drücken: Fehler"]) g.fillText(z, rand, y += 22);
    tex2.needsUpdate = true;
  }
}
function zeiger(type, z, px2, py, i) {
  const r = z.el.getBoundingClientRect();
  z.el.dispatchEvent(new PointerEvent(type, { clientX: r.left + (px2 - z.x) / z.w * r.width, clientY: r.top + (py - z.y) / z.h * r.height, pointerId: 70 + i, button: 0, bubbles: true, cancelable: true }));
}
const U = { uKY: { value: 0 }, uKK: { value: -1 }, uKT: { value: 0 }, uST: { value: new Array(N).fill(0) } };
const f = (v) => v.toFixed(4);
THREE.ShaderChunk.lights_pars_begin = `
uniform float uKY, uKK, uKT; uniform float uST[${N}];
vec3 nachWelt(vec3 p) { return transpose(mat3(viewMatrix)) * (p - viewMatrix[3].xyz); } // je Auge richtig, auch in der VR-Brille
int lichtRaum(vec3 p) {
  if (abs(p.x - ${f(CX)}) < 0.585 && abs(p.z) < 0.835 && p.y > uKY && p.y < uKY + 2.3) return 1;
  float az = abs(p.z);
  if (az < ${f(SZ - 0.02)} || (az < ${f(SZ + WALL)} && abs(p.x - ${f(CX)}) > 0.6)) return 0;
  return 2 + int(floor((p.y - ${f(floorY(0) - 0.2)}) / ${f(floorY(1) - floorY(0))}));
}
float lichtDurch(int a, int b) {
  if (a == b) return 1.0;
  int lo = min(a, b), k = max(a, b) - 2;
  if (k < 0 || k >= ${N} || lo >= 2) return 0.0;
  return lo == 0 ? uST[k] : (float(k) == uKK ? uKT : 0.0);
}
` + THREE.ShaderChunk.lights_pars_begin;
const LFB = THREE.ShaderChunk.lights_fragment_begin, pa = LFB.indexOf("getPointLightInfo( pointLight, geometryPosition, directLight );"), pe = LFB.indexOf(";", LFB.indexOf("RE_Direct(", pa)) + 1;
THREE.ShaderChunk.lights_fragment_begin = (LFB.slice(0, pa) + "durchL = lichtDurch( lichtRaum( nachWelt( pointLight.position ) ), raumF );\n		if ( durchL > 0.0 ) {\n		" + LFB.slice(pa, pe).replace("directLight );", "directLight );\n		directLight.color *= durchL;") + "\n		}" + LFB.slice(pe)).replace("PointLight pointLight;", "PointLight pointLight; float durchL;\n	int raumF = lichtRaum( nachWelt( geometryPosition ) + 0.03 * normalize( transpose(mat3(viewMatrix)) * geometryNormal ) );");
if (pa < 0 || !THREE.ShaderChunk.lights_fragment_begin.includes("durchL > 0.0")) throw new Error("licht.ts: three.js-Shader hat sich geändert");
THREE.Material.prototype.onBeforeCompile = function(shader) {
  Object.assign(shader.uniforms, U);
};
const raum = (p, carY) => {
  if (Math.abs(p.x - CX) < 0.585 && Math.abs(p.z) < 0.835 && p.y > carY && p.y < carY + 2.3) return 1;
  const az = Math.abs(p.z);
  if (az < SZ - 0.02 || az < SZ + WALL && Math.abs(p.x - CX) > 0.6) return 0;
  return 2 + Math.floor((p.y - (floorY(0) - 0.2)) / (floorY(1) - floorY(0)));
};
let lampen = [], K = 2;
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
function schattenInit(scene, k2, ohne) {
  K = k2;
  lampen = [];
  const gr = k2 > 1 ? 512 : 256;
  scene.traverse((o) => {
    var _a3;
    const l = o, m = o;
    if (l.isPointLight) {
      (_a3 = l.shadow.map) == null ? void 0 : _a3.dispose();
      l.shadow.map = null;
      l.shadow.mapSize.set(gr, gr);
      l.shadow.radius = 3;
      l.shadow.bias = -2e-3;
      l.shadow.normalBias = 0.015;
      l.shadow.camera.near = 0.04;
      l.shadow.camera.far = l.distance || 15;
      l.castShadow = lampen.length < K;
      lampen.push(l);
    } else if (m.isMesh) {
      const mat = m.material;
      m.receiveShadow = !mat.userData.keinSchatten;
      m.castShadow = !mat.transparent && !mat.isMeshBasicMaterial && !m.userData.keinWurf;
    }
  });
  ohne.traverse((o) => {
    o.castShadow = false;
  });
}
function lichtUpdate(cam, sim2, w, alles = false) {
  U.uKY.value = sim2.carY;
  const rk = raum(cam.getWorldPosition(_a), sim2.carY);
  const dunkel = rk === 0 && !sim2.schachtLicht();
  w.hemi.intensity = dunkel ? 0.015 : 0.35;
  w.scene.environmentIntensity = dunkel ? 0.02 : 0.35;
  lampen.map((l) => {
    l.getWorldPosition(_b);
    return [_b.distanceTo(_a) + (raum(_b, sim2.carY) === rk ? 0 : 100) + (l.intensity > 0 ? 0 : 50), l];
  }).sort((p, q) => p[0] - q[0]).forEach(([, l], i) => {
    var _a3;
    const an = i < K;
    if (l.castShadow && !an) {
      (_a3 = l.shadow.map) == null ? void 0 : _a3.dispose();
      l.shadow.map = null;
    }
    l.castShadow = an;
  });
  const k2 = [...Array(N).keys()].find((i) => Math.abs(sim2.carY - floorY(i)) < 0.05);
  U.uKK.value = k2 ?? -1;
  U.uKT.value = k2 === void 0 ? 0 : sim2.carDoor[sideOf(k2)];
  for (let i = 0; i < N; i++) U.uST.value[i] = sim2.doors[i].open;
  const s = !alles && rk >= 2 && rk - 2 < N && sim2.doors[rk - 2].open <= 0 ? rk : -1;
  if (s !== sicht) {
    sicht = s;
    for (const [o, q] of raeume) o.layers.mask = s < 0 || q === s ? 1 : 0;
  }
}
let raeume = [], sicht = -9;
function raeumeInit(scene, carY) {
  raeume = [];
  sicht = -9;
  const b = new THREE.Box3();
  scene.traverse((o) => {
    if (!o.isMesh && !o.isLine) return;
    if (o.userData.immer) return;
    b.setFromObject(o);
    if (b.isEmpty()) return;
    b.expandByScalar(0.05);
    let q = -2;
    for (let i = 0; i < 8 && q !== -1; i++) {
      const r = raum(_a.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z), carY), rr2 = r === 1 ? 0 : r;
      q = q === -2 || q === rr2 ? rr2 : -1;
    }
    if (q >= 0) raeume.push([o, q]);
  });
}
const BREITE = 1600, HOEHE = 1131;
const RAND = 28, FUSS = 92, OBEN = 96, UNTEN = HOEHE - RAND - FUSS - 12, X0 = RAND + 22, XE = BREITE - RAND - 22;
const SCHRIFT = "Arial, Helvetica, sans-serif";
const nat = (a, b) => a.localeCompare(b, "de", { numeric: true });
const hex = (c) => "#" + c.toString(16).padStart(6, "0");
function kurz(l) {
  const out = [];
  let p = "", n0 = 0, n1 = 0;
  const fertig = () => {
    if (p) out.push(n1 > n0 ? `${p}${n0}–${n1}` : `${p}${n0}`);
    p = "";
  };
  for (const s of [...l].sort(nat)) {
    const m = /^(.*\.)(\d+)$/.exec(s);
    if (m && m[1] === p && +m[2] === n1 + 1) {
      n1++;
      continue;
    }
    fertig();
    if (m) {
      p = m[1];
      n0 = n1 = +m[2];
    } else out.push(s);
  }
  fertig();
  return out.join(", ");
}
function txt(g, s, x, y, size, o = {}) {
  g.font = `${o.i ? "italic " : ""}${o.b ? "bold " : ""}${size}px ${SCHRIFT}`;
  g.fillStyle = o.c ?? "#111";
  g.textAlign = o.a ?? "left";
  g.textBaseline = "middle";
  let s2 = s;
  if (o.w) while (s2.length > 1 && g.measureText(s2).width > o.w) s2 = s2.slice(0, -2) + "…";
  g.fillText(s2, x, y);
  return g.measureText(s2).width;
}
function linie(g, pts, c = "#111", w = 1.5, dash = []) {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.setLineDash(dash);
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.stroke();
  g.setLineDash([]);
}
function ader(g, x0, y, x1, art, fremd = false) {
  const c = FARBE$1[art] ?? 8947848;
  if (c < 0) {
    linie(g, [x0, y, x1, y], "#2f9a3a", 5);
    linie(g, [x0, y, x1, y], "#e8d21a", 5, [6, 6]);
    return;
  }
  linie(g, [x0, y, x1, y], hex(fremd && art === "L" ? FARBE$1.fremd : c), 5);
}
function rahmen(g, s, nr, n) {
  g.fillStyle = "#fbfbf7";
  g.fillRect(0, 0, BREITE, HOEHE);
  g.strokeStyle = "#111";
  g.lineWidth = 2.5;
  g.strokeRect(RAND, RAND, BREITE - 2 * RAND, HOEHE - 2 * RAND);
  for (let i = 1; i <= 8; i++) {
    const sw = (BREITE - 2 * RAND) / 8, x = RAND + i * sw;
    if (i < 8) linie(g, [x, RAND, x, RAND + 8], "#111", 1);
    txt(g, String(i), x - sw / 2, RAND + 12, 11, { a: "center", c: "#555" });
  }
  const bw = s.bezug ? txt(g, s.bezug, XE, 58, 15, { a: "right", c: "#444" }) : 0;
  txt(g, s.titel, X0, 58, 28, { b: true, w: XE - X0 - bw - 40 });
  linie(g, [RAND, 80, BREITE - RAND, 80], "#111", 1);
  const y0 = HOEHE - RAND - FUSS, xs = [RAND, RAND + 330, RAND + 820, RAND + 1240, BREITE - RAND];
  g.lineWidth = 2;
  g.strokeRect(RAND, y0, BREITE - 2 * RAND, FUSS);
  for (const x of xs.slice(1, -1)) linie(g, [x, y0, x, y0 + FUSS], "#111", 1.5);
  txt(g, "Alhamdan Aufzugtechnik", xs[0] + 14, y0 + 26, 22, { b: true });
  txt(g, "Steuerungsbau · Service · Schulung", xs[0] + 14, y0 + 52, 14, { c: "#444" });
  txt(g, "Gezeichnet: Alhamdan · Stand 03/2016", xs[0] + 14, y0 + 74, 12, { c: "#666" });
  txt(g, "Anlage LiftSim · Werk-Nr. AH-1606", xs[1] + 14, y0 + 26, 18, { b: true });
  txt(g, "Seilaufzug 2:1 ohne Maschinenraum · 6 Haltestellen (00–05) · Durchlader A/B", xs[1] + 14, y0 + 52, 13, { c: "#333", w: 460 });
  txt(g, "Steuerung FST-2XT · Fahrkorbmodul FSM-2 · Frequenzumrichter N1", xs[1] + 14, y0 + 74, 13, { c: "#333", w: 460 });
  txt(g, s.titel, xs[2] + 14, y0 + 34, 17, { b: true, w: 395 });
  txt(g, "Schulungsunterlage – nur für diese Anlage", xs[2] + 14, y0 + 66, 12, { c: "#666" });
  txt(g, "Blatt", xs[3] + 14, y0 + 22, 13, { c: "#555" });
  txt(g, `${nr} von ${n}`, xs[3] + 14, y0 + 52, 30, { b: true });
  txt(g, "= Aufzug  + Schaltschrank", xs[4] - 12, y0 + 22, 13, { c: "#555", a: "right" });
}
const ZH = 26;
function tabellen(titel, bezug, sp, zeilen2, vorspann = "") {
  const kopf = OBEN + (vorspann ? 46 : 0), pro = Math.floor((UNTEN - kopf - ZH) / ZH), teile = [];
  for (let i = 0; i < zeilen2.length; ) {
    let n = Math.min(pro, zeilen2.length - i);
    if (n < zeilen2.length - i && "gruppe" in zeilen2[i + n - 1]) n--;
    teile.push(zeilen2.slice(i, i + n));
    i += n;
  }
  const breite = sp.reduce((a, s) => a + s.w, 0), f2 = (XE - X0) / breite;
  return teile.map((rows, ti) => ({
    titel: teile.length > 1 ? `${titel} (${ti + 1}/${teile.length})` : titel,
    bezug,
    zeichne: (g) => {
      if (vorspann) wrap(g, vorspann, X0, OBEN + 4, XE - X0, 15, 20);
      let x = X0;
      g.fillStyle = "#e4e4dc";
      g.fillRect(X0, kopf, XE - X0, ZH);
      for (const s of sp) {
        txt(g, s.t, x + 6, kopf + ZH / 2, 14, { b: true, w: s.w * f2 - 10 });
        x += s.w * f2;
      }
      rows.forEach((r, i) => {
        const y = kopf + ZH * (i + 1);
        if ("gruppe" in r) {
          g.fillStyle = "#f3e9b8";
          g.fillRect(X0, y, XE - X0, ZH);
          txt(g, r.gruppe, X0 + 6, y + ZH / 2, 15, { b: true, w: XE - X0 - 12 });
        } else {
          if (i % 2) {
            g.fillStyle = "#f0f0ea";
            g.fillRect(X0, y, XE - X0, ZH);
          }
          let xx2 = X0;
          r.forEach((c, j) => {
            txt(g, c, xx2 + 6, y + ZH / 2, 14, { w: sp[j].w * f2 - 10, b: j === 0 });
            xx2 += sp[j].w * f2;
          });
        }
        linie(g, [X0, y + ZH, XE, y + ZH], "#bbb", 0.8);
      });
      g.strokeStyle = "#111";
      g.lineWidth = 1.2;
      g.strokeRect(X0, kopf, XE - X0, ZH * (rows.length + 1));
      let xx = X0;
      for (const s of sp.slice(0, -1)) {
        xx += s.w * f2;
        linie(g, [xx, kopf, xx, kopf + ZH * (rows.length + 1)], "#999", 0.8);
      }
    }
  }));
}
function wrap(g, s, x, y, w, size, lh) {
  g.font = `${size}px ${SCHRIFT}`;
  let zeile2 = "", yy = y + lh / 2;
  for (const wort of s.split(" ")) {
    if (zeile2 && g.measureText(zeile2 + " " + wort).width > w) {
      txt(g, zeile2, x, yy, size, { c: "#333" });
      zeile2 = wort;
      yy += lh;
    } else zeile2 = zeile2 ? zeile2 + " " + wort : wort;
  }
  if (zeile2) txt(g, zeile2, x, yy, size, { c: "#333" });
}
const kette = new Sim().chain;
const klemmenVon = /* @__PURE__ */ new Map(), skPunkte = /* @__PURE__ */ new Map();
const add = (m, k2, v) => {
  const a = m.get(k2) ?? [];
  if (!a.includes(v)) a.push(v);
  m.set(k2, a);
};
for (const l of LEISTEN) for (const k2 of l.k) {
  if (k2.netz) add(klemmenVon, k2.netz, `-${l.id}.${k2.nr}`);
  if (k2.sk !== void 0 && k2.sk !== "N") add(skPunkte, k2.sk, `-${l.id}.${k2.nr}`);
}
for (const [pin, g] of Object.entries(A1SK)) add(skPunkte, g, `-A1 ${pin}`);
const blattVon = /* @__PURE__ */ new Map();
for (const l of LEISTEN) for (const k2 of l.k) if (k2.netz) {
  const a = blattVon.get(k2.netz) ?? [];
  a.push(k2.blatt);
  blattVon.set(k2.netz, a);
}
const bezugAus = (bl) => {
  const u = [...new Set(bl)].sort((a, b) => a - b);
  return u.length ? `Bezug: Blatt ${u.join(", ")}` : "";
};
function deckblatt() {
  return { titel: "Schaltplan Aufzugsteuerung", bezug: "", zeichne: (g) => {
    txt(g, "SCHALTPLAN", BREITE / 2, 190, 84, { b: true, a: "center" });
    txt(g, "Seilaufzug 2:1 ohne Maschinenraum · Steuerung FST-2XT", BREITE / 2, 260, 26, { a: "center", c: "#333" });
    txt(g, "Anlage LiftSim · 6 Haltestellen 00–05 · Durchlader: Seite A (01/03/05), Seite B (00/02/04)", BREITE / 2, 300, 19, { a: "center", c: "#444" });
    g.fillStyle = "#fff3c4";
    g.fillRect(X0 + 120, 340, XE - X0 - 240, 70);
    g.strokeStyle = "#c9a400";
    g.lineWidth = 2;
    g.strokeRect(X0 + 120, 340, XE - X0 - 240, 70);
    txt(g, "⚠  Schachtlicht (F9), Fahrkorblicht (F21) und die USV-Kreise haben eine eigene Einspeisung:", BREITE / 2, 362, 17, { b: true, a: "center" });
    txt(g, "Sie bleiben unter Spannung, auch wenn der Hauptschalter Q1 AUS ist. Vor der Arbeit freischalten und prüfen.", BREITE / 2, 390, 16, { a: "center" });
    txt(g, "Kennbuchstaben", X0 + 40, 460, 20, { b: true });
    const kb = [
      ["-A", "Baugruppe, Platine"],
      ["-B", "Sensor, Fühler"],
      ["-E", "Leuchte"],
      ["-F", "Sicherung, Schutzgerät"],
      ["-G", "Netzteil, Akku"],
      ["-H", "Melder, Leuchte im Schrank"],
      ["-K", "Schütz, Relais"],
      ["-M", "Motor"],
      ["-N", "Umrichter"],
      ["-Q", "Hauptschalter"],
      ["-S", "Schalter, Taster, Kontakt"],
      ["-X", "Klemme, Stecker"],
      ["-Y", "Magnet, Bremse"],
      ["-Z", "Filter"]
    ];
    kb.forEach(([k2, t2], i) => {
      const y = 495 + i % 7 * 30, x = X0 + 40 + Math.floor(i / 7) * 330;
      txt(g, k2, x, y, 17, { b: true });
      txt(g, t2, x + 50, y, 16, { c: "#333" });
    });
    txt(g, "Aderfarben in diesem Plan und im Schrank", X0 + 760, 460, 20, { b: true });
    const af = [
      ["L", "Außenleiter L1/L2/L3 (hinter Q1)"],
      ["L", "fremdgespeist: bleibt bei Q1 AUS unter Spannung", true],
      ["N", "Neutralleiter N"],
      ["PE", "Schutzleiter PE"],
      ["SK", "Sicherheitskreis 230 V"],
      ["DC", "+24 V Gleichspannung"],
      ["GND", "GND (0 V Bezug)"],
      ["MOT", "Motorleitung"],
      ["SIG", "Bus- und Signalleitung"]
    ];
    af.forEach(([a, t2, fr], i) => {
      const y = 495 + i * 30;
      ader(g, X0 + 760, y, X0 + 830, a, fr);
      txt(g, t2, X0 + 850, y, 16, { c: "#333" });
    });
    txt(g, "Wie lese ich den Plan?", X0 + 40, 790, 20, { b: true });
    wrap(g, "Jedes Gerät trägt seine Kennzeichnung (BMK) wie im Schrank, z. B. -F4.1. Klemmen heißen Leiste.Nummer, z. B. -X100.6. Die Strompfade zeigen, welches Gerät welches Netz schaltet: eingerückt = Abzweig, darunter ohne Einrücken = in Reihe. Beim Sicherheitskreis steht an jedem Punkt, an welcher Klemme und an welchem FST-Pin man messen kann. Gemessen wird immer gegen N (-X23.19). Die Spalte „Bezug“ nennt die Blattnummern, auf die das Spiel bei jedem Bauteil verweist.", X0 + 40, 810, XE - X0 - 80, 17, 26);
  } };
}
function sicherheitskreis() {
  const LED = { FKNHLT: "Fahrkorb-Nothalt", NHLT: "Schacht-Nothalt", TKC: "Drehtür C", TKB: "Türkontakt B", TKA: "Türkontakt A", SPA: "Sperrmittel A", SPB: "Sperrmittel B" };
  return { titel: "Sicherheitskreis (Stromlaufplan)", bezug: "Bezug: Blatt 15–19", zeichne: (g) => {
    const SPALTEN = 3, PRO = Math.ceil(kette.length / SPALTEN), sw = (XE - X0) / SPALTEN, dy = (UNTEN - OBEN - 240) / PRO;
    const punkt2 = (x2, y2, i) => {
      g.fillStyle = "#111";
      g.beginPath();
      g.arc(x2, y2, 5, 0, Math.PI * 2);
      g.fill();
      const wo2 = i === 0 ? ["-X23.9"] : skPunkte.get(kette[i - 1].bmk) ?? [];
      txt(g, SK_NETZ(i), x2 - 12, y2, 13, { a: "right", c: "#7a4a1c", b: true });
      if (wo2.length) txt(g, kurz(wo2), x2 + 12, y2 - 1, 12, { c: "#555", w: sw - 80 });
    };
    kette.forEach((gl, i) => {
      const sx22 = Math.floor(i / PRO), x2 = X0 + 90 + sx22 * sw, y2 = OBEN + 40 + i % PRO * dy;
      if (i % PRO === 0) {
        if (i === 0) {
          txt(g, "L1a hinter F4 und Z1", x2, y2 - 28, 14, { b: true, a: "center" });
        } else txt(g, `▼ von Spalte ${sx22}`, x2, y2 - 26, 13, { a: "center", c: "#555" });
        linie(g, [x2, y2 - 16, x2, y2], hex(FARBE$1.SK), 3);
      }
      punkt2(x2, y2, i);
      const a = y2 + dy * 0.28, b = y2 + dy * 0.62;
      linie(g, [x2, y2, x2, a], hex(FARBE$1.SK), 3);
      linie(g, [x2, b, x2, y2 + dy], hex(FARBE$1.SK), 3);
      linie(g, [x2 - 2, a, x2 + 12, a], "#111", 2);
      linie(g, [x2, b, x2 + 16, a - 6], "#111", 2.5);
      linie(g, [x2 - 8, (a + b) / 2, x2 + 4, (a + b) / 2], "#111", 1, [3, 3]);
      txt(g, `-${gl.bmk}`, x2 + 30, a + 2, 17, { b: true });
      txt(g, gl.name, x2 + 30, a + 22, 13, { w: sw - 130 });
      txt(g, `${gl.ort} · ${gl.blatt}${gl.led ? ` · LED ${gl.led}` : ""}`, x2 + 30, a + 40, 12, { c: "#555", w: sw - 130 });
      if (gl.rueck) {
        linie(g, [x2 - 40, y2 + 6, x2 - 52, y2 + 6, x2 - 52, y2 + dy - 6, x2 - 40, y2 + dy - 6], "#1f5fbf", 2, [6, 4]);
        txt(g, "Rückholung", x2 - 58, y2 + dy / 2, 11, { a: "right", c: "#1f5fbf", i: true });
      }
      if (i % PRO === PRO - 1 && i < kette.length - 1) txt(g, `weiter in Spalte ${sx22 + 2} ▶`, x2, y2 + dy + 14, 13, { a: "center", c: "#555" });
    });
    const n = kette.length, sx2 = Math.floor((n - 1) / PRO), x = X0 + 90 + sx2 * sw, y = OBEN + 40 + ((n - 1) % PRO + 1) * dy;
    punkt2(x, y, n);
    linie(g, [x, y, x, y + 34], hex(FARBE$1.SK), 3);
    g.strokeStyle = "#111";
    g.lineWidth = 2;
    g.strokeRect(x - 60, y + 34, 120, 40);
    txt(g, "-K14", x, y + 54, 16, { b: true, a: "center" });
    txt(g, "SK geschlossen → FST gibt frei:", x + 75, y + 46, 13, { b: true });
    txt(g, "Fahrschütze K1, K2 · Bremsschütze K7, K7.1", x + 75, y + 64, 13, { c: "#333", w: sw - 120 });
    linie(g, [x, y + 74, x, y + 100], hex(FARBE$1.N), 3);
    txt(g, "N1 (-X23.19, FST X15.6 / X20.2)", x, y + 114, 13, { a: "center", c: "#1f5fbf", b: true });
    const ly2 = UNTEN - 40;
    txt(g, "Abfrage-LEDs der FST:", X0, ly2, 14, { b: true });
    txt(g, Object.entries(LED).map(([k2, t2]) => `${k2} = ${t2}`).join(" · ") + " · SKZU = Sicherheitskreis geschlossen", X0 + 170, ly2, 13, { c: "#333", w: XE - X0 - 180 });
    txt(g, "Blau gestrichelt: wird nur bei Rückholung (S21, Taste gehalten) überbrückt, nicht bei Inspektion. Alle Kontakte sind Öffner und hier im Ruhezustand (geschlossen) gezeichnet.", X0, ly2 + 24, 13, { c: "#1f5fbf" });
  } };
}
function strompfade() {
  const kinder = /* @__PURE__ */ new Map();
  for (const v of VERB) {
    const a = kinder.get(v.a) ?? [];
    a.push({ b: v.b, bmk: v.bmk });
    kinder.set(v.a, a);
  }
  const gesehen = /* @__PURE__ */ new Set(), kap = /* @__PURE__ */ new Map();
  const kapitel = (id) => {
    var _a3;
    const art = (_a3 = NETZE.get(id)) == null ? void 0 : _a3.art;
    return id.startsWith("NETZ.") ? "Strompfade: Einspeisung, Umrichter, USV-Eingang" : id.startsWith("LICHT.") ? "Strompfade: Licht (eigene Einspeisung vor Q1)" : /^(USV\.L|N\.USV)$/.test(id) ? "Strompfade: Steuerung, Sicherheitskreis, Bremse (aus der USV)" : /USV2/.test(id) ? "Strompfade: Notbetrieb-USV (nur bei Q1 AUS)" : art === "PE" ? "Strompfade: Schutzleiter" : art === "DC" || art === "GND" ? "Strompfade: 24 V und Gleichspannung" : "Strompfade: Antrieb und Bus";
  };
  for (const q of QUELLEN) {
    if (gesehen.has(q.netz)) continue;
    const zeilen2 = kap.get(kapitel(q.netz)) ?? [];
    kap.set(kapitel(q.netz), zeilen2);
    const lauf = (netz, bmk, x, eltern, quelle2) => {
      const wieder = gesehen.has(netz);
      zeilen2.push({ netz, bmk, tiefe: 0, x, eltern, wieder, quelle: quelle2 });
      const me = zeilen2.length - 1;
      if (wieder) return;
      gesehen.add(netz);
      const k2 = kinder.get(netz) ?? [];
      k2.forEach((c) => lauf(c.b, c.bmk, k2.length > 1 ? x + 34 : x, me));
    };
    lauf(q.netz, "", 0, -1, q.name);
  }
  const seiten2 = [], PRO = Math.floor((UNTEN - OBEN - 20) / 24);
  for (const [titel, zeilen2] of kap) {
    const n = Math.ceil(zeilen2.length / PRO);
    for (let s = 0; s < n; s++) {
      const von = s * PRO, teil = zeilen2.slice(von, von + PRO), bl = [];
      for (const z of teil) {
        bl.push(...blattVon.get(z.netz) ?? []);
        const gl = kette.find((_, i) => SK_NETZ(i + 1) === z.netz);
        if (gl) bl.push(+gl.blatt.replace(/\D+/g, ""));
      }
      seiten2.push({ titel: n > 1 ? `${titel} (${s + 1}/${n})` : titel, bezug: bezugAus(bl), zeichne: (g) => {
        const yv = (i) => OBEN + 22 + (i - von) * 24, KX = 1130;
        txt(g, "Gerät", X0, OBEN + 4, 12, { c: "#777" });
        txt(g, "Netz (Ader) und wohin es geht", X0 + 200, OBEN + 4, 12, { c: "#777" });
        txt(g, "Klemmen", KX, OBEN + 4, 12, { c: "#777" });
        teil.forEach((z, j) => {
          const i = von + j, y = yv(i), x = X0 + Math.min(z.x, 340), n0 = NETZE.get(z.netz);
          if (z.eltern >= 0) {
            const p = zeilen2[z.eltern], px2 = X0 + Math.min(p.x, 340) + 8, py = z.eltern >= von ? yv(z.eltern) + 8 : OBEN + 10;
            linie(g, [px2, py, px2, y, x, y], "#777", 1);
          }
          let xx;
          if (z.quelle) {
            g.strokeStyle = "#111";
            g.lineWidth = 2;
            g.beginPath();
            g.arc(x + 9, y, 9, 0, Math.PI * 2);
            g.stroke();
            txt(g, "~", x + 9, y, 14, { a: "center", b: true });
            xx = x + 22;
          } else {
            g.font = `bold 13px ${SCHRIFT}`;
            const bw = g.measureText(z.bmk).width + 12;
            g.fillStyle = "#fff";
            g.fillRect(x, y - 10, bw, 20);
            g.strokeStyle = "#111";
            g.lineWidth = 1.5;
            g.strokeRect(x, y - 10, bw, 20);
            txt(g, z.bmk, x + 6, y, 13, { b: true });
            xx = x + bw + 4;
          }
          ader(g, xx, y, xx + 30, (n0 == null ? void 0 : n0.art) ?? "SIG", n0 == null ? void 0 : n0.fremd);
          let tx2 = xx + 38;
          if (z.quelle) tx2 += txt(g, `${z.quelle}:`, tx2, y, 13, { b: true, w: 300 }) + 8;
          const w = txt(g, z.wieder ? `${(n0 == null ? void 0 : n0.name) ?? z.netz} (siehe oben)` : (n0 == null ? void 0 : n0.name) ?? z.netz, tx2, y, 14, { w: KX - tx2 - 20, c: z.wieder ? "#777" : "#111", i: z.wieder });
          if (!z.wieder && (n0 == null ? void 0 : n0.ende) && tx2 + w + 30 < KX - 60) txt(g, `→ ${n0.ende}`, tx2 + w + 14, y, 12, { c: "#666", w: KX - (tx2 + w + 14) - 14 });
          const kl = klemmenVon.get(z.netz);
          if (kl && !z.wieder) txt(g, kurz(kl), KX, y, 12, { c: "#333", w: XE - KX });
        });
      } });
    }
  }
  return seiten2;
}
function haengekabel() {
  var _a3;
  const z = [{ gruppe: "-X31 Leistung zum Fahrkorb (Hängekabel, 1,0 mm²)" }];
  for (const k2 of LEISTEN.find((l) => l.id === "X31").k) z.push([`-X31.${k2.nr}`, k2.was, k2.netz ? ((_a3 = NETZE.get(k2.netz)) == null ? void 0 : _a3.name) ?? k2.netz : "–", `Blatt ${k2.blatt}`]);
  for (const [st, titel] of [["X30", "-X30 Signale und 24 V zum Inspektionskasten (FSM-2)"], ["X32", "-X32 Sicherheitskreis Fahrkorb (FST ↔ FSM-2)"]]) {
    z.push({ gruppe: titel });
    for (const [pin, [was, bl]] of Object.entries(A1TXT).filter(([p]) => p.startsWith(st + ".")).sort(([a], [b]) => nat(a, b)))
      z.push([`-A1 ${pin}`, was, A1SK[pin] ? `Messpunkt hinter ${A1SK[pin]}` : "", bl]);
  }
  return tabellen(
    "Hängekabel Schaltschrank ↔ Fahrkorb",
    "Bezug: Blatt 6",
    [{ t: "Ader / Pin", w: 160 }, { t: "Funktion", w: 620 }, { t: "Netz / Messpunkt", w: 420 }, { t: "Blatt", w: 160 }],
    z,
    "Das Hängekabel verbindet den Schaltschrank mit dem Inspektionskasten auf dem Kabinendach. -X31 führt 230 V (Licht, Türantriebe), -X30 die 24-V- und Busadern, -X32 den Sicherheitskreis des Fahrkorbs."
  );
}
function fst() {
  const z = [];
  let st = "";
  for (const [pin, [was, bl]] of Object.entries(A1TXT).sort(([a], [b]) => nat(a, b))) {
    const s = pin.split(".")[0];
    if (s !== st) {
      st = s;
      z.push({ gruppe: `Stecker -A1 ${s}` });
    }
    z.push([pin, was, A1SK[pin] ? `hinter ${A1SK[pin]}` : "", bl]);
  }
  return tabellen(
    "Steuerplatine FST-2XT (-A1): Steckerbelegung",
    "Bezug: Blatt 6, 7, 9, 16–24, 31, 32",
    [{ t: "Pin", w: 130 }, { t: "Funktion", w: 760 }, { t: "SK-Messpunkt", w: 220 }, { t: "Blatt", w: 200 }],
    z,
    "Alle belegten Pins der Steuerplatine. Die Sicherheitskreis-Abfragen (X14, X15, X19, X20, X32) messen gegen N an X15.6. Unbelegte Pins sind nicht aufgeführt."
  );
}
function klemmleisten() {
  const z = [];
  for (const l of LEISTEN) {
    z.push({ gruppe: `${l.ohneSchild ? "" : `-${l.id}  `}${l.titel}${l.kamm ? " (Steckbrücken)" : ""}` });
    for (const k2 of [...l.k].sort((a, b) => nat(a.nr, b.nr))) {
      const br = (l.br ?? []).filter((p) => p.includes(k2.nr)).map((p) => p[0] === k2.nr ? p[1] : p[0]);
      const sk = k2.sk === void 0 ? "" : k2.sk === "" ? "SK vor F4.1" : k2.sk === "N" ? "Bezug N" : `SK hinter ${k2.sk}`;
      z.push([kName(l, k2.nr), k2.art, k2.was, k2.netz ?? "", sk, br.length ? `↔ ${br.join(", ")}` : "", k2.ziel === "HV" ? "Hausverteilung" : k2.ziel === "A1000" ? "USV" : k2.ziel === "X600" ? "Steckdose X600" : k2.ziel === "H71" ? "Schrankleuchte" : k2.leer ? "nicht belegt" : k2.innen ? "nur innen" : "Feld", `${k2.blatt}`]);
    }
  }
  return tabellen("Klemmleisten im Schaltschrank", "Bezug: Blatt 41", [{ t: "Klemme", w: 130 }, { t: "Art", w: 50 }, { t: "Funktion", w: 600 }, { t: "Netz", w: 120 }, { t: "Messpunkt", w: 170 }, { t: "Brücke", w: 100 }, { t: "Außen", w: 120 }, { t: "Blatt", w: 60 }], z);
}
function netzliste() {
  const z = [...NETZE.values()].map((n) => [n.id, n.name, n.art + (n.fremd ? " fremd" : ""), n.ende ?? "", kurz(klemmenVon.get(n.id) ?? [])]);
  return tabellen(
    "Netzliste (alle Adern)",
    "",
    [{ t: "Netz", w: 130 }, { t: "Bezeichnung", w: 560 }, { t: "Art", w: 90 }, { t: "geht zu", w: 420 }, { t: "Klemmen", w: 300 }],
    z,
    "„fremd“ = fremdgespeist: hat eine eigene Einspeisung und bleibt unter Spannung, wenn Q1 AUS ist. Art: L Außenleiter, N Neutralleiter, PE Schutzleiter, SK Sicherheitskreis, DC/GND 24 V, MOT Motor, SIG Signal/Bus."
  );
}
const BML = [
  ["-A1", "Steuerplatine FST-2XT", "Schaltschrank", "7, 19–21"],
  ["-A7.1 / -A7.2", "Gleichrichter Bremse A / B (Übererregung)", "Schaltschrank", "11"],
  ["-A20", "Fahrkorbmodul FSM-2", "Inspektionskasten Kabinendach", "16, 17"],
  ["-A1000", "USV (unterbrechungsfreie Stromversorgung)", "Wandkonsole rechts neben dem Schrank", "7, 8"],
  ["(ohne)", "Notbetrieb-USV an -X70", "Konsole unter -A1000", "7"],
  ["-B40", "Temperaturfühler Schaltschrank", "Schaltschrank", "20"],
  ["-B60", "Notruf-Gateway (Mobilfunk, Akku 12 V)", "Flur links neben dem Schrank", "21, 23"],
  ["FK-B60", "Notrufsprechstelle", "Fahrkorbdach", "22, 23"],
  ["-X600", "Steckdose Notruf-Gateway (hinter F9)", "Flur unter dem Gateway", "25"],
  ["-E10", "Fahrkorbleuchten (LED-Spots)", "Fahrkorbdecke", "26"],
  ["-E72", "Schachtleuchten", "Schacht", "25"],
  ["-F1", "Hauptsicherung 3 × 25 A", "Schaltschrank", "7"],
  ["-F4", "Leitungsschutz mit FI, Steuerung C6A 30 mA", "Schaltschrank", "7"],
  ["-F5", "Sicherung Türantriebe C6A", "Schaltschrank", "12"],
  ["-F9", "Leitungsschutz mit FI, Schachtlicht B10A 30 mA", "Schaltschrank", "25"],
  ["-F21", "Leitungsschutz mit FI, Fahrkorblicht B10A 30 mA", "Schaltschrank", "26"],
  ["-F110", "Phasen- und Drehfeldüberwachung", "Schaltschrank", "8"],
  ["-F121", "Überspannungsschutz Feinschutz", "Schaltschrank", "7"],
  ["-F1000.1", "Sicherung USV-Eingang", "Schaltschrank", "8"],
  ["-F1001", "Sicherung Notbetrieb-USV", "Schaltschrank", "7"],
  ["-F1002", "Sicherung USV-Ausgang (Steuerung, Umrichter)", "Schaltschrank", "8"],
  ["-G1", "Netzteil 230 V → 24 V", "Schaltschrank", "7"],
  ["-G2", "Hilfsstromgerät 24 V mit Akku", "Schaltschrank", "22"],
  ["-H71", "Schaltschrankleuchte", "Schaltschrank", "26"],
  ["-K1 / -K2", "Freigabe 1 / 2 Umrichter (sicher abgeschaltetes Moment)", "Schaltschrank", "9, 10"],
  ["-K7", "Bremsschütz", "Schaltschrank", "9, 11"],
  ["-K7.1", "Bremshauptschütz", "Schaltschrank", "9, 11"],
  ["-K14", "Relais „Sicherheitskreis geschlossen“", "FST -A1", "19"],
  ["-K72", "Stromstoßrelais Schachtlicht", "Schaltschrank", "25"],
  ["-K61", "Relais Sammelstörmeldung", "Schaltschrank", "21"],
  ["-K200", "Relais Fahrtsignal", "Schaltschrank", "21"],
  ["-P1 / -P2", "Fahrtenzähler / Betriebsstundenzähler", "Schaltschrank", "21"],
  ["-K140 / -K141", "Relais Bremslüftung A / B", "Tableau", "11"],
  ["-K1000", "Schütz Notbetrieb", "Schaltschrank", "7"],
  ["-K1000.1", "Schütz Notbetrieb Umrichter", "Schaltschrank", "8"],
  ["-K1002", "Schütz Normalbetrieb Umrichter", "Schaltschrank", "8"],
  ["-M1", "Antriebsmotor mit Treibscheibe", "Schachtkopf", "8"],
  ["-N1", "Frequenzumrichter", "Schacht, Wandeinbau oben", "8–10"],
  ["-Q1", "Hauptschalter", "Tableau", "7"],
  ["-S14", "Fahrkorblicht AUS (Fernabschaltung)", "Tableau", "26"],
  ["-S72", "Taster Schachtlicht", "Grube, Inspektionskasten", "25"],
  ["-S101", "Taster Fernauslösung Begrenzer", "Schaltschrank", "14"],
  ["-S141", "Manuelle Bremslüftung B", "Tableau", "11"],
  ["-S143", "Bremsprüfung", "Schaltschrank", "11, 20"],
  ["-S1000", "Notbetrieb EIN/AUS", "Tableau", "7"],
  ["-X110", "Steckdose Schaltschrank", "Tableau", "25"],
  ["-Y1.1 / -Y1.2", "Bremsmagnet A / B", "Motor", "11"],
  ["-Y101", "Magnet Fernauslösung Begrenzer", "Schachtkopf", "14"],
  ["-Z1", "Netzfilter Steuerung", "Schaltschrank", "7"]
];
function betriebsmittel() {
  const z = [...BML, ...kette.map((g) => [`-${g.bmk}`, g.name, g.ort, g.blatt.replace("Blatt ", "")])].sort((a, b) => nat(a[0], b[0]));
  return tabellen("Betriebsmittelliste", "Bezug: Blatt 38", [{ t: "BMK", w: 200 }, { t: "Bezeichnung", w: 700 }, { t: "Einbauort", w: 380 }, { t: "Blatt", w: 160 }], z);
}
function abfragen() {
  const z = Object.entries(A1SK).sort(([a], [b]) => nat(a, b)).map(([pin, gl]) => {
    var _a3;
    const i = kette.findIndex((g22) => g22.bmk === gl), g = kette[i];
    return [`-A1 ${pin}`, `hinter -${gl} ${(g == null ? void 0 : g.name) ?? ""}`, SK_NETZ(i + 1), kurz((skPunkte.get(gl) ?? []).filter((p) => !p.startsWith("-A1"))), ((_a3 = A1TXT[pin]) == null ? void 0 : _a3[0]) ?? ""];
  });
  return tabellen(
    "Sicherheitskreis: Messpunkte und Abfragen",
    "Bezug: Blatt 15–19, 32",
    [{ t: "FST-Pin", w: 150 }, { t: "liegt hinter", w: 480 }, { t: "Netz", w: 90 }, { t: "gleiche Klemmen", w: 260 }, { t: "Funktion", w: 480 }],
    z,
    "Messen: Multimeter AC gegen N (-X23.19). 230 V = Kreis bis hierher geschlossen, 0 V = davor offen. So lässt sich die offene Stelle eingrenzen: vom letzten Punkt mit Spannung zum ersten ohne."
  );
}
let cache = null;
function seiten() {
  if (cache) return cache;
  const inhalt = { titel: "Inhaltsverzeichnis", bezug: "", zeichne: () => {
  } };
  const alle2 = [deckblatt(), inhalt, sicherheitskreis(), ...abfragen(), ...strompfade(), ...haengekabel(), ...fst(), ...klemmleisten(), ...betriebsmittel(), ...netzliste()];
  const it = tabellen(
    "Inhaltsverzeichnis",
    "",
    [{ t: "Blatt", w: 120 }, { t: "Inhalt", w: 900 }, { t: "Bezug", w: 400 }],
    alle2.map((s, i) => [String(i + 1), s.titel, s.bezug.replace("Bezug: ", "")])
  )[0];
  inhalt.zeichne = it.zeichne;
  return cache = alle2;
}
function zeichneSeite(g, i) {
  const s = seiten(), seite = s[i];
  rahmen(g, seite, i + 1, s.length);
  seite.zeichne(g);
}
const $ = (id) => document.getElementById(id);
const canvas = $("c");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const camera = new THREE.PerspectiveCamera(70, 1, 0.03, 200);
const resize = () => {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
};
addEventListener("resize", resize);
resize();
const vr = new VR(renderer, camera);
const envMap = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const TOOLS = ["Hand", "Multimeter", "Brücke", "Dreikant", "Stromfluss", "Scanner", "Türstopper", "Aufkleber"];
const toolName = (i) => !sim ? TOOLS[i] : i === 6 ? `Türstopper ${sim.stopperFrei()}×` : i === 7 ? `Aufkleber ${sim.aufkleber.some(Boolean) ? 0 : 1}×` : TOOLS[i];
const GLASS_TOOLS = [4, 5];
let state = "menu";
let sim, world, player, stoerung, stromweg;
let blind = false, glasses = false, tool = 0, start = 0;
let gesichert = null;
let pendingBridge = null;
let lampeAn = false;
const _lv = new THREE.Vector3(), _lp = new THREE.Vector3(), _lr = new THREE.Ray();
let inHand = null;
let bridgeVis = [];
let tenantServed = false, tenantT = 0, randomT = 40;
let holding = null;
let shake = 0;
let koerper, meterV = "-.--";
const SCHATTEN = [0, 1, 2], AUFL = [0.75, 1, 2];
const einst = matchMedia("(pointer: coarse)").matches ? { schatten: 1, aufl: 1 } : { schatten: 2, aufl: 2 };
try {
  const alt = JSON.parse(localStorage.getItem("liftsim.einst") ?? "{}");
  if (SCHATTEN.includes(alt.schatten)) einst.schatten = alt.schatten;
  if (AUFL.includes(alt.aufl)) einst.aufl = alt.aufl;
} catch {
}
function setEinst(k2, v) {
  einst[k2] = v;
  try {
    localStorage.setItem("liftsim.einst", JSON.stringify(einst));
  } catch {
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, einst.aufl));
  resize();
  if (world && koerper) schattenInit(world.scene, einst.schatten, koerper.body);
}
renderer.setPixelRatio(Math.min(devicePixelRatio, einst.aufl));
resize();
const actions = {
  openFst: () => showFst(),
  stairs: (k2) => showStairs(k2),
  finish: () => finish(),
  climbOut: () => {
    if (!inPit()) return toast("Du bist nicht in der Grube.");
    if (sim.doors[0].open < 0.8) return toast("Schachttür 00 ist zu. Von innen mit dem Entriegelungshebel öffnen (Tür ansehen, E).");
    player.bewege(CX, floorY(0), -1.75, 0);
  },
  toast: (t2) => toast(t2),
  s77Toggled: () => {
    if (!sim.glied("S77").closed || !inPit()) return;
    secured(pitSafe(true));
  },
  repair: (kind, arg) => repair(kind, arg),
  ordner: () => zeigeOrdner()
};
let ordnerSeite = 0;
function zeigeOrdner() {
  const s = seiten();
  panel(`<div class="ordner"><div class="oleiste"><button id="ozurueck" title="Blatt zurück (←)">◀</button>
    <select id="oinhalt">${s.map((x, i) => `<option value="${i}">Blatt ${i + 1}: ${x.titel}</option>`).join("")}</select>
    <button id="oweiter" title="Blatt vor (→)">▶</button><button id="ozoom">🔍 Zoom</button><button id="ozu">✕</button></div>
    <div class="oblatt"><canvas id="ocv" width="${BREITE}" height="${HOEHE}"></canvas></div></div>`);
  $("ozurueck").onclick = () => blaettern(-1);
  $("oweiter").onclick = () => blaettern(1);
  $("ozu").onclick = closePanel;
  $("oinhalt").onchange = () => {
    ordnerSeite = +$("oinhalt").value;
    ordnerZeichnen();
  };
  $("ozoom").onclick = () => $("ocv").classList.toggle("gross");
  ordnerZeichnen();
  klick(0.4);
}
function ordnerZeichnen() {
  const cv = document.getElementById("ocv");
  if (!cv) return;
  zeichneSeite(cv.getContext("2d"), ordnerSeite);
  $("oinhalt").value = String(ordnerSeite);
  cv.parentElement.scrollTo(0, 0);
}
function blaettern(d) {
  const n = seiten().length;
  ordnerSeite = (ordnerSeite + d + n) % n;
  ordnerZeichnen();
  klick(0.25);
}
const pitSafe = (ignoreS77 = false) => !sim.q1 || sim.s21 || sim.insp || sim.doors[0].manual || !ignoreS77 && !sim.glied("S77").closed;
const roofSafe = () => !sim.q1 || sim.insp;
const secured = (ok) => {
  gesichert = (gesichert ?? true) && ok;
};
function repair(kind, arg) {
  const k2 = typeof arg === "number" ? arg : -1;
  switch (kind) {
    case "lg":
      if (sim.lgDirty !== arg) return toast("Lichtgitter abgewischt. Es war sauber.");
      sim.lgDirty = null;
      return toast("Lichtgitter gereinigt. Status-LED grün. Jetzt testen: Hand in den Strahl, Tür muss wieder aufgehen.");
    case "stone":
      if (Math.abs(player.pos.y - floorY(k2)) > 1) return toast("Zu weit weg.");
      secured(!sim.q1);
      if (sim.q1 && sim.phase === "closing") {
        shake = 0.4;
        return toast("Autsch! Die Tür ist auf deine Hand gefahren. Erst sichern: Hauptschalter AUS.");
      }
      if (sim.jam !== k2) return toast("In dieser Schwellennut liegt nichts.");
      sim.jam = null;
      return toast("Steinchen aus der Schwellennut entfernt.");
    case "lock":
      if (!player.onCar) return toast("Das Sperrmittel ist nur vom Kabinendach aus erreichbar.");
      secured(roofSafe());
      if (sim.lockBad !== k2) return toast("Sperrmittel gereinigt. Es war in Ordnung.");
      sim.lockBad = null;
      return toast(`Sperrmittel Etage ${pad(k2)} gereinigt. Kontaktbrücke sitzt wieder.`);
    case "tkb":
      if (!player.onCar) return toast("Der Türkontakt sitzt auf dem Türantrieb, nur vom Kabinendach erreichbar.");
      secured(roofSafe());
      if (arg === "B" && sim.tkbBad) {
        sim.tkbBad = false;
        return toast("S120.2 Fahrkorbtürkontakt B getauscht.");
      }
      sim.unnoetig++;
      return toast(`Kontakt S120.${arg === "A" ? 1 : 2} getauscht. Der alte war in Ordnung.`);
    case "lamp":
      if (sim.f21) return death("Stromschlag", "Du hast die Fahrkorbleuchte unter Spannung getauscht. Das Licht hängt an F21 und wird VOR dem Hauptschalter eingespeist: Q1 AUS reicht nicht. Erst F21 AUS, dann prüfen, dann arbeiten.", "strom");
      secured(true);
      if (!sim.lampBad) {
        sim.unnoetig++;
        return toast("Leuchte getauscht. Die alte war in Ordnung.");
      }
      sim.lampBad = false;
      return toast("Defekte LED-Leuchte getauscht. F21 wieder EIN schalten.");
    case "gb":
      if (!inPit()) return toast("Du musst in der Grube sein.");
      secured(pitSafe());
      if (sim.glied("S10.1").closed) return toast("Spanngewicht hängt frei, Schalter ist zu.");
      sim.glied("S10.1").closed = true;
      return toast("Spanngewicht nachgestellt, S10.1 zurückgestellt.");
  }
}
let ablauf = null, ablaufN = -1;
function newPruefung(p) {
  const a = new Ablauf(p);
  newLevel({
    id: p.id,
    titel: p.titel,
    sterne: 2,
    kunde: p.auftrag,
    setup: p.setup,
    behoben: () => a.erledigt,
    extra: () => p.schritte.map((sch2, i) => ({ text: `Schritt ${i + 1}: ${sch2.text}`, ok: i < a.aktuell, gewicht: 4 }))
  }, false, a);
}
let fortT = 0, fortHtml = "", fertigT = 0;
const FREI = {
  id: "FREI",
  titel: "Freies Spiel",
  sterne: 0,
  setup() {
  },
  behoben: () => true,
  kunde: "Die Anlage läuft normal. Fahr mit, ruf den Aufzug, schau dir alles an. Über „⚠ Fehler“ baust du Störungen ein und suchst sie dann."
};
let eingebaut = [];
const frei = () => stoerung === FREI;
const erstF = () => toast("Erst die FreeCam beenden (F).");
function fehlerMenu() {
  if (state !== "play") return;
  if (player.free) return erstF();
  panel(`<h1>Fehler einbauen</h1><p>Die Störung ist sofort aktiv. Danach suchen und beheben wie im echten Einsatz.</p>
    <div class="wahl">${STOERUNGEN.map((s, i) => `<button data-f="${i}"${eingebaut.includes(s) && !s.behoben(sim) ? " disabled" : ""}>${s.id} ${s.titel}</button>`).join("")}</div>
    <button id="neu">Anlage neu starten (ohne Fehler)</button><button id="x">Schließen</button>`);
  document.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => {
    if (inShaft() && !player.onCar) {
      closePanel();
      return toast("Erst den Schacht verlassen: Beim Einbauen kann die Kabine versetzt werden.");
    }
    const s = STOERUNGEN[+b.dataset.f], y = sim.carY;
    s.setup(sim);
    if (!eingebaut.includes(s)) eingebaut.push(s);
    if (sim.carY !== y) {
      sim.v = 0;
      sim.carDoor[sideOf(sim.atFloor()) === "A" ? "B" : "A"] = 0;
      if (player.onCar) player.place(player.pos.x, player.pos.y + sim.carY - y, player.pos.z, player.yaw);
    }
    closePanel();
    toast(`Eingebaut: ${s.id} ${s.titel}`);
  });
  $("neu").onclick = () => newLevel(FREI, false);
  $("x").onclick = closePanel;
}
$("fehler").onclick = () => fehlerMenu();
function renderPruef(dt) {
  const el = $("pruef");
  el.classList.toggle("hidden", innerHeight < 500 && !$("spur3d").classList.contains("hidden"));
  if ((fortT -= dt) > 0) return;
  fortT = 0.25;
  if (frei()) {
    const html2 = `<b>Freies Spiel</b><ul>${eingebaut.length ? eingebaut.map((s) => `<li class="${s.behoben(sim) ? "ok" : ""}">${s.id} ${s.titel}</li>`).join("") : "<li>Kein Fehler eingebaut</li>"}</ul>`;
    if (html2 !== fortHtml) el.innerHTML = fortHtml = html2;
    return;
  }
  const r = protokoll(sim, stoerung, { gesichert, zeit: (performance.now() - start) / 1e3 }), nS = (ablauf == null ? void 0 : ablauf.p.schritte.length) ?? 0;
  const li = (cls, text2, hilfe) => `<li class="${cls}">${text2}${hilfe ? `<br><small>${hilfe}</small>` : ""}</li>`;
  const schritte = ablauf ? `<ol>${ablauf.p.schritte.map((sch2, i) => li(i < ablauf.aktuell ? "ok" : i === ablauf.aktuell ? "jetzt" : "", sch2.text, i === ablauf.aktuell ? sch2.hilfe : "")).join("")}</ol>` : "";
  const rest = r.punkte.filter((_, i) => !ablauf || i > 0 && (i < 2 || i >= 2 + nS)).map((p) => li(p.ok ? "ok" : p.ok === false && p.endgueltig ? "no" : "", p.text)).join("");
  const html = `<b>${ablauf ? `${stoerung.id} ${stoerung.titel}` : "Fortschritt"}</b>${schritte}<ul>${rest}</ul>`;
  if (html !== fortHtml) el.innerHTML = fortHtml = html;
  if (ablauf && ablauf.aktuell !== ablaufN) {
    if (ablaufN >= 0 && ablauf.aktuell > 0) toast(`Schritt ${ablauf.aktuell} erledigt ✔`);
    ablaufN = ablauf.aktuell;
  }
  if (state !== "play" || r.punkte.some((p) => p.ok === false && !p.endgueltig)) {
    fertigT = 0;
    return;
  }
  if (fertigT === 0) toast("Alle Aufgaben erledigt ✔ Gleich kommt dein Ergebnis.");
  if ((fertigT += 0.25) > 2.5) finish();
}
let pausiert = false, pauseAt = 0;
function pause() {
  if (state !== "play") return;
  if (player.free) return erstF();
  pausiert = true;
  pauseAt = performance.now();
  menu();
}
$("exit").onclick = () => pause();
function weiter() {
  pausiert = false;
  start += performance.now() - pauseAt;
  $("panel").classList.add("hidden");
  $("hud").classList.remove("hidden");
  state = "play";
  phoneFullscreen();
  lock();
}
let laedt = false;
const frame = () => new Promise((r) => renderer.xr.isPresenting ? setTimeout(r, 20) : requestAnimationFrame(r));
async function newLevel(st, isBlind, ab2 = null) {
  if (laedt) return;
  laedt = true;
  $("laden").classList.remove("hidden");
  phoneFullscreen();
  await frame();
  await frame();
  try {
    aufbauen(st, isBlind, ab2);
    await renderer.compileAsync(world.scene, camera);
    await frame();
  } finally {
    $("laden").classList.add("hidden");
    laedt = false;
  }
}
function aufbauen(st, isBlind, ab2) {
  ablauf = ab2;
  ablaufN = -1;
  pausiert = false;
  fortHtml = "";
  fortT = fertigT = 0;
  stoerung = st;
  blind = isBlind;
  glasses = false;
  tool = 0;
  eingebaut = [];
  $("fehler").classList.toggle("hidden", st !== FREI);
  sim = new Sim();
  st.setup(sim);
  if (world) {
    if (koerper) world.scene.remove(koerper.body);
    world.scene.remove(vr.rig);
    world.scene.traverse((o) => {
      var _a3, _b2;
      const m = o;
      (_a3 = m.geometry) == null ? void 0 : _a3.dispose();
      (_b2 = o.dispose) == null ? void 0 : _b2.call(o);
      for (const mat of [].concat(m.material ?? [])) {
        for (const v of Object.values(mat)) if (v instanceof THREE.Texture && v !== envMap) v.dispose();
        mat.dispose();
      }
    });
  }
  world = new World(sim, actions);
  raeumeInit(world.scene, sim.carY);
  world.scene.add(vr.rig);
  world.klemmeUse = klemmePanel;
  inHand = null;
  auswerten(world, sim);
  stromweg == null ? void 0 : stromweg.aus();
  stromweg = new Stromweg3D(world, $("spur3d"));
  world.scene.environment = envMap;
  world.scene.environmentIntensity = 0.35;
  sim.doorBlocked = (k2) => doorBlocked(k2);
  player = player ?? new Player(camera, world);
  player.world = world;
  player.free = false;
  player.soll = player.haltung = 0;
  $("freecam").classList.add("hidden");
  koerper ?? (koerper = new Koerper(player, envMap));
  world.scene.add(koerper.body);
  koerper.body.visible = true;
  sterben = null;
  document.body.classList.remove("tot");
  schattenInit(world.scene, vr.an ? 0 : einst.schatten, koerper.body);
  player.place(0.6, floorY(5), SZ + WALL + 2.2, 0);
  start = performance.now();
  gesichert = null;
  zone = "";
  pendingBridge = null;
  bridgeVis = [];
  glowHit = null;
  glows = [];
  tenantServed = false;
  tenantT = 0;
  randomT = 40;
  $("auftrag").innerHTML = st === FREI ? `<b>Freies Spiel</b><br>${st.kunde}` : ab2 ? `<b>Prüfung ${st.id}: ${st.titel}</b><br>${st.kunde}<br><small>Schaltschrank: Flur Etage 05 (Seite A), neben der Schachttür. Arbeitsbericht neben dem Schrank.</small>` : `<b>Auftrag ${blind ? "(Blind-Modus)" : st.id}</b><br>Kunde: ${st.kunde}<br><small>Schaltschrank: Flur Etage 05 (Seite A), neben der Schachttür. Arbeitsbericht neben dem Schrank.</small>`;
  $("hud").classList.remove("hidden");
  state = "play";
  $("panel").classList.add("hidden");
  renderTools();
  setGlasses(false);
  stickLos();
  schweig();
  zoom = false;
  phoneFullscreen();
  lock();
}
const inShaft = () => player.pos.x > SX0 && player.pos.x < SX1 && Math.abs(player.pos.z) < SZ;
const inPit = () => inShaft() && player.pos.y < floorY(0) - 0.3;
function doorBlocked(k2) {
  const sgn = sideOf(k2) === "A" ? 1 : -1, p = player.pos;
  return Math.abs(p.y - floorY(k2)) < 1 && Math.abs(p.x - CX) < 0.6 && p.z * sgn > 0.55 && p.z * sgn < SZ + WALL + 0.3;
}
for (const ev of ["keydown", "pointerdown"]) addEventListener(ev, () => start$1(), { capture: true });
addEventListener("keydown", (e) => {
  if (state === "panel" && document.getElementById("ocv") && (e.code === "ArrowLeft" || e.code === "ArrowRight")) {
    blaettern(e.code === "ArrowRight" ? 1 : -1);
    return;
  }
  if (!e.repeat && state === "panel" && (e.code === "Escape" || e.code === "KeyE")) {
    closePanel();
    return;
  }
  if (!e.repeat && state === "fst" && (e.code === "Escape" || e.code === "KeyE")) {
    closeFst();
    return;
  }
  if (state !== "play") return;
  if (e.code === "Escape" && !e.repeat && !document.pointerLockElement) return pause();
  if (e.ctrlKey || e.code === "Space") e.preventDefault();
  if (e.repeat) return;
  if (e.code === "KeyF") {
    player.toggleFree();
    $("freecam").classList.toggle("hidden", !player.free);
    return;
  }
  if (e.code.startsWith("Digit")) {
    const n = +e.code.slice(5) - 1;
    if (n >= 0 && n < TOOLS.length) selectTool(n);
  }
  if (e.code === "KeyB") setGlasses(!glasses);
  if (e.code === "KeyH" && frei()) fehlerMenu();
  if (e.code === "KeyG") {
    lampeAn = !lampeAn;
    klick(0.5);
  }
  if (e.code === "KeyM") toast(umschalten$1() ? "Ton aus (M)" : "Ton an (M)");
  if (e.code === "KeyQ") klemmeTaste(true);
  if (e.code === "KeyI") klemmeTaste(false);
  if (!player.free && (e.code === "ControlLeft" || e.code === "ControlRight")) hockeWartet = true;
  if (!player.free && e.code === "KeyC") player.soll = player.soll === 2 ? 0 : 2;
  if (e.code === "KeyE") useHand(true);
});
addEventListener("beforeunload", (e) => {
  if (state !== "menu") e.preventDefault();
});
function handLos() {
  const h = holding;
  holding = null;
  h == null ? void 0 : h.hold(false);
}
function loslassen() {
  handLos();
  strgLos();
}
addEventListener("blur", loslassen);
addEventListener("keyup", (e) => {
  if (e.code === "KeyE") handLos();
});
let hockeWartet = false;
addEventListener("keyup", (e) => {
  if (e.code !== "ControlLeft" && e.code !== "ControlRight") return;
  if (hockeWartet && state === "play" && !player.free && !strgWurdeBenutzt()) player.soll = player.soll === 1 ? 0 : 1;
  hockeWartet = false;
});
let zoom = false;
canvas.addEventListener("mousedown", (e) => {
  if (state !== "play") return;
  if (!document.pointerLockElement) {
    lock();
    return;
  }
  if (e.button === 2) zoom = true;
  if (e.button === 0) useTool();
});
addEventListener("mouseup", (e) => {
  if (e.button === 2) zoom = false;
  else handLos();
});
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
const isTouch = () => document.body.classList.contains("touch");
document.body.classList.toggle("touch", matchMedia("(pointer: coarse)").matches);
addEventListener("touchstart", () => document.body.classList.add("touch"), { once: true, passive: true });
const tpad = $("tpad"), stickEl = $("stick"), knob = $("knob"), STICK_R = 55;
let stickId = -1, lookId = -1, sx = 0, sy = 0, lx = 0, ly = 0;
tpad.addEventListener("pointerdown", (e) => {
  if (state !== "play") return;
  e.preventDefault();
  try {
    tpad.setPointerCapture(e.pointerId);
  } catch {
  }
  if (e.clientX < innerWidth * 0.45 && stickId < 0) {
    stickId = e.pointerId;
    sx = e.clientX;
    sy = e.clientY;
    stickEl.style.left = `${sx}px`;
    stickEl.style.top = `${sy}px`;
    knob.style.transform = "";
    stickEl.classList.remove("hidden");
  } else if (lookId < 0) {
    lookId = e.pointerId;
    lx = e.clientX;
    ly = e.clientY;
  }
});
tpad.addEventListener("pointermove", (e) => {
  if (e.pointerId === stickId) {
    let dx = (e.clientX - sx) / STICK_R, dy = (e.clientY - sy) / STICK_R;
    const l = Math.hypot(dx, dy);
    if (l > 1) {
      dx /= l;
      dy /= l;
    }
    knob.style.transform = `translate(${dx * STICK_R}px, ${dy * STICK_R}px)`;
    if (l < 0.15) player.stick.set(0, 0);
    else player.stick.set(dx, -dy);
  } else if (e.pointerId === lookId) {
    player.look(e.clientX - lx, e.clientY - ly, 6e-3);
    lx = e.clientX;
    ly = e.clientY;
  }
});
const padEnd = (e) => {
  if (e.pointerId === stickId) {
    stickId = -1;
    player.stick.set(0, 0);
    stickEl.classList.add("hidden");
  }
  if (e.pointerId === lookId) lookId = -1;
};
tpad.addEventListener("pointerup", padEnd);
tpad.addEventListener("pointercancel", padEnd);
function stickLos() {
  stickId = lookId = -1;
  stickEl.classList.add("hidden");
  player == null ? void 0 : player.stick.set(0, 0);
  player == null ? void 0 : player.keys.clear();
}
const tbtn = (t2) => document.querySelector(`#tbtns [data-t="${t2}"]`);
$("tbtns").addEventListener("pointerdown", (e) => {
  const b = e.target.closest("button");
  if (!b || state !== "play") return;
  e.preventDefault();
  try {
    b.setPointerCapture(e.pointerId);
  } catch {
  }
  b.classList.add("down");
  switch (b.dataset.t) {
    case "tool":
      useTool();
      break;
    // wie Linksklick
    case "use":
      useHand(true);
      break;
    // wie E (Taster: halten)
    case "zoom":
      zoom = !zoom;
      break;
    // am Handy umschalten statt halten
    case "crouch":
      if (player.free) player.keys.add("ControlLeft");
      else player.soll = (player.soll + 1) % 3;
      break;
    // stehen → hocken → liegen; FreeCam: runter
    case "jump":
      player.keys.add("Space");
      break;
    case "glasses":
      setGlasses(!glasses);
      break;
    case "lampe":
      lampeAn = !lampeAn;
      break;
  }
});
const btnUp = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  b.classList.remove("down");
  if (b.dataset.t === "jump") player.keys.delete("Space");
  if (b.dataset.t === "crouch") player.keys.delete("ControlLeft");
  if (b.dataset.t === "tool" || b.dataset.t === "use") handLos();
};
$("tbtns").addEventListener("pointerup", btnUp);
$("tbtns").addEventListener("pointercancel", btnUp);
$("tools").addEventListener("pointerdown", (e) => {
  const s = e.target.closest("span");
  if (!s || state !== "play") return;
  e.preventDefault();
  selectTool([...$("tools").children].indexOf(s));
});
function phoneFullscreen() {
  var _a3, _b2, _c, _d2;
  if (!isTouch() || document.fullscreenElement) return;
  (_d2 = (_c = (_b2 = (_a3 = document.documentElement).requestFullscreen) == null ? void 0 : _b2.call(_a3)) == null ? void 0 : _c.then(() => {
    var _a4, _b3;
    return (_b3 = (_a4 = screen.orientation).lock) == null ? void 0 : _b3.call(_a4, "landscape");
  })) == null ? void 0 : _d2.catch(() => {
  });
}
function vrTasten() {
  if (state !== "play") return;
  if (vr.gedrueckt("right", 0)) useTool();
  if (vr.gedrueckt("right", 1) && !vr.inHand("right")) useHand(true);
  if (vr.los("right", 0) || vr.los("right", 1)) handLos();
  if (vr.gedrueckt("right", 4)) selectTool(tool === 1 ? 0 : 1);
  if (vr.gedrueckt("right", 5)) selectTool(tool === 2 ? 0 : 2);
  if (vr.gedrueckt("left", 5)) selectTool(tool === 6 ? 7 : tool === 7 ? 0 : 6);
  if (vr.gedrueckt("left", 4)) {
    if (!glasses) {
      setGlasses(true);
      if (glasses) selectTool(4);
    } else if (tool === 4) selectTool(5);
    else setGlasses(false);
  }
  if (vr.gedrueckt("left", 3) && frei()) fehlerMenu();
  const a = vr.inHand("right") === "dreikant" || vr.inHand("left") === "dreikant" ? aim("dreikant", 0.1) : null, tuer = a == null ? void 0 : a.hit.door;
  if (tuer !== void 0 && tuer !== dreiTuer && sim.doors[tuer].open < 0.5) {
    const t2 = tool;
    tool = 3;
    useTool(a);
    tool = t2;
  }
  dreiTuer = tuer;
}
let dreiTuer;
void VR.moeglich().then((ok) => $("vrbtn").classList.toggle("hidden", !ok));
$("vrbtn").onclick = () => vr.start().catch((e) => toast(`VR startet nicht: ${e.message}`));
renderer.xr.addEventListener("sessionstart", () => {
  if (world && koerper) schattenInit(world.scene, 0, koerper.body);
});
renderer.xr.addEventListener("sessionend", () => {
  loslassen();
  if (world && koerper) schattenInit(world.scene, einst.schatten, koerper.body);
});
for (const i of [0, 1]) renderer.xr.getController(i).addEventListener("disconnected", loslassen);
function selectTool(n) {
  if (GLASS_TOOLS.includes(n) && !glasses) return toast(blind ? "Brille ist im Blind-Modus gesperrt." : "Dafür zuerst die Brille aufsetzen (B).");
  tool = n;
  renderTools();
}
function setGlasses(on) {
  if (on && blind) {
    toast("Techniker-Brille ist im Blind-Modus gesperrt.");
    return;
  }
  glasses = on;
  world.brille = on;
  if (!on) stromweg == null ? void 0 : stromweg.aus();
  if (!on && GLASS_TOOLS.includes(tool)) tool = 0;
  $("glasses").classList.toggle("on", on);
  renderTools();
}
function renderTools() {
  glow(null);
  $("tools").innerHTML = TOOLS.map((_, i) => `<span class="${i === tool ? "sel" : ""} ${GLASS_TOOLS.includes(i) && !glasses ? "off" : ""}"><b>${i + 1}</b> ${toolName(i)}</span>`).join("");
  tbtn("tool").textContent = toolName(tool);
  world.stopperZeigen = tool === 6;
  tbtn("glasses").classList.toggle("on", glasses);
}
const ray = new THREE.Raycaster();
const meshRay = THREE.Mesh.prototype.raycast;
THREE.Mesh.prototype.raycast = function(r, i) {
  if (r !== ray || !this.userData.noHit) meshRay.call(this, r, i);
};
let zielD = 0, zielOk = false;
function aim(hand2 = "right", weit = player.free ? 30 : 2.2) {
  if (!vr.an) ray.setFromCamera(new THREE.Vector2(0, 0), camera);
  else if (!vr.strahl(ray.ray, hand2)) return null;
  ray.far = zielD = weit;
  zielOk = false;
  for (const i of ray.intersectObjects(world.scene.children, true)) {
    if (i.object.userData.noHit) continue;
    const h = i.object.userData.hit;
    zielD = i.distance;
    zielOk = !!h;
    return h ? { hit: h, obj: i.object } : null;
  }
  return null;
}
function useHand(fromKey) {
  const a = aim();
  koerper == null ? void 0 : koerper.stoss(a ? gesteFuer(a.hit) : "druck");
  if (!a) return;
  const h = a.hit;
  if (h.hold) {
    if (!strgUnten()) {
      h.hold(true);
      holding = h;
      klick();
    } else if (!strgHalten(h.hold, () => {
      h.hold(true);
      klick();
    }, () => h.hold(false))) toast("Mit Strg höchstens zwei Taster gleichzeitig.");
    return;
  }
  if (h.door !== void 0) return doorFromShaft(h.door);
  if (h.use) {
    h.use();
    klick();
    renderTools();
  } else if (fromKey && h.info) toast("Hier gibt es nichts zu bedienen.");
}
function stopperSetzen(a) {
  if (sim.stopperFrei() <= 0) return toast(`Alle ${Sim.STOPPER.anzahl} Türstopper stecken schon. Mit der Hand (E) einen abziehen.`);
  const p = a == null ? void 0 : a.hit.stopper;
  if (!p) return toast("Türstopper in die Nut der Schachttür stecken, wo es gelb leuchtet: an den offenen Türblättern hält er die Tür offen, an der Schließkante bleibt sie 5 cm offen. In Etage 00 passt einer von der Grube aus hinter das Türblatt.");
  sim.stopper[p.k].add(p.seite);
  klick(0.6);
  renderTools();
  toast(p.seite === "links" ? `Türstopper an den offenen Türblättern: Schachttür ${pad(p.k)} bleibt offen. Der Aufzug fährt nicht (Sperrmittel offen).` : p.seite === "rechts" ? `Türstopper an der Schließkante: Schachttür ${pad(p.k)} geht nur bis auf 5 cm zu. Der Aufzug fährt nicht (Sperrmittel offen).` : `Türstopper hinter dem Türblatt: Schachttür ${pad(p.k)} geht jetzt auch mit dem Dreikant nicht mehr auf, bis du ihn abziehst.`);
}
const zuText = (k2) => sim.stopper[k2].has("mitte") ? `Schachttür ${pad(k2)} geht nicht auf: Hinter dem Türblatt steckt ein Türstopper. Erst abziehen.` : `Schachttür ${pad(k2)} ${Sim.ANTRIEB_HAELT}`;
function aufkleben(a) {
  const k2 = a == null ? void 0 : a.hit.ruf;
  if (k2 === void 0) return toast("Den Aufkleber auf den Außenruf-Taster einer Etage kleben.");
  if (sim.aufkleber[k2]) return toast("Der Aufkleber klebt schon an allen Etagen. Mit der Hand (E) abziehen.");
  sim.aufkleber.fill(true);
  klick(0.4);
  renderTools();
  toast("Aufkleber „Aufzug außer Betrieb“ klebt jetzt an allen Etagen: Niemand ruft den Aufzug mehr.");
}
function doorFromShaft(k2) {
  if (!inShaft()) return toast("Von außen nur mit dem Dreikantschlüssel (Werkzeug 4).");
  const d = sim.doors[k2];
  if (d.open < 0.5) return toast(sim.dreikant(k2) ? `Schachttür ${pad(k2)} von innen entriegelt.` : zuText(k2));
  const dy = floorY(k2) - player.pos.y;
  if (dy > -0.5 && dy < 1.4) {
    const sgn = sideOf(k2) === "A" ? 1 : -1;
    player.bewege(CX, floorY(k2), sgn * (SZ + WALL + 0.6), sgn > 0 ? Math.PI : 0);
  } else toast("Zu weit weg, um hinauszusteigen.");
}
function useTool(a = aim()) {
  if (tool) koerper == null ? void 0 : koerper.stoss(tool === 3 && (a == null ? void 0 : a.hit.door) !== void 0 ? "dreh" : tool === 2 || tool === 6 || tool === 7 ? "greif" : "druck");
  switch (tool) {
    case 0:
      return useHand(false);
    case 1:
      return;
    // Multimeter misst laufend
    case 2:
      return bridgeClick(a);
    case 4:
      return stromwegClick(a);
    case 6:
      return stopperSetzen(a);
    case 7:
      return aufkleben(a);
    case 3:
      if ((a == null ? void 0 : a.hit.door) === void 0) return toast("Den Dreikant an das Dreikantloch einer Schachttür halten.");
      if (inShaft()) return doorFromShaft(a.hit.door);
      if (!sim.dreikant(a.hit.door)) return toast(zuText(a.hit.door));
      return toast(sim.handKabine === a.hit.door ? `Schachttür ${pad(a.hit.door)} entriegelt: Schacht- und Kabinentür gehen zusammen auf.` : `Schachttür ${pad(a.hit.door)} entriegelt. Sie schließt von selbst, wenn du sie loslässt!`);
  }
}
function stromwegClick(a) {
  const war = stromweg.an;
  stromweg.zeigt(ray.ray, zielD, a);
  if (stromweg.halte()) return;
  if (war) return toast("Stromweg aus.");
  toast("Auf eine Ader zielen, oder auf ein Gerät, eine Klemme oder einen Schalter aus dem Schaltplan.");
}
function klemmePanel(k2) {
  var _a3, _b2;
  const kn = (x) => {
    const t2 = klemme$1(x);
    return t2 ? kName(t2.l, t2.k.nr) : `-${x}`;
  };
  const kopf = `<h1>${kn(k2)}</h1><p>${((_a3 = klemme$1(k2)) == null ? void 0 : _a3.k.was) ?? ""}</p>`;
  const zu = (x) => x === "raus" ? "nach draußen (Schacht/Fahrkorb)" : x === "HV" ? "zur Hausverteilung" : x === "A1000" ? "zur USV" : x === "A1" ? "zur FST" : `zu ${kn(x)}`;
  const dot = (c) => c < 0 ? "linear-gradient(90deg,#3a9a3a 50%,#f0d01e 50%)" : `#${c.toString(16).padStart(6, "0")}`;
  const text2 = (d, e) => {
    const x = wo(d, e), heim = e === "a" ? d.a : d.b, ziel = zu(wo(d, e === "a" ? "b" : "a").an);
    const was = d.art === "kamm" ? `Steckbrücke ${ziel}` : d.art === "bruecke" ? `Drahtbrücke ${ziel}` : d.art === "feld" ? `Feldader ${ziel}` : `Ader ${ziel}`;
    return `<i style="background:${dot(d.c)}"></i><span><b>${was}</b> – ${d.netz ? NETZE.get(d.netz).name : "Meldeleitung"}${x.steckt ? "" : ' <span class="no">(abgezogen)</span>'}${x.an !== heim ? ` <span class="no">(umgesteckt, gehört an -${heim})</span>` : ""}</span>`;
  };
  const tun = (d, e, an, steckt) => {
    closePanel();
    koerper == null ? void 0 : koerper.stoss("schraub");
    toast(aendern(world, sim, d, e, { an, steckt }));
  };
  if (inHand) {
    const h = inHand;
    if (h.d.art === "kamm" && !((_b2 = klemme$1(k2)) == null ? void 0 : _b2.l.kamm)) return toast("Die Steckbrücke passt nur in eine Leiste mit Brückenschacht (-X40).");
    panel(`${kopf}<p>In der Hand:</p><div class="wahl"><button id="ja">${text2(h.d, h.e)}</button></div><button id="hier">Hier anklemmen</button> <button id="x">Abbrechen (Ader hängen lassen)</button>`);
    $("hier").onclick = $("ja").onclick = () => {
      inHand = null;
      tun(h.d, h.e, k2, true);
    };
    $("x").onclick = () => {
      inHand = null;
      closePanel();
    };
    return;
  }
  const es2 = anKlemme(world, k2);
  if (!es2.length) return toast(`-${k2}: hier steckt keine Ader.`);
  const knopf = [];
  for (const { d, e } of es2) {
    const x = wo(d, e), an = d.art === "kamm" ? wo(d, "a").an : x.an;
    if (x.steckt) knopf.push([`${d.art === "kamm" ? "Ziehen" : "Abziehen"}: ${text2(d, e)}`, () => tun(d, e, an, false)]);
    else {
      knopf.push([`Wieder anklemmen: ${text2(d, e)}`, () => tun(d, e, an, true)]);
      knopf.push([`Umstecken: ${text2(d, e)}`, () => {
        inHand = { d, e };
        closePanel();
        toast("Ader in der Hand. Jetzt mit der Hand an die Klemme, an die sie soll.");
      }]);
    }
  }
  panel(`${kopf}<p>Welche Ader? Abgezogene Adern bleiben vor der Klemme hängen, bis du sie wieder anklemmst.</p><div class="wahl">${knopf.map(([t2], i) => `<button data-k="${i}">${t2}</button>`).join("")}</div><button id="x">Schließen</button>`);
  $("x").onclick = closePanel;
  document.querySelectorAll("[data-k]").forEach((b) => b.onclick = knopf[+b.dataset.k][1]);
}
function klemmeTaste(ab2) {
  var _a3, _b2;
  const k2 = (_a3 = aim()) == null ? void 0 : _a3.hit.klemme;
  if (!k2) return toast(ab2 ? "Q: Fadenkreuz auf eine Reihenklemme richten." : "I: Fadenkreuz auf eine Reihenklemme richten.");
  const es2 = anKlemme(world, k2), los = es2.find(({ d, e }) => !wo(d, e).steckt);
  const tun = (d, e, an, steckt) => {
    klick();
    koerper == null ? void 0 : koerper.stoss("schraub");
    toast(aendern(world, sim, d, e, { an, steckt }));
  };
  const platz = (d, e) => d.art === "kamm" ? wo(d, "a").an : wo(d, e).an;
  if (ab2) {
    const steckt = es2.filter(({ d, e }) => wo(d, e).steckt), fest = steckt.find(({ d, e }) => wo(d, e).an !== (e === "a" ? d.a : d.b)) ?? steckt[0];
    if (fest) {
      inHand = fest;
      return tun(fest.d, fest.e, platz(fest.d, fest.e), false);
    }
    if (!los) return toast(`-${k2}: hier steckt keine Ader.`);
    inHand = los;
    return toast("Ader in der Hand. Fadenkreuz auf die Zielklemme und I drücken.");
  }
  if (inHand) {
    const h = inHand;
    if (h.d.art === "kamm" && !((_b2 = klemme$1(k2)) == null ? void 0 : _b2.l.kamm)) return toast("Die Steckbrücke passt nur in eine Leiste mit Brückenschacht (-X40).");
    inHand = null;
    return tun(h.d, h.e, k2, true);
  }
  if (!los) return toast(`-${k2}: hier ist keine Ader abgezogen.`);
  tun(los.d, los.e, platz(los.d, los.e), true);
}
function bridgeClick(a) {
  if ((a == null ? void 0 : a.hit.point) === void 0) return toast("Brückenkabel nur an Messklemmen anklemmen.");
  const p = a.hit.point;
  const i = sim.bridges.findIndex((b) => b.includes(p));
  if (!pendingBridge && i >= 0) {
    sim.bridges.splice(i, 1);
    world.scene.remove(bridgeVis[i]);
    bridgeVis.splice(i, 1);
    return toast("Brücke entfernt.");
  }
  if (!pendingBridge) {
    pendingBridge = { p, obj: a.obj };
    return toast(`Brücke: erstes Ende an ${sim.pointName(p)}. Jetzt zweite Klemme anklicken.`);
  }
  if (pendingBridge.p === p) {
    pendingBridge = null;
    return toast("Brücke abgebrochen.");
  }
  sim.bridges.push([pendingBridge.p, p]);
  const A = new THREE.Vector3(), B2 = new THREE.Vector3();
  pendingBridge.obj.getWorldPosition(A);
  a.obj.getWorldPosition(B2);
  const mid = A.clone().add(B2).multiplyScalar(0.5);
  mid.z += 0.08;
  mid.y -= 0.05;
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A, mid, B2), 20, 3e-3, 6),
    new THREE.MeshStandardMaterial({ color: 16746496, emissive: 3346688 })
  );
  world.scene.add(tube);
  bridgeVis.push(tube);
  toast(`Brücke gesetzt: ${sim.pointName(pendingBridge.p)} ↔ ${sim.pointName(p)}. Nicht vergessen, sie wieder zu entfernen!`);
  pendingBridge = null;
}
let toastT = 0;
function toast(t2) {
  $("toast").textContent = t2;
  $("toast").classList.add("on");
  toastT = 3.5;
}
const pad = (k2) => String(k2).padStart(2, "0");
const GELB = new THREE.Color(16765500), _gelb = new THREE.Color();
let glowHit = null, glows = [];
function canUse(h) {
  switch (tool) {
    case 0:
      return !!(h.use || h.hold || h.door !== void 0);
    case 1:
    case 2:
      return h.point !== void 0;
    case 3:
      return h.door !== void 0;
    case 4:
      return h.point !== void 0 || !!h.info;
    default:
      return !!h.info;
  }
}
function glow(a) {
  const h = a && canUse(a.hit) ? a.hit : null;
  if (h !== glowHit) {
    for (const [m, alt, neu] of glows) {
      if (m.material === neu) m.material = alt;
      neu.dispose();
    }
    glows = [];
    glowHit = h;
    if (a && h) {
      world.scene.traverse((o) => {
        const m = o, alt = m.material;
        if (!m.isMesh || m.userData.hit !== h || Array.isArray(alt) || !alt.emissive) return;
        const neu = alt.clone();
        neu.onBeforeCompile = alt.onBeforeCompile;
        neu.customProgramCacheKey = alt.customProgramCacheKey;
        m.material = neu;
        glows.push([m, alt, neu]);
      });
    }
  }
  const k2 = 0.1 + 0.04 * Math.sin(performance.now() / 1e3 * 6);
  for (const [, alt, neu] of glows) {
    neu.emissiveIntensity = 1;
    neu.emissive.copy(alt.emissive).multiplyScalar(alt.emissiveIntensity).add(_gelb.copy(GELB).multiplyScalar(k2));
  }
}
function hud(dt) {
  var _a3;
  if ((toastT -= dt) <= 0) $("toast").classList.remove("on");
  const a = state === "play" ? aim() : null;
  if (state === "play") {
    if (glasses && tool === 4) stromweg.zeigt(ray.ray, zielD, a);
    else stromweg.zeigt(null);
  }
  $("hover").textContent = (a ? a.hit.label : "") + (inHand ? "  ·  Ader in der Hand: Hand oder I an der Zielklemme" : "");
  if (isTouch()) {
    tbtn("zoom").classList.toggle("on", zoom);
    tbtn("crouch").classList.toggle("on", player.soll > 0);
    tbtn("lampe").classList.toggle("on", lampeAn);
  }
  const meter = $("meter");
  meter.classList.toggle("hidden", tool !== 1);
  if (tool === 1) {
    const p = a == null ? void 0 : a.hit.point;
    const v = meterV = p === void 0 ? "-.--" : sim.live()[p] && !world.schrank.tot.has(a.hit.klemme ?? "") ? (229 + Math.random() * 2).toFixed(0) : "0.00";
    meter.innerHTML = `<b>Multimeter V~</b><div class="lcd">${v} V</div><div class="sub">${p === void 0 ? "Prüfspitze an eine Messklemme halten (COM an -X23.19 N)." : `${((_a3 = a.hit.label.match(/(?:-A1 )?-?X[\w.]+/)) == null ? void 0 : _a3[0]) ?? ""}: ${sim.pointName(p)} gegen N`}</div>`;
  }
  const card = $("card"), info = tool === 5 && (a == null ? void 0 : a.hit.info) ? a.hit.info() : null;
  card.classList.toggle("hidden", !info);
  if (info) card.innerHTML = `<h3>${info.titel}</h3><b>Zustand:</b> ${info.zustand}<br>${info.spannung ? `<b>Spannung:</b> ${info.spannung}<br>` : ""}<b>Wofür:</b> ${info.zweck}${info.blatt ? `<br><b>Schaltplan:</b> ${info.blatt}` : ""}`;
  const showFlow = tool === 4 && !!a && (a.hit.point !== void 0 || !!a.hit.info);
  $("flow").classList.toggle("hidden", !showFlow);
  if (showFlow) drawFlow();
  if (showFlow) {
    glow(a);
    colorTerminals(true);
  } else {
    colorTerminals(false);
    glow(a);
  }
  const sec = (performance.now() - start) / 1e3;
  $("auftrag").dataset.t = String(sec);
}
function drawFlow() {
  const L = sim.live(), L0 = sim.live(false), n = sim.chain.length;
  const html = [`<span class="g ${L[0] ? "on" : "bad"}">L1a ${L[0] ? "230 V" : "AUS"}</span>`];
  let broke = false;
  sim.chain.forEach((g, i) => {
    const out = L[i + 1], bridged = out && !L0[i + 1];
    const cls = bridged ? "br" : out ? "on" : !broke && L[i] ? "bad" : "off";
    if (cls === "bad") broke = true;
    html.push(`<span class="ar ${L[i] ? "" : "off"}">➜</span><span class="g ${cls}" title="${g.name}">${g.bmk}${cls === "bad" ? " ✖ Unterbrechung" : cls === "br" ? " (Brücke)" : ""}${g.led ? `<br><small>${g.led}</small>` : ""}</span>`);
  });
  html.push(`<span class="ar ${L[n] ? "" : "off"}">➜</span><span class="g ${L[n] ? "on" : "off"}">K14 SK ZU</span>`);
  $("flow").innerHTML = html.join("");
}
function colorTerminals(on) {
  const L = sim.live(), L0 = sim.live(false), t2 = performance.now() / 1e3;
  const paint = (m, p) => {
    const mat = m.material;
    if (!on) {
      mat.emissive.setHex(0);
      return;
    }
    const bad = !L[p] && p > 0 && L[p - 1];
    mat.emissive.setHex(L[p] ? L0[p] ? 1140241 : 8930304 : bad && Math.sin(t2 * 10) > 0 ? 8912896 : 1118481);
  };
  for (const [m, p] of world.messKlemmen) paint(m, p);
  const i = sim.idx("S77");
  paint(world.pitTerminals[0], i);
  paint(world.pitTerminals[1], i + 1);
  for (const [bmk, obj] of Object.entries(world.gliedObj)) {
    const k2 = sim.idx(bmk), m = obj.material;
    m.emissive.setHex(on && !L[k2 + 1] && L[k2] && Math.sin(t2 * 10) > 0 ? 11141120 : 0);
  }
}
function panel(html) {
  loslassen();
  state = "panel";
  document.exitPointerLock();
  $("panel").innerHTML = `<div class="box">${html}</div>`;
  $("panel").classList.remove("hidden");
}
function closePanel() {
  $("panel").classList.add("hidden");
  if (state === "panel") {
    state = "play";
    lock();
  }
}
const fstc = $("fstc"), fctx = fstc.getContext("2d");
let fstHover = null;
const fingers = /* @__PURE__ */ new Map();
function showFst() {
  loslassen();
  state = "fst";
  document.exitPointerLock();
  $("fstfull").classList.remove("hidden");
  fitFst();
}
function closeFst() {
  world.fst.releaseAll();
  fingers.clear();
  $("fstfull").classList.add("hidden");
  if (state === "fst") {
    state = "play";
    lock();
  }
}
function fitFst() {
  const side = innerWidth > 900 ? 400 : 20;
  const h = Math.min(innerHeight * 0.92, (innerWidth - side) * FH / FW), w = h * FW / FH, dpr = Math.min(devicePixelRatio, 2);
  fstc.style.width = `${w}px`;
  fstc.style.height = `${h}px`;
  fstc.width = Math.round(w * dpr);
  fstc.height = Math.round(h * dpr);
}
addEventListener("resize", () => {
  if (state === "fst") fitFst();
});
const fstKey = (e) => {
  const r = fstc.getBoundingClientRect();
  return keyAt((e.clientX - r.left) / r.width * FW, (e.clientY - r.top) / r.height * FH);
};
fstc.addEventListener("pointerdown", (e) => {
  const k2 = fstKey(e), f2 = world.fst;
  if (!k2 || state !== "fst" || e.button !== 0) return;
  e.preventDefault();
  if (e.ctrlKey) {
    if (!strgTaste(f2, k2)) toast("Mit Strg höchstens zwei Tasten gleichzeitig.");
    return;
  }
  if (f2.down.size && !fingers.size) f2.releaseAll();
  f2.press(k2);
  fingers.set(e.pointerId, k2);
  try {
    fstc.setPointerCapture(e.pointerId);
  } catch {
  }
});
const fstUp = (e) => {
  const k2 = fingers.get(e.pointerId);
  if (k2) {
    fingers.delete(e.pointerId);
    world.fst.release(k2);
  }
};
fstc.addEventListener("pointerup", fstUp);
fstc.addEventListener("pointercancel", fstUp);
$("fstclose").addEventListener("click", () => closeFst());
fstc.addEventListener("pointermove", (e) => {
  fstHover = fstKey(e);
  fstc.style.cursor = fstHover ? "pointer" : "default";
  $("fstkey").textContent = fstHover ? KEYS.find((b) => b.k === fstHover).hilfe : "";
});
fstc.addEventListener("pointerleave", () => {
  fstHover = null;
  $("fstkey").textContent = "";
});
addEventListener("blur", () => {
  zoom = false;
  if (state === "fst") {
    world.fst.releaseAll();
    fingers.clear();
  }
});
const blendeEl = document.body.appendChild(Object.assign(document.createElement("div"), { style: "position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .3s;z-index:50" }));
function blende(mitte) {
  blendeEl.style.opacity = "1";
  setTimeout(() => {
    mitte();
    blendeEl.style.opacity = "0";
  }, 320);
}
function showStairs(k2) {
  panel(`<h1>Treppenhaus</h1><p>Du bist auf ${pad(k2)}. Wohin?</p>${[...Array(N).keys()].reverse().map((f2) => `<button data-f="${f2}" ${f2 === k2 ? "disabled" : ""}>${pad(f2)} – Flur ${sideOf(f2)}</button>`).join("")}<button id="x">Abbrechen</button>`);
  $("x").onclick = closePanel;
  document.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => {
    const f2 = +b.dataset.f, sgn = sideOf(f2) === "A" ? 1 : -1;
    closePanel();
    blende(() => player.place(2.2, floorY(f2), sgn * 5.6, sgn > 0 ? 0 : Math.PI));
  });
}
function finish() {
  if (frei()) return toast("Im Freien Spiel gibt es keinen Prüfbericht. Für eine Bewertung im Menü eine Störung oder Prüfung wählen.");
  const zeit = (performance.now() - start) / 1e3;
  const r = protokoll(sim, stoerung, { gesichert, zeit });
  const mark = (ok) => ok === null ? '<span class="na">–</span>' : ok ? '<span class="ok">✔</span>' : '<span class="no">✘</span>';
  end(`<h1>Prüfprotokoll</h1><p>${stoerung.id} ${stoerung.titel}${blind ? " (Blind-Modus)" : ""}<br>Datum 10.12.26, ${clock(sim.t)}</p>
    <h2 class="${r.bestanden ? "ok" : "no"}">${r.bestanden ? "BESTANDEN" : "NICHT BESTANDEN"} – ${r.prozent} %</h2>
    ${r.ko ? `<p class="no">${sim.adernLos ? "Eine Ader ist noch abgezogen oder umgesteckt. So darf die Anlage nicht laufen" : "Eine Brücke ist noch drin. Damit ist der Sicherheitskreis außer Kraft"}, das Level ist nicht bestanden.</p>` : ""}
    <table>${r.punkte.map((p) => `<tr><td>${mark(p.ok)}</td><td>${p.text}${p.ko ? " <b>(K.-o.)</b>" : ""}${!p.ok && p.info ? `<br><small>${p.info}</small>` : ""}</td><td>${p.gewicht}</td></tr>`).join("")}</table>`);
}
let sterben = null;
const _tq = new THREE.Quaternion(), _te = new THREE.Euler();
function todKamera(dt) {
  const s = sterben;
  if (!s) return;
  s.t += dt;
  const ab2 = s.art === "strom" ? 0.7 : 0, dauer = s.art === "kipp" ? 1.1 : s.art === "strom" ? 0.8 : 0.45;
  const k2 = Math.min(1, Math.max(0, s.t - ab2) / dauer), e = k2 * k2;
  if (k2 >= 1 && !s.unten) {
    s.unten = true;
    if (s.art !== "quetsch") {
      aufprall(2.5);
      shake = 0.35;
    }
  }
  const fall = s.art === "quetsch" ? 0.3 : Math.max(0, s.pos.y - s.boden - 0.18);
  camera.position.copy(s.pos);
  camera.position.y -= e * fall;
  _te.set(e * (s.art === "sturz" ? 1.15 : s.art === "quetsch" ? -0.35 : 0.3), 0, e * s.seite * (s.art === "quetsch" ? 0.2 : 1.3));
  camera.quaternion.copy(s.quat).multiply(_tq.setFromEuler(_te));
  if (s.art === "strom" && s.t < ab2) shake = Math.max(shake, 0.5);
}
function death(titel, warum, art = "kipp") {
  if (state !== "play") return;
  loslassen();
  schweig();
  state = "end";
  tod(art);
  document.exitPointerLock();
  sterben = { art, t: 0, pos: camera.position.clone(), quat: camera.quaternion.clone(), boden: player.pos.y, seite: Math.random() < 0.5 ? -1 : 1, unten: false };
  shake = art === "sturz" || art === "quetsch" ? 1 : 0.3;
  $("hud").classList.add("hidden");
  document.body.classList.add("tot");
  $("tod").className = "an " + art;
  setTimeout(() => {
    $("fade").style.opacity = "1";
  }, 2300);
  setTimeout(() => {
    $("fade").style.opacity = "0";
    $("tod").className = "";
    end(`<div class="dead"><h1>Tödlicher Unfall</h1><h2>${titel}</h2><p>${warum}</p><p class="no">Level nicht bestanden.</p></div>`, true);
  }, 3200);
}
function end(html, nochmal = false) {
  loslassen();
  stickLos();
  pausiert = false;
  state = "end";
  document.exitPointerLock();
  $("panel").innerHTML = `<div class="box">${html}${nochmal ? '<button id="nochmal" class="weiter">↻ Nochmal versuchen</button>' : ""}<button id="m">Zum Menü</button></div>`;
  $("panel").classList.remove("hidden");
  $("hud").classList.add("hidden");
  $("m").onclick = menu;
  if (nochmal) $("nochmal").onclick = () => ablauf ? newPruefung(ablauf.p) : newLevel(stoerung, blind);
}
const seg = (k2, titel, w) => `<div class="seg"><span>${titel}</span>${w.map(([v, t2]) => `<button data-e="${k2}" data-v="${v}"${einst[k2] === v ? ' class="on"' : ""}>${t2}</button>`).join("")}</div>`;
function menu() {
  loslassen();
  stickLos();
  schweig();
  state = "menu";
  document.exitPointerLock();
  document.body.classList.remove("tot");
  $("hud").classList.add("hidden");
  const etagen = ["00", "01", "02", "03", "04", "05"].map((e) => `<i>${e}</i>`).join("");
  $("panel").innerHTML = `<div class="box menu">${pausiert ? `<div class="pause"><h2>⏸ Pause</h2><button id="weiter" class="weiter">▶ Weiter: ${blind ? "Blind-Modus" : `${stoerung.id} ${stoerung.titel}`}</button></div>` : ""}
    <header class="kopf"><div class="lift" aria-hidden="true"><div class="schacht"><div class="korb"></div></div><div class="anz"><div>${etagen}</div></div></div>
      <div><h1>Lift<span>Sim</span></h1><p>Aufzug-Service-Simulator · Seilaufzug 2:1 · maschinenraumlos · 6 Haltestellen · Durchlader</p></div></header>
    <div class="karten">
      <button id="freibtn"><b>🛗</b><strong>Freies Spiel</strong><small>Anlage läuft normal, Fehler selbst einbauen</small></button>
      <button id="blind"><b>🎲</b><strong>Blind-Modus</strong><small>Zufällige Störung, nur die Kundenmeldung</small></button>
      <button id="labbtn"><b>🗺️</b><strong>2D-Testmodus</strong><small>Ganze Anlage als Schema, Brille für jede Ader</small></button>
    </div>
    <h2>🔧 Störungen</h2><div class="liste">${STOERUNGEN.map((s, i) => `<button data-s="${i}"><em>${s.id}</em>${s.titel}<span class="sterne">${"★".repeat(s.sterne)}</span></button>`).join("")}
    <button disabled><em>…</em>S07–S09, S11–S22 folgen</button></div>
    <h2>📋 Prüfungen in 3D</h2><div class="liste">${PRUEFUNGEN.map((p, i) => `<button data-p="${i}"><em>${p.id}</em>${p.titel}</button>`).join("")}</div>
    <details><summary>⚙ Grafik-Einstellungen</summary><p><small>Schwacher Laptop oder ruckelt das Spiel? Schatten aus und Auflösung niedrig.</small></p>
    ${seg("schatten", "Schatten", [[0, "Aus"], [1, "1 Lampe"], [2, "2 Lampen"]])}${seg("aufl", "Auflösung", [[0.75, "Niedrig"], [1, "Normal"], [2, "Scharf"]])}</details>
    <details><summary>🎮 Steuerung</summary><p class="touch-only"><small><b>Handy (quer halten):</b> linker Daumen = laufen (der Joystick erscheint, wo du hintippst),
    rechts wischen = umsehen. Rechts unten: <b>Werkzeug</b> benutzen, <b>✋ E</b> bedienen (Taster gedrückt halten), Zoom, Ducken, Springen, Brille.
    Werkzeuge oben antippen. Am FST-Bedienteil zwei Finger gleichzeitig = Tastenkombination.</small></p>
    <p><small><b>VR-Brille (z. B. Quest 3, im Browser der Brille):</b> Level starten, dann oben „🥽 In VR spielen“. Stick nach vorn zeigt den Teleport-Bogen, loslassen = hinspringen.
    Stick zur Seite = um 45° drehen, echt bücken = hocken. Rechts: Abzug = Werkzeug, Griff = Hand (halten = Taster), A = Messgerät, B = Brücke. Links: X = Brille (Stromfluss, Scanner, ab), Y = Türstopper/Aufkleber, Stick drücken = Fehler einbauen (Freies Spiel).
    Am rechten Bein steckt der Dreikant, am linken die Lampe: hingreifen und Griff halten. Den Dreikant an eine Schachttür halten = entriegeln, die Lampe leuchtet, solange man sie hält.
    Fenster wie das FST-Bedienteil erscheinen als Tafel: mit dem Strahl zielen, Abzug = klicken (zwei Hände = Tastenkombination). Die Anzeige hängt am linken Controller. Zurück ins Menü: Meta-Taste, dann VR beenden.</small></p>
    <p class="pc-only"><small>WASD laufen, Maus umsehen, E benutzen (Taster: halten), Linksklick = Werkzeug.
    1 Hand, 2 Multimeter, 3 Brückenkabel, 4 Dreikantschlüssel, 5 Stromfluss-Tester, 6 Bauteil-Scanner (5+6 nur mit Brille, Taste B), 7 Türstopper (3 Stück, in die Nut der Schachttür, wo es gelb leuchtet: an den offenen Türblättern hält er sie offen, an der Schließkante 5 cm Spalt, in Etage 00 von der Grube aus hinter das Türblatt, dann geht sie nicht mehr auf), 8 Aufkleber „Aufzug außer Betrieb“ (an einen Außenruf kleben, dann klebt er an allen Etagen und niemand ruft mehr). Abziehen mit der Hand (E).
    Rechte Maustaste halten = genau hinsehen (Zoom). Was du mit dem Werkzeug in der Hand bedienen kannst, leuchtet gelb, wenn das Fadenkreuz darauf zeigt.
    Strg kurz drücken = hocken (bleibt), Strg halten und Taster anklicken = bleibt gedrückt (höchstens zwei), C am Boden liegen, Leertaste springen, G Taschenlampe, M Ton an/aus, Q Ader an der Klemme abziehen, I wieder anklemmen, F FreeCam (Leertaste hoch, Strg runter, Shift langsam). Achtung: Die Anlage verhält sich wie in echt.</small></p></details></div>`;
  const box2 = $("panel").querySelector(".box");
  [...box2.children, ...box2.querySelectorAll(".karten > *, .liste > *")].forEach((c, i) => c.style.setProperty("--i", String(i % 24)));
  box2.querySelectorAll("button, summary").forEach((el) => {
    el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && !el.disabled) hover();
    });
    el.addEventListener("click", () => el.dataset.e || el.tagName === "SUMMARY" ? klick(0.6) : wahl());
  });
  auf();
  $("panel").classList.remove("hidden");
  document.querySelectorAll("[data-s]").forEach((b) => b.onclick = () => newLevel(STOERUNGEN[+b.dataset.s], false));
  document.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => newPruefung(PRUEFUNGEN[+b.dataset.p]));
  $("freibtn").onclick = () => newLevel(FREI, false);
  document.querySelectorAll("[data-e]").forEach((b) => b.onclick = () => {
    setEinst(b.dataset.e, +b.dataset.v);
    b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  });
  $("blind").onclick = () => newLevel(STOERUNGEN[Math.floor(Math.random() * STOERUNGEN.length)], true);
  if (pausiert) $("weiter").onclick = weiter;
  $("labbtn").onclick = () => {
    state = "lab";
    $("panel").classList.add("hidden");
    startLab(menu);
  };
}
function dangers(landed) {
  const p = player.pos, carBottom = sim.carY - 0.45, head = p.y + player.eye() + 0.1;
  if (landed > 2.6) return death(
    "Absturz in den Schacht",
    `Du bist ${landed.toFixed(1)} m tief gestürzt. Eine Schachttür nie öffnen, ohne zu wissen, wo die Kabine steht. Vor dem Betreten erst prüfen, dann sichern.`,
    "sturz"
  );
  const underCar = Math.abs(p.x - CX) < 0.7 && Math.abs(p.z) < 0.85;
  if (inShaft() && !player.onCar && underCar && p.y < sim.carY - 0.05 && carBottom < head)
    return death(
      "Von der Kabine erdrückt",
      inPit() ? "Die Kabine ist in die Grube gefahren, während du unten warst. S77 wurde entriegelt, ohne die Anlage vorher zu sichern (Hauptschalter AUS oder Schachttür offen halten). Ein wartender Fahrgast hat gerufen." : "Du warst unter der Kabine im Schacht, als sie gefahren ist.",
      "quetsch"
    );
  if (player.onCar && p.y > sim.carY + 2 && sim.v !== 0 && !sim.insp)
    return death(
      "Kontrollverlust auf dem Kabinendach",
      "Die Kabine ist im Normalbetrieb (oder in Rückholung) mit dir auf dem Dach gefahren. Vor dem Betreten: S77.5 NOT-STOP drücken, Inspektion EIN."
    );
  const ceiling = p.x > 0.45 ? TOP - 0.96 : TOP - 0.1;
  if (player.onCar && sim.v > 0 && p.y + player.height() > ceiling)
    return death("Im Schachtkopf eingeklemmt", "Zu wenig Platz über dem Kabinendach. Im Schachtkopf hocken (Strg) und nie bis ganz nach oben fahren.", "quetsch");
}
let zone = "";
function tenants(dt) {
  const w = stoerung.wartet, keiner = sim.aufkleber.every(Boolean);
  if (w !== void 0 && !tenantServed && !keiner) {
    if ((tenantT -= dt) <= 0) {
      tenantT = 8;
      sim.call(w);
    }
    if (sim.atFloor() === w && sim.phase === "dwell" && stoerung.behoben(sim)) tenantServed = true;
  }
  const z = inPit() ? "pit" : player.onCar && player.pos.y > sim.carY + 2 ? "roof" : "";
  if (z !== zone) {
    if (z === "pit") secured(pitSafe());
    if (z === "roof") secured(roofSafe() || !sim.glied("S77.5").closed);
    zone = z;
  }
  if ((randomT -= dt) <= 0) {
    randomT = 45 + Math.random() * 45;
    if (!keiner) sim.call(Math.floor(Math.random() * N));
  }
}
let last = performance.now();
renderer.setAnimationLoop((now) => {
  const dt = Math.min(0.05, (now - last) / 1e3);
  last = now;
  if (state === "menu" || state === "lab" || !world) {
    if (vr.an) vr.ende();
    renderer.clear();
    loop({ motor: 0, motorLaut: 0, tuer: 0, musik: state === "menu" ? 0.8 : 0 });
    return;
  }
  const live2 = state === "play" || state === "fst";
  for (const f2 of kurzschluss) f2(sim);
  if (live2) {
    sim.step(dt);
    tenants(dt);
  }
  const fov = zoom && state === "play" ? 22 : 70;
  if (!vr.an && Math.abs(camera.fov - fov) > 0.05) {
    camera.fov += (fov - camera.fov) * Math.min(1, dt * 12);
    camera.updateProjectionMatrix();
  }
  if (live2) world.update(sim.t);
  if (vr.an) {
    vr.vor(player, world, state === "play");
    vrTasten();
  }
  const landed = state === "play" ? player.update(dt) : 0;
  if (state === "fst") player.mitfahren();
  if (vr.an) vr.nach(player);
  if (state === "play") stromweg.update(sim.t);
  if (state === "play") {
    if (!player.free) dangers(landed);
    hud(dt);
  }
  if (vr.an) {
    if (state === "play") vr.laser(zielD, zielOk);
    vr.zeigeTafel(state === "fst" ? $("fstfull") : (state === "panel" || state === "end") && !$("panel").classList.contains("hidden") ? $("panel") : null, dt);
    vr.zeigeUhr(state === "play", dt);
    vr.blende(sterben && $("panel").classList.contains("hidden") ? Math.min(0.9, sterben.t / 1.5) : 0);
  }
  if (ablauf && live2) ablauf.step(sim);
  if (live2) renderPruef(dt);
  if (state === "fst") drawFront(fctx, fstc.width, fstc.height, world.fst, fstHover);
  if (state === "end") todKamera(dt);
  if (shake > 0) {
    shake -= dt;
    camera.rotation.z += (Math.random() - 0.5) * shake * 0.2;
    camera.position.y -= shake * 0.02;
  }
  koerper == null ? void 0 : koerper.update(dt, { tool, zoom: camera.fov < 45, halten: !!holding, anzeige: meterV, ziel: $("hover").textContent ?? "", leuchte: !!(stromweg == null ? void 0 : stromweg.an) });
  if (sterben && koerper) koerper.body.visible = false;
  const lr = vr.an && vr.strahl(_lr, "lampe") ? _lr : null;
  world.lampe.intensity = (vr.an ? lr : lampeAn) ? 7 : 0;
  world.lampe.position.copy(lr ? lr.origin : camera.getWorldPosition(_lp));
  world.lampe.target.position.copy(world.lampe.position).add(lr ? lr.direction : camera.getWorldDirection(_lv));
  geraeusche(dt, landed);
  lichtUpdate(camera, sim, world, player.free);
  renderer.render(world.scene, camera);
  if (state === "play" && !vr.an) koerper == null ? void 0 : koerper.zeichne(renderer, camera);
});
menu();
const tonAlt = { phase: "", bremse: false, sch: "", tuer: 0, tuerBew: false, bob: 0 }, _tp = new THREE.Vector3();
const SCHRANK = new THREE.Vector3(1.75, floorY(5) + 1, SZ + WALL + 0.1), MASCHINE_Y = TOP - 0.8, MOTOR = new THREE.Vector3(0.5, TOP - 0.6, -0.37);
function geraeusche(dt, landed) {
  const spiel = state === "play" && !pausiert, p = camera.getWorldPosition(_tp), rk = raum(p, sim.carY);
  if (spiel && landed > 0.6) aufprall(landed);
  if (spiel && !player.free && player.tempo > 0.3 && Math.floor(player.bobT / Math.PI) !== Math.floor(tonAlt.bob / Math.PI)) schritt(player.crouch ? 0.5 : 1);
  tonAlt.bob = player.bobT;
  const nah = rk === 1 || Math.abs(p.y - sim.carY - 1) < 2.5;
  const bremse$1 = sim.phase === "run" || sim.nachstellen || Math.abs(sim.v) > 0.02 || sim.k140() && sim.k141();
  if (bremse$1 !== tonAlt.bremse) bremse(bremse$1, rk === 0 ? Math.max(0.25, 1 - p.distanceTo(MOTOR) / 14) : rk === 1 ? 0.45 : 0.12);
  if (sim.phase === "opening" && tonAlt.phase !== "opening" && nah) gong();
  const sch2 = JSON.stringify(sim.schuetze()), dS = p.distanceTo(SCHRANK);
  if (tonAlt.sch && sch2 !== tonAlt.sch && dS < 6) klack(1 - dS / 6);
  const tuer = sim.carDoor.A + sim.carDoor.B + sim.doors.reduce((a, d) => a + d.open, 0);
  const tuerV = dt > 0 ? Math.abs(tuer - tonAlt.tuer) / dt / 0.4 : 0, tuerBew = tuerV > 0.05;
  if (tonAlt.tuerBew && !tuerBew && nah) tuerAnschlag(rk === 1 ? 1 : 0.6);
  Object.assign(tonAlt, { phase: sim.phase, bremse: bremse$1, sch: sch2, tuer, tuerBew });
  const motorLaut = rk === 0 ? 0.3 + 0.7 * Math.max(0, 1 - Math.abs(p.y - MASCHINE_Y) / 18) : rk === 1 ? 0.35 : 0.08;
  loop({
    motor: spiel ? Math.min(1, Math.abs(sim.v)) : 0,
    motorLaut,
    tuer: spiel && nah ? tuerV : 0,
    musik: !spiel ? 0 : rk === 1 ? sim.carLight() ? 1 : 0 : rk >= 2 ? 0.4 : 0
  });
}
function lock() {
  var _a3, _b2, _c;
  if (!isTouch()) (_c = (_b2 = (_a3 = canvas.requestPointerLock) == null ? void 0 : _a3.call(canvas)) == null ? void 0 : _b2.catch) == null ? void 0 : _c.call(_b2, noLock);
}
let lockedOnce = false;
const noLock = () => {
  if (!lockedOnce && true) document.body.classList.add("touch");
};
addEventListener("pointerlockchange", () => {
  if (document.pointerLockElement) lockedOnce = true;
});
addEventListener("pointerlockerror", noLock);
