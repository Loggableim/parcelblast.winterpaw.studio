'use strict';
(() => {
  const translations = {"de":["Rangliste","Die besten Kuriere weltweit oder nach Land.","Gegner","Spieler","Bots","Region","Weltweit","Platz","Kurier","Siege","Spiele","Die Länderzuordnung ist freiwillig. Spieler- und Bot-Wertungen sind getrennt.","Rangliste wird geladen …","Für diese Auswahl gibt es noch keine Einträge.","Rangliste derzeit nicht verfügbar. Bitte später erneut versuchen.","Saison"],"en":["Leaderboard","See the top couriers worldwide or in a country.","Opponent","Players","Bots","Region","Worldwide","Rank","Courier","Wins","Matches","Country participation is optional. Player and bot ratings are separate.","Loading leaderboard…","There are no entries for this selection yet.","Leaderboard unavailable. Please try again later.","Season"],"fr":["Classement","Les meilleurs coursiers du monde ou par pays.","Adversaire","Joueurs","Bots","Région","Monde","Rang","Coursier","Victoires","Parties","Le choix du pays est facultatif. Les classements contre joueurs et bots sont séparés.","Chargement du classement…","Aucune entrée pour cette sélection.","Classement indisponible. Réessayez plus tard.","Saison"],"es":["Clasificación","Los mejores repartidores del mundo o por país.","Rival","Jugadores","Bots","Región","Todo el mundo","Puesto","Repartidor","Victorias","Partidas","Elegir país es opcional. Las clasificaciones contra jugadores y bots son independientes.","Cargando clasificación…","Aún no hay resultados para esta selección.","Clasificación no disponible. Inténtalo más tarde.","Temporada"],"it":["Classifica","I migliori corrieri nel mondo o per paese.","Avversario","Giocatori","Bot","Regione","Tutto il mondo","Posizione","Corriere","Vittorie","Partite","La scelta del paese è facoltativa. Le classifiche contro giocatori e bot sono separate.","Caricamento classifica…","Nessun risultato per questa selezione.","Classifica non disponibile. Riprova più tardi.","Stagione"],"pt-BR":["Classificação","Os melhores entregadores do mundo ou por país.","Adversário","Jogadores","Bots","Região","Mundo todo","Posição","Entregador","Vitórias","Partidas","A escolha do país é opcional. As classificações contra jogadores e bots são separadas.","Carregando classificação…","Ainda não há resultados para esta seleção.","Classificação indisponível. Tente novamente mais tarde.","Temporada"],"nl":["Ranglijst","De beste bezorgers wereldwijd of per land.","Tegenstander","Spelers","Bots","Regio","Wereldwijd","Plaats","Bezorger","Overwinningen","Wedstrijden","Een land kiezen is vrijwillig. Scores tegen spelers en bots zijn gescheiden.","Ranglijst laden…","Er zijn nog geen resultaten voor deze selectie.","Ranglijst niet beschikbaar. Probeer het later opnieuw.","Seizoen"],"pl":["Ranking","Najlepsi kurierzy na świecie lub według kraju.","Przeciwnik","Gracze","Boty","Region","Cały świat","Miejsce","Kurier","Wygrane","Mecze","Wybór kraju jest dobrowolny. Rankingi przeciw graczom i botom są oddzielne.","Ładowanie rankingu…","Brak wyników dla tego wyboru.","Ranking jest niedostępny. Spróbuj ponownie później.","Sezon"],"tr":["Liderlik tablosu","Dünyanın veya bir ülkenin en iyi kuryeleri.","Rakip","Oyuncular","Botlar","Bölge","Dünya geneli","Sıra","Kurye","Galibiyet","Maç","Ülke seçimi isteğe bağlıdır. Oyuncu ve bot puanları ayrıdır.","Liderlik tablosu yükleniyor…","Bu seçim için henüz sonuç yok.","Liderlik tablosuna ulaşılamıyor. Lütfen daha sonra tekrar dene.","Sezon"],"uk":["Таблиця лідерів","Найкращі кур’єри світу або окремої країни.","Суперник","Гравці","Боти","Регіон","Увесь світ","Місце","Кур’єр","Перемоги","Матчі","Вибір країни добровільний. Рейтинги проти гравців і ботів окремі.","Завантаження таблиці…","Для цього вибору записів поки немає.","Таблиця недоступна. Спробуйте пізніше.","Сезон"],"ru":["Таблица лидеров","Лучшие курьеры мира или отдельной страны.","Соперник","Игроки","Боты","Регіон","Весь мир","Место","Курьер","Победы","Матчи","Страну указывать необязательно. Рейтинги против игроков и ботов раздельные.","Загрузка таблицы…","Для этого выбора записей пока нет.","Таблица недоступна. Повторите попытку позже.","Сезон"],"ar":["لوحة المتصدرين","أفضل المندوبين حول العالم أو حسب البلد.","الخصم","اللاعبون","الروبوتات","المنطقة","العالم","الترتيب","المندوب","الانتصارات","المباريات","اختيار البلد اختياري. تصنيف اللاعبون والروبوتات منفصلان.","جارٍ تحميل لوحة المتصدرين…","لا توجد نتائج لهذا الاختيار بعد.","لوحة المتصدرين غير متاحة. حاول مجددًا لاحقًا.","الموسم"],"ja":["ランキング","世界または国別のトップ配達員。","対戦相手","プレイヤー","ボット","地域","世界","順位","配達員","勝利","対戦数","国の選択は任意です。プレイヤー戦とボット戦のレートは別々です。","ランキングを読み込み中…","この条件の記録はまだありません。","ランキングを利用できません。後でもう一度お試しください。","シーズン"],"ko":["순위표","전 세계 또는 국가별 최고의 배달원입니다.","상대","플레이어","봇","지역","전 세계","순위","배달원","승리","경기","국가 선택은 선택 사항입니다. 플레이어와 봇 상대 평점은 별도로 관리됩니다.","순위표를 불러오는 중…","선택한 조건에 해당하는 기록이 없습니다.","순위표를 불러올 수 없습니다. 나중에 다시 시도해 주세요.","시즌"],"zh-Hans":["排行榜","查看全球或各国家和地区的顶尖快递员。","对手","玩家","机器人","地区","全球","排名","快递员","胜场","场次","选择国家和地区为自愿。对战玩家和机器人的评分分别计算。","正在加载排行榜…","此条件下暂无记录。","排行榜暂不可用，请稍后重试。","赛季"],"id":["Papan peringkat","Kurir terbaik di seluruh dunia atau berdasarkan negara.","Lawan","Pemain","Bot","Wilayah","Seluruh dunia","Peringkat","Kurir","Menang","Pertandingan","Memilih negara bersifat sukarela. Peringkat melawan pemain dan bot terpisah.","Memuat papan peringkat…","Belum ada hasil untuk pilihan ini.","Papan peringkat tidak tersedia. Coba lagi nanti.","Musim"]};
  const keys = ['title', 'intro', 'mode', 'human', 'bot', 'country', 'world', 'rank', 'courier', 'wins', 'matches', 'note', 'loading', 'empty', 'error', 'season'];
  const supported = Object.keys(translations);
  const matchLanguage = value => {
    const tag = String(value || '').toLowerCase();
    return supported.find(code => code.toLowerCase() === tag) || supported.find(code => code.toLowerCase().split('-')[0] === tag.split('-')[0]);
  };
  const requested = new URLSearchParams(location.search).get('lang');
  const language = matchLanguage(requested) || (navigator.languages || [navigator.language]).map(matchLanguage).find(Boolean) || 'en';
  const copy = Object.fromEntries(keys.map((key, index) => [key, translations[language][index]]));
  copy.back = '← Parcel Blast';
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelector('.ranking__back').href = language === 'de' ? '../' : `../${language.toLowerCase()}/`;
  document.title = `${copy.title} · Parcel Blast`;
  document.querySelectorAll('[data-copy]').forEach((el) => { el.textContent = copy[el.dataset.copy]; });
  const mode = document.querySelector('#mode');
  const country = document.querySelector('#country');
  const season = document.querySelector('#season');
  const status = document.querySelector('#status');
  const table = document.querySelector('#table');
  const body = table.querySelector('tbody');
  const regionNames = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames([document.documentElement.lang], { type: 'region' }) : null;
  const codes = 'AD,AE,AF,AG,AI,AL,AM,AO,AQ,AR,AS,AT,AU,AW,AX,AZ,BA,BB,BD,BE,BF,BG,BH,BI,BJ,BL,BM,BN,BO,BQ,BR,BS,BT,BV,BW,BY,BZ,CA,CC,CD,CF,CG,CH,CI,CK,CL,CM,CN,CO,CR,CU,CV,CW,CX,CY,CZ,DE,DJ,DK,DM,DO,DZ,EC,EE,EG,EH,ER,ES,ET,FI,FJ,FK,FM,FO,FR,GA,GB,GD,GE,GF,GG,GH,GI,GL,GM,GN,GP,GQ,GR,GS,GT,GU,GW,GY,HK,HM,HN,HR,HT,HU,ID,IE,IL,IM,IN,IO,IQ,IR,IS,IT,JE,JM,JO,JP,KE,KG,KH,KI,KM,KN,KP,KR,KW,KY,KZ,LA,LB,LC,LI,LK,LR,LS,LT,LU,LV,LY,MA,MC,MD,ME,MF,MG,MH,MK,ML,MM,MN,MO,MP,MQ,MR,MS,MT,MU,MV,MW,MX,MY,MZ,NA,NC,NE,NF,NG,NI,NL,NO,NP,NR,NU,NZ,OM,PA,PE,PF,PG,PH,PK,PL,PM,PN,PR,PS,PT,PW,PY,QA,RE,RO,RS,RU,RW,SA,SB,SC,SD,SE,SG,SH,SI,SJ,SK,SL,SM,SN,SO,SR,SS,ST,SV,SX,SY,SZ,TC,TD,TF,TG,TH,TJ,TK,TL,TM,TN,TO,TR,TT,TV,TW,TZ,UA,UG,UM,US,UY,UZ,VA,VC,VE,VG,VI,VN,VU,WF,WS,YE,YT,ZA,ZM,ZW'.split(',');
  codes.sort((a, b) => (regionNames?.of(a) || a).localeCompare(regionNames?.of(b) || b, document.documentElement.lang));
  codes.forEach((code) => { const option = document.createElement('option'); option.value = code; option.textContent = `${regionNames?.of(code) || code} (${code})`; country.append(option); });
  let generation = 0;
  async function load() {
    const current = ++generation;
    table.hidden = true;
    body.replaceChildren();
    status.textContent = copy.loading;
    const query = new URLSearchParams({ mode: mode.value });
    if (country.value) query.set('country', country.value);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(`https://us1.parcelblast.com/api/rankings?${query}`, { cache: 'no-store', credentials: 'omit', signal: controller.signal });
      if (!response.ok) throw new Error('unavailable');
      const data = await response.json();
      if (current !== generation) return;
      if (!Array.isArray(data.rows) || data.rows.length > 8 || data.mode !== mode.value || data.country !== country.value) throw new Error('invalid response');
      if (season) {
        if (typeof data.season_label === 'string' && data.season_label.trim()) {
          season.textContent = `${copy.season} ${data.season_label.trim()}`;
          season.hidden = false;
        } else {
          season.textContent = '';
          season.hidden = true;
        }
      }
      data.rows.forEach((row, index) => {
        if (typeof row.name !== 'string' || row.name.length > 64 || !Number.isSafeInteger(row.rating) || !Number.isSafeInteger(row.wins) || !Number.isSafeInteger(row.matches)) throw new Error('invalid row');
        const tr = document.createElement('tr');
        [index + 1, row.name, row.rating, row.wins, row.matches].forEach((value) => { const td = document.createElement('td'); td.textContent = value; tr.append(td); });
        body.append(tr);
      });
      table.hidden = data.rows.length === 0;
      status.textContent = data.rows.length ? '' : copy.empty;
    } catch (_) {
      if (current === generation) {
        if (season) { season.textContent = ''; season.hidden = true; }
        body.replaceChildren(); table.hidden = true; status.textContent = copy.error;
      }
    } finally {
      clearTimeout(timer);
    }
  }
  mode.addEventListener('change', load);
  country.addEventListener('change', load);
  load();
})();
