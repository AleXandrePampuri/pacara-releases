# Pacará Studio · Beta para Windows e macOS

O Pacará Studio é um app para conversar e trabalhar com vários assistentes de IA (Codex, Claude e outros) num só lugar, organizados por perfis e projetos. Ele usa as **suas próprias assinaturas** (ChatGPT, Claude etc.). O app não cobra nada e não usa chave de API paga.

Este repositório guarda os instaladores e as notas de cada versão. O código do app não fica aqui.

> **Versão atual:** [v0.1.0-beta.1](https://github.com/AleXandrePampuri/pacara-releases/releases/tag/v0.1.0-beta.1) · Windows 10 ou 11 (64 bits) e macOS (Apple Silicon ou Intel)

---

## 1. Antes de começar

- **Windows 10 ou 11 de 64 bits**, ou **um Mac** com chip Apple (M1 ou mais novo) ou Intel. Ainda não há versão para Linux nem para Windows ARM.
- **Cerca de 1 GB livre** em disco.
- **Pelo menos uma conta de IA** que você já use, por exemplo um plano do ChatGPT (para o Codex) ou do Claude. Sem nenhuma conta, o app abre, mas não consegue responder.
- **No Windows, não precisa de senha de administrador.** O app é instalado só para o seu usuário. No Mac, veja a [seção 3B](#3b-instalar-no-mac).
- **Computador da empresa:** use uma conta de IA corporativa só se a empresa permitir. A TI também pode bloquear apps sem assinatura digital. Veja a [seção 7](#7-problemas-comuns).

## 2. Baixar

1. Abra a [página de versões](https://github.com/AleXandrePampuri/pacara-releases/releases) e clique na versão do topo. Não é preciso ter conta no GitHub.
2. Em **Assets**, clique no arquivo do seu sistema:
   - **Windows:** `Pacara-Studio-<versão>-x64.exe` (cerca de 240 MB).
   - **Mac com chip Apple (M1, M2, M3, M4…):** `Pacara-Studio-<versão>-arm64.dmg`.
   - **Mac com Intel:** `Pacara-Studio-<versão>-x64.dmg`.
   - Para saber qual é o seu Mac, abra o menu  → **Sobre Este Mac**: aparece **Chip Apple M…** ou **Processador Intel**.
3. O navegador pode avisar que o arquivo "não é baixado com frequência". Escolha **Manter** (no Edge, clique nos três pontinhos do aviso e depois em **Manter**).

**Opcional: conferir se o arquivo veio inteiro.** No PowerShell, rode o comando abaixo e compare o resultado com o SHA-256 que aparece nas notas da versão.

```powershell
Get-FileHash "$env:USERPROFILE\Downloads\Pacara-Studio-0.1.0-beta.1-x64.exe"
```

## 3. Instalar no Windows

1. Dê dois cliques no arquivo baixado.
2. **Aviso azul "O Windows protegeu o computador":** ele aparece porque o instalador do beta ainda não tem assinatura digital. Clique em **Mais informações** e depois em **Executar assim mesmo**.
3. O assistente de instalação abre em português. Leia a tela de boas-vindas e clique em **Próximo**. Ele não pede senha de administrador.
4. Na última tela, deixe marcado **Abrir o Pacará Studio agora** e clique em **Concluir**. Depois, procure por **Pacará Studio (Beta)** no Menu Iniciar.

Na versão 0.1.0-beta.1 o instalador ainda não tem essas telas: ele instala sozinho, em alguns segundos, e abre o app ao final.

O app fica em `%LOCALAPPDATA%\Programs` e os seus dados ficam em `%USERPROFILE%\.pacara`.

## 3B. Instalar no Mac

O app para Mac ainda não tem assinatura da Apple. Por isso, o macOS bloqueia a primeira abertura, e você libera uma única vez.

1. Dê dois cliques no arquivo `.dmg` baixado. Abre uma janela com o ícone do Pacará Studio.
2. Arraste o ícone para a pasta **Aplicativos** (Applications) e feche a janela.
3. Abra a pasta **Aplicativos** e dê dois cliques em **Pacará Studio (Beta)**. O macOS vai avisar que não pôde verificar o app. Clique em **OK** ou **Concluído**. **Não** clique em "Mover para o Lixo".
4. Abra o menu  → **Ajustes do Sistema** → **Privacidade e Segurança**. Role até o fim da página.
5. Na mensagem sobre o Pacará Studio, clique em **Abrir Mesmo Assim** e confirme com a senha do Mac ou o Touch ID. Se o seu usuário não for administrador, o macOS pode pedir a senha de quem administra o Mac.
6. Pronto. Das próximas vezes, o app abre normalmente pelo Launchpad ou pela pasta Aplicativos.

**Se aparecer "está danificado e não pode ser aberto":** abra o app **Terminal**, cole o comando abaixo, aperte Enter e tente abrir de novo.

```bash
xattr -dr com.apple.quarantine "/Applications/Pacará Studio (Beta).app"
```

No Mac, os seus dados ficam em `~/.pacara`, dentro da sua pasta de usuário.

## 4. Primeira abertura

A interface está em inglês neste beta. Os nomes dos botões abaixo aparecem como você verá na tela.

### 4.1 Página de boas-vindas (Welcome)

O app abre numa página que verifica quais assistentes de IA estão prontos no seu computador.

- **Codex (ChatGPT):** clique em **Set up** e escolha entrar com a sua conta do ChatGPT. O navegador abre a página da OpenAI. Faça o login e volte para o app.
- **Claude:** clique em **Install** ou **Sign in**. Abre uma janela de terminal com o instalador oficial da Anthropic. Siga as instruções nela e, quando terminar, volte para o app.
- Basta **um** assistente pronto. Clique em **Start**. Se quiser explorar antes, use **Start without an agent**.
- **Projetos antigos:** se você já usa Codex ou Claude no computador, a página oferece importar projetos e conversas recentes. Marque o que quiser trazer ou deixe tudo desmarcado.

Para voltar a essa página depois, vá em **Settings → About → Welcome page → Open**.

### 4.2 Perfil de trabalho

No Pacará, tudo fica dentro de um **perfil** (por exemplo, "Pessoal" e "Trabalho"). O perfil define quais contas de IA podem ser usadas, qual modelo responde por padrão e quais tarefas podem ser delegadas a outros modelos. Projetos e conversas de um perfil não se misturam com os de outro.

1. Abra **Settings** (ícone de engrenagem) → **Execution Profiles**. Já existe um perfil criado.
2. Dê um nome a ele e conecte as contas que esse perfil pode usar.
3. Em **Orchestrator**, escolha o modelo principal desse perfil. É ele que conversa com você e distribui as tarefas.
4. Se quiser separar trabalho e uso pessoal, crie um segundo perfil e conecte só as contas certas a cada um.

### 4.3 Primeiro projeto e primeira conversa

- **Projeto:** na barra lateral, no seu perfil, clique no **+** ao lado de **Projects** e escolha uma pasta do computador. O assistente vai trabalhar dentro dela.
- **Conversa avulsa:** use **New chat → No project** para perguntar algo sem ligar a uma pasta.
- No **+** de cada projeto há **New chat** (conversa normal) e **New Orchestrator chat** (conversa em que o modelo principal pode delegar partes da tarefa).

## 5. Atualizar para uma versão nova

Por enquanto as atualizações são **manuais**:

1. Feche o Pacará Studio. No Windows, se o ícone estiver na bandeja perto do relógio, clique com o botão direito nele e escolha sair. No Mac, use **Pacará Studio → Sair** (⌘Q).
2. Baixe o instalador da versão nova na [página de versões](https://github.com/AleXandrePampuri/pacara-releases/releases).
3. **Windows:** rode o instalador por cima do atual, como na [seção 3](#3-instalar-no-windows). **Mac:** arraste o app novo para **Aplicativos** e escolha **Substituir**. Pode ser preciso liberar de novo, como na [seção 3B](#3b-instalar-no-mac).

Seus perfis, projetos, conversas e logins são mantidos. Avisaremos quando houver versão nova.

## 6. Desinstalar

- **Windows:** abra **Configurações do Windows → Aplicativos → Aplicativos instalados**, procure **Pacará Studio (Beta)**, clique nos três pontinhos e depois em **Desinstalar**.
- **Mac:** feche o app e arraste **Pacará Studio (Beta)** da pasta **Aplicativos** para o Lixo.

A desinstalação remove o app, mas **mantém os seus dados** em `%USERPROFILE%\.pacara` (Windows) ou `~/.pacara` (Mac). Para apagar tudo, apague essa pasta também. Isso não pode ser desfeito.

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

Mande para o Alexandre:

- o que você tentou fazer e o que aconteceu;
- um print da tela, se der;
- a versão do app, que aparece em **Settings → About**.

Se o problema for técnico, os logs ficam em `%USERPROFILE%\.pacara\userdata\logs`. Envie essa pasta só se o Alexandre pedir, porque ela pode conter nomes de projetos e trechos de conversas.
