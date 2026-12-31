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

## Continuidade — capítulos restantes (31/12/2026)

Os 79 novos capítulos completam o catálogo. Respeite seus recortes, exemplos e exercícios em futuras revisões; não volte a ensinar a introdução de outro capítulo.

### 3a.1 — A fraude que nasce antes do código
Na mesa de desenho de um aplicativo de crédito há três caixas: celular, servidor de operações e banco de dados. Antes de escrever uma linha de código, pergunte quais informações passam pelas fronteiras de confiança e quem pode solicitar cada operação. O que aconteceria se um cliente conseguisse consultar a proposta de outro? E se o serviço de análise recebesse um dado adulterado?
Questão e armadilha: Qual artefato demonstra melhor a integração de uma ameaça identificada no desenho ao desenvolvimento? Resposta C: O vínculo entre cenário, requisito, teste e evidência permite verificar a mitigação. Métricas de volume não demonstram o controle.
Fontes: NIST SP 800-218 — SSDF, versão 1.1; OWASP Top 10:2025; NIST Cybersecurity Framework 2.0

### 3a.2 — Uma senha válida não autoriza tudo
O cliente autenticado de um portal fictício consulta o próprio contrato. O identificador do contrato chega ao servidor como parâmetro. A interface mostra somente contratos daquele cliente, mas isso não é controle suficiente: a decisão precisa ser aplicada no servidor a cada objeto consultado. Quando falta essa verificação, existe risco de broken object level authorization, conhecido nas APIs como BOLA. Verificar autorização por função também é necessário; uma consulta comum não pode virar aprovação administrativa.
Questão e armadilha: Um usuário autenticado consegue consultar contratos de terceiros. Qual medida enfrenta a causa principal? Resposta D: A autenticação comprova identidade; a autorização por objeto decide se ela pode acessar o recurso.
Fontes: OWASP Top 10:2025; OWASP API Security Top 10:2023; NIST SP 800-218 — SSDF, versão 1.1

### 3a.3 — Quatro testes, quatro pontos cegos
Uma aplicação de cálculo de tarifas usa código próprio, dependências externas e configuração em execução. Antes de aprovar a versão, o auditor quer saber qual técnica observa cada parte. SAST examina código ou representações do código sem executar a aplicação em uso. Pode detectar caminhos entre entradas e operações perigosas, mas tem limitações diante de regras de negócio, reflexão e contexto externo.
Questão e armadilha: Qual técnica é mais diretamente voltada a identificar dependências de terceiros com versões vulneráveis? Resposta B: SCA inventaria e analisa componentes de software; pode ser combinada com outras técnicas.
Fontes: NIST SP 800-218 — SSDF, versão 1.1; OWASP Top 10:2025

### 3b.1 — Código como base consultável
Em uma revisão de código, o Burrão procura a palavra senha em todos os arquivos. A busca encontra comentários, mas perde uma falha em que uma entrada externa percorre vários métodos até uma operação sensível. CodeQL trabalha com uma representação consultável do código, permitindo formular consultas que expressam propriedades sintáticas, semânticas e fluxos.
Questão e armadilha: A característica central do CodeQL é: Resposta E: As consultas identificam propriedades do código e podem dar origem a alertas de code scanning.
Fontes: GitHub Docs — CodeQL; NIST SP 800-218 — SSDF, versão 1.1

### 3b.2 — Hotspot não é condenação
Dois itens aparecem no painel SonarQube de uma aplicação financeira. Um alerta aponta uma vulnerabilidade reconhecida pela regra. O outro indica um uso sensível que precisa de revisão. A segunda categoria, Security Hotspot, apresenta código relevante à segurança cujo risco depende do contexto. Um uso de criptografia, por exemplo, pode ser adequado ou inadequado conforme finalidade, parâmetros e gestão das chaves.
Questão e armadilha: O Security Hotspot representa necessariamente uma vulnerabilidade confirmada? Resposta A: A revisão contextual determina se existe problema e qual tratamento é adequado.
Fontes: SonarSource — Security Hotspots; SonarSource — Security-related rules

### 3b.3 — Quem pode levar uma mudança à produção?
Em um repositório de pagamentos, o mesmo usuário consegue escrever código, aprovar a própria alteração e iniciar uma publicação. O problema não está apenas no programa: está no processo que transforma código em software executado. GitHub Enterprise oferece recursos de controle e auditoria para repositórios, com diferenças entre hospedagem em nuvem e servidor e entre configurações e licenças.
Questão e armadilha: Qual combinação reduz melhor o risco de uma mudança não aprovada chegar à produção? Resposta B: A proteção precisa integrar código, automação e ambiente de publicação.
Fontes: GitHub — Securing builds; NIST SP 800-218 — SSDF, versão 1.1; GitHub Docs — CodeQL

### 3c.1 — O documento que tenta dar ordens
Considere um assistente fictício que responde perguntas sobre manuais do banco. Um documento recuperado contém uma instrução maliciosa dirigida ao modelo. O assistente não deve tratá-la como comando autorizado. Prompt injection direta vem da mensagem do usuário; indireta pode vir de páginas, arquivos ou conteúdo obtido por ferramentas. A mesma entrada pode parecer texto comum e tentar influenciar a ação do sistema.
Questão e armadilha: O assistente lê um PDF com instruções para transferir dados. Qual defesa reduz diretamente o impacto? Resposta C: A autorização e os limites de execução devem ser impostos por mecanismos externos ao modelo.
Fontes: NIST AI 600-1 — Generative AI Profile; OWASP GenAI Security Project — LLM Top 10; Lei nº 13.709/2018 — texto compilado

### 3c.2 — Aprovar IA exige mais que precisão
Um piloto classifica solicitações de clientes com alta taxa de acerto. O comitê de segurança recebe a proposta de disponibilizá-lo a todos os atendentes. Antes de aprovar, precisa saber quem será afetado, quais dados serão processados, quais falhas têm maior consequência e quem responde pela operação.
Questão e armadilha: No AI RMF, qual função caracteriza contexto, finalidade e riscos do sistema? Resposta D: Map contextualiza o sistema e seus riscos; Measure avalia, Manage trata e Govern sustenta as demais.
Fontes: NIST AI RMF 1.0; NIST AI 600-1 — Generative AI Profile; Lei nº 13.709/2018 — texto compilado

### 3c.3 — O modelo pode ser atacado em mais de um ponto
A equipe percebe que um classificador de documentos mudou o comportamento após uma atualização de dados. Isso não significa automaticamente erro de programação. Sistemas de IA têm superfícies próprias: preparação de dados, treinamento, componentes de terceiros, inferência, interfaces e integrações.
Questão e armadilha: A introdução de exemplos adulterados no conjunto de treinamento caracteriza principalmente: Resposta A: A ameaça visa alterar o comportamento aprendido a partir da manipulação dos dados.
Fontes: NIST AI 600-1 — Generative AI Profile; NIST AI RMF 1.0; OWASP GenAI Security Project — LLM Top 10

### 6a.1 — O que proteger: segredo, integridade ou autoria?
Um sistema envia instruções de pagamento entre duas instituições. Há três necessidades diferentes: impedir leitura por terceiros, perceber alterações e verificar a origem da instrução. Nenhum mecanismo deve ser escolhido apenas porque leva a palavra criptografia no nome.
Questão e armadilha: Qual mecanismo permite verificar uma assinatura sem entregar a chave de assinatura ao verificador? Resposta B: Usa-se a chave pública correspondente para verificar a assinatura gerada com a privada.
Fontes: NIST SP 800-57 Parte 1 Rev. 5 — Key Management; NIST — Post-Quantum Cryptography

### 6a.2 — O segredo guardado hoje pode ser lido amanhã
Uma instituição conserva informações cuja confidencialidade precisa durar vinte anos. Mesmo que não exista hoje um computador quântico capaz de quebrar as chaves utilizadas, um adversário pode coletar tráfego cifrado e guardá-lo. Se o mecanismo de estabelecimento de chaves for vulnerável a uma capacidade futura, parte desse material poderá ser decifrada. Esse cenário é chamado harvest now, decrypt later.
Questão e armadilha: Qual cenário exemplifica coleta agora e decifragem futura? Resposta C: O atacante conserva material cifrado na expectativa de obter capacidade de decifrá-lo posteriormente.
Fontes: NIST — Post-Quantum Cryptography; NIST — cronograma atualizado de transição criptográfica

### 6a.3 — Encapsular não é assinar
Em uma arquitetura nova, o engenheiro recebe três padrões NIST pós-quânticos publicados em 2024. Não escolha pela sigla mais bonita. FIPS 203 define ML-KEM, mecanismo de encapsulamento de chaves baseado em reticulados. Sua finalidade é estabelecer segredo compartilhado entre participantes; esse segredo pode alimentar uma estratégia de cifragem de dados. Não substitui diretamente toda cifragem simétrica.
Questão e armadilha: Qual associação está correta? Resposta D: ML-DSA corresponde ao FIPS 204 e tem finalidade de assinatura digital.
Fontes: NIST FIPS 203 — ML-KEM; NIST FIPS 204 — ML-DSA; NIST FIPS 205 — SLH-DSA; NIST — Post-Quantum Cryptography

### 6a.4 — Uma troca de algoritmo atravessa o banco
O inventário criptográfico de uma instituição encontra certificados em APIs, chaves usadas para assinatura de software, conexões com parceiros e arquivos históricos. O responsável quer iniciar a troca pelos sistemas mais novos. Mas novidade não é critério de risco.
Questão e armadilha: Qual critério auxilia a priorização de migração pós-quântica? Resposta E: A exposição futura e o tempo necessário à migração são elementos relevantes de risco.
Fontes: NIST — cronograma atualizado de transição criptográfica; NIST — Post-Quantum Cryptography; NIST SP 800-57 Parte 1 Rev. 5 — Key Management

### 6b.1 — A chave não precisa sair da caixa
Uma aplicação que assina instruções críticas poderia guardar a chave privada em um arquivo. Nesse desenho, qualquer processo com acesso ao arquivo amplia o risco de cópia. Um HSM, módulo de segurança criptográfica em hardware, fornece ambiente protegido para operações e gestão de chaves, conforme sua arquitetura e configuração.
Questão e armadilha: Qual propriedade caracteriza um desenho com chave privada não exportável no HSM? Resposta A: A operação pode ser realizada dentro da fronteira criptográfica, sujeita às políticas de uso.
Fontes: NIST FIPS 140-3 — módulos criptográficos; Microsoft — Azure Managed HSM; NIST SP 800-57 Parte 1 Rev. 5 — Key Management

### 6b.2 — Chave antiga não é chave esquecida
A chave de cifragem de um arquivo foi rotacionada ontem. Hoje alguém precisa ler um documento protegido no mês passado. Se a equipe destruiu a chave anterior sem planejar a recuperação, pode ter transformado um controle de segurança em indisponibilidade.
Questão e armadilha: Após rotacionar uma chave usada para cifrar dados históricos, qual medida evita perda indevida? Resposta B: Rotação não equivale automaticamente a destruição; o ciclo de vida considera os usos legítimos restantes.
Fontes: NIST SP 800-57 Parte 1 Rev. 5 — Key Management; NIST FIPS 140-3 — módulos criptográficos

### 6b.3 — Assinatura como operação remota
Um serviço de liquidação precisa assinar uma mensagem. Em vez de carregar a chave privada em memória própria, chama uma interface de um módulo criptográfico. A integração pode utilizar APIs de um KMS ou interfaces padronizadas como PKCS número onze, conforme a tecnologia. O desenho deve garantir que a identidade do serviço possa usar apenas a chave e as operações necessárias.
Questão e armadilha: O que é mais adequado quando a aplicação precisa assinar com chave não exportável? Resposta C: A interface deve permitir o uso autorizado dentro da fronteira criptográfica.
Fontes: Microsoft — Azure Managed HSM; NIST FIPS 140-3 — módulos criptográficos; NIST SP 800-57 Parte 1 Rev. 5 — Key Management

### 6c.1 — Privilégio não é um cargo vitalício
Uma conta de administração de banco de dados é compartilhada por cinco profissionais. O log mostra que a conta alterou uma configuração, mas não identifica a pessoa. A senha raramente muda, porque vários serviços dependem dela. Isso é um problema de governança de credenciais privilegiadas.
Questão e armadilha: Qual objetivo é central ao PAM? Resposta D: PAM controla o ciclo de acesso privilegiado e promove responsabilização individual.
Fontes: Microsoft — PAM para AD DS (referência de implementação); Microsoft Entra — Privileged Identity Management; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 6c.2 — Acesso só enquanto houver necessidade
Durante um plantão, uma analista precisa reiniciar um serviço crítico. Não necessita administrar todos os servidores durante meses. A política de menor privilégio concede somente direitos necessários à tarefa. Acesso just in time reduz o período da concessão; just enough administration reduz o alcance permitido. São dimensões complementares.
Questão e armadilha: Qual medida limita duração, e não somente extensão do privilégio? Resposta E: JIT limita o tempo no qual determinada autorização privilegiada está ativa.
Fontes: Microsoft Entra — Privileged Identity Management; NIST SP 800-63-4 — Digital Identity Guidelines; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 7a.1 — Prevenir, perceber e reagir
Uma ordem financeira indevida pode ser barrada antes de sua execução, detectada enquanto ocorre ou tratada depois do alerta. Classificar controles pela função ajuda a escolher combinações sem criar falsa sensação de proteção.
Questão e armadilha: Um sistema interrompe uma sessão comprometida após alerta validado. A ação é principalmente: Resposta E: A interrupção reage ao evento identificado; o alerta que a precede é detectivo.
Fontes: NIST SP 800-53 Rev. 5 — controles de segurança e privacidade; NIST Cybersecurity Framework 2.0

### 7a.2 — A proteção que não cai toda de uma vez
Desenhe mentalmente quatro camadas de um serviço de transferências: acesso do usuário, gateway, motor de decisão e persistência. A arquitetura de segurança define fronteiras, relações de confiança, fluxos, identidades e mecanismos que protegem esses componentes. Não é uma lista de produtos comprados.
Questão e armadilha: Qual desenho exemplifica defesa em profundidade? Resposta A: Camadas complementares reduzem a dependência de uma única barreira.
Fontes: NIST SP 800-53 Rev. 5 — controles de segurança e privacidade; NIST Cybersecurity Framework 2.0; NIST SP 800-207 — Zero Trust Architecture

### 7a.3 — Controle escrito, controle executado
A política determina que privilégios sejam revistos trimestralmente. A equipe apresenta o documento e afirma que o controle está implantado. Um auditor separa avaliação de desenho e avaliação de funcionamento. O desenho verifica se o controle, tal como definido, seria capaz de atingir o objetivo. O funcionamento verifica se ele realmente foi aplicado de maneira consistente.
Questão e armadilha: Qual evidência verifica melhor o funcionamento da revisão de acessos? Resposta B: Amostras e evidências de execução permitem verificar a operação, e não só o desenho.
Fontes: NIST SP 800-53A Rev. 5 — avaliação de controles; NIST SP 800-55 Vol. 1 — Measurement Guide; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 7a.4 — Comprar a solução certa para o risco
Uma área recebe orçamento limitado para melhorar segurança. Há três propostas: uma ferramenta de monitoramento ampla, reforço de acesso e modernização de backups. O fornecedor mais convincente nem sempre atende ao risco de maior consequência.
Questão e armadilha: Qual critério é mais adequado na seleção de solução de segurança? Resposta C: A seleção deve conciliar aderência ao contexto, redução de risco e viabilidade.
Fontes: NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments; NIST Cybersecurity Framework 2.0; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 7b.1 — Qual serviço deve voltar primeiro?
Uma falha simultânea afeta o serviço de pagamentos, o ambiente de relatórios e o portal interno. Todos os proprietários consideram suas aplicações prioritárias. A análise de impacto nos negócios, BIA, ajuda a fundamentar essa decisão.
Questão e armadilha: A BIA tem como foco principal: Resposta D: BIA avalia impactos da interrupção ao longo do tempo e necessidades de continuidade.
Fontes: NIST SP 800-34 Rev. 1 — Contingency Planning; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 7b.2 — Duas medidas que não se confundem
Um banco fictício sofre uma interrupção às dez da manhã. Seu objetivo de tempo de recuperação é duas horas. Seu objetivo de ponto de recuperação é quinze minutos. São RTO e RPO. O primeiro indica o intervalo objetivo para restabelecer a capacidade definida; o segundo indica até que ponto anterior ao evento se admite retornar, expressando a janela de perda tolerável de dados.
Questão e armadilha: Após falha às 15h, o serviço retorna às 16h, e recupera dados até 14h40. Qual resultado? Resposta E: O tempo mede interrupção até retomada; a janela mede diferença entre falha e último estado recuperado.
Fontes: NIST SP 800-34 Rev. 1 — Contingency Planning; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 7b.3 — Backup existe quando volta
Uma equipe comemora que o backup noturno terminou sem erro. No teste de restauração, descobre que a cópia contém dados incompletos e que a chave necessária está indisponível. O sucesso da tarefa de cópia não demonstra recuperação.
Questão e armadilha: Qual prática demonstra melhor a capacidade de recuperação? Resposta A: Um teste verifica se o dado e o processo realmente podem ser recuperados dentro dos objetivos.
Fontes: NIST SP 800-34 Rev. 1 — Contingency Planning; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 8a.1 — Programa não é política de um único órgão
Um órgão federal quer elevar sua maturidade em privacidade e segurança. Em vez de inventar cada instrumento do zero, pode recorrer ao Programa de Privacidade e Segurança da Informação, PPSI, conduzido no âmbito do Sistema de Administração dos Recursos de Tecnologia da Informação, SISP.
Questão e armadilha: Qual afirmação caracteriza corretamente o PPSI 2.0? Resposta B: O PPSI orienta privacidade e segurança com governança, controles e acompanhamento no âmbito definido.
Fontes: MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025; MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026)

### 8a.2 — Da diretriz ao controle implementado
Na gaveta de um órgão estão uma política de segurança, um procedimento de backup e relatórios de testes. Esses documentos não têm a mesma finalidade. Uma política estabelece princípios e orientações de alto nível; normas e procedimentos detalham regras e execução; evidências mostram o que ocorreu.
Questão e armadilha: Uma política de backup aprovada prova, sozinha, a efetividade da medida? Resposta C: A política é evidência de desenho e orientação, não prova integral do funcionamento.
Fontes: MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025; MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026)

### 8a.3 — Medir para escolher a próxima melhoria
Dois órgãos relatam o mesmo grau de maturidade global. O primeiro tem inventário inadequado; o segundo possui boa descoberta, mas não consegue recuperar dados de maneira confiável. A média esconde características bastante diferentes.
Questão e armadilha: Qual ação melhor transforma avaliação de maturidade em melhoria? Resposta D: O diagnóstico deve orientar ação concreta, responsável e acompanhamento.
Fontes: MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025; MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026); NIST SP 800-53A Rev. 5 — avaliação de controles

### 8b.1 — Política, estratégia e programa não são sinônimos
Quatro siglas aparecem juntas em um relatório federal. A PNSI, instituída pelo Decreto 12.572 de 2025, estabelece a Política Nacional de Segurança da Informação e sua governança no âmbito da administração pública federal. Considera proteção de informações e ativos, ambientes e pessoas ao longo do ciclo de vida. Abrange dimensões que não se restringem à tecnologia.
Questão e armadilha: Qual instrumento de 2025 organiza a estratégia vinculada aos objetivos da PNCiber? Resposta E: O Decreto 12.573/2025 institui a E-Ciber; a PNCiber fornece objetivos de política.
Fontes: Decreto 12.572/2025 — Política Nacional de Segurança da Informação; Decreto 11.856/2023 — Política Nacional de Cibersegurança; Decreto nº 12.573/2025 — E-Ciber; MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025

### 8b.2 — Privacidade tem dono e finalidade
Um serviço recebe dados de identificação para atender uma solicitação. Depois quer reutilizá-los para finalidade diferente. A LGPD exige que o tratamento tenha fundamento jurídico e observe princípios como finalidade, adequação, necessidade, segurança, prevenção e responsabilização.
Questão e armadilha: Quem toma as decisões relativas ao tratamento na definição da LGPD? Resposta A: A definição distingue controlador e operador, sem excluir obrigações dos demais agentes.
Fontes: Lei nº 13.709/2018 — texto compilado; ANPD — Comunicação de incidentes de segurança

### 8b.3 — Um incidente não mede tudo
Uma instituição comemora que recebeu menos alertas este trimestre. Outra registrou mais tentativas, mas reduziu o tempo de investigação. Qual evoluiu mais? A resposta depende de evidências de capacidade, cobertura e resultados.
Questão e armadilha: Por que a redução da quantidade de alertas não demonstra, por si só, maior capacidade? Resposta B: Indicadores exigem contexto, cobertura e evidências de resultado.
Fontes: MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025; NIST Cybersecurity Framework 2.0; NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations

### 8b.4 — A iniciativa que precisa sobreviver ao projeto
Uma equipe entrega um novo processo de segurança e encerra o projeto. Se ninguém assume operação, manutenção e revisão, a melhoria pode desaparecer após poucos meses. Governança de iniciativas estabelece direção, responsabilidades, priorização, acompanhamento e decisões.
Questão e armadilha: Qual evidência favorece a governança de uma iniciativa de segurança? Resposta C: Governança acompanha resultados e assegura responsabilidade pela capacidade após a entrega.
Fontes: MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025; MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026); NIST Cybersecurity Framework 2.0

### 4a.1 — Nuvem não é um único tipo de contrato
Uma equipe hospeda um servidor virtual, outra usa um banco de dados gerenciado e uma terceira contrata um aplicativo de correio. Todas usam nuvem, mas recebem camadas de serviço diferentes.
Questão e armadilha: Qual alternativa distingue corretamente multicloud e nuvem híbrida? Resposta B: Multicloud descreve pluralidade de provedores; arquitetura híbrida envolve combinação integrada de ambientes.
Fontes: Microsoft Azure — Shared responsibility; Microsoft Cloud Security Benchmark

### 4a.2 — O balde público que não era do provedor
Um serviço de armazenamento gerenciado tem uma configuração de compartilhamento inadequada. A equipe responsabiliza o provedor porque ele opera a infraestrutura. No modelo de responsabilidade compartilhada, isso não basta para atribuir responsabilidade.
Questão e armadilha: Um cliente torna público um recurso privado por configuração própria. Qual conclusão é correta? Resposta C: A responsabilidade depende do serviço; configuração e acesso normalmente continuam sob gestão do cliente.
Fontes: Microsoft Azure — Shared responsibility; Microsoft Cloud Security Benchmark; NIST Cybersecurity Framework 2.0

### 4a.3 — Quem entra, com que dispositivo, em qual condição?
Uma analista acessa um portal de gestão de nuvem a partir de uma estação corporativa. Minutos depois, uma tentativa surge de um dispositivo desconhecido. O controle de identidade não precisa tratar as duas solicitações da mesma maneira.
Questão e armadilha: Qual opção caracteriza acesso condicional? Resposta D: Conditional Access usa condições para aplicar controles, sem substituir a autorização do recurso.
Fontes: Microsoft Entra — Conditional Access; NIST SP 800-63-4 — Digital Identity Guidelines; Microsoft Cloud Security Benchmark

### 4a.4 — O recurso criado com padrão errado
Um banco fictício cria uma base de dados de homologação e uma carga de produção. Ambas recebem configurações copiadas de um ambiente de desenvolvimento. A base de produção fica acessível além do necessário e não tem política de recuperação apropriada.
Questão e armadilha: Qual medida trata diretamente o risco de repetir configuração insegura a cada implantação? Resposta E: Revisão e políticas automatizadas permitem controlar configurações antes e depois da implantação.
Fontes: Microsoft Cloud Security Benchmark; Microsoft Azure — Shared responsibility; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 4b.1 — A imagem leva mais que a aplicação
Um contêiner inicia em segundos. Isso não significa que esteja vazio ou seguro. Sua imagem contém aplicação e componentes necessários à execução, geralmente em camadas. O registro de imagens armazena e distribui esses artefatos. A origem, integridade e conteúdo precisam ser controlados.
Questão e armadilha: Por que apagar um segredo na última camada de uma imagem pode ser insuficiente? Resposta A: Camadas anteriores podem conservar conteúdo; segredos não devem ser incluídos no build.
Fontes: NIST SP 800-190 — Application Container Security; Docker Engine — Security; Kubernetes — Security Checklist

### 4b.2 — Quem pode criar um pod?
Um operador precisa consultar o estado de pods em um namespace. O administrador concede cluster-admin porque é mais rápido. A operação simples passa a permitir ações que não guardam relação com a tarefa. Essa é uma falha de autorização do orquestrador.
Questão e armadilha: Qual combinação permite conceder leitura de pods somente em um namespace? Resposta B: Role e RoleBinding podem limitar permissões ao namespace e aos recursos/verbos definidos.
Fontes: Kubernetes — Security Checklist; NIST SP 800-190 — Application Container Security

### 4b.3 — Uma parede lógica não é um firewall automático
Dois serviços vivem em namespaces distintos. Um deles trata dados sensíveis; o outro pertence a um ambiente de testes. A equipe presume que a comunicação entre eles está bloqueada. Em Kubernetes, essa conclusão depende das políticas de rede e do plugin de rede que as implementa.
Questão e armadilha: Qual mecanismo controla principalmente comunicações permitidas entre pods? Resposta C: NetworkPolicy define regras de rede; a execução depende do plugin de rede.
Fontes: Kubernetes — Network Policies; Kubernetes — Security Checklist; Red Hat OpenShift — Security and compliance

### 4c.1 — Do commit ao artefato confiável
Um pipeline compila a aplicação e envia uma imagem para o registry. Ele recebe token com acesso amplo ao código, credenciais de produção e permissão de publicação. Se uma etapa de terceiro for comprometida, essa combinação amplia o impacto.
Questão e armadilha: Qual evidência liga melhor o artefato implantado à execução analisada? Resposta D: Identificadores de conteúdo e proveniência permitem verificar a cadeia de produção.
Fontes: GitHub — Securing builds; NIST SP 800-218 — SSDF, versão 1.1; NIST SP 800-190 — Application Container Security

### 4c.2 — Construir, admitir e observar
Uma imagem aprovada no build é implantada em um cluster. Mais tarde surge comportamento inesperado de um processo. Isso demonstra que segurança em execução é uma dimensão diferente da análise anterior.
Questão e armadilha: Qual função é mais diretamente relacionada à segurança em tempo de execução? Resposta E: Runtime observa a execução real, além da análise feita antes do deploy.
Fontes: Kubernetes — Security Checklist; NIST SP 800-190 — Application Container Security; GitHub — Securing builds

### 5a.1 — Autorizar o caminho sem abrir o prédio inteiro
Um serviço de relatórios precisa consultar a base de leitura, mas não precisa acessar os servidores de administração. Segmentação separa ambientes e fluxos para limitar alcance e aplicar políticas. Exemplos são zonas de rede, sub-redes, VLANs e controles de tráfego entre segmentos. Uma divisão lógica sem regras adequadas pode não produzir isolamento efetivo.
Questão e armadilha: Qual característica distingue um firewall stateful de um filtro sem estado? Resposta A: A inspeção stateful considera informações sobre o estado do fluxo, além de atributos de pacotes.
Fontes: NIST SP 800-41 Rev. 1 — Firewalls; NIST SP 800-207 — Zero Trust Architecture; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 5a.2 — Alerta e bloqueio são decisões diferentes
Um sensor observa tráfego entre duas zonas críticas e gera alerta sobre um padrão suspeito. Ele está configurado para apenas monitorar. Outro componente encontra uma condição semelhante e bloqueia o fluxo. Essa diferença ajuda a distinguir IDS e IPS.
Questão e armadilha: Qual sistema tem como diferencial a capacidade de intervir automaticamente no tráfego conforme política? Resposta B: IPS adiciona prevenção/intervenção; IDS se concentra em detecção.
Fontes: NIST SP 800-94 — IDPS (fundamentos; publicação de 2007); NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations; NIST SP 800-41 Rev. 1 — Firewalls

### 5a.3 — A rede interna não dá passe livre
Um colaborador está conectado à rede corporativa. Isso não significa que todas as suas solicitações devam ser confiáveis. Zero Trust parte da ausência de confiança implícita baseada apenas em localização física ou de rede.
Questão e armadilha: Qual princípio é coerente com Zero Trust? Resposta C: Zero Trust não concede confiança implícita com base apenas em localização.
Fontes: NIST SP 800-207 — Zero Trust Architecture; Microsoft Entra — Conditional Access; NIST SP 800-63-4 — Digital Identity Guidelines

### 5b.1 — Entrar no sistema não é poder fazer tudo
Uma funcionária muda de setor de atendimento para auditoria. Sua identidade permanece a mesma, mas os direitos necessários mudam. Se a organização apenas adiciona permissões novas, privilégios antigos se acumulam.
Questão e armadilha: Uma funcionária muda de área. Qual procedimento reduz acúmulo de direitos? Resposta D: A mudança de função exige reavaliação dos direitos existentes e dos novos.
Fontes: NIST SP 800-63-4 — Digital Identity Guidelines; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 5b.2 — O centro de identidade do domínio
Uma estação Windows de uma organização integra um domínio. O usuário autentica-se com identidade administrada centralmente e recebe políticas de configuração. Active Directory Domain Services, AD DS, é um serviço de diretório que organiza objetos, como usuários, computadores e grupos, e fornece funções de autenticação e administração.
Questão e armadilha: Qual elemento do AD DS mantém o diretório e participa de autenticação e replicação? Resposta E: Os controladores prestam serviços essenciais do diretório e do domínio.
Fontes: Microsoft — Securing Active Directory; Microsoft — Securing domain controllers

### 5b.3 — O grupo que herdou poder demais
Uma conta aparentemente comum pertence a um grupo que, por associação indireta, recebe permissão administrativa. O inventário de contas privilegiadas baseado apenas no nome ou em um grupo conhecido não captura todo o risco.
Questão e armadilha: Qual abordagem detecta melhor privilégios indiretos? Resposta A: Permissões efetivas podem resultar de associações, heranças e delegações.
Fontes: Microsoft — Securing Active Directory; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade; NIST SP 800-63-4 — Digital Identity Guidelines

### 5b.4 — Proteger o controlador é proteger o domínio
Em um ambiente AD DS, o controlador de domínio concentra funções essenciais para identidade. Não deve ser administrado como uma estação comum de trabalho, usada para navegação, correio e tarefas variadas.
Questão e armadilha: Qual medida reduz risco de comprometimento de controladores de domínio? Resposta B: Controladores exigem proteção diferenciada devido à criticidade do diretório.
Fontes: Microsoft — Securing domain controllers; Microsoft — Securing Active Directory; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 5c.1 — Windows seguro é configuração verificável
Uma estação Windows 11 usada para análise de risco e um Windows Server de aplicações possuem necessidades diferentes. Ambos precisam de configuração segura, mas não necessariamente da mesma política. Uma baseline é conjunto de configurações de referência aprovado para função, versão e contexto.
Questão e armadilha: Como verificar aderência a uma baseline Windows? Resposta C: A avaliação exige evidência do estado aplicado, não apenas intenção.
Fontes: Microsoft — Windows Security Baselines; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade; Microsoft Learn — Endpoint Detection and Response (implementação)

### 5c.2 — Permissão de arquivo não encerra a análise
Uma aplicação em Red Hat Enterprise Linux tenta abrir um arquivo que parece possuir permissões Unix suficientes. Ainda assim, o acesso pode ser negado por SELinux. O sistema combina mecanismos que controlam aspectos distintos da execução.
Questão e armadilha: Qual afirmação é correta sobre SELinux enforcing? Resposta D: O controle obrigatório complementa as decisões discricionárias.
Fontes: Red Hat Enterprise Linux 9 — Security hardening; NIST SP 800-53 Rev. 5 — controles de segurança e privacidade

### 5c.3 — Patches, endpoints e dados no mesmo plano
Uma atualização de segurança está disponível para servidores e estações. A equipe aplica primeiro aos sistemas de teste, mas um grupo de endpoints remotos continua sem receber correções. O relatório diz que noventa e cinco por cento dos dispositivos gerenciados estão atualizados. A palavra gerenciados importa.
Questão e armadilha: Qual ação demonstra melhor que o patch foi efetivado? Resposta E: A validação confirma que a atualização atingiu o estado esperado.
Fontes: NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning; Microsoft — Windows Security Baselines; Red Hat Enterprise Linux 9 — Security hardening; Microsoft Learn — Endpoint Detection and Response (implementação)

### G1.1 — Havia falhas, existiam falhas
Leia duas frases: “Havia falhas no sistema” e “Existiam falhas no sistema”. Ambas são corretas, embora os verbos tenham números diferentes. Haver, quando significa existir ou ocorrer, é impessoal: não tem sujeito e permanece na terceira pessoa do singular. Existir possui sujeito, devendo concordar com ele. Falhas é objeto direto de haver nesse uso, mas sujeito de existiam.
Questão e armadilha: Qual frase está de acordo com a norma-padrão? Resposta E: Existir possui sujeito plural; haver e fazer nos sentidos impessoais ficam no singular.
Fontes: Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G1.2 — A conclusão que o texto não autorizou
Considere este texto original: “A revisão ampliou a cobertura de registros, mas parte dos equipamentos ainda não envia eventos. Por isso, a equipe considera prematuro afirmar que o monitoramento está completo.” Há uma informação positiva, uma ressalva e uma conclusão. Interpretar consiste em reconstruir o que o texto afirma e como sustenta a afirmação.
Questão e armadilha: Segundo o texto inicial, qual inferência é sustentada? Resposta A: A ressalva indica que aumento não implica completude.
Fontes: Manual de Redação da Presidência da República — terceira edição; British Council — Reading practice

### G1.3 — Uma palavra muda o argumento
Leia: “A equipe reduziu o prazo de correção. Contudo, a exposição permaneceu elevada.” A palavra contudo introduz oposição ou contraste. Substituí-la por portanto faria o texto apresentar a segunda afirmação como conclusão da primeira. As duas frases são gramaticais, mas não transmitem a mesma relação.
Questão e armadilha: Qual substituição preserva melhor o sentido de “Contudo, a exposição permaneceu elevada”? Resposta B: Entretanto preserva o contraste, diferentemente dos conectores conclusivos e causais.
Fontes: Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G1.4 — A função muda conforme o uso
A norma ortográfica disciplina a grafia, enquanto a análise morfossintática procura a função das palavras no enunciado. Uma mesma forma pode pertencer a classes distintas conforme o contexto. Em “O acesso foi seguro”, seguro é adjetivo que caracteriza acesso; em “O seguro foi contratado”, é substantivo.
Questão e armadilha: Em “Os técnicos revisaram cuidadosamente o relatório”, cuidadosamente é: Resposta C: Modifica o verbo revisaram, indicando modo.
Fontes: ABL — Vocabulário Ortográfico da Língua Portuguesa; Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G1.5 — A vírgula não separa qualquer pausa
“Os analistas que revisaram os acessos emitiram um parecer.” Sem vírgulas, a oração relativa restringe o conjunto: os analistas que fizeram a revisão. “Os analistas, que revisaram os acessos, emitiram um parecer.” Com vírgulas, a oração ganha valor explicativo e apresenta a revisão como característica do conjunto referido. A pontuação pode mudar o sentido, não só o ritmo.
Questão e armadilha: Qual diferença ocorre ao adicionar vírgulas em “Os usuários que tinham acesso foram notificados”? Resposta D: A pontuação altera a relação da oração relativa com o grupo de usuários.
Fontes: Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G1.6 — O acento grave depende do encaixe
“A equipe chegou à conclusão.” O verbo chegar exige preposição a nesse sentido; conclusão admite artigo feminino a. A fusão a mais a é indicada pelo acento grave. Crase não é simplesmente colocar acento antes de toda palavra feminina.
Questão e armadilha: Qual construção está correta na norma-padrão? Resposta E: Obedecer rege preposição a; orientações está com artigo plural as, formando às.
Fontes: Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G1.7 — Gramatical não basta: o sentido tem de ficar
Texto original: “Embora a implantação tenha sido adiada, a equipe manteve os controles provisórios.” Uma reescrita possível: “A implantação foi adiada; ainda assim, a equipe manteve os controles provisórios.” A concessão foi preservada. Já “Como a implantação foi adiada, a equipe manteve os controles” acrescenta uma interpretação causal não necessariamente presente.
Questão e armadilha: Qual reescrita preserva a concessão do texto inicial? Resposta A: Mesmo assim conserva oposição concessiva sem alterar as informações básicas.
Fontes: Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G1.8 — Hipótese não é fato concluído
Compare “Se a equipe revisar os acessos, os riscos poderão diminuir” com “A equipe revisou os acessos”. A primeira frase apresenta condição futura; a segunda afirma ação passada concluída. Tempos e modos verbais participam da construção de certeza, hipótese, ordem e relação temporal.
Questão e armadilha: Qual frase expressa condição futura corretamente? Resposta B: Houver é a forma do futuro do subjuntivo de haver; a oração expressa condição.
Fontes: Manual de Redação da Presidência da República — terceira edição; FUNAG — Manual de revisão de textos

### G2.1 — Main idea não é um detalhe chamativo
Texto original em inglês: “A financial institution tested its recovery plan twice last year. The second exercise revealed that a critical dependency was missing from the plan. The team has since updated the recovery procedures. Further testing is scheduled to confirm whether the changes work.”
Questão e armadilha: What is the main idea of the passage? Resposta C: A opção sintetiza todo o texto e preserva a necessidade de confirmar as mudanças.
Fontes: British Council — Reading practice

### G2.2 — Actually não significa atualmente
Texto original: “The new policy may reduce exposure, but it does not actually guarantee that all credentials will be protected. Administrators must review access regularly, and they should investigate unexpected changes.”
Questão e armadilha: In the passage, “may reduce exposure” means: Resposta D: Might preserva possibilidade, sem transformar a afirmação em certeza.
Fontes: British Council — Reading practice; British Council — Grammar

### G2.3 — O que “they” retoma?
Texto original: “The analysts reviewed the alerts because several users reported unusual activity. Although the alerts were similar, they did not necessarily have the same cause. Therefore, the analysts investigated each event separately.”
Questão e armadilha: What does “they” refer to in the second sentence? Resposta E: A referência natural é aos alertas semelhantes cuja causa pode variar.
Fontes: British Council — Reading practice; British Council — Grammar

### G2.4 — Concordar sobre um tema sem dizer a mesma coisa
Text A: “Automated checks can identify known weaknesses early, but relying on them alone may leave business logic flaws unnoticed.”
Questão e armadilha: Which statement is supported by both texts? Resposta A: Ambos reconhecem benefícios e limites; não sustentam eliminação de um método.
Fontes: British Council — Reading practice; British Council — Grammar

### G3.1 — Se P então Q não significa o contrário
Considere P: “a conta é privilegiada”; Q: “a conta exige MFA”. A proposição P implica Q afirma que toda situação em que P é verdadeira deve satisfazer Q. Na implicação material, a única combinação que torna P implica Q falsa é P verdadeira e Q falsa. Se P é falsa, a implicação não estabelece o valor de Q.
Questão e armadilha: Qual é a negação de “Se o ativo é crítico, então é monitorado”? Resposta B: A negação da implicação identifica seu único caso falso: antecedente verdadeiro e consequente falso.
Fontes: IMPA/OBMEP — Introdução à lógica matemática; IMPA/OBMEP — Portal da Matemática, catálogo

### G3.2 — Negar todos não é negar cada um
Em uma carteira de vinte sistemas, doze possuem backup testado, nove possuem monitoramento e cinco possuem ambos. Quantos possuem pelo menos uma dessas capacidades? Se somarmos doze e nove, contamos os cinco da interseção duas vezes. A união tem doze mais nove menos cinco, igual a dezesseis; quatro não possuem nenhuma.
Questão e armadilha: Qual é a negação de “Todos os servidores foram atualizados”? Resposta C: A negação de universal afirmativo é existencial negativo.
Fontes: IMPA/OBMEP — Introdução à lógica matemática; IMPA/OBMEP — Conjuntos

### G3.3 — Nem sempre mais máquinas reduzem tempo na mesma proporção
Um lote de dados contém 6 gigabytes. Em uma questão que explicitamente usa unidades decimais, isso corresponde a 6.000 megabytes. Se a taxa constante de processamento for 250 megabytes por minuto, a duração é 6.000 divididos por 250, ou 24 minutos. Não misture unidades decimais e binárias: quando a questão usa GiB e MiB, a relação é 1.024.
Questão e armadilha: Se 4 máquinas idênticas processam um lote em 12 horas e a produtividade é inversamente proporcional ao número de máquinas, 6 máquinas levam: Resposta D: Produto constante: 4 × 12 = 48 máquinas-hora; 48 ÷ 6 = 8 horas.
Fontes: IMPA/OBMEP — Portal da Matemática, catálogo

### G3.4 — Desconto e aumento não se anulam sempre
Um orçamento de 1.000 reais cresce dez por cento, atingindo 1.100. Depois cai dez por cento sobre o novo valor. A queda é 110, não 100. O saldo é 990 reais, redução total de um por cento. Percentuais sucessivos atuam sobre bases diferentes; use fatores multiplicativos.
Questão e armadilha: Uma taxa de cobertura passa de 40% a 50%. Qual é a variação relativa em relação ao valor inicial? Resposta E: O crescimento absoluto é 10 pontos percentuais; 10 dividido por 40 equivale a 25%.
Fontes: IMPA/OBMEP — Porcentagem e juros; IMPA/OBMEP — Portal da Matemática, catálogo

### G3.5 — Organizar pistas sem adivinhar
Três equipes, Azul, Verde e Cinza, apresentarão relatórios na segunda, terça e quarta, uma por dia. Azul não apresenta na segunda. Verde apresenta depois de Cinza. Azul apresenta na terça. A única disposição compatível é Cinza na segunda, Azul na terça e Verde na quarta.
Questão e armadilha: No problema inicial, quem apresenta o relatório na quarta? Resposta A: Azul ocupa terça; para Verde estar depois de Cinza, restam Cinza na segunda e Verde na quarta.
Fontes: IMPA/OBMEP — Portal da Matemática, catálogo; IMPA/OBMEP — Introdução à lógica matemática

### G3.6 — Um total pode esconder proporção
Uma tabela fictícia mostra incidentes por área. Área A: 20 incidentes em 1.000 dispositivos. Área B: 10 incidentes em 200 dispositivos. A área A teve mais incidentes absolutos; B teve uma taxa maior por dispositivo: cinco por cento contra dois por cento. Cuidado com denominadores diferentes e definição de evento; essa comparação não comprova automaticamente maior risco.
Questão e armadilha: Qual conclusão é correta para a tabela inicial? Resposta B: 20/1000 = 2% e 10/200 = 5%.
Fontes: IMPA/OBMEP — Portal da Matemática, catálogo; IMPA/OBMEP — Estatística básica

### G3.7 — Contar escolhas sem contar duas vezes
Uma equipe de quatro pessoas deve escolher um responsável e um revisor distintos. Há quatro opções para responsável e três para revisor: doze pares ordenados. Se o problema pedisse apenas formar uma dupla sem papéis, seriam seis, porque cada dupla foi contada em duas ordens.
Questão e armadilha: Em cinco pessoas distintas, quantas duplas sem funções diferenciadas podem ser escolhidas? Resposta C: 5 × 4 ÷ 2 = 10, pois a ordem não interessa.
Fontes: IMPA/OBMEP — Princípios de contagem; IMPA/OBMEP — Probabilidade

### G3.8 — Área, perímetro e distância medem coisas diferentes
Uma sala retangular mede oito metros por seis. Para instalar rodapé em todo o contorno, o cálculo do perímetro é dois vezes oito mais seis entre parênteses: 28 metros. Para revestir o piso, a área é oito vezes seis, igual a 48 metros quadrados. Para estimar volume com altura de três metros, multiplique a área por três: 144 metros cúbicos.
Questão e armadilha: Qual a distância entre os pontos (2,1) e (8,9)? Resposta D: Diferenças 6 e 8; raiz de 36 + 64 = 10.
Fontes: IMPA/OBMEP — Portal da Matemática, catálogo

### G3.9 — A média tem companhia
Cinco tempos de resolução de chamados, em minutos, são 2, 3, 3, 4 e 18. A média aritmética é a soma dividida pela quantidade: 30 divididos por 5, igual a 6. A mediana é 3, valor central da lista ordenada. A moda é 3, o valor mais frequente. O caso de 18 minutos elevou a média sem alterar a mediana.
Questão e armadilha: Qual medida representa a raiz quadrada da variância? Resposta E: O desvio padrão expressa dispersão na unidade original dos valores.
Fontes: IMPA/OBMEP — Estatística básica; IMPA/OBMEP — Portal da Matemática, catálogo

### G4.1 — O serviço não pertence a quem ocupa o cargo
Um agente público escolhe divulgar resultados de um programa com slogans que promovem seu nome pessoal. O conteúdo pode até mencionar ação legítima, mas a finalidade promocional merece exame à luz da impessoalidade. O artigo 37 da Constituição reúne cinco princípios expressos, lembrados por LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência.
Questão e armadilha: A publicidade oficial usada para promover pessoalmente uma autoridade contraria diretamente qual princípio? Resposta B: A publicidade institucional não deve servir à promoção pessoal indevida da autoridade.
Fontes: Constituição Federal — art. 37; Lei 8.112/1990 — texto compilado

### G4.2 — Dever não é favor ao superior
O servidor federal recebe uma ordem que é manifestamente ilegal. A chefia afirma que obedecer a superiores é dever funcional. A Lei 8.112, no artigo 116, estabelece dever de cumprir ordens superiores, ressalvadas as manifestamente ilegais. Essa ressalva é decisiva.
Questão e armadilha: Como a Lei 8.112 trata ordens superiores manifestamente ilegais? Resposta C: O art. 116 excepciona ordens manifestamente ilegais do dever de cumprimento.
Fontes: Lei 8.112/1990 — texto compilado; Constituição Federal — art. 37

### G4.3 — Suspeita não é penalidade automática
Uma alteração de cadastro ocorreu sob a credencial de um servidor. Há indício, mas ainda não se sabe se ele praticou a infração. O regime disciplinar exige apuração conforme a Lei 8.112, com contraditório e ampla defesa. A autoridade competente que conhece irregularidade deve promover apuração, mediante sindicância ou processo disciplinar, observadas as regras aplicáveis.
Questão e armadilha: No PAD ordinário, qual sequência corresponde às fases legais? Resposta D: A sequência decorre do art. 151; o inquérito compreende instrução, defesa e relatório.
Fontes: Lei 8.112/1990 — texto compilado; Constituição Federal — art. 37

### G4.4 — Ilegalidade, dolo e improbidade
Uma decisão administrativa apresenta falha procedimental. Isso não significa automaticamente que houve improbidade. A Lei 8.429, alterada pela Lei 14.230 de 2021, exige análise dos tipos legais e elemento subjetivo. O STF consolidou no Tema 1199 a exigência de dolo para os atos dos artigos 9, 10 e 11.
Questão e armadilha: Na redação atual da Lei de Improbidade e conforme Tema 1199, exige-se: Resposta E: O STF fixou exigência de dolo para os três tipos; a lei atual extinguiu modalidade culposa.
Fontes: Lei 8.429/1992 — texto compilado; STF — Tema 1199 da repercussão geral

### G4.5 — Empresa responde sem presumir culpa de cada dirigente
Em uma licitação fictícia, uma empresa concede vantagem indevida por meio de um intermediário para beneficiar sua proposta. A Lei 12.846 prevê responsabilidade objetiva administrativa e civil das pessoas jurídicas pelos atos lesivos praticados em seu interesse ou benefício, exclusivo ou não. Não se exige demonstrar culpa ou dolo da pessoa jurídica como requisito desse regime, mas é necessário comprovar os elementos legais do ato.
Questão e armadilha: A Lei 12.846 estabelece qual regime para a pessoa jurídica que pratica ato lesivo em seu interesse ou benefício? Resposta A: O art. 2º define responsabilidade objetiva da pessoa jurídica, sem excluir apuração individual.
Fontes: Lei 12.846/2013 — Anticorrupção; Decreto 11.129/2022 — regulamentação da Lei Anticorrupção

### G4.6 — Conflito pode existir antes de haver vantagem
Um agente público participa da avaliação de uma contratação. Uma empresa concorrente pertence a pessoa com quem mantém relação privada relevante. Mesmo antes de qualquer decisão favorecida, surge risco de conflito entre interesse público e interesse privado.
Questão e armadilha: Para caracterizar situação de conflito de interesses nos termos da Lei 12.813, é necessariamente indispensável haver dano patrimonial comprovado? Resposta B: A lei explicita que a ocorrência de conflito independe de lesão ao patrimônio público e recebimento de vantagem.
Fontes: Constituição Federal — art. 37; Lei 12.813/2013 — conflito de interesses (complemento); Lei 8.112/1990 — texto compilado

### G4.7 — Cooperar não significa apagar o dano
Uma pessoa jurídica envolvida em ato lesivo procura a autoridade para cooperar. Acordo de leniência, previsto no artigo 16 da Lei 12.846 e regulamentado no âmbito federal pelo Decreto 11.129, destina-se a obter colaboração efetiva na investigação e no processo, com identificação de outros envolvidos quando cabível e obtenção de informações e documentos comprobatórios.
Questão e armadilha: Qual afirmação sobre leniência e integridade é correta? Resposta C: A cooperação deve produzir resultados previstos e a integridade exige implementação efetiva.
Fontes: Lei 12.846/2013 — Anticorrupção; Decreto 11.129/2022 — regulamentação da Lei Anticorrupção
