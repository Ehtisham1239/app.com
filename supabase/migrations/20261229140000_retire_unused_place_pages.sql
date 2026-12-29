-- Owner, 29 Dec 2026 (written request in chat): pages that hold the site back may be removed completely.
-- These rows belong to the places in RETIRED_COUNTRIES and RETIRED_CITIES (src/lib/locations.js). Their addresses now
-- redirect to the country page or to /locations, so the rows are never shown. They are archived, not deleted: staff can
-- publish one again. A row that somebody has opened to search engines is left alone.
update public.pages
set status = 'archived'
where status <> 'archived'
  and seo_noindex is distinct from false
  and slug in (
    'locations-albania', 'locations-albania-durres', 'locations-albania-tirana', 'locations-andorra',
    'locations-andorra-andorra-la-vella', 'locations-andorra-escaldes-engordany', 'locations-austria-graz',
    'locations-belarus', 'locations-belarus-brest', 'locations-belarus-minsk', 'locations-bosnia-and-herzegovina',
    'locations-bosnia-and-herzegovina-mostar', 'locations-bosnia-and-herzegovina-sarajevo', 'locations-bulgaria',
    'locations-bulgaria-plovdiv', 'locations-bulgaria-sofia', 'locations-croatia', 'locations-croatia-split',
    'locations-croatia-zagreb', 'locations-cyprus', 'locations-cyprus-limassol', 'locations-cyprus-nicosia',
    'locations-czechia-brno', 'locations-czechia-prague', 'locations-denmark-copenhagen', 'locations-estonia',
    'locations-estonia-tallinn', 'locations-estonia-tartu', 'locations-finland-tampere', 'locations-france-lyon',
    'locations-france-marseille', 'locations-france-paris', 'locations-france-toulouse', 'locations-germany-berlin',
    'locations-germany-hamburg', 'locations-greece', 'locations-greece-athens', 'locations-greece-thessaloniki',
    'locations-hungary', 'locations-hungary-budapest', 'locations-hungary-debrecen', 'locations-iceland',
    'locations-iceland-akureyri', 'locations-iceland-reykjavik', 'locations-italy-milan', 'locations-italy-rome',
    'locations-kosovo', 'locations-kosovo-pristina', 'locations-kosovo-prizren', 'locations-latvia',
    'locations-latvia-liepaja', 'locations-latvia-riga', 'locations-liechtenstein', 'locations-liechtenstein-schaan',
    'locations-liechtenstein-vaduz', 'locations-lithuania', 'locations-lithuania-kaunas',
    'locations-lithuania-vilnius', 'locations-luxembourg', 'locations-luxembourg-esch-sur-alzette',
    'locations-luxembourg-luxembourg-city', 'locations-malta-valletta', 'locations-moldova',
    'locations-moldova-balti', 'locations-moldova-chisinau', 'locations-monaco', 'locations-monaco-monaco',
    'locations-montenegro', 'locations-montenegro-budva', 'locations-montenegro-podgorica',
    'locations-netherlands-amsterdam', 'locations-north-macedonia', 'locations-north-macedonia-skopje',
    'locations-north-macedonia-tetovo', 'locations-norway-bergen', 'locations-norway-oslo', 'locations-poland-krakow',
    'locations-poland-warsaw', 'locations-portugal', 'locations-portugal-lisbon', 'locations-portugal-porto',
    'locations-romania', 'locations-romania-bucharest', 'locations-romania-cluj-napoca',
    'locations-russia-saint-petersburg', 'locations-san-marino', 'locations-san-marino-san-marino',
    'locations-serbia', 'locations-serbia-belgrade', 'locations-serbia-novi-sad', 'locations-slovakia',
    'locations-slovakia-bratislava', 'locations-slovakia-kosice', 'locations-slovenia',
    'locations-slovenia-ljubljana', 'locations-slovenia-maribor', 'locations-spain-madrid',
    'locations-sweden-gothenburg', 'locations-turkey-ankara', 'locations-ukraine-kyiv', 'locations-ukraine-lviv',
    'locations-vatican-city', 'locations-vatican-city-vatican-city'
  );
