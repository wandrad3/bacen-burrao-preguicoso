# Memória de continuidade · edição 2
Atualizada em 31/12/2026. Vinte capítulos reescritos; blocos 1 e 2. O bloco 3 (nove capítulos, dois áudios) foi incorporado da branch acervo-bloco-3, ainda na edição 1; consultar os textos, roteiros e questões correspondentes antes de reescrever. Próximo recorte: 3a.1, conferir título e subitens no catálogo e no edital. A lista abaixo não certifica cobertura integral.
| ID | Forma e título didático | Limite da próxima rodada |
|---|---|---|
| 1a.1 | Diagnóstico por contraste — Uma falha ainda não é um incidente | Reservar avaliação formal, critérios, priorização e aceitação para 1a.2–1a.3. |
| 1a.2 | Decisão de governança — Quem pode aceitar o risco que sobrou? | Já definido inerente, residual, apetite e tolerância; não repetir definições em todo tratamento. |
| 1a.3 | Cálculo comentado — A matriz não decide sozinha | Matriz e perda esperada são exemplos; próximos capítulos aplicam contexto, não recapitulam a fórmula. |
| 1b.1 | Investigação de evidências — O scanner não conhece todo o banco | Cobertura e validação de inventário precedem pontuação e remediação. |
| 1b.2 | Priorização de carteira — Quatro sinais, uma decisão | CVE, CVSS, KEV e EPSS já distinguidos; próximos tratamentos podem usar os sinais sem defini-los novamente. |
| 1b.3 | Mudança controlada — Fechar chamado não é corrigir falha | Remediação, controle provisório e validação já tratados; gestão posterior exige evidências. |
| 1b.4 | Mapa de ameaças — A mesma perda, origens diferentes | Cenários de ameaça já classificados; não reapresentar ameaça e vulnerabilidade como aula introdutória. |
| 1c.1 | Escolha de estratégia — Quatro caminhos para um risco | Evitar, reduzir, transferir e aceitar já comparados; próxima aula documenta a decisão. |
| 1c.2 | Documento de auditoria — O plano que pode ser fiscalizado | Plano, responsável, prazo e verificação já apresentados; indicadores complementam, não substituem o plano. |
| 1c.3 | Painel de indicadores — Noventa e oito por cento não é segurança | Métricas de risco e desempenho já contrastadas. Voltar a elas somente em contexto específico. |
| 2a.1 | Comparação de equipes — Um exercício, três perspectivas | Red, blue e purple teams já comparados; testes autorizados e colaboração são pressupostos. |
| 2a.2 | Leitura de referência — Como ler uma linha do MITRE ATT&CK | Tática, técnica, subtécnica e procedimento já distinguidos; CTI acrescenta contexto. |
| 2a.3 | Investigação de inteligência — Uma pista vale mais com contexto | Inteligência, indicador, STIX e TAXII já abordados; não repetir siglas como introdução a SOC. |
| 2a.4 | Planejamento de teste — O que exatamente o exercício comprovou? | Escopo, autorização e critérios de teste já fixados; operações defensivas aplicam os resultados. |
| 2b.1 | Fluxo operacional — Uma central de operações é mais que um painel | Triagem, escalonamento e papel do SOC já tratados; ferramentas entram como meios. |
| 2b.2 | Mecanismo de decisão — SIEM observa, SOAR coordena | SIEM e SOAR já diferenciados, inclusive limites de automação. |
| 2b.3 | Matriz de visibilidade — Onde procurar cada evidência? | EDR/NDR/XDR e limites de telemetria já comparados; forense trata preservação. |
| 2c.1 | Laboratório forense conceitual — Preserve antes de interpretar | Preservação, cadeia de custódia e análise forense já tratadas. |
| 2c.2 | Linha do tempo do incidente — Conter não é erradicar | Rev. 2 histórica vs Rev. 3 vigente; contenção, erradicação e recuperação já diferenciadas. |
| 2c.3 | Métricas de qualidade — Menos alertas pode ser pior | Indicadores e aprendizado de incidentes concluem o bloco. Iniciar 3a.1 pelo cenário de desenvolvimento seguro, sem reabrir aula geral de riscos/SOC. |

## Perguntas e cenários já usados
Antes de criar uma questão nova ou caso, leia as fichas abaixo. Os casos são fictícios.

### 1a.1 — Uma falha ainda não é um incidente
Imagine que uma API de cadastro passou por uma revisão. A autorização de uma consulta está mal configurada. Ninguém demonstrou acesso indevido até agora. O Burrão já quer publicar um comunicado de vazamento. Antes de fazer isso, vamos separar o que sabemos daquilo que apenas pode acontecer.
Questão e armadilha: Um serviço apresenta falha de autorização, mas nenhum acesso indevido foi comprovado. Qual conclusão é tecnicamente adequada? Resposta C: A fraqueza foi identificada, não o dano. A avaliação combina contexto, ameaça, probabilidade e consequências; um alerta é evidência a investigar, não remediação.
Fontes: NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments; NIST Cybersecurity Framework 2.0

### 1a.2 — Quem pode aceitar o risco que sobrou?
Uma empresa fictícia usa uma plataforma para autorizar pagamentos. Na avaliação inicial, a fraude por credencial comprometida recebeu classificação alta, sem considerar controles. Depois de introduzir autenticação multifator, limitar privilégios e testar as regras, a exposição caiu. O gerente da tecnologia comemora. A área de risco pergunta: caiu até onde?
Questão e armadilha: O risco residual de fraude continua acima do limite vigente após a implementação de controles. Qual providência é mais adequada? Resposta B: A redução não satisfaz automaticamente o critério de aceitação. É preciso tratar o desvio conforme a governança, com evidência, responsável e decisão autorizada.
Fontes: NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments; NIST SP 800-39 — Managing Information Security Risk; MP/CGU — Manual de Gestão de Integridade, Riscos e Controles Internos (2017)

### 1a.3 — A matriz não decide sozinha
Pegue mentalmente uma folha de papel e desenhe três linhas e três colunas. Vamos construir uma matriz de risco sem fingir que todo banco utiliza a mesma fórmula. Neste exercício, probabilidade e impacto recebem notas de um a três. O produto gera um escore. Um e dois são baixos; três e quatro, moderados; seis e nove, altos.
Questão e armadilha: Uma matriz usa P × I; 1–2 baixo, 3–4 moderado e 6–9 alto. O risco residual tem P=2 e I=3. Qual conclusão procede? Resposta D: Dois vezes três dá seis, nível alto nesse método. A nota ordinal não é porcentagem, e risco residual pode ser alto.
Fontes: NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments; MP/CGU — Manual de Gestão de Integridade, Riscos e Controles Internos (2017)

### 1b.1 — O scanner não conhece todo o banco
Na reunião de segurança, o painel informa que noventa e nove por cento dos servidores estão atualizados. Você pergunta quantos servidores existem. Ninguém sabe ao certo. Essa única pergunta vale uma auditoria inteira: uma porcentagem sem população conhecida pode induzir a erro.
Questão e armadilha: Uma varredura de 100 ativos conhecidos terminou com 80 resultados válidos. Os demais falharam na autenticação. Qual interpretação é correta? Resposta C: Ausência de resultado não é evidência de segurança. Relate a cobertura sobre o universo definido, trate a lacuna e reavalie.
Fontes: CISA BOD 23-01 — referência técnica federal norte-americana, não obrigação brasileira; NIST Cybersecurity Framework 2.0; NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning

### 1b.2 — Quatro sinais, uma decisão
O Burrão recebeu dois chamados. O primeiro traz nota nove vírgula oito. O segundo traz oito vírgula dois e está em um portal crítico acessível pela internet. Qual deve ser corrigido primeiro? A resposta não cabe apenas nos números.
Questão e armadilha: A falha X possui CVSS Base 9,8 em laboratório isolado; Y possui 8,2 em serviço público crítico e consta no KEV. Qual decisão é defensável? Resposta B: A prioridade depende do risco institucional e das evidências; a nota Base não determina isoladamente a fila de tratamento.
Fontes: FIRST — CVSS 4.0 Specification; CVE Program — Overview; CISA — Known Exploited Vulnerabilities Catalog; FIRST — Exploit Prediction Scoring System

### 1b.3 — Fechar chamado não é corrigir falha
Imagine um serviço de atendimento que não pode ser atualizado até o fim do expediente. Uma falha foi confirmada. O time de redes restringe o acesso ao serviço e o chamado aparece como resolvido. Você assinaria essa baixa?
Questão e armadilha: Uma vulnerabilidade segue presente, mas um controle de rede restringe o acesso externo. O responsável deve: Resposta B: O bloqueio modifica exposição; não comprova a remoção da condição vulnerável. A baixa exige critérios e evidência.
Fontes: NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning; NIST Cybersecurity Framework 2.0

### 1b.4 — A mesma perda, origens diferentes
Um serviço crítico pode parar por fraude, pane de infraestrutura ou erro operacional. Se a consequência é a mesma, por que a classificação das ameaças importa? Porque as evidências e as defesas que fazem sentido mudam conforme a origem.
Questão e armadilha: Uma falha estrutural e uma ação adversarial podem interromper o mesmo serviço. O impacto estimado é igual. Qual critério permite priorizá-las corretamente? Resposta D: Classificação descreve natureza e orienta evidências; prioridade depende do risco de cada cenário.
Fontes: NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments; NIST Cybersecurity Framework 2.0

### 1c.1 — Quatro caminhos para um risco
Você é o gestor de um serviço legado que custa caro para manter e apresenta riscos recorrentes. A diretoria oferece quatro caminhos: desligá-lo, reforçar a proteção, contratar cobertura financeira ou conviver formalmente com o risco restante. Qual é a diferença entre essas respostas?
Questão e armadilha: Um banco contrata seguro para despesas de recuperação, mantendo obrigações de continuidade e atendimento. O seguro representa: Resposta E: O seguro redistribui perdas cobertas; impactos e obrigações não cobertos permanecem com a instituição.
Fontes: NIST SP 800-39 — Managing Information Security Risk; NIST Cybersecurity Framework 2.0; NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments

### 1c.2 — O plano que pode ser fiscalizado
Abra mentalmente um registro de risco. A descrição diz: corrigir problema em breve. Faltam o ativo, o evento, o responsável, o prazo, a evidência e o resultado esperado. Isso é uma intenção, não um plano capaz de sustentar acompanhamento.
Questão e armadilha: O executor registrou a ação como concluída, mas o teste de sucesso definido no plano falhou. Qual conduta é apropriada? Resposta C: A execução não comprova o resultado. O desvio deve permanecer registrado e tratado conforme a alçada e os critérios.
Fontes: NIST SP 800-39 — Managing Information Security Risk; NIST Cybersecurity Framework 2.0; NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning

### 1c.3 — Noventa e oito por cento não é segurança
Um painel mostra noventa e oito por cento de correções entregues no prazo. Outro informa dois serviços críticos acessíveis pela internet com vulnerabilidades prioritárias em aberto. Qual painel representa a realidade? Os dois podem estar certos.
Questão e armadilha: Uma unidade atingiu 98% de correções no prazo, mas manteve serviços críticos expostos com achados prioritários vencidos. Qual ação é mais adequada? Resposta B: KPI e KRI respondem a perguntas diferentes. O risco concentrado precisa aparecer na avaliação e orientar prioridade.
Fontes: NIST SP 800-55 Vol. 1 — Measurement Guide; NIST Cybersecurity Framework 2.0; CISA BOD 23-01 — referência técnica federal norte-americana, não obrigação brasileira

### 2a.1 — Um exercício, três perspectivas
São dez horas da manhã em um exercício autorizado. A equipe vermelha registra que executou o cenário combinado. A equipe azul não observa o evento esperado. Na reunião final, as duas descobrem que a coleta não incluía uma fonte necessária. Quem ganhou? A organização deveria ganhar, porque encontrou uma deficiência que pode corrigir.
Questão e armadilha: As equipes revisam juntas a emulação e o alerta, aprimoram a regra e repetem o cenário autorizado. A atividade exemplifica principalmente: Resposta A: A prática integra observações de emulação e defesa para validar melhorias; não exige uma terceira equipe permanente.
Fontes: NIST Glossary — Red Team; NIST Glossary — Blue Team; CISA — Red Team Assessment of a U.S. Critical Infrastructure Organization; NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment

### 2a.2 — Como ler uma linha do MITRE ATT&CK
Abra a matriz Enterprise do MITRE ATT&CK como quem consulta um mapa. Não procure uma sequência rígida de ataque. Procure a intenção tática e o comportamento que a evidência permite descrever.
Questão e armadilha: Um relatório associa um comportamento a T1087.002. Qual afirmação está correta? Resposta D: A classificação fornece vocabulário de comportamento; contexto e evidências determinam detecção, atribuição e cobertura.
Fontes: MITRE ATT&CK — FAQ; MITRE ATT&CK — T1087 Account Discovery

### 2a.3 — Uma pista vale mais com contexto
Chega um alerta setorial: um domínio pode estar associado a atividade maliciosa. O Burrão quer bloquear imediatamente. A equipe precisa saber se o indicador está atualizado, quem o observou, qual comportamento sustenta a hipótese e qual seria o efeito do bloqueio neste ambiente.
Questão e armadilha: Qual afirmação distingue corretamente STIX, TAXII e IOC? Resposta A: STIX estrutura os dados e TAXII os transporta; indicadores são pistas interpretadas com evidências e validade.
Fontes: NIST SP 800-150 — Guide to Cyber Threat Information Sharing; OASIS — STIX 2.1; OASIS — TAXII 2.1

### 2a.4 — O que exatamente o exercício comprovou?
Um responsável afirma que o sistema de detecção passou no teste porque o coletor recebeu a mensagem. Aponte a lacuna: receber uma mensagem não é o mesmo que reconhecê-la, gerar alerta ou tomar a decisão esperada.
Questão e armadilha: Um evento de teste apareceu no coletor, mas não gerou o alerta esperado. Qual conclusão é adequada? Resposta C: Cada objetivo requer evidência própria. Registre a lacuna de detecção, trate a causa e reteste.
Fontes: NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment; CISA — Red Team Assessment of a U.S. Critical Infrastructure Organization; NIST Cybersecurity Framework 2.0

### 2b.1 — Uma central de operações é mais que um painel
A central de segurança recebe um alerta vermelho de uma identidade ligada a um serviço essencial. A tela não fornece nome do ativo nem seu responsável. Se o analista simplesmente repassar o alerta, outra equipe perderá tempo para saber o que aconteceu. O SOC precisa sustentar decisões, não só encaminhar mensagens.
Questão e armadilha: A fonte de logs de um sistema crítico ficou indisponível e o SOC exibiu zero alertas dessa fonte. Qual tratamento é tecnicamente correto? Resposta B: A ausência de dados limita a conclusão. Restaure a visibilidade, examine o período e registre a incerteza.
Fontes: Microsoft Learn — Microsoft Sentinel (documentação de implementação); NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations; NIST SP 800-55 Vol. 1 — Measurement Guide

### 2b.2 — SIEM observa, SOAR coordena
Dois sistemas de autenticação registram eventos com nomes de campos diferentes. Um deles informa horário em uma zona local; o outro usa referência universal. Como cruzar os registros? Antes de falar sobre inteligência artificial ou automação, precisamos transformar os dados em algo comparável.
Questão e armadilha: Uma plataforma correlaciona autenticação e eventos de acesso; outra rotina enriquece o alerta e solicita aprovação antes da contenção. As funções predominantes são, respectivamente: Resposta D: Correlação pertence à função típica de SIEM; coordenação de ações e aprovações caracteriza SOAR. Produtos podem integrar as duas.
Fontes: Microsoft Learn — Microsoft Sentinel (documentação de implementação); Microsoft Learn — Automate responses with playbooks (documentação de implementação)

### 2b.3 — Onde procurar cada evidência?
Um analista dispõe de três pistas: um fluxo de rede fora do padrão, o processo associado àquela comunicação e uma atividade incomum de identidade registrada em outra ferramenta. Para entender o caso, ele precisa saber em qual ponto cada evidência foi coletada.
Questão e armadilha: A rede registrou uma comunicação suspeita. A investigação precisa identificar o processo da estação que iniciou o fluxo. Qual recurso é mais apropriado? Resposta C: A associação entre processo e conexão exige evidência de endpoint. A disponibilidade da informação depende do sensor e de sua cobertura.
Fontes: Microsoft Learn — Endpoint Detection and Response (implementação); Microsoft Learn — Defender XDR (implementação); Cisco — Network Detection and Response (referência de implementação)

### 2c.1 — Preserve antes de interpretar
Dois registros sobre um mesmo pagamento mostram horários diferentes. Um foi registrado em horário local, outro em tempo universal. Um colega sugere substituir manualmente os horários originais para que fiquem iguais. Essa alteração comprometeria a possibilidade de explicar posteriormente o que foi coletado.
Questão e armadilha: Os logs preservados usam referências de horário distintas. Qual procedimento mantém a cadeia de evidências? Resposta D: Preservar os valores originais sustenta verificabilidade; a normalização deve ocorrer de modo documentado no material de análise.
Fontes: NIST SP 800-86 — Integrating Forensic Techniques into Incident Response; NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations

### 2c.2 — Conter não é erradicar
Um serviço de pagamentos volta ao ar após a equipe isolar uma estação comprometida. O gestor quer declarar o incidente encerrado. O analista deve distinguir o que de fato foi demonstrado: a operação voltou parcialmente, mas a causa e o alcance ainda precisam ser avaliados.
Questão e armadilha: Qual alternativa caracteriza corretamente a SP 800-61 Rev. 3? Resposta B: A revisão de 2025 integra preparação, resposta e melhoria à gestão de riscos; as atividades técnicas continuam relevantes.
Fontes: NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations; NIST SP 800-61 Rev. 2 (2012) — referência histórica, substituída pela Rev. 3; NIST Cybersecurity Framework 2.0

### 2c.3 — Menos alertas pode ser pior
Após ajustar uma regra, o painel registrou metade dos alertas. A diretoria deseja comemorar. Você pergunta se a regra ainda detecta eventos realmente relevantes. Essa diferença entre volume e qualidade é central na melhoria contínua.
Questão e armadilha: Em teste com 40 ocorrências relevantes, uma regra detectou 32 e gerou mais 8 alertas indevidos. Qual afirmação é correta? Resposta C: 32/(32+8) = 80% para precisão; 32/(32+8) = 80% para sensibilidade neste conjunto. Os denominadores são conceitualmente diferentes.
Fontes: NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations; NIST SP 800-55 Vol. 1 — Measurement Guide; NIST Glossary — Incident
