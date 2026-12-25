# Documentação do site do BioNano

- Site: https://lucasaraujobr.github.io/bionano/
- Código: https://github.com/LucasAraujoBR/bionano

O site é feito em HTML, CSS e JavaScript, sem instalação nem compilação. Para ver no computador, abra `index.html` no navegador.

| Quero | Vá para |
|---|---|
| Incluir pessoa, trabalho, notícia ou pergunta | [Atualizar o conteúdo](#atualizar-o-conteúdo) |
| Traduzir um texto | [Idiomas](#idiomas) |
| Colocar a mudança no ar | [Publicar](#publicar) |
| Entender ou mudar o código | [Arquivos](#arquivos) e [Como funciona](#como-funciona) |

## Atualizar o conteúdo

Quase tudo fica em [`assets/js/dados.js`](../assets/js/dados.js). Cada item é uma linha entre chaves, separada da próxima por vírgula. Para incluir algo, copie uma linha parecida e troque os valores.

Se o site ficar vazio depois de uma edição, procure vírgula ou aspas faltando na linha alterada.

### Pessoas (`pessoas`)

```js
{"nome": "Nome Completo", "tratamento": "", "grupo": "mestrado", "papel": "Mestrado, dissertação de 2026", "lattes": "0000000000000000", "email": "", "foto": ""},
```

| Campo | O que colocar |
|---|---|
| `grupo` | `coordenacao`, `doutorado`, `mestrado`, `graduacao` ou `colaboracao` |
| `lattes` | Só o número do fim do link `http://lattes.cnpq.br/NUMERO`. Vazio não aparece no site |
| `foto` | Caminho da imagem, como `assets/img/pessoas/nome.jpg`. Vazio mostra as iniciais |

### Trabalhos (`trabalhos`)

```js
{"tipo": "artigo", "ano": 2026, "titulo": "Título", "autores": ["Nome Completo", "Outro Autor"], "veiculo": "Nome da revista, v. 1", "alvo": "Câncer", "link": "https://doi.org/..."},
```

- `tipo`: `artigo`, `tese`, `dissertacao`, `tcc` ou `patente`.
- `alvo`: `Câncer`, `Vírus`, `Bactérias e fungos`, `Parasitas`, `Alimentos` ou `Outros`.
- `autores`: escreva o nome **igual** ao de `pessoas`. É isso que liga o trabalho à pessoa.
- **A ordem importa.** Coloque o trabalho novo antes dos outros do mesmo ano. O primeiro artigo da lista vira o destaque da página inicial, e os quatro seguintes aparecem abaixo dele.

As contagens da seção "O BioNano" se atualizam sozinhas.

### Notícias (`noticias`)

```js
{"titulo": "Título", "texto": "Uma ou duas frases.", "data": "janeiro de 2027", "foto": "assets/img/arquivo.webp", "foco": "50% 30%", "alt": "Descrição da foto", "link": "https://..."},
```

Aparecem no carrossel, na ordem da lista. `foto` pode ficar vazia. `foco` é opcional e ajusta o corte da imagem. `alt` descreve a foto para quem usa leitor de tela.

### Perguntas frequentes (`perguntas`)

```js
{"pergunta": "Pergunta?", "resposta": "Resposta.", "link": "publicacoes.html", "textoLink": "Texto do link"},
```

`link` e `textoLink` podem ficar vazios.

### Redes sociais (`redes`)

`rede` pode ser `instagram`, `linkedin`, `youtube`, `facebook`, `x` ou `site`. O ícone só aparece no rodapé quando há `link`.

### Linhas de pesquisa (`pesquisas`)

Cada item desenha o corte de um sensor. O artigo indicado precisa existir em `trabalhos`.

| Campo | Valores |
|---|---|
| `forma` (o alvo) | `dna-alvo`, `proteina`, `celula`, `virus`, `bacteria` |
| `camadas` (de cima para baixo) | lista de `["papel", "desenho", "nome"]` |
| papel | `reconhecimento`, `nanomaterial`, `filme` |
| desenho | `dna`, `lectina`, `proteina`, `peptideo`, `compositos`, `esferas`, `tubos`, `pontos`, `filme` |
| `artigo` | DOI, sem `https://doi.org/` |

O eletrodo entra sozinho na base. O reconhecimento deve ser a primeira camada.

### O que fica no HTML

- **Título da abertura e seção "O BioNano":** em `index.html`.
- **Apoio e fomento:** em `index.html`. As frases "Citado nos 10 artigos" são escritas à mão, então revise-as ao incluir artigos. As logos ficam em `assets/img/apoio/`.
- **Menu e rodapé:** repetidos em `index.html`, `equipe.html` e `publicacoes.html`. Mude nos três, inclusive o ano dos direitos reservados.

## Idiomas

As traduções ficam em [`assets/js/idiomas.js`](../assets/js/idiomas.js), uma linha por texto:

```js
['Texto em português', 'Text in English', 'Texte en français'],
```

- O português precisa estar **idêntico** ao que aparece no site, com a mesma pontuação.
- Sem tradução, o texto continua em português nos outros idiomas.
- Se o texto tiver apóstrofo, use `’` em vez de `'`.
- Títulos de trabalhos e nomes de pessoas não são traduzidos.
- Datas ("janeiro de 2027"), contagens e textos como "Mestrado, dissertação de 2026" são traduzidos por regras no fim do arquivo.

Para mandar um link já em outro idioma, acrescente `?lang=en` ou `?lang=fr` ao endereço.

## Publicar

Na pasta do projeto:

```
git add -A
git commit -m "Descreva a mudança"
git push origin main main:gh-pages
```

A mudança aparece em um ou dois minutos. `main` guarda o código e `gh-pages` é a versão que o GitHub Pages mostra; o último comando atualiza as duas. Se a página não mudar, recarregue com Ctrl+F5.

O repositório é público. Tudo o que for enviado, inclusive fotos e o histórico, pode ser visto por qualquer pessoa.

**Outro endereço:** se o site mudar de lugar, atualize a linha `og:image` no início dos três arquivos HTML. Ela define a imagem mostrada quando o link é compartilhado.

## Arquivos

```
index.html           página inicial
equipe.html          pessoas, trabalhos e Lattes
publicacoes.html     acervo com busca e filtros
assets/
  css/site.css       aparência
  js/dados.js        conteúdo
  js/idiomas.js      traduções
  js/site.js         monta as páginas a partir dos dados
  js/molecula.js     animação da logo
  img/divisorias/    faixas entre as seções
  img/apoio/         logos das instituições
  fonts/             STIX Two Text e Hanken Grotesk
logo.jpg             logo original
```

## Como funciona

- **Montagem:** `site.js` lê `dados.js` e preenche as páginas. O site precisa de JavaScript para mostrar as listas.
- **Animação:** `molecula.js` usa as posições exatas da logo original. Alterna entre a logo e as moléculas gigantes, reage ao mouse e para quando sai da tela. Fica parada para quem ativa "reduzir movimento" no sistema.
- **Moléculas da equipe:** cada átomo é um trabalho da pessoa em `dados.js`, e a cor indica o tipo.
- **Divisórias:** cada faixa é uma camada dos sensores: filme condutor, DNA, grafeno, peptídeo, nanotubo e lectina.
- **Busca:** termos em português, inglês e francês encontram os mesmos trabalhos. Os sinônimos estão em `SIN`, no `site.js`.
- **Idioma:** a escolha fica salva no navegador do visitante.

### Aparência

| Item | Valor |
|---|---|
| Violeta do texto | `#25063F` |
| Violeta do banner | `#25013C` |
| Ciano, coral | `#19C4E8`, `#FF5A4F` |
| Vermelho do alvo nos desenhos | `#C7352B` |
| Fundo alternado das seções | `#F1F2F7` |
| Títulos | STIX Two Text |
| Textos e menus | Hanken Grotesk |

As cores principais ficam no início do `site.css`.

## Origem do conteúdo

| Conteúdo | Fonte |
|---|---|
| Artigos e financiadores | [Europe PMC](https://europepmc.org) |
| Teses, dissertações, patentes, a maioria dos TCCs e os números do Lattes | [Repositório da UFPE](https://repositorio.ufpe.br) |
| Notícias, fotos e dois TCCs de 2026 | Instagram [@bionanoufpe](https://www.instagram.com/bionanoufpe/), [@bionanoconecta](https://www.instagram.com/bionanoconecta/), [@oxnano](https://www.instagram.com/oxnano/) e @jornadabqf |
| Coordenação | [Departamento de Bioquímica da UFPE](https://www.ufpe.br/dbioq) |
| Logos do apoio | Sites oficiais de CNPq, CAPES, FACEPE e Finep; brasão da UFPE no Wikimedia Commons |
| Desenhos dos sensores | Montados a partir dos títulos e resumos dos artigos, sem escala |

O levantamento foi feito em dezembro de 2026.
