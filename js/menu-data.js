/* МЕНЮ: здесь меняются блюда, цены и переводы */
const S=s=>s.split('|');

/* Тексты кнопок и подписей. Порядок языков: кыргызский|русский|английский|турецкий|немецкий */
const T={
demo:S('Концепт. Кафенин расмий сайты эмес|Концепт. Не официальный сайт кафе|Concept. Not the cafe’s official site|Konsept. Kafenin resmî sitesi değildir|Konzept. Nicht die offizielle Website'),
h1:S('Стейк жана бургер|Стейки и бургеры|Steaks and burgers|Biftek ve burger|Steaks und Burger'),
hp:S('Халал кафе, Бишкек|Халяль-кафе, Бишкек|Halal cafe, Bishkek|Helal kafe, Bişkek|Halal-Café, Bischkek'),
q:S('Менюдан издөө|Найти в меню|Search the menu|Menüde ara|Im Menü suchen'),no:S('Эч нерсе табылган жок|Ничего не нашлось|Nothing found|Sonuç yok|Nichts gefunden'),
order:S('Менин заказым|Мой заказ|My order|Siparişim|Meine Bestellung'),ing:S('Болжолдуу курамы|Примерный состав|Typical ingredients|Tahmini içerik|Übliche Zutaten'),
warn:S('Аталышына карап түзүлдү. Так курамын жана аллергендерди кафе ырасташы керек.|Составлено по названию. Точный состав и аллергены должно подтвердить кафе.|Based on the dish name. The cafe must confirm ingredients and allergens.|Yemeğin adına göre hazırlandı. İçeriği ve alerjenleri kafe onaylamalıdır.|Nach dem Namen erstellt. Zutaten und Allergene muss das Café bestätigen.'),
nut:S('БМУ: кафе толтурат|БЖУ: заполнит кафе|Nutrition: to be added by the cafe|Besin değerleri: kafe ekleyecek|Nährwerte: ergänzt das Café'),
k:S('ккал|ккал|kcal|kcal|kcal'),p:S('Белок|Белки|Protein|Protein|Eiweiß'),f:S('Май|Жиры|Fat|Yağ|Fett'),c:S('Углевод|Углеводы|Carbs|Karb.|Kohlenh.'),
som:S('сом|сом|som|som|Som'),close:S('Жабуу|Закрыть|Close|Kapat|Schließen'),show:S('Официантка көрсөтүү|Показать официанту|Show to waiter|Garsona göster|Dem Kellner zeigen'),
total:S('Жалпы|Итого|Total|Toplam|Gesamt'),wish:S('Каалоолор|Пожелания|Requests|İstekler|Wünsche'),clear:S('Тазалоо|Очистить|Clear|Temizle|Leeren'),
src:S('Баалар кафенин Instagram менюсунан алынды, 2026-жылдын августу.|Цены из меню в Instagram кафе, август 2026.|Prices from the cafe’s Instagram menu, August 2026.|Fiyatlar kafenin Instagram menüsünden, Ağustos 2026.|Preise aus dem Instagram-Menü des Cafés, August 2026.')};

/* Разделы меню */
const C={hit:S('Хиттер|Хиты|Favourites|Favoriler|Favoriten'),st:S('Стейктер|Стейки|Steaks|Biftekler|Steaks'),bu:S('Бургерлер|Бургеры|Burgers|Burgerler|Burger'),sh:S('Шаурма|Шаурма|Shawarma|Şavurma|Schawarma'),co:S('Кофе|Кофе|Coffee|Kahve|Kaffee'),mi:S('Милкшейктер|Милкшейки|Milkshakes|Milkshake|Milchshakes'),le:S('Лимонаддар|Лимонады|Lemonades|Limonatalar|Limonaden'),sm:S('Смузи|Смузи|Smoothies|Smoothie|Smoothies'),te:S('Чайлар|Чаи|Teas|Çaylar|Tees'),ad:S('Чайга кошумча|Добавки к чаю|Tea extras|Çay ilaveleri|Tee-Extras'),dr:S('Муздак суусундуктар|Прохладительные напитки|Cold drinks|Soğuk içecekler|Kalte Getränke'),ki:S('Балдар менюсу|Детское меню|Kids’ menu|Çocuk menüsü|Kindermenü')};

/* Словарь ингредиентов: короткий код и пять переводов */
const I={be:'уй эти|говядина|beef|dana eti|Rindfleisch',ch:'тоок эти|курица|chicken|tavuk|Hähnchen',tu:'тунец|тунец|tuna|ton balığı|Thunfisch',bn:'токоч|булочка|bun|burger ekmeği|Brötchen',ck:'сыр|сыр|cheese|peynir|Käse',c4:'төрт түрдүү сыр|четыре вида сыра|four cheeses|dört çeşit peynir|vier Käsesorten',gz:'горгонзола|горгонзола|gorgonzola|gorgonzola|Gorgonzola',cr:'каймак сыр|творожный сыр|cream cheese|krem peynir|Frischkäse',ra:'малина|малина|raspberry|ahududu|Himbeere',mu:'козу карын|грибы|mushrooms|mantar|Pilze',tr:'трюфель пюреси|трюфельное пюре|truffle purée|trüflü püre|Trüffelpüree',sa:'соус|соус|sauce|sos|Soße',bq:'BBQ соусу|соус BBQ|BBQ sauce|barbekü sosu|BBQ-Soße',hp:'ачуу калемпир|острый перец|hot pepper|acı biber|scharfe Paprika',le:'салат жалбырагы|листья салата|lettuce|marul|Salat',to:'помидор|помидор|tomato|domates|Tomate',on:'пияз|лук|onion|soğan|Zwiebel',lv:'лаваш|лаваш|flatbread|lavaş|Fladenbrot',sp:'татымалдар|специи|spices|baharat|Gewürze',es:'эспрессо|эспрессо|espresso|espresso|Espresso',wa:'суу|вода|water|su|Wasser',mk:'сүт|молоко|milk|süt|Milch',cm:'каймак|сливки|cream|krema|Sahne',pi:'мисте|фисташка|pistachio|Antep fıstığı|Pistazie',va:'ваниль|ваниль|vanilla|vanilya|Vanille',oj:'апельсин ширеси|апельсиновый сок|orange juice|portakal suyu|Orangensaft',tn:'тоник|тоник|tonic|tonik|Tonic',ic:'балмуздак|мороженое|ice cream|dondurma|Eis',cc:'шоколад|шоколад|chocolate|çikolata|Schokolade',sb:'кулпунай|клубника|strawberry|çilek|Erdbeere',bc:'карагат|чёрная смородина|blackcurrant|siyah frenk üzümü|schwarze Johannisbeere',th:'кийик от|тимьян|thyme|kekik|Thymian',pf:'маракуйя|маракуйя|passion fruit|çarkıfelek|Maracuja',mg:'манго|манго|mango|mango|Mango',br:'жемиштер|ягоды|berries|orman meyveleri|Beeren',mn:'жалбыз|мята|mint|nane|Minze',li:'лайм|лайм|lime|misket limonu|Limette',kw:'киви|киви|kiwi|kivi|Kiwi',ap:'алма|яблоко|apple|elma|Apfel',ml:'коон|дыня|melon|kavun|Melone',pr:'алмурут|груша|pear|armut|Birne',or:'апельсин|апельсин|orange|portakal|Orange',tf:'тропик жемиштери|тропические фрукты|tropical fruit|tropik meyveler|tropische Früchte',so:'газдалган суу|газированная вода|sparkling water|soda|Sprudelwasser',sk:'чычырканак|облепиха|sea buckthorn|yabani iğde|Sanddorn',ro:'розмарин|розмарин|rosemary|biberiye|Rosmarin',lg:'лемонграсс|лемонграсс|lemongrass|limon otu|Zitronengras',bt:'кара чай|чёрный чай|black tea|siyah çay|Schwarztee',gt:'көк чай|зелёный чай|green tea|yeşil çay|Grüntee',lm:'лимон|лимон|lemon|limon|Zitrone',co:'какао|какао|cocoa|kakao|Kakao'};
for(const k in I)I[k]=S(I[k]);

/* Пожелания гостя */
const W=['Пиязсыз|Без лука|No onion|Soğansız|Ohne Zwiebeln','Ачуу эмес|Не острое|Not spicy|Acısız|Nicht scharf','Соуссуз|Без соуса|No sauce|Sossuz|Ohne Soße','Кантсыз|Без сахара|No sugar|Şekersiz|Ohne Zucker','Музсуз|Без льда|No ice|Buzsuz|Ohne Eis'].map(S);

/* Частые наборы размеров и цен: бургеры L/XL, лимонады, айс-ти */
const LX=[['L',349],['XL',449]],LM=[['0,5 л',190],['1 л',360]],IT=[['0,5 л',170],['1 л',340]],G='380 г';

/* БЛЮДА. Одна строка = одно блюдо:
   [раздел, метка, [[размер, цена]], рисунок, ингредиенты, названия на 5 языках]
   Метка: 'h' = HIT, 'n' = NEW, 's' = острый, '' = без метки.
   Новые блюда добавляйте в конец списка. */
const D=[
['st','h',[['',890]],'skew','be sp','Шефтин стейк-шашлыгы|Фирменный стейк-шашлык от шефа|Chef’s signature steak shashlik|Şefin özel biftek şişi|Steak-Schaschlik des Chefs'],
['st','n',[['1500 г',3200]],'steak:khan','be sp','Nomad Khan стейк|Nomad Khan стейк|Nomad Khan steak|Nomad Khan biftek|Nomad Khan Steak'],
['st','',[['350 г',1490]],'steak:t','be sp','Жеткирилген уй этинен T-Bone|Фирменный T-Bone из выдержанной говядины|Signature aged beef T-Bone|Dinlendirilmiş dana T-Bone|T-Bone vom gereiften Rind'],
['st','',[['350 г',1490]],'steak:cow','be sp','Жеткирилген уй этинен Ковбой стейк|Фирменный Ковбой стейк из выдержанной говядины|Signature aged beef cowboy steak|Dinlendirilmiş dana kovboy biftek|Cowboy-Steak vom gereiften Rind'],
['st','',[['350 г',1490]],'steak:rib','be sp','Жеткирилген уй этинен Рибай|Фирменный Рибай из выдержанной говядины|Signature aged beef ribeye|Dinlendirilmiş dana ribeye|Ribeye vom gereiften Rind'],
['bu','h',[['',590]],'bur:L T P C P S','bn be ck le to sa','Шефтин премиум бургери|Премиальный бургер от шефа|Chef’s premium burger|Şefin premium burgeri|Premium-Burger des Chefs'],
['bu','n',[['',2490]],'set','bn be ck','IhsanET бургерлеринин топтому|Сет ассорти из фирменных бургеров IhsanET|IhsanET signature burger set|IhsanET burger seti|IhsanET Burger-Set'],
['bu','n',[[G,549]],'bur:M P M','bn be ck sa','Бышырылган уй эти бургери|Запечённый бургер с говядиной|Baked beef burger|Fırınlanmış etli burger|Überbackener Burger mit Rind'],
['bu','n',[[G,549]],'bur:M K M','bn ch ck sa','Бышырылган тоок бургери|Запечённый бургер с курицей|Baked chicken burger|Fırınlanmış tavuklu burger|Überbackener Burger mit Hähnchen'],
['bu','',[[G,549]],'bur:L P U','bn be tr','Трюфель пюреси кошулган бургер|Бургер с трюфельным пюре|Burger with truffle purée|Trüflü püreli burger|Burger mit Trüffelpüree'],
['bu','h',[[G,549]],'bur:L F S','bn be sa le','Фирмалык соустагы бон-филе бургери|Бургер с бон-филе под фирменным соусом|Tenderloin burger with house sauce|Özel soslu bonfile burger|Filet-Burger mit Haussoße'],
['bu','h',[[G,549]],'bur:L N T','bn tu le','Тунец филеси менен бургер|Бургер с тунцом филе|Tuna fillet burger|Ton balığı filetolu burger|Burger mit Thunfischfilet'],
['bu','h',[[G,549]],'bur:L P W R','bn be ra cr','Малина жана каймак сырдуу бургер|Бургер с малиной и творожным сыром|Raspberry and cream cheese burger|Ahududulu ve krem peynirli burger|Burger mit Himbeere und Frischkäse'],
['bu','h',[['',540]],'bur:L T P C S','bn be ck le to','IhsanET фирмалык бургери|Фирменный бургер IhsanET|IhsanET signature burger|IhsanET özel burger|IhsanET Signature-Burger'],
['bu','h',LX,'bur:C P M W','bn be c4','«4 сыр» бургери|Бургер «4 сыра»|Four cheese burger|Dört peynirli burger|Vier-Käse-Burger'],
['bu','h',LX,'bur:L D S','bn be sa','Тытылган уй эти бургери|Бургер с рваной говядиной|Pulled beef burger|Didiklenmiş etli burger|Pulled-Beef-Burger'],
['bu','h',LX,'bur:L T P','bn be le to','Уй эти кошулган классикалык бургер|Классический бургер с говядиной|Classic beef burger|Klasik etli burger|Klassischer Burger mit Rind'],
['bu','h',LX,'bur:L P G','bn be mu','Козу карын бургери|Грибной бургер|Mushroom burger|Mantarlı burger|Pilz-Burger'],
['bu','h',LX,'bur:O P C S','bn be bq on','BBQ бургер|Бургер BBQ|BBQ burger|BBQ burger|BBQ-Burger'],
['bu','',LX,'bur:L T K','bn ch le','Chicken бургер|Chicken бургер|Chicken burger|Tavuk burger|Chicken-Burger'],
['bu','s',LX,'bur:L P C J','bn be hp','Техас бургери|Техасский бургер|Texas burger|Teksas burger|Texas-Burger'],
['bu','',LX,'bur:L P W','bn be gz','Горгонзола кошулган бургер|Бургер с горгонзолой|Gorgonzola burger|Gorgonzolalı burger|Gorgonzola-Burger'],
['bu','h',[['XXL',570]],'bur:C P C P','bn be ck','Эки эселенген чизбургер|Двойной чизбургер|Double cheeseburger|Duble çizburger|Doppel-Cheeseburger'],
['sh','',[['',350]],'wrap:#7b4630','lv be sa','Уй эти кошулган шаурма|Шаурма с говядиной|Beef shawarma|Etli şavurma|Schawarma mit Rind'],
['sh','',[['',330]],'wrap:#d9a05b','lv ch sa','Тоок эти кошулган шаурма|Шаурма с курицей|Chicken shawarma|Tavuklu şavurma|Schawarma mit Hähnchen'],
['co','',[['30 мл',150]],'cup:#3a2013','es','Кош эспрессо|Эспрессо двойной|Double espresso|Duble espresso|Doppelter Espresso'],
['co','',[['200 мл',180]],'cup:#4b2a18','es wa','Американо|Американо|Americano|Americano|Americano'],
['co','',[['300 мл',220]],'cup:#e8cda6:1','es mk','Капучино|Капучино|Cappuccino|Cappuccino|Cappuccino'],
['co','',[['300 мл',220]],'cup:#dcb98a:1','es mk','Латте|Латте|Latte|Latte|Latte'],
['co','n',[['300 мл',280]],'cup:#d9a9a0:1','es mk ra pi','Малина-мисте латтеси|Латте малина-фисташка|Raspberry pistachio latte|Ahududu fıstık latte|Latte Himbeere-Pistazie'],
['co','',[['180–200 мл',250]],'cup:#c99a68:1','es mk','Флэт уайт|Флэт уайт|Flat white|Flat white|Flat White'],
['co','',[['300 мл',280]],'cup:#f0dcb8:1','es cm va','Классикалык раф|Раф классический|Classic raf|Klasik raf|Klassischer Raf'],
['co','',[['400 мл',250]],'glass:#c49667','es mk','Айс-латте|Айс-латте|Iced latte|Buzlu latte|Eis-Latte'],
['co','',[['400 мл',240]],'glass:#c9671f:#f0952c','es oj','Апельсин бамбл|Бамбл апельсин|Orange bumble|Portakallı bumble|Orangen-Bumble'],
['co','',[['400 мл',240]],'glass:#5b3219','es tn','Эспрессо-тоник|Эспрессо-тоник|Espresso tonic|Espresso tonik|Espresso Tonic'],
['co','n',[['0,3 л',260]],'shake:#8a5a3a','es ic','Гляссе|Гляссе|Glacé coffee|Dondurmalı kahve|Eiskaffee Glacé'],
['mi','',[['',290]],'shake:#7a4a30','mk ic cc','Шоколаддуу милкшейк|Шоколадный милкшейк|Chocolate milkshake|Çikolatalı milkshake|Schoko-Milchshake'],
['mi','',[['',290]],'shake:#f2dfb0','mk ic va','Ванилдүү милкшейк|Ванильный милкшейк|Vanilla milkshake|Vanilyalı milkshake|Vanille-Milchshake'],
['mi','',[['',290]],'shake:#e58a93','mk ic sb','Кулпунайлуу милкшейк|Клубничный милкшейк|Strawberry milkshake|Çilekli milkshake|Erdbeer-Milchshake'],
['le','',LM,'glass:#5a2448','bc th so','Карагат жана кийик от|Чёрная смородина с тимьяном|Blackcurrant and thyme|Frenk üzümü ve kekik|Johannisbeere mit Thymian'],
['le','',LM,'glass:#e0533f:#f2b233','ra pf so','Малина-маракуйя|Малина-маракуйя|Raspberry passion fruit|Ahududu çarkıfelek|Himbeere-Maracuja'],
['le','',LM,'glass:#f2a41f','mg pf so','Манго-маракуйя|Манго-маракуйя|Mango passion fruit|Mango çarkıfelek|Mango-Maracuja'],
['le','',LM,'glass:#b8283f','br so','Жемиштүү лимонад|Ягодный|Berry|Orman meyveli|Beeren'],
['le','',LM,'glass:#b9d68a','mn li so','Мохито|Мохито|Mojito|Mojito|Mojito'],
['le','',LM,'glass:#8dbb3f','kw ap so','Киви-алма|Киви-яблоко|Kiwi apple|Kivi elma|Kiwi-Apfel'],
['le','n',LM,'glass:#f0c76a','ml so','Коон сергектиги|Дынная свежесть|Fresh melon|Kavun ferahlığı|Melonenfrische'],
['le','n',LM,'glass:#f07f2e:#f5c242','tf so','Тропикалык|Тропический|Tropical|Tropikal|Tropical'],
['le','n',LM,'glass:#d7cf72','pr so','Алмуруттуу|Грушевый|Pear|Armutlu|Birne'],
['le','n',LM,'glass:#e0484a:#f29a2e','sb or so','Кулпунай-апельсин|Клубника-апельсин|Strawberry orange|Çilek portakal|Erdbeere-Orange'],
['sm','',[['0,5 л',310]],'shake:#8fae4a:0','kw ap ra','Киви-алма-малина|Киви-яблоко-малина|Kiwi, apple, raspberry|Kivi, elma, ahududu|Kiwi, Apfel, Himbeere'],
['sm','',[['0,5 л',330]],'shake:#ef8f2b:0','','Витамин кубаты|Витаминный заряд|Vitamin boost|Vitamin deposu|Vitaminkick'],
['te','',[['',160]],'pot:#8a3b16','bt','Ассам, кара чай|Ассам чёрный|Assam black tea|Assam siyah çay|Assam Schwarztee'],
['te','',[['',160]],'pot:#9bab4b','gt','Сенча, көк чай|Сенча зелёный|Sencha green tea|Sencha yeşil çay|Sencha Grüntee'],
['te','',[['0,7 л',350]],'pot:#e88a1a','sk ro','Чычырканак жана розмарин чайы|Облепиховый чай с розмарином|Sea buckthorn and rosemary tea|Yabani iğde ve biberiye çayı|Sanddorntee mit Rosmarin'],
['te','',[['0,7 л',350]],'pot:#5f2346','bc th','Карагат жана кийик от чайы|Чай смородина с тимьяном|Currant and thyme tea|Frenk üzümü ve kekik çayı|Johannisbeertee mit Thymian'],
['te','n',[['0,7 л',350]],'pot:#d2545a','ra lg','Малина-лемонграсс чайы|Чай малина-лемонграсс|Raspberry lemongrass tea|Ahududu limon otu çayı|Himbeer-Zitronengras-Tee'],
['te','',[['0,7 л',350]],'pot:#a52a3d','br','Жемиштүү чай|Ягодный чай|Berry tea|Orman meyveli çay|Beerentee'],
['te','',[['0,7 л',350]],'pot:#c9781f','gt lm','Ташкент чайы|Ташкентский чай|Tashkent tea|Taşkent çayı|Taschkenter Tee'],
['ad','',[['',60]],'bowl:#4f8a3a','','Жалбыз же чабрец|Мята или чабрец|Mint or thyme|Nane veya kekik|Minze oder Thymian'],
['ad','',[['',60]],'bowl:#e3a022','','Бал|Мёд|Honey|Bal|Honig'],
['ad','',[['',60]],'bowl:#f2d444','','Лимон|Лимон|Lemon|Limon|Zitrone'],
['ad','',[['',60]],'bowl:#b5333f','','Сироп (ассортимент)|Сироп (ассортимент)|Syrup, assorted|Şurup çeşitleri|Sirup, verschiedene Sorten'],
['ad','',[['',60]],'bowl:#fbf7ec','','Сүт|Молоко|Milk|Süt|Milch'],
['dr','',[['1 л',190]],'bot:#3a1a12','','Кола|Кола|Cola|Kola|Cola'],
['dr','',[['',99]],'bot:#a9cfd8','','Газсыз же газдалган суу|Вода без газа или с газом|Still or sparkling water|Sade su veya maden suyu|Stilles Wasser oder Sprudel'],
['dr','',[['',260]],'glass:#f0912a','','Табигый ширелер|Натуральные соки в ассортименте|Natural juices, assorted|Doğal meyve suları|Natürliche Säfte'],
['dr','',[['0,5 л',60]],'bot:#c3dde2','','Суу|Вода|Water|Su|Wasser'],
['dr','',IT,'glass:#b3b950','gt','Көк айс-ти|Айс-ти зелёный (классический)|Green iced tea|Yeşil buzlu çay|Grüner Eistee'],
['dr','',IT,'glass:#a3521f','bt','Кара айс-ти|Айс-ти чёрный (классический)|Black iced tea|Siyah buzlu çay|Schwarzer Eistee'],
['ki','n',[['0,3 л',220]],'cup:#7d4b30:1','co mk','Какао|Какао|Cocoa|Kakao|Kakao'],
['ki','n',[['0,3 л',280]],'shake:#c9c667:0','pr ap','Алмурут-алма смузиси|Смузи груша-яблоко|Pear apple smoothie|Armut elma smoothie|Smoothie Birne-Apfel']
].map((a,i)=>({i,cat:a[0],tag:a[1],v:a[2],pic:a[3],ing:a[4]?a[4].split(' '):[],n:S(a[5])}));

