function header(active){
 const links=["a avon","ofertas do bem","carreiras","já sou consultora ⌄","quero ser consultora","quero ser afiliado","ajuda e contato","baixe o app","onde comprar","blog"];
 const cats=["trends","maquiagem","perfumaria","rosto","cuidados diários","cabelos","casa & estilo"];
 return `<div class="coupon"><div class="cp-in"><span class="cp-nav">‹ ●●●● ›</span><span class="cp-t">cupom para você <i></i></span><span class="cp-c"><b>🎟 PRIMEIRACOMPRA</b> 10% na sua primeira compra</span><span class="cp-b">copiar</span><span class="cp-x">✕</span></div></div>
 <div class="hd-bg">
 <div class="util">${links.map(l=>`<span>${l}</span>`).join("")}</div>
 <div class="hdr"><a href="index.html"><img class="logo" src="img/logo.png" alt="Avon"></a>
 <div class="search"><span>o que está buscando hoje?</span><i></i></div>
 <span class="hi"><small>olá!</small>entrar agora</span><span class="hi"><small>entrega</small>Informe seu CEP</span><span class="hi"><small>aproveitar</small>cashback</span>
 <span class="ic"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/></svg></span><span class="ic"><svg viewBox="0 0 24 24"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><b id="n">0</b></span></div>
 <div class="cats"><span class="fr">avon friday</span>${cats.map(c=>`<span>${c}</span>`).join("")}<a href="produtos.html"${active=="p"?' class="on"':''}>lançamentos</a><span>presentes</span><span>marcas</span></div>
 </div>`;
}
document.getElementById("hd").innerHTML=header(document.body.dataset.p);
