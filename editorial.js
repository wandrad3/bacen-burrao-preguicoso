window.BACEN_EDITORIAL = {
  "capitulos": {
    "1a.1": {
      "id": "1a.1",
      "titulo": "Ativo, ameaça, vulnerabilidade, evento, impacto e controle",
      "title": "Uma falha ainda não é um incidente",
      "angle": "Diagnóstico por contraste",
      "subitens": "1.1; 1.2; 1.3; 1.4",
      "paragraphs": [
        "Imagine que uma API de cadastro passou por uma revisão. A autorização de uma consulta está mal configurada. Ninguém demonstrou acesso indevido até agora. O Burrão já quer publicar um comunicado de vazamento. Antes de fazer isso, vamos separar o que sabemos daquilo que apenas pode acontecer.",
        "O ativo é o que possui valor: os dados cadastrais, o serviço de consulta e a confiança dos clientes. A configuração inadequada é uma vulnerabilidade. Uma pessoa capaz de tentar obter aqueles dados pode ser uma fonte de ameaça. Uma consulta sem autorização seria um evento de ameaça. Se ela realmente ocorrer, precisaremos investigar se houve um incidente e qual foi o impacto: divulgação indevida, prejuízo, interrupção ou outras consequências. O risco existe mesmo sem um incidente confirmado.",
        "A segurança protege três propriedades clássicas. Confidencialidade é restringir a divulgação a quem está autorizado. Integridade é preservar dados e sistemas contra modificações ou destruição indevidas. Disponibilidade é garantir acesso e uso quando necessário. Uma mesma ocorrência pode atingir mais de uma propriedade. Alterar o destinatário de uma transferência compromete a integridade; impedir o processamento de transferências afeta a disponibilidade.",
        "Gestão de ameaças e vulnerabilidades, ou GAV, não termina quando o scanner entrega um relatório. Ela exige identificar ativos e ameaças, confirmar fraquezas, priorizar, tratar e verificar os resultados. Controles podem prevenir, detectar ou limitar consequências. A autorização de um usuário, por exemplo, precisa estar ligada ao objeto que ele pretende consultar; um alerta posterior ajuda a detectar comportamento anômalo, mas não substitui a prevenção.",
        "Separe sempre o fato observado, o evento possível e a consequência. No concurso, a pergunta muitas vezes parece falar de risco quando está pedindo apenas o nome de uma vulnerabilidade. Se você conseguir construir essa cadeia, os próximos capítulos não serão uma coleção de palavras soltas."
      ],
      "visual": [
        [
          "Conceito",
          "No cenário fictício"
        ],
        [
          "Ativo",
          "Dados cadastrais e API"
        ],
        [
          "Vulnerabilidade",
          "Regra de autorização inadequada"
        ],
        [
          "Evento de ameaça",
          "Consulta indevida"
        ],
        [
          "Impacto possível",
          "Exposição de dados"
        ],
        [
          "Controle",
          "Autorização adequada e monitoramento"
        ]
      ],
      "question": "Um serviço apresenta falha de autorização, mas nenhum acesso indevido foi comprovado. Qual conclusão é tecnicamente adequada?",
      "choices": [
        "A) A falha já comprova vazamento de dados.",
        "B) A inexistência de incidente comprovado elimina o risco.",
        "C) A falha é uma vulnerabilidade; o risco exige avaliar ameaça, probabilidade e impacto.",
        "D) A consequência é necessariamente indisponibilidade.",
        "E) A existência de um alerta elimina a vulnerabilidade."
      ],
      "answer": "C",
      "explanation": "A fraqueza foi identificada, não o dano. A avaliação combina contexto, ameaça, probabilidade e consequências; um alerta é evidência a investigar, não remediação.",
      "sources": [
        [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/1a.1-v2.pdf",
      "audio": "acervo/revisao/audio/1a.1-v2.mp3",
      "duracao": 151.8
    },
    "1a.2": {
      "id": "1a.2",
      "titulo": "Risco inerente, residual, apetite e tolerância",
      "title": "Quem pode aceitar o risco que sobrou?",
      "angle": "Decisão de governança",
      "subitens": "1.3; 1.4",
      "paragraphs": [
        "Uma empresa fictícia usa uma plataforma para autorizar pagamentos. Na avaliação inicial, a fraude por credencial comprometida recebeu classificação alta, sem considerar controles. Depois de introduzir autenticação multifator, limitar privilégios e testar as regras, a exposição caiu. O gerente da tecnologia comemora. A área de risco pergunta: caiu até onde?",
        "O risco inerente é a exposição estimada sem considerar os controles e tratamentos relevantes, segundo os pressupostos da metodologia. O risco residual é o que permanece depois de considerar esses controles. Não se mede o residual apenas perguntando se a solução foi instalada. É preciso examinar desenho, cobertura, funcionamento real e situações nas quais o controle pode falhar. Uma autenticação multifator aplicada só a parte dos usuários não protege quem ficou fora da cobertura.",
        "O apetite a risco expressa a orientação estratégica sobre riscos que a organização está disposta a assumir para alcançar seus objetivos. A tolerância traduz limites ou variações aceitáveis em relação a objetivos, segundo o método institucional. A capacidade de risco, quando usada pela metodologia, é outra noção: quanto a organização consegue suportar sem comprometer seriamente seus objetivos ou obrigações. Não trate esses três conceitos como sinônimos nem suponha uma fórmula universal.",
        "Considere uma meta fictícia de interrupção mensal de dez minutos, com tolerância de cinco minutos adicionais. O limite operacional é quinze minutos, nesse exemplo. Se a interrupção chega a vinte, houve desvio do limite. O registro precisa subir à alçada prevista, que pode exigir tratamento adicional ou uma decisão formal fundamentada. A aceitação não nasce automaticamente da vontade do técnico responsável.",
        "A pergunta que importa para um auditor é: quais critérios estavam aprovados, quais evidências apoiam a avaliação e quem tem autoridade para decidir? Um controle eficiente pode deixar risco residual alto. Um risco residual baixo pode ser inaceitável em um contexto particularmente sensível. A redução é um dado da avaliação, não autorização para fechar a questão."
      ],
      "visual": [
        [
          "Conceito",
          "Pergunta que responde"
        ],
        [
          "Inerente",
          "Qual exposição sem os controles?"
        ],
        [
          "Residual",
          "O que permanece considerando os controles?"
        ],
        [
          "Apetite",
          "Que riscos queremos assumir?"
        ],
        [
          "Tolerância",
          "Quanta variação aceitamos neste objetivo?"
        ],
        [
          "Aceitação",
          "Quem aprovou conviver com o risco restante?"
        ]
      ],
      "question": "O risco residual de fraude continua acima do limite vigente após a implementação de controles. Qual providência é mais adequada?",
      "choices": [
        "A) Declarar o risco inerente aceito.",
        "B) Reavaliar o tratamento e encaminhar a decisão à alçada competente.",
        "C) Redefinir o limite sem aprovação.",
        "D) Encerrar o plano porque o controle está instalado.",
        "E) Transferir toda a responsabilidade ao fornecedor."
      ],
      "answer": "B",
      "explanation": "A redução não satisfaz automaticamente o critério de aceitação. É preciso tratar o desvio conforme a governança, com evidência, responsável e decisão autorizada.",
      "sources": [
        [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
        ],
        [
          "NIST SP 800-39 — Managing Information Security Risk",
          "https://csrc.nist.gov/pubs/sp/800/39/final"
        ],
        [
          "MP/CGU — Manual de Gestão de Integridade, Riscos e Controles Internos (2017)",
          "https://basedeconhecimento.cgu.gov.br/server/api/core/bitstreams/2a861494-0729-46ec-8e0b-023930c16a70/content"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/1a.2-v2.pdf",
      "audio": "acervo/revisao/audio/1a.2-v2.mp3",
      "duracao": 149.6
    },
    "1a.3": {
      "id": "1a.3",
      "titulo": "Avaliação de risco: contexto, identificação, análise e matriz",
      "title": "A matriz não decide sozinha",
      "angle": "Cálculo comentado",
      "subitens": "1.3; 1.4",
      "paragraphs": [
        "Pegue mentalmente uma folha de papel e desenhe três linhas e três colunas. Vamos construir uma matriz de risco sem fingir que todo banco utiliza a mesma fórmula. Neste exercício, probabilidade e impacto recebem notas de um a três. O produto gera um escore. Um e dois são baixos; três e quatro, moderados; seis e nove, altos.",
        "Antes de dar notas, delimite a avaliação: qual objetivo, quais ativos, qual período, quais premissas e critérios? Depois identifique cenários de ameaça, vulnerabilidades, consequências e controles. A análise estima a probabilidade e o impacto com evidências e incertezas. A avaliação confronta os resultados com os critérios de aceitação e orienta prioridades.",
        "Um serviço de pagamentos tem probabilidade três de interrupção e impacto três, sem considerar os controles. O produto é nove: alto. Uma redundância testada reduz a probabilidade para um, mas o impacto de uma interrupção que realmente aconteça continua três. O resultado residual é três: moderado. Se o limite aceito for baixo, o plano ainda exige uma decisão. Note que um controle também pode reduzir o impacto, por exemplo, ao diminuir a duração da interrupção.",
        "Há três abordagens comuns. A qualitativa descreve níveis por categorias. A semiquantitativa associa escores a categorias, como nossa matriz. A quantitativa trabalha com estimativas numéricas em unidades significativas, incluindo probabilidade e perdas monetárias. Se um evento tem probabilidade anual estimada de dez por cento e perda condicional de cem mil reais, a perda esperada simplificada é dez mil reais por ano. Isso depende das hipóteses, não cobre automaticamente perdas extremas nem equivale a usar notas ordinais.",
        "A matriz facilita comunicação, mas pode esconder diferenças: dois cenários com o mesmo escore podem ter impactos muito diferentes. Por isso, preserve a justificativa, a incerteza e a regra de escalonamento. No NIST, a avaliação é preparada, conduzida, comunicada e mantida. O objetivo não é preencher a tabela; é subsidiar decisões consistentes."
      ],
      "visual": [
        [
          "Probabilidade × impacto",
          "Impacto 1",
          "Impacto 2",
          "Impacto 3"
        ],
        [
          "Alta (3)",
          "3",
          "6",
          "9"
        ],
        [
          "Média (2)",
          "2",
          "4",
          "6"
        ],
        [
          "Baixa (1)",
          "1",
          "2",
          "3"
        ]
      ],
      "question": "Uma matriz usa P × I; 1–2 baixo, 3–4 moderado e 6–9 alto. O risco residual tem P=2 e I=3. Qual conclusão procede?",
      "choices": [
        "A) 5, moderado pelo somatório.",
        "B) 6, baixo por ser residual.",
        "C) 3, moderado pelo impacto.",
        "D) 6, alto pela regra fornecida.",
        "E) 6%, probabilidade de incidente."
      ],
      "answer": "D",
      "explanation": "Dois vezes três dá seis, nível alto nesse método. A nota ordinal não é porcentagem, e risco residual pode ser alto.",
      "sources": [
        [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
        ],
        [
          "MP/CGU — Manual de Gestão de Integridade, Riscos e Controles Internos (2017)",
          "https://basedeconhecimento.cgu.gov.br/server/api/core/bitstreams/2a861494-0729-46ec-8e0b-023930c16a70/content"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/1a.3-v2.pdf",
      "audio": "acervo/revisao/audio/1a.3-v2.mp3",
      "duracao": 148.8
    },
    "1b.1": {
      "id": "1b.1",
      "titulo": "Inventário, descoberta e validação de vulnerabilidades",
      "title": "O scanner não conhece todo o banco",
      "angle": "Investigação de evidências",
      "subitens": "1.1; 1.2",
      "paragraphs": [
        "Na reunião de segurança, o painel informa que noventa e nove por cento dos servidores estão atualizados. Você pergunta quantos servidores existem. Ninguém sabe ao certo. Essa única pergunta vale uma auditoria inteira: uma porcentagem sem população conhecida pode induzir a erro.",
        "Descoberta de ativos é localizar aquilo que existe dentro do escopo autorizado. Inventário é manter informações com identidade, proprietário, função, criticidade, ambiente e versão. Uma CMDB, base de dados de itens de configuração, pode relacionar componentes e suas dependências. Ela não é garantia de completude: um recurso de nuvem criado e removido rapidamente pode escapar de um cadastro manual. Compare fontes como inventário da plataforma, agentes, registros de rede e catálogos de serviços.",
        "A identificação de vulnerabilidades pode combinar varreduras autenticadas, não autenticadas e telemetria de agentes. A varredura não autenticada observa principalmente o que o scanner consegue alcançar. Com acesso autorizado ao ativo, a varredura autenticada pode verificar versões internas, patches e configurações. Nenhuma delas conhece automaticamente todo o ambiente. Limitações de alcance, permissões e horários devem aparecer no resultado.",
        "Uma ferramenta sinaliza que um servidor Linux tem uma versão aparentemente vulnerável. Antes de abrir uma correção, consulte o boletim do fornecedor e a revisão exata do pacote. Em distribuições corporativas, uma correção pode ser transportada para uma versão antiga, prática conhecida como backport. A comparação apenas do número da versão principal pode produzir falso positivo.",
        "E se o scanner falhou na autenticação? Não chame a ausência de alertas de falso positivo; o ativo ficou sem avaliação suficiente. Pode haver falso negativo, que é deixar de identificar uma falha existente. Registre a lacuna, restaure a visibilidade com autorização e valide os achados.",
        "Uma boa auditoria começa pelo denominador. Se havia cem ativos conhecidos e apenas oitenta avaliados, a cobertura é oitenta por cento. Os vinte restantes não são automaticamente seguros. A conclusão deve acompanhar os dados que a sustentam."
      ],
      "visual": [
        [
          "Evidência",
          "Limitação a registrar"
        ],
        [
          "Catálogo de ativos",
          "Desconhecidos e registros antigos"
        ],
        [
          "Scanner sem acesso interno",
          "Visibilidade do segmento alcançado"
        ],
        [
          "Scanner autenticado",
          "Permissões, versões e cobertura"
        ],
        [
          "Boletim do fornecedor",
          "Aplicabilidade ao pacote exato"
        ]
      ],
      "question": "Uma varredura de 100 ativos conhecidos terminou com 80 resultados válidos. Os demais falharam na autenticação. Qual interpretação é correta?",
      "choices": [
        "A) Os 100 foram validados.",
        "B) Os 20 restantes são falsos positivos.",
        "C) A cobertura válida é de 80%; os outros 20 exigem nova avaliação.",
        "D) Todo resultado autenticado garante ausência de falhas.",
        "E) O denominador deve excluir os 20 automaticamente."
      ],
      "answer": "C",
      "explanation": "Ausência de resultado não é evidência de segurança. Relate a cobertura sobre o universo definido, trate a lacuna e reavalie.",
      "sources": [
        [
          "CISA BOD 23-01 — referência técnica federal norte-americana, não obrigação brasileira",
          "https://www.cisa.gov/news-events/directives/bod-23-01-improving-asset-visibility-and-vulnerability-detection-federal-networks"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning",
          "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/1b.1-v2.pdf",
      "audio": "acervo/revisao/audio/1b.1-v2.mp3",
      "duracao": 142.5
    },
    "1b.2": {
      "id": "1b.2",
      "titulo": "CVE, CVSS, KEV e priorização pelo risco de negócio",
      "title": "Quatro sinais, uma decisão",
      "angle": "Priorização de carteira",
      "subitens": "1.2; 1.7",
      "paragraphs": [
        "O Burrão recebeu dois chamados. O primeiro traz nota nove vírgula oito. O segundo traz oito vírgula dois e está em um portal crítico acessível pela internet. Qual deve ser corrigido primeiro? A resposta não cabe apenas nos números.",
        "CVE é o identificador usado para referenciar uma vulnerabilidade. Ele permite vincular boletins, versões afetadas e registros internos. Não é uma nota. CVSS é o sistema de pontuação da severidade. Sua escala vai de zero a dez: zero corresponde a nenhuma severidade, de zero vírgula um a três vírgula nove é baixa, de quatro a seis vírgula nove é média, de sete a oito vírgula nove é alta, e de nove a dez é crítica. Consulte a versão da especificação e a composição do escore.",
        "Na versão quatro do CVSS, o grupo Base representa características intrínsecas. Ameaça considera fatores que mudam, especialmente maturidade de exploração. Ambiental ajusta o contexto de uso. Suplementar acrescenta informações sem modificar o escore calculado pela especificação. O vetor permite comunicar as métricas selecionadas. A nota Base não é a avaliação integral do risco institucional.",
        "KEV, catálogo da CISA, indica vulnerabilidades para as quais há evidência de exploração conhecida. Estar na lista não prova que o ativo do banco foi comprometido. EPSS, do FIRST, estima a probabilidade de observar exploração de um CVE nos próximos trinta dias. Não estima a probabilidade de um servidor específico sofrer invasão nem o tamanho da perda.",
        "Na fictícia carteira de correções, o primeiro ativo está isolado em testes; o segundo sustenta um serviço crítico exposto. O segundo tem exploração conhecida e controles limitados. Pode ser razoável priorizá-lo, registrando também o prazo do outro. A decisão considera criticidade, evidência, exposição, controles, dependências e impacto, sem abandonar casos que ficaram na fila.",
        "Em prova, observe a função de cada fonte: CVE identifica, CVSS mede severidade, KEV registra exploração conhecida e EPSS oferece previsão de exploração. Nenhuma substitui o contexto do negócio."
      ],
      "visual": [
        [
          "Referência",
          "O que informa"
        ],
        [
          "CVE",
          "Identidade da vulnerabilidade"
        ],
        [
          "CVSS",
          "Severidade técnica"
        ],
        [
          "KEV",
          "Exploração conhecida"
        ],
        [
          "EPSS",
          "Estimativa de exploração em 30 dias"
        ],
        [
          "Risco institucional",
          "Contexto, probabilidade e consequências"
        ]
      ],
      "question": "A falha X possui CVSS Base 9,8 em laboratório isolado; Y possui 8,2 em serviço público crítico e consta no KEV. Qual decisão é defensável?",
      "choices": [
        "A) Corrigir sempre X antes de Y.",
        "B) Priorizar Y justificando exposição, exploração e impacto, sem abandonar X.",
        "C) Declarar ambos explorados no banco.",
        "D) Usar EPSS como valor de perda financeira.",
        "E) Ignorar Y porque a severidade não é crítica."
      ],
      "answer": "B",
      "explanation": "A prioridade depende do risco institucional e das evidências; a nota Base não determina isoladamente a fila de tratamento.",
      "sources": [
        [
          "FIRST — CVSS 4.0 Specification",
          "https://www.first.org/cvss/v4.0/specification-document"
        ],
        [
          "CVE Program — Overview",
          "https://www.cve.org/About/Overview"
        ],
        [
          "CISA — Known Exploited Vulnerabilities Catalog",
          "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        ],
        [
          "FIRST — Exploit Prediction Scoring System",
          "https://www.first.org/epss/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/1b.2-v2.pdf",
      "audio": "acervo/revisao/audio/1b.2-v2.mp3",
      "duracao": 157.3
    },
    "1b.3": {
      "id": "1b.3",
      "titulo": "Correção, controles temporários e validação da remediação",
      "title": "Fechar chamado não é corrigir falha",
      "angle": "Mudança controlada",
      "subitens": "1.1; 1.7; 1.8",
      "paragraphs": [
        "Imagine um serviço de atendimento que não pode ser atualizado até o fim do expediente. Uma falha foi confirmada. O time de redes restringe o acesso ao serviço e o chamado aparece como resolvido. Você assinaria essa baixa?",
        "A resposta começa pela distinção entre correção e mitigação. Corrigir elimina a condição vulnerável, como instalar um pacote corrigido ou remover uma configuração insegura. Mitigar reduz a probabilidade ou a consequência enquanto a condição permanece. Restringir acesso, desativar uma funcionalidade e aplicar um controle compensatório podem ganhar tempo, mas a proteção precisa de evidência, prazo, responsável e critérios para avaliar o risco restante.",
        "O gerenciamento de patches exige inventário, priorização, preparação, distribuição, verificação e acompanhamento. Uma atualização de fornecedor pode demandar reinício, ajuste de dependências, teste de regressão e possibilidade de retorno. Distribuir um pacote não comprova que todos os servidores executam a versão corrigida. Nem todo pacote com número antigo está vulnerável: consulte os boletins que identificam correções incorporadas à revisão, inclusive backports.",
        "Use três checkpoints. Primeiro, estabeleça o resultado técnico esperado para cada ativo e os testes que demonstrarão sucesso. Segundo, durante a mitigação, verifique o bloqueio e o impacto sobre a operação. Terceiro, depois da mudança, confira a versão efetivamente em uso, execute nova avaliação compatível e teste a função de negócio. Registre os sistemas excluídos e os resultados inconclusivos.",
        "Em nossa instituição fictícia, o serviço permanece acessível por uma rede interna necessária. A regra temporária reduz a exposição externa, mas não remove a falha. A mudança definitiva chega na janela, é validada em todos os componentes e o gestor aprova a baixa com evidências. Caso a correção não seja viável, o processo de exceção ou aceitação precisa tramitar formalmente.",
        "Para o auditor, o indicador de remediação deve contar o que foi verificado, não apenas o que saiu da ferramenta de distribuição. Uma atualização mal-sucedida pode exigir retorno, investigação e replanejamento. O documento de encerramento precisa corresponder ao estado real do ambiente."
      ],
      "visual": [
        [
          "Estado",
          "Evidência exigida"
        ],
        [
          "Mitigado",
          "Controle temporário testado e risco restante"
        ],
        [
          "Distribuído",
          "Registro de entrega do pacote"
        ],
        [
          "Corrigido",
          "Versão/configuração válida no ativo"
        ],
        [
          "Encerrado",
          "Reteste, validação funcional e decisão"
        ]
      ],
      "question": "Uma vulnerabilidade segue presente, mas um controle de rede restringe o acesso externo. O responsável deve:",
      "choices": [
        "A) Encerrar como eliminada.",
        "B) Registrar mitigação, avaliar o residual e manter tratamento ou decisão formal.",
        "C) Remover o registro de ativo.",
        "D) Assumir que a rede interna é confiável.",
        "E) Classificar o achado como falso positivo."
      ],
      "answer": "B",
      "explanation": "O bloqueio modifica exposição; não comprova a remoção da condição vulnerável. A baixa exige critérios e evidência.",
      "sources": [
        [
          "NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning",
          "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/1b.3-v2.pdf",
      "audio": "acervo/revisao/audio/1b.3-v2.mp3",
      "duracao": 149.3
    },
    "1b.4": {
      "id": "1b.4",
      "titulo": "Identificação, classificação e priorização de ameaças",
      "title": "A mesma perda, origens diferentes",
      "angle": "Mapa de ameaças",
      "subitens": "1.1; 1.2",
      "paragraphs": [
        "Um serviço crítico pode parar por fraude, pane de infraestrutura ou erro operacional. Se a consequência é a mesma, por que a classificação das ameaças importa? Porque as evidências e as defesas que fazem sentido mudam conforme a origem.",
        "A fonte de ameaça é o elemento que pode produzir um evento adverso. O evento de ameaça é aquilo que pode acontecer. A vulnerabilidade é a condição que facilita o dano. O NIST apresenta fontes adversariais, acidentais, estruturais e ambientais. As adversariais envolvem ações intencionais; acidentais incluem equívocos humanos; estruturais incluem falhas de equipamentos e sistemas; ambientais incluem fenômenos como inundação. Um mesmo cenário pode ter elementos de diferentes classes. O objetivo da classificação é orientar a análise, não forçar um rótulo arbitrário.",
        "Para uma ameaça intencional, investigue capacidade, intenção, interesse no alvo e oportunidades. Para pane estrutural, histórico, confiabilidade e dependências podem ser mais pertinentes. Para erro em mudança, acompanhe evidências operacionais e controles de revisão. Probabilidade do evento e possibilidade de ele produzir consequências nas condições observadas não são necessariamente a mesma coisa.",
        "Monte um registro de cenário. Ativo: serviço de liquidação. Fonte: operação interna. Evento: alteração equivocada de configuração. Fraqueza: revisão insuficiente. Impacto: interrupção do processamento. Controles existentes: aprovação, testes e retorno. Evidências: histórico de mudanças e incidentes. Reavaliação: quando houver alteração relevante ou novos dados.",
        "Considere agora uma inundação que ameace um prédio sem dependência crítica do serviço. Ainda é uma ameaça ambiental válida, mas a urgência pode ser menor naquele cenário porque o impacto e a probabilidade diferem. Não descarte uma ameaça apenas por ainda não ter observado o evento. Registre a justificativa e as incertezas.",
        "Classificar não é priorizar. A prioridade resulta do risco associado ao cenário, dos critérios da instituição e da efetividade dos controles. Essa separação permite comparar riscos de origens diferentes sem confundir evento, causa e consequência."
      ],
      "visual": [
        [
          "Fonte",
          "Exemplo",
          "Evidência"
        ],
        [
          "Adversarial",
          "Fraude deliberada",
          "Inteligência e capacidade"
        ],
        [
          "Acidental",
          "Erro de implantação",
          "Histórico e revisão"
        ],
        [
          "Estrutural",
          "Pane de equipamento",
          "Falhas e redundância"
        ],
        [
          "Ambiental",
          "Inundação",
          "Dependências e exposição"
        ]
      ],
      "question": "Uma falha estrutural e uma ação adversarial podem interromper o mesmo serviço. O impacto estimado é igual. Qual critério permite priorizá-las corretamente?",
      "choices": [
        "A) A ameaça adversarial é sempre prioritária.",
        "B) O impacto igual obriga prioridade igual.",
        "C) A origem elimina a necessidade de examinar controles.",
        "D) Compare probabilidade, evidências, exposição e controles de cada cenário.",
        "E) Descarte a ameaça ainda não materializada."
      ],
      "answer": "D",
      "explanation": "Classificação descreve natureza e orienta evidências; prioridade depende do risco de cada cenário.",
      "sources": [
        [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1b.4-v2.txt",
      "pdf": "acervo/revisao/pdf/1b.4-v2.pdf",
      "audio": "acervo/revisao/audio/1b.4-v2.mp3",
      "duracao": 173.8
    },
    "1c.1": {
      "id": "1c.1",
      "titulo": "Evitar, reduzir, transferir e aceitar riscos",
      "title": "Quatro caminhos para um risco",
      "angle": "Escolha de estratégia",
      "subitens": "1.3; 1.4; 1.7",
      "paragraphs": [
        "Você é o gestor de um serviço legado que custa caro para manter e apresenta riscos recorrentes. A diretoria oferece quatro caminhos: desligá-lo, reforçar a proteção, contratar cobertura financeira ou conviver formalmente com o risco restante. Qual é a diferença entre essas respostas?",
        "Evitar significa alterar ou abandonar a atividade que gera um cenário de risco. Desativar uma integração antiga pode remover a exposição ligada àquele canal. Porém, a operação que substitui o canal deve ser avaliada, pois pode criar novos riscos.",
        "Mitigar, ou reduzir, consiste em modificar a probabilidade ou as consequências. Restringir privilégios pode diminuir oportunidades de fraude; restaurar rapidamente um serviço pode diminuir o impacto de uma interrupção. Um conjunto de controles pode cobrir diferentes componentes do cenário. Verificar a eficácia continua necessário.",
        "Compartilhar ou transferir distribui parte das consequências a outra parte. Um seguro pode cobrir perdas específicas, conforme exclusões e limites do contrato. Uma empresa prestadora pode assumir obrigações contratuais. Nenhuma dessas medidas faz desaparecer automaticamente a responsabilidade institucional, as obrigações aplicáveis ou as consequências reputacionais. O NIST inclui aceitar, evitar, mitigar, compartilhar e transferir como opções de resposta.",
        "Aceitar é uma decisão informada de conviver com a exposição remanescente, dentro da governança aplicável. Exige avaliar o risco, justificar a decisão, registrar responsável e revisão. Não equivale a deixar um problema sem dono. Em situações específicas, um desvio da política precisa ser encaminhado à autoridade competente e tratado segundo o processo de exceção.",
        "Um banco fictício decide abandonar o portal legado, migra os clientes para um canal suportado, aplica controles de acesso e mantém seguro para parte dos custos de recuperação. Três estratégias coexistem: evita o cenário antigo, reduz o risco do novo canal e transfere parte das consequências financeiras. A aceitação eventual recai sobre aquilo que permanece após avaliar as medidas.",
        "O concurso pode apresentar uma ação com mais de um efeito. Identifique o efeito principal descrito e não suponha que a organização necessariamente eliminou todos os riscos associados ao serviço."
      ],
      "visual": [
        [
          "Resposta",
          "Efeito principal"
        ],
        [
          "Evitar",
          "Retira a atividade do cenário"
        ],
        [
          "Mitigar",
          "Diminui probabilidade ou impacto"
        ],
        [
          "Compartilhar / transferir",
          "Redistribui parte das consequências"
        ],
        [
          "Aceitar",
          "Convive com risco mediante decisão"
        ]
      ],
      "question": "Um banco contrata seguro para despesas de recuperação, mantendo obrigações de continuidade e atendimento. O seguro representa:",
      "choices": [
        "A) Evitação integral.",
        "B) Eliminação da origem da ameaça.",
        "C) Redução garantida da probabilidade de ataque.",
        "D) Aceitação automática.",
        "E) Transferência parcial de consequências."
      ],
      "answer": "E",
      "explanation": "O seguro redistribui perdas cobertas; impactos e obrigações não cobertos permanecem com a instituição.",
      "sources": [
        [
          "NIST SP 800-39 — Managing Information Security Risk",
          "https://csrc.nist.gov/pubs/sp/800/39/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1c.1-v2.txt",
      "pdf": "acervo/revisao/pdf/1c.1-v2.pdf",
      "audio": "acervo/revisao/audio/1c.1-v2.mp3",
      "duracao": 161.1
    },
    "1c.2": {
      "id": "1c.2",
      "titulo": "Plano de tratamento, exceções e responsabilidade",
      "title": "O plano que pode ser fiscalizado",
      "angle": "Documento de auditoria",
      "subitens": "1.3; 1.4; 1.5",
      "paragraphs": [
        "Abra mentalmente um registro de risco. A descrição diz: corrigir problema em breve. Faltam o ativo, o evento, o responsável, o prazo, a evidência e o resultado esperado. Isso é uma intenção, não um plano capaz de sustentar acompanhamento.",
        "Um registro descreve o cenário, ativos e processos afetados, consequências, critérios de avaliação, controles existentes e risco residual estimado. O plano de tratamento transforma uma resposta escolhida em ações executáveis. Cada ação precisa indicar responsável, data-limite, recursos, dependências, resultado esperado, evidência e forma de reavaliar o risco. Os critérios de sucesso precisam ser definidos antes da execução; caso contrário, qualquer resultado pode ser apresentado como sucesso.",
        "O dono do risco acompanha a exposição e encaminha decisões. O executor implementa uma atividade. A alçada competente decide sobre aceitação ou exceções conforme as regras internas. Uma matriz de papéis pode ajudar a distinguir quem executa, quem responde pela aprovação, quem deve ser consultado e quem recebe informação. Não assuma que o administrador de um servidor tem autorização para aceitar qualquer risco do negócio.",
        "Considere um sistema fictício de fechamento diário. Uma correção incompatível com uma rotina exige prazo adicional. O plano identifica a versão afetada, a janela proposta, os ambientes abrangidos, o controle compensatório e os testes exigidos. Uma exceção formal registra a política da qual se desvia, justificativa, vigência, aprovado responsável e condições de monitoramento.",
        "Quando a exceção expira, o problema não se torna autorizado por silêncio. Reavalie exposição, regularize o desvio ou encaminhe decisão fundamentada. Se houver uma mudança emergencial, mantenha o processo institucional e as evidências necessárias. Se o teste de fechamento falhar, o tratamento ainda não demonstrou o resultado combinado.",
        "Uma boa leitura de prova pergunta: qual artefato comprova a ação e quem decide sobre o risco remanescente? Um plano é mais do que um ticket; ele liga uma decisão de risco ao resultado verificável."
      ],
      "visual": [
        [
          "Campo",
          "Exemplo fictício"
        ],
        [
          "Cenário",
          "Indisponibilidade do fechamento"
        ],
        [
          "Ação",
          "Atualização e teste de dependências"
        ],
        [
          "Responsáveis",
          "Gestor do risco e equipe executora"
        ],
        [
          "Prazo",
          "Janela aprovada"
        ],
        [
          "Evidência",
          "Versão em execução e teste funcional"
        ],
        [
          "Decisão",
          "Reavaliar residual após a verificação"
        ]
      ],
      "question": "O executor registrou a ação como concluída, mas o teste de sucesso definido no plano falhou. Qual conduta é apropriada?",
      "choices": [
        "A) Baixar a ação porque foi executada.",
        "B) Reclassificar o risco sem evidência.",
        "C) Registrar a falha, reavaliar o risco e manter acompanhamento até decisão fundamentada.",
        "D) Prorrogar a exceção automaticamente.",
        "E) Atribuir a aceitação ao executor por padrão."
      ],
      "answer": "C",
      "explanation": "A execução não comprova o resultado. O desvio deve permanecer registrado e tratado conforme a alçada e os critérios.",
      "sources": [
        [
          "NIST SP 800-39 — Managing Information Security Risk",
          "https://csrc.nist.gov/pubs/sp/800/39/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning",
          "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1c.2-v2.txt",
      "pdf": "acervo/revisao/pdf/1c.2-v2.pdf",
      "audio": "acervo/revisao/audio/1c.2-v2.mp3",
      "duracao": 155.1
    },
    "1c.3": {
      "id": "1c.3",
      "titulo": "KPI, KRI, SLAs e redução da superfície de ataque",
      "title": "Noventa e oito por cento não é segurança",
      "angle": "Painel de indicadores",
      "subitens": "1.6; 1.7; 1.8",
      "paragraphs": [
        "Um painel mostra noventa e oito por cento de correções entregues no prazo. Outro informa dois serviços críticos acessíveis pela internet com vulnerabilidades prioritárias em aberto. Qual painel representa a realidade? Os dois podem estar certos.",
        "Um indicador-chave de desempenho, KPI, mede aspectos da execução de um processo. Um indicador-chave de risco, KRI, sinaliza exposição em relação a um objetivo. Um acordo de nível de serviço, SLA, estipula compromissos mensuráveis, como prazos e condições de atendimento. O prazo não é a mesma coisa que o percentual de cumprimento desse prazo.",
        "Suponha que haja duzentas correções com vencimento no mês. Cento e noventa e seis foram verificadas no prazo. O KPI é cento e noventa e seis dividido por duzentos, vezes cem: noventa e oito por cento. A fórmula depende da definição do denominador, da fonte dos dados e da regra para tratar chamados sem resultado. Se os ativos mais relevantes ficaram fora do inventário, a métrica pode melhorar sem que o risco diminua.",
        "Um KRI possível é a quantidade de ativos críticos expostos à internet com falhas prioritárias acima do prazo definido. Estabeleça limiar, frequência, dono, fonte e resposta ao desvio. O valor de um bom indicador é facilitar decisões; não basta apresentar um gráfico bonito. Acompanhe tendência, cobertura e concentração em serviços essenciais.",
        "A superfície de ataque abrange pontos pelos quais um sistema pode ser alcançado ou influenciado. Reduzir a superfície envolve retirar serviços desnecessários, simplificar interfaces, limitar acessos e eliminar contas obsoletas. Isso precisa ser validado: uma interface desativada em um ambiente não significa que foi desativada em todos.",
        "Se os noventa e oito por cento vêm de chamados pequenos, mas os dois serviços críticos concentram o risco, o plano precisa tratar a exposição específica. A melhor métrica é aquela que conecta evidências, ação e objetivo institucional, em vez de premiar apenas volume de trabalho."
      ],
      "visual": [
        [
          "Indicador",
          "Cálculo ou definição fictícia"
        ],
        [
          "KPI",
          "196 / 200 × 100 = 98% no prazo"
        ],
        [
          "KRI",
          "2 ativos críticos expostos com falhas vencidas"
        ],
        [
          "SLA",
          "Prazo pactuado para categoria de serviço"
        ],
        [
          "Cobertura",
          "Ativos verificados / ativos no universo definido"
        ]
      ],
      "question": "Uma unidade atingiu 98% de correções no prazo, mas manteve serviços críticos expostos com achados prioritários vencidos. Qual ação é mais adequada?",
      "choices": [
        "A) Declarar risco baixo pelo KPI.",
        "B) Monitorar KRI por criticidade e exposição, além do KPI de execução.",
        "C) Substituir KRI por quantidade total de chamados fechados.",
        "D) Excluir ativos críticos do denominador.",
        "E) Usar SLA como sinônimo de risco residual."
      ],
      "answer": "B",
      "explanation": "KPI e KRI respondem a perguntas diferentes. O risco concentrado precisa aparecer na avaliação e orientar prioridade.",
      "sources": [
        [
          "NIST SP 800-55 Vol. 1 — Measurement Guide",
          "https://csrc.nist.gov/pubs/sp/800/55/v1/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "CISA BOD 23-01 — referência técnica federal norte-americana, não obrigação brasileira",
          "https://www.cisa.gov/news-events/directives/bod-23-01-improving-asset-visibility-and-vulnerability-detection-federal-networks"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/1c.3-v2.txt",
      "pdf": "acervo/revisao/pdf/1c.3-v2.pdf",
      "audio": "acervo/revisao/audio/1c.3-v2.mp3",
      "duracao": 139.4
    },
    "2a.1": {
      "id": "2a.1",
      "titulo": "Red, Blue e Purple Team: papéis e limites",
      "title": "Um exercício, três perspectivas",
      "angle": "Comparação de equipes",
      "subitens": "2.1",
      "paragraphs": [
        "São dez horas da manhã em um exercício autorizado. A equipe vermelha registra que executou o cenário combinado. A equipe azul não observa o evento esperado. Na reunião final, as duas descobrem que a coleta não incluía uma fonte necessária. Quem ganhou? A organização deveria ganhar, porque encontrou uma deficiência que pode corrigir.",
        "Red Team atua como adversário simulado, com objetivos e escopo aprovados, para avaliar a resposta das defesas. Em geral, seu valor está em explorar a relação entre pessoas, processos e controles em um cenário representativo. Um teste de intrusão pode ter objetivo mais delimitado, como avaliar a exposição de um sistema. Uma avaliação de vulnerabilidades concentra-se na identificação e análise de fraquezas. As modalidades se relacionam, mas não são necessariamente equivalentes.",
        "Blue Team monitora, detecta, investiga e responde, operando controles e melhorando a capacidade defensiva. Pode avaliar os registros do exercício, os alertas, a comunicação e as decisões de contenção. A ausência de um alerta não comprova ausência da atividade: a lacuna pode estar na coleta, na regra ou no processo.",
        "Purple Team promove colaboração entre ataque simulado e defesa. Não precisa ser uma terceira equipe permanente. Pode assumir o formato de sessões conjuntas para relacionar ações controladas, sinais esperados, detecções e melhorias. O foco é aprender e demonstrar evolução.",
        "O tipo de exercício depende do objetivo. Se a finalidade é testar prontidão sem aviso, divulgar o roteiro aos defensores pode alterar o resultado. Se a finalidade é criar e validar detecções, a colaboração é desejável. Autorização e condição de parada devem existir mesmo quando a equipe operacional desconhece detalhes. Ao final, compare evidências, planeje correções e repita o cenário em condições adequadas.",
        "Uma pegadinha recorrente em questões conceituais é considerar Purple Team uma equipe de monitoramento autônoma ou confundir toda avaliação de segurança com Red Team. Pergunte se o enunciado descreve simulação adversarial, defesa operacional ou colaboração que transforma observações em melhoria verificável."
      ],
      "visual": [
        [
          "Modalidade",
          "Pergunta central"
        ],
        [
          "Red Team",
          "Como as defesas se comportam frente à emulação?"
        ],
        [
          "Blue Team",
          "O que conseguimos detectar, investigar e responder?"
        ],
        [
          "Purple Team",
          "Como melhorar em conjunto e verificar?"
        ],
        [
          "Avaliação de vulnerabilidades",
          "Quais fraquezas foram identificadas?"
        ]
      ],
      "question": "As equipes revisam juntas a emulação e o alerta, aprimoram a regra e repetem o cenário autorizado. A atividade exemplifica principalmente:",
      "choices": [
        "A) Purple Team.",
        "B) Gestão passiva de inventário.",
        "C) Aceitação de risco.",
        "D) Teste de disponibilidade exclusivamente.",
        "E) Eliminação da necessidade de Blue Team."
      ],
      "answer": "A",
      "explanation": "A prática integra observações de emulação e defesa para validar melhorias; não exige uma terceira equipe permanente.",
      "sources": [
        [
          "NIST Glossary — Red Team",
          "https://csrc.nist.gov/glossary/term/red_team"
        ],
        [
          "NIST Glossary — Blue Team",
          "https://csrc.nist.gov/glossary/term/blue_team"
        ],
        [
          "CISA — Red Team Assessment of a U.S. Critical Infrastructure Organization",
          "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-059a"
        ],
        [
          "NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment",
          "https://csrc.nist.gov/pubs/sp/800/115/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/2a.1-v2.pdf",
      "audio": "acervo/revisao/audio/2a.1-v2.mp3",
      "duracao": 149.5
    },
    "2a.2": {
      "id": "2a.2",
      "titulo": "MITRE ATT&CK: táticas, técnicas e procedimentos",
      "title": "Como ler uma linha do MITRE ATT&CK",
      "angle": "Leitura de referência",
      "subitens": "2.3; 2.6",
      "paragraphs": [
        "Abra a matriz Enterprise do MITRE ATT&CK como quem consulta um mapa. Não procure uma sequência rígida de ataque. Procure a intenção tática e o comportamento que a evidência permite descrever.",
        "ATT&CK significa Adversarial Tactics, Techniques, and Common Knowledge. O referencial organiza comportamentos observados de adversários e oferece uma linguagem compartilhada para inteligência, investigação e avaliação de coberturas. Existem matrizes voltadas a Enterprise, Mobile e sistemas de controle industrial.",
        "Tática explica o objetivo do comportamento. Técnica descreve como aquele objetivo pode ser perseguido. Subtécnica detalha uma variante mais específica. Procedimento descreve a implementação observada em um caso. Por exemplo, Discovery é a tática de descoberta. A técnica Account Discovery possui o identificador T1087. A subtécnica Domain Account, T1087.002, trata da descoberta de contas de domínio. Um registro específico de uma atividade observada sustentaria, com contexto, uma hipótese de mapeamento para essa subtécnica.",
        "Um código não é um indicador de comprometimento. T1087.002 identifica uma categoria de comportamento; um domínio suspeito ou uma impressão digital de arquivo pode ser um indicador observável. O código também não identifica automaticamente um atacante. Atividades legítimas podem parecer semelhantes, e atribuição requer evidências adicionais e avaliação de confiança.",
        "Como um auditor utiliza o referencial? Escolhe comportamentos relevantes ao risco da instituição, verifica quais fontes e análises poderiam observá-los e confronta a capacidade declarada com evidências de teste. Cobrir uma técnica na matriz não significa detectar todas as subtécnicas nem todos os procedimentos possíveis. Uma regra só vale nas condições em que foi implementada, observada e testada.",
        "Na prova, rejeite a frase de que as colunas da matriz determinam uma ordem cronológica obrigatória. Comportamentos podem se repetir e servir a mais de um objetivo. O propósito da matriz é organizar conhecimento e apoiar decisões defensivas, não substituir a análise de um incidente."
      ],
      "visual": [
        [
          "Nível",
          "Exemplo da matriz Enterprise"
        ],
        [
          "Tática",
          "Discovery"
        ],
        [
          "Técnica",
          "Account Discovery (T1087)"
        ],
        [
          "Subtécnica",
          "Domain Account (T1087.002)"
        ],
        [
          "Procedimento",
          "Implementação observada e documentada"
        ]
      ],
      "question": "Um relatório associa um comportamento a T1087.002. Qual afirmação está correta?",
      "choices": [
        "A) O código comprova a identidade do atacante.",
        "B) O código é o hash de uma amostra.",
        "C) O código determina a posição cronológica obrigatória do evento.",
        "D) O código classifica uma subtécnica de descoberta de contas de domínio.",
        "E) Uma detecção da técnica prova cobertura de qualquer procedimento."
      ],
      "answer": "D",
      "explanation": "A classificação fornece vocabulário de comportamento; contexto e evidências determinam detecção, atribuição e cobertura.",
      "sources": [
        [
          "MITRE ATT&CK — FAQ",
          "https://attack.mitre.org/resources/faq/"
        ],
        [
          "MITRE ATT&CK — T1087 Account Discovery",
          "https://attack.mitre.org/techniques/T1087/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/2a.2-v2.pdf",
      "audio": "acervo/revisao/audio/2a.2-v2.mp3",
      "duracao": 162.5
    },
    "2a.3": {
      "id": "2a.3",
      "titulo": "Inteligência de ameaças, IOCs e contexto",
      "title": "Uma pista vale mais com contexto",
      "angle": "Investigação de inteligência",
      "subitens": "2.4; 2.5",
      "paragraphs": [
        "Chega um alerta setorial: um domínio pode estar associado a atividade maliciosa. O Burrão quer bloquear imediatamente. A equipe precisa saber se o indicador está atualizado, quem o observou, qual comportamento sustenta a hipótese e qual seria o efeito do bloqueio neste ambiente.",
        "Inteligência de ameaças cibernéticas, CTI, transforma informações em conhecimento útil para decisões. Um ciclo de inteligência pode começar com requisitos: o que queremos entender? Seguem coleta, processamento, análise, disseminação e retorno dos destinatários. A nomenclatura varia conforme o método, mas a inteligência deve responder a uma necessidade concreta e ser reavaliada com novas evidências.",
        "Os níveis ajudam a distinguir público e objetivo. Estratégico informa direção, tendências e exposição institucional. Operacional ajuda a compreender atividades e campanhas relevantes. Tático descreve comportamentos, técnicas e procedimentos. Técnico trabalha com observáveis, como domínios, endereços e hashes. Essas divisões são práticas, não uma taxonomia universal que toda organização deve adotar.",
        "Um IOC, indicador de comprometimento, associa um observável a uma atividade potencialmente maliciosa. Endereços compartilhados e domínios podem mudar de uso. Um hash identifica uma sequência específica de bytes, mas uma pequena alteração pode mudar o valor. Um indicador é uma pista de investigação. Não confirma por si só o comprometimento de um ativo. Considere fonte, validade, confiança, contexto, observações internas e possíveis usos legítimos.",
        "STIX é um padrão para representar e relacionar informações de inteligência de ameaças em formato estruturado. TAXII é um protocolo de intercâmbio automatizado dessas informações. A distinção é semelhante à diferença entre estrutura da informação e mecanismo de transporte. Uma integração padronizada não garante que a fonte seja confiável ou relevante.",
        "No banco fictício, o domínio coincide apenas com uma consulta de uma ferramenta autorizada de inteligência. A equipe registra a correspondência, confirma a origem, mantém monitoramento e evita confundir a pista com um incidente confirmado. Já uma correspondência contextualizada em um serviço sensível poderia justificar investigação urgente.",
        "Em vez de acumular milhares de indicadores, procure responder a decisões: o que monitorar, o que investigar e quais sinais precisam de reavaliação?"
      ],
      "visual": [
        [
          "Nível de CTI",
          "Destinatário ou uso"
        ],
        [
          "Estratégico",
          "Direção e decisões de risco"
        ],
        [
          "Operacional",
          "Campanhas e atividade relevante"
        ],
        [
          "Tático",
          "TTPs e mecanismos de defesa"
        ],
        [
          "Técnico",
          "Observáveis e indicadores contextualizados"
        ],
        [
          "STIX / TAXII",
          "Representação / intercâmbio"
        ]
      ],
      "question": "Qual afirmação distingue corretamente STIX, TAXII e IOC?",
      "choices": [
        "A) STIX representa inteligência; TAXII permite intercâmbio; um IOC exige contexto.",
        "B) TAXII calcula a severidade CVSS.",
        "C) Toda correspondência com IOC comprova invasão.",
        "D) STIX e TAXII são sensores de endpoint.",
        "E) IOC é sinônimo de técnica MITRE."
      ],
      "answer": "A",
      "explanation": "STIX estrutura os dados e TAXII os transporta; indicadores são pistas interpretadas com evidências e validade.",
      "sources": [
        [
          "NIST SP 800-150 — Guide to Cyber Threat Information Sharing",
          "https://csrc.nist.gov/pubs/sp/800/150/final"
        ],
        [
          "OASIS — STIX 2.1",
          "https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html"
        ],
        [
          "OASIS — TAXII 2.1",
          "https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/2a.3-v2.pdf",
      "audio": "acervo/revisao/audio/2a.3-v2.mp3",
      "duracao": 177.0
    },
    "2a.4": {
      "id": "2a.4",
      "titulo": "Simulação controlada de ataques e validação de controles",
      "title": "O que exatamente o exercício comprovou?",
      "angle": "Planejamento de teste",
      "subitens": "2.2",
      "paragraphs": [
        "Um responsável afirma que o sistema de detecção passou no teste porque o coletor recebeu a mensagem. Aponte a lacuna: receber uma mensagem não é o mesmo que reconhecê-la, gerar alerta ou tomar a decisão esperada.",
        "Uma simulação controlada de ataque é uma avaliação planejada, autorizada e documentada. Seu desenho começa com o objetivo e as regras de engajamento: ambientes permitidos, janela, participantes, limites, mecanismos para interrupção e forma de encaminhar efeitos inesperados. O teste de segurança não transfere autoridade ilimitada aos executores. Em ambientes sensíveis, dados sintéticos e ambientes isolados reduzem impacto operacional.",
        "Há formatos diferentes de avaliação. Uma discussão de mesa, ou tabletop, examina decisões e comunicação em um cenário sem necessariamente executar atividade técnica. Uma avaliação técnica observa o comportamento de controles e sistemas em condições autorizadas. Um teste de intrusão e uma emulação adversarial têm objetivos e escopos que podem diferir. A escolha deve responder à pergunta de avaliação, não ao nome mais sofisticado.",
        "Defina evidência para cada objetivo. Prevenção: o evento ficou impedido pela medida prevista? Detecção: a fonte registrou a condição e a análise produziu o alerta esperado? Resposta: o alerta foi triado e encaminhado na alçada e no prazo estipulados? Recuperação: a função afetada voltou em condições verificadas? Cada evidência demonstra uma parte, não o êxito universal.",
        "Imagine um cenário fictício que gera um evento sintético de identidade. O log chegou, a análise detectou e o chamado foi aberto. Contudo, o gestor responsável recebeu a notificação tarde. O teste revelou uma lacuna de processo, mesmo com tecnologia funcionando. O plano de melhoria define responsável, ajuste de comunicação, critério de sucesso e reteste comparável.",
        "A avaliação precisa registrar o escopo realmente exercitado. Testar cinco comportamentos não demonstra prontidão contra qualquer ameaça. O relatório deve indicar resultados, limitações, evidências, riscos e ações. Um auditor desconfia de um certificado genérico de sucesso sem critérios previamente definidos."
      ],
      "visual": [
        [
          "Evidência",
          "Demonstra"
        ],
        [
          "Evento coletado",
          "Visibilidade naquele ponto"
        ],
        [
          "Alerta gerado",
          "Detecção naquela condição"
        ],
        [
          "Caso escalado",
          "Fluxo de resposta observado"
        ],
        [
          "Reteste aprovado",
          "Melhoria verificada no escopo"
        ]
      ],
      "question": "Um evento de teste apareceu no coletor, mas não gerou o alerta esperado. Qual conclusão é adequada?",
      "choices": [
        "A) Todos os controles funcionaram.",
        "B) Não houve coleta.",
        "C) A coleta foi confirmada; a detecção esperada falhou e precisa de avaliação.",
        "D) O incidente real está comprovado.",
        "E) O teste deve ser descartado sem registro."
      ],
      "answer": "C",
      "explanation": "Cada objetivo requer evidência própria. Registre a lacuna de detecção, trate a causa e reteste.",
      "sources": [
        [
          "NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment",
          "https://csrc.nist.gov/pubs/sp/800/115/final"
        ],
        [
          "CISA — Red Team Assessment of a U.S. Critical Infrastructure Organization",
          "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-059a"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2a.4-v2.txt",
      "pdf": "acervo/revisao/pdf/2a.4-v2.pdf",
      "audio": "acervo/revisao/audio/2a.4-v2.mp3",
      "duracao": 145.7
    },
    "2b.1": {
      "id": "2b.1",
      "titulo": "SOC, coleta, triagem e escalonamento",
      "title": "Uma central de operações é mais que um painel",
      "angle": "Fluxo operacional",
      "subitens": "2.7; 2.11",
      "paragraphs": [
        "A central de segurança recebe um alerta vermelho de uma identidade ligada a um serviço essencial. A tela não fornece nome do ativo nem seu responsável. Se o analista simplesmente repassar o alerta, outra equipe perderá tempo para saber o que aconteceu. O SOC precisa sustentar decisões, não só encaminhar mensagens.",
        "O Centro de Operações de Segurança coordena pessoas, processos e tecnologias para monitoramento, detecção, investigação e resposta. Uma arquitetura típica conecta fontes de telemetria, coletores, transporte, armazenamento, normalização, análise, alertas e gestão de casos. Um SIEM pode centralizar correlação; soluções como EDR e NDR fornecem telemetria; SOAR pode integrar etapas de resposta. A arquitetura concreta depende da cobertura, do contexto e das responsabilidades.",
        "Na triagem, confirme o sinal, a fonte, a identidade, o ativo, a criticidade, o histórico e a confiança. Classifique o caso conforme critérios e determine necessidade de investigação. Escalonar pode significar pedir conhecimento especializado, aumentar a prioridade ou acionar quem tem poder de decisão. A divisão em níveis, como triagem inicial, investigação e análise especializada, é um modelo organizacional possível, não exigência universal. Um SOC pode ser interno, terceirizado ou híbrido.",
        "Qual é o papel dos registros confiáveis? Horários sincronizados ajudam a reconstruir a sequência. Campos consistentes e inventário permitem relacionar entidades. Lacunas de coleta precisam virar incidentes operacionais ou pendências de visibilidade, não indicadores de segurança falsamente positivos.",
        "No caso fictício, o analista enriquece a identidade com informação do inventário e descobre que ela movimenta uma rotina crítica. Confere a janela de manutenção e outras fontes. Encaminha hipótese, evidências, alcance, criticidade e ação esperada ao responsável pela investigação, sem declarar comprometimento apenas pela cor do alerta.",
        "Meça o desempenho da central de modo coerente. Tempo de detecção, tempo de triagem, tempo de resposta e cobertura de fontes são medidas diferentes. Uma média que melhora por deixar de receber registros não indica, necessariamente, defesa melhor. A pergunta do auditor é se a fila e as métricas representam o ambiente que deveria ser observado."
      ],
      "visual": [
        [
          "Fluxo do SOC",
          "Entrega"
        ],
        [
          "Fontes e coleta",
          "Telemetria, horário, alcance"
        ],
        [
          "Normalização e análise",
          "Eventos comparáveis"
        ],
        [
          "Detecção e triagem",
          "Alertas contextualizados"
        ],
        [
          "Investigação e escalonamento",
          "Caso, evidências e decisão"
        ],
        [
          "Resposta e melhoria",
          "Ações verificadas e lições"
        ]
      ],
      "question": "A fonte de logs de um sistema crítico ficou indisponível e o SOC exibiu zero alertas dessa fonte. Qual tratamento é tecnicamente correto?",
      "choices": [
        "A) Certificar ausência de incidentes.",
        "B) Registrar lacuna, restaurar coleta e buscar outras evidências do período.",
        "C) Registrar falso positivo de todos os eventos.",
        "D) Encerrar a investigação automaticamente.",
        "E) Atribuir a falha à equipe vermelha sem evidência."
      ],
      "answer": "B",
      "explanation": "A ausência de dados limita a conclusão. Restaure a visibilidade, examine o período e registre a incerteza.",
      "sources": [
        [
          "Microsoft Learn — Microsoft Sentinel (documentação de implementação)",
          "https://learn.microsoft.com/pt-br/azure/sentinel/overview"
        ],
        [
          "NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations",
          "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
        ],
        [
          "NIST SP 800-55 Vol. 1 — Measurement Guide",
          "https://csrc.nist.gov/pubs/sp/800/55/v1/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/2b.1-v2.pdf",
      "audio": "acervo/revisao/audio/2b.1-v2.mp3",
      "duracao": 172.5
    },
    "2b.2": {
      "id": "2b.2",
      "titulo": "SIEM versus SOAR: correlação, automação e playbooks",
      "title": "SIEM observa, SOAR coordena",
      "angle": "Mecanismo de decisão",
      "subitens": "2.8",
      "paragraphs": [
        "Dois sistemas de autenticação registram eventos com nomes de campos diferentes. Um deles informa horário em uma zona local; o outro usa referência universal. Como cruzar os registros? Antes de falar sobre inteligência artificial ou automação, precisamos transformar os dados em algo comparável.",
        "SIEM significa Security Information and Event Management. Reúne informações de segurança, permite pesquisa e correlação e ajuda a produzir alertas. Uma integração pode coletar eventos, normalizar formatos, enriquecer com contexto e aplicar uma regra. A correlação procura relacionar observações que possuem elementos em comum, como conta, ativo, comportamento ou intervalo de tempo. Um registro não sincronizado ou sem identificação pode gerar conclusões equivocadas. Correlação não significa prova automática de causalidade.",
        "SOAR significa Security Orchestration, Automation and Response. Orquestração coordena ferramentas e etapas. Automação executa tarefas repetitivas. Resposta trata o caso segundo critérios e autoridade. Um playbook formaliza entrada, condições, ações, responsáveis, aprovações, caminhos para erro e registro. É possível automatizar o enriquecimento de inventário e a abertura de chamado, deixando o bloqueio de uma identidade sensível sujeito à decisão prevista.",
        "Imagine três eventos fictícios: uma autenticação incomum, uma alteração de privilégio e uma tentativa de acesso a uma função crítica. O SIEM correlaciona os eventos que compartilham entidade e contexto, gerando um alerta. O playbook consulta o catálogo, reúne evidências e encaminha o caso. O analista verifica se a atividade coincide com mudança autorizada. Uma medida operacional só é executada após a avaliação exigida.",
        "Uma mesma plataforma comercial pode oferecer as duas capacidades. Não tente classificá-la apenas pela marca. Examine o verbo do enunciado: coletar, pesquisar, normalizar e correlacionar remetem ao SIEM; coordenar integrações, automatizar tarefas e executar fluxo de resposta remetem ao SOAR.",
        "Quanto mais automatizado o processo, mais importante é testar casos de falha: integração indisponível, dado ausente, alerta duplicado ou decisão sem autorização. A automação acelera decisões corretas, mas também pode acelerar erros quando o processo é mal definido."
      ],
      "visual": [
        [
          "Função",
          "Mais típica de"
        ],
        [
          "Normalização e correlação",
          "SIEM"
        ],
        [
          "Pesquisa central de eventos",
          "SIEM"
        ],
        [
          "Enriquecimento e abertura de caso",
          "SOAR"
        ],
        [
          "Playbook com aprovação e tratamento de falhas",
          "SOAR"
        ]
      ],
      "question": "Uma plataforma correlaciona autenticação e eventos de acesso; outra rotina enriquece o alerta e solicita aprovação antes da contenção. As funções predominantes são, respectivamente:",
      "choices": [
        "A) EDR e NDR.",
        "B) SOAR e SIEM.",
        "C) CTI e CVSS.",
        "D) SIEM e SOAR.",
        "E) NDR e gestão de patches."
      ],
      "answer": "D",
      "explanation": "Correlação pertence à função típica de SIEM; coordenação de ações e aprovações caracteriza SOAR. Produtos podem integrar as duas.",
      "sources": [
        [
          "Microsoft Learn — Microsoft Sentinel (documentação de implementação)",
          "https://learn.microsoft.com/pt-br/azure/sentinel/overview"
        ],
        [
          "Microsoft Learn — Automate responses with playbooks (documentação de implementação)",
          "https://learn.microsoft.com/en-us/azure/sentinel/automate-responses-with-playbooks"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/2b.2-v2.pdf",
      "audio": "acervo/revisao/audio/2b.2-v2.mp3",
      "duracao": 176.0
    },
    "2b.3": {
      "id": "2b.3",
      "titulo": "EDR, XDR e NDR: diferenças e cobertura",
      "title": "Onde procurar cada evidência?",
      "angle": "Matriz de visibilidade",
      "subitens": "2.8",
      "paragraphs": [
        "Um analista dispõe de três pistas: um fluxo de rede fora do padrão, o processo associado àquela comunicação e uma atividade incomum de identidade registrada em outra ferramenta. Para entender o caso, ele precisa saber em qual ponto cada evidência foi coletada.",
        "EDR, Endpoint Detection and Response, produz, conforme os sensores instalados, telemetria de estações e servidores. Processos, arquivos e conexões podem ser associados ao equipamento. A solução também pode oferecer investigação e ações de contenção. Se o agente estiver ausente, inoperante ou limitado pela plataforma, a cobertura muda. EDR não equivale simplesmente a antivírus, embora capacidades de prevenção possam estar integradas.",
        "NDR, Network Detection and Response, observa tráfego e sinais de comunicação de rede. Fluxos e metadados ajudam a identificar origem, destino, horário e padrões anômalos. Tráfego cifrado pode deixar metadados úteis; sem acesso autorizado e adequado, o conteúdo não é necessariamente visível. Um sensor não enxerga o que não passa por seu ponto de observação.",
        "XDR, Extended Detection and Response, correlaciona sinais de domínios diferentes, por exemplo, email, identidade, endpoints e nuvem. A integração busca ampliar o contexto de investigação e resposta. A abrangência depende das fontes efetivamente integradas e da capacidade do produto. Não se deve presumir que XDR substitui qualquer SIEM, SOAR ou NDR. As classes têm interseções, e o objetivo da arquitetura define a combinação.",
        "Veja um caso fictício. Um fluxo indica comunicação entre duas estações. O NDR oferece contexto de rede. O EDR ajuda a associá-la a um processo, se esse dado foi registrado. Uma plataforma XDR cruza os indícios com identidade e correio eletrônico, deixando claro o que cada fonte sustenta. O SIEM pode receber parte dessas evidências para consultas e correlação mais ampla.",
        "Uma questão difícil não pergunta apenas a sigla. Ela descreve uma evidência necessária e uma limitação, obrigando você a escolher a fonte de dados mais adequada. Não existe ferramenta onisciente: toda observação tem alcance, permissões e lacunas."
      ],
      "visual": [
        [
          "Solução",
          "Visibilidade típica",
          "Limitação"
        ],
        [
          "EDR",
          "Processo e arquivo no endpoint",
          "Agente e cobertura"
        ],
        [
          "NDR",
          "Fluxos e metadados de rede",
          "Ponto de coleta e cifragem"
        ],
        [
          "XDR",
          "Correlação entre domínios",
          "Integrações disponíveis"
        ],
        [
          "SIEM",
          "Análise de registros diversas fontes",
          "Qualidade e cobertura dos dados"
        ]
      ],
      "question": "A rede registrou uma comunicação suspeita. A investigação precisa identificar o processo da estação que iniciou o fluxo. Qual recurso é mais apropriado?",
      "choices": [
        "A) Somente o catálogo CVE.",
        "B) Somente a matriz de riscos.",
        "C) Telemetria de endpoint, caso o sensor tenha registrado a associação.",
        "D) O catálogo KEV.",
        "E) Exclusivamente o SLA de atendimento."
      ],
      "answer": "C",
      "explanation": "A associação entre processo e conexão exige evidência de endpoint. A disponibilidade da informação depende do sensor e de sua cobertura.",
      "sources": [
        [
          "Microsoft Learn — Endpoint Detection and Response (implementação)",
          "https://learn.microsoft.com/en-us/defender-endpoint/overview-endpoint-detection-response"
        ],
        [
          "Microsoft Learn — Defender XDR (implementação)",
          "https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender"
        ],
        [
          "Cisco — Network Detection and Response (referência de implementação)",
          "https://www.cisco.com/site/us/en/learn/topics/security/what-is-network-detection-response.html"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/2b.3-v2.pdf",
      "audio": "acervo/revisao/audio/2b.3-v2.mp3",
      "duracao": 158.9
    },
    "2c.1": {
      "id": "2c.1",
      "titulo": "Investigar e preservar evidências de incidentes",
      "title": "Preserve antes de interpretar",
      "angle": "Laboratório forense conceitual",
      "subitens": "2.9",
      "paragraphs": [
        "Dois registros sobre um mesmo pagamento mostram horários diferentes. Um foi registrado em horário local, outro em tempo universal. Um colega sugere substituir manualmente os horários originais para que fiquem iguais. Essa alteração comprometeria a possibilidade de explicar posteriormente o que foi coletado.",
        "A investigação de um incidente procura determinar o que ocorreu, quando, onde, quais ativos foram envolvidos e quais consequências podem existir. Começa com hipóteses e evidências; não deve começar com uma conclusão sobre a autoria. Defina fontes, escopo, autorização e prioridades de aquisição conforme a volatilidade, urgência e impacto da intervenção.",
        "A prática forense pode ser organizada em coleta, exame, análise e relato. Coleta preserva materiais e registros pertinentes. Exame extrai e organiza informações relevantes. Análise relaciona evidências e avalia hipóteses. Relato documenta métodos, resultados, limites e conclusões. Materiais voláteis podem desaparecer com mudanças de estado, enquanto outros persistem em armazenamento. O plano de aquisição deve ponderar isso com a segurança e a continuidade operacional; não há uma ordem única adequada a todo incidente.",
        "A cadeia de custódia registra origem, identificação, posse, transferência, acesso e manuseio das evidências. Cópias preservadas e controles de acesso ajudam a proteger integridade. Um hash permite verificar se o conteúdo mudou em relação ao valor de referência, mas não prova sozinho a autenticidade da origem, a autoria do evento ou a correção da coleta.",
        "Na instituição fictícia, preserve os logs originais com carimbos de data, fontes e metadados. Crie uma linha do tempo de análise, normalize os horários para referência comum e registre ajustes de fuso e incertezas de relógio. Correlacione identidade, registros da aplicação e movimentação autorizada. Quando a urgência exigir intervenção, documente a decisão e os dados que podem ficar indisponíveis.",
        "A conclusão deve separar fatos, inferências e hipóteses em aberto. Uma captura de tela pode auxiliar, mas não substitui automaticamente os registros originais e o histórico de aquisição. O auditor deve conseguir reconstruir como a análise chegou à conclusão, sem confiar exclusivamente em um resultado final."
      ],
      "visual": [
        [
          "Etapa",
          "Finalidade"
        ],
        [
          "Coleta",
          "Preservar evidência pertinente"
        ],
        [
          "Exame",
          "Organizar dados para análise"
        ],
        [
          "Análise",
          "Testar hipóteses e reconstruir eventos"
        ],
        [
          "Relato",
          "Explicar método, resultado e limitações"
        ],
        [
          "Hash e custódia",
          "Integridade verificável e histórico de manuseio"
        ]
      ],
      "question": "Os logs preservados usam referências de horário distintas. Qual procedimento mantém a cadeia de evidências?",
      "choices": [
        "A) Reescrever originais para equalizar horários.",
        "B) Descartar registros divergentes.",
        "C) Usar apenas captura de tela.",
        "D) Preservar originais; normalizar cópias de análise documentando ajustes.",
        "E) Usar hash para determinar autoria."
      ],
      "answer": "D",
      "explanation": "Preservar os valores originais sustenta verificabilidade; a normalização deve ocorrer de modo documentado no material de análise.",
      "sources": [
        [
          "NIST SP 800-86 — Integrating Forensic Techniques into Incident Response",
          "https://csrc.nist.gov/pubs/sp/800/86/final"
        ],
        [
          "NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations",
          "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2c.1-v2.txt",
      "pdf": "acervo/revisao/pdf/2c.1-v2.pdf",
      "audio": "acervo/revisao/audio/2c.1-v2.mp3",
      "duracao": 167.3
    },
    "2c.2": {
      "id": "2c.2",
      "titulo": "Contenção, erradicação, recuperação e lições aprendidas",
      "title": "Conter não é erradicar",
      "angle": "Linha do tempo do incidente",
      "subitens": "2.10",
      "paragraphs": [
        "Um serviço de pagamentos volta ao ar após a equipe isolar uma estação comprometida. O gestor quer declarar o incidente encerrado. O analista deve distinguir o que de fato foi demonstrado: a operação voltou parcialmente, mas a causa e o alcance ainda precisam ser avaliados.",
        "Contenção procura limitar dano e propagação. Pode envolver uma medida temporária aprovada sobre um recurso, uma identidade ou uma comunicação. A decisão considera evidências, urgência, impacto operacional e materiais que precisam ser preservados. Contenção não implica que o mecanismo do comprometimento foi removido.",
        "Erradicação trata a causa e os mecanismos que sustentam o incidente. Isso pode exigir correções, revogação de credenciais afetadas, reconstrução confiável ou remoção de condições que permitem recorrência, segundo as evidências. Verifique também outros ativos potencialmente relacionados. Recuperação é restaurar o serviço a condições aceitáveis, validar a função de negócio, verificar a integridade e monitorar sinais de reincidência. A volta do serviço é evidência importante, mas não prova isoladamente erradicação.",
        "Compare as referências do NIST. A publicação especial NIST oitocentos e sessenta e um, revisão dois, usava fases de preparação; detecção e análise; contenção, erradicação e recuperação; e atividade pós-incidente. A revisão três, de dois mil e vinte e cinco, substitui esse modelo por uma visão integrada ao Cybersecurity Framework dois ponto zero. Governar, identificar e proteger sustentam a preparação; detectar, responder e recuperar representam a resposta a incidentes; a melhoria contínua se alimenta de lições de todas as funções. A revisão três não torna inúteis os conceitos de contenção e erradicação previstos no edital.",
        "No caso fictício, a equipe restringe o recurso comprometido, investiga a causa, executa medidas de correção, valida os ativos envolvidos e restaura a função com testes. Depois prioriza melhorias com responsável, prazo e verificação. Essas atividades podem se sobrepor ou ser repetidas. Uma equipe não deve esperar uma cerimônia de encerramento para aplicar uma lição urgente.",
        "Na prova, confira a versão citada no enunciado. Um modelo histórico e um modelo atual podem usar organização diferente sem que os objetivos das atividades sejam contraditórios."
      ],
      "visual": [
        [
          "Modelo",
          "Organização"
        ],
        [
          "SP 800-61 Rev. 2",
          "Preparação → detecção/análise → contenção/erradicação/recuperação → pós-incidente"
        ],
        [
          "SP 800-61 Rev. 3",
          "Preparação: Govern/Identify/Protect; resposta: Detect/Respond/Recover; melhoria contínua"
        ],
        [
          "Atividades",
          "Conter dano; erradicar causa; recuperar serviço"
        ]
      ],
      "question": "Qual alternativa caracteriza corretamente a SP 800-61 Rev. 3?",
      "choices": [
        "A) Exige ignorar o risco antes da detecção.",
        "B) Integra resposta a incidentes ao CSF 2.0; preparação em Govern, Identify e Protect, resposta em Detect, Respond e Recover.",
        "C) Mantém a estrutura da revisão 2 como única sequência obrigatória.",
        "D) Define recuperação como prova automática de erradicação.",
        "E) Exclui melhoria contínua."
      ],
      "answer": "B",
      "explanation": "A revisão de 2025 integra preparação, resposta e melhoria à gestão de riscos; as atividades técnicas continuam relevantes.",
      "sources": [
        [
          "NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations",
          "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
        ],
        [
          "NIST SP 800-61 Rev. 2 (2012) — referência histórica, substituída pela Rev. 3",
          "https://csrc.nist.gov/pubs/sp/800/61/r2/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2c.2-v2.txt",
      "pdf": "acervo/revisao/pdf/2c.2-v2.pdf",
      "audio": "acervo/revisao/audio/2c.2-v2.mp3",
      "duracao": 165.9
    },
    "2c.3": {
      "id": "2c.3",
      "titulo": "Detecção, classificação de incidentes e melhoria contínua",
      "title": "Menos alertas pode ser pior",
      "angle": "Métricas de qualidade",
      "subitens": "2.9; 2.11",
      "paragraphs": [
        "Após ajustar uma regra, o painel registrou metade dos alertas. A diretoria deseja comemorar. Você pergunta se a regra ainda detecta eventos realmente relevantes. Essa diferença entre volume e qualidade é central na melhoria contínua.",
        "Evento é uma ocorrência observável. Alerta é um sinal selecionado para avaliação. Um incidente de segurança envolve comprometimento real ou iminente das propriedades de segurança, ou violação ou ameaça de violação de políticas e requisitos aplicáveis. Critérios organizacionais orientam a declaração, prioridade e tratamento, mas uma política interna não transforma qualquer evento benigno em comprometimento comprovado. Classifique considerando categoria, alcance, criticidade, impacto e urgência, explicitando a confiança nas evidências.",
        "Uma detecção pode produzir verdadeiros positivos, falsos positivos, verdadeiros negativos e falsos negativos, conforme uma referência de avaliação. Em um teste controlado, havia quarenta ocorrências de interesse. A regra detectou trinta e duas delas e gerou oito alertas indevidos. Houve trinta e dois verdadeiros positivos, oito falsos negativos e oito falsos positivos. A precisão dos alertas é trinta e dois dividido por quarenta, oitenta por cento. A sensibilidade da detecção também é trinta e dois dividido por quarenta, oitenta por cento neste caso. Isso não significa que ambas as métricas sempre tenham o mesmo resultado.",
        "MTTD costuma indicar tempo médio até a detecção. MTTR é uma sigla ambígua: pode representar tempo médio para responder, resolver, recuperar ou reparar, conforme o uso. Declare o significado e os marcos de início e fim. O tempo de uma triagem também não deve ser confundido com a duração de todo o incidente.",
        "Após uma mudança em uma regra, compare resultados em situações representativas, teste se ocorrências relevantes continuam visíveis, acompanhe falsos positivos e registre lacunas de fontes. Analise o impacto sobre os serviços e defina dono e prazo para os ajustes.",
        "A melhoria contínua não consiste em reduzir alertas a qualquer custo. O objetivo é manter ou ampliar a capacidade de detectar e responder com menos ruído, menos atrasos e menor exposição. A medição precisa considerar aquilo que poderia ter sido perdido."
      ],
      "visual": [
        [
          "Medida",
          "Fórmula no exercício"
        ],
        [
          "Precisão",
          "VP / (VP + FP) = 32 / 40 = 80%"
        ],
        [
          "Sensibilidade (recall)",
          "VP / (VP + FN) = 32 / 40 = 80%"
        ],
        [
          "MTTD",
          "Média entre marco definido e detecção"
        ],
        [
          "MTTR",
          "Definir o significado e os marcos"
        ]
      ],
      "question": "Em teste com 40 ocorrências relevantes, uma regra detectou 32 e gerou mais 8 alertas indevidos. Qual afirmação é correta?",
      "choices": [
        "A) A precisão é 100%.",
        "B) Não houve falsos negativos.",
        "C) A precisão e a sensibilidade são 80% neste exemplo.",
        "D) Menos alertas garante maior cobertura.",
        "E) MTTR tem uma definição universal."
      ],
      "answer": "C",
      "explanation": "32/(32+8) = 80% para precisão; 32/(32+8) = 80% para sensibilidade neste conjunto. Os denominadores são conceitualmente diferentes.",
      "sources": [
        [
          "NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations",
          "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
        ],
        [
          "NIST SP 800-55 Vol. 1 — Measurement Guide",
          "https://csrc.nist.gov/pubs/sp/800/55/v1/final"
        ],
        [
          "NIST Glossary — Incident",
          "https://csrc.nist.gov/glossary/term/incident"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/2c.3-v2.txt",
      "pdf": "acervo/revisao/pdf/2c.3-v2.pdf",
      "audio": "acervo/revisao/audio/2c.3-v2.mp3",
      "duracao": 165.9
    },
    "3a.1": {
      "id": "3a.1",
      "titulo": "Ciclo seguro de desenvolvimento e threat modeling",
      "title": "A fraude que nasce antes do código",
      "angle": "Oficina de desenho",
      "subitens": "3.1; 3.5",
      "paragraphs": [
        "Na mesa de desenho de um aplicativo de crédito há três caixas: celular, servidor de operações e banco de dados. Antes de escrever uma linha de código, pergunte quais informações passam pelas fronteiras de confiança e quem pode solicitar cada operação. O que aconteceria se um cliente conseguisse consultar a proposta de outro? E se o serviço de análise recebesse um dado adulterado?",
        "Modelagem de ameaças transforma essas perguntas em cenários a tratar. Um diagrama de fluxo mostra componentes, entradas, saídas, armazenamentos e fronteiras. STRIDE é uma técnica de apoio: falsificação de identidade, adulteração, repúdio, divulgação de informação, indisponibilidade e elevação de privilégio. Não é uma lista de vulnerabilidades comprovadas. Cada hipótese pode gerar requisitos e testes; por exemplo, exigir autorização por objeto e impedir que o cliente altere parâmetros de decisão protegidos.",
        "O desenvolvimento seguro não termina na análise inicial. O SSDF do NIST agrupa práticas em preparar a organização, proteger software, produzir software bem protegido e responder a vulnerabilidades. A proposta é incorporar segurança ao ciclo, independentemente de ser ágil ou tradicional. DevSecOps integra desenvolvimento, segurança e operações: políticas versionadas, análise automatizada, revisão e correções com responsáveis. A decisão de aceitar uma exceção pertence a quem detém a autoridade prevista, não ao scanner.",
        "Um requisito testável vale mais que a frase “o sistema deve ser seguro”. Escreva quais identidades podem aprovar propostas, qual evidência ficará registrada e como testar uma tentativa negada. Ameaça modelada, requisito, teste e resultado rastreáveis formam uma cadeia útil ao auditor."
      ],
      "visual": [
        [
          "Momento",
          "Entrega verificável"
        ],
        [
          "Desenho",
          "Fronteiras e ameaças"
        ],
        [
          "Implementação",
          "Requisitos e revisão"
        ],
        [
          "Integração",
          "Testes e políticas"
        ],
        [
          "Operação",
          "Correções e aprendizado"
        ]
      ],
      "question": "Qual artefato demonstra melhor a integração de uma ameaça identificada no desenho ao desenvolvimento?",
      "choices": [
        "A) Um gráfico de linhas de código.",
        "B) A aprovação informal de um desenvolvedor.",
        "C) Um teste de autorização associado ao requisito e à ameaça.",
        "D) A quantidade de reuniões realizadas.",
        "E) Apenas um relatório de produção sem contexto."
      ],
      "answer": "C",
      "explanation": "O vínculo entre cenário, requisito, teste e evidência permite verificar a mitigação. Métricas de volume não demonstram o controle.",
      "sources": [
        [
          "NIST SP 800-218 — SSDF, versão 1.1",
          "https://csrc.nist.gov/pubs/sp/800/218/final"
        ],
        [
          "OWASP Top 10:2025",
          "https://top10.owasp.org/2025/0x00_2025-Introduction/"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/3a.1-v2.pdf",
      "audio": "acervo/revisao/audio/3a.1-v2.mp3",
      "duracao": 133.7
    },
    "3a.2": {
      "id": "3a.2",
      "titulo": "OWASP: riscos de aplicações e APIs",
      "title": "Uma senha válida não autoriza tudo",
      "angle": "Inspeção de um pedido",
      "subitens": "3.1; 3.3; 3.5",
      "paragraphs": [
        "O cliente autenticado de um portal fictício consulta o próprio contrato. O identificador do contrato chega ao servidor como parâmetro. A interface mostra somente contratos daquele cliente, mas isso não é controle suficiente: a decisão precisa ser aplicada no servidor a cada objeto consultado. Quando falta essa verificação, existe risco de broken object level authorization, conhecido nas APIs como BOLA. Verificar autorização por função também é necessário; uma consulta comum não pode virar aprovação administrativa.",
        "O catálogo OWASP Top 10 reúne categorias de risco de aplicações, e o API Security Top 10 trata problemas próprios de interfaces de programação. Não são certificações nem listas completas de todas as falhas. Entre os temas, observe controle de acesso, configuração insegura, injeção, uso inseguro de componentes e autenticação. Em injeção, dados externos são interpretados como parte de uma instrução. Consultas parametrizadas separam instrução e valores; a validação de entrada e a autorização continuam necessárias.",
        "Pense ainda em uma chamada válida, porém repetida em ritmo excessivo. O consumo de recursos pode causar custo e afetar disponibilidade. Limites por usuário, tamanho, tempo e operação, definidos conforme o negócio, ajudam a controlar abuso. Respostas não devem revelar segredos nem detalhes internos desnecessários. Registros úteis precisam omitir informações pessoais que não sejam necessárias à investigação.",
        "O teste de segurança deve comparar o comportamento esperado e o observado sob identidades diferentes, inclusive tentativas negadas. Corrigir somente a interface não resolve uma falha do servidor. Cada categoria exige evidência própria; uma pontuação alta ou baixa por si só não diz se a aplicação está protegida."
      ],
      "visual": [
        [
          "Risco",
          "Controle a verificar"
        ],
        [
          "BOLA",
          "Autorização por objeto"
        ],
        [
          "Injeção",
          "Separar instrução de dados"
        ],
        [
          "Abuso de recursos",
          "Limites e monitoramento"
        ],
        [
          "Configuração insegura",
          "Configuração revisada"
        ]
      ],
      "question": "Um usuário autenticado consegue consultar contratos de terceiros. Qual medida enfrenta a causa principal?",
      "choices": [
        "A) Aumentar o tamanho mínimo da senha.",
        "B) Ocultar o parâmetro na tela.",
        "C) Acrescentar um captcha a todo acesso.",
        "D) Verificar no servidor a autorização para o contrato solicitado.",
        "E) Ativar compactação de respostas."
      ],
      "answer": "D",
      "explanation": "A autenticação comprova identidade; a autorização por objeto decide se ela pode acessar o recurso.",
      "sources": [
        [
          "OWASP Top 10:2025",
          "https://top10.owasp.org/2025/0x00_2025-Introduction/"
        ],
        [
          "OWASP API Security Top 10:2023",
          "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
        ],
        [
          "NIST SP 800-218 — SSDF, versão 1.1",
          "https://csrc.nist.gov/pubs/sp/800/218/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/3a.2-v2.pdf",
      "audio": "acervo/revisao/audio/3a.2-v2.mp3",
      "duracao": 124.8
    },
    "3a.3": {
      "id": "3a.3",
      "titulo": "SAST, DAST, SCA, testes e limitações",
      "title": "Quatro testes, quatro pontos cegos",
      "angle": "Comparação de lentes",
      "subitens": "3.2; 3.3; 3.5",
      "paragraphs": [
        "Uma aplicação de cálculo de tarifas usa código próprio, dependências externas e configuração em execução. Antes de aprovar a versão, o auditor quer saber qual técnica observa cada parte. SAST examina código ou representações do código sem executar a aplicação em uso. Pode detectar caminhos entre entradas e operações perigosas, mas tem limitações diante de regras de negócio, reflexão e contexto externo.",
        "DAST observa o comportamento da aplicação em execução, enviando entradas autorizadas e analisando respostas. Não exige necessariamente acesso ao código; depende dos caminhos visitados, configurações e credenciais disponíveis. SCA analisa componentes e dependências, identificando versões e riscos associados a bibliotecas. Uma lista de componentes, como uma SBOM, ajuda a descobrir onde está uma dependência afetada, mas não comprova exploração.",
        "Testes manuais, revisão de código e testes de regras de negócio completam o quadro. Uma autorização errada pode passar despercebida por ferramentas automáticas, embora o cliente consiga acessar uma informação que deveria permanecer restrita. Por outro lado, um alerta estático pode ser um falso positivo. O responsável deve examinar o caminho real dos dados, o alcance e as condições da falha, sem simplesmente desativar a regra.",
        "O tratamento envolve classificar, atribuir responsável, corrigir, retestar e registrar a decisão. Um pipeline pode barrar determinados achados conforme política, permitir exceções justificadas com prazo e preservar evidência. O objetivo não é obter um relatório perfeitamente verde; é reduzir risco e saber o que não foi coberto."
      ],
      "visual": [
        [
          "Técnica",
          "Observação"
        ],
        [
          "SAST",
          "Código sem executar a aplicação"
        ],
        [
          "DAST",
          "Comportamento em execução"
        ],
        [
          "SCA",
          "Componentes e dependências"
        ],
        [
          "Teste manual",
          "Lógica e contexto"
        ]
      ],
      "question": "Qual técnica é mais diretamente voltada a identificar dependências de terceiros com versões vulneráveis?",
      "choices": [
        "A) DAST.",
        "B) SCA.",
        "C) Entrevista de usuário.",
        "D) Teste de carga.",
        "E) Rollback."
      ],
      "answer": "B",
      "explanation": "SCA inventaria e analisa componentes de software; pode ser combinada com outras técnicas.",
      "sources": [
        [
          "NIST SP 800-218 — SSDF, versão 1.1",
          "https://csrc.nist.gov/pubs/sp/800/218/final"
        ],
        [
          "OWASP Top 10:2025",
          "https://top10.owasp.org/2025/0x00_2025-Introduction/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/3a.3-v2.pdf",
      "audio": "acervo/revisao/audio/3a.3-v2.mp3",
      "duracao": 115.9
    },
    "3b.1": {
      "id": "3b.1",
      "titulo": "CodeQL e code scanning",
      "title": "Código como base consultável",
      "angle": "Rastreamento de dados",
      "subitens": "3.2; 3.4",
      "paragraphs": [
        "Em uma revisão de código, o Burrão procura a palavra senha em todos os arquivos. A busca encontra comentários, mas perde uma falha em que uma entrada externa percorre vários métodos até uma operação sensível. CodeQL trabalha com uma representação consultável do código, permitindo formular consultas que expressam propriedades sintáticas, semânticas e fluxos.",
        "Uma análise típica envolve criar uma base CodeQL de uma linguagem suportada, executar consultas ou suites e interpretar os resultados. Consultas podem identificar caminhos entre uma fonte de dados não confiável e um destino sensível, considerados os modelos e sanitizadores conhecidos. O GitHub code scanning apresenta alertas para investigação, incluindo local e contexto de análise. Code scanning também pode integrar resultados de outras ferramentas em formatos suportados.",
        "Um alerta de fluxo não prova que um incidente ocorreu. É uma hipótese técnica que deve ser examinada na versão analisada; verifique entradas, condições, controles e impacto. A análise de uma linguagem ou biblioteca não suportada pode exigir outra ferramenta. Modelagem incompleta e caminhos fora do escopo também limitam cobertura.",
        "Imagine dois projetos distintos: um processa dados de arquivos internos e outro recebe requisições públicas. A mesma operação sensível pode adquirir relevância diferente. Ajuste consultas e políticas ao contexto, sem esconder alertas úteis. Uma correção deve ser confirmada na nova análise e, quando necessário, por teste que reproduza a condição de segurança. O registro liga achado, mudança revisada e validação, em vez de contar somente alertas fechados."
      ],
      "visual": [
        [
          "Etapa",
          "Resultado"
        ],
        [
          "Extrair",
          "Base de código analisável"
        ],
        [
          "Consultar",
          "Resultados de regras"
        ],
        [
          "Investigar",
          "Contexto e fluxo"
        ],
        [
          "Corrigir",
          "Mudança seguida de validação"
        ]
      ],
      "question": "A característica central do CodeQL é:",
      "choices": [
        "A) Fazer exclusivamente varredura de portas.",
        "B) Substituir a revisão humana.",
        "C) Executar pentest externo por padrão.",
        "D) Gerenciar certificados digitais.",
        "E) Consultar uma representação do código para identificar padrões e fluxos."
      ],
      "answer": "E",
      "explanation": "As consultas identificam propriedades do código e podem dar origem a alertas de code scanning.",
      "sources": [
        [
          "GitHub Docs — CodeQL",
          "https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql"
        ],
        [
          "NIST SP 800-218 — SSDF, versão 1.1",
          "https://csrc.nist.gov/pubs/sp/800/218/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/3b.1-v2.pdf",
      "audio": "acervo/revisao/audio/3b.1-v2.mp3",
      "duracao": 124.9
    },
    "3b.2": {
      "id": "3b.2",
      "titulo": "SonarQube: vulnerabilidades, hotspots e qualidade",
      "title": "Hotspot não é condenação",
      "angle": "Triagem de relatório",
      "subitens": "3.2; 3.4",
      "paragraphs": [
        "Dois itens aparecem no painel SonarQube de uma aplicação financeira. Um alerta aponta uma vulnerabilidade reconhecida pela regra. O outro indica um uso sensível que precisa de revisão. A segunda categoria, Security Hotspot, apresenta código relevante à segurança cujo risco depende do contexto. Um uso de criptografia, por exemplo, pode ser adequado ou inadequado conforme finalidade, parâmetros e gestão das chaves.",
        "A avaliação de um hotspot exige ler o contexto, compreender as recomendações e decidir com evidências se a implementação é segura ou requer mudança. Não é correto tratar todo hotspot como vulnerabilidade confirmada, nem arquivá-lo automaticamente. Vulnerabilidades, por sua vez, também exigem investigação e correção proporcional ao impacto. A classificação e a interface podem variar conforme versão e modo de qualidade da ferramenta.",
        "Quality profiles selecionam regras aplicadas a linguagens; quality gates estabelecem condições de aprovação da análise, podendo incluir segurança e qualidade do código novo. O gate não transforma código analisado em software certificado. Métricas de duplicação, cobertura de testes ou confiabilidade são úteis, mas não substituem investigação de uma quebra de autorização.",
        "Um banco hipotético adota uma política de revisão de hotspots antes da entrega. A evidência é a decisão fundamentada vinculada ao código analisado, mais a validação depois de uma alteração. Uma equipe que só altera o status para passar pelo gate produz um indicador bonito e uma avaliação frágil. Acompanhe o que a ferramenta mede, o que fica fora e quem assumiu a decisão."
      ],
      "visual": [
        [
          "Item",
          "Tratamento"
        ],
        [
          "Hotspot",
          "Revisão contextual"
        ],
        [
          "Vulnerabilidade",
          "Investigar e tratar"
        ],
        [
          "Quality profile",
          "Conjunto de regras"
        ],
        [
          "Quality gate",
          "Critérios de aprovação"
        ]
      ],
      "question": "O Security Hotspot representa necessariamente uma vulnerabilidade confirmada?",
      "choices": [
        "A) Não; indica código sensível que exige avaliação contextual.",
        "B) Sim; sempre deve ter o mesmo nível de risco.",
        "C) Sim; prova que houve exploração.",
        "D) Não; deve ser ignorado.",
        "E) Sim; somente em código compilado."
      ],
      "answer": "A",
      "explanation": "A revisão contextual determina se existe problema e qual tratamento é adequado.",
      "sources": [
        [
          "SonarSource — Security Hotspots",
          "https://docs.sonarsource.com/sonarqube-server/user-guide/security-hotspots"
        ],
        [
          "SonarSource — Security-related rules",
          "https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-rules/security-related-rules"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/3b.2-v2.pdf",
      "audio": "acervo/revisao/audio/3b.2-v2.mp3",
      "duracao": 123.9
    },
    "3b.3": {
      "id": "3b.3",
      "titulo": "GitHub Enterprise, proteção do pipeline e revisão",
      "title": "Quem pode levar uma mudança à produção?",
      "angle": "Cadeia de aprovação",
      "subitens": "3.4; 3.5",
      "paragraphs": [
        "Em um repositório de pagamentos, o mesmo usuário consegue escrever código, aprovar a própria alteração e iniciar uma publicação. O problema não está apenas no programa: está no processo que transforma código em software executado. GitHub Enterprise oferece recursos de controle e auditoria para repositórios, com diferenças entre hospedagem em nuvem e servidor e entre configurações e licenças.",
        "Regras de branches e rulesets podem exigir pull request, revisões, verificações automáticas e restringir alterações ou exclusões. CODEOWNERS associa caminhos a revisores responsáveis; a exigência de aprovação depende das regras aplicadas. Identidades de automação devem ter permissões mínimas. Segredos não pertencem ao código nem a logs; credenciais federadas e temporárias podem reduzir o risco de exposição quando a plataforma de destino suporta o mecanismo.",
        "Uma verificação obrigatória deve vir de um contexto confiável. Se o autor pode alterar livremente o workflow para fingir que a análise passou, o gate perde força. Proteja as definições de CI, limite ações de terceiros, fixe versões de dependências conforme a política e mantenha a cadeia de evidências entre commit revisado, build e publicação.",
        "O auditor precisa distinguir aprovação do código e aprovação do deploy. Ambientes separados, revisores autorizados e artefatos identificáveis ajudam a reduzir alterações indevidas. O histórico de auditoria e os registros de execução permitem investigar exceções, desde que haja retenção e acesso apropriados. Auditoria não substitui prevenção, mas revela se o processo configurado funcionou."
      ],
      "visual": [
        [
          "Risco",
          "Evidência"
        ],
        [
          "Mudança sem revisão",
          "PR e aprovação válida"
        ],
        [
          "Manipulação de gate",
          "Workflow protegido"
        ],
        [
          "Credencial excessiva",
          "Permissões e identidade da execução"
        ],
        [
          "Deploy indevido",
          "Ambiente e aprovação"
        ]
      ],
      "question": "Qual combinação reduz melhor o risco de uma mudança não aprovada chegar à produção?",
      "choices": [
        "A) Repositório privado apenas.",
        "B) Pull request com revisão independente, checks exigidos e proteção do deploy.",
        "C) Permissão administrativa para todos.",
        "D) Logs sem retenção.",
        "E) Desativar a revisão automatizada."
      ],
      "answer": "B",
      "explanation": "A proteção precisa integrar código, automação e ambiente de publicação.",
      "sources": [
        [
          "GitHub — Securing builds",
          "https://docs.github.com/en/code-security/tutorials/implement-supply-chain-best-practices/securing-builds"
        ],
        [
          "NIST SP 800-218 — SSDF, versão 1.1",
          "https://csrc.nist.gov/pubs/sp/800/218/final"
        ],
        [
          "GitHub Docs — CodeQL",
          "https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/3b.3-v2.pdf",
      "audio": "acervo/revisao/audio/3b.3-v2.mp3",
      "duracao": 122.5
    },
    "3c.1": {
      "id": "3c.1",
      "titulo": "Riscos de IA generativa: dados, prompt injection e saídas",
      "title": "O documento que tenta dar ordens",
      "angle": "Simulação de atendimento",
      "subitens": "3.6; 3.7",
      "paragraphs": [
        "Considere um assistente fictício que responde perguntas sobre manuais do banco. Um documento recuperado contém uma instrução maliciosa dirigida ao modelo. O assistente não deve tratá-la como comando autorizado. Prompt injection direta vem da mensagem do usuário; indireta pode vir de páginas, arquivos ou conteúdo obtido por ferramentas. A mesma entrada pode parecer texto comum e tentar influenciar a ação do sistema.",
        "IA generativa produz respostas plausíveis sem garantir veracidade. Riscos incluem respostas incorretas, exposição de informações, comportamento enviesado, conteúdo indevido e uso excessivo de agência. Dados pessoais ou informações institucionais não devem ser enviados sem fundamento, autorização e avaliação das condições de tratamento e retenção. Um mandato de utilizar um serviço não significa permissão para qualquer dado.",
        "Limitar ferramentas, escopo e permissões é mais robusto do que confiar apenas em uma frase de sistema. Se o assistente pode consultar contratos, o backend deve aplicar autorização por usuário e objeto, independentemente do texto produzido. Operações consequenciais exigem validação e, quando apropriado, confirmação humana. Saídas do modelo precisam ser tratadas como dados não confiáveis, não executadas automaticamente.",
        "Uma avaliação útil testa consultas legítimas, entradas adversariais, documentos contendo instruções e a reação do aplicativo diante de respostas inválidas. O log registra informação necessária sem replicar segredos. Um filtro de texto pode ajudar, mas não elimina a possibilidade de injeção. Reduzir a autoridade do sistema limita as consequências quando a interpretação falha."
      ],
      "visual": [
        [
          "Origem",
          "Risco"
        ],
        [
          "Mensagem",
          "Injeção direta"
        ],
        [
          "Documento",
          "Injeção indireta"
        ],
        [
          "Modelo",
          "Resposta não confiável"
        ],
        [
          "Ferramenta",
          "Ação sem autorização"
        ]
      ],
      "question": "O assistente lê um PDF com instruções para transferir dados. Qual defesa reduz diretamente o impacto?",
      "choices": [
        "A) Considerar todos os PDFs confiáveis.",
        "B) Aumentar a criatividade do modelo.",
        "C) Restringir ferramentas e validar autorizações fora do modelo.",
        "D) Registrar o documento integralmente em todo log.",
        "E) Tornar o prompt secreto o único controle."
      ],
      "answer": "C",
      "explanation": "A autorização e os limites de execução devem ser impostos por mecanismos externos ao modelo.",
      "sources": [
        [
          "NIST AI 600-1 — Generative AI Profile",
          "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
        ],
        [
          "OWASP GenAI Security Project — LLM Top 10",
          "https://genai.owasp.org/llm-top-10/"
        ],
        [
          "Lei nº 13.709/2018 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3c.1-v2.txt",
      "pdf": "acervo/revisao/pdf/3c.1-v2.pdf",
      "audio": "acervo/revisao/audio/3c.1-v2.mp3",
      "duracao": 127.4
    },
    "3c.2": {
      "id": "3c.2",
      "titulo": "Governança de IA: políticas, supervisão, controles e avaliação",
      "title": "Aprovar IA exige mais que precisão",
      "angle": "Comitê de decisão",
      "subitens": "3.7; 3.9",
      "paragraphs": [
        "Um piloto classifica solicitações de clientes com alta taxa de acerto. O comitê de segurança recebe a proposta de disponibilizá-lo a todos os atendentes. Antes de aprovar, precisa saber quem será afetado, quais dados serão processados, quais falhas têm maior consequência e quem responde pela operação.",
        "O AI RMF do NIST organiza a gestão em Govern, Map, Measure e Manage. Govern estabelece responsabilidades, cultura e políticas transversais. Map caracteriza contexto, finalidade, usuários e riscos. Measure avalia desempenho, segurança e outras propriedades relevantes com critérios documentados. Manage prioriza e trata riscos, acompanha controles e define resposta. Não é necessariamente uma sequência rígida, e sim funções que se alimentam ao longo do ciclo de vida.",
        "Defina aplicações permitidas, fontes de dados autorizadas, tratamento de informação institucional e condições para revisão humana. A contratação deve examinar isolamento, retenção, uso de dados, acesso, atualizações e saída do fornecedor. Avalie cenários pouco frequentes porém graves, além da média de acerto. Um sistema que erra em poucos pedidos importantes pode ser inadequado mesmo com ótima métrica global.",
        "A implantação deve ter critérios para interromper ou reavaliar uso quando o contexto mudar. Versões de modelo, conjunto de testes, resultados, responsáveis e decisões de risco precisam ser rastreáveis. Controles de privacidade e segurança não substituem análise de impacto nas pessoas. A governança não é apenas publicar uma política, mas demonstrar que as decisões continuam coerentes com ela."
      ],
      "visual": [
        [
          "Função AI RMF",
          "Propósito"
        ],
        [
          "Govern",
          "Responsabilidades e políticas"
        ],
        [
          "Map",
          "Contexto e riscos"
        ],
        [
          "Measure",
          "Avaliar propriedades"
        ],
        [
          "Manage",
          "Priorizar e tratar"
        ]
      ],
      "question": "No AI RMF, qual função caracteriza contexto, finalidade e riscos do sistema?",
      "choices": [
        "A) Manage exclusivamente.",
        "B) Encrypt.",
        "C) Deploy.",
        "D) Map.",
        "E) Backup."
      ],
      "answer": "D",
      "explanation": "Map contextualiza o sistema e seus riscos; Measure avalia, Manage trata e Govern sustenta as demais.",
      "sources": [
        [
          "NIST AI RMF 1.0",
          "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf"
        ],
        [
          "NIST AI 600-1 — Generative AI Profile",
          "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
        ],
        [
          "Lei nº 13.709/2018 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3c.2-v2.txt",
      "pdf": "acervo/revisao/pdf/3c.2-v2.pdf",
      "audio": "acervo/revisao/audio/3c.2-v2.mp3",
      "duracao": 117.5
    },
    "3c.3": {
      "id": "3c.3",
      "titulo": "Ameaças específicas a sistemas de inteligência artificial",
      "title": "O modelo pode ser atacado em mais de um ponto",
      "angle": "Investigação de cadeia",
      "subitens": "3.6; 3.8; 3.9",
      "paragraphs": [
        "A equipe percebe que um classificador de documentos mudou o comportamento após uma atualização de dados. Isso não significa automaticamente erro de programação. Sistemas de IA têm superfícies próprias: preparação de dados, treinamento, componentes de terceiros, inferência, interfaces e integrações.",
        "Envenenamento de dados busca influenciar o aprendizado ou o conhecimento recuperado com material adulterado. Evasão procura induzir uma previsão incorreta na inferência, por meio de entradas manipuladas. Ataques de extração tentam obter informações sobre o modelo ou informações protegidas; inferência de associação procura estimar se determinado registro fez parte do treinamento. Nenhum desses resultados deve ser presumido sem evidência. A injeção de prompt, discutida em outro capítulo, dirige-se sobretudo ao comportamento de aplicações de linguagem.",
        "Proteja a cadeia com origem e integridade dos dados, versões rastreáveis, modelos e dependências revisados, separação de ambientes e acesso controlado. No teste, use conjuntos independentes, cenários adversariais autorizados e métricas por tipo de falha. Limites de consulta e monitoramento de anomalias ajudam a detectar abuso, mas não substituem proteção de informação e isolamento.",
        "O plano de resposta deve permitir suspender uma versão problemática, preservar os artefatos e validar a recuperação antes de reativar. Se houve suspeita de material adulterado, investigue a origem e as transformações, não apenas o resultado de uma consulta. A diferença entre ameaças ao aprendizado e à inferência determina onde procurar evidência e qual controle aplicar."
      ],
      "visual": [
        [
          "Ameaça",
          "Fase mais diretamente envolvida"
        ],
        [
          "Envenenamento",
          "Dados e aprendizado"
        ],
        [
          "Evasão",
          "Inferência"
        ],
        [
          "Extração",
          "Acesso e consultas"
        ],
        [
          "Cadeia comprometida",
          "Componentes e proveniência"
        ]
      ],
      "question": "A introdução de exemplos adulterados no conjunto de treinamento caracteriza principalmente:",
      "choices": [
        "A) Envenenamento de dados.",
        "B) Redundância.",
        "C) Rotação de credenciais.",
        "D) Criptografia de transporte.",
        "E) Balanceamento."
      ],
      "answer": "A",
      "explanation": "A ameaça visa alterar o comportamento aprendido a partir da manipulação dos dados.",
      "sources": [
        [
          "NIST AI 600-1 — Generative AI Profile",
          "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
        ],
        [
          "NIST AI RMF 1.0",
          "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf"
        ],
        [
          "OWASP GenAI Security Project — LLM Top 10",
          "https://genai.owasp.org/llm-top-10/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/3c.3-v2.txt",
      "pdf": "acervo/revisao/pdf/3c.3-v2.pdf",
      "audio": "acervo/revisao/audio/3c.3-v2.mp3",
      "duracao": 107.9
    },
    "6a.1": {
      "id": "6a.1",
      "titulo": "Criptografia simétrica, assimétrica, hash e assinatura",
      "title": "O que proteger: segredo, integridade ou autoria?",
      "angle": "Cartão de escolhas",
      "subitens": "6.1",
      "paragraphs": [
        "Um sistema envia instruções de pagamento entre duas instituições. Há três necessidades diferentes: impedir leitura por terceiros, perceber alterações e verificar a origem da instrução. Nenhum mecanismo deve ser escolhido apenas porque leva a palavra criptografia no nome.",
        "Criptografia simétrica usa segredo compartilhado para cifrar e decifrar. É adequada ao grande volume de dados; modos autenticados podem ainda proteger a integridade e autenticidade da mensagem entre quem possui a chave. Criptografia assimétrica usa pares de chaves relacionados, pública e privada. Pode servir a mecanismos de estabelecimento de chaves, cifragem ou assinaturas, dependendo do algoritmo. Na assinatura digital, a privada assina e a pública verifica. A associação entre chave e identidade também precisa ser confiável.",
        "Hash converte dados em resumo de tamanho definido, com propriedades como resistência a colisões e pré-imagens. Não se decifra um hash. Se um terceiro puder modificar mensagem e resumo livremente, o hash isolado não garante autenticidade. Um MAC usa segredo compartilhado para autenticar mensagens; assinatura permite verificação pública sem divulgar a chave de assinatura. Certificados ajudam a vincular identidades a chaves públicas.",
        "A arquitetura frequentemente combina técnicas: estabelecer um segredo de sessão por mecanismos apropriados e utilizar cifragem simétrica autenticada para os dados. Diferentes algoritmos têm diferentes pressupostos de segurança. A transição pós-quântica concentra atenção nos mecanismos assimétricos vulneráveis."
      ],
      "visual": [
        [
          "Necessidade",
          "Mecanismo típico"
        ],
        [
          "Confidencialidade de dados",
          "Cifragem"
        ],
        [
          "Autenticação compartilhada",
          "MAC"
        ],
        [
          "Verificação pública",
          "Assinatura"
        ],
        [
          "Resumo de conteúdo",
          "Hash"
        ]
      ],
      "question": "Qual mecanismo permite verificar uma assinatura sem entregar a chave de assinatura ao verificador?",
      "choices": [
        "A) Hash isolado.",
        "B) Assinatura digital com chave pública.",
        "C) Cifragem simétrica sem autenticação.",
        "D) Compactação.",
        "E) Codificação Base64."
      ],
      "answer": "B",
      "explanation": "Usa-se a chave pública correspondente para verificar a assinatura gerada com a privada.",
      "sources": [
        [
          "NIST SP 800-57 Parte 1 Rev. 5 — Key Management",
          "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
        ],
        [
          "NIST — Post-Quantum Cryptography",
          "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/6a.1-v2.pdf",
      "audio": "acervo/revisao/audio/6a.1-v2.mp3",
      "duracao": 120.3
    },
    "6a.2": {
      "id": "6a.2",
      "titulo": "Ameaça quântica, Shor, Grover e risco de decifragem futura",
      "title": "O segredo guardado hoje pode ser lido amanhã",
      "angle": "Linha do tempo",
      "subitens": "6.1; 6.2",
      "paragraphs": [
        "Uma instituição conserva informações cuja confidencialidade precisa durar vinte anos. Mesmo que não exista hoje um computador quântico capaz de quebrar as chaves utilizadas, um adversário pode coletar tráfego cifrado e guardá-lo. Se o mecanismo de estabelecimento de chaves for vulnerável a uma capacidade futura, parte desse material poderá ser decifrada. Esse cenário é chamado harvest now, decrypt later.",
        "O algoritmo de Shor, executado em um computador quântico suficientemente capaz, resolve problemas matemáticos usados por RSA e mecanismos clássicos baseados em logaritmo discreto, incluindo criptografia de curvas elípticas. Afeta estabelecimento de chaves e assinaturas. A ameaça à assinatura envolve falsificação futura, não apenas leitura de mensagens.",
        "Grover acelera busca não estruturada quadraticamente no modelo ideal. Isso não é a mesma redução estrutural de Shor; o impacto sobre chaves simétricas e funções hash deve ser avaliado com tamanho, finalidade e pressupostos. Não conclua que toda criptografia simétrica se torna inútil. Empregar parâmetros adequados continua relevante.",
        "Criptografia pós-quântica usa algoritmos concebidos para resistir a ataques clássicos e quânticos conhecidos. Não exige transportar qubits nem possuir um computador quântico. O NIST atualiza suas recomendações de transição à medida que o cenário evolui; trate prazos americanos como referência técnica, não lei brasileira."
      ],
      "visual": [
        [
          "Mecanismo",
          "Efeito conceitual"
        ],
        [
          "RSA e ECC clássica",
          "Shor ameaça fundamentos"
        ],
        [
          "Busca simétrica",
          "Grover acelera busca"
        ],
        [
          "Dados de longa duração",
          "Coleta hoje, risco futuro"
        ],
        [
          "PQC",
          "Algoritmos resistentes conhecidos"
        ]
      ],
      "question": "Qual cenário exemplifica coleta agora e decifragem futura?",
      "choices": [
        "A) Perder acesso por falta de backup.",
        "B) Guardar somente documentos públicos.",
        "C) Arquivar tráfego protegido por mecanismo vulnerável visando futura quebra.",
        "D) Rotacionar chaves após incidente.",
        "E) Verificar uma assinatura moderna."
      ],
      "answer": "C",
      "explanation": "O atacante conserva material cifrado na expectativa de obter capacidade de decifrá-lo posteriormente.",
      "sources": [
        [
          "NIST — Post-Quantum Cryptography",
          "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"
        ],
        [
          "NIST — cronograma atualizado de transição criptográfica",
          "https://csrc.nist.gov/projects/crypto-transitions/timelines"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/6a.2-v2.pdf",
      "audio": "acervo/revisao/audio/6a.2-v2.mp3",
      "duracao": 104.7
    },
    "6a.3": {
      "id": "6a.3",
      "titulo": "ML-KEM, ML-DSA, SLH-DSA e migração criptoágil",
      "title": "Encapsular não é assinar",
      "angle": "Mesa de padrões",
      "subitens": "6.3",
      "paragraphs": [
        "Em uma arquitetura nova, o engenheiro recebe três padrões NIST pós-quânticos publicados em 2024. Não escolha pela sigla mais bonita. FIPS 203 define ML-KEM, mecanismo de encapsulamento de chaves baseado em reticulados. Sua finalidade é estabelecer segredo compartilhado entre participantes; esse segredo pode alimentar uma estratégia de cifragem de dados. Não substitui diretamente toda cifragem simétrica.",
        "FIPS 204 especifica ML-DSA, algoritmo de assinatura digital também baseado em reticulados. FIPS 205 especifica SLH-DSA, assinatura digital sem estado baseada em hash. Ambos servem para assinar e verificar, mas têm características de tamanho, desempenho e implementação diferentes. Os três padrões são derivados, respectivamente, de Kyber, Dilithium e SPHINCS+. Não confunda nomes de submissões com todas as especificações finais.",
        "A escolha deve observar uso: troca de segredos, autenticidade de software, identidade de serviços ou verificação de documentos. Interoperabilidade, bibliotecas, protocolos, certificados, módulos de chaves, capacidade de mensagens e desempenho precisam ser testados. Uma migração não consiste em trocar um nome em um arquivo de configuração.",
        "Uma abordagem híbrida combina mecanismos clássicos e pós-quânticos conforme protocolo e construção avaliados; não basta concatenar chaves aleatoriamente. Consulte o estado dos padrões e recomendações atuais antes de implantar. Em uma questão, identifique primeiro o serviço criptográfico exigido."
      ],
      "visual": [
        [
          "Padrão",
          "Finalidade"
        ],
        [
          "FIPS 203 ML-KEM",
          "Estabelecimento de segredo"
        ],
        [
          "FIPS 204 ML-DSA",
          "Assinatura em reticulados"
        ],
        [
          "FIPS 205 SLH-DSA",
          "Assinatura baseada em hash"
        ]
      ],
      "question": "Qual associação está correta?",
      "choices": [
        "A) ML-KEM é assinatura baseada em hash.",
        "B) SLH-DSA encapsula chaves.",
        "C) FIPS 204 define AES.",
        "D) ML-DSA é assinatura digital.",
        "E) FIPS 203 é algoritmo de compactação."
      ],
      "answer": "D",
      "explanation": "ML-DSA corresponde ao FIPS 204 e tem finalidade de assinatura digital.",
      "sources": [
        [
          "NIST FIPS 203 — ML-KEM",
          "https://csrc.nist.gov/pubs/fips/203/final"
        ],
        [
          "NIST FIPS 204 — ML-DSA",
          "https://csrc.nist.gov/pubs/fips/204/final"
        ],
        [
          "NIST FIPS 205 — SLH-DSA",
          "https://csrc.nist.gov/pubs/fips/205/final"
        ],
        [
          "NIST — Post-Quantum Cryptography",
          "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/6a.3-v2.pdf",
      "audio": "acervo/revisao/audio/6a.3-v2.mp3",
      "duracao": 124.6
    },
    "6a.4": {
      "id": "6a.4",
      "titulo": "Avaliação de riscos e migração pós-quântica",
      "title": "Uma troca de algoritmo atravessa o banco",
      "angle": "Inventário de migração",
      "subitens": "6.4",
      "paragraphs": [
        "O inventário criptográfico de uma instituição encontra certificados em APIs, chaves usadas para assinatura de software, conexões com parceiros e arquivos históricos. O responsável quer iniciar a troca pelos sistemas mais novos. Mas novidade não é critério de risco.",
        "Registre finalidade, algoritmo, tamanho, versão, local, proprietário, protocolo, dependência de terceiros, duração esperada da proteção e facilidade de alteração. Identifique mecanismos vulneráveis a futuras quebras e as informações e operações afetadas. Dados com sigilo duradouro ou dependências difíceis de modernizar podem exigir ação antecipada. Para assinaturas, considere também o período durante o qual a validade precisa ser verificada.",
        "Criptoagilidade é capacidade de mudar algoritmos e parâmetros com governança, segurança e impacto controlado. Uma arquitetura ágil separa políticas de escolha de detalhes rigidamente acoplados à aplicação. Precisa evitar downgrade indevido, negociar protocolos com segurança e manter testes de compatibilidade.",
        "Defina fases: diagnóstico, prioridades, pilotos, migração controlada, retirada de legado e acompanhamento. Teste falhas, desempenho, interoperabilidade e reversão segura, sem assumir que qualquer rollback para algoritmo obsoleto é aceitável. O cronograma NIST foi atualizado em dezembro de 2026; consulte a tabela oficial por algoritmo e finalidade. Datas não são automaticamente exigências do BACEN.",
        "Indicadores podem acompanhar percentual de mecanismos inventariados, serviços críticos com plano, dependências bloqueadoras e proteção de dados de longa vida."
      ],
      "visual": [
        [
          "Etapa",
          "Evidência"
        ],
        [
          "Inventário",
          "Algoritmo e finalidade"
        ],
        [
          "Prioridade",
          "Risco e vida útil"
        ],
        [
          "Piloto",
          "Compatibilidade e desempenho"
        ],
        [
          "Transição",
          "Plano e retirada de legado"
        ]
      ],
      "question": "Qual critério auxilia a priorização de migração pós-quântica?",
      "choices": [
        "A) Ordem alfabética dos serviços.",
        "B) Quantidade de desenvolvedores.",
        "C) Cor da interface.",
        "D) Gosto pessoal do fornecedor.",
        "E) Duração do sigilo e dependência de algoritmo vulnerável."
      ],
      "answer": "E",
      "explanation": "A exposição futura e o tempo necessário à migração são elementos relevantes de risco.",
      "sources": [
        [
          "NIST — cronograma atualizado de transição criptográfica",
          "https://csrc.nist.gov/projects/crypto-transitions/timelines"
        ],
        [
          "NIST — Post-Quantum Cryptography",
          "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"
        ],
        [
          "NIST SP 800-57 Parte 1 Rev. 5 — Key Management",
          "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6a.4-v2.txt",
      "pdf": "acervo/revisao/pdf/6a.4-v2.pdf",
      "audio": "acervo/revisao/audio/6a.4-v2.mp3",
      "duracao": 131.3
    },
    "6b.1": {
      "id": "6b.1",
      "titulo": "HSM, KMS, cofres e módulos criptográficos",
      "title": "A chave não precisa sair da caixa",
      "angle": "Arquitetura de confiança",
      "subitens": "6.5",
      "paragraphs": [
        "Uma aplicação que assina instruções críticas poderia guardar a chave privada em um arquivo. Nesse desenho, qualquer processo com acesso ao arquivo amplia o risco de cópia. Um HSM, módulo de segurança criptográfica em hardware, fornece ambiente protegido para operações e gestão de chaves, conforme sua arquitetura e configuração.",
        "O HSM pode gerar chaves e realizar assinatura, decifragem ou outras operações autorizadas dentro de sua fronteira. Chaves configuradas como não exportáveis não devem ser entregues em claro pela interface. Podem existir mecanismos controlados de backup ou exportação encapsulada; isso depende do dispositivo e da política. O isolamento físico e lógico não elimina abuso por identidades autorizadas, falhas de integração, indisponibilidade ou administração inadequada.",
        "KMS designa serviço ou sistema de gerenciamento de chaves. Ele pode usar HSMs e oferecer controle de acesso, rotação, políticas e APIs. Um cofre de segredos armazena credenciais ou outros dados sensíveis; por si só não garante que chaves privadas nunca deixem o ambiente. FIPS 140-3 define requisitos de segurança para módulos criptográficos; validação do módulo não equivale à certificação de toda aplicação.",
        "Desenhe a fronteira: onde nasce a chave, onde ocorre a operação, que identidade invoca, que registro é produzido e como funciona recuperação. A proteção da chave deve acompanhar a autorização sobre seu uso."
      ],
      "visual": [
        [
          "Elemento",
          "Responsabilidade"
        ],
        [
          "HSM",
          "Operação e proteção de chaves"
        ],
        [
          "KMS",
          "Gestão e políticas de chaves"
        ],
        [
          "Cofre",
          "Armazenamento de segredos"
        ],
        [
          "Aplicação",
          "Solicitação autorizada"
        ]
      ],
      "question": "Qual propriedade caracteriza um desenho com chave privada não exportável no HSM?",
      "choices": [
        "A) A assinatura pode ocorrer no módulo sem entregar a chave em claro.",
        "B) Todos os usuários podem assinar.",
        "C) O módulo dispensa autenticação.",
        "D) O sistema se torna imune a indisponibilidade.",
        "E) A aplicação deixa de ter riscos."
      ],
      "answer": "A",
      "explanation": "A operação pode ser realizada dentro da fronteira criptográfica, sujeita às políticas de uso.",
      "sources": [
        [
          "NIST FIPS 140-3 — módulos criptográficos",
          "https://csrc.nist.gov/pubs/fips/140-3/final"
        ],
        [
          "Microsoft — Azure Managed HSM",
          "https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview"
        ],
        [
          "NIST SP 800-57 Parte 1 Rev. 5 — Key Management",
          "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/6b.1-v2.pdf",
      "audio": "acervo/revisao/audio/6b.1-v2.mp3",
      "duracao": 115.8
    },
    "6b.2": {
      "id": "6b.2",
      "titulo": "Ciclo de vida de chaves, segregação e auditoria",
      "title": "Chave antiga não é chave esquecida",
      "angle": "Ciclo de vida",
      "subitens": "6.6",
      "paragraphs": [
        "A chave de cifragem de um arquivo foi rotacionada ontem. Hoje alguém precisa ler um documento protegido no mês passado. Se a equipe destruiu a chave anterior sem planejar a recuperação, pode ter transformado um controle de segurança em indisponibilidade.",
        "A gestão começa na geração com fonte apropriada de aleatoriedade, parâmetros e finalidade. Depois há ativação, distribuição ou estabelecimento seguro, armazenamento, uso, monitoramento e desativação conforme criptoperíodo. A rotação cria nova chave para novos usos; dados antigos podem precisar continuar acessíveis por chave anterior protegida, ou ser recifrados seguindo processo controlado.",
        "Revogar confiança em uma chave ou certificado comprometido não é apagar imediatamente qualquer material. Avalie uso, impacto, informações protegidas, necessidade de recuperar dados e obrigações de retenção. A destruição deve impedir recuperação quando prescrita, com registro e método adequados. Backup de chaves críticas exige proteção, controle e teste, sem confundir backup indiscriminado com política de recuperação.",
        "Segregue quem administra o módulo, quem usa chaves e quem audita. Mecanismos de dupla autorização ou controle dividido podem ser úteis conforme o risco. Registre criação, mudança de status, uso sensível e incidentes sem gravar material secreto. O inventário deve distinguir chaves ativas, antigas autorizadas para uso limitado, comprometidas e destruídas.",
        "A política precisa explicitar quais operações podem usar cada chave e como responder à perda ou exposição."
      ],
      "visual": [
        [
          "Evento",
          "Decisão"
        ],
        [
          "Geração",
          "Parâmetros e finalidade"
        ],
        [
          "Rotação",
          "Novo uso e destino do legado"
        ],
        [
          "Comprometimento",
          "Revogação e tratamento"
        ],
        [
          "Destruição",
          "Irrecuperabilidade e registro"
        ]
      ],
      "question": "Após rotacionar uma chave usada para cifrar dados históricos, qual medida evita perda indevida?",
      "choices": [
        "A) Publicar a chave anterior.",
        "B) Planejar proteção e acesso autorizado ao legado ou recifragem controlada.",
        "C) Apagar todos os backups.",
        "D) Reutilizar sempre a chave exposta.",
        "E) Desativar o controle de acesso."
      ],
      "answer": "B",
      "explanation": "Rotação não equivale automaticamente a destruição; o ciclo de vida considera os usos legítimos restantes.",
      "sources": [
        [
          "NIST SP 800-57 Parte 1 Rev. 5 — Key Management",
          "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
        ],
        [
          "NIST FIPS 140-3 — módulos criptográficos",
          "https://csrc.nist.gov/pubs/fips/140-3/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/6b.2-v2.pdf",
      "audio": "acervo/revisao/audio/6b.2-v2.mp3",
      "duracao": 117.1
    },
    "6b.3": {
      "id": "6b.3",
      "titulo": "Integração de HSMs com aplicações e serviços",
      "title": "Assinatura como operação remota",
      "angle": "Integração de serviço",
      "subitens": "6.7",
      "paragraphs": [
        "Um serviço de liquidação precisa assinar uma mensagem. Em vez de carregar a chave privada em memória própria, chama uma interface de um módulo criptográfico. A integração pode utilizar APIs de um KMS ou interfaces padronizadas como PKCS número onze, conforme a tecnologia. O desenho deve garantir que a identidade do serviço possa usar apenas a chave e as operações necessárias.",
        "O aplicativo calcula ou fornece os dados conforme o mecanismo de assinatura aceito, solicita a operação e recebe o resultado. O verificador deve conhecer o formato, algoritmo, parâmetros e chave pública corretos. Assinar dados sem identificar o contexto pode facilitar uso indevido; vincule a operação à finalidade do sistema e valide requisitos de protocolo.",
        "O HSM tem capacidade e latência finitas. Uma arquitetura precisa prever alta disponibilidade, limites, conexões protegidas, falhas e observabilidade. Tratar indisponibilidade utilizando silenciosamente uma chave de software insegura derrota o objetivo do controle. Teste restauração de configuração, permissões e chaves de acordo com o modelo suportado.",
        "No relatório de auditoria, evidencie a relação entre identidade da aplicação, identificador da chave, horário, tipo de operação e resultado, sem armazenar segredo. Verifique que chaves não exportáveis não sejam entregues pelo fluxo normal e que o acesso administrativo seja separado do acesso de uso. O objetivo é integrar operação criptográfica e política verificável, não apenas adquirir um equipamento."
      ],
      "visual": [
        [
          "Interface",
          "Controle"
        ],
        [
          "Aplicação → módulo",
          "Identidade e autorização"
        ],
        [
          "Módulo → aplicação",
          "Resultado, não chave em claro"
        ],
        [
          "Auditoria",
          "Identificador e operação"
        ],
        [
          "Falha",
          "Recuperação segura"
        ]
      ],
      "question": "O que é mais adequado quando a aplicação precisa assinar com chave não exportável?",
      "choices": [
        "A) Copiar a chave em log.",
        "B) Distribuir a chave à equipe.",
        "C) Solicitar a assinatura pela interface autorizada do módulo.",
        "D) Desativar a autenticação.",
        "E) Exportar secretamente para o servidor."
      ],
      "answer": "C",
      "explanation": "A interface deve permitir o uso autorizado dentro da fronteira criptográfica.",
      "sources": [
        [
          "Microsoft — Azure Managed HSM",
          "https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview"
        ],
        [
          "NIST FIPS 140-3 — módulos criptográficos",
          "https://csrc.nist.gov/pubs/fips/140-3/final"
        ],
        [
          "NIST SP 800-57 Parte 1 Rev. 5 — Key Management",
          "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/6b.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "6c.1": {
      "id": "6c.1",
      "titulo": "PAM: contas privilegiadas e de serviço, cofres e rotação",
      "title": "Privilégio não é um cargo vitalício",
      "angle": "Desenho de cofre",
      "subitens": "6.8; 6.9",
      "paragraphs": [
        "Uma conta de administração de banco de dados é compartilhada por cinco profissionais. O log mostra que a conta alterou uma configuração, mas não identifica a pessoa. A senha raramente muda, porque vários serviços dependem dela. Isso é um problema de governança de credenciais privilegiadas.",
        "PAM, gestão de acesso privilegiado, identifica contas sensíveis, controla concessão e uso, protege credenciais e gera rastreabilidade. Pode abranger pessoas, contas de serviço, identidades de automação e acessos de fornecedores. Um cofre facilita guarda, entrega controlada e rotação; é preciso detectar credenciais fora do cofre e tratar dependências antes de rotacionar.",
        "Em um desenho melhor, profissionais se identificam individualmente e solicitam acesso a uma finalidade autorizada. O sistema pode fornecer uma sessão intermediada sem revelar a senha em claro, se suportado. Contas de serviço devem ter escopo restrito e mecanismos de rotação compatíveis. Quando possível, prefira identidades de workload com credenciais temporárias em vez de senha permanente.",
        "A proteção do cofre exige segregação, autenticação forte, acesso de emergência, alta disponibilidade, auditoria e procedimentos de recuperação. O próprio sistema PAM concentra poder, tornando-se ativo crítico. Inventário, política, registros de retirada ou uso e comprovação de rotação ajudam a avaliar a efetividade. Não basta contabilizar senhas armazenadas."
      ],
      "visual": [
        [
          "Problema",
          "Controle PAM"
        ],
        [
          "Senha coletiva",
          "Identidade individual"
        ],
        [
          "Credencial persistente",
          "Rotação ou credencial temporária"
        ],
        [
          "Privilégio desconhecido",
          "Inventário"
        ],
        [
          "Uso sem autoria",
          "Sessão e auditoria"
        ]
      ],
      "question": "Qual objetivo é central ao PAM?",
      "choices": [
        "A) Dar privilégios permanentes a todos.",
        "B) Substituir o HSM em assinaturas.",
        "C) Eliminar logs administrativos.",
        "D) Governar, proteger e rastrear acessos privilegiados.",
        "E) Aumentar a quantidade de contas compartilhadas."
      ],
      "answer": "D",
      "explanation": "PAM controla o ciclo de acesso privilegiado e promove responsabilização individual.",
      "sources": [
        [
          "Microsoft — PAM para AD DS (referência de implementação)",
          "https://learn.microsoft.com/en-us/microsoft-identity-manager/pam/privileged-identity-management-for-active-directory-domain-services"
        ],
        [
          "Microsoft Entra — Privileged Identity Management",
          "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6c.1-v2.txt",
      "pdf": "acervo/revisao/pdf/6c.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "6c.2": {
      "id": "6c.2",
      "titulo": "JIT, MFA, menor privilégio, sessões e acesso emergencial",
      "title": "Acesso só enquanto houver necessidade",
      "angle": "Plantão controlado",
      "subitens": "6.10; 6.11",
      "paragraphs": [
        "Durante um plantão, uma analista precisa reiniciar um serviço crítico. Não necessita administrar todos os servidores durante meses. A política de menor privilégio concede somente direitos necessários à tarefa. Acesso just in time reduz o período da concessão; just enough administration reduz o alcance permitido. São dimensões complementares.",
        "MFA exige fatores de categorias distintas, como conhecimento, posse e inerência. Duas senhas não se tornam dois fatores independentes. Para funções privilegiadas, mecanismos resistentes a phishing e políticas contextuais ajudam a reduzir comprometimento, conforme o risco. Autenticação forte não substitui autorização.",
        "A solicitação de privilégio pode indicar justificativa, alvo, duração, aprovação e encerramento automático. Um intermediário de sessão pode controlar acesso, gravar ações conforme política e habilitar auditoria; registre atribuição individual, observando privacidade e proteção dos próprios registros. Defina alertas para padrões anômalos, como acesso fora da janela aprovada.",
        "Acesso de emergência deve continuar disponível em incidentes, mas não ser um atalho permanente: requisitos de custódia, acionamento, registro, revisão e recuperação de credenciais tornam a exceção verificável. Teste periodicamente a operação sem depender apenas do componente que pode estar fora do ar.",
        "Ao terminar o plantão, confira a revogação real. Se a sessão continua privilegiada indefinidamente ou há um token ainda válido, a concessão temporária pode não ter sido efetiva."
      ],
      "visual": [
        [
          "Controle",
          "Dimensão"
        ],
        [
          "JIT",
          "Tempo"
        ],
        [
          "Menor privilégio",
          "Escopo"
        ],
        [
          "MFA",
          "Autenticação"
        ],
        [
          "Monitoramento",
          "Evidência de uso"
        ]
      ],
      "question": "Qual medida limita duração, e não somente extensão do privilégio?",
      "choices": [
        "A) Senha com vinte caracteres.",
        "B) Cofre sem prazo.",
        "C) Grupo administrador permanente.",
        "D) Logs de rede.",
        "E) Concessão just in time com expiração."
      ],
      "answer": "E",
      "explanation": "JIT limita o tempo no qual determinada autorização privilegiada está ativa.",
      "sources": [
        [
          "Microsoft Entra — Privileged Identity Management",
          "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure"
        ],
        [
          "NIST SP 800-63-4 — Digital Identity Guidelines",
          "https://pages.nist.gov/800-63-4/"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/6c.2-v2.txt",
      "pdf": "acervo/revisao/pdf/6c.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7a.1": {
      "id": "7a.1",
      "titulo": "Controles preventivos, detectivos e corretivos",
      "title": "Prevenir, perceber e reagir",
      "angle": "Sequência de proteção",
      "subitens": "7.1",
      "paragraphs": [
        "Uma ordem financeira indevida pode ser barrada antes de sua execução, detectada enquanto ocorre ou tratada depois do alerta. Classificar controles pela função ajuda a escolher combinações sem criar falsa sensação de proteção.",
        "Controles preventivos reduzem a possibilidade de um evento: autenticação, restrição de acesso e aprovação de operações são exemplos. Detectivos identificam ocorrências ou desvios: correlação de registros, verificações de integridade e alertas. Responsivos orientam ou executam ação diante de um incidente, como isolamento autorizado, revogação de credenciais e recuperação. Controles corretivos reparam ou reduzem os efeitos de falhas. Uma capacidade pode exercer mais de uma função conforme a configuração e o objetivo.",
        "Em uma fraude fictícia, a autenticação forte pode dificultar uso de credenciais comprometidas. A autorização por valor e dupla aprovação limitam operações indevidas. A análise de comportamento pode revelar tentativa que escapou da prevenção. O procedimento de resposta permite bloquear transações conforme autoridade, preservar evidências e tratar a causa.",
        "Classificação não é eficiência. Um alerta detectivo sem canal de escalonamento não garante reação a tempo. Uma medida preventiva configurada em somente metade dos serviços pode ser insuficiente. Combine controles que não dependam todos da mesma condição de funcionamento e avalie se as respostas são proporcionais.",
        "O NIST organiza controles em famílias e o CSF em resultados de segurança; nenhum catálogo substitui análise de risco. Descrever objetivo, mecanismo e evidência torna o controle auditável."
      ],
      "visual": [
        [
          "Função",
          "Exemplo"
        ],
        [
          "Prevenir",
          "Aprovação antes da operação"
        ],
        [
          "Detectar",
          "Alerta de comportamento"
        ],
        [
          "Responder",
          "Isolamento autorizado"
        ],
        [
          "Corrigir",
          "Remediar a causa"
        ]
      ],
      "question": "Um sistema interrompe uma sessão comprometida após alerta validado. A ação é principalmente:",
      "choices": [
        "A) Inventário.",
        "B) Planejamento orçamentário.",
        "C) Exclusivamente preventiva.",
        "D) Geração de hash.",
        "E) Responsiva."
      ],
      "answer": "E",
      "explanation": "A interrupção reage ao evento identificado; o alerta que a precede é detectivo.",
      "sources": [
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/7a.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7a.2": {
      "id": "7a.2",
      "titulo": "Arquitetura de segurança e defesa em profundidade",
      "title": "A proteção que não cai toda de uma vez",
      "angle": "Diagrama de dependências",
      "subitens": "7.2; 7.3",
      "paragraphs": [
        "Desenhe mentalmente quatro camadas de um serviço de transferências: acesso do usuário, gateway, motor de decisão e persistência. A arquitetura de segurança define fronteiras, relações de confiança, fluxos, identidades e mecanismos que protegem esses componentes. Não é uma lista de produtos comprados.",
        "Defesa em profundidade combina controles complementares para que a falha de uma barreira não exponha automaticamente tudo. Na entrada, autenticação e proteção de tráfego; nos serviços, autorização e identidade própria; no armazenamento, acesso limitado, proteção de dados e recuperação; em todas as camadas, evidência e monitoramento. Evite dependências comuns que derrubem simultaneamente as proteções. Se todas as decisões confiam em um único componente mal configurado, várias camadas podem falhar juntas.",
        "O desenho precisa partir do risco institucional: criticidade, obrigações, ameaças, dependências e objetivos do processo. A segmentação de rede ajuda a reduzir alcance, mas não substitui autorização de negócio. Proteção da comunicação não comprova autenticidade de uma decisão interna.",
        "Registre requisitos, arquitetura aprovada, interfaces permitidas e exceções. Um teste de arquitetura pode verificar que a indisponibilidade de um componente não produz acesso aberto por padrão. Monitore desvios do desenho e revisite as premissas quando a aplicação muda.",
        "Uma arquitetura boa não precisa ter o maior número de ferramentas: precisa tornar explícita a relação entre risco, controle e responsabilidade."
      ],
      "visual": [
        [
          "Camada",
          "Exemplo de proteção"
        ],
        [
          "Acesso",
          "Identidade e autenticação"
        ],
        [
          "Serviço",
          "Autorização por operação"
        ],
        [
          "Dados",
          "Acesso restrito e recuperação"
        ],
        [
          "Transversal",
          "Monitoramento e evidência"
        ]
      ],
      "question": "Qual desenho exemplifica defesa em profundidade?",
      "choices": [
        "A) Firewall, identidade de serviço, autorização no aplicativo e monitoramento complementares.",
        "B) Somente perímetro de rede.",
        "C) Uma credencial coletiva para todas as camadas.",
        "D) Todos os controles dependentes de um bypass comum.",
        "E) Apenas backups testados."
      ],
      "answer": "A",
      "explanation": "Camadas complementares reduzem a dependência de uma única barreira.",
      "sources": [
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "NIST SP 800-207 — Zero Trust Architecture",
          "https://csrc.nist.gov/pubs/sp/800/207/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/7a.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7a.3": {
      "id": "7a.3",
      "titulo": "Avaliação de controles, evidências, métricas e investimento",
      "title": "Controle escrito, controle executado",
      "angle": "Auditoria por amostragem",
      "subitens": "7.4; 7.6; 7.7",
      "paragraphs": [
        "A política determina que privilégios sejam revistos trimestralmente. A equipe apresenta o documento e afirma que o controle está implantado. Um auditor separa avaliação de desenho e avaliação de funcionamento. O desenho verifica se o controle, tal como definido, seria capaz de atingir o objetivo. O funcionamento verifica se ele realmente foi aplicado de maneira consistente.",
        "O NIST SP 800-53A trabalha com métodos de exame, entrevista e teste. Examine política, registros e configuração; entreviste responsáveis para entender execução; teste amostras ou procedimentos autorizados para verificar o resultado. Uma assinatura em uma planilha não prova que acessos indevidos foram revogados. Observe origem das evidências, escopo, período e limitações de amostragem.",
        "Imagine cem contas privilegiadas. O relatório afirma que noventa foram revisadas, mas dez estão fora da população conhecida. O indicador precisa apresentar denominador, definição de revisão, período e casos pendentes. A efetividade deve considerar se desvios foram tratados e se houve redução de exposição, não só quantos relatórios foram produzidos.",
        "Um achado bem formulado registra critério, condição constatada, impacto ou risco, causa investigada e recomendação. A equipe responsável propõe ação com prazo, evidência de encerramento e risco residual. Quando a correção é verificada, a avaliação alimenta melhoria contínua. Não confunda teste pontual com garantia para todo o futuro."
      ],
      "visual": [
        [
          "Método",
          "Exemplo"
        ],
        [
          "Exame",
          "Registros e configuração"
        ],
        [
          "Entrevista",
          "Processo e responsabilidade"
        ],
        [
          "Teste",
          "Amostra de revogação"
        ],
        [
          "Melhoria",
          "Ação e validação"
        ]
      ],
      "question": "Qual evidência verifica melhor o funcionamento da revisão de acessos?",
      "choices": [
        "A) O título da política.",
        "B) Amostras dos acessos revisados e revogações comprovadas.",
        "C) Uma apresentação do fornecedor.",
        "D) O orçamento anual.",
        "E) A existência do organograma."
      ],
      "answer": "B",
      "explanation": "Amostras e evidências de execução permitem verificar a operação, e não só o desenho.",
      "sources": [
        [
          "NIST SP 800-53A Rev. 5 — avaliação de controles",
          "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"
        ],
        [
          "NIST SP 800-55 Vol. 1 — Measurement Guide",
          "https://csrc.nist.gov/pubs/sp/800/55/v1/final"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/7a.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7a.4": {
      "id": "7a.4",
      "titulo": "Requisitos operacionais, investimentos e seleção tecnológica",
      "title": "Comprar a solução certa para o risco",
      "angle": "Disputa de orçamento",
      "subitens": "7.5; 7.8",
      "paragraphs": [
        "Uma área recebe orçamento limitado para melhorar segurança. Há três propostas: uma ferramenta de monitoramento ampla, reforço de acesso e modernização de backups. O fornecedor mais convincente nem sempre atende ao risco de maior consequência.",
        "Comece pelos requisitos: ativos e processos críticos, ameaças, problemas constatados, capacidade operacional, integração, desempenho, disponibilidade, proteção de dados, auditoria e restrições contratuais. Converta requisitos em critérios testáveis. Uma solução pode cumprir o objetivo técnico e ser inviável pela dependência de pessoal especializado ou incompatibilidade com o ambiente.",
        "Avalie custo total de propriedade, incluindo aquisição, licenças, integração, operação, capacitação, suporte, atualização, saída e substituição. Compare benefício por redução de risco e cobertura efetiva, não pelo volume bruto de funcionalidades. Uma matriz ponderada pode apoiar a decisão, mas os pesos devem ser justificados e requisitos obrigatórios não podem ser compensados por atrativos irrelevantes.",
        "Em uma prova de conceito controlada, teste cenários críticos, integração e falhas. A proposta vencedora deve ter responsabilidades, plano de implantação, métricas e tratamento do risco residual. Verifique ainda dependência de fornecedor, disponibilidade de dados para migração e condições de encerramento contratual.",
        "A priorização não termina com a compra. O resultado esperado precisa ser reavaliado após implantação. Se a solução não reduzir o risco relevante, o investimento exige revisão."
      ],
      "visual": [
        [
          "Critério",
          "Pergunta"
        ],
        [
          "Requisito",
          "O que deve funcionar?"
        ],
        [
          "Risco",
          "Que exposição reduz?"
        ],
        [
          "Custo total",
          "Quanto custa operar?"
        ],
        [
          "Prova de conceito",
          "Há evidência?"
        ]
      ],
      "question": "Qual critério é mais adequado na seleção de solução de segurança?",
      "choices": [
        "A) Maior número de funcionalidades anunciado.",
        "B) Marca mais popular.",
        "C) Requisitos verificáveis, risco, custo total e capacidade de operação.",
        "D) Menor preço independentemente da cobertura.",
        "E) Escolha sem teste."
      ],
      "answer": "C",
      "explanation": "A seleção deve conciliar aderência ao contexto, redução de risco e viabilidade.",
      "sources": [
        [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7a.4-v2.txt",
      "pdf": "acervo/revisao/pdf/7a.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7b.1": {
      "id": "7b.1",
      "titulo": "BIA, criticidade, dependências e resiliência",
      "title": "Qual serviço deve voltar primeiro?",
      "angle": "Mapa de impacto",
      "subitens": "7.9; 7.10",
      "paragraphs": [
        "Uma falha simultânea afeta o serviço de pagamentos, o ambiente de relatórios e o portal interno. Todos os proprietários consideram suas aplicações prioritárias. A análise de impacto nos negócios, BIA, ajuda a fundamentar essa decisão.",
        "A BIA identifica processos, dependências, recursos, obrigações, consequências e evolução do impacto com o tempo. Considera perdas financeiras, danos operacionais, atendimento, exigências legais e reputação conforme o contexto. Ela responde o que acontece se um processo ficar indisponível e por quanto tempo suas consequências podem ser toleradas. A avaliação de riscos, por sua vez, examina também cenários de ameaça e probabilidade.",
        "Um mapa de dependências pode revelar que o serviço principal depende de identidade, mensageria e banco de dados. Restaurar apenas a interface de pagamentos não recupera a função. Pessoas, instalações, energia, fornecedores e canais de comunicação também podem ser críticos. O tempo de recuperação precisa ser coordenado entre dependentes e dependências.",
        "Resiliência inclui capacidade de resistir, adaptar-se, responder e recuperar operações diante de eventos adversos. Estratégias de continuidade podem usar processos alternativos, redundância, capacidade degradada e planos de substituição. Não há garantia de operação normal durante todo desastre.",
        "A BIA deve ser revisada quando processos, volumes, obrigações ou arquitetura mudarem. Documente critérios de criticidade e valide com áreas de negócio, pois prioridades técnicas e impacto institucional podem divergir."
      ],
      "visual": [
        [
          "BIA",
          "Resultado"
        ],
        [
          "Processo",
          "Serviço e finalidade"
        ],
        [
          "Dependências",
          "Recursos necessários"
        ],
        [
          "Impacto crescente",
          "Tolerância temporal"
        ],
        [
          "Prioridade",
          "Estratégia de recuperação"
        ]
      ],
      "question": "A BIA tem como foco principal:",
      "choices": [
        "A) Explorar falhas.",
        "B) Escolher senhas.",
        "C) Substituir o inventário.",
        "D) Identificar consequências da interrupção e dependências críticas.",
        "E) Calcular somente probabilidade de ataque."
      ],
      "answer": "D",
      "explanation": "BIA avalia impactos da interrupção ao longo do tempo e necessidades de continuidade.",
      "sources": [
        [
          "NIST SP 800-34 Rev. 1 — Contingency Planning",
          "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/7b.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7b.2": {
      "id": "7b.2",
      "titulo": "RTO, RPO, PCN e PRD",
      "title": "Duas medidas que não se confundem",
      "angle": "Relógio de recuperação",
      "subitens": "7.10; 7.11",
      "paragraphs": [
        "Um banco fictício sofre uma interrupção às dez da manhã. Seu objetivo de tempo de recuperação é duas horas. Seu objetivo de ponto de recuperação é quinze minutos. São RTO e RPO. O primeiro indica o intervalo objetivo para restabelecer a capacidade definida; o segundo indica até que ponto anterior ao evento se admite retornar, expressando a janela de perda tolerável de dados.",
        "O serviço retorna às onze e quarenta. O último estado recuperado é de nove e cinquenta. Nesse exemplo, o tempo de recuperação foi uma hora e quarenta, dentro do RTO; a janela de dados foi dez minutos, dentro do RPO. Se a aplicação voltasse rapidamente mas perdesse uma hora de registros, o RTO poderia ser atendido e o RPO descumprido.",
        "PCN, plano de continuidade de negócios, organiza a manutenção ou retomada de processos, inclusive alternativas, comunicação, responsabilidades e recursos. PRD, plano de recuperação de desastres, concentra-se na recuperação de sistemas e infraestrutura conforme o contexto. São planos complementares e podem estar integrados em um conjunto maior de contingência.",
        "Os objetivos são definidos com as áreas de negócio pela análise de impacto e dependências. Backup, replicação, redundância, pessoas e testes precisam ser compatíveis com esses objetivos. Uma estratégia tecnicamente rápida pode não atender à consistência de dados. Medir apenas a subida do servidor também não comprova retorno de funcionamento do processo."
      ],
      "visual": [
        [
          "Conceito",
          "Pergunta"
        ],
        [
          "RTO",
          "Em quanto tempo retomar?"
        ],
        [
          "RPO",
          "Até qual ponto recuperar?"
        ],
        [
          "PCN",
          "Como manter ou retomar negócio?"
        ],
        [
          "PRD",
          "Como recuperar tecnologia?"
        ]
      ],
      "question": "Após falha às 15h, o serviço retorna às 16h, e recupera dados até 14h40. Qual resultado?",
      "choices": [
        "A) RTO observado de 20 minutos, perda de 1h.",
        "B) Tempo de 1h, perda de 1h.",
        "C) Tempo de 20 minutos, perda zero.",
        "D) Tempo de 1h, perda zero.",
        "E) Tempo de recuperação de 1h e janela de perda de 20 minutos."
      ],
      "answer": "E",
      "explanation": "O tempo mede interrupção até retomada; a janela mede diferença entre falha e último estado recuperado.",
      "sources": [
        [
          "NIST SP 800-34 Rev. 1 — Contingency Planning",
          "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/7b.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "7b.3": {
      "id": "7b.3",
      "titulo": "Backup, restauração e testes de continuidade",
      "title": "Backup existe quando volta",
      "angle": "Ensaio de restauração",
      "subitens": "7.11; 7.12",
      "paragraphs": [
        "Uma equipe comemora que o backup noturno terminou sem erro. No teste de restauração, descobre que a cópia contém dados incompletos e que a chave necessária está indisponível. O sucesso da tarefa de cópia não demonstra recuperação.",
        "Backup completo copia o conjunto definido. Incremental copia mudanças desde o backup anterior pertinente; na estratégia usual, a restauração exige a base e a sequência de incrementais. Diferencial copia alterações desde o último completo; geralmente exige a base e o diferencial mais recente. Compare tempo de cópia, armazenamento e tempo de restauração. Implementações específicas podem usar snapshots, deduplicação ou mecanismos próprios.",
        "Replicação ajuda a reduzir indisponibilidade e perda, mas pode propagar exclusões, corrupção ou alterações maliciosas. Cópias isoladas, imutabilidade conforme desenho, controle de acesso separado e retenção planejada aumentam a capacidade de recuperação. A regra três-dois-um é uma heurística, não obrigação universal: múltiplas cópias, diferentes meios e uma separada do local principal.",
        "Exercícios devem simular indisponibilidade, verificar integridade, consistência, dependências, chaves e capacidade de operação. Registre duração, ponto recuperado, falhas e correções. Uma restauração em ambiente isolado reduz risco para produção; validar somente arquivos não substitui teste do processo.",
        "O plano precisa definir responsáveis e critérios de retorno, bem como a proteção dos próprios backups."
      ],
      "visual": [
        [
          "Tipo",
          "Restauração usual"
        ],
        [
          "Completo",
          "Cópia completa"
        ],
        [
          "Incremental",
          "Completo + cadeia de incrementais"
        ],
        [
          "Diferencial",
          "Completo + último diferencial"
        ],
        [
          "Replicação",
          "Não substitui cópias independentes"
        ]
      ],
      "question": "Qual prática demonstra melhor a capacidade de recuperação?",
      "choices": [
        "A) Restauração testada, com integridade, dependências e RTO/RPO aferidos.",
        "B) Somente relatório de cópia concluída.",
        "C) Replicação sem histórico.",
        "D) Backup acessível por qualquer administrador.",
        "E) Desativar retenção."
      ],
      "answer": "A",
      "explanation": "Um teste verifica se o dado e o processo realmente podem ser recuperados dentro dos objetivos.",
      "sources": [
        [
          "NIST SP 800-34 Rev. 1 — Contingency Planning",
          "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/7b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/7b.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8a.1": {
      "id": "8a.1",
      "titulo": "PPSI 2.0: escopo, finalidade e governança",
      "title": "Programa não é política de um único órgão",
      "angle": "Leitura de política pública",
      "subitens": "8.1; 8.2",
      "paragraphs": [
        "Um órgão federal quer elevar sua maturidade em privacidade e segurança. Em vez de inventar cada instrumento do zero, pode recorrer ao Programa de Privacidade e Segurança da Informação, PPSI, conduzido no âmbito do Sistema de Administração dos Recursos de Tecnologia da Informação, SISP.",
        "O PPSI 2.0 é estabelecido pela Portaria SGD/MGI número 9.511 de 2025, vigente desde janeiro de 2026. Seu propósito inclui elevar maturidade e resiliência dos órgãos e entidades integrantes do SISP. Ele articula governança, controles, diagnóstico, orientação, engajamento e acompanhamento. O programa não é um produto tecnológico, uma certificação automática nem uma lei geral de proteção de dados.",
        "O Framework do PPSI reúne controles e medidas de privacidade e segurança, cuja implementação é acompanhada pela estrutura de governança. A página do MGI disponibiliza guias e instrumentos oficiais, inclusive materiais atualizados em 2026. A aplicação obrigatória decorre do âmbito definido na portaria; outras instituições podem usar referências voluntariamente. Não presuma que toda obrigação do SISP recaia automaticamente sobre qualquer instituição financeira.",
        "A estrutura de governança conecta direção, áreas de coordenação, profissionais técnicos e responsáveis pelas ações. O objetivo não é centralizar toda execução no MGI, e sim orientar e acompanhar a capacidade institucional de maneira coordenada. Ao ler uma questão, identifique se ela pergunta finalidade, escopo ou instrumento. A edição do programa e a fonte vigente importam."
      ],
      "visual": [
        [
          "Item",
          "Natureza"
        ],
        [
          "PPSI",
          "Programa federal"
        ],
        [
          "Portaria",
          "Base normativa do programa"
        ],
        [
          "Framework",
          "Controles e medidas"
        ],
        [
          "Diagnóstico",
          "Avaliação da implementação"
        ]
      ],
      "question": "Qual afirmação caracteriza corretamente o PPSI 2.0?",
      "choices": [
        "A) Sistema de criptografia comercial.",
        "B) Programa de elevação de maturidade e resiliência no âmbito do SISP.",
        "C) Substituto automático da LGPD.",
        "D) Certificação de todo banco.",
        "E) Produto de resposta a malware."
      ],
      "answer": "B",
      "explanation": "O PPSI orienta privacidade e segurança com governança, controles e acompanhamento no âmbito definido.",
      "sources": [
        [
          "MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0"
        ],
        [
          "MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026)",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guiafwppsi2-0-v1-2-11062026.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/8a.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8a.2": {
      "id": "8a.2",
      "titulo": "Framework, controles, medidas e instrumentos",
      "title": "Da diretriz ao controle implementado",
      "angle": "Pasta de evidências",
      "subitens": "8.2; 8.3",
      "paragraphs": [
        "Na gaveta de um órgão estão uma política de segurança, um procedimento de backup e relatórios de testes. Esses documentos não têm a mesma finalidade. Uma política estabelece princípios e orientações de alto nível; normas e procedimentos detalham regras e execução; evidências mostram o que ocorreu.",
        "O Framework de Privacidade e Segurança da Informação do PPSI 2.0 organiza controles e medidas para orientar a implementação e a evolução da capacidade institucional. Use o guia vigente para entender cada medida, exemplos e objetivos; não substitua a metodologia oficial por uma escala inventada. O MGI disponibiliza modelos de políticas e normas, guias, cartilhas e instrumentos de apoio. Um modelo oficial é ponto de partida, não prova de que uma organização o aplicou.",
        "Considere um órgão que declara possuir gestão de ativos. Para avaliar a implementação, solicite evidências de inventário, responsabilidades, atualização e tratamento de ativos desconhecidos. O controle deve ser adequado ao contexto e verificável. Uma lista de ativos copiada de outro órgão não demonstra aderência.",
        "A avaliação de maturidade utiliza o instrumento aplicável para identificar estágio e lacunas. O resultado deve apoiar priorização, planos de trabalho e acompanhamento, com participação das áreas responsáveis. Não confunda avaliação de uma medida com certificação integral de conformidade legal.",
        "O valor do framework está na ligação entre diretriz, medida, execução e evidência, não na quantidade de páginas produzida."
      ],
      "visual": [
        [
          "Artefato",
          "Função"
        ],
        [
          "Política",
          "Orientar"
        ],
        [
          "Norma/procedimento",
          "Estabelecer execução"
        ],
        [
          "Controle e medida",
          "Organizar implementação"
        ],
        [
          "Evidência",
          "Demonstrar resultado"
        ]
      ],
      "question": "Uma política de backup aprovada prova, sozinha, a efetividade da medida?",
      "choices": [
        "A) Sim, se tem assinatura.",
        "B) Sim, se segue um modelo.",
        "C) Não; é necessário verificar implementação e evidência.",
        "D) Sim, se contém logotipo.",
        "E) Não, porque políticas são inúteis."
      ],
      "answer": "C",
      "explanation": "A política é evidência de desenho e orientação, não prova integral do funcionamento.",
      "sources": [
        [
          "MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0"
        ],
        [
          "MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026)",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guiafwppsi2-0-v1-2-11062026.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/8a.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8a.3": {
      "id": "8a.3",
      "titulo": "Diagnóstico de maturidade, evidências e plano de ação",
      "title": "Medir para escolher a próxima melhoria",
      "angle": "Diagnóstico para plano",
      "subitens": "8.3; 8.4",
      "paragraphs": [
        "Dois órgãos relatam o mesmo grau de maturidade global. O primeiro tem inventário inadequado; o segundo possui boa descoberta, mas não consegue recuperar dados de maneira confiável. A média esconde características bastante diferentes.",
        "A avaliação de maturidade verifica o grau de implementação conforme instrumento e critérios de referência. Reúna evidências válidas, delimite escopo, participe com responsáveis e registre o que não pôde ser confirmado. Evite atribuir nível máximo só porque há política ou ferramenta adquirida. Uma ausência de evidência pode exigir investigação, não uma conclusão automática de que a atividade nunca ocorreu.",
        "Compare a situação atual com a desejada. A lacuna deve ser descrita em termos concretos: por exemplo, o órgão não testa restauração de um processo crítico dentro dos objetivos definidos. Priorize considerando risco, impacto, dependências, capacidade e requisitos. Um plano de trabalho pactuado pode definir ação, responsável, prazo, recursos, evidência e acompanhamento.",
        "A reavaliação deve verificar mudança real, não apenas fechamento administrativo do item. Se a mesma lacuna persiste, examine dependências e causas: falta de pessoa, arquitetura inadequada, orçamento ou processo. A governança acompanha a execução e decide exceções conforme competência.",
        "Maturidade não equivale a ausência de incidente. Uma organização mais preparada ainda pode sofrer eventos; a capacidade de identificar e tratar também importa. Utilize os resultados para orientar melhorias progressivas."
      ],
      "visual": [
        [
          "Etapa",
          "Registro"
        ],
        [
          "Avaliar",
          "Evidência e estágio"
        ],
        [
          "Comparar",
          "Lacuna"
        ],
        [
          "Planejar",
          "Ação e responsável"
        ],
        [
          "Reavaliar",
          "Resultado verificável"
        ]
      ],
      "question": "Qual ação melhor transforma avaliação de maturidade em melhoria?",
      "choices": [
        "A) Publicar a nota e interromper acompanhamento.",
        "B) Comparar notas sem escopo.",
        "C) Comprar ferramenta sem diagnóstico.",
        "D) Priorizar lacunas por risco, pactuar ação e verificar evidência.",
        "E) Atribuir nota máxima por documentação."
      ],
      "answer": "D",
      "explanation": "O diagnóstico deve orientar ação concreta, responsável e acompanhamento.",
      "sources": [
        [
          "MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0"
        ],
        [
          "MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026)",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guiafwppsi2-0-v1-2-11062026.pdf"
        ],
        [
          "NIST SP 800-53A Rev. 5 — avaliação de controles",
          "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/8a.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8b.1": {
      "id": "8b.1",
      "titulo": "PNSI, PNCiber e E-Ciber: propósito e diferenças",
      "title": "Política, estratégia e programa não são sinônimos",
      "angle": "Mapa normativo",
      "subitens": "8.5",
      "paragraphs": [
        "Quatro siglas aparecem juntas em um relatório federal. A PNSI, instituída pelo Decreto 12.572 de 2025, estabelece a Política Nacional de Segurança da Informação e sua governança no âmbito da administração pública federal. Considera proteção de informações e ativos, ambientes e pessoas ao longo do ciclo de vida. Abrange dimensões que não se restringem à tecnologia.",
        "A PNCiber, instituída pelo Decreto 11.856 de 2023, é a Política Nacional de Cibersegurança. Estabelece princípios e objetivos e institui o Comitê Nacional de Cibersegurança, CNCiber, para acompanhamento da política. Seu alcance contempla ações de cibersegurança, proteção de serviços essenciais e cooperação em âmbito nacional.",
        "A E-Ciber, instituída pelo Decreto 12.573 de 2025, é a Estratégia Nacional de Cibersegurança. Vincula eixos e ações estratégicas aos objetivos da política; o Plano Nacional de Cibersegurança detalha ações conforme o decreto. Não use automaticamente material da estratégia anterior como se fosse a edição de 2025.",
        "O PPSI 2.0 é um programa voltado ao âmbito do SISP, com instrumentos e controles de maturidade e implementação. Política pública define direção; estratégia organiza caminhos; plano detalha ações; programa mobiliza instrumentos e governança. A legislação específica e seu âmbito continuam determinantes.",
        "Em uma prova, identifique o nome legal, finalidade e instrumento correto antes de analisar a frase. Trocar as siglas pode alterar completamente a resposta."
      ],
      "visual": [
        [
          "Sigla",
          "Instrumento"
        ],
        [
          "PNSI",
          "Política de segurança da informação"
        ],
        [
          "PNCiber",
          "Política de cibersegurança"
        ],
        [
          "E-Ciber",
          "Estratégia de cibersegurança"
        ],
        [
          "PPSI",
          "Programa no SISP"
        ]
      ],
      "question": "Qual instrumento de 2025 organiza a estratégia vinculada aos objetivos da PNCiber?",
      "choices": [
        "A) LGPD.",
        "B) PPSI como lei geral.",
        "C) Código Penal.",
        "D) Plano de backup local.",
        "E) E-Ciber."
      ],
      "answer": "E",
      "explanation": "O Decreto 12.573/2025 institui a E-Ciber; a PNCiber fornece objetivos de política.",
      "sources": [
        [
          "Decreto 12.572/2025 — Política Nacional de Segurança da Informação",
          "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12572.htm"
        ],
        [
          "Decreto 11.856/2023 — Política Nacional de Cibersegurança",
          "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11856.htm"
        ],
        [
          "Decreto nº 12.573/2025 — E-Ciber",
          "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12573.htm"
        ],
        [
          "MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/8b.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8b.2": {
      "id": "8b.2",
      "titulo": "LGPD, papéis e responsabilidades",
      "title": "Privacidade tem dono e finalidade",
      "angle": "Jornada do dado",
      "subitens": "8.5",
      "paragraphs": [
        "Um serviço recebe dados de identificação para atender uma solicitação. Depois quer reutilizá-los para finalidade diferente. A LGPD exige que o tratamento tenha fundamento jurídico e observe princípios como finalidade, adequação, necessidade, segurança, prevenção e responsabilização.",
        "Titular é a pessoa natural a quem os dados se referem. Controlador decide sobre o tratamento; operador trata dados em nome do controlador, conforme as instruções legais. O encarregado atua como canal de comunicação e exerce atribuições previstas na legislação e regulamentação, sem assumir automaticamente todas as decisões do controlador. A ANPD exerce competências de autoridade reguladora.",
        "Dados pessoais sensíveis têm regime específico. Consentimento é uma das bases legais, não a única. Em atividades públicas, verifique finalidade pública, competências legais, transparência e regras correspondentes. Limite o acesso, a coleta e retenção conforme finalidade e fundamento. Pseudonimização reduz exposição, mas não é sinônimo automático de anonimização.",
        "Em incidente que possa causar risco ou dano relevante aos titulares, cabe ao controlador avaliar e comunicar à ANPD e titulares nos termos legais e regulamentares; a Resolução CD/ANPD 15/2024 prevê prazo geral de três dias úteis a partir do conhecimento nas condições previstas, ressalvadas hipóteses específicas. O operador deve apoiar o controlador conforme suas obrigações.",
        "Conformidade envolve segurança e também justificativa do tratamento. Cifrar uma base coletada sem finalidade legítima não resolve todo o problema."
      ],
      "visual": [
        [
          "Agente",
          "Papel"
        ],
        [
          "Titular",
          "Pessoa a que o dado se refere"
        ],
        [
          "Controlador",
          "Decide sobre tratamento"
        ],
        [
          "Operador",
          "Trata em nome do controlador"
        ],
        [
          "Encarregado",
          "Canal e atribuições legais"
        ]
      ],
      "question": "Quem toma as decisões relativas ao tratamento na definição da LGPD?",
      "choices": [
        "A) Controlador.",
        "B) Titular em toda situação.",
        "C) Operador necessariamente.",
        "D) Fornecedor de firewall.",
        "E) Qualquer usuário."
      ],
      "answer": "A",
      "explanation": "A definição distingue controlador e operador, sem excluir obrigações dos demais agentes.",
      "sources": [
        [
          "Lei nº 13.709/2018 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"
        ],
        [
          "ANPD — Comunicação de incidentes de segurança",
          "https://www.gov.br/anpd/pt-br/anpd/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/8b.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8b.3": {
      "id": "8b.3",
      "titulo": "Capacidade cibernética, evolução e riscos institucionais",
      "title": "Um incidente não mede tudo",
      "angle": "Exercício de capacidade",
      "subitens": "8.7",
      "paragraphs": [
        "Uma instituição comemora que recebeu menos alertas este trimestre. Outra registrou mais tentativas, mas reduziu o tempo de investigação. Qual evoluiu mais? A resposta depende de evidências de capacidade, cobertura e resultados.",
        "Avaliar evolução institucional exige uma situação de referência e metas comparáveis. Prevenção pode ser observada pela cobertura de controles críticos e correção de exposições. Detecção exige capacidade de observar eventos relevantes e investigar evidências. Resposta inclui triagem, autoridade operacional e execução de procedimentos. Recuperação exige retorno demonstrado conforme objetivos e prevenção de recorrência.",
        "O CSF 2.0 organiza resultados em governança, identificação, proteção, detecção, resposta e recuperação. Perfis atuais e alvo ajudam a representar diferenças. Tiers caracterizam rigor de práticas de gestão de risco; não são simplesmente uma escala universal de certificação. O PPSI usa seus próprios instrumentos de maturidade. Não misture metodologias como se fossem idênticas.",
        "Escolha indicadores com denominadores, períodos, fontes e limites. Um aumento de alertas pode ser resultado de maior visibilidade, não piora automática. Compare gravidade, cobertura, tempos e qualidade do tratamento. Exercícios autorizados, testes de continuidade e revisão de incidentes podem gerar evidências de capacidade.",
        "Uma tendência confiável permite decidir prioridades. Se a detecção melhorou, mas a restauração continua falhando, o investimento seguinte pode mirar recuperação, e não necessariamente mais alertas."
      ],
      "visual": [
        [
          "Capacidade",
          "Evidência possível"
        ],
        [
          "Prevenção",
          "Cobertura de controles"
        ],
        [
          "Detecção",
          "Visibilidade e testes"
        ],
        [
          "Resposta",
          "Ações e escalonamento"
        ],
        [
          "Recuperação",
          "Restauração comprovada"
        ]
      ],
      "question": "Por que a redução da quantidade de alertas não demonstra, por si só, maior capacidade?",
      "choices": [
        "A) Alertas nunca são úteis.",
        "B) Pode resultar de perda de visibilidade ou alteração de cobertura.",
        "C) Toda diminuição prova ataque.",
        "D) Não é permitido medir alertas.",
        "E) A instituição deve eliminar os logs."
      ],
      "answer": "B",
      "explanation": "Indicadores exigem contexto, cobertura e evidências de resultado.",
      "sources": [
        [
          "MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ],
        [
          "NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations",
          "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/8b.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "8b.4": {
      "id": "8b.4",
      "titulo": "Governança e acompanhamento de iniciativas de segurança",
      "title": "A iniciativa que precisa sobreviver ao projeto",
      "angle": "Reunião de governança",
      "subitens": "8.6",
      "paragraphs": [
        "Uma equipe entrega um novo processo de segurança e encerra o projeto. Se ninguém assume operação, manutenção e revisão, a melhoria pode desaparecer após poucos meses. Governança de iniciativas estabelece direção, responsabilidades, priorização, acompanhamento e decisões.",
        "A instância competente deve compreender o risco que motivou a iniciativa e os resultados esperados. Um responsável pela execução coordena atividades, recursos e dependências; proprietários de processos e controles sustentam a operação. Funções de avaliação precisam ter independência apropriada. A governança não é fazer todas as tarefas técnicas em reunião.",
        "Defina metas, cronograma, dependências, condições de aceitação e indicadores. Em um painel fictício, a aquisição de ferramenta está concluída, mas integração de fontes críticas está atrasada. O percentual de tarefas concluídas não representa automaticamente redução de risco. Apresente marcos, resultado, impedimentos e exceções; decisões de repriorizar ou aceitar residual devem ter autoridade e registro.",
        "Na transferência à operação, entregue documentação, treinamento, responsáveis, procedimentos de contingência e plano de manutenção. Acompanhe a evolução com avaliações e ações de melhoria. O programa PPSI prevê acompanhamento de controles segundo instrumentos e planos pactuados; o detalhe depende da estrutura aplicável.",
        "O fechamento de uma iniciativa deve registrar o que mudou, o que ficou pendente e quem acompanha a exposição remanescente. O resultado institucional importa mais que a entrega administrativa."
      ],
      "visual": [
        [
          "Dimensão",
          "Pergunta"
        ],
        [
          "Direção",
          "Qual objetivo e risco?"
        ],
        [
          "Execução",
          "Quem entrega?"
        ],
        [
          "Acompanhamento",
          "Que evidência indica progresso?"
        ],
        [
          "Sustentação",
          "Quem opera depois?"
        ]
      ],
      "question": "Qual evidência favorece a governança de uma iniciativa de segurança?",
      "choices": [
        "A) Só a nota fiscal da ferramenta.",
        "B) Somente reunião mensal.",
        "C) Responsáveis, marcos, resultados, decisões e transferência à operação.",
        "D) Relatório sem critérios.",
        "E) Encerramento automático ao cumprir orçamento."
      ],
      "answer": "C",
      "explanation": "Governança acompanha resultados e assegura responsabilidade pela capacidade após a entrega.",
      "sources": [
        [
          "MGI — PPSI 2.0 e Portaria SGD/MGI 9.511/2025",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0"
        ],
        [
          "MGI — Guia Framework PPSI 2.0 v1.2 (junho de 2026)",
          "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guiafwppsi2-0-v1-2-11062026.pdf"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/8b.4-v2.txt",
      "pdf": "acervo/revisao/pdf/8b.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4a.1": {
      "id": "4a.1",
      "titulo": "Cloud pública, privada, híbrida e multicloud; IaaS/PaaS/SaaS",
      "title": "Nuvem não é um único tipo de contrato",
      "angle": "Catálogo de serviços",
      "subitens": "4.1; 4.5",
      "paragraphs": [
        "Uma equipe hospeda um servidor virtual, outra usa um banco de dados gerenciado e uma terceira contrata um aplicativo de correio. Todas usam nuvem, mas recebem camadas de serviço diferentes.",
        "Nuvem pública disponibiliza recursos de um provedor a diversos clientes com isolamento lógico; privada é destinada exclusivamente a uma organização, podendo ser operada internamente ou por terceiros. Híbrida combina ambientes distintos com integração. Multicloud significa uso de mais de um provedor de nuvem; não implica necessariamente integração híbrida. Essas escolhas descrevem implantação, não a divisão de tarefas de cada serviço.",
        "IaaS fornece infraestrutura, como máquinas virtuais e rede; o contratante normalmente administra sistema operacional, aplicações, dados e configurações pertinentes. PaaS abstrai parte da plataforma: o provedor opera componentes de execução gerenciados, enquanto o cliente gerencia aplicações, dados e acessos conforme o serviço. SaaS entrega aplicação pronta, com responsabilidade do cliente sobre configuração, identidades, dados e uso autorizado dentro do modelo. O contrato e a documentação delimitam as responsabilidades reais.",
        "Um banco hipotético precisa migrar um serviço com requisitos específicos de controle do sistema operacional. IaaS pode oferecer flexibilidade, mas exige capacidade de administração e atualização. Um PaaS pode reduzir tarefas operacionais, porém impõe restrições de plataforma. Escolha considerando risco, requisitos, integração, disponibilidade e dados. Nuvem pública não significa recurso público na internet, e nuvem privada não é sinônimo de segurança."
      ],
      "visual": [
        [
          "Modelo",
          "O que é oferecido"
        ],
        [
          "IaaS",
          "Infraestrutura"
        ],
        [
          "PaaS",
          "Plataforma gerenciada"
        ],
        [
          "SaaS",
          "Aplicação pronta"
        ],
        [
          "Híbrida",
          "Ambientes integrados"
        ]
      ],
      "question": "Qual alternativa distingue corretamente multicloud e nuvem híbrida?",
      "choices": [
        "A) São necessariamente o mesmo conceito.",
        "B) Multicloud significa vários provedores; híbrida integra ambientes distintos.",
        "C) Híbrida exige apenas servidor local isolado.",
        "D) Multicloud significa dados públicos.",
        "E) Ambas eliminam gestão de acessos."
      ],
      "answer": "B",
      "explanation": "Multicloud descreve pluralidade de provedores; arquitetura híbrida envolve combinação integrada de ambientes.",
      "sources": [
        [
          "Microsoft Azure — Shared responsibility",
          "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility/"
        ],
        [
          "Microsoft Cloud Security Benchmark",
          "https://learn.microsoft.com/en-us/security/benchmark/azure/overview"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/4a.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4a.2": {
      "id": "4a.2",
      "titulo": "Responsabilidade compartilhada e postura de segurança",
      "title": "O balde público que não era do provedor",
      "angle": "Divisão de tarefas",
      "subitens": "4.3; 4.5",
      "paragraphs": [
        "Um serviço de armazenamento gerenciado tem uma configuração de compartilhamento inadequada. A equipe responsabiliza o provedor porque ele opera a infraestrutura. No modelo de responsabilidade compartilhada, isso não basta para atribuir responsabilidade.",
        "O provedor protege a infraestrutura sob seu controle: instalações, hardware, redes físicas e componentes gerenciados conforme o serviço. O contratante continua responsável por aspectos como identidades, dados, configuração de acessos, uso e aplicações próprias. Em infraestrutura como serviço, administra mais camadas; em software como serviço, administra menos componentes técnicos. Contrato e documentação do serviço especificam responsabilidades, inclusive áreas compartilhadas.",
        "Postura de segurança é a situação das configurações e exposições frente a políticas. Cloud Security Posture Management, ou CSPM, ajuda a identificar recursos mal configurados, permissões excessivas, exposição e desvios. Não é garantia de compliance nem substitui teste e tratamento. Uma postura boa depende de inventário confiável, políticas, avaliação e resposta.",
        "Em um ambiente fictício, a instituição exige armazenamento privado por padrão, acessos por identidade e revisão de exceções. Políticas automatizadas podem impedir configurações proibidas ou detectar desvios. Analise quem tem permissão para mudar a política; se um administrador pode desativá-la sem revisão, o desenho precisa ser revisto.",
        "Verifique também as responsabilidades do fornecedor em incidentes, recuperação e evidências de controles contratados. Terceirizar serviço não transfere automaticamente toda a prestação de contas institucional."
      ],
      "visual": [
        [
          "Dimensão",
          "Responsável conforme serviço"
        ],
        [
          "Infraestrutura física",
          "Provedor"
        ],
        [
          "Identidade e dados",
          "Cliente, com mecanismos do provedor"
        ],
        [
          "Configuração de recurso",
          "Cliente conforme contrato"
        ],
        [
          "Postura",
          "Avaliação e correção"
        ]
      ],
      "question": "Um cliente torna público um recurso privado por configuração própria. Qual conclusão é correta?",
      "choices": [
        "A) O provedor é sempre o único responsável.",
        "B) SaaS elimina toda responsabilidade do cliente.",
        "C) A configuração do cliente integra a responsabilidade compartilhada.",
        "D) CSPM garante que nenhuma exposição exista.",
        "E) Recursos públicos nunca são configuráveis."
      ],
      "answer": "C",
      "explanation": "A responsabilidade depende do serviço; configuração e acesso normalmente continuam sob gestão do cliente.",
      "sources": [
        [
          "Microsoft Azure — Shared responsibility",
          "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility/"
        ],
        [
          "Microsoft Cloud Security Benchmark",
          "https://learn.microsoft.com/en-us/security/benchmark/azure/overview"
        ],
        [
          "NIST Cybersecurity Framework 2.0",
          "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/4a.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4a.3": {
      "id": "4a.3",
      "titulo": "Entra ID, IAM, RBAC e acesso condicional",
      "title": "Quem entra, com que dispositivo, em qual condição?",
      "angle": "Política contextual",
      "subitens": "4.2",
      "paragraphs": [
        "Uma analista acessa um portal de gestão de nuvem a partir de uma estação corporativa. Minutos depois, uma tentativa surge de um dispositivo desconhecido. O controle de identidade não precisa tratar as duas solicitações da mesma maneira.",
        "Microsoft Entra ID é serviço de identidade e acesso em nuvem, distinto do Active Directory Domain Services tradicional. Ele autentica usuários e identidades de aplicações e suporta integração com aplicativos e mecanismos de autorização conforme os recursos. IAM é o conjunto de processos e tecnologias de gestão de identidades e acessos. RBAC atribui direitos por papéis, preferencialmente com escopo restrito. No Azure, RBAC de recursos não é a mesma coisa que papéis administrativos do Entra.",
        "Conditional Access avalia sinais como identidade, aplicativo, dispositivo, localização ou risco, conforme a configuração e licenças. A política pode exigir MFA, dispositivo compatível ou bloquear o acesso. É importante distinguir condição de acesso e permissão para agir dentro do recurso. A autenticação não concede automaticamente acesso administrativo.",
        "Identidades de workloads devem usar credenciais e permissões adequadas, preferencialmente sem segredo de longa duração quando há alternativa suportada. Revisões de acesso e remoção de privilégios antigos evitam acúmulo de permissões. A política deve prever exceções justificadas e contas de emergência com monitoramento, evitando bloquear a recuperação.",
        "Teste acesso permitido e negado com critérios claros. Uma política apenas em modo de relatório informa impactos, mas não necessariamente bloqueia o acesso."
      ],
      "visual": [
        [
          "Componente",
          "Finalidade"
        ],
        [
          "Entra ID",
          "Identidade em nuvem"
        ],
        [
          "RBAC",
          "Permissões por papel e escopo"
        ],
        [
          "Conditional Access",
          "Decisão por sinais e política"
        ],
        [
          "MFA",
          "Fatores distintos"
        ]
      ],
      "question": "Qual opção caracteriza acesso condicional?",
      "choices": [
        "A) Conceder todos os recursos ao usuário autenticado.",
        "B) Substituir autorização de negócio.",
        "C) Criar rede física.",
        "D) Avaliar sinais da solicitação e aplicar controles de acesso.",
        "E) Guardar dados sem classificação."
      ],
      "answer": "D",
      "explanation": "Conditional Access usa condições para aplicar controles, sem substituir a autorização do recurso.",
      "sources": [
        [
          "Microsoft Entra — Conditional Access",
          "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview"
        ],
        [
          "NIST SP 800-63-4 — Digital Identity Guidelines",
          "https://pages.nist.gov/800-63-4/"
        ],
        [
          "Microsoft Cloud Security Benchmark",
          "https://learn.microsoft.com/en-us/security/benchmark/azure/overview"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/4a.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4a.4": {
      "id": "4a.4",
      "titulo": "Configuração segura da nuvem e proteção de cargas e dados",
      "title": "O recurso criado com padrão errado",
      "angle": "Revisão de configuração",
      "subitens": "4.3; 4.4",
      "paragraphs": [
        "Um banco fictício cria uma base de dados de homologação e uma carga de produção. Ambas recebem configurações copiadas de um ambiente de desenvolvimento. A base de produção fica acessível além do necessário e não tem política de recuperação apropriada.",
        "Segurança de recursos em nuvem começa por inventário, classificação, políticas de configuração e identidade. Restrinja exposição pública, redes, rotas e permissões; mantenha configurações versionadas e validadas. Infraestrutura como código permite revisão e automação, mas uma configuração incorreta no código pode replicar o erro em escala. Avaliações de postura e políticas ajudam a prevenir ou identificar desvios.",
        "Proteção de dados envolve classificação, cifragem em trânsito e em repouso quando pertinente, gestão de chaves, acesso mínimo, retenção, cópias e recuperação. Cifrar não impede que uma identidade autorizada indevidamente leia informações. Para cargas de trabalho, controle vulnerabilidades, configuração, segredos, isolamento, identidade e monitoramento. CSPM observa postura; mecanismos de proteção de workloads observam outros aspectos, inclusive execução, conforme a solução.",
        "A investigação de uma exposição precisa identificar recurso, caminho de acesso, dados envolvidos e registros. Corrija o desvio, confirme que a política impede recorrência e analise impacto. Não apague evidências antes de avaliar o evento.",
        "Uma configuração adequada deve ser reproduzível, monitorada e demonstrável. Teste também os fluxos legítimos, para que restrições não interrompam o processo crítico."
      ],
      "visual": [
        [
          "Objeto",
          "Controle"
        ],
        [
          "Rede",
          "Exposição e conectividade mínimas"
        ],
        [
          "Dados",
          "Classificação e proteção"
        ],
        [
          "Workload",
          "Configuração, identidade, monitoramento"
        ],
        [
          "Infra como código",
          "Revisão e política"
        ]
      ],
      "question": "Qual medida trata diretamente o risco de repetir configuração insegura a cada implantação?",
      "choices": [
        "A) Aceitar todos os recursos públicos.",
        "B) Usar somente senha maior.",
        "C) Desativar inventários.",
        "D) Copiar manualmente toda configuração.",
        "E) Versionar configuração e aplicar validações de política."
      ],
      "answer": "E",
      "explanation": "Revisão e políticas automatizadas permitem controlar configurações antes e depois da implantação.",
      "sources": [
        [
          "Microsoft Cloud Security Benchmark",
          "https://learn.microsoft.com/en-us/security/benchmark/azure/overview"
        ],
        [
          "Microsoft Azure — Shared responsibility",
          "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility/"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4a.4-v2.txt",
      "pdf": "acervo/revisao/pdf/4a.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4b.1": {
      "id": "4b.1",
      "titulo": "Segurança de imagens, registry, segredos e isolamento",
      "title": "A imagem leva mais que a aplicação",
      "angle": "Inspeção de pacote",
      "subitens": "4.6; 4.7; 4.8",
      "paragraphs": [
        "Um contêiner inicia em segundos. Isso não significa que esteja vazio ou seguro. Sua imagem contém aplicação e componentes necessários à execução, geralmente em camadas. O registro de imagens armazena e distribui esses artefatos. A origem, integridade e conteúdo precisam ser controlados.",
        "Use imagens-base confiáveis, versões identificáveis, componentes mínimos e varredura de vulnerabilidades. Tags podem mudar de referência; digests identificam conteúdo específico. Assinaturas e atestados, quando verificados segundo política, ajudam a demonstrar origem e integridade. Uma imagem assinada ainda pode conter vulnerabilidades: autenticidade não equivale à ausência de falhas.",
        "Segredos não devem permanecer em Dockerfiles, histórico de camadas ou registros públicos. Remover um arquivo em camada posterior não garante inexistência na imagem anterior. Forneça segredos em tempo de execução por mecanismo apropriado e limite quem pode obtê-los. Um registry requer autenticação, permissões, retenção e proteção de transporte.",
        "Contêineres geralmente compartilham o kernel do host, diferentemente de uma máquina virtual com kernel próprio. Namespaces e grupos de controle oferecem isolamento e limites; permissões excessivas, mounts sensíveis e modo privilegiado podem enfraquecê-los. Mantenha host, runtime e imagens atualizados.",
        "Se uma vulnerabilidade aparece numa biblioteca base, identifique imagens derivadas, reconstrua e substitua instâncias conforme processo controlado. Corrigir somente uma instância efêmera não resolve a origem."
      ],
      "visual": [
        [
          "Elemento",
          "Risco e controle"
        ],
        [
          "Imagem",
          "Origem, conteúdo, scan"
        ],
        [
          "Registry",
          "Acesso e integridade"
        ],
        [
          "Segredo",
          "Não incorporar à imagem"
        ],
        [
          "Runtime",
          "Privilégio e isolamento"
        ]
      ],
      "question": "Por que apagar um segredo na última camada de uma imagem pode ser insuficiente?",
      "choices": [
        "A) O segredo pode permanecer em camadas anteriores.",
        "B) Apagar um arquivo torna o host público.",
        "C) Registry impede qualquer leitura.",
        "D) Contêiner não possui arquivos.",
        "E) Toda camada é automaticamente criptografada."
      ],
      "answer": "A",
      "explanation": "Camadas anteriores podem conservar conteúdo; segredos não devem ser incluídos no build.",
      "sources": [
        [
          "NIST SP 800-190 — Application Container Security",
          "https://csrc.nist.gov/pubs/sp/800/190/final"
        ],
        [
          "Docker Engine — Security",
          "https://docs.docker.com/engine/security/"
        ],
        [
          "Kubernetes — Security Checklist",
          "https://kubernetes.io/docs/concepts/security/security-checklist/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/4b.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4b.2": {
      "id": "4b.2",
      "titulo": "Kubernetes: RBAC, ServiceAccount e Pod Security",
      "title": "Quem pode criar um pod?",
      "angle": "Controle de orquestrador",
      "subitens": "4.6; 4.8",
      "paragraphs": [
        "Um operador precisa consultar o estado de pods em um namespace. O administrador concede cluster-admin porque é mais rápido. A operação simples passa a permitir ações que não guardam relação com a tarefa. Essa é uma falha de autorização do orquestrador.",
        "No Kubernetes, RBAC define permissões por verbos e recursos. Role aplica-se a um namespace; ClusterRole pode representar permissões em escopo de cluster ou ser reutilizada. RoleBinding concede permissões em um namespace; ClusterRoleBinding vincula uma ClusterRole em escopo de cluster. Evite curingas e direitos amplos sem necessidade. Uma ServiceAccount é identidade usada por workloads para interagir com a API conforme autorização; restrinja tokens e permissões.",
        "Pod Security Standards definem perfis de segurança como privileged, baseline e restricted. A admissão Pod Security pode aplicar políticas de enforce, audit e warn. Ela não substitui RBAC: RBAC decide quem pode realizar ação na API; admissão avalia se o objeto proposto atende às restrições.",
        "Em uma aplicação de cobrança, execute processos sem privilégios excessivos, reduza capabilities, evite acesso desnecessário ao host e configure contexto de segurança. Separe namespaces e serviços por requisitos. Não presuma que namespace sozinho é isolamento completo.",
        "Verifique autorização com identidades de teste e objetos que deveriam ser rejeitados. Uma configuração em modo audit registra desvios, mas não impede necessariamente a criação."
      ],
      "visual": [
        [
          "Componente",
          "Decisão"
        ],
        [
          "Role/ClusterRole",
          "Permissões"
        ],
        [
          "Binding",
          "Quem recebe permissões"
        ],
        [
          "ServiceAccount",
          "Identidade do workload"
        ],
        [
          "Pod Security",
          "Restrições de objetos"
        ]
      ],
      "question": "Qual combinação permite conceder leitura de pods somente em um namespace?",
      "choices": [
        "A) ClusterRoleBinding cluster-admin.",
        "B) Role e RoleBinding com ações e escopo limitados.",
        "C) Pod em modo privilegiado.",
        "D) Token compartilhado por todos.",
        "E) Desativar autenticação."
      ],
      "answer": "B",
      "explanation": "Role e RoleBinding podem limitar permissões ao namespace e aos recursos/verbos definidos.",
      "sources": [
        [
          "Kubernetes — Security Checklist",
          "https://kubernetes.io/docs/concepts/security/security-checklist/"
        ],
        [
          "NIST SP 800-190 — Application Container Security",
          "https://csrc.nist.gov/pubs/sp/800/190/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/4b.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4b.3": {
      "id": "4b.3",
      "titulo": "NetworkPolicy, OpenShift, SCC e ameaças de contêiner",
      "title": "Uma parede lógica não é um firewall automático",
      "angle": "Trânsito entre cargas",
      "subitens": "4.6; 4.9",
      "paragraphs": [
        "Dois serviços vivem em namespaces distintos. Um deles trata dados sensíveis; o outro pertence a um ambiente de testes. A equipe presume que a comunicação entre eles está bloqueada. Em Kubernetes, essa conclusão depende das políticas de rede e do plugin de rede que as implementa.",
        "NetworkPolicy seleciona pods por rótulos e define tráfego permitido de entrada e saída, conforme regras. Sem isolamento aplicável, o tráfego pode ser permitido por padrão. Políticas são aditivas e, quando há isolamento nos dois lados, a comunicação precisa ser permitida pela origem e pelo destino. O suporte efetivo depende da implementação CNI. Elas não substituem autenticação de serviços ou autorização de aplicação.",
        "Red Hat OpenShift oferece Security Context Constraints, SCC, para governar condições de execução de pods, incluindo privilégios, usuários, volumes e capacidades conforme configuração. SCC não é política de rede. Kubernetes também possui mecanismos próprios para contexto e padrões de segurança de pods.",
        "A defesa combina restrições de execução, separação de identidades e redes, redução de comunicação lateral e observação. Políticas default deny podem restringir fluxos não autorizados, mas devem preservar dependências necessárias, como resolução de nomes segundo arquitetura. Teste comunicações autorizadas e proibidas; uma regra escrita sem implementação funcional não garante isolamento.",
        "Se uma carga é comprometida, essas barreiras reduzem alcance. Não asseguram que todos os fluxos permitidos sejam legítimos."
      ],
      "visual": [
        [
          "Mecanismo",
          "Escopo"
        ],
        [
          "Namespace",
          "Agrupamento e escopo"
        ],
        [
          "NetworkPolicy",
          "Fluxo entre cargas"
        ],
        [
          "SCC",
          "Condições de execução"
        ],
        [
          "Autorização",
          "Acesso ao recurso"
        ]
      ],
      "question": "Qual mecanismo controla principalmente comunicações permitidas entre pods?",
      "choices": [
        "A) SCC.",
        "B) Secret.",
        "C) NetworkPolicy, com implementação compatível.",
        "D) ConfigMap.",
        "E) Image tag."
      ],
      "answer": "C",
      "explanation": "NetworkPolicy define regras de rede; a execução depende do plugin de rede.",
      "sources": [
        [
          "Kubernetes — Network Policies",
          "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
        ],
        [
          "Kubernetes — Security Checklist",
          "https://kubernetes.io/docs/concepts/security/security-checklist/"
        ],
        [
          "Red Hat OpenShift — Security and compliance",
          "https://docs.redhat.com/en/documentation/openshift_container_platform/4.22/html/security_and_compliance/index"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/4b.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4c.1": {
      "id": "4c.1",
      "titulo": "CI/CD: identidade, credenciais e integridade de artefatos",
      "title": "Do commit ao artefato confiável",
      "angle": "Cadeia de suprimentos",
      "subitens": "4.10",
      "paragraphs": [
        "Um pipeline compila a aplicação e envia uma imagem para o registry. Ele recebe token com acesso amplo ao código, credenciais de produção e permissão de publicação. Se uma etapa de terceiro for comprometida, essa combinação amplia o impacto.",
        "Integração e entrega contínuas automatizam construção, testes, empacotamento e distribuição. Cada execução deve usar identidade e permissões mínimas. Credenciais federadas de curta duração, quando suportadas, reduzem a necessidade de segredos persistentes. Proteja parâmetros e ambientes; não entregue segredos de produção a builds originados de código não confiável.",
        "A integridade do artefato exige identificar versão de origem, dependências, ambiente de build e resultado. Proveniência e atestados descrevem informações verificáveis sobre como o artefato foi produzido; assinatura protege autenticidade e integridade conforme política. SBOM lista componentes e auxilia análise de dependências, não constitui prova de produção segura.",
        "Controle ações e ferramentas de terceiros, dependências e runners. Separe permissões de leitura, escrita no registry e deploy. Exija revisão de alterações no próprio workflow. A política de promoção deve garantir que o artefato testado seja o mesmo implantado, evitando reconstruções não rastreáveis.",
        "Em uma auditoria, relacione commit, execução, digest, verificações e destino. Se o pipeline apenas informa sucesso mas não permite rastrear o artefato, falta uma evidência relevante."
      ],
      "visual": [
        [
          "Etapa",
          "Proteção"
        ],
        [
          "Origem",
          "Revisão e referência"
        ],
        [
          "Build",
          "Identidade e dependências"
        ],
        [
          "Artefato",
          "Digest e proveniência"
        ],
        [
          "Promoção",
          "Verificação e autorização"
        ]
      ],
      "question": "Qual evidência liga melhor o artefato implantado à execução analisada?",
      "choices": [
        "A) Seu nome amigável.",
        "B) Data aproximada.",
        "C) Relato informal.",
        "D) Digest verificado e proveniência associada ao commit/build.",
        "E) Quantidade de arquivos."
      ],
      "answer": "D",
      "explanation": "Identificadores de conteúdo e proveniência permitem verificar a cadeia de produção.",
      "sources": [
        [
          "GitHub — Securing builds",
          "https://docs.github.com/en/code-security/tutorials/implement-supply-chain-best-practices/securing-builds"
        ],
        [
          "NIST SP 800-218 — SSDF, versão 1.1",
          "https://csrc.nist.gov/pubs/sp/800/218/final"
        ],
        [
          "NIST SP 800-190 — Application Container Security",
          "https://csrc.nist.gov/pubs/sp/800/190/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4c.1-v2.txt",
      "pdf": "acervo/revisao/pdf/4c.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "4c.2": {
      "id": "4c.2",
      "titulo": "Build, admissão, deploy, telemetria e runtime",
      "title": "Construir, admitir e observar",
      "angle": "Controle em três momentos",
      "subitens": "4.10; 4.11",
      "paragraphs": [
        "Uma imagem aprovada no build é implantada em um cluster. Mais tarde surge comportamento inesperado de um processo. Isso demonstra que segurança em execução é uma dimensão diferente da análise anterior.",
        "No build, aplique revisão, análise de dependências, verificação de imagem, integridade e proveniência. Na admissão, políticas podem verificar origem, assinaturas, contexto de segurança, configuração e restrições antes de permitir objetos. A admissão complementa controles do repositório: uma imagem pode ser legítima e ainda solicitar privilégios inadequados.",
        "Durante a execução, telemetria de processos, chamadas de sistema, conexões, eventos do orquestrador e alterações ajuda a identificar anomalias conforme ferramentas disponíveis. Uma política de runtime pode alertar ou bloquear determinados comportamentos, segundo desenho e autoridade. Não confunda ausência de alerta com ausência de ataque. Defina integração com investigação e resposta.",
        "Em uma ocorrência fictícia, uma carga inicia comunicação não esperada. Preserve evidências, valide contexto, aplique isolamento proporcional e investigue imagens, identidade e configuração. O reparo deve ser reproduzível no artefato e no processo de implantação; não altere apenas um contêiner temporário e declare o problema encerrado.",
        "Monitore também host e orquestrador: falhas nessas camadas afetam várias cargas. A cadeia de segurança liga prevenção no código, controle na implantação e capacidade de observar o comportamento real."
      ],
      "visual": [
        [
          "Momento",
          "Pergunta"
        ],
        [
          "Build",
          "Artefato foi produzido com controle?"
        ],
        [
          "Admissão",
          "Objeto atende à política?"
        ],
        [
          "Runtime",
          "Comportamento é esperado?"
        ],
        [
          "Resposta",
          "Causa foi tratada?"
        ]
      ],
      "question": "Qual função é mais diretamente relacionada à segurança em tempo de execução?",
      "choices": [
        "A) Escrever uma política no papel.",
        "B) Guardar apenas a versão do código.",
        "C) Compilar a aplicação.",
        "D) Verificar somente assinatura na entrada.",
        "E) Monitorar e tratar comportamento anômalo das cargas em execução."
      ],
      "answer": "E",
      "explanation": "Runtime observa a execução real, além da análise feita antes do deploy.",
      "sources": [
        [
          "Kubernetes — Security Checklist",
          "https://kubernetes.io/docs/concepts/security/security-checklist/"
        ],
        [
          "NIST SP 800-190 — Application Container Security",
          "https://csrc.nist.gov/pubs/sp/800/190/final"
        ],
        [
          "GitHub — Securing builds",
          "https://docs.github.com/en/code-security/tutorials/implement-supply-chain-best-practices/securing-builds"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/4c.2-v2.txt",
      "pdf": "acervo/revisao/pdf/4c.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5a.1": {
      "id": "5a.1",
      "titulo": "Segmentação, firewalls, proxy e controle de rede",
      "title": "Autorizar o caminho sem abrir o prédio inteiro",
      "angle": "Mapa de circulação",
      "subitens": "5.1; 5.2",
      "paragraphs": [
        "Um serviço de relatórios precisa consultar a base de leitura, mas não precisa acessar os servidores de administração. Segmentação separa ambientes e fluxos para limitar alcance e aplicar políticas. Exemplos são zonas de rede, sub-redes, VLANs e controles de tráfego entre segmentos. Uma divisão lógica sem regras adequadas pode não produzir isolamento efetivo.",
        "Firewalls aplicam políticas baseadas em características do tráfego. Filtros sem estado avaliam pacotes segundo regras; firewalls stateful acompanham informações de conexões e podem decidir com base no estado. Mecanismos de camada de aplicação inspecionam protocolos conforme capacidade. Um proxy intermediário pode aplicar políticas, autenticação e registro de acessos; proxy reverso recebe solicitações em nome de serviços, e proxy direto atua em nome dos clientes.",
        "Controle de acesso à rede pode avaliar identidade, autorização de dispositivo e conformidade antes de permitir conectividade, conforme arquitetura. Conectividade permitida não substitui a autorização do serviço. Uma regra de rede que permite o tráfego para uma API não concede direito de consultar todos os registros.",
        "Defina fluxos necessários por origem, destino, serviço e finalidade. Prefira restrição adequada, teste dependências e monitore alterações. Regras amplas e antigas devem ter responsáveis e revisão. Um desenho que encaminha todo tráfego por uma única dependência crítica também precisa considerar disponibilidade.",
        "Uma segmentação eficaz reduz movimentos laterais e exposição, mas não elimina a necessidade de detectar e responder a abusos nos caminhos legítimos."
      ],
      "visual": [
        [
          "Controle",
          "Decisão"
        ],
        [
          "Segmentação",
          "Separar zonas"
        ],
        [
          "Firewall",
          "Permitir ou bloquear tráfego"
        ],
        [
          "Proxy",
          "Intermediar aplicação"
        ],
        [
          "NAC",
          "Controlar conectividade"
        ]
      ],
      "question": "Qual característica distingue um firewall stateful de um filtro sem estado?",
      "choices": [
        "A) Considera o estado de conexões conforme a política.",
        "B) Dispensa regras.",
        "C) Não analisa tráfego.",
        "D) Autoriza objetos de negócio automaticamente.",
        "E) Sempre substitui proxy."
      ],
      "answer": "A",
      "explanation": "A inspeção stateful considera informações sobre o estado do fluxo, além de atributos de pacotes.",
      "sources": [
        [
          "NIST SP 800-41 Rev. 1 — Firewalls",
          "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
        ],
        [
          "NIST SP 800-207 — Zero Trust Architecture",
          "https://csrc.nist.gov/pubs/sp/800/207/final"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5a.1-v2.txt",
      "pdf": "acervo/revisao/pdf/5a.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5a.2": {
      "id": "5a.2",
      "titulo": "IDS, IPS e monitoramento de tráfego",
      "title": "Alerta e bloqueio são decisões diferentes",
      "angle": "Triagem de sensores",
      "subitens": "5.3",
      "paragraphs": [
        "Um sensor observa tráfego entre duas zonas críticas e gera alerta sobre um padrão suspeito. Ele está configurado para apenas monitorar. Outro componente encontra uma condição semelhante e bloqueia o fluxo. Essa diferença ajuda a distinguir IDS e IPS.",
        "Intrusion Detection System identifica atividades suspeitas e gera evidências ou alertas. Intrusion Prevention System incorpora mecanismos capazes de prevenir ou interromper determinadas atividades conforme política. Um IPS costuma estar em posição que permita intervir no tráfego, mas o desenho depende da tecnologia. Sistemas podem observar rede, hosts ou outros contextos. Assinaturas identificam padrões conhecidos; detecção por anomalia procura desvios do comportamento esperado. Ambos podem produzir falsos positivos e falsos negativos.",
        "Em tráfego cifrado, a visibilidade de conteúdo pode ser limitada sem mecanismos autorizados de inspeção ou telemetria complementar. Metadados de fluxo, registros de endpoints, identidade e aplicações ajudam a compreender o contexto. O NDR tratado anteriormente amplia análise de comportamento de rede; não confunda categoria de mercado com uma capacidade idêntica em toda solução.",
        "Em serviço crítico, bloqueio indevido também causa impacto. Teste regras, estabeleça processo de ajuste, autoridade e critérios de escalonamento. Registre o que o sensor consegue observar, sua posição, fontes de tempo e casos não cobertos.",
        "Trate alerta como hipótese a investigar. Se a política permite bloqueio automático, acompanhe seus efeitos e tenha procedimento seguro de reversão."
      ],
      "visual": [
        [
          "Capacidade",
          "Ação"
        ],
        [
          "IDS",
          "Detectar e alertar"
        ],
        [
          "IPS",
          "Prevenir ou interromper conforme política"
        ],
        [
          "Assinatura",
          "Padrão conhecido"
        ],
        [
          "Anomalia",
          "Desvio de referência"
        ]
      ],
      "question": "Qual sistema tem como diferencial a capacidade de intervir automaticamente no tráfego conforme política?",
      "choices": [
        "A) Inventário.",
        "B) IPS.",
        "C) BIA.",
        "D) KMS.",
        "E) Sistema de backup."
      ],
      "answer": "B",
      "explanation": "IPS adiciona prevenção/intervenção; IDS se concentra em detecção.",
      "sources": [
        [
          "NIST SP 800-94 — IDPS (fundamentos; publicação de 2007)",
          "https://csrc.nist.gov/pubs/sp/800/94/final"
        ],
        [
          "NIST SP 800-61 Rev. 3 (2025) — Incident Response Recommendations",
          "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
        ],
        [
          "NIST SP 800-41 Rev. 1 — Firewalls",
          "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5a.2-v2.txt",
      "pdf": "acervo/revisao/pdf/5a.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5a.3": {
      "id": "5a.3",
      "titulo": "Zero Trust: contexto, política e confiança explícita",
      "title": "A rede interna não dá passe livre",
      "angle": "Decisão por sessão",
      "subitens": "5.7",
      "paragraphs": [
        "Um colaborador está conectado à rede corporativa. Isso não significa que todas as suas solicitações devam ser confiáveis. Zero Trust parte da ausência de confiança implícita baseada apenas em localização física ou de rede.",
        "O NIST SP 800-207 descreve princípios e componentes para proteger recursos. A decisão de acesso considera identidade, dispositivo, recurso, contexto, política e informações disponíveis de risco. O motor de políticas decide, o administrador de políticas coordena a execução dessa decisão e o ponto de aplicação de política permite, monitora ou encerra acesso conforme arquitetura. As funções podem estar distribuídas em diferentes produtos.",
        "Acesso é concedido conforme necessidade, preferencialmente com escopo e duração limitados. Reavaliação pode ocorrer durante a sessão ou em novas solicitações, conforme sinais e capacidade. Se o dispositivo deixa de atender às condições ou surge evidência relevante, a política pode restringir ou revogar o acesso.",
        "Segmentação e microsegmentação reduzem alcance, mas não são sozinhas Zero Trust. A identidade de aplicações e serviços também precisa ser considerada; uma identidade válida não deve conseguir usar qualquer recurso. Evite interpretar confiança zero como bloquear todo acesso ou exigir nova senha para cada pacote. A ideia é verificar explicitamente e controlar risco.",
        "Uma avaliação observa fontes de identidade, política, pontos de aplicação, telemetria e revogação. A compra de uma ferramenta rotulada Zero Trust não comprova a arquitetura."
      ],
      "visual": [
        [
          "Função",
          "Papel"
        ],
        [
          "Policy engine",
          "Decide"
        ],
        [
          "Policy administrator",
          "Coordena decisão"
        ],
        [
          "Policy enforcement point",
          "Aplica acesso"
        ],
        [
          "Telemetria",
          "Apoia avaliação"
        ]
      ],
      "question": "Qual princípio é coerente com Zero Trust?",
      "choices": [
        "A) Confiar automaticamente em IP interno.",
        "B) Liberar acesso permanente após login.",
        "C) Avaliar explicitamente identidade, recurso e contexto.",
        "D) Eliminar autenticação de workloads.",
        "E) Impedir toda comunicação."
      ],
      "answer": "C",
      "explanation": "Zero Trust não concede confiança implícita com base apenas em localização.",
      "sources": [
        [
          "NIST SP 800-207 — Zero Trust Architecture",
          "https://csrc.nist.gov/pubs/sp/800/207/final"
        ],
        [
          "Microsoft Entra — Conditional Access",
          "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview"
        ],
        [
          "NIST SP 800-63-4 — Digital Identity Guidelines",
          "https://pages.nist.gov/800-63-4/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5a.3-v2.txt",
      "pdf": "acervo/revisao/pdf/5a.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5b.1": {
      "id": "5b.1",
      "titulo": "Autenticação, autorização, MFA e ciclo de contas",
      "title": "Entrar no sistema não é poder fazer tudo",
      "angle": "Ciclo de identidade",
      "subitens": "5.4; 5.5",
      "paragraphs": [
        "Uma funcionária muda de setor de atendimento para auditoria. Sua identidade permanece a mesma, mas os direitos necessários mudam. Se a organização apenas adiciona permissões novas, privilégios antigos se acumulam.",
        "Identificação apresenta uma identidade alegada. Autenticação verifica a identidade ou o controle de autenticadores conforme o mecanismo. Autorização decide quais recursos e operações são permitidos. Auditoria registra eventos relevantes para responsabilização. MFA combina fatores distintos; por exemplo posse de autenticador e conhecimento, conforme o desenho. Dois segredos memorizados não são por si só dois fatores diferentes.",
        "O ciclo joiner, mover, leaver contempla ingresso, mudança e desligamento. Conceda acesso com aprovação e escopo, revise direitos após mudanças e revogue credenciais e sessões quando necessário. Contas de serviço e identidades de automação precisam de proprietários e ciclo próprio. Evite compartilhar identidades administrativas; privilegie rastreabilidade e segregação.",
        "RBAC organiza direitos com base em papéis; atributos e políticas contextuais podem complementar decisões. Segregação de funções impede que uma identidade acumule ações incompatíveis, como solicitar e aprovar a mesma operação, conforme regras institucionais. Menor privilégio evita direitos desnecessários.",
        "Avalie acessos efetivos, inclusive grupos indiretos, permissões herdadas e tokens existentes. O cadastro correto de um usuário não demonstra que todas as permissões antigas desapareceram. Registre concessões, alterações e revogações com evidências e tratamento de exceções."
      ],
      "visual": [
        [
          "Etapa",
          "Pergunta"
        ],
        [
          "Autenticação",
          "Quem solicita?"
        ],
        [
          "Autorização",
          "O que pode fazer?"
        ],
        [
          "Mudança",
          "Quais direitos remover?"
        ],
        [
          "Desligamento",
          "Quais acessos revogar?"
        ]
      ],
      "question": "Uma funcionária muda de área. Qual procedimento reduz acúmulo de direitos?",
      "choices": [
        "A) Manter todos os acessos antigos.",
        "B) Criar nova senha apenas.",
        "C) Adicionar grupo administrador.",
        "D) Rever permissões e remover as que deixaram de ser necessárias.",
        "E) Desativar logs."
      ],
      "answer": "D",
      "explanation": "A mudança de função exige reavaliação dos direitos existentes e dos novos.",
      "sources": [
        [
          "NIST SP 800-63-4 — Digital Identity Guidelines",
          "https://pages.nist.gov/800-63-4/"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5b.1-v2.txt",
      "pdf": "acervo/revisao/pdf/5b.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5b.2": {
      "id": "5b.2",
      "titulo": "Active Directory: domínios, controladores e políticas",
      "title": "O centro de identidade do domínio",
      "angle": "Desenho de diretório",
      "subitens": "5.6",
      "paragraphs": [
        "Uma estação Windows de uma organização integra um domínio. O usuário autentica-se com identidade administrada centralmente e recebe políticas de configuração. Active Directory Domain Services, AD DS, é um serviço de diretório que organiza objetos, como usuários, computadores e grupos, e fornece funções de autenticação e administração.",
        "Domínio é uma unidade de organização e administração do diretório. Floresta reúne um ou mais domínios e constitui importante fronteira de segurança da arquitetura AD DS. Controladores de domínio mantêm o diretório e participam da autenticação e replicação. DNS tem papel importante na localização de serviços; Kerberos é um mecanismo central de autenticação em domínios AD, coexistindo conforme configuração com outros protocolos.",
        "Unidades organizacionais permitem organizar objetos, delegar administração e aplicar Group Policy Objects. GPOs podem definir configurações de segurança conforme escopo, herança e processamento; não confundem uma OU com fronteira completa de segurança. Grupos ajudam a atribuir permissões a recursos, mas vínculos e associações indiretas precisam ser avaliados.",
        "Controladores de domínio são ativos críticos: comprometimento pode afetar muitas identidades e relações de confiança. Mantenha separação administrativa, hardening, replicação saudável, recuperação testada e auditoria. Uma política criada mas não aplicada ao objeto desejado não produz o controle esperado.",
        "Ao investigar, identifique domínio, grupo, OU e GPO aplicável, sem assumir que o nome do grupo descreve todos os direitos efetivos."
      ],
      "visual": [
        [
          "Elemento",
          "Função"
        ],
        [
          "Domínio",
          "Organização e administração"
        ],
        [
          "Floresta",
          "Estrutura e fronteira relevante"
        ],
        [
          "Controlador",
          "Diretório e autenticação"
        ],
        [
          "GPO",
          "Configuração por política"
        ]
      ],
      "question": "Qual elemento do AD DS mantém o diretório e participa de autenticação e replicação?",
      "choices": [
        "A) Proxy web.",
        "B) ServiceAccount Kubernetes.",
        "C) KMS.",
        "D) Registry.",
        "E) Controlador de domínio."
      ],
      "answer": "E",
      "explanation": "Os controladores prestam serviços essenciais do diretório e do domínio.",
      "sources": [
        [
          "Microsoft — Securing Active Directory",
          "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory"
        ],
        [
          "Microsoft — Securing domain controllers",
          "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5b.2-v2.txt",
      "pdf": "acervo/revisao/pdf/5b.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5b.3": {
      "id": "5b.3",
      "titulo": "Privilégios, segregação, logs e sinais de comprometimento",
      "title": "O grupo que herdou poder demais",
      "angle": "Rastreamento de privilégio",
      "subitens": "5.5; 5.12; 5.13",
      "paragraphs": [
        "Uma conta aparentemente comum pertence a um grupo que, por associação indireta, recebe permissão administrativa. O inventário de contas privilegiadas baseado apenas no nome ou em um grupo conhecido não captura todo o risco.",
        "Mapeie permissões efetivas, grupos aninhados, delegações, direitos de acesso, relacionamentos de serviço e contas com funções sensíveis. Privilégio pode surgir por caminho indireto, não apenas por participação explícita em grupo administrador. Separe contas de trabalho rotineiro e administração, limite delegações e monitore mudanças relevantes. A estratégia de acesso privilegiado deve proteger credenciais e dispositivos utilizados para tarefas críticas.",
        "Registros de autenticação, alterações de grupos e permissões, uso administrativo e criação de contas ajudam a detectar desvios. Correlacione origem, identidade, alvo, período e contexto. Uma autenticação fora do padrão é sinal para investigação; não prova comprometimento. Comunicação inesperada de uma conta de serviço, alterações sem mudança autorizada ou privilégios recém-concedidos são exemplos de hipóteses a avaliar.",
        "Garanta integridade, centralização e retenção conforme política. Evite que o mesmo agente com poder de alterar recursos consiga impedir toda auditoria sem registro independente. A proteção de endpoints e credenciais contribui para reduzir exposição.",
        "Uma revisão eficaz verifica se acessos perigosos foram removidos e se as contas que deveriam permanecer autorizadas continuam operando."
      ],
      "visual": [
        [
          "Evidência",
          "Investigação"
        ],
        [
          "Grupo aninhado",
          "Direitos efetivos"
        ],
        [
          "Alteração de privilégio",
          "Mudança autorizada?"
        ],
        [
          "Login incomum",
          "Contexto e sinais"
        ],
        [
          "Log protegido",
          "Rastreabilidade"
        ]
      ],
      "question": "Qual abordagem detecta melhor privilégios indiretos?",
      "choices": [
        "A) Análise de direitos efetivos e grupos aninhados.",
        "B) Verificar só nomes de usuários.",
        "C) Desativar auditoria.",
        "D) Dar administração a todos.",
        "E) Conferir apenas data de criação."
      ],
      "answer": "A",
      "explanation": "Permissões efetivas podem resultar de associações, heranças e delegações.",
      "sources": [
        [
          "Microsoft — Securing Active Directory",
          "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ],
        [
          "NIST SP 800-63-4 — Digital Identity Guidelines",
          "https://pages.nist.gov/800-63-4/"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5b.3-v2.txt",
      "pdf": "acervo/revisao/pdf/5b.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5b.4": {
      "id": "5b.4",
      "titulo": "Hardening e proteção do Active Directory",
      "title": "Proteger o controlador é proteger o domínio",
      "angle": "Checklist defensivo",
      "subitens": "5.6",
      "paragraphs": [
        "Em um ambiente AD DS, o controlador de domínio concentra funções essenciais para identidade. Não deve ser administrado como uma estação comum de trabalho, usada para navegação, correio e tarefas variadas.",
        "Hardening começa por reduzir serviços e software desnecessários, proteger acesso administrativo e aplicar baselines e correções compatíveis. Restrinja quem pode administrar, utilize estações e contas adequadas às tarefas privilegiadas e minimize exposições de rede. Proteja os segredos e mecanismos de autenticação; revise protocolos e configurações legadas conforme suporte e impacto. Planeje mudanças em vez de desativar componentes essenciais sem teste.",
        "A detecção deve observar alterações inesperadas em grupos e objetos críticos, políticas, tentativas de autenticação, eventos de replicação e outras atividades relevantes. Um sinal isolado não prova ataque. A investigação autorizada correlaciona registros de controladores, endpoints e mudanças administrativas, preservando evidências.",
        "Mitigação pode exigir revogação de acessos, contenção, recuperação de componentes confiáveis e revisão de credenciais e relações de confiança conforme plano. Recuperar o diretório é tarefa sensível: valide integridade e dependências antes de retomar operações. Testes de recuperação e cópias protegidas são essenciais.",
        "Use políticas de segurança com escopo e verificação de aplicação. Um controlador protegido por firewall mas administrado por credenciais expostas continua vulnerável. A proteção do domínio combina controles de identidade, configuração, rede, detecção e recuperação."
      ],
      "visual": [
        [
          "Prioridade",
          "Medida"
        ],
        [
          "Superfície",
          "Serviços mínimos"
        ],
        [
          "Administração",
          "Contas e estações apropriadas"
        ],
        [
          "Detecção",
          "Eventos críticos"
        ],
        [
          "Resiliência",
          "Recuperação planejada"
        ]
      ],
      "question": "Qual medida reduz risco de comprometimento de controladores de domínio?",
      "choices": [
        "A) Usá-los como estações de navegação.",
        "B) Restringir administração, endurecer configuração e monitorar alterações críticas.",
        "C) Dar direitos de domínio a todos os usuários.",
        "D) Desativar auditoria.",
        "E) Abrir acesso administrativo sem restrição."
      ],
      "answer": "B",
      "explanation": "Controladores exigem proteção diferenciada devido à criticidade do diretório.",
      "sources": [
        [
          "Microsoft — Securing domain controllers",
          "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack"
        ],
        [
          "Microsoft — Securing Active Directory",
          "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5b.4-v2.txt",
      "pdf": "acervo/revisao/pdf/5b.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5c.1": {
      "id": "5c.1",
      "titulo": "Hardening Windows Server e Windows 11",
      "title": "Windows seguro é configuração verificável",
      "angle": "Revisão de baseline",
      "subitens": "5.8; 5.9; 5.10; 5.13",
      "paragraphs": [
        "Uma estação Windows 11 usada para análise de risco e um Windows Server de aplicações possuem necessidades diferentes. Ambos precisam de configuração segura, mas não necessariamente da mesma política. Uma baseline é conjunto de configurações de referência aprovado para função, versão e contexto.",
        "Em Windows, políticas podem controlar acesso, privilégios locais, firewall, auditoria, proteção de credenciais, recursos de execução, atualizações e proteção de dados. Recursos como BitLocker e mecanismos de proteção de credenciais podem exigir hardware, edição e configuração compatíveis. Antimalware e EDR complementam prevenção e visibilidade. Nenhum recurso deve ser considerado ativo apenas por estar disponível no produto.",
        "Windows Server deve ter serviços e funções estritamente necessários, administração protegida e configuração adequada a sua exposição. Em estações, limite administração local, proteja credenciais, atualize e controle aplicativos e dados. Aplique políticas por meio de mecanismos de gestão suportados, valide escopo e documente exceções.",
        "Uma mudança de baseline pode quebrar um serviço legado. Teste em ambiente representativo, avalie dependências e planeje correção ou exceção com prazo. Não adote desativação indiscriminada de controles para recuperar compatibilidade.",
        "Na auditoria, compare configuração efetiva com referência, verifique divergências e teste mecanismos críticos. Uma GPO configurada não comprova, por si só, que todos os equipamentos receberam e aplicaram a configuração."
      ],
      "visual": [
        [
          "Alvo",
          "Exemplo"
        ],
        [
          "Servidor",
          "Funções mínimas e gestão remota segura"
        ],
        [
          "Estação",
          "Privilégios locais reduzidos"
        ],
        [
          "Dados",
          "Cifragem conforme política"
        ],
        [
          "Auditoria",
          "Estado efetivo e divergências"
        ]
      ],
      "question": "Como verificar aderência a uma baseline Windows?",
      "choices": [
        "A) Verificar exclusivamente que a política existe.",
        "B) Contar computadores cadastrados.",
        "C) Comparar a configuração efetiva e testar controles pertinentes.",
        "D) Aplicar tudo sem considerar versão.",
        "E) Desativar os logs."
      ],
      "answer": "C",
      "explanation": "A avaliação exige evidência do estado aplicado, não apenas intenção.",
      "sources": [
        [
          "Microsoft — Windows Security Baselines",
          "https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ],
        [
          "Microsoft Learn — Endpoint Detection and Response (implementação)",
          "https://learn.microsoft.com/en-us/defender-endpoint/overview-endpoint-detection-response"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5c.1-v2.txt",
      "pdf": "acervo/revisao/pdf/5c.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5c.2": {
      "id": "5c.2",
      "titulo": "Hardening RHEL: SELinux, firewalld e permissões",
      "title": "Permissão de arquivo não encerra a análise",
      "angle": "Decisão em camadas",
      "subitens": "5.8; 5.10",
      "paragraphs": [
        "Uma aplicação em Red Hat Enterprise Linux tenta abrir um arquivo que parece possuir permissões Unix suficientes. Ainda assim, o acesso pode ser negado por SELinux. O sistema combina mecanismos que controlam aspectos distintos da execução.",
        "Permissões discricionárias do Linux atribuem direitos de leitura, escrita e execução conforme usuário, grupo e outros. SELinux implementa controle de acesso obrigatório baseado em políticas e contextos, podendo restringir um processo mesmo quando as permissões tradicionais permitem. Em modo enforcing, aplica decisões; permissive registra violações sem impor a mesma negação; disabled desativa o mecanismo. Desabilitá-lo por conveniência reduz uma camada de proteção.",
        "Firewalld fornece gestão de firewall com zonas, serviços e regras conforme arquitetura. Ele controla tráfego, não substitui permissões de arquivo ou autorização de aplicação. Serviços desnecessários devem ser removidos ou desativados conforme a função. Proteja acesso remoto, privilégios administrativos, atualizações, registros e arquivos sensíveis. Sudo permite delegação controlada e rastreabilidade, mas regras amplas exigem revisão.",
        "Uma negativa de SELinux pode indicar contexto ou regra inadequados, ou comportamento não permitido. Investigue registros, política e finalidade antes de corrigir. Não libere tudo apenas para fazer o serviço subir. Avaliações de compliance podem comparar estado do sistema a perfis escolhidos e detectar desvios.",
        "Teste a operação legítima e a restrição indevida em ambiente autorizado. Hardening é redução controlada da superfície, mantendo função e evidências."
      ],
      "visual": [
        [
          "Mecanismo",
          "Escopo"
        ],
        [
          "DAC Unix",
          "Permissões por identidade"
        ],
        [
          "SELinux",
          "Política obrigatória/contexto"
        ],
        [
          "Firewalld",
          "Tráfego de rede"
        ],
        [
          "Sudo",
          "Delegação administrativa"
        ]
      ],
      "question": "Qual afirmação é correta sobre SELinux enforcing?",
      "choices": [
        "A) Só registra eventos sem aplicar políticas.",
        "B) Substitui totalmente firewall.",
        "C) Concede todos os arquivos ao usuário root.",
        "D) Pode negar acesso permitido por permissões Unix tradicionais.",
        "E) É um serviço de backup."
      ],
      "answer": "D",
      "explanation": "O controle obrigatório complementa as decisões discricionárias.",
      "sources": [
        [
          "Red Hat Enterprise Linux 9 — Security hardening",
          "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/security_hardening/index"
        ],
        [
          "NIST SP 800-53 Rev. 5 — controles de segurança e privacidade",
          "https://csrc.nist.gov/pubs/sp/800/53/r5/final"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5c.2-v2.txt",
      "pdf": "acervo/revisao/pdf/5c.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "5c.3": {
      "id": "5c.3",
      "titulo": "Patches, baselines, endpoints, auditoria e proteção de dados",
      "title": "Patches, endpoints e dados no mesmo plano",
      "angle": "Ciclo operacional",
      "subitens": "5.11; 5.12; 5.13",
      "paragraphs": [
        "Uma atualização de segurança está disponível para servidores e estações. A equipe aplica primeiro aos sistemas de teste, mas um grupo de endpoints remotos continua sem receber correções. O relatório diz que noventa e cinco por cento dos dispositivos gerenciados estão atualizados. A palavra gerenciados importa.",
        "Gestão de correções envolve descoberta, priorização por risco, testes, implantação, verificação e tratamento de exceções. Uma atualização instalada pode exigir reinício ou mudança de configuração para surtir efeito. Verifique versão efetiva e funcionamento. Se a correção não puder ser aplicada imediatamente, delimite controle compensatório, prazo, responsável e risco residual.",
        "Baselines complementam patches: software atualizado pode manter configuração insegura. Endpoints devem ter proteção de credenciais e dados, autenticação, privilégios mínimos, monitoramento e capacidade de resposta. EDR observa atividade de endpoint conforme cobertura e configurações, mas não substitui gestão de atualizações nem backup.",
        "Registros de acesso e administração precisam ser protegidos e correlacionados. Controle dispositivos fora da cobertura, criptografia de armazenamento conforme política, restrição de mídia e mecanismos de prevenção de perda de dados conforme classificação e risco. Gestão de dados não se reduz a instalar uma solução DLP.",
        "Avalie indicadores com população completa, criticidade e prazo. Em situação de exceção, confirme que controles temporários continuam efetivos. O encerramento é baseado em correção comprovada, não apenas em comando enviado ao equipamento."
      ],
      "visual": [
        [
          "Dimensão",
          "Evidência"
        ],
        [
          "Patch",
          "Versão ativa"
        ],
        [
          "Baseline",
          "Configuração efetiva"
        ],
        [
          "Endpoint",
          "Cobertura e telemetria"
        ],
        [
          "Dados",
          "Controles por classificação"
        ]
      ],
      "question": "Qual ação demonstra melhor que o patch foi efetivado?",
      "choices": [
        "A) Enviar comando de atualização apenas.",
        "B) Abrir chamado.",
        "C) Contabilizar apenas dispositivos online.",
        "D) Registrar licença adquirida.",
        "E) Confirmar versão/configuração ativa e funcionamento após a instalação."
      ],
      "answer": "E",
      "explanation": "A validação confirma que a atualização atingiu o estado esperado.",
      "sources": [
        [
          "NIST SP 800-40 Rev. 4 — Enterprise Patch Management Planning",
          "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
        ],
        [
          "Microsoft — Windows Security Baselines",
          "https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines"
        ],
        [
          "Red Hat Enterprise Linux 9 — Security hardening",
          "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/security_hardening/index"
        ],
        [
          "Microsoft Learn — Endpoint Detection and Response (implementação)",
          "https://learn.microsoft.com/en-us/defender-endpoint/overview-endpoint-detection-response"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/5c.3-v2.txt",
      "pdf": "acervo/revisao/pdf/5c.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.1": {
      "id": "G1.1",
      "titulo": "Concordância e haver/fazer impessoais",
      "title": "Havia falhas, existiam falhas",
      "angle": "Correção de relatório",
      "subitens": "Português 5.5",
      "paragraphs": [
        "Leia duas frases: “Havia falhas no sistema” e “Existiam falhas no sistema”. Ambas são corretas, embora os verbos tenham números diferentes. Haver, quando significa existir ou ocorrer, é impessoal: não tem sujeito e permanece na terceira pessoa do singular. Existir possui sujeito, devendo concordar com ele. Falhas é objeto direto de haver nesse uso, mas sujeito de existiam.",
        "A impessoalidade acompanha o verbo auxiliar em locuções: “Pode haver divergências”, e não “Podem haver divergências”. Com existir, a forma plural é adequada: “Podem existir divergências”. Fazer indicando tempo decorrido também é impessoal: “Faz três anos”, “Deve fazer dois meses”. Em “Os técnicos fazem relatórios”, fazer tem sujeito e concorda normalmente.",
        "Concordância verbal procura relação entre verbo e sujeito, mesmo quando este aparece depois do verbo. “Foram identificadas inconsistências” concorda com inconsistências. Já concordância nominal envolve gênero e número entre nomes e termos relacionados. “As planilhas seguem anexas” e “Os relatórios seguem anexos”. A expressão invariável “em anexo” não concorda.",
        "Ao resolver questão, localize a estrutura antes de corrigir por intuição. Observe sentido do verbo, sujeito real, termos interpostos e o que está sendo pedido. Plural próximo do verbo pode enganar. O objetivo é dominar a norma escrita, não dizer que toda variedade linguística cotidiana é errada."
      ],
      "visual": [
        [
          "Construção",
          "Forma padrão"
        ],
        [
          "Haver = existir",
          "Havia erros"
        ],
        [
          "Existir",
          "Existiam erros"
        ],
        [
          "Fazer = tempo decorrido",
          "Faz anos"
        ],
        [
          "Locução com haver impessoal",
          "Pode haver erros"
        ]
      ],
      "question": "Qual frase está de acordo com a norma-padrão?",
      "choices": [
        "A) Haviam três registros inconsistentes.",
        "B) Fazem dois meses que o sistema mudou.",
        "C) Podem haver falhas.",
        "D) As planilhas seguem anexo.",
        "E) Podem existir vulnerabilidades não registradas."
      ],
      "answer": "E",
      "explanation": "Existir possui sujeito plural; haver e fazer nos sentidos impessoais ficam no singular.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.1-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.2": {
      "id": "G1.2",
      "titulo": "Interpretação, gêneros e estrutura textual",
      "title": "A conclusão que o texto não autorizou",
      "angle": "Leitura de texto",
      "subitens": "Português 1; Português 2",
      "paragraphs": [
        "Considere este texto original: “A revisão ampliou a cobertura de registros, mas parte dos equipamentos ainda não envia eventos. Por isso, a equipe considera prematuro afirmar que o monitoramento está completo.” Há uma informação positiva, uma ressalva e uma conclusão. Interpretar consiste em reconstruir o que o texto afirma e como sustenta a afirmação.",
        "Compreensão localiza informações explícitas: a cobertura aumentou e há equipamentos sem eventos. Inferência deriva algo sustentado pelo texto: o aumento não basta para comprovar completude. Não se pode concluir, por exemplo, que todos os equipamentos restantes estejam comprometidos. A interpretação deve respeitar condições, intensidade, tempo e alcance.",
        "Tipos textuais descrevem formas de organização, como narração, descrição, exposição, argumentação e injunção. Gêneros são formas socialmente utilizadas, como relatório, notícia, parecer, manual ou anúncio. Um relatório pode combinar exposição, descrição e argumentação. Não existe obrigatoriamente equivalência entre gênero e tipo.",
        "Observe o propósito comunicativo e o leitor: uma norma prescreve, um relatório informa e avalia, uma crônica pode narrar e refletir. Identifique tese, argumentos e exemplos. Em questão FGV, procure alternativas que exageram (“todos”, “nunca”), confundem exemplo com tese ou introduzem explicação não apresentada. Um texto pode sugerir relações sem declarar causalidade.",
        "Retorne à frase exata antes de decidir. Uma interpretação plausível no mundo real pode não ser autorizada naquele texto."
      ],
      "visual": [
        [
          "Nível",
          "Pergunta"
        ],
        [
          "Explícito",
          "O que se afirma?"
        ],
        [
          "Inferência",
          "O que decorre?"
        ],
        [
          "Extrapolação",
          "O que foi acrescentado?"
        ],
        [
          "Gênero",
          "Qual finalidade social?"
        ]
      ],
      "question": "Segundo o texto inicial, qual inferência é sustentada?",
      "choices": [
        "A) A cobertura aumentou, mas não há base para afirmar monitoramento completo.",
        "B) Todos os equipamentos foram comprometidos.",
        "C) A revisão fracassou integralmente.",
        "D) Nenhum evento chega à equipe.",
        "E) A equipe confirmou que a cobertura é total."
      ],
      "answer": "A",
      "explanation": "A ressalva indica que aumento não implica completude.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "British Council — Reading practice",
          "https://learnenglish.britishcouncil.org/free-resources/reading"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.2-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.3": {
      "id": "G1.3",
      "titulo": "Coesão, conectores e vocabulário",
      "title": "Uma palavra muda o argumento",
      "angle": "Reconstrução de conectores",
      "subitens": "Português 4; Português 4.1; Português 6.1",
      "paragraphs": [
        "Leia: “A equipe reduziu o prazo de correção. Contudo, a exposição permaneceu elevada.” A palavra contudo introduz oposição ou contraste. Substituí-la por portanto faria o texto apresentar a segunda afirmação como conclusão da primeira. As duas frases são gramaticais, mas não transmitem a mesma relação.",
        "Coesão liga partes do texto por referenciação, substituição, repetição funcional e conectores. Coerência diz respeito à construção do sentido global. Um texto pode ter muitas conjunções e ainda apresentar argumento incoerente. Pronomes e expressões retomam elementos anteriores ou antecipam informação. Em “O auditor solicitou o relatório dos analistas; ele estava incompleto”, o pronome ele pode gerar ambiguidade entre auditor e relatório, embora o contexto sugira o segundo. Reescrever de modo explícito melhora precisão.",
        "Conectores de causa: porque, visto que; consequência: por isso, portanto; concessão: embora, ainda que; contraste: mas, contudo. A função depende do contexto. Em “Embora a ferramenta seja útil, é necessária revisão”, concessão admite um fato sem anular a conclusão.",
        "Vocabulário tem sentido contextual. Crédito pode ser recurso financeiro, confiança ou reconhecimento; sinonímia absoluta é rara. Ao substituir palavras, observe intensidade, formalidade e pressupostos. A expressão “pouco provável” não equivale necessariamente a “impossível”.",
        "Uma boa técnica é ler a frase sem o conector e explicar mentalmente a relação entre as ideias antes de escolher uma alternativa."
      ],
      "visual": [
        [
          "Relação",
          "Exemplo"
        ],
        [
          "Oposição",
          "Contudo"
        ],
        [
          "Conclusão",
          "Portanto"
        ],
        [
          "Concessão",
          "Embora"
        ],
        [
          "Causa",
          "Visto que"
        ]
      ],
      "question": "Qual substituição preserva melhor o sentido de “Contudo, a exposição permaneceu elevada”?",
      "choices": [
        "A) Portanto.",
        "B) Entretanto.",
        "C) Logo.",
        "D) Porque.",
        "E) Conforme."
      ],
      "answer": "B",
      "explanation": "Entretanto preserva o contraste, diferentemente dos conectores conclusivos e causais.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.3-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.4": {
      "id": "G1.4",
      "titulo": "Ortografia, classes e verbos",
      "title": "A função muda conforme o uso",
      "angle": "Oficina de palavras",
      "subitens": "Português 3; Português 5.1",
      "paragraphs": [
        "A norma ortográfica disciplina a grafia, enquanto a análise morfossintática procura a função das palavras no enunciado. Uma mesma forma pode pertencer a classes distintas conforme o contexto. Em “O acesso foi seguro”, seguro é adjetivo que caracteriza acesso; em “O seguro foi contratado”, é substantivo.",
        "O substantivo nomeia entidades, conceitos e estados. O adjetivo caracteriza ou restringe; artigos e numerais determinam ou quantificam nomes. Pronomes podem substituir, retomar ou determinar termos. Verbos expressam ações, estados ou processos e flexionam-se conforme a estrutura. Advérbios modificam verbos, adjetivos, outros advérbios ou enunciados. Preposições e conjunções estabelecem relações. Interjeições expressam reações ou atitudes em usos específicos.",
        "A análise precisa considerar contexto: em “A equipe fala baixo”, baixo modifica o verbo, funcionando como advérbio; em “O nível é baixo”, caracteriza o nível. A palavra que pode assumir diferentes funções, inclusive pronome relativo e conjunção.",
        "Em ortografia, consulte o Vocabulário Ortográfico da ABL para grafias duvidosas. Acentuação depende das regras de tonicidade e estrutura; por exemplo, “ideia” perdeu o acento do ditongo aberto em paroxítona segundo o acordo ortográfico, mas “herói”, oxítona, o mantém. Distinguir “por que” de “porque” envolve função: pergunta ou razão/explicação, conforme contexto. “Por quê” ocorre em posições tônicas finais; “porquê” é substantivo."
      ],
      "visual": [
        [
          "Exemplo",
          "Função"
        ],
        [
          "O seguro",
          "Substantivo"
        ],
        [
          "Acesso seguro",
          "Adjetivo"
        ],
        [
          "Fala baixo",
          "Advérbio"
        ],
        [
          "Porquê da falha",
          "Substantivo"
        ]
      ],
      "question": "Em “Os técnicos revisaram cuidadosamente o relatório”, cuidadosamente é:",
      "choices": [
        "A) Substantivo.",
        "B) Pronome.",
        "C) Advérbio.",
        "D) Conjunção.",
        "E) Artigo."
      ],
      "answer": "C",
      "explanation": "Modifica o verbo revisaram, indicando modo.",
      "sources": [
        [
          "ABL — Vocabulário Ortográfico da Língua Portuguesa",
          "https://www.academia.org.br/nossa-lingua/busca-no-vocabul%C3%A1rio"
        ],
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.4-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.5": {
      "id": "G1.5",
      "titulo": "Coordenação, subordinação e pontuação",
      "title": "A vírgula não separa qualquer pausa",
      "angle": "Engenharia do período",
      "subitens": "Português 5.2; Português 5.3; Português 5.4",
      "paragraphs": [
        "“Os analistas que revisaram os acessos emitiram um parecer.” Sem vírgulas, a oração relativa restringe o conjunto: os analistas que fizeram a revisão. “Os analistas, que revisaram os acessos, emitiram um parecer.” Com vírgulas, a oração ganha valor explicativo e apresenta a revisão como característica do conjunto referido. A pontuação pode mudar o sentido, não só o ritmo.",
        "Coordenação liga termos ou orações em relação sintática coordenada, podendo indicar adição, oposição, alternativa, conclusão ou explicação. Subordinação envolve dependência sintática: uma oração pode funcionar como substantivo, adjetivo ou advérbio. “É necessário que o controle funcione” contém uma oração subordinada substantiva subjetiva. “Embora haja falhas, a operação prossegue” apresenta concessão adverbial.",
        "A vírgula separa, entre outros usos, elementos de enumeração, vocativos, apostos explicativos e certas orações deslocadas ou intercaladas. Em regra não separa sujeito e verbo nem verbo e complemento direto. Em “A equipe, após a revisão, atualizou a política”, isola-se a expressão intercalada, não se corta simplesmente a relação sujeito-verbo.",
        "O ponto e vírgula pode organizar unidades com vírgulas internas ou maior autonomia; dois-pontos introduzem explicação, enumeração ou citação, conforme contexto. Não aplique a regra “há pausa, há vírgula”. Primeiro identifique as relações sintáticas e o sentido pretendido."
      ],
      "visual": [
        [
          "Construção",
          "Efeito"
        ],
        [
          "Relativa sem vírgulas",
          "Restrição"
        ],
        [
          "Relativa entre vírgulas",
          "Explicação"
        ],
        [
          "Vocativo",
          "Isolamento"
        ],
        [
          "Sujeito e verbo",
          "Sem separação indevida"
        ]
      ],
      "question": "Qual diferença ocorre ao adicionar vírgulas em “Os usuários que tinham acesso foram notificados”?",
      "choices": [
        "A) Nenhuma.",
        "B) Vira oração coordenada adversativa.",
        "C) O verbo deixa de concordar.",
        "D) A relativa pode passar de restritiva a explicativa.",
        "E) Torna-se pergunta."
      ],
      "answer": "D",
      "explanation": "A pontuação altera a relação da oração relativa com o grupo de usuários.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.5-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.5-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.6": {
      "id": "G1.6",
      "titulo": "Regência, crase e colocação pronominal",
      "title": "O acento grave depende do encaixe",
      "angle": "Correção de frase",
      "subitens": "Português 5.6; Português 5.7; Português 5.8",
      "paragraphs": [
        "“A equipe chegou à conclusão.” O verbo chegar exige preposição a nesse sentido; conclusão admite artigo feminino a. A fusão a mais a é indicada pelo acento grave. Crase não é simplesmente colocar acento antes de toda palavra feminina.",
        "Regência estabelece relação de dependência entre verbo ou nome e complementos. “Obedecer às regras” exige a preposição a; “analisar as regras” não a exige como objeto direto. Um teste útil é trocar o termo feminino por masculino equivalente: se aparece ao, a construção feminina pode apresentar à, observadas as particularidades. “Chegou ao resultado” ajuda a entender “chegou à conclusão”.",
        "Não há crase antes de verbo: “começou a investigar”; tampouco na maioria dos casos antes de palavra masculina. Há contextos específicos, como expressões com “à moda de” subentendida. Expressões como “à medida que” e locuções femininas consagradas exigem atenção. Antes de possessivo feminino singular, pode haver facultatividade conforme a presença do artigo.",
        "Colocação de pronomes átonos: próclise antes do verbo, ênclise depois, mesóclise no interior de forma futura em contextos próprios da norma. Palavra negativa e certos pronomes/conectores atraem próclise: “Não se verificou falha”. No início de frase, a norma formal geralmente evita pronome átono sem atrator. A colocação deve considerar a estrutura e o registro, em vez de regras isoladas."
      ],
      "visual": [
        [
          "Construção",
          "Justificativa"
        ],
        [
          "Obedece às regras",
          "Preposição + artigo"
        ],
        [
          "Analisa as regras",
          "Objeto direto"
        ],
        [
          "Começa a revisar",
          "Antes de verbo"
        ],
        [
          "Não se observou",
          "Negação atrai próclise"
        ]
      ],
      "question": "Qual construção está correta na norma-padrão?",
      "choices": [
        "A) Começou à investigar.",
        "B) Obedeceu as regras, sem preposição.",
        "C) Analisou às regras.",
        "D) Não verificou-se a falha.",
        "E) O servidor obedeceu às orientações."
      ],
      "answer": "E",
      "explanation": "Obedecer rege preposição a; orientações está com artigo plural as, formando às.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.6-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.6-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.7": {
      "id": "G1.7",
      "titulo": "Reescrita e preservação do sentido",
      "title": "Gramatical não basta: o sentido tem de ficar",
      "angle": "Reescrita controlada",
      "subitens": "Português 6; Português 6.1; Português 6.2; Português 6.3; Português 6.4",
      "paragraphs": [
        "Texto original: “Embora a implantação tenha sido adiada, a equipe manteve os controles provisórios.” Uma reescrita possível: “A implantação foi adiada; ainda assim, a equipe manteve os controles provisórios.” A concessão foi preservada. Já “Como a implantação foi adiada, a equipe manteve os controles” acrescenta uma interpretação causal não necessariamente presente.",
        "Questões de reescrita cobram simultaneamente correção gramatical e preservação do sentido, conforme comando. Verifique quem realiza a ação, tempo verbal, negação, modalidade, quantidade, referência e relação lógica. “Os analistas podem acessar os documentos” não equivale a “Os analistas devem acessar os documentos”: possibilidade e obrigação são diferentes.",
        "Voz ativa e passiva podem ser equivalentes quando mantêm participantes e foco informativo pertinente. “A equipe verificou os acessos” e “Os acessos foram verificados pela equipe” apresentam o mesmo evento básico, com diferente organização. Se “pela equipe” for omitido, perde-se uma informação explícita. Transformar oração em substantivo também exige cuidado: “após verificar” indica sequência e pode exigir identificação do sujeito.",
        "A adequação a gêneros e níveis de formalidade modifica escolha de expressão sem necessariamente alterar conteúdo. Um aviso formal pode ser conciso e impessoal; não precisa ser artificialmente rebuscado. Evite sinônimos que aumentem intensidade ou mudem pressupostos.",
        "Depois de comparar sentido, confira concordância, regência, colocação e pontuação. Uma frase elegante pode ser errada para o objetivo da reescrita."
      ],
      "visual": [
        [
          "Conferência",
          "Exemplo de mudança"
        ],
        [
          "Modalidade",
          "Pode ≠ deve"
        ],
        [
          "Relação",
          "Concessão ≠ causa"
        ],
        [
          "Agente",
          "Omissão pode perder informação"
        ],
        [
          "Intensidade",
          "Possível ≠ certo"
        ]
      ],
      "question": "Qual reescrita preserva a concessão do texto inicial?",
      "choices": [
        "A) A implantação foi adiada; mesmo assim, a equipe manteve os controles provisórios.",
        "B) Porque foi adiada, os controles foram eliminados.",
        "C) Os controles só foram mantidos se não houve adiamento.",
        "D) Portanto, a implantação foi cancelada.",
        "E) A equipe não manteve os controles."
      ],
      "answer": "A",
      "explanation": "Mesmo assim conserva oposição concessiva sem alterar as informações básicas.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.7-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.7-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G1.8": {
      "id": "G1.8",
      "titulo": "Tempos e modos verbais",
      "title": "Hipótese não é fato concluído",
      "angle": "Relógio dos verbos",
      "subitens": "Português 4.2",
      "paragraphs": [
        "Compare “Se a equipe revisar os acessos, os riscos poderão diminuir” com “A equipe revisou os acessos”. A primeira frase apresenta condição futura; a segunda afirma ação passada concluída. Tempos e modos verbais participam da construção de certeza, hipótese, ordem e relação temporal.",
        "Indicativo apresenta fatos ou situações tratadas como reais pelo enunciador. Subjuntivo aparece com desejo, hipótese, dúvida ou dependência de determinadas estruturas. Imperativo expressa pedido, orientação, ordem ou convite. A interpretação depende do contexto, não somente do nome do modo.",
        "O pretérito perfeito frequentemente apresenta evento passado concluído; o imperfeito pode indicar habitualidade, duração ou situação de fundo. “A equipe testava o sistema quando ocorreu a falha” diferencia processo em curso e acontecimento. Mais-que-perfeito situa evento anterior a outro passado, inclusive na forma composta: “O controle já havia falhado quando o alerta chegou”.",
        "Futuro do pretérito pode indicar hipótese, polidez ou futuro relativo ao passado. “O relatório seria entregue se houvesse aprovação” condiciona a entrega. Formas de subjuntivo precisam acompanhar relações temporais e construções: “Se houver falha, investigaremos”; “Se houvesse falha, investigaríamos”. O erro “se haver” é frequente; o futuro do subjuntivo de haver, nesse emprego, é houver.",
        "A reescrita precisa preservar estatuto da informação. Trocar “poderia ocorrer” por “ocorreu” converte possibilidade em fato."
      ],
      "visual": [
        [
          "Forma",
          "Sentido típico"
        ],
        [
          "Revisou",
          "Passado concluído"
        ],
        [
          "Revisava",
          "Duração/hábito no passado"
        ],
        [
          "Se houver",
          "Condição futura"
        ],
        [
          "Investigaria",
          "Hipótese ou futuro relativo"
        ]
      ],
      "question": "Qual frase expressa condição futura corretamente?",
      "choices": [
        "A) Se haver falha, investigaremos.",
        "B) Se houver falha, investigaremos.",
        "C) Se houve falha amanhã, investigamos.",
        "D) Se haverão falhas, investigaremos.",
        "E) Se falhava amanhã, investigaria."
      ],
      "answer": "B",
      "explanation": "Houver é a forma do futuro do subjuntivo de haver; a oração expressa condição.",
      "sources": [
        [
          "Manual de Redação da Presidência da República — terceira edição",
          "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf"
        ],
        [
          "FUNAG — Manual de revisão de textos",
          "https://www.funag.gov.br/manual/index.php?title=Manual_de_revis%C3%A3o_de_textos_da_FUNAG"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G1.8-v2.txt",
      "pdf": "acervo/revisao/pdf/G1.8-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G2.1": {
      "id": "G2.1",
      "titulo": "Leitura: tema, ideia central e detalhes",
      "title": "Main idea não é um detalhe chamativo",
      "angle": "Leitura em duas passagens",
      "subitens": "Inglês 1; Inglês 1.2",
      "paragraphs": [
        "Texto original em inglês: “A financial institution tested its recovery plan twice last year. The second exercise revealed that a critical dependency was missing from the plan. The team has since updated the recovery procedures. Further testing is scheduled to confirm whether the changes work.”",
        "Na primeira leitura, encontre assunto e mensagem global. O texto trata de testes de recuperação e da descoberta de lacunas, não do resultado de um ataque. A ideia principal é que exercícios de recuperação identificam problemas e que a organização atualizou procedimentos, ainda precisando verificar a mudança. A informação sobre duas avaliações é detalhe que sustenta o tema.",
        "Na segunda passagem, localize marcadores. Last year indica referência temporal passada. The second exercise identifica qual teste revelou a dependência ausente. Since, em “has since updated”, aponta para uma mudança ocorrida desde o evento mencionado. Further testing is scheduled indica programação; não significa que os testes já tenham sido concluídos.",
        "Ao responder perguntas de main idea, evite alternativa estreita que mencione apenas uma palavra do texto. Evite também alternativa ampla que adicione conclusões sobre todas as instituições. A melhor resposta cobre o núcleo sem extrapolar. Para detalhes, procure evidência exata e observe negações, quantificadores e tempos verbais.",
        "Não traduza palavra por palavra antes de tentar formar sentido. Leia primeiro o conjunto, depois volte aos termos que realmente decidem a alternativa."
      ],
      "visual": [
        [
          "Expressão",
          "Leitura no contexto"
        ],
        [
          "Revealed",
          "Revelou"
        ],
        [
          "Missing",
          "Ausente"
        ],
        [
          "Has since updated",
          "Atualizou desde então"
        ],
        [
          "Scheduled",
          "Programado"
        ]
      ],
      "question": "What is the main idea of the passage?",
      "choices": [
        "A) All recovery plans always work.",
        "B) A cyberattack destroyed the institution.",
        "C) Recovery exercises exposed a gap and prompted changes that still need testing.",
        "D) No tests were conducted.",
        "E) Testing was unnecessary."
      ],
      "answer": "C",
      "explanation": "A opção sintetiza todo o texto e preserva a necessidade de confirmar as mudanças.",
      "sources": [
        [
          "British Council — Reading practice",
          "https://learnenglish.britishcouncil.org/free-resources/reading"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G2.1-v2.txt",
      "pdf": "acervo/revisao/pdf/G2.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G2.2": {
      "id": "G2.2",
      "titulo": "Vocabulário contextual e estruturas verbais",
      "title": "Actually não significa atualmente",
      "angle": "Vocabulário em contexto",
      "subitens": "Inglês 1.1",
      "paragraphs": [
        "Texto original: “The new policy may reduce exposure, but it does not actually guarantee that all credentials will be protected. Administrators must review access regularly, and they should investigate unexpected changes.”",
        "May expresses possibility, não certeza. Must indica obrigação ou necessidade mais forte no contexto, enquanto should frequentemente indica recomendação ou expectativa. Will nas estruturas de futuro não garante que qualquer evento seja inevitável; a frase acima contém negação de garantia. Actually significa na verdade, de fato, não atualmente. Para atualmente, expressões como currently ou at present são usuais.",
        "O significado de exposure em segurança é exposição, mas em outros contextos pode indicar experiência, divulgação ou contato. Credentials refere-se a credenciais; policy pode ser política ou diretriz. Sempre teste a tradução no argumento. False friends comuns incluem eventually, que significa por fim ou em algum momento, não necessariamente eventualmente no sentido de ocasionalmente; pretend significa fingir, não pretender.",
        "Tempos e aspecto fornecem pistas. Present simple descreve fatos ou práticas habituais; present continuous pode indicar atividade em progresso; present perfect conecta acontecimento anterior a situação presente; past simple situa ação passada. Estruturas passivas como “access was revoked” destacam o acesso revogado, não quem o revogou.",
        "Em questões de substituição, verifique se o sinônimo preserva força e função. Trocar may por must altera possibilidade em obrigação. Leia os modais antes de escolher."
      ],
      "visual": [
        [
          "Termo",
          "Sentido"
        ],
        [
          "Actually",
          "De fato"
        ],
        [
          "Currently",
          "Atualmente"
        ],
        [
          "May",
          "Possibilidade"
        ],
        [
          "Must",
          "Obrigação/necessidade"
        ]
      ],
      "question": "In the passage, “may reduce exposure” means:",
      "choices": [
        "A) must eliminate all exposure.",
        "B) has already eliminated exposure.",
        "C) cannot affect exposure.",
        "D) might reduce exposure.",
        "E) always increases exposure."
      ],
      "answer": "D",
      "explanation": "Might preserva possibilidade, sem transformar a afirmação em certeza.",
      "sources": [
        [
          "British Council — Reading practice",
          "https://learnenglish.britishcouncil.org/free-resources/reading"
        ],
        [
          "British Council — Grammar",
          "https://learnenglish.britishcouncil.org/grammar"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G2.2-v2.txt",
      "pdf": "acervo/revisao/pdf/G2.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G2.3": {
      "id": "G2.3",
      "titulo": "Conectores, pronomes e inferências",
      "title": "O que “they” retoma?",
      "angle": "Cadeia de referências",
      "subitens": "Inglês 1.1; Inglês 1.3",
      "paragraphs": [
        "Texto original: “The analysts reviewed the alerts because several users reported unusual activity. Although the alerts were similar, they did not necessarily have the same cause. Therefore, the analysts investigated each event separately.”",
        "Conectores organizam relações. Because introduz causa ou justificativa; although introduz concessão; therefore indica conclusão ou consequência. Em contraste, however e nevertheless podem funcionar como marcadores de oposição ou ressalva. Unless significa a menos que, e despite costuma introduzir concessão com substantivo ou forma em ing, conforme a estrutura.",
        "Pronouns retomam referências. They na segunda frase se refere mais naturalmente a the alerts, pelo sentido: alertas semelhantes não precisam ter a mesma causa. A proximidade de um substantivo não resolve todo caso; concordância e coerência são necessárias. This, that e which também podem retomar informação ou relação anterior. Pergunte qual interpretação torna o enunciado consistente.",
        "Inferência deve ser sustentada: o texto não confirma que os usuários sofreram fraude. Indica que houve relatos e investigação, e que semelhança não prova causa idêntica. Necessarily com negação enfraquece uma generalização: “not necessarily” não significa necessariamente não; significa que a conclusão não é obrigatória.",
        "Observe termos que restringem intensidade: some, many, most, all, only, at least. O texto pode afirmar alguns casos sem autorizar generalização. Responda com base na passagem, não em uma hipótese técnica que pareceria plausível fora dela."
      ],
      "visual": [
        [
          "Palavra",
          "Relação"
        ],
        [
          "Because",
          "Causa"
        ],
        [
          "Although",
          "Concessão"
        ],
        [
          "Therefore",
          "Conclusão"
        ],
        [
          "Not necessarily",
          "Não obrigatoriamente"
        ]
      ],
      "question": "What does “they” refer to in the second sentence?",
      "choices": [
        "A) Institutions.",
        "B) Causes.",
        "C) Policies.",
        "D) Users exclusively.",
        "E) The alerts."
      ],
      "answer": "E",
      "explanation": "A referência natural é aos alertas semelhantes cuja causa pode variar.",
      "sources": [
        [
          "British Council — Reading practice",
          "https://learnenglish.britishcouncil.org/free-resources/reading"
        ],
        [
          "British Council — Grammar",
          "https://learnenglish.britishcouncil.org/grammar"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G2.3-v2.txt",
      "pdf": "acervo/revisao/pdf/G2.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G2.4": {
      "id": "G2.4",
      "titulo": "Paráfrases e relações entre argumentos",
      "title": "Concordar sobre um tema sem dizer a mesma coisa",
      "angle": "Dois textos",
      "subitens": "Inglês 1.2; Inglês 1.3; Inglês 1.4",
      "paragraphs": [
        "Text A: “Automated checks can identify known weaknesses early, but relying on them alone may leave business logic flaws unnoticed.”",
        "Text B: “Manual reviews provide context that tools cannot always capture. However, they require time and should be focused on high-risk changes.”",
        "Os dois textos originais discutem complementaridade de métodos. O primeiro reconhece utilidade da automação e limites de cobertura. O segundo destaca contexto humano e restrições de tempo. Não há oposição absoluta entre os autores: ambos apresentam benefícios e limitações. A conclusão combinada pode ser usar ferramentas e revisão dirigida conforme risco, sem atribuir aos textos uma exigência universal que não tenham feito.",
        "Paráfrase preserva proposição em palavras diferentes. “May leave flaws unnoticed” pode ser reformulado como “might fail to detect certain flaws”. Already, still, only e alone alteram o alcance. Relying on them alone critica dependência exclusiva, não o uso das ferramentas em si.",
        "Em comparação entre textos, identifique tese de cada autor, evidência, ressalva e relação. Pergunte se um complementa, contradiz, exemplifica ou restringe o outro. Observe diferenças entre um autor recomendar prioridade e outro afirmar impossibilidade.",
        "A questão pode pedir um common point, uma diferença ou uma inferência justificada. Evite misturar informações apenas porque ambos abordam o mesmo assunto. Leia a formulação exata do comando antes de selecionar uma alternativa."
      ],
      "visual": [
        [
          "Texto",
          "Ponto principal"
        ],
        [
          "A",
          "Automação útil, cobertura limitada"
        ],
        [
          "B",
          "Revisão contextual, tempo limitado"
        ],
        [
          "Convergência",
          "Combinar métodos conforme risco"
        ],
        [
          "Limite",
          "Nenhum método basta sempre"
        ]
      ],
      "question": "Which statement is supported by both texts?",
      "choices": [
        "A) Different review methods have strengths and limitations.",
        "B) Manual review is always unnecessary.",
        "C) Automated checks detect every flaw.",
        "D) High-risk changes should never be reviewed.",
        "E) The texts recommend eliminating all tools."
      ],
      "answer": "A",
      "explanation": "Ambos reconhecem benefícios e limites; não sustentam eliminação de um método.",
      "sources": [
        [
          "British Council — Reading practice",
          "https://learnenglish.britishcouncil.org/free-resources/reading"
        ],
        [
          "British Council — Grammar",
          "https://learnenglish.britishcouncil.org/grammar"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G2.4-v2.txt",
      "pdf": "acervo/revisao/pdf/G2.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.1": {
      "id": "G3.1",
      "titulo": "Lógica proposicional, negação, equivalências e contrapositiva",
      "title": "Se P então Q não significa o contrário",
      "angle": "Tabela-verdade mental",
      "subitens": "Lógica — proposições, conectivos, equivalências",
      "paragraphs": [
        "Considere P: “a conta é privilegiada”; Q: “a conta exige MFA”. A proposição P implica Q afirma que toda situação em que P é verdadeira deve satisfazer Q. Na implicação material, a única combinação que torna P implica Q falsa é P verdadeira e Q falsa. Se P é falsa, a implicação não estabelece o valor de Q.",
        "A contrapositiva, não Q implica não P, é logicamente equivalente à original. “Se não exige MFA, não é privilegiada” preserva a implicação. A recíproca, Q implica P, não é equivalente; contas comuns também podem exigir MFA. A inversa, não P implica não Q, igualmente não decorre da original.",
        "Conjunção P e Q é verdadeira somente quando ambas são verdadeiras. Disjunção inclusiva P ou Q é falsa somente quando ambas são falsas. Bicondicional P se e somente se Q é verdadeira quando os dois valores coincidem. Negação troca verdadeiro e falso.",
        "Leis de De Morgan: não (P e Q) equivale a não P ou não Q; não (P ou Q) equivale a não P e não Q. Negar uma implicação equivale a P e não Q, justamente o contraexemplo que viola a regra. Outra equivalência útil: P implica Q equivale a não P ou Q.",
        "Treine usando frases cotidianas. A lógica formal não exige que a regra seja verdadeira no mundo real; examina sua estrutura."
      ],
      "visual": [
        [
          "P",
          "Q",
          "P implica Q"
        ],
        [
          "V",
          "V",
          "V"
        ],
        [
          "V",
          "F",
          "F"
        ],
        [
          "F",
          "V",
          "V"
        ],
        [
          "F",
          "F",
          "V"
        ]
      ],
      "question": "Qual é a negação de “Se o ativo é crítico, então é monitorado”?",
      "choices": [
        "A) Se não é crítico, não é monitorado.",
        "B) O ativo é crítico e não é monitorado.",
        "C) Se é monitorado, é crítico.",
        "D) O ativo não é crítico e é monitorado.",
        "E) O ativo não é crítico ou é monitorado."
      ],
      "answer": "B",
      "explanation": "A negação da implicação identifica seu único caso falso: antecedente verdadeiro e consequente falso.",
      "sources": [
        [
          "IMPA/OBMEP — Introdução à lógica matemática",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=153&tipo=7"
        ],
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.1-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.2": {
      "id": "G3.2",
      "titulo": "Predicados, quantificadores e conjuntos",
      "title": "Negar todos não é negar cada um",
      "angle": "Diagrama de grupos",
      "subitens": "Lógica — predicados, quantificadores e conjuntos",
      "paragraphs": [
        "Em uma carteira de vinte sistemas, doze possuem backup testado, nove possuem monitoramento e cinco possuem ambos. Quantos possuem pelo menos uma dessas capacidades? Se somarmos doze e nove, contamos os cinco da interseção duas vezes. A união tem doze mais nove menos cinco, igual a dezesseis; quatro não possuem nenhuma.",
        "Conjunto reúne elementos. A interseção contém os comuns; união inclui os que pertencem a pelo menos um conjunto; diferença A menos B contém os elementos de A que não pertencem a B. Complemento depende do universo definido. “Todo A é B” equivale à inclusão de A em B, sem garantir que B esteja contido em A.",
        "Predicado é uma propriedade que depende de variável, como P(x): x foi revisado. Com quantificador universal, para todo x em um domínio, P(x) precisa valer para cada elemento. Quantificador existencial indica pelo menos um. Negar “todos foram revisados” significa “existe pelo menos um que não foi revisado”, e não “nenhum foi revisado”. Negar “existe sistema vulnerável” significa que todos os sistemas do universo não são vulneráveis, conforme o predicado utilizado.",
        "Ao resolver, escreva universo, conjuntos e interseções. A expressão “somente A” exclui a interseção, enquanto “A ou B” frequentemente inclui ambos. Identifique se a questão usa ou inclusivo ou exclusivo."
      ],
      "visual": [
        [
          "Categoria",
          "Quantidade no exemplo"
        ],
        [
          "Apenas backup",
          "7"
        ],
        [
          "Ambos",
          "5"
        ],
        [
          "Apenas monitoramento",
          "4"
        ],
        [
          "Nenhum",
          "4"
        ]
      ],
      "question": "Qual é a negação de “Todos os servidores foram atualizados”?",
      "choices": [
        "A) Nenhum foi atualizado.",
        "B) Todos foram atualizados.",
        "C) Existe pelo menos um servidor que não foi atualizado.",
        "D) Apenas um foi atualizado.",
        "E) Todos falharam."
      ],
      "answer": "C",
      "explanation": "A negação de universal afirmativo é existencial negativo.",
      "sources": [
        [
          "IMPA/OBMEP — Introdução à lógica matemática",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=153&tipo=7"
        ],
        [
          "IMPA/OBMEP — Conjuntos",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=87"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.2-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.3": {
      "id": "G3.3",
      "titulo": "Aritmética, proporções e unidades de medida",
      "title": "Nem sempre mais máquinas reduzem tempo na mesma proporção",
      "angle": "Proporções de operação",
      "subitens": "Números, operações, proporcionalidade e medidas",
      "paragraphs": [
        "Um lote de dados contém 6 gigabytes. Em uma questão que explicitamente usa unidades decimais, isso corresponde a 6.000 megabytes. Se a taxa constante de processamento for 250 megabytes por minuto, a duração é 6.000 divididos por 250, ou 24 minutos. Não misture unidades decimais e binárias: quando a questão usa GiB e MiB, a relação é 1.024.",
        "Inteiros incluem negativos e zero; racionais podem ser representados por fração de inteiros com denominador não nulo; reais incluem racionais e irracionais. A ordem usual de operações resolve parênteses, potências, multiplicação e divisão, adição e subtração, respeitando precedência. Subtração de negativo equivale a adicionar seu oposto.",
        "Proporcionalidade direta significa razão constante: em velocidade constante, distância cresce proporcionalmente ao tempo. Inversa significa produto constante: se trabalhadores equivalentes realizam quantidade fixa de trabalho sem interferências, mais trabalhadores reduzem tempo proporcionalmente. No mundo real, dependências e gargalos podem invalidar esse modelo, mas utilize as hipóteses dadas no problema.",
        "Converta medidas antes de operar. Um metro tem cem centímetros; um metro quadrado tem dez mil centímetros quadrados; um metro cúbico tem um milhão de centímetros cúbicos. Um litro corresponde a um decímetro cúbico. Uma hora contém sessenta minutos. Para massa, um quilograma contém mil gramas.",
        "Escreva unidade em cada etapa. Se o resultado de uma divisão de dados por taxa sai em megabytes, revise: o esperado é tempo."
      ],
      "visual": [
        [
          "Conversão",
          "Valor"
        ],
        [
          "1 m",
          "100 cm"
        ],
        [
          "1 m²",
          "10.000 cm²"
        ],
        [
          "1 m³",
          "1.000.000 cm³"
        ],
        [
          "1 h",
          "60 min"
        ]
      ],
      "question": "Se 4 máquinas idênticas processam um lote em 12 horas e a produtividade é inversamente proporcional ao número de máquinas, 6 máquinas levam:",
      "choices": [
        "A) 18h.",
        "B) 6h.",
        "C) 9h.",
        "D) 8h.",
        "E) 16h."
      ],
      "answer": "D",
      "explanation": "Produto constante: 4 × 12 = 48 máquinas-hora; 48 ÷ 6 = 8 horas.",
      "sources": [
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.3-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.4": {
      "id": "G3.4",
      "titulo": "Porcentagem e juros",
      "title": "Desconto e aumento não se anulam sempre",
      "angle": "Cálculo de variação",
      "subitens": "Porcentagem e juros",
      "paragraphs": [
        "Um orçamento de 1.000 reais cresce dez por cento, atingindo 1.100. Depois cai dez por cento sobre o novo valor. A queda é 110, não 100. O saldo é 990 reais, redução total de um por cento. Percentuais sucessivos atuam sobre bases diferentes; use fatores multiplicativos.",
        "Dez por cento corresponde a 0,10. Aumento de p por cento multiplica por 1 + p/100; desconto multiplica por 1 - p/100. A variação relativa é (valor final menos inicial) dividido pelo inicial. Pontos percentuais não são variação relativa: de 20% para 25% são cinco pontos percentuais, ou 25% de aumento em relação aos vinte iniciais.",
        "Em juros simples, a cada período incide taxa sobre o principal. Montante M = C(1 + i n). Juros compostos incidem sobre o montante acumulado: M = C(1 + i)^n. A taxa e o prazo precisam estar na mesma unidade. Em exemplo didático, 1.000 reais a 10% por dois períodos dão 1.200 em juros simples e 1.210 em compostos. Não presuma que o problema trata de investimento real: taxas, tributos e condições podem modificar resultados concretos.",
        "Em questões de taxa equivalente composta, compare fatores acumulados, não apenas multiplique mecanicamente a taxa mensal. A técnica de resolução é definir capital, taxa, período, base e regime."
      ],
      "visual": [
        [
          "Operação",
          "Fator ou fórmula"
        ],
        [
          "Aumento 10%",
          "1,10"
        ],
        [
          "Desconto 10%",
          "0,90"
        ],
        [
          "Simples",
          "C(1 + in)"
        ],
        [
          "Compostos",
          "C(1 + i)^n"
        ]
      ],
      "question": "Uma taxa de cobertura passa de 40% a 50%. Qual é a variação relativa em relação ao valor inicial?",
      "choices": [
        "A) 10%.",
        "B) 50%.",
        "C) 20%.",
        "D) 40%.",
        "E) 25%."
      ],
      "answer": "E",
      "explanation": "O crescimento absoluto é 10 pontos percentuais; 10 dividido por 40 equivale a 25%.",
      "sources": [
        [
          "IMPA/OBMEP — Porcentagem e juros",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=26"
        ],
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.4-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.5": {
      "id": "G3.5",
      "titulo": "Relações, padrões e classificações espaciais e temporais",
      "title": "Organizar pistas sem adivinhar",
      "angle": "Grade de dedução",
      "subitens": "Relações lógicas, raciocínio sequencial, espacial e temporal",
      "paragraphs": [
        "Três equipes, Azul, Verde e Cinza, apresentarão relatórios na segunda, terça e quarta, uma por dia. Azul não apresenta na segunda. Verde apresenta depois de Cinza. Azul apresenta na terça. A única disposição compatível é Cinza na segunda, Azul na terça e Verde na quarta.",
        "Esses problemas envolvem relações arbitrárias: não procure conhecimento externo sobre as equipes. Construa uma representação. Tabela de possibilidades cruza pessoas e posições; marque impossibilidades e afirmações. Para ordem, desenhe linha com posições e setas; antes não significa necessariamente imediatamente antes. Para orientação espacial, fixe origem, direção e escala. Em problemas temporais, cuide de virada de dia e duração versus instante.",
        "Sequências numéricas exigem descobrir padrão compatível com os termos e com a regra apresentada. Por exemplo, 3, 6, 12, 24 sugere multiplicação por dois; 2, 5, 10, 17 sugere diferenças 3, 5, 7. Uma sequência finita admite várias regras matemáticas; a questão depende de padrão indicado, contexto e alternativas.",
        "Formação de conceitos e classificação procuram características comuns ou elementos que não pertencem a um grupo. Não use critério inventado quando a questão fornece um explícito.",
        "Para verificar uma conclusão, tente construir um contraexemplo que satisfaça todas as pistas. Se existir, a conclusão não é necessária. Se houver diversas respostas possíveis, não force uma única solução sem justificativa."
      ],
      "visual": [
        [
          "Problema",
          "Representação"
        ],
        [
          "Ordem",
          "Linha de posições"
        ],
        [
          "Associação",
          "Grade de possibilidades"
        ],
        [
          "Deslocamento",
          "Plano e direção"
        ],
        [
          "Padrão",
          "Diferenças ou razões"
        ]
      ],
      "question": "No problema inicial, quem apresenta o relatório na quarta?",
      "choices": [
        "A) Verde.",
        "B) Cinza.",
        "C) Azul.",
        "D) Verde ou Cinza, sem definição.",
        "E) Nenhuma equipe."
      ],
      "answer": "A",
      "explanation": "Azul ocupa terça; para Verde estar depois de Cinza, restam Cinza na segunda e Verde na quarta.",
      "sources": [
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ],
        [
          "IMPA/OBMEP — Introdução à lógica matemática",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=153&tipo=7"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.5-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.5-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.6": {
      "id": "G3.6",
      "titulo": "Tabelas, gráficos e matrizes",
      "title": "Um total pode esconder proporção",
      "angle": "Leitura de painel",
      "subitens": "Gráficos, tabelas e problemas matriciais",
      "paragraphs": [
        "Uma tabela fictícia mostra incidentes por área. Área A: 20 incidentes em 1.000 dispositivos. Área B: 10 incidentes em 200 dispositivos. A área A teve mais incidentes absolutos; B teve uma taxa maior por dispositivo: cinco por cento contra dois por cento. Cuidado com denominadores diferentes e definição de evento; essa comparação não comprova automaticamente maior risco.",
        "Em gráficos de barras, compare alturas respeitando escala, origem e unidades; eixos truncados podem exagerar diferenças. Gráficos de linhas ajudam a observar séries temporais, mas uma tendência visual não prova causalidade. Gráfico de setores representa partes de um total, e percentuais devem corresponder ao mesmo universo. Leia legenda, período, rótulos e unidades antes de calcular.",
        "Uma matriz organiza números em linhas e colunas. Matriz de ordem m por n possui m linhas e n colunas; a entrada a_ij fica na linha i e coluna j. Somar matrizes exige mesmas dimensões; multiplicação exige que o número de colunas da primeira coincida com o número de linhas da segunda. Cada entrada do produto resulta da soma dos produtos correspondentes da linha com a coluna.",
        "Em um painel, linhas podem representar departamentos, colunas meses, e cada entrada número de ocorrências. A soma por linha fornece total daquele departamento, a soma por coluna total do mês. Não confunda total agregado com média ou proporção."
      ],
      "visual": [
        [
          "Área",
          "Incidentes",
          "Dispositivos",
          "Taxa"
        ],
        [
          "A",
          "20",
          "1000",
          "2%"
        ],
        [
          "B",
          "10",
          "200",
          "5%"
        ]
      ],
      "question": "Qual conclusão é correta para a tabela inicial?",
      "choices": [
        "A) A tem sempre maior taxa.",
        "B) B tem menor total, porém maior taxa por dispositivo.",
        "C) B tem maior total de incidentes.",
        "D) As taxas são idênticas.",
        "E) Não é possível calcular taxas com os valores dados."
      ],
      "answer": "B",
      "explanation": "20/1000 = 2% e 10/200 = 5%.",
      "sources": [
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ],
        [
          "IMPA/OBMEP — Estatística básica",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=99"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.6-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.6-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.7": {
      "id": "G3.7",
      "titulo": "Contagem e probabilidade",
      "title": "Contar escolhas sem contar duas vezes",
      "angle": "Árvore de possibilidades",
      "subitens": "Problemas de contagem e probabilidade",
      "paragraphs": [
        "Uma equipe de quatro pessoas deve escolher um responsável e um revisor distintos. Há quatro opções para responsável e três para revisor: doze pares ordenados. Se o problema pedisse apenas formar uma dupla sem papéis, seriam seis, porque cada dupla foi contada em duas ordens.",
        "Princípio multiplicativo: etapas sucessivas com números de opções compatíveis produzem o produto das escolhas. Princípio aditivo: casos mutuamente exclusivos podem ser somados. Permutação de n elementos distintos tem n fatorial arranjos completos. Combinação de n elementos tomados k a k ignora ordem e vale n! dividido por k! vezes (n-k)!, com os parênteses no denominador.",
        "Probabilidade em espaço finito equiprovável é número de casos favoráveis dividido por número de casos possíveis. O complemento de evento de probabilidade p tem probabilidade um menos p. A união soma probabilidades e subtrai interseção, evitando duplicidade. Para acontecimentos independentes, a probabilidade conjunta é produto. Independência não é sinônimo de exclusão mútua; eventos mutuamente exclusivos com probabilidades positivas não são independentes.",
        "Em sorteio sem reposição, a segunda seleção pode depender da primeira. Três fichas azuis e duas vermelhas formam cinco fichas. A chance de retirar duas azuis sem reposição é três quintos vezes dois quartos, igual a três décimos. Com reposição, seria três quintos vezes três quintos.",
        "Sempre identifique se a ordem interessa e se o processo modifica possibilidades posteriores."
      ],
      "visual": [
        [
          "Situação",
          "Método"
        ],
        [
          "Etapas sucessivas",
          "Multiplicar"
        ],
        [
          "Casos exclusivos",
          "Somar"
        ],
        [
          "Dupla sem papéis",
          "Combinação"
        ],
        [
          "Sem reposição",
          "Probabilidades condicionais"
        ]
      ],
      "question": "Em cinco pessoas distintas, quantas duplas sem funções diferenciadas podem ser escolhidas?",
      "choices": [
        "A) 20.",
        "B) 25.",
        "C) 10.",
        "D) 5.",
        "E) 120."
      ],
      "answer": "C",
      "explanation": "5 × 4 ÷ 2 = 10, pois a ordem não interessa.",
      "sources": [
        [
          "IMPA/OBMEP — Princípios de contagem",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=15"
        ],
        [
          "IMPA/OBMEP — Probabilidade",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=46&tipo=7"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.7-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.7-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.8": {
      "id": "G3.8",
      "titulo": "Geometria, coordenadas, áreas e volumes",
      "title": "Área, perímetro e distância medem coisas diferentes",
      "angle": "Croqui de sala",
      "subitens": "Geometria, medidas e plano cartesiano",
      "paragraphs": [
        "Uma sala retangular mede oito metros por seis. Para instalar rodapé em todo o contorno, o cálculo do perímetro é dois vezes oito mais seis entre parênteses: 28 metros. Para revestir o piso, a área é oito vezes seis, igual a 48 metros quadrados. Para estimar volume com altura de três metros, multiplique a área por três: 144 metros cúbicos.",
        "Em triângulos, a soma dos ângulos internos é 180 graus na geometria plana euclidiana. A área é base vezes altura dividida por dois. Em triângulo retângulo, o teorema de Pitágoras relaciona catetos e hipotenusa: a² + b² = c². Um polígono convexo de n lados tem soma dos ângulos internos (n - 2) × 180 graus. Em círculo, comprimento da circunferência é 2πr e área é πr².",
        "Figuras semelhantes têm ângulos correspondentes iguais e lados proporcionais. Se a escala linear é duplicada, áreas quadruplicam e volumes crescem por fator oito em sólidos semelhantes.",
        "No plano cartesiano, um ponto é representado por coordenadas (x,y). A distância entre dois pontos deriva de Pitágoras: raiz quadrada da soma dos quadrados das diferenças. Entre (1,2) e (4,6), as diferenças são 3 e 4, então a distância é 5.",
        "Desenhe, marque medidas e confirme a unidade solicitada. O cálculo de área não fornece contorno, e o de volume não fornece área."
      ],
      "visual": [
        [
          "Objeto",
          "Fórmula"
        ],
        [
          "Retângulo área",
          "b × h"
        ],
        [
          "Triângulo área",
          "b × h / 2"
        ],
        [
          "Círculo área",
          "πr²"
        ],
        [
          "Distância",
          "√(Δx² + Δy²)"
        ]
      ],
      "question": "Qual a distância entre os pontos (2,1) e (8,9)?",
      "choices": [
        "A) 14.",
        "B) 100.",
        "C) 8.",
        "D) 10.",
        "E) 6."
      ],
      "answer": "D",
      "explanation": "Diferenças 6 e 8; raiz de 36 + 64 = 10.",
      "sources": [
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.8-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.8-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G3.9": {
      "id": "G3.9",
      "titulo": "Estatística: média, moda, mediana e desvio padrão",
      "title": "A média tem companhia",
      "angle": "Painel de dispersão",
      "subitens": "Estatística — média, moda, mediana e desvio padrão",
      "paragraphs": [
        "Cinco tempos de resolução de chamados, em minutos, são 2, 3, 3, 4 e 18. A média aritmética é a soma dividida pela quantidade: 30 divididos por 5, igual a 6. A mediana é 3, valor central da lista ordenada. A moda é 3, o valor mais frequente. O caso de 18 minutos elevou a média sem alterar a mediana.",
        "Quando a quantidade de observações é par, a mediana é a média dos dois valores centrais. Pode haver nenhuma moda ou mais de uma, conforme frequências e convenção. Média ponderada multiplica valores por pesos, soma e divide pela soma dos pesos. Não calcule média simples de médias de grupos com tamanhos diferentes sem verificar os pesos.",
        "Dispersão indica quanto os dados variam. Amplitude é máximo menos mínimo, aqui 16. Variância populacional calcula a média dos quadrados dos desvios em relação à média. Desvio padrão é a raiz dessa variância, na unidade original dos dados. Variância amostral usual usa divisor n menos um, conforme a definição solicitada. Não confunda dispersão com valor central.",
        "Duas equipes podem ter média idêntica e tempos muito diferentes: uma consistente e outra com extremos. A escolha da medida depende do objetivo. Mediana resiste melhor a valores extremos; média considera todos os valores; desvio padrão informa espalhamento. Um painel adequado pode combinar medidas, população e período."
      ],
      "visual": [
        [
          "Medida",
          "Valor do exemplo"
        ],
        [
          "Média",
          "6"
        ],
        [
          "Mediana",
          "3"
        ],
        [
          "Moda",
          "3"
        ],
        [
          "Amplitude",
          "16"
        ]
      ],
      "question": "Qual medida representa a raiz quadrada da variância?",
      "choices": [
        "A) Média.",
        "B) Moda.",
        "C) Mediana.",
        "D) Amplitude.",
        "E) Desvio padrão."
      ],
      "answer": "E",
      "explanation": "O desvio padrão expressa dispersão na unidade original dos valores.",
      "sources": [
        [
          "IMPA/OBMEP — Estatística básica",
          "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=99"
        ],
        [
          "IMPA/OBMEP — Portal da Matemática, catálogo",
          "https://portaldaobmep.impa.br/index.php/modulo/index"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G3.9-v2.txt",
      "pdf": "acervo/revisao/pdf/G3.9-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.1": {
      "id": "G4.1",
      "titulo": "Art. 37 e princípios LIMPE, interesse público e ética",
      "title": "O serviço não pertence a quem ocupa o cargo",
      "angle": "Decisão de interesse público",
      "subitens": "Legislação e Ética 1.1; Legislação e Ética 1.2; Legislação e Ética 1.3",
      "paragraphs": [
        "Um agente público escolhe divulgar resultados de um programa com slogans que promovem seu nome pessoal. O conteúdo pode até mencionar ação legítima, mas a finalidade promocional merece exame à luz da impessoalidade. O artigo 37 da Constituição reúne cinco princípios expressos, lembrados por LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência.",
        "Legalidade exige atuação vinculada ao ordenamento e às competências. Impessoalidade orienta tratamento objetivo e finalidade pública, afastando favorecimento e promoção pessoal indevida. Moralidade exige conduta ética e leal conforme padrões jurídico-administrativos. Publicidade promove transparência e controle, respeitadas hipóteses legais de sigilo e proteção de dados. Eficiência busca resultados adequados, qualidade e uso racional de recursos, sem autorizar descumprimento das demais regras.",
        "Interesse público não é automaticamente a conveniência de uma chefia. A decisão deve observar finalidade, competência e justificativa. Probidade diz respeito à honestidade e correção no exercício público; integridade envolve prevenir desvios, resolver conflitos, fortalecer controles e responsabilização. Nem todo desvio ético configura improbidade, que possui requisitos legais próprios.",
        "Uma contratação urgente não pode simplesmente ignorar requisitos legais sob o argumento de eficiência. Uma informação institucional sujeita a sigilo não deve ser tornada pública indiscriminadamente. Princípios atuam de forma integrada.",
        "Na prova, classifique qual princípio é mais diretamente afetado pelo fato narrado e evite afirmações absolutas. Consulte a redação constitucional e as regras específicas aplicáveis."
      ],
      "visual": [
        [
          "Princípio",
          "Ideia-chave"
        ],
        [
          "Legalidade",
          "Ordenamento e competência"
        ],
        [
          "Impessoalidade",
          "Finalidade pública e tratamento objetivo"
        ],
        [
          "Moralidade",
          "Conduta íntegra"
        ],
        [
          "Publicidade",
          "Transparência com exceções legais"
        ],
        [
          "Eficiência",
          "Resultado e uso racional"
        ]
      ],
      "question": "A publicidade oficial usada para promover pessoalmente uma autoridade contraria diretamente qual princípio?",
      "choices": [
        "A) Eficiência exclusivamente.",
        "B) Impessoalidade.",
        "C) Continuidade obrigatoriamente.",
        "D) Reserva de mercado.",
        "E) Proporcionalidade matemática."
      ],
      "answer": "B",
      "explanation": "A publicidade institucional não deve servir à promoção pessoal indevida da autoridade.",
      "sources": [
        [
          "Constituição Federal — art. 37",
          "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"
        ],
        [
          "Lei 8.112/1990 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/leis/l8112compilado.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.1-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.1-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.2": {
      "id": "G4.2",
      "titulo": "Lei 8.112: regime, deveres e proibições",
      "title": "Dever não é favor ao superior",
      "angle": "Jornada funcional",
      "subitens": "Legislação e Ética 2.1; Legislação e Ética 5.3",
      "paragraphs": [
        "O servidor federal recebe uma ordem que é manifestamente ilegal. A chefia afirma que obedecer a superiores é dever funcional. A Lei 8.112, no artigo 116, estabelece dever de cumprir ordens superiores, ressalvadas as manifestamente ilegais. Essa ressalva é decisiva.",
        "A lei disciplina o regime de servidores civis federais, autarquias e fundações públicas federais. Servidor é pessoa investida legalmente em cargo. O regime inclui provimento, direitos, deveres, proibições e responsabilidades. Não aplique automaticamente essa lei a todo vínculo de trabalho do país.",
        "Nos deveres do artigo 116 estão zelo e dedicação, lealdade institucional, observância das normas, cumprimento de ordens legais, atendimento, comunicação de irregularidades, proteção dos recursos e sigilo nos termos aplicáveis. Há também deveres de conduta compatível e urbanidade. As proibições do artigo 117 alcançam comportamentos como uso do cargo para proveito indevido, recebimento de propina ou vantagem em razão das atribuições, uso indevido de recursos públicos e outras hipóteses. Algumas vedações têm condições e exceções expressas; leia o dispositivo completo antes de generalizar.",
        "Em um cenário de acesso a informações restritas, o fato de possuir credencial não autoriza uso particular. A responsabilidade funcional envolve finalidade do acesso e observância da política e da lei. Comunicar irregularidades pelos meios competentes integra os deveres.",
        "Diferencie dever, proibição e penalidade: a violação pode gerar apuração, mas a consequência depende do enquadramento e do procedimento legal."
      ],
      "visual": [
        [
          "Dispositivo",
          "Tema"
        ],
        [
          "Art. 116",
          "Deveres"
        ],
        [
          "Art. 117",
          "Proibições"
        ],
        [
          "Art. 127",
          "Penalidades"
        ],
        [
          "Ordem manifestamente ilegal",
          "Não deve ser cumprida"
        ]
      ],
      "question": "Como a Lei 8.112 trata ordens superiores manifestamente ilegais?",
      "choices": [
        "A) Devem ser cumpridas sempre.",
        "B) Devem ser obedecidas sem registro.",
        "C) Constituem ressalva ao dever de obediência.",
        "D) Podem ser executadas pelo operador sem responsabilidade.",
        "E) Só são vedadas quando escritas."
      ],
      "answer": "C",
      "explanation": "O art. 116 excepciona ordens manifestamente ilegais do dever de cumprimento.",
      "sources": [
        [
          "Lei 8.112/1990 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/leis/l8112compilado.htm"
        ],
        [
          "Constituição Federal — art. 37",
          "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.2-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.2-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.3": {
      "id": "G4.3",
      "titulo": "Lei 8.112: responsabilidade, penalidades e PAD",
      "title": "Suspeita não é penalidade automática",
      "angle": "Fluxo de apuração",
      "subitens": "Legislação e Ética 2.2; Legislação e Ética 2.3; Legislação e Ética 5.3",
      "paragraphs": [
        "Uma alteração de cadastro ocorreu sob a credencial de um servidor. Há indício, mas ainda não se sabe se ele praticou a infração. O regime disciplinar exige apuração conforme a Lei 8.112, com contraditório e ampla defesa. A autoridade competente que conhece irregularidade deve promover apuração, mediante sindicância ou processo disciplinar, observadas as regras aplicáveis.",
        "Responsabilidade civil relaciona-se ao dano e dever de reparação; penal aos crimes e contravenções; administrativa às infrações funcionais. Sanções podem acumular-se e as instâncias são em regra independentes. A lei prevê efeitos específicos da absolvição criminal que negue existência do fato ou autoria sobre responsabilidade administrativa. Não confunda qualquer absolvição com eliminação automática de toda apuração.",
        "O PAD ordinário compreende instauração, inquérito administrativo (instrução, defesa e relatório) e julgamento. Comissão de três servidores estáveis é designada na forma legal. O prazo ordinário de conclusão do processo é sessenta dias, prorrogável por igual período quando as circunstâncias exigirem, conforme art. 152; julgamento possui regra própria. O rito sumário tem hipóteses específicas e prazos distintos. Sindicância pode resultar em arquivamento, penalidades limitadas previstas na lei ou instauração de PAD.",
        "O art. 127 enumera advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade e destituições previstas. O enquadramento considera dispositivos, gravidade e demais critérios legais. Penalidades graves exigem o procedimento cabível. Não escolha punição por analogia com um caso sem apurar fatos e enquadramento."
      ],
      "visual": [
        [
          "Instância/etapa",
          "Função"
        ],
        [
          "Civil",
          "Reparação"
        ],
        [
          "Penal",
          "Infração penal"
        ],
        [
          "Administrativa",
          "Infração funcional"
        ],
        [
          "PAD",
          "Apuração, defesa e julgamento"
        ]
      ],
      "question": "No PAD ordinário, qual sequência corresponde às fases legais?",
      "choices": [
        "A) Demissão, defesa e recurso.",
        "B) Julgamento, instauração e relatório.",
        "C) Apenas sindicância.",
        "D) Instauração, inquérito administrativo e julgamento.",
        "E) Acusação informal e penalidade."
      ],
      "answer": "D",
      "explanation": "A sequência decorre do art. 151; o inquérito compreende instrução, defesa e relatório.",
      "sources": [
        [
          "Lei 8.112/1990 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/leis/l8112compilado.htm"
        ],
        [
          "Constituição Federal — art. 37",
          "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.3-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.3-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.4": {
      "id": "G4.4",
      "titulo": "Lei 8.429: improbidade e redação atual",
      "title": "Ilegalidade, dolo e improbidade",
      "angle": "Enquadramento de casos",
      "subitens": "Legislação e Ética 3.1; Legislação e Ética 3.2; Legislação e Ética 3.3; Legislação e Ética 5.1",
      "paragraphs": [
        "Uma decisão administrativa apresenta falha procedimental. Isso não significa automaticamente que houve improbidade. A Lei 8.429, alterada pela Lei 14.230 de 2021, exige análise dos tipos legais e elemento subjetivo. O STF consolidou no Tema 1199 a exigência de dolo para os atos dos artigos 9, 10 e 11.",
        "O artigo 9 trata do enriquecimento ilícito em razão da função. O artigo 10 trata dos atos que causam lesão ao erário, com perda patrimonial efetiva e comprovada nos termos da lei. O artigo 11 trata de condutas tipificadas que atentam contra princípios da administração, com requisitos legais; não se deve transformar qualquer irregularidade em hipótese genérica de improbidade. A mera voluntariedade do agente não basta para o dolo exigido.",
        "As sanções dependem do tipo legal e decisão judicial, observados requisitos e proporcionalidade nos termos legais. Podem envolver perda de bens ou função, suspensão de direitos políticos, multa e outras consequências nas hipóteses previstas. Nem todas cabem automaticamente para todo tipo. Responsabilidade de terceiros exige condições próprias, e não se presume apenas porque contrataram com a administração.",
        "O Tema 1199 também distingue situações temporais: a revogação da improbidade culposa alcança casos anteriores sem condenação transitada em julgado, com análise de eventual dolo; não desfaz coisa julgada nem alcança execução das penas e incidentes nos termos da tese. O novo regime prescricional não retroage, incidindo novos marcos a partir da publicação da lei.",
        "Use a lei consolidada e a tese oficial, não apostilas anteriores à reforma."
      ],
      "visual": [
        [
          "Tipo",
          "Elemento distintivo"
        ],
        [
          "Art. 9",
          "Enriquecimento ilícito"
        ],
        [
          "Art. 10",
          "Lesão ao erário comprovada"
        ],
        [
          "Art. 11",
          "Condutas tipificadas contra princípios"
        ],
        [
          "Tema 1199",
          "Dolo e regras temporais"
        ]
      ],
      "question": "Na redação atual da Lei de Improbidade e conforme Tema 1199, exige-se:",
      "choices": [
        "A) Responsabilidade objetiva de todo agente.",
        "B) Mera voluntariedade em todos os casos.",
        "C) Culpa simples para art. 10.",
        "D) Somente prejuízo reputacional.",
        "E) Dolo para os atos tipificados nos arts. 9, 10 e 11."
      ],
      "answer": "E",
      "explanation": "O STF fixou exigência de dolo para os três tipos; a lei atual extinguiu modalidade culposa.",
      "sources": [
        [
          "Lei 8.429/1992 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm"
        ],
        [
          "STF — Tema 1199 da repercussão geral",
          "https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=ARE&incidente=4652910&numeroTema=1199"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.4-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.4-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.5": {
      "id": "G4.5",
      "titulo": "Lei 12.846 e Decreto 11.129: anticorrupção",
      "title": "Empresa responde sem presumir culpa de cada dirigente",
      "angle": "Comparação de regimes",
      "subitens": "Legislação e Ética 4.1; Legislação e Ética 4.2; Legislação e Ética 5.2",
      "paragraphs": [
        "Em uma licitação fictícia, uma empresa concede vantagem indevida por meio de um intermediário para beneficiar sua proposta. A Lei 12.846 prevê responsabilidade objetiva administrativa e civil das pessoas jurídicas pelos atos lesivos praticados em seu interesse ou benefício, exclusivo ou não. Não se exige demonstrar culpa ou dolo da pessoa jurídica como requisito desse regime, mas é necessário comprovar os elementos legais do ato.",
        "A responsabilização da empresa não exclui responsabilidade individual de dirigentes, administradores ou outras pessoas naturais envolvidas, que seguem critérios próprios, incluindo culpabilidade conforme a lei. Também não se deve confundir a Lei Anticorrupção com a Lei de Improbidade, que tem estrutura própria.",
        "O artigo 5 inclui condutas relativas a vantagem indevida, financiamento de atos ilícitos, uso de interpostas pessoas para ocultar interesses, fraudes em licitações e contratos e obstrução da investigação ou fiscalização. Consulte a descrição específica do dispositivo; não basta uma hipótese abstrata de má reputação.",
        "Na esfera administrativa, a lei prevê multa e publicação extraordinária da decisão condenatória, conforme critérios legais. A responsabilidade civil e judicial possui consequências próprias. O Decreto 11.129 de 2022 regulamenta a apuração federal, incluindo PAR e leniência. O processo deve observar defesa, competência e fundamentação.",
        "Mecanismos de integridade podem influenciar avaliação e sanção; possuir política não concede imunidade. A prova pode contrastar responsabilidade objetiva da empresa com responsabilidade individual e requisitos da improbidade."
      ],
      "visual": [
        [
          "Dimensão",
          "Regra"
        ],
        [
          "Pessoa jurídica",
          "Responsabilidade objetiva administrativa/civil"
        ],
        [
          "Pessoa natural",
          "Responsabilidade própria"
        ],
        [
          "PAR",
          "Apuração administrativa"
        ],
        [
          "Integridade",
          "Fator avaliado, não imunidade"
        ]
      ],
      "question": "A Lei 12.846 estabelece qual regime para a pessoa jurídica que pratica ato lesivo em seu interesse ou benefício?",
      "choices": [
        "A) Responsabilidade objetiva administrativa e civil.",
        "B) Responsabilidade penal automática da empresa por qualquer fato.",
        "C) Somente responsabilidade subjetiva de diretores.",
        "D) Ausência de responsabilidade se houver intermediário.",
        "E) Imunidade por código de ética."
      ],
      "answer": "A",
      "explanation": "O art. 2º define responsabilidade objetiva da pessoa jurídica, sem excluir apuração individual.",
      "sources": [
        [
          "Lei 12.846/2013 — Anticorrupção",
          "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm"
        ],
        [
          "Decreto 11.129/2022 — regulamentação da Lei Anticorrupção",
          "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11129.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.5-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.5-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.6": {
      "id": "G4.6",
      "titulo": "Conflitos de interesse e integridade",
      "title": "Conflito pode existir antes de haver vantagem",
      "angle": "Dilema ético",
      "subitens": "Legislação e Ética 1.2; Legislação e Ética 1.3; Legislação e Ética 1.4",
      "paragraphs": [
        "Um agente público participa da avaliação de uma contratação. Uma empresa concorrente pertence a pessoa com quem mantém relação privada relevante. Mesmo antes de qualquer decisão favorecida, surge risco de conflito entre interesse público e interesse privado.",
        "A Lei 12.813 de 2013 disciplina situações de conflito no Poder Executivo federal, com alcance e requisitos definidos nos seus dispositivos. Conflito é situação em que interesses privados podem comprometer o interesse coletivo ou influenciar de maneira indevida o exercício da função. Não depende necessariamente de dano ao erário ou recebimento de vantagem, conforme o art. 4. Uma declaração de conflito não prova automaticamente infração sancionável; é necessário avaliar situação e norma.",
        "Exemplos incluem uso ou divulgação indevida de informação privilegiada, atividade privada incompatível, participação em decisão que beneficie interesse relevante e outras hipóteses previstas na lei. As regras após desligamento têm escopo, condições e prazos próprios; não presuma impedimento universal.",
        "Medidas de prevenção podem envolver declarar interesse, consultar instância competente, afastar-se de decisão quando aplicável e preservar sigilo e rastreabilidade. A chefia não deve tratar divulgação informal como autorização para descumprimento de regra. Probidade e integridade exigem processo previsível e proteção de quem comunica irregularidades pelos canais previstos.",
        "Em concurso, diferencie risco de conflito, infração disciplinar e improbidade. Cada regime possui pressupostos próprios. O interesse institucional precisa prevalecer sobre privilégios e conveniências pessoais."
      ],
      "visual": [
        [
          "Situação",
          "Tratamento"
        ],
        [
          "Interesse privado",
          "Identificar e declarar"
        ],
        [
          "Decisão incompatível",
          "Impedimento conforme regra"
        ],
        [
          "Dúvida",
          "Consultar instância competente"
        ],
        [
          "Evidência",
          "Registrar providências"
        ]
      ],
      "question": "Para caracterizar situação de conflito de interesses nos termos da Lei 12.813, é necessariamente indispensável haver dano patrimonial comprovado?",
      "choices": [
        "A) Sim, em toda hipótese.",
        "B) Não; a situação pode existir independentemente de dano ou vantagem.",
        "C) Sim, desde que a chefia saiba.",
        "D) Sim, somente após ação penal.",
        "E) Não, porque a lei não disciplina conflito."
      ],
      "answer": "B",
      "explanation": "A lei explicita que a ocorrência de conflito independe de lesão ao patrimônio público e recebimento de vantagem.",
      "sources": [
        [
          "Constituição Federal — art. 37",
          "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"
        ],
        [
          "Lei 12.813/2013 — conflito de interesses (complemento)",
          "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12813.htm"
        ],
        [
          "Lei 8.112/1990 — texto compilado",
          "https://www.planalto.gov.br/ccivil_03/leis/l8112compilado.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.6-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.6-v2.pdf",
      "audio": null,
      "duracao": null
    },
    "G4.7": {
      "id": "G4.7",
      "titulo": "Acordos de leniência e programas de integridade",
      "title": "Cooperar não significa apagar o dano",
      "angle": "Negociação e evidência",
      "subitens": "Legislação e Ética 4.3; Legislação e Ética 5.2",
      "paragraphs": [
        "Uma pessoa jurídica envolvida em ato lesivo procura a autoridade para cooperar. Acordo de leniência, previsto no artigo 16 da Lei 12.846 e regulamentado no âmbito federal pelo Decreto 11.129, destina-se a obter colaboração efetiva na investigação e no processo, com identificação de outros envolvidos quando cabível e obtenção de informações e documentos comprobatórios.",
        "A celebração exige requisitos legais e regulamentares aplicáveis, inclusive cooperação efetiva e condições previstas para manifestação, cessação da participação e reconhecimento de responsabilidade nos termos correspondentes. Não é acordo automático por pedir desconto, nem autorização para continuar o ilícito. No Executivo federal, a CGU exerce competência conforme a lei e regulamentação, com arranjos institucionais previstos. A aplicação de benefícios depende do acordo e dos requisitos; a obrigação de reparar integralmente o dano não é afastada pela lei.",
        "Programa de integridade é conjunto efetivo de mecanismos internos para prevenir, detectar e corrigir desvios: compromisso da alta direção, avaliação de riscos, regras de conduta, controles, auditoria, canais de denúncia, tratamento de irregularidades e monitoramento, entre outros parâmetros do decreto. Não basta imprimir código de ética ou adquirir ferramenta.",
        "Em prova, distinga leniência de programa de integridade. A primeira é instrumento de colaboração e responsabilização; o segundo é estrutura contínua de prevenção, detecção e correção. Podem relacionar-se, inclusive em compromissos de aperfeiçoamento, mas não são a mesma coisa."
      ],
      "visual": [
        [
          "Instrumento",
          "Finalidade"
        ],
        [
          "Leniência",
          "Cooperação efetiva na apuração"
        ],
        [
          "Programa",
          "Prevenir, detectar e corrigir"
        ],
        [
          "Benefícios",
          "Condições legais e pactuadas"
        ],
        [
          "Reparação",
          "Obrigação preservada"
        ]
      ],
      "question": "Qual afirmação sobre leniência e integridade é correta?",
      "choices": [
        "A) Leniência elimina necessariamente todo dever de reparar.",
        "B) Código de ética impresso garante imunidade.",
        "C) Leniência exige colaboração efetiva; programa de integridade deve operar na prática.",
        "D) Programa de integridade é acordo penal automático.",
        "E) Qualquer empregado pode conceder leniência."
      ],
      "answer": "C",
      "explanation": "A cooperação deve produzir resultados previstos e a integridade exige implementação efetiva.",
      "sources": [
        [
          "Lei 12.846/2013 — Anticorrupção",
          "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm"
        ],
        [
          "Decreto 11.129/2022 — regulamentação da Lei Anticorrupção",
          "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11129.htm"
        ]
      ],
      "roteiro": "acervo/revisao/roteiros/G4.7-v2.txt",
      "pdf": "acervo/revisao/pdf/G4.7-v2.pdf",
      "audio": null,
      "duracao": null
    }
  },
  "simulados": [
    {
      "id": "bloco-01-edicao-2",
      "versao": 1,
      "titulo": "Bloco 1 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-01-edicao-2-q01",
          "numero": 1,
          "enunciado": "Um serviço apresenta falha de autorização, mas nenhum acesso indevido foi comprovado. Qual conclusão é tecnicamente adequada?",
          "alternativas": [
            "A) A falha já comprova vazamento de dados.",
            "B) A inexistência de incidente comprovado elimina o risco.",
            "C) A falha é uma vulnerabilidade; o risco exige avaliar ameaça, probabilidade e impacto.",
            "D) A consequência é necessariamente indisponibilidade.",
            "E) A existência de um alerta elimina a vulnerabilidade."
          ],
          "gabarito": "C) A falha é uma vulnerabilidade; o risco exige avaliar ameaça, probabilidade e impacto.",
          "comentario": "A fraqueza foi identificada, não o dano. A avaliação combina contexto, ameaça, probabilidade e consequências; um alerta é evidência a investigar, não remediação.",
          "capitulo": "1a.1",
          "subitens": [
            "1.1",
            "1.2",
            "1.3",
            "1.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q02",
          "numero": 2,
          "enunciado": "O risco residual de fraude continua acima do limite vigente após a implementação de controles. Qual providência é mais adequada?",
          "alternativas": [
            "A) Declarar o risco inerente aceito.",
            "B) Reavaliar o tratamento e encaminhar a decisão à alçada competente.",
            "C) Redefinir o limite sem aprovação.",
            "D) Encerrar o plano porque o controle está instalado.",
            "E) Transferir toda a responsabilidade ao fornecedor."
          ],
          "gabarito": "B) Reavaliar o tratamento e encaminhar a decisão à alçada competente.",
          "comentario": "A redução não satisfaz automaticamente o critério de aceitação. É preciso tratar o desvio conforme a governança, com evidência, responsável e decisão autorizada.",
          "capitulo": "1a.2",
          "subitens": [
            "1.3",
            "1.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q03",
          "numero": 3,
          "enunciado": "Uma matriz usa P × I; 1–2 baixo, 3–4 moderado e 6–9 alto. O risco residual tem P=2 e I=3. Qual conclusão procede?",
          "alternativas": [
            "A) 5, moderado pelo somatório.",
            "B) 6, baixo por ser residual.",
            "C) 3, moderado pelo impacto.",
            "D) 6, alto pela regra fornecida.",
            "E) 6%, probabilidade de incidente."
          ],
          "gabarito": "D) 6, alto pela regra fornecida.",
          "comentario": "Dois vezes três dá seis, nível alto nesse método. A nota ordinal não é porcentagem, e risco residual pode ser alto.",
          "capitulo": "1a.3",
          "subitens": [
            "1.3",
            "1.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q04",
          "numero": 4,
          "enunciado": "Uma varredura de 100 ativos conhecidos terminou com 80 resultados válidos. Os demais falharam na autenticação. Qual interpretação é correta?",
          "alternativas": [
            "A) Os 100 foram validados.",
            "B) Os 20 restantes são falsos positivos.",
            "C) A cobertura válida é de 80%; os outros 20 exigem nova avaliação.",
            "D) Todo resultado autenticado garante ausência de falhas.",
            "E) O denominador deve excluir os 20 automaticamente."
          ],
          "gabarito": "C) A cobertura válida é de 80%; os outros 20 exigem nova avaliação.",
          "comentario": "Ausência de resultado não é evidência de segurança. Relate a cobertura sobre o universo definido, trate a lacuna e reavalie.",
          "capitulo": "1b.1",
          "subitens": [
            "1.1",
            "1.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q05",
          "numero": 5,
          "enunciado": "A falha X possui CVSS Base 9,8 em laboratório isolado; Y possui 8,2 em serviço público crítico e consta no KEV. Qual decisão é defensável?",
          "alternativas": [
            "A) Corrigir sempre X antes de Y.",
            "B) Priorizar Y justificando exposição, exploração e impacto, sem abandonar X.",
            "C) Declarar ambos explorados no banco.",
            "D) Usar EPSS como valor de perda financeira.",
            "E) Ignorar Y porque a severidade não é crítica."
          ],
          "gabarito": "B) Priorizar Y justificando exposição, exploração e impacto, sem abandonar X.",
          "comentario": "A prioridade depende do risco institucional e das evidências; a nota Base não determina isoladamente a fila de tratamento.",
          "capitulo": "1b.2",
          "subitens": [
            "1.2",
            "1.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q06",
          "numero": 6,
          "enunciado": "Uma vulnerabilidade segue presente, mas um controle de rede restringe o acesso externo. O responsável deve:",
          "alternativas": [
            "A) Encerrar como eliminada.",
            "B) Registrar mitigação, avaliar o residual e manter tratamento ou decisão formal.",
            "C) Remover o registro de ativo.",
            "D) Assumir que a rede interna é confiável.",
            "E) Classificar o achado como falso positivo."
          ],
          "gabarito": "B) Registrar mitigação, avaliar o residual e manter tratamento ou decisão formal.",
          "comentario": "O bloqueio modifica exposição; não comprova a remoção da condição vulnerável. A baixa exige critérios e evidência.",
          "capitulo": "1b.3",
          "subitens": [
            "1.1",
            "1.7",
            "1.8"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q07",
          "numero": 7,
          "enunciado": "Uma falha estrutural e uma ação adversarial podem interromper o mesmo serviço. O impacto estimado é igual. Qual critério permite priorizá-las corretamente?",
          "alternativas": [
            "A) A ameaça adversarial é sempre prioritária.",
            "B) O impacto igual obriga prioridade igual.",
            "C) A origem elimina a necessidade de examinar controles.",
            "D) Compare probabilidade, evidências, exposição e controles de cada cenário.",
            "E) Descarte a ameaça ainda não materializada."
          ],
          "gabarito": "D) Compare probabilidade, evidências, exposição e controles de cada cenário.",
          "comentario": "Classificação descreve natureza e orienta evidências; prioridade depende do risco de cada cenário.",
          "capitulo": "1b.4",
          "subitens": [
            "1.1",
            "1.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q08",
          "numero": 8,
          "enunciado": "Um banco contrata seguro para despesas de recuperação, mantendo obrigações de continuidade e atendimento. O seguro representa:",
          "alternativas": [
            "A) Evitação integral.",
            "B) Eliminação da origem da ameaça.",
            "C) Redução garantida da probabilidade de ataque.",
            "D) Aceitação automática.",
            "E) Transferência parcial de consequências."
          ],
          "gabarito": "E) Transferência parcial de consequências.",
          "comentario": "O seguro redistribui perdas cobertas; impactos e obrigações não cobertos permanecem com a instituição.",
          "capitulo": "1c.1",
          "subitens": [
            "1.3",
            "1.4",
            "1.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q09",
          "numero": 9,
          "enunciado": "O executor registrou a ação como concluída, mas o teste de sucesso definido no plano falhou. Qual conduta é apropriada?",
          "alternativas": [
            "A) Baixar a ação porque foi executada.",
            "B) Reclassificar o risco sem evidência.",
            "C) Registrar a falha, reavaliar o risco e manter acompanhamento até decisão fundamentada.",
            "D) Prorrogar a exceção automaticamente.",
            "E) Atribuir a aceitação ao executor por padrão."
          ],
          "gabarito": "C) Registrar a falha, reavaliar o risco e manter acompanhamento até decisão fundamentada.",
          "comentario": "A execução não comprova o resultado. O desvio deve permanecer registrado e tratado conforme a alçada e os critérios.",
          "capitulo": "1c.2",
          "subitens": [
            "1.3",
            "1.4",
            "1.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-01-edicao-2-q10",
          "numero": 10,
          "enunciado": "Uma unidade atingiu 98% de correções no prazo, mas manteve serviços críticos expostos com achados prioritários vencidos. Qual ação é mais adequada?",
          "alternativas": [
            "A) Declarar risco baixo pelo KPI.",
            "B) Monitorar KRI por criticidade e exposição, além do KPI de execução.",
            "C) Substituir KRI por quantidade total de chamados fechados.",
            "D) Excluir ativos críticos do denominador.",
            "E) Usar SLA como sinônimo de risco residual."
          ],
          "gabarito": "B) Monitorar KRI por criticidade e exposição, além do KPI de execução.",
          "comentario": "KPI e KRI respondem a perguntas diferentes. O risco concentrado precisa aparecer na avaliação e orientar prioridade.",
          "capitulo": "1c.3",
          "subitens": [
            "1.6",
            "1.7",
            "1.8"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Um banco fictício encontra um serviço de homologação exposto e sem responsável no inventário. A ferramenta indica uma versão possivelmente vulnerável. A próxima janela de manutenção é em sete dias. O serviço recebe dados fictícios, mas compartilha uma dependência com o ambiente de produção.\n\nProponha uma sequência de ações. Distinga alerta de achado confirmado, justifique a prioridade, indique uma medida provisória e descreva o plano, as evidências para fechar o chamado e um indicador de risco. Explicite as informações que faltam.",
        "limite_linhas": 30,
        "criterios": [
          "Diagnóstico. Registrar o ativo, atribuir responsável e conferir versão, configuração e comunicado do fornecedor. Manter o status inconclusivo até reunir evidência.",
          "Avaliação. Confirmar a dependência compartilhada e as consequências para produção. Levar em conta a exposição, a criticidade e os controles existentes. Declarar o que ainda está em investigação.",
          "Tratamento. Restringir o acesso dentro do escopo autorizado e verificar o efeito em homologação e produção. Registrar responsável, prazo, critério de aceitação, dependências e condição de retorno.",
          "Acompanhamento. Confirmar a versão ou configuração ativa após a intervenção e testar a dependência compartilhada. Medir quantos ativos expostos com dependência crítica ainda têm achados prioritários abertos, com responsável e limiar."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-01-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-01-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-02-edicao-2",
      "versao": 1,
      "titulo": "Bloco 2 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-02-edicao-2-q01",
          "numero": 1,
          "enunciado": "As equipes revisam juntas a emulação e o alerta, aprimoram a regra e repetem o cenário autorizado. A atividade exemplifica principalmente:",
          "alternativas": [
            "A) Purple Team.",
            "B) Gestão passiva de inventário.",
            "C) Aceitação de risco.",
            "D) Teste de disponibilidade exclusivamente.",
            "E) Eliminação da necessidade de Blue Team."
          ],
          "gabarito": "A) Purple Team.",
          "comentario": "A prática integra observações de emulação e defesa para validar melhorias; não exige uma terceira equipe permanente.",
          "capitulo": "2a.1",
          "subitens": [
            "2.1"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q02",
          "numero": 2,
          "enunciado": "Um relatório associa um comportamento a T1087.002. Qual afirmação está correta?",
          "alternativas": [
            "A) O código comprova a identidade do atacante.",
            "B) O código é o hash de uma amostra.",
            "C) O código determina a posição cronológica obrigatória do evento.",
            "D) O código classifica uma subtécnica de descoberta de contas de domínio.",
            "E) Uma detecção da técnica prova cobertura de qualquer procedimento."
          ],
          "gabarito": "D) O código classifica uma subtécnica de descoberta de contas de domínio.",
          "comentario": "A classificação fornece vocabulário de comportamento; contexto e evidências determinam detecção, atribuição e cobertura.",
          "capitulo": "2a.2",
          "subitens": [
            "2.3",
            "2.6"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual afirmação distingue corretamente STIX, TAXII e IOC?",
          "alternativas": [
            "A) STIX representa inteligência; TAXII permite intercâmbio; um IOC exige contexto.",
            "B) TAXII calcula a severidade CVSS.",
            "C) Toda correspondência com IOC comprova invasão.",
            "D) STIX e TAXII são sensores de endpoint.",
            "E) IOC é sinônimo de técnica MITRE."
          ],
          "gabarito": "A) STIX representa inteligência; TAXII permite intercâmbio; um IOC exige contexto.",
          "comentario": "STIX estrutura os dados e TAXII os transporta; indicadores são pistas interpretadas com evidências e validade.",
          "capitulo": "2a.3",
          "subitens": [
            "2.4",
            "2.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q04",
          "numero": 4,
          "enunciado": "Um evento de teste apareceu no coletor, mas não gerou o alerta esperado. Qual conclusão é adequada?",
          "alternativas": [
            "A) Todos os controles funcionaram.",
            "B) Não houve coleta.",
            "C) A coleta foi confirmada; a detecção esperada falhou e precisa de avaliação.",
            "D) O incidente real está comprovado.",
            "E) O teste deve ser descartado sem registro."
          ],
          "gabarito": "C) A coleta foi confirmada; a detecção esperada falhou e precisa de avaliação.",
          "comentario": "Cada objetivo requer evidência própria. Registre a lacuna de detecção, trate a causa e reteste.",
          "capitulo": "2a.4",
          "subitens": [
            "2.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q05",
          "numero": 5,
          "enunciado": "A fonte de logs de um sistema crítico ficou indisponível e o SOC exibiu zero alertas dessa fonte. Qual tratamento é tecnicamente correto?",
          "alternativas": [
            "A) Certificar ausência de incidentes.",
            "B) Registrar lacuna, restaurar coleta e buscar outras evidências do período.",
            "C) Registrar falso positivo de todos os eventos.",
            "D) Encerrar a investigação automaticamente.",
            "E) Atribuir a falha à equipe vermelha sem evidência."
          ],
          "gabarito": "B) Registrar lacuna, restaurar coleta e buscar outras evidências do período.",
          "comentario": "A ausência de dados limita a conclusão. Restaure a visibilidade, examine o período e registre a incerteza.",
          "capitulo": "2b.1",
          "subitens": [
            "2.7",
            "2.11"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q06",
          "numero": 6,
          "enunciado": "Uma plataforma correlaciona autenticação e eventos de acesso; outra rotina enriquece o alerta e solicita aprovação antes da contenção. As funções predominantes são, respectivamente:",
          "alternativas": [
            "A) EDR e NDR.",
            "B) SOAR e SIEM.",
            "C) CTI e CVSS.",
            "D) SIEM e SOAR.",
            "E) NDR e gestão de patches."
          ],
          "gabarito": "D) SIEM e SOAR.",
          "comentario": "Correlação pertence à função típica de SIEM; coordenação de ações e aprovações caracteriza SOAR. Produtos podem integrar as duas.",
          "capitulo": "2b.2",
          "subitens": [
            "2.8"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q07",
          "numero": 7,
          "enunciado": "A rede registrou uma comunicação suspeita. A investigação precisa identificar o processo da estação que iniciou o fluxo. Qual recurso é mais apropriado?",
          "alternativas": [
            "A) Somente o catálogo CVE.",
            "B) Somente a matriz de riscos.",
            "C) Telemetria de endpoint, caso o sensor tenha registrado a associação.",
            "D) O catálogo KEV.",
            "E) Exclusivamente o SLA de atendimento."
          ],
          "gabarito": "C) Telemetria de endpoint, caso o sensor tenha registrado a associação.",
          "comentario": "A associação entre processo e conexão exige evidência de endpoint. A disponibilidade da informação depende do sensor e de sua cobertura.",
          "capitulo": "2b.3",
          "subitens": [
            "2.8"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q08",
          "numero": 8,
          "enunciado": "Os logs preservados usam referências de horário distintas. Qual procedimento mantém a cadeia de evidências?",
          "alternativas": [
            "A) Reescrever originais para equalizar horários.",
            "B) Descartar registros divergentes.",
            "C) Usar apenas captura de tela.",
            "D) Preservar originais; normalizar cópias de análise documentando ajustes.",
            "E) Usar hash para determinar autoria."
          ],
          "gabarito": "D) Preservar originais; normalizar cópias de análise documentando ajustes.",
          "comentario": "Preservar os valores originais sustenta verificabilidade; a normalização deve ocorrer de modo documentado no material de análise.",
          "capitulo": "2c.1",
          "subitens": [
            "2.9"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q09",
          "numero": 9,
          "enunciado": "Qual alternativa caracteriza corretamente a SP 800-61 Rev. 3?",
          "alternativas": [
            "A) Exige ignorar o risco antes da detecção.",
            "B) Integra resposta a incidentes ao CSF 2.0; preparação em Govern, Identify e Protect, resposta em Detect, Respond e Recover.",
            "C) Mantém a estrutura da revisão 2 como única sequência obrigatória.",
            "D) Define recuperação como prova automática de erradicação.",
            "E) Exclui melhoria contínua."
          ],
          "gabarito": "B) Integra resposta a incidentes ao CSF 2.0; preparação em Govern, Identify e Protect, resposta em Detect, Respond e Recover.",
          "comentario": "A revisão de 2025 integra preparação, resposta e melhoria à gestão de riscos; as atividades técnicas continuam relevantes.",
          "capitulo": "2c.2",
          "subitens": [
            "2.10"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-02-edicao-2-q10",
          "numero": 10,
          "enunciado": "Em teste com 40 ocorrências relevantes, uma regra detectou 32 e gerou mais 8 alertas indevidos. Qual afirmação é correta?",
          "alternativas": [
            "A) A precisão é 100%.",
            "B) Não houve falsos negativos.",
            "C) A precisão e a sensibilidade são 80% neste exemplo.",
            "D) Menos alertas garante maior cobertura.",
            "E) MTTR tem uma definição universal."
          ],
          "gabarito": "C) A precisão e a sensibilidade são 80% neste exemplo.",
          "comentario": "32/(32+8) = 80% para precisão; 32/(32+8) = 80% para sensibilidade neste conjunto. Os denominadores são conceitualmente diferentes.",
          "capitulo": "2c.3",
          "subitens": [
            "2.9",
            "2.11"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "A equipe de um banco fictício recebeu um alerta de uso incomum de uma identidade em seu serviço de pagamentos. Uma fonte de rede está indisponível e há dúvida sobre o horário de parte dos logs. Uma manutenção autorizada também ocorreu naquele dia.\n\nDescreva a triagem e a preservação de evidências, os critérios para classificar a ocorrência, a decisão de escalonamento e as verificações que sustentariam uma eventual contenção e recuperação. Indique como avaliar uma melhoria de detecção a partir da ocorrência.",
        "limite_linhas": 30,
        "criterios": [
          "Triagem. Cruzar os registros disponíveis com o contexto de identidade, serviço e manutenção. Registrar confiança, hipótese e lacuna de rede.",
          "Evidências. Preservar os registros originais, verificar fusos e relógios, documentar origem, horário, acesso e manuseio. Usar cópia para unificar a linha do tempo.",
          "Resposta. Classificar e escalar por gravidade, impacto potencial, alcance e critérios internos. Caso autorizada, conter proporcionalmente, tratar a causa confirmada e validar o serviço com testes e monitoramento.",
          "Melhoria. Restabelecer a fonte, revisar o contexto de manutenção na detecção e medir se os eventos relevantes seguem visíveis em verificações representativas."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-02-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-02-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-03-edicao-2",
      "versao": 1,
      "titulo": "Bloco 3 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-03-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual artefato demonstra melhor a integração de uma ameaça identificada no desenho ao desenvolvimento?",
          "alternativas": [
            "A) Um gráfico de linhas de código.",
            "B) A aprovação informal de um desenvolvedor.",
            "C) Um teste de autorização associado ao requisito e à ameaça.",
            "D) A quantidade de reuniões realizadas.",
            "E) Apenas um relatório de produção sem contexto."
          ],
          "gabarito": "C) Um teste de autorização associado ao requisito e à ameaça.",
          "comentario": "O vínculo entre cenário, requisito, teste e evidência permite verificar a mitigação. Métricas de volume não demonstram o controle.",
          "capitulo": "3a.1",
          "subitens": [
            "3.1",
            "3.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q02",
          "numero": 2,
          "enunciado": "Um usuário autenticado consegue consultar contratos de terceiros. Qual medida enfrenta a causa principal?",
          "alternativas": [
            "A) Aumentar o tamanho mínimo da senha.",
            "B) Ocultar o parâmetro na tela.",
            "C) Acrescentar um captcha a todo acesso.",
            "D) Verificar no servidor a autorização para o contrato solicitado.",
            "E) Ativar compactação de respostas."
          ],
          "gabarito": "D) Verificar no servidor a autorização para o contrato solicitado.",
          "comentario": "A autenticação comprova identidade; a autorização por objeto decide se ela pode acessar o recurso.",
          "capitulo": "3a.2",
          "subitens": [
            "3.1",
            "3.3",
            "3.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual técnica é mais diretamente voltada a identificar dependências de terceiros com versões vulneráveis?",
          "alternativas": [
            "A) DAST.",
            "B) SCA.",
            "C) Entrevista de usuário.",
            "D) Teste de carga.",
            "E) Rollback."
          ],
          "gabarito": "B) SCA.",
          "comentario": "SCA inventaria e analisa componentes de software; pode ser combinada com outras técnicas.",
          "capitulo": "3a.3",
          "subitens": [
            "3.2",
            "3.3",
            "3.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q04",
          "numero": 4,
          "enunciado": "A característica central do CodeQL é:",
          "alternativas": [
            "A) Fazer exclusivamente varredura de portas.",
            "B) Substituir a revisão humana.",
            "C) Executar pentest externo por padrão.",
            "D) Gerenciar certificados digitais.",
            "E) Consultar uma representação do código para identificar padrões e fluxos."
          ],
          "gabarito": "E) Consultar uma representação do código para identificar padrões e fluxos.",
          "comentario": "As consultas identificam propriedades do código e podem dar origem a alertas de code scanning.",
          "capitulo": "3b.1",
          "subitens": [
            "3.2",
            "3.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q05",
          "numero": 5,
          "enunciado": "O Security Hotspot representa necessariamente uma vulnerabilidade confirmada?",
          "alternativas": [
            "A) Não; indica código sensível que exige avaliação contextual.",
            "B) Sim; sempre deve ter o mesmo nível de risco.",
            "C) Sim; prova que houve exploração.",
            "D) Não; deve ser ignorado.",
            "E) Sim; somente em código compilado."
          ],
          "gabarito": "A) Não; indica código sensível que exige avaliação contextual.",
          "comentario": "A revisão contextual determina se existe problema e qual tratamento é adequado.",
          "capitulo": "3b.2",
          "subitens": [
            "3.2",
            "3.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q06",
          "numero": 6,
          "enunciado": "Qual combinação reduz melhor o risco de uma mudança não aprovada chegar à produção?",
          "alternativas": [
            "A) Repositório privado apenas.",
            "B) Pull request com revisão independente, checks exigidos e proteção do deploy.",
            "C) Permissão administrativa para todos.",
            "D) Logs sem retenção.",
            "E) Desativar a revisão automatizada."
          ],
          "gabarito": "B) Pull request com revisão independente, checks exigidos e proteção do deploy.",
          "comentario": "A proteção precisa integrar código, automação e ambiente de publicação.",
          "capitulo": "3b.3",
          "subitens": [
            "3.4",
            "3.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q07",
          "numero": 7,
          "enunciado": "O assistente lê um PDF com instruções para transferir dados. Qual defesa reduz diretamente o impacto?",
          "alternativas": [
            "A) Considerar todos os PDFs confiáveis.",
            "B) Aumentar a criatividade do modelo.",
            "C) Restringir ferramentas e validar autorizações fora do modelo.",
            "D) Registrar o documento integralmente em todo log.",
            "E) Tornar o prompt secreto o único controle."
          ],
          "gabarito": "C) Restringir ferramentas e validar autorizações fora do modelo.",
          "comentario": "A autorização e os limites de execução devem ser impostos por mecanismos externos ao modelo.",
          "capitulo": "3c.1",
          "subitens": [
            "3.6",
            "3.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q08",
          "numero": 8,
          "enunciado": "No AI RMF, qual função caracteriza contexto, finalidade e riscos do sistema?",
          "alternativas": [
            "A) Manage exclusivamente.",
            "B) Encrypt.",
            "C) Deploy.",
            "D) Map.",
            "E) Backup."
          ],
          "gabarito": "D) Map.",
          "comentario": "Map contextualiza o sistema e seus riscos; Measure avalia, Manage trata e Govern sustenta as demais.",
          "capitulo": "3c.2",
          "subitens": [
            "3.7",
            "3.9"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-03-edicao-2-q09",
          "numero": 9,
          "enunciado": "A introdução de exemplos adulterados no conjunto de treinamento caracteriza principalmente:",
          "alternativas": [
            "A) Envenenamento de dados.",
            "B) Redundância.",
            "C) Rotação de credenciais.",
            "D) Criptografia de transporte.",
            "E) Balanceamento."
          ],
          "gabarito": "A) Envenenamento de dados.",
          "comentario": "A ameaça visa alterar o comportamento aprendido a partir da manipulação dos dados.",
          "capitulo": "3c.3",
          "subitens": [
            "3.6",
            "3.8",
            "3.9"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Um portal de consulta é lançado com testes automatizados verdes. Uma revisão posterior encontra ausência de autorização por objeto e um assistente de IA que recupera documentos internos e possui ferramentas de escrita. Proponha controles no desenho, pipeline, aplicação e uso da IA, indicando evidências e limites de cada medida.",
        "limite_linhas": 30,
        "criterios": [
          "Relacionar fronteiras de confiança e autorização por objeto a requisitos e testes negativos.",
          "Combinar SAST, análise de dependências, testes em execução e revisão contextual sem tratar ausência de alerta como garantia.",
          "Proteger revisão, pipeline e permissões de deploy; preservar evidência de versão e validação.",
          "Limitar ferramentas e dados da IA, verificar autorização fora do modelo, prever supervisão e monitoramento."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-03-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-03-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-06-edicao-2",
      "versao": 1,
      "titulo": "Bloco 6 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-06-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual mecanismo permite verificar uma assinatura sem entregar a chave de assinatura ao verificador?",
          "alternativas": [
            "A) Hash isolado.",
            "B) Assinatura digital com chave pública.",
            "C) Cifragem simétrica sem autenticação.",
            "D) Compactação.",
            "E) Codificação Base64."
          ],
          "gabarito": "B) Assinatura digital com chave pública.",
          "comentario": "Usa-se a chave pública correspondente para verificar a assinatura gerada com a privada.",
          "capitulo": "6a.1",
          "subitens": [
            "6.1"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q02",
          "numero": 2,
          "enunciado": "Qual cenário exemplifica coleta agora e decifragem futura?",
          "alternativas": [
            "A) Perder acesso por falta de backup.",
            "B) Guardar somente documentos públicos.",
            "C) Arquivar tráfego protegido por mecanismo vulnerável visando futura quebra.",
            "D) Rotacionar chaves após incidente.",
            "E) Verificar uma assinatura moderna."
          ],
          "gabarito": "C) Arquivar tráfego protegido por mecanismo vulnerável visando futura quebra.",
          "comentario": "O atacante conserva material cifrado na expectativa de obter capacidade de decifrá-lo posteriormente.",
          "capitulo": "6a.2",
          "subitens": [
            "6.1",
            "6.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual associação está correta?",
          "alternativas": [
            "A) ML-KEM é assinatura baseada em hash.",
            "B) SLH-DSA encapsula chaves.",
            "C) FIPS 204 define AES.",
            "D) ML-DSA é assinatura digital.",
            "E) FIPS 203 é algoritmo de compactação."
          ],
          "gabarito": "D) ML-DSA é assinatura digital.",
          "comentario": "ML-DSA corresponde ao FIPS 204 e tem finalidade de assinatura digital.",
          "capitulo": "6a.3",
          "subitens": [
            "6.3"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q04",
          "numero": 4,
          "enunciado": "Qual critério auxilia a priorização de migração pós-quântica?",
          "alternativas": [
            "A) Ordem alfabética dos serviços.",
            "B) Quantidade de desenvolvedores.",
            "C) Cor da interface.",
            "D) Gosto pessoal do fornecedor.",
            "E) Duração do sigilo e dependência de algoritmo vulnerável."
          ],
          "gabarito": "E) Duração do sigilo e dependência de algoritmo vulnerável.",
          "comentario": "A exposição futura e o tempo necessário à migração são elementos relevantes de risco.",
          "capitulo": "6a.4",
          "subitens": [
            "6.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q05",
          "numero": 5,
          "enunciado": "Qual propriedade caracteriza um desenho com chave privada não exportável no HSM?",
          "alternativas": [
            "A) A assinatura pode ocorrer no módulo sem entregar a chave em claro.",
            "B) Todos os usuários podem assinar.",
            "C) O módulo dispensa autenticação.",
            "D) O sistema se torna imune a indisponibilidade.",
            "E) A aplicação deixa de ter riscos."
          ],
          "gabarito": "A) A assinatura pode ocorrer no módulo sem entregar a chave em claro.",
          "comentario": "A operação pode ser realizada dentro da fronteira criptográfica, sujeita às políticas de uso.",
          "capitulo": "6b.1",
          "subitens": [
            "6.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q06",
          "numero": 6,
          "enunciado": "Após rotacionar uma chave usada para cifrar dados históricos, qual medida evita perda indevida?",
          "alternativas": [
            "A) Publicar a chave anterior.",
            "B) Planejar proteção e acesso autorizado ao legado ou recifragem controlada.",
            "C) Apagar todos os backups.",
            "D) Reutilizar sempre a chave exposta.",
            "E) Desativar o controle de acesso."
          ],
          "gabarito": "B) Planejar proteção e acesso autorizado ao legado ou recifragem controlada.",
          "comentario": "Rotação não equivale automaticamente a destruição; o ciclo de vida considera os usos legítimos restantes.",
          "capitulo": "6b.2",
          "subitens": [
            "6.6"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q07",
          "numero": 7,
          "enunciado": "O que é mais adequado quando a aplicação precisa assinar com chave não exportável?",
          "alternativas": [
            "A) Copiar a chave em log.",
            "B) Distribuir a chave à equipe.",
            "C) Solicitar a assinatura pela interface autorizada do módulo.",
            "D) Desativar a autenticação.",
            "E) Exportar secretamente para o servidor."
          ],
          "gabarito": "C) Solicitar a assinatura pela interface autorizada do módulo.",
          "comentario": "A interface deve permitir o uso autorizado dentro da fronteira criptográfica.",
          "capitulo": "6b.3",
          "subitens": [
            "6.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q08",
          "numero": 8,
          "enunciado": "Qual objetivo é central ao PAM?",
          "alternativas": [
            "A) Dar privilégios permanentes a todos.",
            "B) Substituir o HSM em assinaturas.",
            "C) Eliminar logs administrativos.",
            "D) Governar, proteger e rastrear acessos privilegiados.",
            "E) Aumentar a quantidade de contas compartilhadas."
          ],
          "gabarito": "D) Governar, proteger e rastrear acessos privilegiados.",
          "comentario": "PAM controla o ciclo de acesso privilegiado e promove responsabilização individual.",
          "capitulo": "6c.1",
          "subitens": [
            "6.8",
            "6.9"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-06-edicao-2-q09",
          "numero": 9,
          "enunciado": "Qual medida limita duração, e não somente extensão do privilégio?",
          "alternativas": [
            "A) Senha com vinte caracteres.",
            "B) Cofre sem prazo.",
            "C) Grupo administrador permanente.",
            "D) Logs de rede.",
            "E) Concessão just in time com expiração."
          ],
          "gabarito": "E) Concessão just in time com expiração.",
          "comentario": "JIT limita o tempo no qual determinada autorização privilegiada está ativa.",
          "capitulo": "6c.2",
          "subitens": [
            "6.10",
            "6.11"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Um serviço de assinatura depende de chaves privadas em arquivos e mecanismos assimétricos clássicos. Os documentos exigem preservação de longo prazo. Proponha estratégia de proteção de chaves, migração pós-quântica e controle de acesso administrativo.",
        "limite_linhas": 30,
        "criterios": [
          "Distinguir assinatura, estabelecimento de chaves e cifragem; analisar risco quântico por uso e vida útil.",
          "Mapear inventário e dependências, priorizar migração e testar interoperabilidade.",
          "Desenhar utilização de HSM/KMS e ciclo de vida, disponibilidade e auditoria.",
          "Definir PAM, autorização just in time, MFA e monitoramento de sessões."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-06-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-06-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-07-edicao-2",
      "versao": 1,
      "titulo": "Bloco 7 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-07-edicao-2-q01",
          "numero": 1,
          "enunciado": "Um sistema interrompe uma sessão comprometida após alerta validado. A ação é principalmente:",
          "alternativas": [
            "A) Inventário.",
            "B) Planejamento orçamentário.",
            "C) Exclusivamente preventiva.",
            "D) Geração de hash.",
            "E) Responsiva."
          ],
          "gabarito": "E) Responsiva.",
          "comentario": "A interrupção reage ao evento identificado; o alerta que a precede é detectivo.",
          "capitulo": "7a.1",
          "subitens": [
            "7.1"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-07-edicao-2-q02",
          "numero": 2,
          "enunciado": "Qual desenho exemplifica defesa em profundidade?",
          "alternativas": [
            "A) Firewall, identidade de serviço, autorização no aplicativo e monitoramento complementares.",
            "B) Somente perímetro de rede.",
            "C) Uma credencial coletiva para todas as camadas.",
            "D) Todos os controles dependentes de um bypass comum.",
            "E) Apenas backups testados."
          ],
          "gabarito": "A) Firewall, identidade de serviço, autorização no aplicativo e monitoramento complementares.",
          "comentario": "Camadas complementares reduzem a dependência de uma única barreira.",
          "capitulo": "7a.2",
          "subitens": [
            "7.2",
            "7.3"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-07-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual evidência verifica melhor o funcionamento da revisão de acessos?",
          "alternativas": [
            "A) O título da política.",
            "B) Amostras dos acessos revisados e revogações comprovadas.",
            "C) Uma apresentação do fornecedor.",
            "D) O orçamento anual.",
            "E) A existência do organograma."
          ],
          "gabarito": "B) Amostras dos acessos revisados e revogações comprovadas.",
          "comentario": "Amostras e evidências de execução permitem verificar a operação, e não só o desenho.",
          "capitulo": "7a.3",
          "subitens": [
            "7.4",
            "7.6",
            "7.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-07-edicao-2-q04",
          "numero": 4,
          "enunciado": "Qual critério é mais adequado na seleção de solução de segurança?",
          "alternativas": [
            "A) Maior número de funcionalidades anunciado.",
            "B) Marca mais popular.",
            "C) Requisitos verificáveis, risco, custo total e capacidade de operação.",
            "D) Menor preço independentemente da cobertura.",
            "E) Escolha sem teste."
          ],
          "gabarito": "C) Requisitos verificáveis, risco, custo total e capacidade de operação.",
          "comentario": "A seleção deve conciliar aderência ao contexto, redução de risco e viabilidade.",
          "capitulo": "7a.4",
          "subitens": [
            "7.5",
            "7.8"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-07-edicao-2-q05",
          "numero": 5,
          "enunciado": "A BIA tem como foco principal:",
          "alternativas": [
            "A) Explorar falhas.",
            "B) Escolher senhas.",
            "C) Substituir o inventário.",
            "D) Identificar consequências da interrupção e dependências críticas.",
            "E) Calcular somente probabilidade de ataque."
          ],
          "gabarito": "D) Identificar consequências da interrupção e dependências críticas.",
          "comentario": "BIA avalia impactos da interrupção ao longo do tempo e necessidades de continuidade.",
          "capitulo": "7b.1",
          "subitens": [
            "7.9",
            "7.10"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-07-edicao-2-q06",
          "numero": 6,
          "enunciado": "Após falha às 15h, o serviço retorna às 16h, e recupera dados até 14h40. Qual resultado?",
          "alternativas": [
            "A) RTO observado de 20 minutos, perda de 1h.",
            "B) Tempo de 1h, perda de 1h.",
            "C) Tempo de 20 minutos, perda zero.",
            "D) Tempo de 1h, perda zero.",
            "E) Tempo de recuperação de 1h e janela de perda de 20 minutos."
          ],
          "gabarito": "E) Tempo de recuperação de 1h e janela de perda de 20 minutos.",
          "comentario": "O tempo mede interrupção até retomada; a janela mede diferença entre falha e último estado recuperado.",
          "capitulo": "7b.2",
          "subitens": [
            "7.10",
            "7.11"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-07-edicao-2-q07",
          "numero": 7,
          "enunciado": "Qual prática demonstra melhor a capacidade de recuperação?",
          "alternativas": [
            "A) Restauração testada, com integridade, dependências e RTO/RPO aferidos.",
            "B) Somente relatório de cópia concluída.",
            "C) Replicação sem histórico.",
            "D) Backup acessível por qualquer administrador.",
            "E) Desativar retenção."
          ],
          "gabarito": "A) Restauração testada, com integridade, dependências e RTO/RPO aferidos.",
          "comentario": "Um teste verifica se o dado e o processo realmente podem ser recuperados dentro dos objetivos.",
          "capitulo": "7b.3",
          "subitens": [
            "7.11",
            "7.12"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Uma interrupção afeta um serviço que precisa retomar em duas horas e admite perda de quinze minutos de dados. O backup foi realizado, mas a restauração nunca foi testada. Proponha plano de continuidade, controles e critérios de investimento.",
        "limite_linhas": 30,
        "criterios": [
          "Distinguir BIA, RTO e RPO, mapear dependências e objetivo do processo.",
          "Integrar PCN e PRD, estratégia de backup e recuperação testada.",
          "Combinar controles preventivos, detectivos e responsivos com evidências.",
          "Priorizar investimentos conforme risco, requisitos e resultado verificado."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-07-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-07-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-08-edicao-2",
      "versao": 1,
      "titulo": "Bloco 8 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-08-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual afirmação caracteriza corretamente o PPSI 2.0?",
          "alternativas": [
            "A) Sistema de criptografia comercial.",
            "B) Programa de elevação de maturidade e resiliência no âmbito do SISP.",
            "C) Substituto automático da LGPD.",
            "D) Certificação de todo banco.",
            "E) Produto de resposta a malware."
          ],
          "gabarito": "B) Programa de elevação de maturidade e resiliência no âmbito do SISP.",
          "comentario": "O PPSI orienta privacidade e segurança com governança, controles e acompanhamento no âmbito definido.",
          "capitulo": "8a.1",
          "subitens": [
            "8.1",
            "8.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-08-edicao-2-q02",
          "numero": 2,
          "enunciado": "Uma política de backup aprovada prova, sozinha, a efetividade da medida?",
          "alternativas": [
            "A) Sim, se tem assinatura.",
            "B) Sim, se segue um modelo.",
            "C) Não; é necessário verificar implementação e evidência.",
            "D) Sim, se contém logotipo.",
            "E) Não, porque políticas são inúteis."
          ],
          "gabarito": "C) Não; é necessário verificar implementação e evidência.",
          "comentario": "A política é evidência de desenho e orientação, não prova integral do funcionamento.",
          "capitulo": "8a.2",
          "subitens": [
            "8.2",
            "8.3"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-08-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual ação melhor transforma avaliação de maturidade em melhoria?",
          "alternativas": [
            "A) Publicar a nota e interromper acompanhamento.",
            "B) Comparar notas sem escopo.",
            "C) Comprar ferramenta sem diagnóstico.",
            "D) Priorizar lacunas por risco, pactuar ação e verificar evidência.",
            "E) Atribuir nota máxima por documentação."
          ],
          "gabarito": "D) Priorizar lacunas por risco, pactuar ação e verificar evidência.",
          "comentario": "O diagnóstico deve orientar ação concreta, responsável e acompanhamento.",
          "capitulo": "8a.3",
          "subitens": [
            "8.3",
            "8.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-08-edicao-2-q04",
          "numero": 4,
          "enunciado": "Qual instrumento de 2025 organiza a estratégia vinculada aos objetivos da PNCiber?",
          "alternativas": [
            "A) LGPD.",
            "B) PPSI como lei geral.",
            "C) Código Penal.",
            "D) Plano de backup local.",
            "E) E-Ciber."
          ],
          "gabarito": "E) E-Ciber.",
          "comentario": "O Decreto 12.573/2025 institui a E-Ciber; a PNCiber fornece objetivos de política.",
          "capitulo": "8b.1",
          "subitens": [
            "8.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-08-edicao-2-q05",
          "numero": 5,
          "enunciado": "Quem toma as decisões relativas ao tratamento na definição da LGPD?",
          "alternativas": [
            "A) Controlador.",
            "B) Titular em toda situação.",
            "C) Operador necessariamente.",
            "D) Fornecedor de firewall.",
            "E) Qualquer usuário."
          ],
          "gabarito": "A) Controlador.",
          "comentario": "A definição distingue controlador e operador, sem excluir obrigações dos demais agentes.",
          "capitulo": "8b.2",
          "subitens": [
            "8.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-08-edicao-2-q06",
          "numero": 6,
          "enunciado": "Por que a redução da quantidade de alertas não demonstra, por si só, maior capacidade?",
          "alternativas": [
            "A) Alertas nunca são úteis.",
            "B) Pode resultar de perda de visibilidade ou alteração de cobertura.",
            "C) Toda diminuição prova ataque.",
            "D) Não é permitido medir alertas.",
            "E) A instituição deve eliminar os logs."
          ],
          "gabarito": "B) Pode resultar de perda de visibilidade ou alteração de cobertura.",
          "comentario": "Indicadores exigem contexto, cobertura e evidências de resultado.",
          "capitulo": "8b.3",
          "subitens": [
            "8.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-08-edicao-2-q07",
          "numero": 7,
          "enunciado": "Qual evidência favorece a governança de uma iniciativa de segurança?",
          "alternativas": [
            "A) Só a nota fiscal da ferramenta.",
            "B) Somente reunião mensal.",
            "C) Responsáveis, marcos, resultados, decisões e transferência à operação.",
            "D) Relatório sem critérios.",
            "E) Encerramento automático ao cumprir orçamento."
          ],
          "gabarito": "C) Responsáveis, marcos, resultados, decisões e transferência à operação.",
          "comentario": "Governança acompanha resultados e assegura responsabilidade pela capacidade após a entrega.",
          "capitulo": "8b.4",
          "subitens": [
            "8.6"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Um órgão relata alta maturidade, mas não apresenta evidências de recuperação e não tem responsável pelas lacunas. Explique como utilizar o PPSI e referências de segurança para organizar plano de melhoria institucional.",
        "limite_linhas": 30,
        "criterios": [
          "Distinguir PPSI de política e estratégia federal e delimitar âmbito aplicável.",
          "Separar documentos de evidência do funcionamento e usar instrumento de maturidade vigente.",
          "Priorizar lacunas, estabelecer responsáveis, metas, recursos e acompanhamento.",
          "Avaliar evolução de prevenção, detecção, resposta e recuperação com indicadores contextualizados."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-08-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-08-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-04-edicao-2",
      "versao": 1,
      "titulo": "Bloco 4 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-04-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual alternativa distingue corretamente multicloud e nuvem híbrida?",
          "alternativas": [
            "A) São necessariamente o mesmo conceito.",
            "B) Multicloud significa vários provedores; híbrida integra ambientes distintos.",
            "C) Híbrida exige apenas servidor local isolado.",
            "D) Multicloud significa dados públicos.",
            "E) Ambas eliminam gestão de acessos."
          ],
          "gabarito": "B) Multicloud significa vários provedores; híbrida integra ambientes distintos.",
          "comentario": "Multicloud descreve pluralidade de provedores; arquitetura híbrida envolve combinação integrada de ambientes.",
          "capitulo": "4a.1",
          "subitens": [
            "4.1",
            "4.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q02",
          "numero": 2,
          "enunciado": "Um cliente torna público um recurso privado por configuração própria. Qual conclusão é correta?",
          "alternativas": [
            "A) O provedor é sempre o único responsável.",
            "B) SaaS elimina toda responsabilidade do cliente.",
            "C) A configuração do cliente integra a responsabilidade compartilhada.",
            "D) CSPM garante que nenhuma exposição exista.",
            "E) Recursos públicos nunca são configuráveis."
          ],
          "gabarito": "C) A configuração do cliente integra a responsabilidade compartilhada.",
          "comentario": "A responsabilidade depende do serviço; configuração e acesso normalmente continuam sob gestão do cliente.",
          "capitulo": "4a.2",
          "subitens": [
            "4.3",
            "4.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual opção caracteriza acesso condicional?",
          "alternativas": [
            "A) Conceder todos os recursos ao usuário autenticado.",
            "B) Substituir autorização de negócio.",
            "C) Criar rede física.",
            "D) Avaliar sinais da solicitação e aplicar controles de acesso.",
            "E) Guardar dados sem classificação."
          ],
          "gabarito": "D) Avaliar sinais da solicitação e aplicar controles de acesso.",
          "comentario": "Conditional Access usa condições para aplicar controles, sem substituir a autorização do recurso.",
          "capitulo": "4a.3",
          "subitens": [
            "4.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q04",
          "numero": 4,
          "enunciado": "Qual medida trata diretamente o risco de repetir configuração insegura a cada implantação?",
          "alternativas": [
            "A) Aceitar todos os recursos públicos.",
            "B) Usar somente senha maior.",
            "C) Desativar inventários.",
            "D) Copiar manualmente toda configuração.",
            "E) Versionar configuração e aplicar validações de política."
          ],
          "gabarito": "E) Versionar configuração e aplicar validações de política.",
          "comentario": "Revisão e políticas automatizadas permitem controlar configurações antes e depois da implantação.",
          "capitulo": "4a.4",
          "subitens": [
            "4.3",
            "4.4"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q05",
          "numero": 5,
          "enunciado": "Por que apagar um segredo na última camada de uma imagem pode ser insuficiente?",
          "alternativas": [
            "A) O segredo pode permanecer em camadas anteriores.",
            "B) Apagar um arquivo torna o host público.",
            "C) Registry impede qualquer leitura.",
            "D) Contêiner não possui arquivos.",
            "E) Toda camada é automaticamente criptografada."
          ],
          "gabarito": "A) O segredo pode permanecer em camadas anteriores.",
          "comentario": "Camadas anteriores podem conservar conteúdo; segredos não devem ser incluídos no build.",
          "capitulo": "4b.1",
          "subitens": [
            "4.6",
            "4.7",
            "4.8"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q06",
          "numero": 6,
          "enunciado": "Qual combinação permite conceder leitura de pods somente em um namespace?",
          "alternativas": [
            "A) ClusterRoleBinding cluster-admin.",
            "B) Role e RoleBinding com ações e escopo limitados.",
            "C) Pod em modo privilegiado.",
            "D) Token compartilhado por todos.",
            "E) Desativar autenticação."
          ],
          "gabarito": "B) Role e RoleBinding com ações e escopo limitados.",
          "comentario": "Role e RoleBinding podem limitar permissões ao namespace e aos recursos/verbos definidos.",
          "capitulo": "4b.2",
          "subitens": [
            "4.6",
            "4.8"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q07",
          "numero": 7,
          "enunciado": "Qual mecanismo controla principalmente comunicações permitidas entre pods?",
          "alternativas": [
            "A) SCC.",
            "B) Secret.",
            "C) NetworkPolicy, com implementação compatível.",
            "D) ConfigMap.",
            "E) Image tag."
          ],
          "gabarito": "C) NetworkPolicy, com implementação compatível.",
          "comentario": "NetworkPolicy define regras de rede; a execução depende do plugin de rede.",
          "capitulo": "4b.3",
          "subitens": [
            "4.6",
            "4.9"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q08",
          "numero": 8,
          "enunciado": "Qual evidência liga melhor o artefato implantado à execução analisada?",
          "alternativas": [
            "A) Seu nome amigável.",
            "B) Data aproximada.",
            "C) Relato informal.",
            "D) Digest verificado e proveniência associada ao commit/build.",
            "E) Quantidade de arquivos."
          ],
          "gabarito": "D) Digest verificado e proveniência associada ao commit/build.",
          "comentario": "Identificadores de conteúdo e proveniência permitem verificar a cadeia de produção.",
          "capitulo": "4c.1",
          "subitens": [
            "4.10"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-04-edicao-2-q09",
          "numero": 9,
          "enunciado": "Qual função é mais diretamente relacionada à segurança em tempo de execução?",
          "alternativas": [
            "A) Escrever uma política no papel.",
            "B) Guardar apenas a versão do código.",
            "C) Compilar a aplicação.",
            "D) Verificar somente assinatura na entrada.",
            "E) Monitorar e tratar comportamento anômalo das cargas em execução."
          ],
          "gabarito": "E) Monitorar e tratar comportamento anômalo das cargas em execução.",
          "comentario": "Runtime observa a execução real, além da análise feita antes do deploy.",
          "capitulo": "4c.2",
          "subitens": [
            "4.10",
            "4.11"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Uma carga crítica em nuvem usa imagem com origem incerta, permissões amplas e comunicação irrestrita entre namespaces. A equipe promove artefatos sem rastreabilidade. Descreva arquitetura e medidas de correção do build à execução.",
        "limite_linhas": 30,
        "criterios": [
          "Delimitar responsabilidades de cliente e provedor, identidade e configuração.",
          "Controlar origem, vulnerabilidades e segredos das imagens; validar digest e proveniência.",
          "Distinguir RBAC, admissão, contexto de segurança e políticas de rede.",
          "Definir telemetria, resposta e testes de implantação e isolamento."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-04-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-04-edicao-2-gabarito.md"
      }
    },
    {
      "id": "bloco-05-edicao-2",
      "versao": 1,
      "titulo": "Bloco 5 · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "bloco-05-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual característica distingue um firewall stateful de um filtro sem estado?",
          "alternativas": [
            "A) Considera o estado de conexões conforme a política.",
            "B) Dispensa regras.",
            "C) Não analisa tráfego.",
            "D) Autoriza objetos de negócio automaticamente.",
            "E) Sempre substitui proxy."
          ],
          "gabarito": "A) Considera o estado de conexões conforme a política.",
          "comentario": "A inspeção stateful considera informações sobre o estado do fluxo, além de atributos de pacotes.",
          "capitulo": "5a.1",
          "subitens": [
            "5.1",
            "5.2"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q02",
          "numero": 2,
          "enunciado": "Qual sistema tem como diferencial a capacidade de intervir automaticamente no tráfego conforme política?",
          "alternativas": [
            "A) Inventário.",
            "B) IPS.",
            "C) BIA.",
            "D) KMS.",
            "E) Sistema de backup."
          ],
          "gabarito": "B) IPS.",
          "comentario": "IPS adiciona prevenção/intervenção; IDS se concentra em detecção.",
          "capitulo": "5a.2",
          "subitens": [
            "5.3"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual princípio é coerente com Zero Trust?",
          "alternativas": [
            "A) Confiar automaticamente em IP interno.",
            "B) Liberar acesso permanente após login.",
            "C) Avaliar explicitamente identidade, recurso e contexto.",
            "D) Eliminar autenticação de workloads.",
            "E) Impedir toda comunicação."
          ],
          "gabarito": "C) Avaliar explicitamente identidade, recurso e contexto.",
          "comentario": "Zero Trust não concede confiança implícita com base apenas em localização.",
          "capitulo": "5a.3",
          "subitens": [
            "5.7"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q04",
          "numero": 4,
          "enunciado": "Uma funcionária muda de área. Qual procedimento reduz acúmulo de direitos?",
          "alternativas": [
            "A) Manter todos os acessos antigos.",
            "B) Criar nova senha apenas.",
            "C) Adicionar grupo administrador.",
            "D) Rever permissões e remover as que deixaram de ser necessárias.",
            "E) Desativar logs."
          ],
          "gabarito": "D) Rever permissões e remover as que deixaram de ser necessárias.",
          "comentario": "A mudança de função exige reavaliação dos direitos existentes e dos novos.",
          "capitulo": "5b.1",
          "subitens": [
            "5.4",
            "5.5"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q05",
          "numero": 5,
          "enunciado": "Qual elemento do AD DS mantém o diretório e participa de autenticação e replicação?",
          "alternativas": [
            "A) Proxy web.",
            "B) ServiceAccount Kubernetes.",
            "C) KMS.",
            "D) Registry.",
            "E) Controlador de domínio."
          ],
          "gabarito": "E) Controlador de domínio.",
          "comentario": "Os controladores prestam serviços essenciais do diretório e do domínio.",
          "capitulo": "5b.2",
          "subitens": [
            "5.6"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q06",
          "numero": 6,
          "enunciado": "Qual abordagem detecta melhor privilégios indiretos?",
          "alternativas": [
            "A) Análise de direitos efetivos e grupos aninhados.",
            "B) Verificar só nomes de usuários.",
            "C) Desativar auditoria.",
            "D) Dar administração a todos.",
            "E) Conferir apenas data de criação."
          ],
          "gabarito": "A) Análise de direitos efetivos e grupos aninhados.",
          "comentario": "Permissões efetivas podem resultar de associações, heranças e delegações.",
          "capitulo": "5b.3",
          "subitens": [
            "5.5",
            "5.12",
            "5.13"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q07",
          "numero": 7,
          "enunciado": "Qual medida reduz risco de comprometimento de controladores de domínio?",
          "alternativas": [
            "A) Usá-los como estações de navegação.",
            "B) Restringir administração, endurecer configuração e monitorar alterações críticas.",
            "C) Dar direitos de domínio a todos os usuários.",
            "D) Desativar auditoria.",
            "E) Abrir acesso administrativo sem restrição."
          ],
          "gabarito": "B) Restringir administração, endurecer configuração e monitorar alterações críticas.",
          "comentario": "Controladores exigem proteção diferenciada devido à criticidade do diretório.",
          "capitulo": "5b.4",
          "subitens": [
            "5.6"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q08",
          "numero": 8,
          "enunciado": "Como verificar aderência a uma baseline Windows?",
          "alternativas": [
            "A) Verificar exclusivamente que a política existe.",
            "B) Contar computadores cadastrados.",
            "C) Comparar a configuração efetiva e testar controles pertinentes.",
            "D) Aplicar tudo sem considerar versão.",
            "E) Desativar os logs."
          ],
          "gabarito": "C) Comparar a configuração efetiva e testar controles pertinentes.",
          "comentario": "A avaliação exige evidência do estado aplicado, não apenas intenção.",
          "capitulo": "5c.1",
          "subitens": [
            "5.8",
            "5.9",
            "5.10",
            "5.13"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q09",
          "numero": 9,
          "enunciado": "Qual afirmação é correta sobre SELinux enforcing?",
          "alternativas": [
            "A) Só registra eventos sem aplicar políticas.",
            "B) Substitui totalmente firewall.",
            "C) Concede todos os arquivos ao usuário root.",
            "D) Pode negar acesso permitido por permissões Unix tradicionais.",
            "E) É um serviço de backup."
          ],
          "gabarito": "D) Pode negar acesso permitido por permissões Unix tradicionais.",
          "comentario": "O controle obrigatório complementa as decisões discricionárias.",
          "capitulo": "5c.2",
          "subitens": [
            "5.8",
            "5.10"
          ],
          "maximo": 1
        },
        {
          "id": "bloco-05-edicao-2-q10",
          "numero": 10,
          "enunciado": "Qual ação demonstra melhor que o patch foi efetivado?",
          "alternativas": [
            "A) Enviar comando de atualização apenas.",
            "B) Abrir chamado.",
            "C) Contabilizar apenas dispositivos online.",
            "D) Registrar licença adquirida.",
            "E) Confirmar versão/configuração ativa e funcionamento após a instalação."
          ],
          "gabarito": "E) Confirmar versão/configuração ativa e funcionamento após a instalação.",
          "comentario": "A validação confirma que a atualização atingiu o estado esperado.",
          "capitulo": "5c.3",
          "subitens": [
            "5.11",
            "5.12",
            "5.13"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Uma rede de serviços críticos possui acessos laterais amplos, administradores compartilhados e controladores de domínio com configurações divergentes. Apresente plano de mitigação com critérios de prioridade e evidências.",
        "limite_linhas": 30,
        "criterios": [
          "Justificar segmentação e fluxos, complementar com autenticação e autorização contextual.",
          "Identificar privilégios efetivos, identidade individual, mínimo privilégio e revogação.",
          "Proteger controladores, aplicar baselines Windows e RHEL de acordo com função e risco.",
          "Tratar patches, detectar atividades anômalas e comprovar estado efetivo e recuperação."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/bloco-05-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/bloco-05-edicao-2-gabarito.md"
      }
    },
    {
      "id": "gerais-g1-edicao-2",
      "versao": 1,
      "titulo": "Português · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "gerais-g1-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual frase está de acordo com a norma-padrão?",
          "alternativas": [
            "A) Haviam três registros inconsistentes.",
            "B) Fazem dois meses que o sistema mudou.",
            "C) Podem haver falhas.",
            "D) As planilhas seguem anexo.",
            "E) Podem existir vulnerabilidades não registradas."
          ],
          "gabarito": "E) Podem existir vulnerabilidades não registradas.",
          "comentario": "Existir possui sujeito plural; haver e fazer nos sentidos impessoais ficam no singular.",
          "capitulo": "G1.1",
          "subitens": [
            "Português 5.5"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q02",
          "numero": 2,
          "enunciado": "Segundo o texto inicial, qual inferência é sustentada?",
          "alternativas": [
            "A) A cobertura aumentou, mas não há base para afirmar monitoramento completo.",
            "B) Todos os equipamentos foram comprometidos.",
            "C) A revisão fracassou integralmente.",
            "D) Nenhum evento chega à equipe.",
            "E) A equipe confirmou que a cobertura é total."
          ],
          "gabarito": "A) A cobertura aumentou, mas não há base para afirmar monitoramento completo.",
          "comentario": "A ressalva indica que aumento não implica completude.",
          "capitulo": "G1.2",
          "subitens": [
            "Português 1",
            "Português 2"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q03",
          "numero": 3,
          "enunciado": "Qual substituição preserva melhor o sentido de “Contudo, a exposição permaneceu elevada”?",
          "alternativas": [
            "A) Portanto.",
            "B) Entretanto.",
            "C) Logo.",
            "D) Porque.",
            "E) Conforme."
          ],
          "gabarito": "B) Entretanto.",
          "comentario": "Entretanto preserva o contraste, diferentemente dos conectores conclusivos e causais.",
          "capitulo": "G1.3",
          "subitens": [
            "Português 4",
            "Português 4.1",
            "Português 6.1"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q04",
          "numero": 4,
          "enunciado": "Em “Os técnicos revisaram cuidadosamente o relatório”, cuidadosamente é:",
          "alternativas": [
            "A) Substantivo.",
            "B) Pronome.",
            "C) Advérbio.",
            "D) Conjunção.",
            "E) Artigo."
          ],
          "gabarito": "C) Advérbio.",
          "comentario": "Modifica o verbo revisaram, indicando modo.",
          "capitulo": "G1.4",
          "subitens": [
            "Português 3",
            "Português 5.1"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q05",
          "numero": 5,
          "enunciado": "Qual diferença ocorre ao adicionar vírgulas em “Os usuários que tinham acesso foram notificados”?",
          "alternativas": [
            "A) Nenhuma.",
            "B) Vira oração coordenada adversativa.",
            "C) O verbo deixa de concordar.",
            "D) A relativa pode passar de restritiva a explicativa.",
            "E) Torna-se pergunta."
          ],
          "gabarito": "D) A relativa pode passar de restritiva a explicativa.",
          "comentario": "A pontuação altera a relação da oração relativa com o grupo de usuários.",
          "capitulo": "G1.5",
          "subitens": [
            "Português 5.2",
            "Português 5.3",
            "Português 5.4"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q06",
          "numero": 6,
          "enunciado": "Qual construção está correta na norma-padrão?",
          "alternativas": [
            "A) Começou à investigar.",
            "B) Obedeceu as regras, sem preposição.",
            "C) Analisou às regras.",
            "D) Não verificou-se a falha.",
            "E) O servidor obedeceu às orientações."
          ],
          "gabarito": "E) O servidor obedeceu às orientações.",
          "comentario": "Obedecer rege preposição a; orientações está com artigo plural as, formando às.",
          "capitulo": "G1.6",
          "subitens": [
            "Português 5.6",
            "Português 5.7",
            "Português 5.8"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q07",
          "numero": 7,
          "enunciado": "Qual reescrita preserva a concessão do texto inicial?",
          "alternativas": [
            "A) A implantação foi adiada; mesmo assim, a equipe manteve os controles provisórios.",
            "B) Porque foi adiada, os controles foram eliminados.",
            "C) Os controles só foram mantidos se não houve adiamento.",
            "D) Portanto, a implantação foi cancelada.",
            "E) A equipe não manteve os controles."
          ],
          "gabarito": "A) A implantação foi adiada; mesmo assim, a equipe manteve os controles provisórios.",
          "comentario": "Mesmo assim conserva oposição concessiva sem alterar as informações básicas.",
          "capitulo": "G1.7",
          "subitens": [
            "Português 6",
            "Português 6.1",
            "Português 6.2",
            "Português 6.3",
            "Português 6.4"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g1-edicao-2-q08",
          "numero": 8,
          "enunciado": "Qual frase expressa condição futura corretamente?",
          "alternativas": [
            "A) Se haver falha, investigaremos.",
            "B) Se houver falha, investigaremos.",
            "C) Se houve falha amanhã, investigamos.",
            "D) Se haverão falhas, investigaremos.",
            "E) Se falhava amanhã, investigaria."
          ],
          "gabarito": "B) Se houver falha, investigaremos.",
          "comentario": "Houver é a forma do futuro do subjuntivo de haver; a oração expressa condição.",
          "capitulo": "G1.8",
          "subitens": [
            "Português 4.2"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Reescreva em registro formal, preservando o sentido e corrigindo a concordância: 'Haviam registros incompletos, mas a equipe não afirmou que a cobertura havia sido perdida'. Explique a relação lógica entre as orações e a escolha verbal.",
        "limite_linhas": 12,
        "criterios": [
          "Empregar havia no singular, por haver existencial impessoal.",
          "Preservar o contraste introduzido por mas ou equivalente.",
          "Manter a negação e o tempo do enunciado.",
          "Explicar o sentido e evitar inferência de perda confirmada."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/gerais-g1-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/gerais-g1-edicao-2-gabarito.md"
      }
    },
    {
      "id": "gerais-g2-edicao-2",
      "versao": 1,
      "titulo": "Inglês · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "gerais-g2-edicao-2-q01",
          "numero": 1,
          "enunciado": "What is the main idea of the passage?",
          "alternativas": [
            "A) All recovery plans always work.",
            "B) A cyberattack destroyed the institution.",
            "C) Recovery exercises exposed a gap and prompted changes that still need testing.",
            "D) No tests were conducted.",
            "E) Testing was unnecessary."
          ],
          "gabarito": "C) Recovery exercises exposed a gap and prompted changes that still need testing.",
          "comentario": "A opção sintetiza todo o texto e preserva a necessidade de confirmar as mudanças.",
          "capitulo": "G2.1",
          "subitens": [
            "Inglês 1",
            "Inglês 1.2"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g2-edicao-2-q02",
          "numero": 2,
          "enunciado": "In the passage, “may reduce exposure” means:",
          "alternativas": [
            "A) must eliminate all exposure.",
            "B) has already eliminated exposure.",
            "C) cannot affect exposure.",
            "D) might reduce exposure.",
            "E) always increases exposure."
          ],
          "gabarito": "D) might reduce exposure.",
          "comentario": "Might preserva possibilidade, sem transformar a afirmação em certeza.",
          "capitulo": "G2.2",
          "subitens": [
            "Inglês 1.1"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g2-edicao-2-q03",
          "numero": 3,
          "enunciado": "What does “they” refer to in the second sentence?",
          "alternativas": [
            "A) Institutions.",
            "B) Causes.",
            "C) Policies.",
            "D) Users exclusively.",
            "E) The alerts."
          ],
          "gabarito": "E) The alerts.",
          "comentario": "A referência natural é aos alertas semelhantes cuja causa pode variar.",
          "capitulo": "G2.3",
          "subitens": [
            "Inglês 1.1",
            "Inglês 1.3"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g2-edicao-2-q04",
          "numero": 4,
          "enunciado": "Which statement is supported by both texts?",
          "alternativas": [
            "A) Different review methods have strengths and limitations.",
            "B) Manual review is always unnecessary.",
            "C) Automated checks detect every flaw.",
            "D) High-risk changes should never be reviewed.",
            "E) The texts recommend eliminating all tools."
          ],
          "gabarito": "A) Different review methods have strengths and limitations.",
          "comentario": "Ambos reconhecem benefícios e limites; não sustentam eliminação de um método.",
          "capitulo": "G2.4",
          "subitens": [
            "Inglês 1.2",
            "Inglês 1.3",
            "Inglês 1.4"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Read: 'Although the team deployed a new control, its effect has not been verified. Further testing is planned.' Identify the main idea, explain the connective and give a paraphrase in English that preserves the meaning.",
        "limite_linhas": 12,
        "criterios": [
          "Distinguir implantação de verificação ainda pendente.",
          "Reconhecer although como concessão.",
          "Preservar negação e indicação de teste planejado.",
          "Não afirmar que o controle falhou ou funcionou."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/gerais-g2-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/gerais-g2-edicao-2-gabarito.md"
      }
    },
    {
      "id": "gerais-g3-edicao-2",
      "versao": 1,
      "titulo": "Raciocínio lógico-matemático · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "gerais-g3-edicao-2-q01",
          "numero": 1,
          "enunciado": "Qual é a negação de “Se o ativo é crítico, então é monitorado”?",
          "alternativas": [
            "A) Se não é crítico, não é monitorado.",
            "B) O ativo é crítico e não é monitorado.",
            "C) Se é monitorado, é crítico.",
            "D) O ativo não é crítico e é monitorado.",
            "E) O ativo não é crítico ou é monitorado."
          ],
          "gabarito": "B) O ativo é crítico e não é monitorado.",
          "comentario": "A negação da implicação identifica seu único caso falso: antecedente verdadeiro e consequente falso.",
          "capitulo": "G3.1",
          "subitens": [
            "Lógica — proposições, conectivos, equivalências"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q02",
          "numero": 2,
          "enunciado": "Qual é a negação de “Todos os servidores foram atualizados”?",
          "alternativas": [
            "A) Nenhum foi atualizado.",
            "B) Todos foram atualizados.",
            "C) Existe pelo menos um servidor que não foi atualizado.",
            "D) Apenas um foi atualizado.",
            "E) Todos falharam."
          ],
          "gabarito": "C) Existe pelo menos um servidor que não foi atualizado.",
          "comentario": "A negação de universal afirmativo é existencial negativo.",
          "capitulo": "G3.2",
          "subitens": [
            "Lógica — predicados, quantificadores e conjuntos"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q03",
          "numero": 3,
          "enunciado": "Se 4 máquinas idênticas processam um lote em 12 horas e a produtividade é inversamente proporcional ao número de máquinas, 6 máquinas levam:",
          "alternativas": [
            "A) 18h.",
            "B) 6h.",
            "C) 9h.",
            "D) 8h.",
            "E) 16h."
          ],
          "gabarito": "D) 8h.",
          "comentario": "Produto constante: 4 × 12 = 48 máquinas-hora; 48 ÷ 6 = 8 horas.",
          "capitulo": "G3.3",
          "subitens": [
            "Números, operações, proporcionalidade e medidas"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q04",
          "numero": 4,
          "enunciado": "Uma taxa de cobertura passa de 40% a 50%. Qual é a variação relativa em relação ao valor inicial?",
          "alternativas": [
            "A) 10%.",
            "B) 50%.",
            "C) 20%.",
            "D) 40%.",
            "E) 25%."
          ],
          "gabarito": "E) 25%.",
          "comentario": "O crescimento absoluto é 10 pontos percentuais; 10 dividido por 40 equivale a 25%.",
          "capitulo": "G3.4",
          "subitens": [
            "Porcentagem e juros"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q05",
          "numero": 5,
          "enunciado": "No problema inicial, quem apresenta o relatório na quarta?",
          "alternativas": [
            "A) Verde.",
            "B) Cinza.",
            "C) Azul.",
            "D) Verde ou Cinza, sem definição.",
            "E) Nenhuma equipe."
          ],
          "gabarito": "A) Verde.",
          "comentario": "Azul ocupa terça; para Verde estar depois de Cinza, restam Cinza na segunda e Verde na quarta.",
          "capitulo": "G3.5",
          "subitens": [
            "Relações lógicas, raciocínio sequencial, espacial e temporal"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q06",
          "numero": 6,
          "enunciado": "Qual conclusão é correta para a tabela inicial?",
          "alternativas": [
            "A) A tem sempre maior taxa.",
            "B) B tem menor total, porém maior taxa por dispositivo.",
            "C) B tem maior total de incidentes.",
            "D) As taxas são idênticas.",
            "E) Não é possível calcular taxas com os valores dados."
          ],
          "gabarito": "B) B tem menor total, porém maior taxa por dispositivo.",
          "comentario": "20/1000 = 2% e 10/200 = 5%.",
          "capitulo": "G3.6",
          "subitens": [
            "Gráficos, tabelas e problemas matriciais"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q07",
          "numero": 7,
          "enunciado": "Em cinco pessoas distintas, quantas duplas sem funções diferenciadas podem ser escolhidas?",
          "alternativas": [
            "A) 20.",
            "B) 25.",
            "C) 10.",
            "D) 5.",
            "E) 120."
          ],
          "gabarito": "C) 10.",
          "comentario": "5 × 4 ÷ 2 = 10, pois a ordem não interessa.",
          "capitulo": "G3.7",
          "subitens": [
            "Problemas de contagem e probabilidade"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q08",
          "numero": 8,
          "enunciado": "Qual a distância entre os pontos (2,1) e (8,9)?",
          "alternativas": [
            "A) 14.",
            "B) 100.",
            "C) 8.",
            "D) 10.",
            "E) 6."
          ],
          "gabarito": "D) 10.",
          "comentario": "Diferenças 6 e 8; raiz de 36 + 64 = 10.",
          "capitulo": "G3.8",
          "subitens": [
            "Geometria, medidas e plano cartesiano"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g3-edicao-2-q09",
          "numero": 9,
          "enunciado": "Qual medida representa a raiz quadrada da variância?",
          "alternativas": [
            "A) Média.",
            "B) Moda.",
            "C) Mediana.",
            "D) Amplitude.",
            "E) Desvio padrão."
          ],
          "gabarito": "E) Desvio padrão.",
          "comentario": "O desvio padrão expressa dispersão na unidade original dos valores.",
          "capitulo": "G3.9",
          "subitens": [
            "Estatística — média, moda, mediana e desvio padrão"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Uma área revisou 72 de 90 acessos, outra revisou 24 de 30. Calcule as duas proporções e a taxa agregada. Se 12 acessos restantes forem revisados, calcule a nova taxa. Mostre o denominador em cada etapa.",
        "limite_linhas": 12,
        "criterios": [
          "72/90 e 24/30 correspondem a 80%.",
          "Taxa agregada: 96/120 = 80%.",
          "Nova quantidade: 108 de 120 = 90%.",
          "Distinguir aumento de 10 pontos percentuais de variação relativa de 12,5%."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/gerais-g3-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/gerais-g3-edicao-2-gabarito.md"
      }
    },
    {
      "id": "gerais-g4-edicao-2",
      "versao": 1,
      "titulo": "Legislação e ética · Consolidação dos capítulos (edição 2)",
      "questoes": [
        {
          "id": "gerais-g4-edicao-2-q01",
          "numero": 1,
          "enunciado": "A publicidade oficial usada para promover pessoalmente uma autoridade contraria diretamente qual princípio?",
          "alternativas": [
            "A) Eficiência exclusivamente.",
            "B) Impessoalidade.",
            "C) Continuidade obrigatoriamente.",
            "D) Reserva de mercado.",
            "E) Proporcionalidade matemática."
          ],
          "gabarito": "B) Impessoalidade.",
          "comentario": "A publicidade institucional não deve servir à promoção pessoal indevida da autoridade.",
          "capitulo": "G4.1",
          "subitens": [
            "Legislação e Ética 1.1",
            "Legislação e Ética 1.2",
            "Legislação e Ética 1.3"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g4-edicao-2-q02",
          "numero": 2,
          "enunciado": "Como a Lei 8.112 trata ordens superiores manifestamente ilegais?",
          "alternativas": [
            "A) Devem ser cumpridas sempre.",
            "B) Devem ser obedecidas sem registro.",
            "C) Constituem ressalva ao dever de obediência.",
            "D) Podem ser executadas pelo operador sem responsabilidade.",
            "E) Só são vedadas quando escritas."
          ],
          "gabarito": "C) Constituem ressalva ao dever de obediência.",
          "comentario": "O art. 116 excepciona ordens manifestamente ilegais do dever de cumprimento.",
          "capitulo": "G4.2",
          "subitens": [
            "Legislação e Ética 2.1",
            "Legislação e Ética 5.3"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g4-edicao-2-q03",
          "numero": 3,
          "enunciado": "No PAD ordinário, qual sequência corresponde às fases legais?",
          "alternativas": [
            "A) Demissão, defesa e recurso.",
            "B) Julgamento, instauração e relatório.",
            "C) Apenas sindicância.",
            "D) Instauração, inquérito administrativo e julgamento.",
            "E) Acusação informal e penalidade."
          ],
          "gabarito": "D) Instauração, inquérito administrativo e julgamento.",
          "comentario": "A sequência decorre do art. 151; o inquérito compreende instrução, defesa e relatório.",
          "capitulo": "G4.3",
          "subitens": [
            "Legislação e Ética 2.2",
            "Legislação e Ética 2.3",
            "Legislação e Ética 5.3"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g4-edicao-2-q04",
          "numero": 4,
          "enunciado": "Na redação atual da Lei de Improbidade e conforme Tema 1199, exige-se:",
          "alternativas": [
            "A) Responsabilidade objetiva de todo agente.",
            "B) Mera voluntariedade em todos os casos.",
            "C) Culpa simples para art. 10.",
            "D) Somente prejuízo reputacional.",
            "E) Dolo para os atos tipificados nos arts. 9, 10 e 11."
          ],
          "gabarito": "E) Dolo para os atos tipificados nos arts. 9, 10 e 11.",
          "comentario": "O STF fixou exigência de dolo para os três tipos; a lei atual extinguiu modalidade culposa.",
          "capitulo": "G4.4",
          "subitens": [
            "Legislação e Ética 3.1",
            "Legislação e Ética 3.2",
            "Legislação e Ética 3.3",
            "Legislação e Ética 5.1"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g4-edicao-2-q05",
          "numero": 5,
          "enunciado": "A Lei 12.846 estabelece qual regime para a pessoa jurídica que pratica ato lesivo em seu interesse ou benefício?",
          "alternativas": [
            "A) Responsabilidade objetiva administrativa e civil.",
            "B) Responsabilidade penal automática da empresa por qualquer fato.",
            "C) Somente responsabilidade subjetiva de diretores.",
            "D) Ausência de responsabilidade se houver intermediário.",
            "E) Imunidade por código de ética."
          ],
          "gabarito": "A) Responsabilidade objetiva administrativa e civil.",
          "comentario": "O art. 2º define responsabilidade objetiva da pessoa jurídica, sem excluir apuração individual.",
          "capitulo": "G4.5",
          "subitens": [
            "Legislação e Ética 4.1",
            "Legislação e Ética 4.2",
            "Legislação e Ética 5.2"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g4-edicao-2-q06",
          "numero": 6,
          "enunciado": "Para caracterizar situação de conflito de interesses nos termos da Lei 12.813, é necessariamente indispensável haver dano patrimonial comprovado?",
          "alternativas": [
            "A) Sim, em toda hipótese.",
            "B) Não; a situação pode existir independentemente de dano ou vantagem.",
            "C) Sim, desde que a chefia saiba.",
            "D) Sim, somente após ação penal.",
            "E) Não, porque a lei não disciplina conflito."
          ],
          "gabarito": "B) Não; a situação pode existir independentemente de dano ou vantagem.",
          "comentario": "A lei explicita que a ocorrência de conflito independe de lesão ao patrimônio público e recebimento de vantagem.",
          "capitulo": "G4.6",
          "subitens": [
            "Legislação e Ética 1.2",
            "Legislação e Ética 1.3",
            "Legislação e Ética 1.4"
          ],
          "maximo": 1
        },
        {
          "id": "gerais-g4-edicao-2-q07",
          "numero": 7,
          "enunciado": "Qual afirmação sobre leniência e integridade é correta?",
          "alternativas": [
            "A) Leniência elimina necessariamente todo dever de reparar.",
            "B) Código de ética impresso garante imunidade.",
            "C) Leniência exige colaboração efetiva; programa de integridade deve operar na prática.",
            "D) Programa de integridade é acordo penal automático.",
            "E) Qualquer empregado pode conceder leniência."
          ],
          "gabarito": "C) Leniência exige colaboração efetiva; programa de integridade deve operar na prática.",
          "comentario": "A cooperação deve produzir resultados previstos e a integridade exige implementação efetiva.",
          "capitulo": "G4.7",
          "subitens": [
            "Legislação e Ética 4.3",
            "Legislação e Ética 5.2"
          ],
          "maximo": 1
        }
      ],
      "discursiva": {
        "enunciado": "Uma autoridade recebe notícia de irregularidade envolvendo servidor e pessoa jurídica contratada. O servidor tem interesse privado no fornecedor. Compare as providências de prevenção e os regimes de responsabilização da Lei 8.112, Lei 8.429 e Lei 12.846.",
        "limite_linhas": 20,
        "criterios": [
          "Identificar conflito de interesses, deveres e apuração com garantias.",
          "Distinguir responsabilidade disciplinar, civil e penal.",
          "Exigir enquadramento e dolo para improbidade conforme lei vigente e Tema 1199.",
          "Distinguir responsabilidade objetiva da pessoa jurídica, leniência e integridade."
        ]
      },
      "arquivos": {
        "simulado": "acervo/revisao/simulados/gerais-g4-edicao-2.md",
        "gabarito": "acervo/revisao/simulados/gerais-g4-edicao-2-gabarito.md"
      }
    }
  ],
  "pratica": [
    {
      "titulo": "CNU 2025 · Bloco 4 · Tipo 1 · questão 33 (risco residual)",
      "caderno": "https://conhecimento.fgv.br/sites/default/files/concursos/b4401.pdf#page=12",
      "gabarito": "https://conhecimento.fgv.br/sites/default/files/concursos/cpnu2_gabarito_definitivo_2025.11.12_oficial_s13d85a4ds388.pdf#page=8"
    },
    {
      "titulo": "DATAPREV 2024 · Segurança Cibernética e Proteção de Dados — provas e gabaritos oficiais",
      "caderno": "https://conhecimento.fgv.br/concursos/dataprev24",
      "gabarito": "https://conhecimento.fgv.br/concursos/dataprev24"
    },
    {
      "titulo": "CGU 2022, AFFC TI, tarde, Tipo 2, Q80 — etapa de tratamento de risco",
      "caderno": "https://conhecimento.fgv.br/sites/default/files/concursos/cgu_2021_auditor_federal_de_financas_e_controle_-_area_tecnologia_da_informacaoaffc-ti_tipo_2_tarde.pdf#page=23",
      "gabarito": "https://conhecimento.fgv.br/sites/default/files/concursos/cgu2021_gabarito_definitivo_retificado.pdf"
    },
    {
      "titulo": "SEFAZ-MG 2023, Auditor TI, tarde, Tipo 1, Q38 — credenciais de antigos funcionários",
      "caderno": "https://conhecimento.fgv.br/sites/default/files/concursos/auditor_fiscal_da_receita_estadual_tecnologia_da_informacaocns004_tipo_1.pdf#page=9",
      "gabarito": "https://conhecimento.fgv.br/sites/default/files/concursos/sefazmg2022_gabarito_definitivo_atualizado_28.02.2023.pdf#page=5"
    },
    {
      "titulo": "TCE-ES 2023, ACE TI, Tipo 1, Q75 — avaliação do residual",
      "caderno": "https://conhecimento.fgv.br/sites/default/files/concursos/auditor-de-controle-externo-ace-tecnologia-da-informacaotecnologiadainformacao-tipo-1.pdf#page=17",
      "gabarito": "https://conhecimento.fgv.br/sites/default/files/concursos/tce-es-2022-auditor-gabarito-definitivo-para-publicacao.pdf"
    },
    {
      "titulo": "EBSERH 2025, Analista TI, Tipo 1, Q42 — opções de tratamento",
      "caderno": "https://conhecimento.fgv.br/sites/default/files/concursos/grupo-10-analista-de-tecnologia-da-informacaoe4cnsgp10-tipo-1.pdf#page=12",
      "gabarito": "https://conhecimento.fgv.br/concursos/ebserh24/4"
    }
  ],
  "totalPlanejado": 99,
  "ordem": [
    "1a.1",
    "1a.2",
    "1a.3",
    "1b.1",
    "1b.2",
    "1b.3",
    "1b.4",
    "1c.1",
    "1c.2",
    "1c.3",
    "2a.1",
    "2a.2",
    "2a.3",
    "2a.4",
    "2b.1",
    "2b.2",
    "2b.3",
    "2c.1",
    "2c.2",
    "2c.3",
    "3a.1",
    "3a.2",
    "3a.3",
    "3b.1",
    "3b.2",
    "3b.3",
    "3c.1",
    "3c.2",
    "3c.3",
    "6a.1",
    "6a.2",
    "6a.3",
    "6a.4",
    "6b.1",
    "6b.2",
    "6b.3",
    "6c.1",
    "6c.2",
    "7a.1",
    "7a.2",
    "7a.3",
    "7a.4",
    "7b.1",
    "7b.2",
    "7b.3",
    "8a.1",
    "8a.2",
    "8a.3",
    "8b.1",
    "8b.2",
    "8b.3",
    "8b.4",
    "4a.1",
    "4a.2",
    "4a.3",
    "4a.4",
    "4b.1",
    "4b.2",
    "4b.3",
    "4c.1",
    "4c.2",
    "5a.1",
    "5a.2",
    "5a.3",
    "5b.1",
    "5b.2",
    "5b.3",
    "5b.4",
    "5c.1",
    "5c.2",
    "5c.3",
    "G1.1",
    "G1.2",
    "G1.3",
    "G1.4",
    "G1.5",
    "G1.6",
    "G1.7",
    "G1.8",
    "G2.1",
    "G2.2",
    "G2.3",
    "G2.4",
    "G3.1",
    "G3.2",
    "G3.3",
    "G3.4",
    "G3.5",
    "G3.6",
    "G3.7",
    "G3.8",
    "G3.9",
    "G4.1",
    "G4.2",
    "G4.3",
    "G4.4",
    "G4.5",
    "G4.6",
    "G4.7"
  ]
};
