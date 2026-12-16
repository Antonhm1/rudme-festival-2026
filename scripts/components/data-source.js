// Hjemmesidens indhold kommer fra vagtsystemet (programmet Hjemmeside i admin på frivillig.rudmefestival.dk).
// rudmeFetch('database/<navn>.json') henter først fra systemet og falder tilbage på filen her i repoet,
// hvis systemet ikke svarer, eller delen ikke er gemt dér (404).
// Til test: localStorage.setItem('rudmeApi', 'http://localhost:3000/api/hjemmeside/') (fjern igen med removeItem).
(function () {
    var DEFAULT_API = 'https://frivillig.rudmefestival.dk/api/hjemmeside/';
    var api = DEFAULT_API;
    try { api = localStorage.getItem('rudmeApi') || DEFAULT_API; } catch (e) {}

    window.rudmeFetch = async function (url, options) {
        var m = String(url).match(/^database\/([\w-]+)\.json$/);
        if (m) {
            try {
                var ctrl = new AbortController();
                var timer = setTimeout(function () { ctrl.abort(); }, 5000);
                var res = await fetch(api + m[1], { signal: ctrl.signal });
                clearTimeout(timer);
                if (res.ok) return res;
            } catch (e) {
                console.warn('Kunne ikke hente ' + m[1] + ' fra systemet – bruger den lokale fil', e);
            }
        }
        return fetch(url, options);
    };

    // Billeder: en fuld adresse (uploadet i systemet) bruges som den er, ellers ligger filen i mappen
    window.rudmeImage = function (value, folder) {
        if (!value) return '';
        return /^(https?:)?\/\//i.test(value) || value.indexOf('/') !== -1 ? value : folder + value;
    };
})();
