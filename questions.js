const questions = [
  {
    "question": "Qual capacidade pode ser usada para proteger contra falhas dentro de um domínio de disponibilidade da OCI?",
    "answers": [
      { "text": "Domínio de falha", "correct": true },
      { "text": "Balanceador de carga", "correct": false },
      { "text": "Regiões", "correct": false },
      { "text": "Compartimentos", "correct": false }
    ],
    "comentario": "O domínio de falha fornece resiliência contra falhas de hardware e interrupções dentro de um domínio de disponibilidade, garantindo tolerância a falhas."
  },
  {
    "question": "Qual afirmação sobre a OCI NÃO é verdadeira?",
    "answers": [
      { "text": "Um domínio de disponibilidade é um ou mais data centers localizados dentro de uma região.", "correct": false },
      { "text": "Um único domínio de falha pode ser associado a múltiplos domínios de disponibilidade dentro de uma região.", "correct": true },
      { "text": "Uma região da OCI é uma área geográfica localizada.", "correct": false },
      { "text": "Domínios de disponibilidade não compartilham infraestrutura, como energia, refrigeração ou rede, dentro de uma região.", "correct": false }
    ],
    "comentario": "Um domínio de falha é sempre uma subdivisão de um único domínio de disponibilidade. Ele não pode ser associado a múltiplos domínios de disponibilidade."
  },
  {
    "question": "Qual serviço da Oracle Cloud Infrastructure NÃO é destinado a uma solução multicloud?",
    "answers": [
      { "text": "Oracle Interconnect for Azure", "correct": false },
      { "text": "Oracle Database Service for Azure", "correct": false },
      { "text": "Oracle Roving Edge Infrastructure", "correct": true },
      { "text": "Oracle MySQL Heatwave on AWS", "correct": false }
    ],
    "comentario": "O Oracle Roving Edge Infrastructure é projetado para implantações em campo e não é voltado para soluções multicloud."
  },
  {
    "question": "Você assinou uma região da OCI que tem um domínio de disponibilidade. Você deseja implantar uma aplicação altamente disponível com dois servidores e um banco de dados de 2 nós. Como você posicionaria os componentes para manter a alta disponibilidade da aplicação?",
    "answers": [
      { "text": "Colocar um servidor e um nó do banco de dados em um domínio de falha, e o segundo servidor e nó do banco de dados em outro domínio de falha.", "correct": true },
      { "text": "A alta disponibilidade não é possível, pois há apenas um domínio de disponibilidade na região.", "correct": false },
      { "text": "Colocar os servidores em um domínio de falha e os nós do banco de dados em outro domínio de falha.", "correct": false },
      { "text": "Colocar todos os componentes no mesmo domínio de falha.", "correct": false }
    ],
    "comentario": "Distribuir servidores e nós de banco de dados em diferentes domínios de falha garante resiliência contra falhas dentro do mesmo domínio de disponibilidade."
  },
  {
    "question": "Qual afirmação sobre regiões e domínios de disponibilidade é verdadeira?",
    "answers": [
      { "text": "Uma região da OCI é composta por um ou mais domínios de disponibilidade isolados e interconectados.", "correct": true },
      { "text": "Uma região da OCI contém apenas um domínio de disponibilidade.", "correct": false },
      { "text": "Um domínio de disponibilidade pode abranger várias regiões.", "correct": false },
      { "text": "Cada região compartilha energia e rede entre todos os domínios de disponibilidade.", "correct": false }
    ],
    "comentario": "Cada região da OCI possui um ou mais domínios de disponibilidade, que são locais físicos isolados e interconectados para garantir resiliência."
  },
  {
    "question": "Qual componente de Gerenciamento de Identidade e Acesso ajuda a organizar vários usuários em uma equipe?",
    "answers": [
      { "text": "Políticas", "correct": false },
      { "text": "Compartimentos", "correct": false },
      { "text": "Grupos Dinâmicos", "correct": false },
      { "text": "Grupos", "correct": true }
    ],
    "comentario": "Grupos no OCI Identity and Access Management (IAM) são usados para organizar vários usuários em uma equipe, facilitando a gestão de permissões e acessos."
  },
  {
    "question": "Qual afirmação sobre o OCI Identity and Access Management é verdadeira?",
    "answers": [
      { "text": "Ele permite autorização apenas para usuários locais.", "correct": false },
      { "text": "Ele permite autenticação apenas para dispositivos.", "correct": false },
      { "text": "Ele permite controlar o acesso para um grupo de usuários.", "correct": true },
      { "text": "Ele é usado para proteger informações em dispositivos.", "correct": false }
    ],
    "comentario": "O OCI Identity and Access Management (IAM) permite controlar o acesso para um grupo de usuários, facilitando a gestão de permissões e acessos aos recursos na nuvem."
  },
  {
    "question": "Qual afirmação sobre os compartimentos do OCI NÃO é verdadeira?",
    "answers": [
      { "text": "É uma prática recomendada criar todos os seus recursos no compartimento raiz.", "correct": true },
      { "text": "Um compartimento é uma coleção lógica de recursos relacionados.", "correct": false },
      { "text": "Os compartimentos podem ser aninhados.", "correct": false },
      { "text": "Os compartimentos ajudam a isolar e controlar o acesso aos recursos.", "correct": false }
    ],
    "comentario": "Não é uma prática recomendada criar todos os recursos no compartimento raiz. Compartimentos são usados para organizar e isolar recursos, proporcionando um nível mais refinado de controle de acesso."
  },
  {
    "question": "Qual NÃO é um componente do OCI Identity and Access Management?",
    "answers": [
      { "text": "Grupo de Segurança de Rede", "correct": true },
      { "text": "Políticas", "correct": false },
      { "text": "Principais", "correct": false },
      { "text": "Federação", "correct": false }
    ],
    "comentario": "O Grupo de Segurança de Rede é um componente do OCI Networking, não do IAM. O IAM no OCI consiste em Principais, Políticas, Federação e outros componentes."
  },
  {
    "question": "Como um recurso no OCI é identificado?",
    "answers": [
      { "text": "Com ID da Tenancy", "correct": false },
      { "text": "Com Nome do Compartimento", "correct": false },
      { "text": "Com OCID", "correct": true },
      { "text": "Com Nome de Usuário", "correct": false }
    ],
    "comentario": "Cada recurso no OCI é identificado por um Oracle Cloud Identifier (OCID) único, que é usado para identificar o recurso."
  },
  {
  "question": "Qual a função do serviço 'Compute' no OCI?",
  "answers": [
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false },
    { "text": "Provisionar e gerenciar instâncias de máquinas virtuais e servidores na nuvem.", "correct": true },
    { "text": "Monitorar o consumo de banco de dados.", "correct": false },
    { "text": "Controlar assinaturas e pagamentos de serviços.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Object Storage' no OCI?",
  "answers": [
    { "text": "Um banco de dados relacional gerenciado.", "correct": false },
    { "text": "Um serviço de armazenamento de objetos escalável e seguro.", "correct": true },
    { "text": "Uma ferramenta de monitoramento de rede.", "correct": false },
    { "text": "Um serviço de backup local.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Identity and Access Management (IAM)' no OCI?",
  "answers": [
    { "text": "Gerenciar quem pode acessar os recursos e o que eles podem fazer.", "correct": true },
    { "text": "Armazenar arquivos na nuvem de forma segura.", "correct": false },
    { "text": "Provisionar máquinas virtuais para aplicações.", "correct": false },
    { "text": "Controlar faturamento e pagamentos.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Autonomous Database' no OCI?",
  "answers": [
    { "text": "Um banco de dados que se gerencia sozinho, otimizando performance e segurança.", "correct": true },
    { "text": "Um serviço de armazenamento de arquivos grandes.", "correct": false },
    { "text": "Uma ferramenta de monitoramento de recursos de rede.", "correct": false },
    { "text": "Um sistema de gerenciamento de usuários e acessos.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Networking' no OCI?",
  "answers": [
    { "text": "Provisionar e gerenciar redes virtuais, sub-redes e conexões seguras.", "correct": true },
    { "text": "Gerenciar pagamentos e assinaturas de serviços.", "correct": false },
    { "text": "Criar backups automáticos de bancos de dados.", "correct": false },
    { "text": "Monitorar o consumo de CPU das instâncias.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Load Balancer' no OCI?",
  "answers": [
    { "text": "Uma ferramenta para monitorar uso de disco.", "correct": false },
    { "text": "Um serviço que distribui tráfego de rede entre múltiplas instâncias para aumentar disponibilidade.", "correct": true },
    { "text": "Um sistema de backup automático de bancos de dados.", "correct": false },
    { "text": "Um serviço de autenticação de usuários.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Monitoring' no OCI?",
  "answers": [
    { "text": "Monitorar métricas, logs e eventos de recursos na nuvem.", "correct": true },
    { "text": "Criar instâncias de máquinas virtuais automaticamente.", "correct": false },
    { "text": "Gerenciar faturamento e assinaturas.", "correct": false },
    { "text": "Armazenar arquivos grandes na nuvem.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'Notifications' no OCI?",
  "answers": [
    { "text": "Enviar mensagens e alertas para usuários ou sistemas automaticamente.", "correct": true },
    { "text": "Gerenciar redes e conexões de VPN.", "correct": false },
    { "text": "Armazenar dados em bancos de dados relacionais.", "correct": false },
    { "text": "Monitorar desempenho de CPUs e memória.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Resource Manager' no OCI?",
  "answers": [
    { "text": "Gerenciar recursos de nuvem usando automação com Terraform.", "correct": true },
    { "text": "Distribuir tráfego de rede entre servidores.", "correct": false },
    { "text": "Controlar faturamento de serviços.", "correct": false },
    { "text": "Armazenar objetos de forma escalável.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Security' no OCI?",
  "answers": [
    { "text": "Um conjunto de ferramentas para proteger dados, redes e aplicativos na nuvem.", "correct": true },
    { "text": "Um sistema para criar instâncias de banco de dados.", "correct": false },
    { "text": "Um serviço de envio de mensagens.", "correct": false },
    { "text": "Um balanceador de carga de tráfego de rede.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Data Integration' no OCI?",
  "answers": [
    { "text": "Permite integrar dados de diferentes fontes para análises e relatórios.", "correct": true },
    { "text": "Gerencia instâncias de máquinas virtuais.", "correct": false },
    { "text": "Distribui tráfego de rede entre servidores.", "correct": false },
    { "text": "Armazena arquivos de forma segura e escalável.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Streaming' no OCI?",
  "answers": [
    { "text": "Permitir ingestão, processamento e transmissão de dados em tempo real.", "correct": true },
    { "text": "Monitorar usuários e acessos a recursos.", "correct": false },
    { "text": "Gerenciar assinaturas e pagamentos.", "correct": false },
    { "text": "Provisionar instâncias de banco de dados.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'Events' no OCI?",
  "answers": [
    { "text": "Detecta mudanças em recursos e aciona ações automáticas.", "correct": true },
    { "text": "Distribui tráfego de rede entre múltiplos servidores.", "correct": false },
    { "text": "Armazena objetos de forma escalável.", "correct": false },
    { "text": "Gerencia identidades e acessos de usuários.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Functions' no OCI?",
  "answers": [
    { "text": "Executar código em resposta a eventos sem precisar gerenciar servidores.", "correct": true },
    { "text": "Criar e gerenciar redes virtuais.", "correct": false },
    { "text": "Monitorar métricas e logs de recursos.", "correct": false },
    { "text": "Gerenciar pagamentos e assinaturas.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Vault' no OCI?",
  "answers": [
    { "text": "Armazenar e gerenciar chaves criptográficas e segredos de forma segura.", "correct": true },
    { "text": "Gerenciar máquinas virtuais e instâncias.", "correct": false },
    { "text": "Enviar notificações e alertas para usuários.", "correct": false },
    { "text": "Distribuir tráfego de rede entre servidores.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'API Gateway' no OCI?",
  "answers": [
    { "text": "Gerenciar, proteger e expor APIs para aplicações.", "correct": true },
    { "text": "Distribuir tráfego entre máquinas virtuais.", "correct": false },
    { "text": "Monitorar métricas de rede.", "correct": false },
    { "text": "Armazenar dados de forma escalável.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'Analytics' no OCI?",
  "answers": [
    { "text": "Permite análise de grandes volumes de dados para insights de negócios.", "correct": true },
    { "text": "Gerencia identidades e acessos de usuários.", "correct": false },
    { "text": "Cria instâncias de banco de dados autônomas.", "correct": false },
    { "text": "Distribui tráfego de rede entre servidores.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Email Delivery' no OCI?",
  "answers": [
    { "text": "Enviar e-mails de forma segura e confiável para aplicações.", "correct": true },
    { "text": "Gerenciar máquinas virtuais e instâncias.", "correct": false },
    { "text": "Monitorar logs e métricas de recursos.", "correct": false },
    { "text": "Controlar pagamentos e assinaturas de serviços.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Events Service' no OCI?",
  "answers": [
    { "text": "Detecta alterações nos recursos e aciona respostas automáticas.", "correct": true },
    { "text": "Armazena objetos de forma escalável.", "correct": false },
    { "text": "Distribui tráfego entre instâncias de servidores.", "correct": false },
    { "text": "Gerencia identidades e permissões de usuários.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Logging' no OCI?",
  "answers": [
    { "text": "Coletar, armazenar e analisar logs de aplicações e recursos.", "correct": true },
    { "text": "Provisionar instâncias de banco de dados.", "correct": false },
    { "text": "Gerenciar tráfego de rede entre servidores.", "correct": false },
    { "text": "Enviar notificações e alertas para usuários.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Oracle Cloud Marketplace' no OCI?",
  "answers": [
    { "text": "Um repositório de aplicativos e serviços prontos para uso na nuvem.", "correct": true },
    { "text": "Um serviço de monitoramento de instâncias.", "correct": false },
    { "text": "Um banco de dados relacional gerenciado.", "correct": false },
    { "text": "Um serviço de balanceamento de carga.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Container Engine for Kubernetes (OKE)' no OCI?",
  "answers": [
    { "text": "Gerenciar clusters Kubernetes para execução de containers de forma escalável.", "correct": true },
    { "text": "Criar backups automáticos de bancos de dados.", "correct": false },
    { "text": "Enviar notificações de eventos.", "correct": false },
    { "text": "Armazenar arquivos de forma segura e escalável.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'Resource Manager' no OCI?",
  "answers": [
    { "text": "Automatiza o provisionamento de recursos de nuvem usando Terraform.", "correct": true },
    { "text": "Distribui tráfego entre máquinas virtuais.", "correct": false },
    { "text": "Gerencia identidades e acessos de usuários.", "correct": false },
    { "text": "Armazena objetos de forma segura e escalável.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Marketplace' no OCI?",
  "answers": [
    { "text": "Disponibilizar softwares e soluções de parceiros prontos para uso na nuvem.", "correct": true },
    { "text": "Monitorar métricas de CPU e memória.", "correct": false },
    { "text": "Gerenciar pagamentos e assinaturas.", "correct": false },
    { "text": "Distribuir tráfego entre instâncias de servidores.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Backup' no OCI?",
  "answers": [
    { "text": "Criar e gerenciar backups de dados de forma segura e automatizada.", "correct": true },
    { "text": "Gerenciar identidades e permissões de usuários.", "correct": false },
    { "text": "Executar funções sem gerenciar servidores.", "correct": false },
    { "text": "Enviar notificações e alertas.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Autonomous JSON Database' no OCI?",
  "answers": [
    { "text": "Banco de dados autônomo otimizado para armazenar dados em formato JSON.", "correct": true },
    { "text": "Serviço para monitoramento de métricas de rede.", "correct": false },
    { "text": "Enviar notificações de eventos para usuários.", "correct": false },
    { "text": "Gerenciar balanceamento de carga de tráfego.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'Cloud Shell' no OCI?",
  "answers": [
    { "text": "Fornece uma interface de terminal pronta para gerenciar recursos da nuvem.", "correct": true },
    { "text": "Gerencia identidades e acessos de usuários.", "correct": false },
    { "text": "Distribui tráfego entre servidores.", "correct": false },
    { "text": "Cria backups automáticos de bancos de dados.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Data Safe' no OCI?",
  "answers": [
    { "text": "Proteger dados sensíveis, monitorar e auditar bancos de dados.", "correct": true },
    { "text": "Provisionar instâncias de máquinas virtuais.", "correct": false },
    { "text": "Armazenar arquivos de forma segura.", "correct": false },
    { "text": "Enviar alertas e notificações de eventos.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Edge Services' no OCI?",
  "answers": [
    { "text": "Oferece serviços de rede próximos aos usuários para melhorar desempenho e segurança.", "correct": true },
    { "text": "Gerencia identidades e permissões de usuários.", "correct": false },
    { "text": "Executa funções sem servidores.", "correct": false },
    { "text": "Cria backups automáticos de dados.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Cost Management' no OCI?",
  "answers": [
    { "text": "Monitorar e gerenciar custos e consumo de recursos na nuvem.", "correct": true },
    { "text": "Distribuir tráfego entre instâncias de servidores.", "correct": false },
    { "text": "Gerenciar chaves criptográficas e segredos.", "correct": false },
    { "text": "Provisionar bancos de dados autônomos.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Oracle Cloud Infrastructure Registry (OCIR)'?",
  "answers": [
    { "text": "Um repositório para armazenar e gerenciar imagens de containers Docker.", "correct": true },
    { "text": "Um banco de dados autônomo para JSON.", "correct": false },
    { "text": "Serviço de monitoramento de métricas e logs.", "correct": false },
    { "text": "Distribuidor de tráfego entre múltiplas instâncias.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Marketplace Images' no OCI?",
  "answers": [
    { "text": "Disponibilizar imagens de máquinas virtuais e softwares prontos para uso.", "correct": true },
    { "text": "Armazenar dados de forma segura e escalável.", "correct": false },
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false },
    { "text": "Enviar notificações e alertas para aplicações.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'GoldenGate' no OCI?",
  "answers": [
    { "text": "Permite replicação e integração de dados em tempo real entre bancos de dados.", "correct": true },
    { "text": "Gerencia balanceamento de tráfego de rede.", "correct": false },
    { "text": "Armazena arquivos de forma segura e escalável.", "correct": false },
    { "text": "Provisiona instâncias de máquinas virtuais.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Resource Discovery' no OCI?",
  "answers": [
    { "text": "Identificar recursos disponíveis e dependências dentro da nuvem.", "correct": true },
    { "text": "Criar backups automáticos de bancos de dados.", "correct": false },
    { "text": "Monitorar métricas e logs de servidores.", "correct": false },
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'Service Connector Hub' no OCI?",
  "answers": [
    { "text": "Permite criar pipelines que conectam serviços e transferem dados automaticamente.", "correct": true },
    { "text": "Distribui tráfego entre múltiplas instâncias de servidores.", "correct": false },
    { "text": "Gerencia chaves criptográficas e segredos.", "correct": false },
    { "text": "Cria instâncias de bancos de dados autônomos.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Services' no OCI?",
  "answers": [
    { "text": "Fornecer APIs e ferramentas de inteligência artificial para aplicações.", "correct": true },
    { "text": "Gerenciar identidades e permissões de usuários.", "correct": false },
    { "text": "Distribuir tráfego entre servidores.", "correct": false },
    { "text": "Armazenar arquivos de forma escalável.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'Digital Assistant' no OCI?",
  "answers": [
    { "text": "Permite criar chatbots e assistentes virtuais inteligentes.", "correct": true },
    { "text": "Provisiona máquinas virtuais automaticamente.", "correct": false },
    { "text": "Cria backups automáticos de dados.", "correct": false },
    { "text": "Gerencia tráfego de rede e balanceamento de carga.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'Knowledge Management' no OCI?",
  "answers": [
    { "text": "Armazenar e gerenciar informações e conhecimentos para aplicativos de AI.", "correct": true },
    { "text": "Monitorar métricas e logs de servidores.", "correct": false },
    { "text": "Distribuir tráfego entre múltiplas instâncias de servidores.", "correct": false },
    { "text": "Gerenciar assinaturas e pagamentos de serviços.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'AI Document Understanding' no OCI?",
  "answers": [
    { "text": "Permite extrair informações de documentos de forma automatizada usando IA.", "correct": true },
    { "text": "Criar instâncias de banco de dados autônomo.", "correct": false },
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false },
    { "text": "Enviar notificações e alertas de eventos.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Language' no OCI?",
  "answers": [
    { "text": "Processar e compreender linguagem natural para aplicativos inteligentes.", "correct": true },
    { "text": "Distribuir tráfego entre servidores.", "correct": false },
    { "text": "Provisionar instâncias de máquinas virtuais.", "correct": false },
    { "text": "Gerenciar custos e consumo de recursos.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'AI Vision' no OCI?",
  "answers": [
    { "text": "Permite analisar imagens e vídeos usando inteligência artificial.", "correct": true },
    { "text": "Gerencia instâncias de máquinas virtuais.", "correct": false },
    { "text": "Armazena dados de forma segura e escalável.", "correct": false },
    { "text": "Distribui tráfego de rede entre múltiplos servidores.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Speech' no OCI?",
  "answers": [
    { "text": "Permitir reconhecimento de voz e conversão de texto em fala em aplicações.", "correct": true },
    { "text": "Criar backups automáticos de bancos de dados.", "correct": false },
    { "text": "Monitorar métricas e logs de servidores.", "correct": false },
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'AI Anomaly Detection' no OCI?",
  "answers": [
    { "text": "Detectar padrões anômalos em dados para prevenir problemas ou fraudes.", "correct": true },
    { "text": "Provisionar máquinas virtuais automaticamente.", "correct": false },
    { "text": "Gerenciar custos e consumo de recursos.", "correct": false },
    { "text": "Enviar notificações e alertas para usuários.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Recommendations' no OCI?",
  "answers": [
    { "text": "Fornecer recomendações personalizadas com base em dados de usuários e comportamento.", "correct": true },
    { "text": "Distribuir tráfego entre múltiplas instâncias de servidores.", "correct": false },
    { "text": "Gerenciar identidades e permissões de usuários.", "correct": false },
    { "text": "Armazenar objetos de forma segura e escalável.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'AI Language Translation' no OCI?",
  "answers": [
    { "text": "Permitir tradução automática de textos entre diferentes idiomas usando IA.", "correct": true },
    { "text": "Provisionar instâncias de banco de dados autônomo.", "correct": false },
    { "text": "Monitorar métricas e logs de servidores.", "correct": false },
    { "text": "Gerenciar tráfego de rede entre servidores.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Digital Assistant' no OCI?",
  "answers": [
    { "text": "Criar chatbots e assistentes virtuais inteligentes para interações automatizadas.", "correct": true },
    { "text": "Provisionar instâncias de máquinas virtuais.", "correct": false },
    { "text": "Gerenciar backups de dados.", "correct": false },
    { "text": "Distribuir tráfego de rede entre servidores.", "correct": false }
  ]
},
{
  "question": "O que é o serviço 'AI Document OCR' no OCI?",
  "answers": [
    { "text": "Permite extrair texto de documentos digitalizados usando inteligência artificial.", "correct": true },
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false },
    { "text": "Armazenar dados de forma escalável e segura.", "correct": false },
    { "text": "Monitorar métricas e logs de recursos.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Knowledge Assistant' no OCI?",
  "answers": [
    { "text": "Fornecer respostas e insights automáticos a partir de bases de conhecimento.", "correct": true },
    { "text": "Criar instâncias de banco de dados autônomo.", "correct": false },
    { "text": "Gerenciar tráfego de rede entre múltiplos servidores.", "correct": false },
    { "text": "Enviar notificações e alertas para usuários.", "correct": false }
  ]
},
{
  "question": "O que faz o serviço 'AI Form Recognizer' no OCI?",
  "answers": [
    { "text": "Extrair dados estruturados de formulários e documentos automaticamente.", "correct": true },
    { "text": "Provisionar máquinas virtuais automaticamente.", "correct": false },
    { "text": "Distribuir tráfego entre múltiplas instâncias de servidores.", "correct": false },
    { "text": "Gerenciar custos e consumo de recursos na nuvem.", "correct": false }
  ]
},
{
  "question": "Qual a função do serviço 'AI Vision Anomaly Detection' no OCI?",
  "answers": [
    { "text": "Detectar automaticamente anomalias em imagens ou vídeos usando IA.", "correct": true },
    { "text": "Gerenciar identidades e acessos de usuários.", "correct": false },
    { "text": "Criar backups automáticos de bancos de dados.", "correct": false },
    { "text": "Distribuir tráfego entre múltiplas instâncias de servidores.", "correct": false }
  ]
},
{
    question:
      "De acordo com os 'Best Practices for Identity and Access Management (IAM) in Oracle Cloud Infrastructure', qual é a restrição principal para a divulgação e distribuição de seus documentos proprietários?",
    answers: [
      {
        text: "Podem ser divulgados livremente, desde que seja feita a devida citação.",
        correct: false,
      },
      {
        text: "Podem ser copiados e reproduzidos apenas para uso interno, sem distribuição externa.",
        correct: false,
      },
      {
        text: "Não podem ser divulgados, copiados, reproduzidos ou distribuídos a ninguém fora da Oracle sem consentimento prévio por escrito da Oracle.",
        correct: true,
      },
      {
        text: "Apenas as seções de 'Overview' e 'Conclusion' podem ser compartilhadas publicamente.",
        correct: false,
      },
    ],
    comentario:
      "Os documentos proprietários da Oracle, como as 'Best Practices for Identity and Access Management (IAM) in Oracle Cloud Infrastructure', não podem ser divulgados, copiados, reproduzidos ou distribuídos a ninguém fora da Oracle sem consentimento prévio por escrito da empresa.",
  },
  {
    question:
      "O que são 'compartments' (compartimentos) no contexto do Oracle Cloud Infrastructure (OCI)?",
    answers: [
      {
        text: "São regiões geográficas onde os serviços OCI são implantados.",
        correct: false,
      },
      {
        text: "São redes virtuais privadas configuradas nos data centers da Oracle.",
        correct: false,
      },
      {
        text: "São coleções de recursos relacionados, usadas para organizar e isolar recursos da nuvem.",
        correct: true,
      },
      {
        text: "São as unidades de faturamento para os serviços OCI.",
        correct: false,
      },
    ],
    comentario:
      "No OCI, os 'compartments' (compartimentos) são coleções de recursos relacionados, utilizadas para organizar e isolar recursos da nuvem.",
  },
  {
    question:
      "Qual é uma das principais vantagens do Oracle Autonomous JSON Database (AJD) em comparação com outros armazenamentos de documentos NoSQL especializados, conforme as fontes?",
    answers: [
      {
        text: "Ele suporta apenas APIs SODA, limitando a flexibilidade do desenvolvedor.",
        correct: false,
      },
      {
        text: "Ele sempre garante consistência transacional (ACID), enquanto outros NoSQL frequentemente a sacrificam por performance.",
        correct: true,
      },
      {
        text: "Não oferece acesso SQL/PLSQL sobre os dados JSON.",
        correct: false,
      },
      {
        text: "Possui uma capacidade máxima de documento de 16 MB.",
        correct: false,
      },
    ],
    comentario:
      "Uma vantagem chave do Oracle Autonomous JSON Database (AJD) é que ele sempre garante consistência transacional (ACID), algo que muitos outros armazenamentos de documentos NoSQL especializados frequentemente sacrificam em prol do desempenho.",
  },
  {
    question:
      "No contexto do FinOps e gerenciamento de custos na Oracle Cloud Infrastructure (OCI), qual serviço oferece recomendações para identificar recursos subutilizados e otimizar custos?",
    answers: [
      { text: "FinOps Hub", correct: false },
      { text: "Subscriptions and Payments", correct: false },
      { text: "Cost Analysis and Reports", correct: false },
      { text: "Cloud Advisor", correct: true },
    ],
    comentario:
      "O serviço Cloud Advisor na Oracle Cloud Infrastructure é projetado para oferecer recomendações que ajudam a identificar recursos subutilizados e, consequentemente, otimizar os custos na nuvem.",
  },
  {
    question:
      "Qual é uma das formas de exportar o conteúdo da página 'Oracle Cloud - Wikipedia'?",
    answers: [
      {
        text: "Acessando o 'FinOps Hub' na console da OCI.",
        correct: false,
      },
      { text: "Clicando na opção 'Download as PDF'.", correct: true },
      {
        text: "Utilizando o 'Oracle Zero Downtime Migration'.",
        correct: false,
      },
      {
        text: "Apenas através de uma solicitação direta à Oracle Corporation.",
        correct: false,
      },
    ],
    comentario:
      "A Wikipedia oferece funcionalidades para exportar o conteúdo de suas páginas, incluindo a opção de 'Download as PDF' ou 'Printable version'.",
  },
  {
    question:
      "Qual serviço do Oracle Cloud Infrastructure (OCI) é responsável por controlar quem tem acesso aos recursos da nuvem e que tipo de acesso um grupo de usuários possui?",
    answers: [
      { text: "Oracle Cloud Advisor", correct: false },
      { text: "Oracle Identity and Access Management (IAM)", correct: true },
      { text: "Oracle FinOps Hub", correct: false },
      { text: "Oracle Zero Downtime Migration", correct: false },
    ],
    comentario:
      "O serviço Oracle Identity and Access Management (IAM) no OCI é explicitamente responsável por controlar o acesso aos recursos da nuvem, determinando quem pode acessar o quê e com qual nível de permissão.",
  },
  {
    question:
      "No contexto do IAM do OCI, o que é um 'compartment' (compartimento)?",
    answers: [
      {
        text: "Uma região geográfica onde os serviços OCI são implantados.",
        correct: false,
      },
      {
        text: "Uma rede virtual privada para isolamento de tráfego.",
        correct: false,
      },
      {
        text: "Uma coleção de recursos relacionados, usada para organizar e isolar recursos da nuvem para fins de medição de uso, faturamento, acesso e isolamento.",
        correct: true,
      },
      {
        text: "Uma unidade de faturamento para os serviços OCI.",
        correct: false,
      },
    ],
    comentario:
      "No OCI, um 'compartment' (compartimento) é definido como uma coleção de recursos relacionados, utilizada para organizar e isolar recursos da nuvem, sendo fundamental para medição de uso, faturamento, controle de acesso e isolamento.",
  },
  {
    question:
      "Qual é o compartimento raiz que contém todos os recursos OCI de uma organização e é automaticamente criado pela Oracle?",
    answers: [
      { text: "Sandbox Compartment", correct: false },
      { text: "Production Compartment", correct: false },
      { text: "Consumer Compartment", correct: false },
      { text: "Tenancy", correct: true },
    ],
    comentario:
      "A 'Tenancy' é o compartimento de nível superior e raiz no Oracle Cloud Infrastructure, criado automaticamente pela Oracle para cada organização e contendo todos os seus recursos OCI.",
  },
  {
    question:
      "Qual o princípio de segurança que o serviço IAM do OCI aplica por padrão, significando que novos usuários não podem realizar ações em nenhum recurso até que as permissões apropriadas sejam concedidas?",
    answers: [
      { text: "Zero Trust Architecture", correct: false },
      { text: "Princípio do menor privilégio (least privilege)", correct: true },
      { text: "Acesso adaptativo (adaptive access)", correct: false },
      { text: "Autenticação multifator (MFA)", correct: false },
    ],
    comentario:
      "O serviço IAM do OCI adota por padrão o 'Princípio do menor privilégio' (least privilege), que estabelece que novos usuários não têm permissão para realizar ações em nenhum recurso até que as permissões específicas sejam explicitamente concedidas.",
  },
  {
    question:
      "Como as políticas (policies) no OCI concedem acesso aos recursos?",
    answers: [
      {
        text: "Em nível de usuário individual e por recurso específico.",
        correct: false,
      },
      { text: "Em nível de grupo e de compartimento.", correct: true },
      {
        text: "Somente através de domínios de identidade.",
        correct: false,
      },
      { text: "Apenas para recursos marcados com tags.", correct: false },
    ],
    comentario:
      "As políticas no OCI são estruturadas para conceder acesso aos recursos em um nível que abrange grupos de usuários e compartimentos, permitindo um gerenciamento eficiente de permissões.",
  },
  {
    question:
      "Qual é a profundidade máxima de aninhamento de compartimentos permitida no OCI, e o que um compartimento aninhado herda?",
    answers: [
      {
        text: "Três níveis de profundidade, e herda apenas configurações de rede.",
        correct: false,
      },
      {
        text: "Cinco níveis de profundidade, e herda apenas usuários e grupos.",
        correct: false,
      },
      {
        text: "Seis níveis de profundidade, e herda políticas de seu compartimento pai.",
        correct: true,
      },
      {
        text: "Ilimitada, e não herda nada, exigindo políticas explícitas.",
        correct: false,
      },
    ],
    comentario:
      "No OCI, a profundidade máxima de aninhamento de compartimentos é de seis níveis, e um compartimento aninhado automaticamente herda as políticas definidas em seu compartimento pai.",
  },
  {
    question:
      "Qual é a recomendação para o uso do grupo de administradores do domínio padrão (default domain admin group) no OCI?",
    answers: [
      {
        text: "Usá-lo para todas as atividades diárias, pois ele tem privilégios de superusuário.",
        correct: false,
      },
      {
        text: "Não usá-lo para atividades diárias; em vez disso, criar um administrador separado para gerenciar recursos específicos no OCI.",
        correct: true,
      },
      {
        text: "Usá-lo apenas para tarefas de automação e scripts.",
        correct: false,
      },
      {
        text: "É obrigatório que todos os administradores façam parte deste grupo.",
        correct: false,
      },
    ],
    comentario:
      "A melhor prática de segurança para o OCI é não utilizar o grupo de administradores do domínio padrão para atividades diárias. Em vez disso, recomenda-se criar administradores separados com privilégios específicos para gerenciar recursos, reduzindo o risco de acesso excessivo.",
  },
  {
    question: "O que são 'Identity domains' (domínios de identidade) no OCI?",
    answers: [
      {
        text: "Regiões geográficas onde os recursos IAM residem.",
        correct: false,
      },
      {
        text: "Recursos OCI que atuam como contêineres para gerenciar usuários, grupos e grupos dinâmicos; federar e provisionar usuários; configurar SSO e MFA.",
        correct: true,
      },
      {
        text: "Documentos que especificam quem pode acessar quais recursos e como.",
        correct: false,
      },
      {
        text: "Coleções de recursos de computação.",
        correct: false,
      },
    ],
    comentario:
      "Os 'Identity domains' (domínios de identidade) no OCI são recursos que servem como contêineres para gerenciar usuários, grupos e grupos dinâmicos, além de facilitar a federação e o provisionamento de usuários, e a configuração de SSO (Single Sign-On) e MFA (Autenticação Multifator).",
  },
  {
    question:
      "Quais são os tipos de domínios de identidade associados a um domínio, que determinam os limites e recursos disponíveis, conforme o documento?",
    answers: [
      { text: "Básico, Avançado, Empresarial.", correct: false },
      { text: "Desenvolvedor, Teste, Produção.", correct: false },
      { text: "Público, Privado, Híbrido.", correct: false },
      {
        text: "Free Tier, Oracle Apps, Oracle Apps Premium, Premium e External.",
        correct: true,
      },
    ],
    comentario:
      "Os tipos de domínios de identidade no OCI que definem os limites e recursos disponíveis são Free Tier, Oracle Apps, Oracle Apps Premium, Premium e External.",
  },
  {
    question:
      "Qual é uma prática recomendada para gerenciar contas de administrador no OCI, a fim de garantir a segurança?",
    answers: [
      {
        text: "Compartilhar credenciais de administrador para simplificar o acesso.",
        correct: false,
      },
      {
        text: "Desativar a MFA para contas de administrador para evitar bloqueios.",
        correct: false,
      },
      {
        text: "Ativar MFA para todas as contas de administrador com fatores mais seguros, como chaves de segurança FIDO2 ou notificação push de aplicativo móvel com biometria.",
        correct: true,
      },
      {
        text: "Monitorar contas de administrador apenas uma vez por ano.",
        correct: false,
      },
    ],
    comentario:
      "Para a segurança das contas de administrador no OCI, é fortemente recomendado ativar a Autenticação Multifator (MFA) utilizando fatores de segurança robustos, como chaves de segurança FIDO2 ou notificação push de aplicativo móvel com biometria.",
  },
  {
    question:
      "O que é uma 'break glass' (conta de emergência) no OCI e qual seu propósito?",
    answers: [
      {
        text: "Uma conta de usuário comum com privilégios limitados para testes.",
        correct: false,
      },
      {
        text: "Uma conta usada para federação com provedores de identidade externos.",
        correct: false,
      },
      {
        text: "Uma conta criada para uso de emergência quando ninguém consegue acessar o Oracle Cloud Console.",
        correct: true,
      },
      {
        text: "Uma conta de serviço para instâncias de computação.",
        correct: false,
      },
    ],
    comentario:
      "Uma conta 'break glass' (conta de emergência) no OCI é um tipo de conta especial criada para ser utilizada em situações críticas onde o acesso normal ao Oracle Cloud Console é comprometido.",
  },
  {
    question: "Ao configurar a federação no IAM, quais protocolos são suportados?",
    answers: [
      { text: "LDAP e Kerberos.", correct: false },
      { text: "OAuth 1.0 e OpenID Connect 1.0.", correct: false },
      { text: "SAML 2.0 e OpenID Connect.", correct: true },
      { text: "TACACS+ e RADIUS.", correct: false },
    ],
    comentario:
      "Para a configuração de federação no serviço IAM do OCI, os protocolos de autenticação suportados são SAML 2.0 e OpenID Connect.",
  },
  {
    question:
      "Para o gerenciamento de permissões no OCI, qual é a recomendação inicial para a escrita de políticas?",
    answers: [
      {
        text: "Começar com definições de política abrangentes e depois restringir.",
        correct: false,
      },
      {
        text: "Começar com definições de política mais granulares e depois atualizá-las para diferentes casos de uso.",
        correct: true,
      },
      {
        text: "Usar o verbo manage all-resources sempre que possível para simplificar.",
        correct: false,
      },
      {
        text: "Evitar o uso de domínios de identidade em declarações de política.",
        correct: false,
      },
    ],
    comentario:
      "A recomendação para o gerenciamento de permissões no OCI é iniciar com políticas mais granulares e, então, ajustá-las e atualizá-las conforme novos casos de uso surgem, garantindo o princípio do menor privilégio.",
  },
  {
    question:
      "Como o IAM do OCI permite que os usuários redefinam suas senhas e registrem dispositivos MFA por conta própria?",
    answers: [
      {
        text: "Através de uma solicitação ao suporte técnico.",
        correct: false,
      },
      {
        text: "Usando apenas a redefinição de senha manual por um administrador.",
        correct: false,
      },
      {
        text: "Através de recursos de autoatendimento (self-service password reset).",
        correct: true,
      },
      { text: "Somente via API REST.", correct: false },
    ],
    comentario:
      "O IAM do OCI oferece recursos de autoatendimento (self-service password reset) que permitem aos usuários redefinir suas próprias senhas e registrar dispositivos para Autenticação Multifator (MFA) de forma independente.",
  },
  {
    question:
      "Qual o fator de MFA recomendado para contas de administrador que oferece maior segurança do que um OTP via SMS ou e-mail?",
    answers: [
      { text: "OTP via e-mail.", correct: false },
      { text: "OTP via SMS.", correct: false },
      {
        text: "Chaves de segurança FIDO2 ou notificação push de aplicativo móvel com biometria.",
        correct: true,
      },
      { text: "Perguntas de segurança.", correct: false },
    ],
    comentario:
      "Para contas de administrador, fatores de Autenticação Multifator (MFA) como chaves de segurança FIDO2 ou notificações push de aplicativo móvel com biometria são recomendados por oferecerem um nível de segurança superior em comparação com OTPs via SMS ou e-mail.",
  },
  {
    question: "Como o OCI IAM suporta a importação de usuários de fontes externas?",
    answers: [
      {
        text: "Apenas através da criação manual na console.",
        correct: false,
      },
      { text: "Apenas via SCIM APIs.", correct: false },
      {
        text: "Através do App Catalog, SCIM APIs, componente Bridge (Active Directory Bridge e Provisioning bridge) e Just-in-Time (JIT) provisioning durante a federação.",
        correct: true,
      },
      {
        text: "Exclusivamente através da sincronização de senhas.",
        correct: false,
      },
    ],
    comentario:
      "O OCI IAM oferece diversas maneiras de importar usuários de fontes externas, incluindo o App Catalog, SCIM APIs, componentes Bridge (como Active Directory Bridge e Provisioning bridge) e o provisionamento Just-in-Time (JIT) durante a federação.",
  },
  {
    question:
      "Qual é a principal recomendação para o gerenciamento de senhas no IAM?",
    answers: [
      { text: "Confiar na política de senha padrão.", correct: false },
      {
        text: "Não depender da política de senha padrão; em vez disso, criar uma política de senha personalizada para atender aos requisitos de conformidade da organização.",
        correct: true,
      },
      {
        text: "Usar a mesma política de senha para todos os grupos de usuários.",
        correct: false,
      },
      {
        text: "Desativar o requisito de complexidade de senha.",
        correct: false,
      },
    ],
    comentario:
      "A principal recomendação para o gerenciamento de senhas no IAM é não confiar na política de senha padrão. É crucial criar uma política de senha personalizada que atenda aos requisitos de conformidade específicos da organização.",
  },
  {
    question:
      "O que as 'Instance Principals' e 'Dynamic Groups' permitem no OCI IAM?",
    answers: [
      {
        text: "Gerenciar usuários e grupos de forma tradicional.",
        correct: false,
      },
      {
        text: "Permitem que as instâncias de computação chamem APIs protegidas pelo IAM sem precisar criar usuários IAM ou gerenciar credenciais para cada instância.",
        correct: true,
      },
      {
        text: "Autenticar usuários externos via federação.",
        correct: false,
      },
      {
        text: "Controlar o acesso a recursos de armazenamento de objetos.",
        correct: false,
      },
    ],
    comentario:
      "'Instance Principals' e 'Dynamic Groups' no OCI IAM são funcionalidades que permitem que instâncias de computação façam chamadas a APIs protegidas pelo IAM diretamente, eliminando a necessidade de criar usuários IAM ou gerenciar credenciais para cada instância individualmente.",
  },
  {
    question:
      "Qual a implicação da herança de políticas em compartimentos aninhados?",
    answers: [
      {
        text: "Políticas em compartimentos filhos sobrescrevem todas as políticas dos pais.",
        correct: false,
      },
      {
        text: "Cada compartimento deve ter suas próprias políticas completamente independentes.",
        correct: false,
      },
      {
        text: "Um compartimento aninhado herda políticas de seu compartimento pai.",
        correct: true,
      },
      {
        text: "A herança de políticas só se aplica a usuários, não a recursos.",
        correct: false,
      },
    ],
    comentario:
      "A implicação da herança de políticas em compartimentos aninhados é que as políticas definidas em um compartimento pai são herdadas pelos compartimentos filhos, simplificando o gerenciamento de acesso.",
  },
  {
    question:
      "De acordo com as melhores práticas, qual o recomendado para limitar o número de administradores que têm acesso para criar políticas?",
    answers: [
      {
        text: "Não há limite, quanto mais administradores, mais segura a rede.",
        correct: false,
      },
      {
        text: "Permitir que todos os membros de um grupo tenham permissão para criar políticas.",
        correct: false,
      },
      {
        text: "Limitar o número de administradores que têm acesso para criar políticas.",
        correct: true,
      },
      {
        text: "Permitir que apenas o administrador do domínio padrão crie políticas.",
        correct: false,
      },
    ],
    comentario:
      "As melhores práticas de segurança no OCI recomendam limitar o número de administradores que possuem permissão para criar políticas, a fim de minimizar o risco de configurações incorretas ou acesso indevido.",
  },
  {
    question:
      "Por que o documento recomenda usar permissões específicas (e.g., manage policies) em vez de manage all-resources em políticas?",
    answers: [
      {
        text: "manage all-resources é uma palavra-chave obsoleta.",
        correct: false,
      },
      {
        text: "Porque manage all-resources significa gerenciar tudo, incluindo políticas, o que pode conceder privilégios excessivos.",
        correct: true,
      },
      {
        text: "manage all-resources não permite granularidade.",
        correct: false,
      },
      {
        text: "Não há diferença prática entre os dois.",
        correct: false,
      },
    ],
    comentario:
      "O uso de manage all-resources em políticas é desaconselhado porque concede privilégios excessivos, permitindo gerenciar tudo, inclusive as próprias políticas, o que pode ser um risco de segurança. Permissões específicas garantem o princípio do menor privilégio.",
  },
  {
    question: "O que é o 'Tag-Based Access Control (TBAC)' no OCI?",
    answers: [
      { text: "Um sistema de faturamento baseado em tags.", correct: false },
      {
        text: "Um método para organizar recursos usando pastas.",
        correct: false,
      },
      {
        text: "A capacidade de controlar o acesso a recursos no OCI usando tags, permitindo definir políticas de acesso com tags que abrangem compartimentos, grupos e recursos.",
        correct: true,
      },
      { text: "Uma ferramenta para monitorar o uso de tags.", correct: false },
    ],
    comentario:
      "O 'Tag-Based Access Control (TBAC)' no OCI é uma funcionalidade que permite controlar o acesso a recursos da nuvem utilizando tags, possibilitando a definição de políticas de acesso que se estendem por compartimentos, grupos e recursos.",
  },
  {
    question: "Qual é uma recomendação ao usar o TBAC?",
    answers: [
      {
        text: "Permitir que qualquer usuário aplique tags a qualquer recurso.",
        correct: false,
      },
      { text: "Controlar quem pode aplicar uma tag aos recursos.", correct: true },
      {
        text: "Ignorar o impacto das tags nas políticas de acesso.",
        correct: false,
      },
      {
        text: "Usar informações confidenciais nas tags para identificação.",
        correct: false,
      },
    ],
    comentario:
      "Ao utilizar o Tag-Based Access Control (TBAC), é recomendado controlar rigidamente quem pode aplicar tags aos recursos, pois as tags podem afetar diretamente as políticas de acesso e a segurança.",
  },
  {
    question:
      "Qual é um dos objetivos das 'sign-on policies' (políticas de login) no IAM?",
    answers: [
      {
        text: "Gerenciar o provisionamento de usuários.",
        correct: false,
      },
      {
        text: "Criar novos domínios de identidade.",
        correct: false,
      },
      {
        text: "Configurar regras para acesso a aplicativos, autenticação por etapas (step up authentication), MFA e pontuação de risco adaptativa (adaptive risk scoring) para desafiar ou negar acesso.",
        correct: true,
      },
      {
        text: "Definir a região home para um domínio.",
        correct: false,
      },
    ],
    comentario:
      "As 'sign-on policies' (políticas de login) no IAM são projetadas para configurar regras que governam o acesso a aplicativos, incluindo autenticação por etapas, Autenticação Multifator (MFA) e pontuação de risco adaptativa para desafios de acesso ou negação.",
  },
  {
    question:
      "Qual é o objetivo principal dos serviços de FinOps, gerenciamento de custos na nuvem e governança do Oracle Cloud Infrastructure (OCI)?",
    answers: [
      {
        text: "Fornecer apenas relatórios de uso diário.",
        correct: false,
      },
      {
        text: "Ajudar os clientes a rastrear e orçar os custos da nuvem, otimizar e reduzir gastos e operar com maior eficiência por meio de uma governança aprimorada.",
        correct: true,
      },
      {
        text: "Gerenciar exclusivamente as licenças de software Oracle.",
        correct: false,
      },
      {
        text: "Focar apenas na migração de bancos de dados para a nuvem.",
        correct: false,
      },
    ],
    comentario:
      "O objetivo principal dos serviços de FinOps, gerenciamento de custos e governança do OCI é auxiliar os clientes no rastreamento e orçamento dos custos da nuvem, otimizando e reduzindo gastos para operar com maior eficiência e governança aprimorada.",
  },
  {
    question: "O que o 'FinOps Hub' representa na Console do OCI?",
    answers: [
      {
        text: "Um serviço para gerenciar a segurança das aplicações.",
        correct: false,
      },
      {
        text: "O painel de controle para a criação de instâncias de computação.",
        correct: false,
      },
      {
        text: "A localização central para recursos de gerenciamento de custos na Console do OCI, oferecendo uma visão geral e acesso fácil às funcionalidades mais comuns relacionadas ao gerenciamento de custos.",
        correct: true,
      },
      {
        text: "Uma ferramenta para monitorar o desempenho da rede.",
        correct: false,
      },
    ],
    comentario:
      "A 'localização central para recursos de gerenciamento de custos na Console do OCI, oferecendo uma visão geral e acesso fácil às funcionalidades mais comuns relacionadas ao gerenciamento de custos.'",
  },
  {
    question:
      "Qual serviço do OCI oferece recomendações para identificar recursos subutilizados e otimizar custos?",
    answers: [
      { text: "Cost Analysis and Reports", correct: false },
      { text: "Subscriptions and Payments", correct: false },
      { text: "Cloud Advisor", correct: true },
      { text: "Cost Estimator", correct: false },
    ],
    comentario:
      "O Cloud Advisor é o serviço do OCI especificamente projetado para fornecer recomendações que ajudam a identificar recursos subutilizados e a otimizar os custos na nuvem.",
  },
  {
    question: "Como os 'Budgets' (orçamentos) no OCI auxiliam no controle de gastos?",
    answers: [
      {
        text: "Eles automaticamente encerram recursos quando um limite é atingido.",
        correct: false,
      },
      {
        text: "Permitem definir limites para gastos no OCI e receber notificações ao se aproximar de um limite.",
        correct: true,
      },
      {
        text: "Exclusivamente estimam custos futuros sem controle ativo.",
        correct: false,
      },
      {
        text: "São usados apenas para relatórios financeiros anuais.",
        correct: false,
      },
    ],
    comentario:
      "Os 'Budgets' (orçamentos) no OCI são ferramentas que permitem aos usuários definir limites de gastos e receber notificações quando esses limites são atingidos ou se aproximam, facilitando o controle proativo dos custos.",
  },
  {
    question:
      "Qual a função do serviço 'Subscriptions and Payments' no OCI?",
    answers: [
      { text: "Para otimizar o uso de recursos de banco de dados.", correct: false },
      { text: "Permite visualizar suas assinaturas de aplicativos e serviços, monitorar o uso de recursos e gerenciar informações de pagamento.", correct: true },
      { text: "Para gerar relatórios financeiros anuais.", correct: false },
      { text: "Gerenciar usuários e grupos de um domínio.", correct: false },
    ],
    comentario: "O serviço 'Subscriptions and Payments' é a ferramenta de controle financeiro do OCI para visualização de assinaturas, monitoramento de uso e gerenciamento de informações de pagamento."
  }
];