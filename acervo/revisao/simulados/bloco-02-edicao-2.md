# Bloco 2 · Consolidação dos capítulos (edição 2)

Reúne as questões autorais dos capítulos. A discursiva foi preservada da edição anterior.

## 1. As equipes revisam juntas a emulação e o alerta, aprimoram a regra e repetem o cenário autorizado. A atividade exemplifica principalmente:

A) Purple Team.

B) Gestão passiva de inventário.

C) Aceitação de risco.

D) Teste de disponibilidade exclusivamente.

E) Eliminação da necessidade de Blue Team.



## 2. Um relatório associa um comportamento a T1087.002. Qual afirmação está correta?

A) O código comprova a identidade do atacante.

B) O código é o hash de uma amostra.

C) O código determina a posição cronológica obrigatória do evento.

D) O código classifica uma subtécnica de descoberta de contas de domínio.

E) Uma detecção da técnica prova cobertura de qualquer procedimento.



## 3. Qual afirmação distingue corretamente STIX, TAXII e IOC?

A) STIX representa inteligência; TAXII permite intercâmbio; um IOC exige contexto.

B) TAXII calcula a severidade CVSS.

C) Toda correspondência com IOC comprova invasão.

D) STIX e TAXII são sensores de endpoint.

E) IOC é sinônimo de técnica MITRE.



## 4. Um evento de teste apareceu no coletor, mas não gerou o alerta esperado. Qual conclusão é adequada?

A) Todos os controles funcionaram.

B) Não houve coleta.

C) A coleta foi confirmada; a detecção esperada falhou e precisa de avaliação.

D) O incidente real está comprovado.

E) O teste deve ser descartado sem registro.



## 5. A fonte de logs de um sistema crítico ficou indisponível e o SOC exibiu zero alertas dessa fonte. Qual tratamento é tecnicamente correto?

A) Certificar ausência de incidentes.

B) Registrar lacuna, restaurar coleta e buscar outras evidências do período.

C) Registrar falso positivo de todos os eventos.

D) Encerrar a investigação automaticamente.

E) Atribuir a falha à equipe vermelha sem evidência.



## 6. Uma plataforma correlaciona autenticação e eventos de acesso; outra rotina enriquece o alerta e solicita aprovação antes da contenção. As funções predominantes são, respectivamente:

A) EDR e NDR.

B) SOAR e SIEM.

C) CTI e CVSS.

D) SIEM e SOAR.

E) NDR e gestão de patches.



## 7. A rede registrou uma comunicação suspeita. A investigação precisa identificar o processo da estação que iniciou o fluxo. Qual recurso é mais apropriado?

A) Somente o catálogo CVE.

B) Somente a matriz de riscos.

C) Telemetria de endpoint, caso o sensor tenha registrado a associação.

D) O catálogo KEV.

E) Exclusivamente o SLA de atendimento.



## 8. Os logs preservados usam referências de horário distintas. Qual procedimento mantém a cadeia de evidências?

A) Reescrever originais para equalizar horários.

B) Descartar registros divergentes.

C) Usar apenas captura de tela.

D) Preservar originais; normalizar cópias de análise documentando ajustes.

E) Usar hash para determinar autoria.



## 9. Qual alternativa caracteriza corretamente a SP 800-61 Rev. 3?

A) Exige ignorar o risco antes da detecção.

B) Integra resposta a incidentes ao CSF 2.0; preparação em Govern, Identify e Protect, resposta em Detect, Respond e Recover.

C) Mantém a estrutura da revisão 2 como única sequência obrigatória.

D) Define recuperação como prova automática de erradicação.

E) Exclui melhoria contínua.



## 10. Em teste com 40 ocorrências relevantes, uma regra detectou 32 e gerou mais 8 alertas indevidos. Qual afirmação é correta?

A) A precisão é 100%.

B) Não houve falsos negativos.

C) A precisão e a sensibilidade são 80% neste exemplo.

D) Menos alertas garante maior cobertura.

E) MTTR tem uma definição universal.



## Discursiva

A equipe de um banco fictício recebeu um alerta de uso incomum de uma identidade em seu serviço de pagamentos. Uma fonte de rede está indisponível e há dúvida sobre o horário de parte dos logs. Uma manutenção autorizada também ocorreu naquele dia.

Descreva a triagem e a preservação de evidências, os critérios para classificar a ocorrência, a decisão de escalonamento e as verificações que sustentariam uma eventual contenção e recuperação. Indique como avaliar uma melhoria de detecção a partir da ocorrência.
