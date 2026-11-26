// Talks to the Supabase Edge Function. Tokens live in the URL hash (#t=…, #k=…),
// which browsers never send to GitHub's servers.
var API_URL = 'https://gzihienmqudnnwhlbhsy.supabase.co/functions/v1/api';

function api(action, data) {
  return fetch(API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(Object.assign({ action: action }, data || {})),
  }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (j) {
      if (!r.ok || j.error) throw new Error(j.error || 'Could not reach the server. Check your connection and try again.');
      return j;
    });
  }, function () {
    throw new Error('Could not reach the server. Check your connection and try again.');
  });
}

function hashParam(key) {
  return new URLSearchParams(location.hash.slice(1)).get(key) || '';
}
