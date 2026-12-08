// NARXLAR: prices:{30:150000,50:220000}  Chegirma: old:{50:260000}  Belgilar: isNew, popular, best
(function(g){
const rows=`Tom Ford|Bitter Peach|u||100
Zara|Orchid|w
Dior|Miss Dior (pushti flakon)|w|1
Dior|Miss Dior Eau de Parfum|w
|8 Element|m|1
Zara|Man 800 Black|m
Zara|Navy Black|m
Oriflame|Mister Giordani|m
|Nomi aniqlanmagan (kumush flakon)|u|1
Oriflame|Giordani Essenza Man Elixir|m
Avon|Cherish|w
Louis Vuitton|Imagination|m
Oriflame|Ascendant|m
Byredo|Bal d'Afrique|u
Shaik|For Men|m||50
Montblanc|Legend Red|m
|Arabcha yozuvli flakon|u|1
Oriflame|Giordani Man (to‘q qizil)|m
Zara|Vibrant Leather + Oud Vibrant Leather|m
|Magie Noire|w|1
Zara|Rain Citrus Meze|u|1
Faberlic|by Valentin Yudashkin|w
|Excite by Dima Bilan|m|1
Terra Pro|Urban Musk|m|1
Oriflame|Eclat Homme|m
Terra Pro|Aqua Ray|u|1
Zara|Navy Black (2-flakon dizayni)|m
|Instruction (flakon)|m|1
|Ko‘k flakon, nomi o‘qilmaydi|u|1
Oriflame|Signature Man|m
Bvlgari|Eau Parfumée au Thé Noir|u
|Aventura|m
Antonio Banderas|The Icon|w|1
Zara|Seoul|m
Zara|For Him Red Edition|m
Chanel|Bleu de Chanel Eau de Parfum|m
Oriflame|Excite for Him|m|1
|Instruction (qutisi bilan)|m
Emporio Armani|Stronger With You Intensely|m
|Feelings (yozuvi noaniq)|w|1
Zara|Golden Decade|w
Oriflame|Amplified (body mist)|w|1
Calvin Klein|Beauty|w||100
Paco Rabanne|Olympéa|w|1
Burberry|My Burberry|w`;
const list=rows.split('\n').map((r,i)=>{const[brand,name,gender,check,ml]=r.split('|');return{id:i+1,brand,name,gender,check:!!check,sizes:ml?[+ml]:[30,50,75,100],prices:{},old:{},note:'',isNew:false,popular:false,best:false,img:`assets/images/products/${i+1}.jpg`}});
if(typeof module!=='undefined')module.exports=list;else g.PRODUCTS=list;
})(this);
