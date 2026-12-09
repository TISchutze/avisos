// Programa de segundo plano do push (SPEC-010, RF03 e RF09): mostra o aviso enviado pelo GLPI e,
// ao tocar, abre no GLPI a ficha da origem. O conteúdo chega cifrado e só o Chrome o decifra.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (evento) { evento.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (evento) {
  var aviso = {};
  try {
    aviso = evento.data ? evento.data.json() : {};
  } catch (e) {
    aviso = { titulo: evento.data.text() };
  }
  // Ícone: a marca da Schütze; selo: a silhueta branca na barra de status do Android (UI-010).
  evento.waitUntil(self.registration.showNotification(aviso.titulo || 'Aviso do GLPI', {
    body: aviso.corpo || '',
    icon: new URL('icone-192.png', self.registration.scope).href,
    badge: new URL('selo-96.png', self.registration.scope).href,
    data: { url: aviso.url || '' }
  }));
});

self.addEventListener('notificationclick', function (evento) {
  evento.notification.close();
  var url = evento.notification.data && evento.notification.data.url;
  if (url) {
    evento.waitUntil(self.clients.openWindow(url));
  }
});
