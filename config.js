// ICE-Server-Konfiguration fuer WebRTC.
// STUN reicht oft, wenn Handys "normales" NAT haben (z.B. Heim-WLAN, viele
// Mobilfunknetze). Bei manchen Mobilfunk-Netzen (v.a. hinter "symmetrischem
// NAT"/CGNAT) hilft nur ein TURN-Server. Wenn Verbindungen zwischen Handy
// und Regie fehlschlagen, hier einen TURN-Server eintragen, z.B. von
// metered.ca, Twilio oder einem selbst gehosteten coturn.
window.ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },

  // Beispiel fuer TURN (auskommentiert, mit echten Daten fuellen):
  // {
  //   urls: 'turn:dein-turn-server.example.com:3478',
  //   username: 'DEIN_USERNAME',
  //   credential: 'DEIN_PASSWORT'
  // },
];
