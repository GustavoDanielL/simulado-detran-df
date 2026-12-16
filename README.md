# Simuladão DETRAN-DF

Simulado da prova teórica da CNH no formato do DETRAN-DF (nova CNH, Resolução Contran 1.020/2025). São **30 questões**, com **4 alternativas** e **20 acertos** para passar. A prova dura **80 minutos**.

## O que tem

- **5 provas de 30 questões** (150 no total), uma **prova surpresa** com 30 sorteadas e o **simuladão completo** com as 150.
- **Modo prova:** cronômetro de 80 minutos, gabarito só no final.
- **Modo estudo:** corrige na hora, explica a resposta e mostra a **fonte oficial** (artigo do CTB, manual do Contran, cartilha oficial).
- **Leitura: tudo que cai:** resumo do conteúdo do curso teórico, nos 4 blocos da Portaria Senatran 923/2025, com links para os textos oficiais. A mesma leitura está em [`LEITURA.md`](LEITURA.md).
- **No resultado:**
  - acertos por tema;
  - gabarito comentado, com os erros primeiro;
  - botão para treinar só as que você errou.

## Como abrir

Abra o `index.html` no navegador, sem precisar instalar nada.

## Estrutura

```
index.html                  app (HTML + CSS + JS, sem dependências)
dados/questoes.js           as 150 questões, com a fonte oficial de cada uma
dados/fontes.js             lista das fontes oficiais (nome + link)
dados/leitura.js            material de leitura em Markdown
LEITURA.md                  a leitura em Markdown (gerada)
scripts/gerar-leitura-md.js gera o LEITURA.md a partir de dados/leitura.js
```

Formato de cada questão em `dados/questoes.js`:

```
[tema, pergunta, CORRETA, errada, errada, errada, explicação, idDaFonte, referência]
```

A correta fica sempre na 3ª posição, e o app embaralha as alternativas a cada tentativa. Depois de editar `dados/leitura.js`, rode `node scripts/gerar-leitura-md.js`.

## Fontes oficiais

| Fonte | Link |
|---|---|
| Código de Trânsito Brasileiro (Lei 9.503/1997), compilado | https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm |
| Resolução Contran 1.020/2025 | https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf |
| Portaria Senatran 923/2025 (conteúdo do curso) | https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/portarias/2025/Portaria9232025.pdf |
| MBST Vol. I – Regulamentação | https://www.gov.br/dnit/pt-br/rodovias/operacoes-rodoviarias/faixa-de-dominio/regulamentacao-atual/microsoft-word-01-mbst-vol-i-sin-vert-regulamenta_347_343o.pdf |
| MBST Vol. IV – Sinalização Horizontal | https://www.gov.br/transportes/pt-br/pt-br/assuntos/transito/arquivos-senatran/educacao/publicacoes/manual_vol_iv_2.pdf |
| Direção Defensiva – conteúdo mínimo do exame (Detran-PR) | https://www.detran.pr.gov.br/Pagina/Conteudo-minimo-para-exame-teorico |
| Noções de Primeiros Socorros no Trânsito (ABRAMET/Denatran) | https://detran.es.gov.br/Media/detran/Servicos/Habilitacao/Cartilha%20Primeiros%20Socorros.pdf |
| Exame teórico no DF (Agência Brasília) | https://agenciabrasilia.df.gov.br/w/nova-cnh-mais-de-3-mil-exames-teoricos-foram-realizados-no-distrito-federal |

## Aviso

As questões **não** são as do Banco Nacional de Questões da Senatran, que não é publicado. Elas foram escritas com base nos textos oficiais acima, no mesmo formato e com os mesmos temas. Para treinar com o simulado oficial, use o app **CNH do Brasil**.
