<!--
Sync Impact Report
Version change: (template, unversioned) → 1.0.0
Modified principles: none (initial adoption)
Added sections: Core Principles (I–III), Restrições Adicionais, Fluxo de Trabalho, Governance
Removed sections: none (template slots 4 and 5 dropped; only three principles were requested)
Follow-up TODOs: none
-->
# MDS-SDD-Quiz Constitution

## Core Principles

### I. Código simples e legível
O código MUST ser escrito para ser lido por outra pessoa sem explicação adicional.
- Nomes descritivos; funções curtas com uma única responsabilidade.
- Preferir a solução mais direta que cumpra o requisito; evitar truques e construções obscuras.
- Comentários MUST explicar apenas o "porquê" que o código não mostra.

Racional: o código é lido muito mais vezes do que é escrito; a legibilidade reduz erros e custo de manutenção.

### II. Design responsivo
Toda a interface MUST funcionar e ser utilizável em ecrãs de telemóvel, tablet e desktop.
- Abordagem mobile-first; layouts fluidos (sem larguras fixas que provoquem scroll horizontal).
- Alvos de toque e texto MUST ser utilizáveis em ecrãs pequenos.
- Cada funcionalidade de UI MUST ser verificada em pelo menos uma largura pequena e uma grande antes de ser dada como concluída.

Racional: o quiz será usado em dispositivos variados; uma experiência quebrada num deles torna-o inutilizável.

### III. Sem over-engineering
Só se constrói o que o requisito atual exige (YAGNI).
- Sem abstrações, camadas, configuração ou dependências "para o futuro".
- Preferir a biblioteca padrão e o que já existe no projeto antes de adicionar uma dependência.
- Qualquer complexidade acrescida MUST ser justificada por escrito no plano (secção de complexidade).

Racional: a complexidade especulativa custa tempo agora e quase nunca é aproveitada.

## Restrições Adicionais

- A stack é a mais simples que satisfaça a especificação; uma nova dependência exige justificação no plano.
- Regras de pasta, logs e commits do projeto estão em `CLAUDE.md` e MUST ser respeitadas.

## Fluxo de Trabalho

- O trabalho segue o ciclo Spec Kit: especificar → planear → tarefas → implementar.
- Cada plano MUST verificar a conformidade com os três princípios (Constitution Check).
- Revisões MUST rejeitar código que viole um princípio sem justificação documentada.

## Governance

Esta constituição prevalece sobre outras práticas do projeto. Alterações exigem edição deste ficheiro com a razão da mudança, atualização da versão e do Sync Impact Report.

Versionamento semântico: MAJOR para remoção ou redefinição incompatível de princípios; MINOR para novo princípio ou secção, ou orientação materialmente expandida; PATCH para clarificações e correções de redação.

Conformidade: verificada em cada plano (Constitution Check) e em cada revisão de código.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12
