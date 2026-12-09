## Equipe

- Hélio de Siqueira
- Sabrina Holanda
- Thiago Barreto

## Instituição

- **Instituição** — UNIESP
- **Curso** — Sistemas para Internet
- **Disciplina** — Qualidade de Software
- **Professor** — Ângelo F. Dias


## Seleção Técnica Final – Automação de Qualidade

Projeto desenvolvido para a avaliação final da disciplina de Qualidade de Software. Automatiza 15 testes funcionais ponta a ponta (E2E) utilizando JavaScript, Cypress e a estrutura nativa do Mocha (`describe`, `context` e `it`).

## Sistema testado

O sistema testado foi o [Project Gutenberg](https://www.gutenberg.org/), uma biblioteca digital pública.

Os testes utilizam duas obras como referência: Dom Casmurro, de Machado de Assis (eBook nº 55752), usado nos cenários de busca, consulta à ficha bibliográfica e leitura online. Pride and Prejudice, de Jane Austen (eBook nº 1342), usado para validar o envio de uma busca pelo botão Go!.

Os testes estão organizados em três grupos: Busca no catálogo, Ficha bibliográfica e Leitura e formatos.

## Regras de negócio

| ID | Funcionalidade | Comportamento esperado |
| --- | --- | --- |
| RN01 | Busca por título | A busca aceita o título completo ou parte dele e apresenta obras correspondentes. Selecionar um resultado abre a ficha da obra escolhida. |
| RN02 | Busca por autor | A busca pelo nome do autor apresenta obras associadas a ele. |
| RN03 | Busca sem correspondência | Quando o termo não corresponde a nenhum registro, o catálogo informa que a busca não encontrou resultados. |
| RN04 | Envio da busca | O usuário pode enviar a busca pela tecla Enter ou pelo botão **Go!**. |
| RN05 | Ficha bibliográfica | A ficha identifica a obra e apresenta seus dados bibliográficos, incluindo título, autor, idioma e número do eBook. |
| RN06 | Catálogo do autor | O link do autor na ficha abre a lista de obras associadas ao autor. |
| RN07 | Leitura online | A ação **Read online now** na ficha abre a versão de leitura da obra no navegador. |
| RN08 | Navegação interna | O atalho de índice leva ao sumário do livro, e os links do sumário levam aos respectivos capítulos. |
| RN09 | Formatos do eBook | Quando a obra tem versões em EPUB3 e texto simples UTF-8, a ficha apresenta links para os arquivos correspondentes. |

## Casos de teste

| Caso | Regra | O que é testado | Resultado esperado |
| --- | --- | --- | --- |
| CT01 | RN01, RN04 | Buscar **Dom Casmurro** com Enter e selecionar o resultado. | O catálogo exibe o livro. Ao selecionar o resultado, abre a ficha `/ebooks/55752` com **Dom Casmurro** no título. |
| CT02 | RN02 | Buscar **Machado de Assis**. | **Dom Casmurro** aparece entre os resultados. |
| CT03 | RN01 | Buscar pelo termo parcial **Casmurro**. | **Dom Casmurro** aparece entre os resultados. |
| CT04 | RN03 | Buscar pelo termo sem correspondência `zzzxqv0987654321`. | O catálogo exibe **No records found.** |
| CT05 | RN04 | Digitar **Pride and Prejudice** e enviar pelo botão **Go!**. | **Pride and Prejudice** aparece entre os resultados. |
| CT06 | RN05 | Abrir diretamente a ficha do eBook 55752. | O título da página contém **Dom Casmurro**. |
| CT07 | RN05 | Conferir o campo **Author**. | O campo identifica **Machado de Assis** como autor. |
| CT08 | RN05 | Conferir o campo **Language**. | O campo informa **Portuguese**. |
| CT09 | RN05 | Conferir o campo **eBook-No.**. | O campo exibe **55752**. |
| CT10 | RN06 | Abrir o link de Machado de Assis na ficha. | O catálogo do autor é aberto e lista **Dom Casmurro**. |
| CT11 | RN07 | Acionar o botão de leitura online na ficha. | O navegador abre a versão HTML de **Dom Casmurro** e exibe o título da obra. |
| CT12 | RN08 | Acionar o atalho **Indice** no leitor. | A navegação chega à âncora `#INDICE` e exibe o cabeçalho do índice. |
| CT13 | RN08 | Selecionar **II** no índice. | A navegação chega à âncora `#II` e exibe o título **Do livro.** |
| CT14 | RN09 | Conferir o link de EPUB3 na ficha. | O link fica visível e aponta para `/ebooks/55752.epub3.images`. |
| CT15 | RN09 | Conferir o link **Plain Text** na ficha. | O link aponta para `/ebooks/55752.txt.utf-8`. |

| Integrante | Arquivo | Casos |
| --- | --- | --- |
| Thiago Barreto | `busca.cy.js` | CT01–CT05 |
| Hélio de Siqueira | `ficha.cy.js` | CT06–CT10 |
| Sabrina Holanda | `leitura.cy.js` | CT11–CT15 |

## Instalação e execução local

**Pré-requisitos**: Git, Node.js 24 com npm. O Chrome é necessário para os comandos que usam `--browser chrome`.

Na raiz do projeto, instale as dependências com `npm ci`. O comando usa as versões registradas no `package-lock.json`.

```powershell
git clone https://github.com/SabrinaHF/VA02-PROJECT-GUTENBERG.git
cd VA02-PROJECT-GUTENBERG
npm.cmd ci
```

### Executar os 15 cenários pelo terminal

```powershell
npx.cmd cypress run --spec "cypress/e2e/project-gutenberg/**/*.cy.js"
```

O resumo `Run Finished` mostra a contagem por arquivo e o total da execução. Na suíte completa, os três arquivos somam **15 cenários**.

### Abrir a interface interativa

```powershell
npx.cmd cypress open
```

Selecione **E2E Testing**, escolha o navegador e abra um dos arquivos do Gutenberg.

### Gravar a execução

```powershell
npx.cmd cypress run --browser chrome --headed --config video=true --spec "cypress/e2e/project-gutenberg/**/*.cy.js"
```

`--headed` mostra o Chrome durante a execução. `--config video=true` ativa a gravação. O Cypress salva um vídeo para cada arquivo de teste em `cypress/videos/` e exibe os caminhos no terminal.




