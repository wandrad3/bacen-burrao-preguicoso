window.BACEN_EDITORIAL = {
  "capitulos": {
    "1a.1": {
      "id": "1a.1",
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
    }
  ],
  "totalPlanejado": 99
};
