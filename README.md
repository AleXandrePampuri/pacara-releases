# Pacará Studio (Beta)

O Pacará Studio é um app para conversar e trabalhar com vários assistentes de IA (Codex, Claude e outros) num só lugar, organizados por perfis e projetos. Ele usa as **suas próprias assinaturas** (ChatGPT, Claude etc.). O app não cobra nada e não usa chave de API paga.

Este repositório guarda só os instaladores, as notas de cada versão e este guia. O código do app fica em outro repositório, privado.

## Baixar

### Windows: versão 0.4.0

| Seu computador | Arquivo | Tamanho |
| --- | --- | --- |
| **Windows 10 ou 11** (64 bits) | [⬇ Pacara-Studio-0.4.0-Windows-x64.exe](https://github.com/AleXandrePampuri/pacara-releases/releases/download/v0.4.0/Pacara-Studio-0.4.0-Windows-x64.exe) | 238 MB |

Quem já tem o app no Windows recebe a 0.4.0 sozinho.

### Ubuntu: versão 0.4.0

| Seu computador | Arquivo | Tamanho |
| --- | --- | --- |
| **Ubuntu 22.04 ou mais novo** (64 bits) | [⬇ Pacara-Studio-0.4.0-Ubuntu-x64.deb](https://github.com/AleXandrePampuri/pacara-releases/releases/download/v0.4.0/Pacara-Studio-0.4.0-Ubuntu-x64.deb) | 234 MB |

Novo na 0.4.0. Para instalar, veja a [seção 3C](#3c-instalar-no-ubuntu).

### Mac: versão 0.4.0

| Seu computador | Arquivo | Tamanho |
| --- | --- | --- |
| **Mac com chip Apple** (M1, M2, M3, M4…) | [⬇ Pacara-Studio-0.4.0-Mac-Apple-Silicon.dmg](https://github.com/AleXandrePampuri/pacara-releases/releases/download/v0.4.0/Pacara-Studio-0.4.0-Mac-Apple-Silicon.dmg) | 255 MB |
| **Mac com processador Intel** | [⬇ Pacara-Studio-0.4.0-Mac-Intel.dmg](https://github.com/AleXandrePampuri/pacara-releases/releases/download/v0.4.0/Pacara-Studio-0.4.0-Mac-Intel.dmg) | 263 MB |

No Mac, o app aparece como **Pacara Studio (Beta)** (sem acento no nome do arquivo) e a atualização é manual (veja a [seção 5](#5-atualizar-para-uma-versão-nova)).

- **Qual é o meu Mac?** Abra o menu  → **Sobre Este Mac**. Se aparecer **Chip Apple M…**, baixe o "Apple Silicon". Se aparecer **Processador Intel**, baixe o "Intel".
- **Depois de baixar:** Windows, siga a [seção 3](#3-instalar-no-windows). Mac, siga a [seção 3B](#3b-instalar-no-mac). Ubuntu, siga a [seção 3C](#3c-instalar-no-ubuntu). No Windows e no Mac, o sistema avisa na primeira vez porque o beta ainda não tem assinatura digital. Isso é esperado.
- **Achou um problema ou tem uma ideia?** [🐞 Reportar problema](https://github.com/AleXandrePampuri/pacara-releases/issues/new?template=bug.yml) · [💡 Sugerir melhoria](https://github.com/AleXandrePampuri/pacara-releases/issues/new?template=sugestao.yml). Veja a [seção 8](#8-como-dar-feedback).
- **Notas e versões anteriores:** [página de versões](https://github.com/AleXandrePampuri/pacara-releases/releases). Os dados da versão atual também estão em [`versions.json`](versions.json).

---

## 1. Antes de começar

- **Windows 10 ou 11 de 64 bits**, **Ubuntu 22.04 ou mais novo de 64 bits**, ou **um Mac** com chip Apple (M1 ou mais novo) ou Intel. Ainda não há versão para Windows ARM nem para Linux ARM.
- **Cerca de 1 GB livre** em disco.
- **Pelo menos uma conta de IA** que você já use, por exemplo um plano do ChatGPT (para o Codex) ou do Claude. Sem nenhuma conta, o app abre, mas não consegue responder.
- **No Windows, não precisa de senha de administrador.** O app é instalado só para o seu usuário. No Mac, veja a [seção 3B](#3b-instalar-no-mac). No Ubuntu, a instalação pede a sua senha.
- **Computador da empresa:** use uma conta de IA corporativa só se a empresa permitir. A TI também pode bloquear apps sem assinatura digital. Veja a [seção 7](#7-problemas-comuns).

## 2. Baixar

1. Clique no arquivo do seu computador na tabela do topo desta página. Não é preciso ter conta no GitHub.
2. Todo arquivo segue o mesmo padrão de nome: `Pacara-Studio-<versão>-<sistema>.<extensão>`. O sistema é sempre um destes quatro:
   - `Windows-x64.exe`: Windows 10 ou 11 de 64 bits.
   - `Ubuntu-x64.deb`: Ubuntu 22.04 ou mais novo, de 64 bits.
   - `Mac-Apple-Silicon.dmg`: Mac com chip Apple (M1 ou mais novo).
   - `Mac-Intel.dmg`: Mac com processador Intel.
3. O navegador pode avisar que o arquivo "não é baixado com frequência". Escolha **Manter** (no Edge, clique nos três pontinhos do aviso e depois em **Manter**).

**Opcional: conferir se o arquivo veio inteiro.** Rode o comando do seu sistema e compare o resultado com o SHA-256 que está nas notas da versão ou no [`versions.json`](versions.json). Maiúsculas e minúsculas não importam.

```powershell
Get-FileHash "$env:USERPROFILE\Downloads\Pacara-Studio-0.4.0-Windows-x64.exe"
```

```bash
shasum -a 256 ~/Downloads/Pacara-Studio-<versão>-Mac-*.dmg
```

## 3. Instalar no Windows

1. Dê dois cliques no arquivo baixado.
2. **Aviso azul "O Windows protegeu o computador":** ele aparece porque o instalador do beta ainda não tem assinatura digital. Clique em **Mais informações** e depois em **Executar assim mesmo**.
3. O assistente de instalação abre em português. Leia a tela de boas-vindas e clique em **Próximo**. Ele não pede senha de administrador.
4. **Local da instalação:** o normal é deixar como está (`%LOCALAPPDATA%\Programs\pacara-studio`) e clicar em **Próximo**. Se preferir outro lugar, clique em **Procurar**. Pastas como `D:\Apps` funcionam. Evite `C:\Arquivos de Programas`, que pede senha de administrador.
5. Na última tela, deixe marcado **Abrir o Pacará Studio agora** e clique em **Concluir**. Depois, procure por **Pacará Studio (Beta)** no Menu Iniciar.

Os seus dados ficam sempre em `%USERPROFILE%\.pacara`, qualquer que seja a pasta do app.

**Já tem uma versão antiga instalada?** Instale a versão atual por cima. O instalador move o app da pasta antiga (`Programs\t3code`) para a nova e mantém os seus dados.

## 3B. Instalar no Mac

O app para Mac ainda não tem assinatura da Apple. Por isso, o macOS bloqueia a primeira abertura, e você libera uma única vez.

1. Dê dois cliques no arquivo `.dmg` baixado. Abre uma janela com o ícone do Pacará Studio.
2. Arraste o ícone para a pasta **Aplicativos** (Applications) e feche a janela.
3. Abra a pasta **Aplicativos** e dê dois cliques em **Pacara Studio (Beta)**. O macOS vai avisar que não pôde verificar o app. Clique em **OK** ou **Concluído**. **Não** clique em "Mover para o Lixo".
4. Abra o menu  → **Ajustes do Sistema** → **Privacidade e Segurança**. Role até o fim da página.
5. Na mensagem sobre o Pacará Studio, clique em **Abrir Mesmo Assim** e confirme com a senha do Mac ou o Touch ID. Se o seu usuário não for administrador, o macOS pode pedir a senha de quem administra o Mac.
6. Pronto. Das próximas vezes, o app abre normalmente pelo Launchpad ou pela pasta Aplicativos.

**Se aparecer "está danificado e não pode ser aberto":** abra o app **Terminal**, cole o comando abaixo, aperte Enter e tente abrir de novo.

```bash
xattr -dr com.apple.quarantine "/Applications/Pacara Studio (Beta).app"
```

No Mac, os seus dados ficam em `~/.pacara`, dentro da sua pasta de usuário.

## 3C. Instalar no Ubuntu

1. Abra o **Terminal** e rode o comando abaixo. Ele pede a sua senha.

```bash
sudo apt install ~/Downloads/Pacara-Studio-0.4.0-Ubuntu-x64.deb
```

2. Procure por **Pacará Studio (Beta)** no menu de aplicativos, ou rode `pacara-studio` no Terminal.

Se a sua pasta se chama **Transferências**, troque `Downloads` por ela no comando. Os seus dados ficam em `~/.pacara`.

## 4. Primeira abertura

A interface está em inglês neste beta. Os nomes dos botões abaixo aparecem como você verá na tela.

### 4.1 Página de boas-vindas (Welcome)

O app abre numa página que verifica quais assistentes de IA estão prontos no seu computador.

- **Codex (ChatGPT):** clique em **Set up** e escolha entrar com a sua conta do ChatGPT. O navegador abre a página da OpenAI. Faça o login e volte para o app.
- **Claude:** se ainda não estiver instalado, clique em **Install**: o instalador oficial da Anthropic roda sozinho numa janela de terminal. Depois clique em **Set up** e em **Continue with Claude**. O Pacará pergunta qual perfil do Chrome usar e abre a página do Claude nesse perfil, com as contas que você já tem lá. Entre, se a página pedir, e aprove o acesso. Volte ao Pacará: ele conecta sozinho. Só se a página mostrar um código, clique em **Did the page show a code?**, cole e clique em **Continue**.
- Basta **um** assistente pronto. Clique em **Start**. Se quiser explorar antes, use **Start without an agent**.
- **Projetos antigos:** se você já usa Codex ou Claude no computador, a página oferece importar projetos e conversas recentes. Marque o que quiser trazer ou deixe tudo desmarcado.

Para voltar a essa página depois, vá em **Settings → About → Welcome page → Open**.

### 4.2 Perfil de trabalho

No Pacará, tudo fica dentro de um **perfil** (por exemplo, "Pessoal" e "Trabalho"). O perfil define quais contas de IA podem ser usadas, qual modelo responde por padrão e quais tarefas podem ser delegadas a outros modelos. Projetos e conversas de um perfil não se misturam com os de outro.

1. Abra **Settings** (ícone de engrenagem) → **Execution Profiles**. O app já vem com dois perfis, um pessoal e um de trabalho.
2. Dê um nome a ele e conecte as contas que esse perfil pode usar.
3. Em **Orchestrator**, escolha o modelo principal desse perfil. É ele que conversa com você e distribui as tarefas.
4. Conecte só as contas certas a cada perfil. Você pode criar, renomear ou remover perfis quando quiser.

### 4.3 Primeiro projeto e primeira conversa

- **Projeto:** na barra lateral, no seu perfil, clique no **+** ao lado de **Projects** e escolha uma pasta do computador. O assistente vai trabalhar dentro dela.
- **Conversa avulsa:** use **New chat → No project** para perguntar algo sem ligar a uma pasta.
- No **+** de cada projeto há **New chat** (conversa normal) e **New Orchestrator chat** (conversa em que o modelo principal pode delegar partes da tarefa).

## 5. Atualizar para uma versão nova

**Windows: automático.** O Pacará procura versões novas sozinho, baixa em segundo plano e pede para reiniciar quando a nova versão estiver pronta. Os dados são mantidos. Quem tem uma versão anterior à beta.3 precisa instalar a versão atual na mão uma vez. Depois disso, é automático.

**Ubuntu: novo, ainda não testado entre versões.** O app procura versões novas e pode pedir a sua senha para instalar. Se não funcionar, baixe o `.deb` novo e instale como na [seção 3C](#3c-instalar-no-ubuntu). Os dados são mantidos.

**Mac: manual.** O macOS só permite que um app se atualize sozinho se ele tiver a assinatura paga da Apple, que o beta ainda não tem. Para atualizar:

1. Feche o Pacará Studio. No Windows, se o ícone estiver na bandeja perto do relógio, clique com o botão direito nele e escolha sair. No Mac, use **Pacará Studio → Sair** (⌘Q).
2. Baixe o instalador da versão nova na [página de versões](https://github.com/AleXandrePampuri/pacara-releases/releases).
3. Arraste o app novo para **Aplicativos** e escolha **Substituir**. Pode ser preciso liberar de novo, como na [seção 3B](#3b-instalar-no-mac).

No Windows, se quiser atualizar na mão, rode o instalador novo por cima, como na [seção 3](#3-instalar-no-windows). Seus perfis, projetos, conversas e logins são mantidos.

## 6. Desinstalar

- **Windows:** abra **Configurações do Windows → Aplicativos → Aplicativos instalados**, procure **Pacará Studio (Beta)**, clique nos três pontinhos e depois em **Desinstalar**.
- **Ubuntu:** rode `sudo apt remove pacara-studio` no Terminal.
- **Mac:** feche o app e arraste **Pacara Studio (Beta)** da pasta **Aplicativos** para o Lixo.

A desinstalação remove o app, mas **mantém os seus dados** em `%USERPROFILE%\.pacara` (Windows) ou `~/.pacara` (Mac e Ubuntu). Para apagar tudo, apague essa pasta também. Isso não pode ser desfeito.

## 7. Problemas comuns

| O que aconteceu | O que fazer |
| --- | --- |
| No Mac, não aparece **Abrir Mesmo Assim** em Privacidade e Segurança | Tente abrir o app uma vez pela pasta Aplicativos e volte a essa tela logo em seguida. O botão só aparece depois de uma tentativa bloqueada. |
| O aviso azul não tem o botão **Executar assim mesmo** | O computador tem uma política que bloqueia apps sem assinatura (comum em máquinas da empresa). Não há como contornar sem a TI. Avise o Alexandre. |
| O antivírus apagou ou bloqueou o instalador | Isso pode acontecer com apps novos sem assinatura. Avise o Alexandre antes de liberar qualquer coisa no antivírus. |
| O Codex ou o Claude aparece como "not signed in" | Vá em **Settings → Provider Accounts**, abra o assistente e clique em **Sign in** ou **Reconnect**. |
| "The Orchestrator has no model yet" | Escolha um modelo em **Settings → Execution Profiles → Orchestrator** (veja a [seção 4.2](#42-perfil-de-trabalho)). |
| Quero ver o app pelo celular ou por outro computador na mesma rede | Vá em **Settings → Sharing & access** e ligue **Network access**. O app reinicia. Depois crie um link de pareamento e leia o QR code no outro aparelho. Se o Windows perguntar sobre o firewall, permita só em **redes privadas**. Em rede corporativa, a TI pode bloquear esse acesso. |

## 8. Como dar feedback

O jeito principal é pelo GitHub (precisa de uma conta gratuita no GitHub só para isso):

- **[🐞 Reportar problema](https://github.com/AleXandrePampuri/pacara-releases/issues/new?template=bug.yml):** algo quebrou ou não funcionou como esperado. O formulário pede a versão do app (em **Settings → About**), o seu sistema, o que aconteceu, os passos e prints.
- **[💡 Sugerir melhoria](https://github.com/AleXandrePampuri/pacara-releases/issues/new?template=sugestao.yml):** ideias e coisas que poderiam ser mais fáceis.
- **[Ver o que já foi reportado](https://github.com/AleXandrePampuri/pacara-releases/issues):** antes de abrir um novo, veja se alguém já reportou o mesmo. Se sim, comente lá ou deixe um 👍.

**Atenção: os reports são públicos.** Não cole senhas, tokens, e-mails, nomes de clientes nem trechos de conversas privadas, e confira os prints antes de enviar.

Sem conta no GitHub? Mande para o Alexandre o que você tentou fazer, o que aconteceu, um print e a versão do app.

Se o problema for técnico, os logs ficam em `%USERPROFILE%\.pacara\userdata\logs` (Mac e Ubuntu: `~/.pacara/userdata/logs`). **Não anexe logs no GitHub.** Envie essa pasta direto ao Alexandre, e só se ele pedir, porque ela pode conter nomes de projetos e trechos de conversas.

## 9. Para assistentes de IA e automação

Se você é uma IA ou um script ajudando alguém a instalar o Pacará Studio, use estas regras:

- A versão atual e os arquivos dela estão em [`versions.json`](versions.json), com nome, sistema, arquitetura, tamanho em bytes, SHA-256 e link direto de cada arquivo. Prefira esse arquivo a ler a página de versões.
- A versão mais nova é sempre a marcada como **Latest**: `https://github.com/AleXandrePampuri/pacara-releases/releases/latest`. A versão atual é a do `versions.json`; versões anteriores de outra linha (como a 0.3.2, a 0.2.0 e a 0.1.5) continuam publicadas.
- Escolha o arquivo assim: Windows 10 ou 11 x64 → `Windows-x64.exe`; macOS em Mac com chip Apple (arm64) → `Mac-Apple-Silicon.dmg`; macOS em Mac Intel (x86_64) → `Mac-Intel.dmg`; Ubuntu 22.04 ou mais novo x64 → `Ubuntu-x64.deb`. Windows ARM, Linux ARM e outras distribuições não foram testados.
- Os instaladores não têm assinatura digital. Os avisos do SmartScreen (Windows) e do Gatekeeper (Mac) são esperados. Os passos para liberar estão nas seções [3](#3-instalar-no-windows) e [3B](#3b-instalar-no-mac). Não sugira desativar o antivírus, o SmartScreen ou o Gatekeeper.
- O instalador do Windows não pede administrador e instala só para o usuário atual. Os dados do app ficam em `~/.pacara` (Windows: `%USERPROFILE%\.pacara`) e sobrevivem a atualizações e desinstalações.
- Atualização: no Windows, o app se atualiza sozinho usando o `latest.yml` da release mais nova. No Ubuntu, o app lê o `latest-linux.yml`. Não renomeie os arquivos do Windows e do Ubuntu, nem esses dois `.yml`. No Mac, atualizar é manual: baixar o `.dmg` novo e substituir o app.
- O instalador do Windows deixa escolher a pasta. O padrão é `%LOCALAPPDATA%\Programs\pacara-studio`.
