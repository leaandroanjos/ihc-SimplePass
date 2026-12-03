# SimplePass

Protótipo de um gerenciador de senhas acessível, pensado para pessoas idosas e para pessoas com deficiência visual, auditiva ou daltonismo.

Trabalho final da disciplina **Interação Humano-Computador** — UFABC, Grupo INTERA, Profa. Juliana Braga.

**Equipe:** Israel Pereira Batista Belchior de Lima · Gustavo Jun Miyamoto Hassegawa · Leandro dos Anjos · Tales Mavridis Bartolome

## Como abrir

Não precisa instalar nada. Baixe o repositório e abra o `index.html` no navegador.

Para publicar online, ative o **GitHub Pages** em *Settings → Pages → Deploy from a branch → main / (root)*.

## Estrutura

```
index.html          estrutura da página
css/style.css       estilos, temas (claro, escuro, contraste) e modos para daltônicos
js/mock-data.js     dados de exemplo: contas e responsáveis fictícios
js/app.js           telas, ajustes de acessibilidade, audiodescrição e tutoriais
```

Todos os dados são **mockados**. Não há servidor nem banco de dados: as senhas de exemplo ficam em `js/mock-data.js`, e o que você muda na tela volta ao padrão quando a página é recarregada. Só as preferências de acessibilidade ficam salvas no navegador (`localStorage`).

## O que o protótipo tem

- **Minhas Senhas:** cada conta mostra o tipo (Governo, Banco, Saúde...), desenhos de "para que serve" e aviso de conta importante. Botões Ver, Copiar, Alterar senha e Excluir, sempre com ícone e texto.
- **Adicionar e alterar senha:** validação campo a campo, lista de regras ao vivo e opção de criar uma senha forte.
- **Responsáveis:** convite para familiares com permissões escolhidas pela pessoa. Nada vem marcado por padrão.
- **Tutoriais passo a passo:** adicionar senha, alterar senha e trocar o PIN de acesso.
- **Recuperar acesso:** guia para recuperar a senha do GOV.BR por reconhecimento facial, banco, e-mail ou SMS.
- **Audiodescrição:** botão "Ouvir" em todas as telas, com texto junto da voz. Senhas, usuários e PIN nunca são lidos.
- **Ajustes de acessibilidade:** tema, três níveis de contraste, modos para daltônicos, texto até 200%, tipo de letra, espaçamento, avisos visuais com vibração, lupa e botões maiores.
- **Libras:** aviso de que a versão final terá leitura em Libras.

## Acessibilidade

O projeto segue a **WCAG 2.2 nível AA** e foi auditado com a Biblioteca **MobileDU** (Grupo INTERA/UFABC). Na auditoria, as diretrizes não atendidas caíram de 22 para 0.

## Limitações

- É um protótipo: não guarda senhas de verdade e não deve ser usado com dados reais.
- A tradução em Libras (VLibras) ainda não está integrada.
- As telas do guia do GOV.BR são ilustrações simplificadas, não imagens oficiais.
