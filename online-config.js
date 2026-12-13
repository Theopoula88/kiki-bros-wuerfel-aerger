// Zugang zum Online-Dienst Supabase (damit man über das Internet zusammen spielen kann).
//
// Hier gehören NUR diese zwei Angaben hinein (Supabase → Project Settings → API):
//   url: die Project URL, z. B. https://abcdefgh.supabase.co
//   key: der ÖFFENTLICHE Schlüssel ("Publishable key", beginnt mit sb_publishable_…,
//        bei älteren Projekten "anon public key").
// Dieser öffentliche Schlüssel ist dafür gemacht, im Browser zu stehen – jede Webseite,
// die Supabase nutzt, zeigt ihn. Er erlaubt hier nur das Weiterleiten von Spielzügen.
//
// ⚠️ NIEMALS den GEHEIMEN Schlüssel ("Secret key" / "service_role") hier eintragen!
//    Der darf nie in den Code und nie auf GitHub.
window.ONLINE_CONFIG = {
  url: 'https://nhykeqvdjkzzfqcgzgoo.supabase.co',
  key: 'sb_publishable_l1UvKQ-8VHImVWoSUFeWjQ_nrXW0Jns'
};
