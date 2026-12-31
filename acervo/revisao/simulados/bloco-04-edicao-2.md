# Bloco 4 · Consolidação dos capítulos (edição 2)

Reúne as questões autorais dos capítulos e uma atividade escrita de aplicação.

## 1. Qual alternativa distingue corretamente multicloud e nuvem híbrida?

A) São necessariamente o mesmo conceito.

B) Multicloud significa vários provedores; híbrida integra ambientes distintos.

C) Híbrida exige apenas servidor local isolado.

D) Multicloud significa dados públicos.

E) Ambas eliminam gestão de acessos.



## 2. Um cliente torna público um recurso privado por configuração própria. Qual conclusão é correta?

A) O provedor é sempre o único responsável.

B) SaaS elimina toda responsabilidade do cliente.

C) A configuração do cliente integra a responsabilidade compartilhada.

D) CSPM garante que nenhuma exposição exista.

E) Recursos públicos nunca são configuráveis.



## 3. Qual opção caracteriza acesso condicional?

A) Conceder todos os recursos ao usuário autenticado.

B) Substituir autorização de negócio.

C) Criar rede física.

D) Avaliar sinais da solicitação e aplicar controles de acesso.

E) Guardar dados sem classificação.



## 4. Qual medida trata diretamente o risco de repetir configuração insegura a cada implantação?

A) Aceitar todos os recursos públicos.

B) Usar somente senha maior.

C) Desativar inventários.

D) Copiar manualmente toda configuração.

E) Versionar configuração e aplicar validações de política.



## 5. Por que apagar um segredo na última camada de uma imagem pode ser insuficiente?

A) O segredo pode permanecer em camadas anteriores.

B) Apagar um arquivo torna o host público.

C) Registry impede qualquer leitura.

D) Contêiner não possui arquivos.

E) Toda camada é automaticamente criptografada.



## 6. Qual combinação permite conceder leitura de pods somente em um namespace?

A) ClusterRoleBinding cluster-admin.

B) Role e RoleBinding com ações e escopo limitados.

C) Pod em modo privilegiado.

D) Token compartilhado por todos.

E) Desativar autenticação.



## 7. Qual mecanismo controla principalmente comunicações permitidas entre pods?

A) SCC.

B) Secret.

C) NetworkPolicy, com implementação compatível.

D) ConfigMap.

E) Image tag.



## 8. Qual evidência liga melhor o artefato implantado à execução analisada?

A) Seu nome amigável.

B) Data aproximada.

C) Relato informal.

D) Digest verificado e proveniência associada ao commit/build.

E) Quantidade de arquivos.



## 9. Qual função é mais diretamente relacionada à segurança em tempo de execução?

A) Escrever uma política no papel.

B) Guardar apenas a versão do código.

C) Compilar a aplicação.

D) Verificar somente assinatura na entrada.

E) Monitorar e tratar comportamento anômalo das cargas em execução.



## Discursiva

Uma carga crítica em nuvem usa imagem com origem incerta, permissões amplas e comunicação irrestrita entre namespaces. A equipe promove artefatos sem rastreabilidade. Descreva arquitetura e medidas de correção do build à execução.
