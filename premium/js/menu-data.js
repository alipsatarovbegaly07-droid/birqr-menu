/* МЕНЮ. Порядок языков везде: кыргызский|русский|английский|турецкий|немецкий.
   Блюда, цены и БЖУ здесь демонстрационные. */
const S=s=>s.split('|');
const TEXT={
nBurger:S('Бургер|Бургер|Burger|Burger|Burger'),nMenu:S('Меню|Меню|Menu|Menü|Karte'),nHall:S('Зал|Зал|The room|Salon|Der Saal'),
h1:S('От, туз жана эт|Огонь, соль и мясо|Fire, salt and beef|Ateş, tuz ve et|Feuer, Salz und Rind'),
lead:S('Ачык отто бышкан стейктер жана бургерлер. Менюну тилиңизде ачып, заказды официантка көрсөтүңүз.|Стейки и бургеры на открытом огне. Откройте меню на своём языке и покажите заказ официанту.|Steaks and burgers over open fire. Read the menu in your language and show your order to the waiter.|Açık ateşte biftek ve burger. Menüyü kendi dilinizde açın, siparişinizi garsona gösterin.|Steaks und Burger vom offenen Feuer. Karte in Ihrer Sprache öffnen und die Bestellung dem Kellner zeigen.'),
toMenu:S('Менюну ачуу|Открыть меню|Open the menu|Menüyü aç|Zur Karte'),
bH:S('Фирмалык дабл бургер|Фирменный дабл бургер|The signature double|İmza duble burger|Der Signature-Doppelburger'),
bP:S('Төмөн сыдырсаңыз, бургер катмарларга ажырайт. Аны бармак менен айлантса болот.|Листайте вниз, и бургер раскроется по слоям. Его можно вращать пальцем.|Scroll and the burger opens layer by layer. Drag it to turn it around.|Aşağı kaydırın, burger katman katman açılsın. Parmağınızla döndürebilirsiniz.|Scrollen Sie, und der Burger öffnet sich Schicht für Schicht. Ziehen Sie, um ihn zu drehen.'),
mH:S('Меню|Меню|The menu|Menü|Die Karte'),mP:S('Карточканы бассаңыз, ал оодарылып, курамын жана аллергендерин көрсөтөт.|Нажмите на карточку: она перевернётся и покажет состав, аллергены и БЖУ.|Tap a card to turn it over and see ingredients, allergens and nutrition.|Karta dokunun: arkasında içindekiler, alerjenler ve besin değerleri var.|Tippen Sie auf eine Karte: Auf der Rückseite stehen Zutaten, Allergene und Nährwerte.'),
fH:S('Даам оттон башталат|Вкус начинается с огня|Flavour starts with fire|Lezzet ateşle başlar|Geschmack beginnt mit Feuer'),
hH:S('Зал|Зал|The room|Salon|Der Saal'),hP:S('Айлантып көрүңүз|Покрутите галерею|Drag to look around|Çevirerek gezin|Zum Umsehen ziehen'),
demo:S('Бул ойдон чыгарылган ресторандын демо сайты. Тамактар, баалар, курам жана аллергендер мисал катары берилген.|Это демо-сайт вымышленного ресторана. Блюда, цены, состав и аллергены приведены для примера.|A demo site for a fictional restaurant. Dishes, prices, ingredients and allergens are examples.|Hayali bir restoran için demo site. Yemekler, fiyatlar, içerik ve alerjenler örnektir.|Demo-Website für ein fiktives Restaurant. Gerichte, Preise, Zutaten und Allergene sind Beispiele.'),
photos:S('Сүрөттөр:|Фотографии:|Photos:|Fotoğraflar:|Fotos:'),
more:S('Курамы|Состав|Details|İçerik|Zutaten'),ing:S('Курамы|Состав|Ingredients|İçindekiler|Zutaten'),al:S('Аллергендер|Аллергены|Allergens|Alerjenler|Allergene'),none:S('көрсөтүлгөн эмес|не указаны|none listed|belirtilmemiş|keine angegeben'),
k:S('ккал|ккал|kcal|kcal|kcal'),p:S('белок|белки|protein|protein|Eiweiß'),f:S('май|жиры|fat|yağ|Fett'),c:S('углевод|углев.|carbs|karb.|Kohlenh.'),
add:S('Кошуу|Добавить|Add|Ekle|Hinzufügen'),back:S('Артка|Назад|Back|Geri|Zurück'),order:S('Менин заказым|Мой заказ|My order|Siparişim|Meine Bestellung'),total:S('Жалпы|Итого|Total|Toplam|Gesamt'),
show:S('Официантка көрсөтүү|Показать официанту|Show to waiter|Garsona göster|Dem Kellner zeigen'),close:S('Жабуу|Закрыть|Close|Kapat|Schließen'),clear:S('Тазалоо|Очистить|Clear|Temizle|Leeren'),
som:S('сом|сом|som|som|Som'),g:S('г|г|g|g|g'),ml:S('мл|мл|ml|ml|ml')};
/* Подписи слоёв 3D-бургера сверху вниз */
const LAYERS={bun:S('Бриошь токочу|Булочка бриошь|Brioche bun|Brioche ekmeği|Brioche-Bun'),pick:S('Туздалган бадыраң|Маринованные огурцы|Pickles|Turşu|Essiggurken'),ched:S('Эриген чеддер|Плавленый чеддер|Melted cheddar|Erimiş cheddar|Geschmolzener Cheddar'),beef:S('Уй эти, 150 г|Говядина, 150 г|Beef, 150 g|Dana eti, 150 g|Rindfleisch, 150 g'),onion:S('Кызыл пияз|Красный лук|Red onion|Kırmızı soğan|Rote Zwiebel'),tom:S('Помидор|Томат|Tomato|Domates|Tomate'),sal:S('Салат жалбырагы|Листья салата|Lettuce|Marul|Salat')};
const CATS={st:S('Стейктер|Стейки|Steaks|Biftekler|Steaks'),bu:S('Бургерлер|Бургеры|Burgers|Burgerler|Burger'),sw:S('Салаттар жана десерттер|Салаты и десерты|Salads and desserts|Salatalar ve tatlılar|Salate und Desserts'),dr:S('Суусундуктар|Напитки|Drinks|İçecekler|Getränke')};
const ING={};`be уй эти|говядина|beef|dana eti|Rindfleisch
sa туз|соль|salt|tuz|Salz
pe мурч|перец|pepper|karabiber|Pfeffer
ro розмарин|розмарин|rosemary|biberiye|Rosmarin
ga сарымсак|чеснок|garlic|sarımsak|Knoblauch
bt каймак май|сливочное масло|butter|tereyağı|Butter
po картошка|картофель|potato|patates|Kartoffeln
he көк чөптөр|зелень|herbs|taze otlar|Kräuter
gr салат жалбырагы|листья салата|lettuce|marul|Salat
bn бриошь|булочка бриошь|brioche bun|brioche ekmeği|Brioche-Bun
ch чеддер|чеддер|cheddar|cheddar|Cheddar
pi туздалган бадыраң|маринованные огурцы|pickles|turşu|Essiggurken
on кызыл пияз|красный лук|red onion|kırmızı soğan|rote Zwiebel
to помидор|томаты|tomato|domates|Tomaten
so соус|соус|sauce|sos|Soße
mu козу карын|грибы|mushrooms|mantar|Pilze
ca сабиз|морковь|carrot|havuç|Karotte
bu буррата|буррата|burrata|burrata|Burrata
mo моцарелла|моцарелла|mozzarella|mozzarella|Mozzarella
ba райхан|базилик|basil|fesleğen|Basilikum
oi зайтун майы|оливковое масло|olive oil|zeytinyağı|Olivenöl
co кара шоколад|тёмный шоколад|dark chocolate|bitter çikolata|Zartbitterschokolade
eg жумуртка|яйцо|egg|yumurta|Ei
fl ун|мука|flour|un|Mehl
su кант|сахар|sugar|şeker|Zucker
cr каймак|сливки|cream|krema|Sahne
mg манго|манго|mango|mango|Mango
pa маракуйя|маракуйя|passion fruit|çarkıfelek|Maracuja
br жемиштер|ягоды|berries|orman meyveleri|Beeren
es эспрессо|эспрессо|espresso|espresso|Espresso
mi сүт|молоко|milk|süt|Milch
or апельсин|апельсин|orange|portakal|Orange
le лимон|лимон|lemon|limon|Zitrone
sp газдалган суу|газированная вода|sparkling water|soda|Sprudelwasser
te кара чай|чёрный чай|black tea|siyah çay|Schwarztee
GL глютен|глютен|gluten|gluten|Gluten
MI сүт|молоко|milk|süt|Milch
EG жумуртка|яйца|eggs|yumurta|Eier
MU горчица|горчица|mustard|hardal|Senf`.split('\n').forEach(l=>{ING[l.slice(0,2)]=S(l.slice(3))});
/* id, раздел, цена, порция, единица, ккал, Б, Ж, У, фото Unsplash, состав, аллергены, названия, описания */
const DISHES=[
['tom','st',3900,1200,'g',2350,210,165,6,'1615937657715-bc7b4b7962c1','be sa pe ro ca bt','MI','Томагавк|Томагавк|Tomahawk|Tomahawk|Tomahawk','Экиге же үчкө|На двоих или троих|For two or three to share|İki üç kişilik|Für zwei bis drei'],
['rib','st',1850,350,'g',850,72,62,2,'1558030006-450675393462','be sa pe ga','','Көмүрдөгү рибай|Рибай на углях|Charcoal ribeye|Kömürde ribeye|Ribeye vom Holzkohlegrill','Кесилип берилет|Подаём нарезанным|Served sliced|Dilimlenmiş servis|In Scheiben serviert'],
['str','st',1690,450,'g',800,62,44,38,'1594041680534-e8c8cdebd659','be po ro sa bt','MI','Стриплойн жана картошка|Стриплойн с молодым картофелем|Striploin with baby potatoes|Bebek patatesli striploin|Striploin mit jungen Kartoffeln','Чоюн табада|На чугуне|On cast iron|Döküm tavada|Auf Gusseisen'],
['fil','st',1950,250,'g',500,58,28,4,'1588168333986-5078d3ae3976','be sa pe gr','','Филе стейк|Стейк из вырезки|Fillet steak|Bonfile|Filetsteak','Орточо бышырылган|Прожарка medium rare|Medium rare|Az orta pişmiş|Medium rare'],
['fri','st',1590,480,'g',950,56,58,52,'1778855400007-37cbd89592ef','be po bt he ga','MI','Стейк фри|Стейк с картофелем фри|Steak frites|Patates kızartmalı biftek|Steak Frites','Көк чөптүү май менен|С зелёным маслом|With herb butter|Otlu tereyağı ile|Mit Kräuterbutter'],
['keb','st',1190,350,'g',560,48,36,10,'1633436375795-12b3b339712f','be he to on','','Отто бышкан кебаб|Кебаб на огне|Fire-grilled kebab|Ateşte kebap|Kebab vom Feuer','Помидор жана көк чөп менен|С томатами и зеленью|With tomatoes and herbs|Domates ve yeşillikle|Mit Tomaten und Kräutern'],
['dbl','bu',790,420,'g',920,58,56,46,'1607013251379-e6eecfffe234','bn be ch pi on to gr','GL MI EG MU','Фирмалык дабл бургер|Фирменный дабл бургер|The signature double|İmza duble burger|Signature-Doppelburger','Эки котлет, эки кабат чеддер|Две котлеты, двойной чеддер|Two patties, double cheddar|İki köfte, çift cheddar|Zwei Patties, doppelter Cheddar'],
['cla','bu',590,340,'g',640,36,34,48,'1571091718767-18b5b1457add','bn be ch to on gr so','GL MI EG MU','Классикалык бургер|Классический бургер|Classic burger|Klasik burger|Klassischer Burger','Чеддер, помидор, салат|Чеддер, томат, салат|Cheddar, tomato, lettuce|Cheddar, domates, marul|Cheddar, Tomate, Salat'],
['mus','bu',650,360,'g',690,38,38,50,'1608767221051-2b9d18f35a2f','bn be mu ch so gr','GL MI EG','Козу карын бургери|Бургер с грибами|Mushroom burger|Mantarlı burger|Pilzburger','Куурулган козу карын|С жареными грибами|With fried mushrooms|Kavrulmuş mantarla|Mit gebratenen Pilzen'],
['bfr','bu',720,480,'g',870,38,42,86,'1551782450-a2132b4ba21d','bn be ch po gr so','GL MI EG','Бургер жана фри|Бургер с картофелем фри|Burger and fries|Burger ve patates|Burger mit Pommes','Толук порция|Полная порция|The full plate|Tam porsiyon|Der volle Teller'],
['min','bu',620,320,'g',620,34,30,54,'1550547660-d9450f859349','bn be gr to so','GL MI EG','Мини бургерлер|Мини-бургеры|Mini burgers|Mini burgerler|Mini-Burger','Эки даана|Две штуки|A pair|İki adet|Zwei Stück'],
['bur','sw',690,280,'g',420,20,32,12,'1760023570385-ee484f7076b3','bu to ba oi sa','MI','Буррата жана помидор|Буррата с томатами|Burrata with tomatoes|Domatesli burrata|Burrata mit Tomaten','Райхан жана зайтун майы|С базиликом и оливковым маслом|Basil and olive oil|Fesleğen ve zeytinyağı|Basilikum und Olivenöl'],
['cap','sw',590,260,'g',350,18,26,10,'1769458313937-b5ad8f84942e','mo to ba oi','MI','Капрезе|Капрезе|Caprese|Caprese|Caprese','Моцарелла жана помидор|Моцарелла и томаты|Mozzarella and tomato|Mozzarella ve domates|Mozzarella und Tomaten'],
['bro','sw',420,160,'g',480,7,26,54,'1663100143193-bca3e76f81b6','co bt eg fl su','GL MI EG','Шоколад брауни|Шоколадный брауни|Chocolate brownie|Çikolatalı brownie|Schokoladen-Brownie','Кара шоколад менен|Из тёмного шоколада|With dark chocolate|Bitter çikolatalı|Mit Zartbitterschokolade'],
['mou','sw',480,140,'g',300,5,16,34,'1703849266800-489b3ea8922c','mg pa cr su br','MI','Манго муссу|Мусс из манго|Mango mousse|Mango mus|Mango-Mousse','Маракуйя жана жемиштер|С маракуйей и ягодами|Passion fruit and berries|Çarkıfelek ve meyveler|Maracuja und Beeren'],
['tar','sw',450,150,'g',460,7,28,46,'1793735559480-db19c5bec24c','co fl bt cr br','GL MI','Шоколад тарт|Шоколадный тарт|Chocolate tart|Çikolatalı tart|Schokoladentarte','Жемиштер менен|С ягодами|With berries|Orman meyveli|Mit Beeren'],
['ber','dr',310,400,'ml',110,0,0,28,'1601896142626-856ae4db0f7b','br le su sp','','Жемиш лимонады|Ягодный лимонад|Berry lemonade|Orman meyveli limonata|Beerenlimonade','Муз менен|Со льдом|Over ice|Buzlu|Auf Eis'],
['cit','dr',290,400,'ml',120,0,0,30,'1643660090017-cacdca95e734','or le su sp','','Цитрус лимонады|Цитрусовый лимонад|Citrus lemonade|Narenciye limonatası|Zitruslimonade','Апельсин жана лимон|Апельсин и лимон|Orange and lemon|Portakal ve limon|Orange und Zitrone'],
['cpp','dr',240,300,'ml',150,8,8,11,'1770494347735-4a6b50086124','es mi','MI','Капучино|Капучино|Cappuccino|Cappuccino|Cappuccino','Кош эспрессо|На двойном эспрессо|Double shot|Çift shot|Doppelter Espresso'],
['ice','dr',280,350,'ml',110,6,6,9,'1747712222828-d361033fd4de','es mi','MI','Айс-латте|Айс-латте|Iced latte|Buzlu latte|Eis-Latte','Эспрессо муздак сүттө|Эспрессо на холодном молоке|Espresso over cold milk|Soğuk süt üzerine espresso|Espresso auf kalter Milch'],
['tea','dr',220,600,'ml',0,0,0,0,'1629440400842-9108c0ccf336','te','','Чайнектеги кара чай|Чёрный чай в чайнике|Pot of black tea|Demlik siyah çay|Kanne Schwarztee','Экиге жетет|Хватит на двоих|Enough for two|İki kişilik|Für zwei']
].map(a=>({id:a[0],cat:a[1],pr:a[2],w:a[3],u:a[4],n:a.slice(5,9),img:a[9],ing:a[10].split(' ').filter(k=>ING[k]),al:a[11]?a[11].split(' '):[],nm:S(a[12]),ds:S(a[13])}));
const PHOTO=(id,w,h)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h?'&h='+h:''}&q=75`;
const HERO='1614119068601-483274e9dcb7',FIRE='1558030089-02acba3c214e',ALT3D='1625813506062-0aeb1d7a094b';
const HALL=['1552960226-639240203497','1650490632010-e18cbb694dd1','1570560258879-af7f8e1447ac','1652272160585-62087946e04e','1712630514718-3830cc6c0d0a','1657593088889-5105c637f2a8','1602232037779-30b01ac3c457','1765021097487-6da56c1ce412'];
