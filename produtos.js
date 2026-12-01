const P=[
["paleta","Paleta de Sombras Yeon Collect Conexão",59.90],
["mascara","Máscara para Cílios Lash Charm",39.90],
["gloss","Gloss Labial Avon Yeon",29.90],
["balm-rosa","Balm Labial Yeon Charm Autoestima",24.90],
["florescer","Paleta de Sombras Yeon Collect Florescer",54.90],
["blush","Duo Blush & Iluminador Yeon Glow Inseparáveis",44.90],
["balm-azul","Balm Labial Yeon Charm Amizade",24.90],
["balm-lilas","Balm Labial Yeon Charm Identidade",24.90],
["kit-chaveiro","Kit Lucky Charms Yeon",34.90],
["sacola","Sacola de Presente Avon Yeon",19.90],
["necessaire","Necessaire Yeon Sempre Eu",null]];
const f=v=>"R$ "+v.toFixed(2).replace(".",",");
function render(el,max){
 el.innerHTML=P.slice(0,max).map(p=>`<div class="card"><div class="ph"><span class="badge">lançamento</span><img src="img/${p[0]}.png" alt="${p[1]}"></div><div class="in"><h3>${p[1]}</h3>`+(p[2]?`<span class="pr">${f(p[2])}</span><span class="par">ou 3x de ${f(p[2]/3)} sem juros</span><button class="add">comprar</button>`:`<span class="pr off">Indisponível</span><span class="par">Produto não disponível para compra</span><button class="add dis" disabled>indisponível</button>`)+`</div></div>`).join("");
}
function thanks(){
 let m=document.getElementById("thx");
 if(!m){m=document.createElement("div");m.id="thx";
  m.innerHTML=`<div class="box"><div class="em">💖</div><h3>Obrigada por conhecer um pouco do nosso projeto!</h3><p>Este site é um projeto ilustrativo de graduação da UNITAU, criado para apresentar a linha Avon Yeon. Nenhuma compra é realizada de verdade e nenhum dado é coletado.</p><p>Esperamos que, um dia, este projeto possa ser viabilizado e que a linha Yeon chegue a muitas pessoas, cada uma do seu jeito e na sua fase. Agradecemos de coração pela visita, pela atenção e por embarcar nessa ideia com a gente.</p><button id="thxb">continuar navegando</button></div>`;
  document.body.appendChild(m);
  m.addEventListener("click",e=>{if(e.target===m||e.target.id==="thxb")m.classList.remove("on")});}
 m.classList.add("on");
}
document.addEventListener("click",e=>{if(e.target.classList.contains("add")&&!e.target.disabled)thanks()});
