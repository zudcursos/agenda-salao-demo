# Agenda do Salão 💅✂️

App web instalável no celular (PWA) para salões de beleza: agendamentos de **unhas** e **cabelo**, comando de voz, lembretes e financeiro. Feito para a dona e a equipe do salão. A cliente final não usa o app: quem atende marca o horário para ela.

> Funciona no Chrome (Android) e no Safari (iPhone). Abre sem internet e sincroniza quando a conexão volta.

---

## Funcionalidades

| Tela | O que faz |
| --- | --- |
| **Login** | E-mail e senha da dona e da equipe; "Esqueci minha senha" |
| **Configurações** (só a dona) | Nome do salão, horário de abertura e fechamento, dias fechados, agenda de hora em hora ou de meia em meia hora, serviços com preço e duração, profissionais com comissão, e-mails da equipe |
| **Agendar** | Serviço → quem vai fazer → dia e horário livre → para quem é (nome e WhatsApp da cliente) |
| **Voz** | "pé e mão para Ana dia 01/12 às 10h com Carla"; pergunta o que faltar; também "agenda de hoje" e "cancelar horário da Ana" |
| **Agenda** | Dia a dia, filtro Unhas/Cabelo; por horário: receber pagamento, Google Agenda, WhatsApp, cancelar |
| **Financeiro** | Faturamento por período e comparação com o período anterior, recebido, a receber, agendado, ticket médio, comissões, líquido do salão, gráfico por dia, por serviço, profissional e forma de pagamento |
| **Lembretes** | Aviso antes do horário (30 min a 1 dia), falado e como notificação do aparelho |

Serviços padrão: **Unhas** (Mão, Pé, Pé e mão) e **Cabelo** (Corte, Escova, Tintura, Alisamento). Tudo é editável em Configurações.

---

## Modos de uso

| Modo | Como ativar | Login | Onde ficam os dados |
| --- | --- | --- | --- |
| **Demonstração** | Não editar o `config.js` | Não | Só no aparelho de quem testa |
| **Homologação / Produção** | Preencher o `config.js` com o Firebase | E-mail e senha | Cloud Firestore do salão |

Cada salão tem **o próprio repositório e o próprio projeto Firebase**, criado na conta Google do salão.

---

## Arquivos

```
├── index.html            # o app (HTML, CSS e JavaScript, sem build)
├── config.js             # chaves do Firebase, e-mail da dona, nome inicial  ← editar por salão
├── manifest.webmanifest  # nome, cores e ícones do app instalado
├── sw.js                 # funcionamento offline e notificações (constante VERSAO)
├── icons/                # ícones 192, 512, maskable e Apple
└── README.md
```

O arquivo `firestore.rules` **não vai para o repositório**: ele é colado no console do Firebase (Firestore › Regras).

---

## Instalação rápida (novo salão)

1. **Firebase** ([console.firebase.google.com](https://console.firebase.google.com)), na conta Google do salão:
   - Criar projeto (plano gratuito Spark, sem Analytics).
   - Registrar um **app Web** e copiar o `firebaseConfig`.
   - **Authentication** › E-mail/senha › ativar. Cadastrar a dona e a equipe em *Usuários*. Em *Configurações › Ações do usuário*, desligar a criação de contas (sign-up).
   - **Firestore Database** › criar banco (edição Standard, região `southamerica-east1`, modo produção). Em *Regras*, colar o `firestore.rules` com o e-mail da dona e publicar.
2. **Editar o `config.js`**: colar o `firebaseConfig`, informar `DONA_EMAIL` (minúsculas) e `NOME_PADRAO`.
3. **Publicar** este repositório em *Settings › Pages* (branch `main`, pasta `/ (root)`).
4. No Firebase, em *Authentication › Configurações › Domínios autorizados*, adicionar `SEU-USUARIO.github.io`.
5. A dona abre o endereço no celular, entra e faz a **configuração inicial**, incluindo os e-mails da equipe.
6. Instalar como app: **Android** ⋮ › *Instalar app* · **iPhone** *Compartilhar › Adicionar à Tela de Início*.

Passo a passo completo e checklist de entrega: *Guia de instalação — App de Agenda para Salão*.

---

## Atualizar o app

1. Substituir o `index.html` (e outros arquivos alterados) no repositório. **Nunca** sobrescrever o `config.js` do salão.
2. No `sw.js`, aumentar a versão: `const VERSAO = 'v2'` → `'v3'`.
3. Os celulares recebem a atualização ao abrir o app com internet.

---

## Dados (Cloud Firestore)

- `config/salao`: nome, horários, dias fechados, intervalo, serviços, profissionais (com comissão) e e-mails da equipe.
- `agendamentos/{id}`: serviço, preço do dia, profissional, data, hora, nome e WhatsApp da cliente, pagamento (forma e valor).

**Segurança** (`firestore.rules`): só a dona e os e-mails da equipe leem e gravam agendamentos, só a dona altera a configuração, e todo o resto fica bloqueado. A `apiKey` visível no `config.js` é normal no Firebase: ela só identifica o projeto, e quem protege os dados são as regras e o login.

---

## Limites e observações

- **Plano gratuito do Firestore:** 50 mil leituras e 20 mil gravações por dia, e 1 GiB de dados. Sobra para um salão pequeno. Sem cartão cadastrado, nada é cobrado.
- **Voz:** usa o reconhecimento de fala do navegador. Funciona bem no Chrome do Android; no iPhone é instável (use a digitação).
- **Notificações:** aparecem com o app aberto ou usado há pouco. Aviso com o app fechado exigiria Cloud Functions (plano pago Blaze), que não está incluído. O botão *Google Agenda* de cada horário cobre esse caso.
- **LGPD:** o app guarda nome e WhatsApp das clientes. O salão é o responsável por esses dados; tenha um termo de uso e privacidade no contrato.

---

## Tecnologia

HTML, CSS e JavaScript puro · [Firebase JS SDK 13.2.0](https://firebase.google.com/support/release-notes/js) (Authentication + Cloud Firestore com cache offline) · Service Worker · Web Speech API · GitHub Pages.

---

© Zuleica Lopes Dominguez. Uso licenciado ao salão contratante. Todos os direitos reservados.
