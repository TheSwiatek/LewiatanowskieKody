const warzywa_tab = [
  { category: 0, code: "874", product: "AVOCADO PERU - SZTUKA" },
  { category: 0, code: "801", product: "BANAN - EKWADOR" },
  { category: 0, code: "936", product: "BATATY LUZ EGIPT" },
  { category: 0, code: "16947", product: "BOROWIK SUSZONY 20G MAT GRZYB" },
  { category: 0, code: "938", product: "BOROWIK 125G PERU" },
  { category: 0, code: "849", product: "BROKUŁ ST - HISZPAŃSKA" },
  { category: 0, code: "889", product: "BRUSELKA - POLSKA" },
  { category: 0, code: "920", product: "BURACZKI GOTOWANE 500G WITAMINA POLSKA" },
  { category: 0, code: "881", product: "BURACZKI GOTOWANE TARTE 500G WITAMINA POLSKA" },
  { category: 0, code: "803", product: "BURACZKI - GEDYSKO - POLSKA" },
  { category: 0, code: "847", product: "CEBULA - POLSKA" },
  { category: 0, code: "860", product: "CEBULA CIKRONA 1KG POLSKA" },
  { category: 0, code: "856", product: "CEBULA CZERWONA - POLSKA" },
  { category: 0, code: "805", product: "CUKINIA - HISZPAŃSKA" },
  { category: 0, code: "807", product: "CYTRYNA - HISZPAŃSKA" },
  { category: 0, code: "17195", product: "CZOSNEK SZT POLSKA" },
  { category: 0, code: "873", product: "CWIKLA TRADYCYJNA MATYSZCZYK 350G" },
  { category: 0, code: "861", product: "GRANAT SZTUKA - PERU" },
  { category: 0, code: "894", product: "GRAPEFRUIT - RPA" },
  { category: 0, code: "917", product: "GRUSZKA KONFERENCJA - HOLANDIA" },
  { category: 0, code: "875", product: "GRUSZKA LUKASOWSKA 1KG POLSKA" },
  { category: 0, code: "808", product: "IMBIR KORZEŃ 1KG BRAZYLIA" },
  { category: 0, code: "909", product: "JABŁKA - POLSKA" },
  { category: 0, code: "809", product: "KAKI - HISZPAŃSKA" },
  { category: 0, code: "810", product: "KALAFIOR - POLSKA" },
  { category: 0, code: "811", product: "KAPUSTA BIAŁA 1KG - POLSKA" },
  { category: 0, code: "891", product: "KAPUSTA CZERWONA 1KG - POLSKA" },
  { category: 0, code: "884", product: "KAPUSTA KISZONA 1KG WIDAREKO" },
  { category: 0, code: "863", product: "KAPUSTA KISZONA 1KG PACZKA POLSKA" },
  { category: 0, code: "819", product: "KAPUSTA KISZONA 1KG WIDAREKO" },
  { category: 0, code: "814", product: "KAPUSTA KISZONA LUZ 1KG POLSKA" },
  { category: 0, code: "878", product: "KAPUSTA PEKIŃSKA 1KG - POLSKA" },
  { category: 0, code: "850", product: "KAPUSTA WŁOSKA SZT - POLSKA" },
  { category: 0, code: "815", product: "KIWI LUZ - GRECJA" },
  { category: 0, code: "897", product: "KOPER PĘCZEK - POLSKA" },
  { category: 0, code: "876", product: "MANDARYNKA 1KG WOCHY" },
  { category: 0, code: "839", product: "MANGOSZT. - BRAZYLIA" },
  { category: 0, code: "14984", product: "MARCHEW - POLSKA" },
  { category: 0, code: "892", product: "MARCHEWKA KOSTKA GOTOWANA 500G WITAMINA" },
  { category: 0, code: "826", product: "NATKA PIETRUSZKI PĘCZKA POLSKA" },
  { category: 0, code: "816", product: "NEKTARYNKA 1KG HISZPANIA" },
  { category: 0, code: "830", product: "OGÓREK KISZONY 0,6L WIDAREKO POLSKA" },
  { category: 0, code: "818", product: "OGÓREK KISZONY 1KG POLSKA" },
  { category: 0, code: "866", product: "OGÓREK KISZONY 400G DUDZIAK POLSKA" },
  { category: 0, code: "844", product: "OGÓREK ZIELONY - POLSKA" },
  { category: 0, code: "821", product: "OGÓREK ZIELONY FOLIA - HISZPANIA" },
  { category: 0, code: "3173", product: "OWOC CHLEBOWCA SUSZONY 200G WIEGANT TAJLANDIA" },
  { category: 0, code: "19476", product: "OWOC SUSZONY 200G KLIMEK" },
  { category: 0, code: "822", product: "PAPRYKA ŻÓŁTA/ZIELONA - HISZPANIA" },
  { category: 0, code: "880", product: "PAPRYKA CZERWONA HISZPANIA" },
  { category: 0, code: "823", product: "PIECZARKA BIAŁA - POLSKA KG" },
  { category: 0, code: "845", product: "PIETRUSZKA KORZEŃ POLSKA" },
  { category: 0, code: "871", product: "PODGRZYBEK SUSZONY 20G MAT GRZYB" },
  { category: 0, code: "826", product: "POMARAŃCZA - HISZPANIA" },
  { category: 0, code: "915", product: "POMELO - CHINY" },
  { category: 0, code: "888", product: "POMIDOR MALINOWY LUZ - POLSKA" },
  { category: 0, code: "951", product: "POMIDOR ŚLIWOWY - POLSKA" },
  { category: 0, code: "845", product: "POMIDORKI CHERRY 250G MAROKO" },
  { category: 0, code: "923", product: "POMIDORKI CHERRY KUBEK MAROKO 250G" },
  { category: 0, code: "829", product: "POMIDORKI KOKTAJLOWE CHERRY MIX 300G MAROKO" },
  { category: 0, code: "877", product: "POR SZT. PL" },
  { category: 0, code: "868", product: "ROSZPONKA 100G PRIMANATURA WŁOCHY" },
  { category: 0, code: "831", product: "RUKOLA 100G PRIMA NATURA WŁOCHY" },
  { category: 0, code: "16197", product: "RZODKIEWKA PĘCZKA - WŁOCHY" },
  { category: 0, code: "843", product: "SALATA CYKORIA 500G POLSKA" },
  { category: 0, code: "899", product: "SALATA LODOWA - POLSKA" },
  { category: 0, code: "848", product: "SALATA MASŁOWA - WŁOCHY" },
  { category: 0, code: "833", product: "SALATA MIX 150G PRIMA NATURA WŁOCHY" },
  { category: 0, code: "948", product: "SELER KORZEŃ POLSKA" },
  { category: 0, code: "834", product: "SELER NAĆ SZT. HISZPANIA" },
  { category: 0, code: "937", product: "SZCZYPIOR PĘCZEK SZT. POLSKA" },
  { category: 0, code: "836", product: "SZPINAK 125G PRIMA NATURA WŁOCHY" },
  { category: 0, code: "857", product: "WINOGRONO BIAŁE - WŁOCHY" },
  { category: 0, code: "837", product: "WŁOSZCZYZNA ŚWIEŻA" },
  { category: 0, code: "898", product: "ZIEMNIAK - POLSKA 1/2025 061011834" }
];

const nowaKaya_tab = [
  { category: 1, code: "5", product: "BUŁKA GRAHAM 60G NOWA" },
  { category: 1, code: "217", product: "BUŁKA MORSKA 75G NOWA" },
  { category: 1, code: "16", product: "BUŁKA RUMIANA 50G NOWA" },
  { category: 1, code: "977", product: "BUŁKA SIELSKA 90G NOWA" },
  { category: 1, code: "12", product: "BUŁKA SZKOLNA 40G NOWA" },
  { category: 1, code: "295", product: "BUŁKA Z SEZAMEM 80G NOWA" },
  { category: 1, code: "127", product: "BUŁKA ZIARENKO NOWA" },
  { category: 1, code: "1", product: "CHLEB BALTONOWSKI 500G NOWA PIEKARNIA" },
  { category: 1, code: "2", product: "CHLEB BALTONOWSKI KROJONY 500G NOWA PIEKARNIA" },
  { category: 1, code: "329", product: "CHLEB DOBRY 500G NOWA" },
  { category: 1, code: "93", product: "CHLEB MŁODOŚCI 400G NOWA" },
  { category: 1, code: "4494", product: "CHLEB TOST 500G NOWA" },
  { category: 1, code: "26", product: "CIASTKO PUCHATE 80G NOWA" },
  { category: 1, code: "8", product: "DROŻDŻÓWKA 100G NOWA" },
  { category: 1, code: "4505", product: "DROŻDŻÓWKA PAK JABŁKO 80G NOWA" },
  { category: 1, code: "4504", product: "DROŻDŻÓWKA PAK SER 80G NOWA" },
  { category: 1, code: "788", product: "KOKOSANKI 400G NOWA" },
  { category: 1, code: "14", product: "KOŁACZ 350G KROJONY NOWA" },
  { category: 1, code: "4497", product: "MAKOWIEC 300G NOWA" },
  { category: 1, code: "6", product: "PALUCH 8G NOWA" },
  { category: 1, code: "22", product: "PALUCH PIWOSZA NOWA" },
  { category: 1, code: "36", product: "PIZZA 140G NOWA" },
  { category: 1, code: "983", product: "ROGAL MAŚLANY MAK POMADA 60G NOWA" }
];

const zabczynscy_tab = [
  { category: 2, code: "478", product: "BAJGIEL Z SIEMIENIEM I SEZAMEM 100G ŻABCZYŃSCY" },
  { category: 2, code: "74", product: "BUŁKA GRAHAMKA 0,72G ŻABCZYŃSCY" },
  { category: 2, code: "61", product: "BUŁKA OWSIANA 90G ŻABCZYŃSCY" },
  { category: 2, code: "136", product: "BUŁKA SZNITKA 70G ŻABCZYŃSCY" },
  { category: 2, code: "1595", product: "BUŁKA WYBOROWA TRADYCYJNA 400G PAK ŻABCZYŃSCY" },
  { category: 2, code: "81", product: "BUŁKA Z ZIARNAMI ŻABCZYŃSCY" },
  { category: 2, code: "968", product: "CEBULARZ 145G ŻABCZYŃSCY" },
  { category: 2, code: "724", product: "CHLEB Z ZIARNA 500G ŻABCZYŃSCY PAK" },
  { category: 2, code: "313", product: "CHLEB BALTONOWSKI 500G ŻABCZYŃSCY" },
  { category: 2, code: "7581", product: "CHLEB BALTONOWSKI KROJONY ŻABCZYŃSCY" },
  { category: 2, code: "21967", product: "CHLEB DOMOWY KROJONY 500G ŻABCZYŃSCY" },
  { category: 2, code: "144", product: "CHLEB FIRMOWY KROJONY ŻABCZYŃSCY" },
  { category: 2, code: "49", product: "CHLEB FOREMKOWY 1KG ŻABCZYŃSCY" },
  { category: 2, code: "111", product: "CHLEB KANAPKOWY 300G PAK ŻABCZYŃSCY" },
  { category: 2, code: "148", product: "CHLEB KRESOWY KROJONY ŻABCZYŃSCY" },
  { category: 2, code: "758", product: "CHLEB NA LIŚCIU KAPUSTY 450G PAK ŻABCZYŃSCY" },
  { category: 2, code: "156", product: "CHLEB PRADAWNY 600G ŻABCZYŃSCY" },
  { category: 2, code: "122", product: "CHLEB RAZOWY KOZACKI PAK 500G ŻABCZYŃSCY" },
  { category: 2, code: "347", product: "CHLEB SŁOWIAŃSKI 250G ŻABCZYŃSCY" },
  { category: 2, code: "75", product: "CHLEB ŚNIADANIOWY 500G ŻABCZYŃSCY KROJONY" },
  { category: 2, code: "118", product: "CHLEB WIELOZIARNISTY PAK 400G ŻABCZYŃSCY" },
  { category: 2, code: "141", product: "DROŻDŻÓWKA 100G ŻABCZYŃSCY" },
  { category: 2, code: "31", product: "DROŻDŻÓWKA WARKOCZ 200G ŻABCZYŃSCY" },
  { category: 2, code: "135", product: "PALUCH CZOSNKOWY 65G ŻABCZYŃSCY" },
  { category: 2, code: "92", product: "PALUCH PIKANTNY ŻABCZYŃSCY" },
  { category: 2, code: "150", product: "PĄCZEK TRADYCYJNY LUKROWANY 90G ŻABCZYŃSCY" },
  { category: 2, code: "152", product: "PĄCZEK TRADYCYJNY PUDROWANY 90G ŻABCZYŃSCY" },
  { category: 2, code: "29", product: "PĄCZEK Z BITĄ ŚMIETANĄ 90G ŻABCZYŃSCY" },
  { category: 2, code: "991", product: "PĄCZEK Z PISTACJĄ 90G ŻABCZYŃSCY" },
  { category: 2, code: "324", product: "PIZZA 150G ŻABCZYŃSCY" },
  { category: 2, code: "706", product: "ROŻEK PÓŁFRANCUSKI Z JABŁKIEM 140G ŻABCZYŃSCY" }
];

const warowny_tab = [
  { category: 3, code: "105", product: "BAGIETKA CZOSNKOWA 100G WAROWNY" },
  { category: 3, code: "259", product: "BUŁKA 60G WAROWNY WYPIEK" },
  { category: 3, code: "68", product: "BUŁKA KAJZERKA 60G WAROWNY WYPIEK" },
  { category: 3, code: "760", product: "BUŁKA SZEFA 85G WAROWNY WYPIEK" },
  { category: 3, code: "310", product: "BUŁKA WROCŁAWSKA KROJONA 350G WAROWNY" },
  { category: 3, code: "772", product: "CEBULARZ 140G WAROWNY WYPIEK" },
  { category: 3, code: "45985", product: "CHLEB DRWALSKI 450G WAROWNY" },
  { category: 3, code: "773", product: "CHLEB MAŁY 400G WAROWNY" },
  { category: 3, code: "45986", product: "CHLEB MOC ZIARNA 400G WAROWNY" },
  { category: 3, code: "45899", product: "CHLEB ORKISZOWY 400G WAROWNY" },
  { category: 3, code: "45898", product: "CHLEB RAZOWY KROJONY 500G WAROWNY" },
  { category: 3, code: "45900", product: "CHLEB SWOJSKI ŻYTNI KROJONY 450G WAROWNY" },
  { category: 3, code: "867", product: "CHLEB ŻYTNI ZE SŁONECZNIKIEM 450G WAROWNY" },
  { category: 3, code: "744", product: "DROŻDŻÓWKA WAROWNY" },
  { category: 3, code: "341", product: "HOT DOG Z PARÓWKĄ 120G WAROWNY" },
  { category: 3, code: "56", product: "KAPUŚNIAK 120G WAROWNY WYPIEK" },
  { category: 3, code: "48", product: "PĄCZEK 100G WAROWNY" },
  { category: 3, code: "58", product: "PIZZA GRAHAM 110G WAROWNY" },
  { category: 3, code: "70", product: "PIZZERKA WAROWNY" },
  { category: 3, code: "45906", product: "ZAPIEKANKA 160G WAROWNY WYPIEK" },
  { category: 3, code: "45907", product: "ZAPIEKANKA DOMOWA 200G WAROWNY" }
];

const bulki_tab = [
  { category: 4, code: "12", product: "SZKOLNA" },
  { category: 4, code: "5", product: "GRACHAMKA" },
  { category: 4, code: "4", product: "KAJZERKA" },
  { category: 4, code: "1132", product: "KUKURYDZIANA" },
  { category: 4, code: "136", product: "SZNYTKA" },
  { category: 4, code: "991", product: "PĄCZEK PISTACJOWY" },
  { category: 4, code: "259", product: "KAJZERKA WYP" },
  { category: 4, code: "105", product: "6 WYPIEK" },
  { category: 4, code: "DO WPISANIA", product: "SZKOLNA" },
  { category: 4, code: "7", product: "CHAŁKA DUŻA" },
  { category: 4, code: "29", product: "PSZENNA ŚWIEŻA" },
  { category: 4, code: "149", product: "PALUCH" },
  { category: 4, code: "28", product: "PĄCZEK Z POSYPKĄ" },
  { category: 4, code: "58", product: "TRÓJKĄT" }
];

const main = document.getElementById("main");
    main.hidden = true;
const categories_id = document.getElementById("categories_id");
    let bad_option,rand_option,true_random;
const caption = document.getElementById("product"),
    option1 = document.getElementById("option1"),
    option2 = document.getElementById("option2"),
    option3 = document.getElementById("option3"),
    option4 = document.getElementById("option4");


//chekbox
let warzywa = document.getElementById("warzywa").checked;
let nowaKaya = document.getElementById("nowaKaya").checked;
let zabczynscy = document.getElementById("zabczynscy").checked;
let warowny = document.getElementById("warowny").checked;
let bulki = document.getElementById("bulki").checked;



function categories() {
    let warzywa = document.getElementById("warzywa").checked;
    let nowaKaya = document.getElementById("nowaKaya").checked;
    let zabczynscy = document.getElementById("zabczynscy").checked;
    let warowny = document.getElementById("warowny").checked;
    let bulki = document.getElementById("bulki").checked;
        selected = [];
    if(warzywa == true) {
        
        selected.push(...warzywa_tab);
    }
    if(nowaKaya == true) {

        selected.push(...nowaKaya_tab);
    }
    if(zabczynscy == true) {
        
        selected.push(...zabczynscy_tab);
    }
    if(warowny == true) {
        
        selected.push(...warowny_tab);
    }
    if(bulki == true){

        selected.push(...bulki_tab);
    }   
    
    console.log("tablica ostateczna",selected);    

    main.hidden = false;
    categories_id.hidden = true;


    // skrypt główny wywyoławczy quiz
    
        rand_option = Math.floor(Math.random() * selected.length);
        true_random = (Math.floor(Math.random() * 100) % 4) + 1;
        let true_ans = `option${true_random}`,
        category_ans = selected[rand_option].category;

        bad_option = Math.floor(Math.random() * selected.length);

        bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length) : "";

    caption.innerHTML = selected[rand_option].product;

    if(true_random == 1){ 
        option1.innerHTML = selected[rand_option].code;
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option1.innerHTML = selected[bad_option].code;
            }
        
    if(true_random == 2){ 
        option2.innerHTML = selected[rand_option].code;
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option2.innerHTML = selected[bad_option].code;
            }

    if(true_random == 3){ 
        option3.innerHTML = selected[rand_option].code; 
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option3.innerHTML = selected[bad_option].code;
            }
    
    if(true_random == 4){
        option4.innerHTML = selected[rand_option].code ;
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option4.innerHTML = selected[bad_option].code ;
            }
            console.log(rand_option)
    return true_random;
} 


function ans(x) {
    if(x == true_random) {
        document.getElementById(`option${true_random}`).style.backgroundColor = "green";
    }else{
        document.getElementById(`option${x}`).style.backgroundColor = "red";
    }
}

function new_product() {
    let i = 1;

    option1.style.backgroundColor = "cyan";
    option2.style.backgroundColor = "cyan";
    option3.style.backgroundColor = "cyan";
    option4.style.backgroundColor = "cyan";

    
     // skrypt główny wywyoławczy quiz
    
        rand_option = Math.floor(Math.random() * selected.length);
        true_random = (Math.floor(Math.random() * 100) % 4) + 1;
        let true_ans = `option${true_random}`,
        category_ans = selected[rand_option].category;

        bad_option = Math.floor(Math.random() * selected.length);

        bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length) : "";

    caption.innerHTML = selected[rand_option].product;

    if(true_random == 1){ 
        option1.innerHTML = selected[rand_option].code;
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option1.innerHTML = selected[bad_option].code;
            }
        
    if(true_random == 2){ 
        option2.innerHTML = selected[rand_option].code;
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option2.innerHTML = selected[bad_option].code;
            }

    if(true_random == 3){ 
        option3.innerHTML = selected[rand_option].code; 
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option3.innerHTML = selected[bad_option].code;
            }
    
    if(true_random == 4){
        option4.innerHTML = selected[rand_option].code ;
            }else{
                bad_option = Math.floor(Math.random() * selected.length);
                bad_option == rand_option ? bad_option = Math.floor(Math.random() * selected.length): "";
                option4.innerHTML = selected[bad_option].code ;
            }
            console.log(rand_option)
    return true_random;
}