# Kit Kayto Sushi · site + montador
Cópia da versão 2 publicada em https://kayto-sushi.wisedesign.chatgpt.site. O original continua no ar, sem alterações.

## Pra testar
1. Extraia o ZIP. Abra um terminal dentro de `Kit-Kayto-Montador`.
2. Rode `python -m http.server 8080 --directory site` (use `python3` se necessário).
3. Abra http://localhost:8080. Não abra o index.html direto pelo explorador: os módulos JavaScript precisam ser servidos por HTTP.
4. No celular, você já pode testar o link público acima. Para hospedar uma cópia, envie o conteúdo de `site/` a uma hospedagem estática. Não precisa instalar pacotes nem compilar.

## Pra criar outro montador
Mande este ZIP com `PROMPT-PARA-O-AMIGO.txt` para seu amigo. Ele pode preencher o briefing e usar o mesmo texto com Claude ou Codex. A base é HTML, CSS e JavaScript, sem dependência de framework.

| Onde mexer | O que tem ali |
|---|---|
| `site/index.html` | Capa, navegação, história, rodapé e estrutura da área “Minha caixa”. |
| `site/kayto.css` | Paleta e composição da Kayto, responsividade, efeitos e layout da bandeja. |
| `site/style.css` e `site/reference.css` | Base visual do montador e estilos de apresentação. |
| `site/data.js` | Peças, extras, preços em centavos, embalagens e capacidades. |
| `site/bento.js` | Posição de cada divisão na bandeja vermelha; coordenadas em porcentagem da imagem. |
| `site/app.js` | Escolha das peças, etapas, montagem visual e envio do combinado à caixa. |
| `site/kayto.js` | Cardápio, fotos compostas e a caixa compartilhada com o montador. |
| `site/menu-cart.js` | Adaptador de sacola do montador. |
| `site/img/` | Imagens, logo, fonte e licença da fonte. |

### Como adaptar sem quebrar
- Trabalhe numa cópia. Troque os textos, a marca, a paleta e as imagens. Para a bandeja nova, atualize as posições em `bento.js` e confira também o modo ao vivo. Não mantenha os encaixes de um recipiente diferente.
- Relacione cada ID do catálogo com a imagem certa. Use as fotos do cliente com autorização e preserve a proporção dos produtos. Não reutilize a marca Kayto como se fosse de outro restaurante.
- Ao trocar regras, confira capacidade, mínimos, unidades, preços e as opções em frio/quente. O pedido montado e o pedido do cardápio devem cair na mesma caixa.
- Comece pelo teste no celular: bandeja e disco completos, pratos dentro, fotos legíveis, mão com hashi sem pressa. Depois monte uma caixa, adicione um produto avulso, altere quantidades e leia o total.

### O que é só demonstração
A caixa funciona no navegador e fica guardada localmente. Não há backend, pagamento, WhatsApp, envio à cozinha ou pedidos reais. O ZIP não inclui o Haikara, a hamburgueria, os testes de Blender/Three.js nem um fluxo de mesa/delivery pronto. As instruções incluem como planejar esses dois modos para uma futura adaptação.

A fonte Anton mantém sua licença no pacote. Antes de publicar um novo projeto, confira a permissão das imagens e da marca usadas.
