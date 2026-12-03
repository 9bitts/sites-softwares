/* 9bitts — entrada: caminhos, diagnóstico, terminal, leitura e portfólio vivo */
(function () {
  "use strict";

  var WA_PHONE = "5531997030053";
  var COPY = {
    pt: {
      navLab: "Ao vivo",
      night: "Pode escrever agora. Eu respondo no próximo horário de trabalho.",
      liveLabel: "No ar agora",
      pathKicker: "Por onde começar",
      pathSite: "Site",
      pathAuto: "Automação",
      pathSystem: "Sistema",
      noteSite: "Até 6 páginas, formulário e WhatsApp. 2 horas de ajuste por mês.",
      noteAuto: "Um fluxo, com alerta se parar. 5 horas de ajuste por mês.",
      noteSystem: "Login e painel que já existem. 12 horas de ajuste por mês.",
      pathWa: "Seguir no WhatsApp",
      stageOpen: "Abrir o sistema no ar",
      stageAria: "Recorte de uma agenda no ar, no estilo da Doctor8",
      stageTitle: "Agenda de hoje",
      stageR1: "Cardiologia · confirmada",
      stageR2: "Dermatologia · na sala",
      stageR3: "Retorno · aguardando",
      titleClinicHtml: 'Sistema para clínica,<br><span class="grad-text">com agenda e dado protegido.</span>',
      subClinic: "Agenda, atendimento e os dados de pacientes na mesma base que já roda na Doctor8.",
      titleStoreHtml: 'Vitrine com preço,<br><span class="grad-text">pedido que segue no WhatsApp.</span>',
      subStore: "A pessoa vê modelo e valor antes de chamar. A loja atualiza o catálogo no próprio painel.",
      titleAutoHtml: 'Um fluxo que avisa<br><span class="grad-text">quando para.</span>',
      subAuto: "Planilha, WhatsApp e tarefa repetida viram um fluxo com alerta e hora de ajuste todo mês.",
      compareTag: "02 · Os dois lados",
      compareTitleHtml: 'Página de um lado.<br><span class="grad-text">Sistema do outro.</span>',
      compareDesc: "Arraste a linha. O mesmo negócio, dois resultados.",
      comparePage: "Página",
      compareSystem: "Sistema",
      comparePageH: "Clínica Bem Estar",
      comparePageP: "Horário, endereço e um botão para chamar.",
      compareSysH: "Painel da clínica",
      compareSysP: "Agenda do dia, sala e o registro de quem acessou.",
      compareRange: "Posição da linha entre a página e o sistema",
      seePage: "Ver a página",
      seeSystem: "Ver o sistema",
      logLabel: "Registro",
      log1: "Criptografia · dado sensível fora de texto puro.",
      log2: "Trilha · acesso de leitura anotado com hora.",
      log3: "Auditoria · 28 achados identificados e fechados.",
      log4: "LGPD e GDPR · decisão tomada antes do código.",
      log5: "DPA e AV-Vertrag · assinados quando o caso pede.",
      log6: "Site · certificado, DNS e backup entram no plano.",
      talkData: "Falar sobre dados",
      auditTitle: "Leitura de um endereço",
      auditDesc: "Cole o site. A resposta diz o que dá para ver daqui: HTTPS, tempo, celular e um caminho de contato. Sem nota inventada.",
      auditPh: "https://sua-clinica.com.br",
      auditBtn: "Ler endereço",
      auditChecking: "Lendo…",
      auditHttpsOn: "A conexão é HTTPS.",
      auditHttpsOff: "A conexão não é HTTPS.",
      auditTime: "Respondeu em {ms} ms, com status {status}.",
      auditViewOn: "O celular está previsto na página.",
      auditViewOff: "Não encontrei a marca de tela de celular.",
      auditContactOn: "Há formulário, e-mail ou WhatsApp.",
      auditContactOff: "Não vi formulário, e-mail ou WhatsApp nesta leitura.",
      auditHstsOn: "O navegador é instruído a manter o HTTPS.",
      auditHstsOff: "Não há instrução para o navegador manter o HTTPS.",
      auditInvalid: "Esse texto não é um endereço que eu consiga ler.",
      auditPrivate: "Endereço interno fica de fora. Cole um site público.",
      auditFail: "Não consegui ler esse endereço agora.",
      auditNeed: "A leitura roda no servidor do site. Daqui ela não respondeu.",
      auditRate: "Muitas leituras em seguida. Espere um pouco e tente de novo.",
      auditWa: "Falar sobre este endereço",
      labTag: "05 · Ao vivo",
      labTitleHtml: 'Veja o seu caso <span class="grad-text">antes da conversa.</span>',
      labDesc: "Quatro perguntas, uma linha no terminal, ou o nome do negócio na tela. O preço é o da tabela.",
      diagTitle: "Quatro perguntas",
      back: "Voltar",
      restart: "Refazer",
      resultKicker: "Plano que encaixa",
      resultWa: "Levar isso no WhatsApp",
      progress: "{n} / 4",
      q1: "Que negócio é o seu?",
      q1a: "Clínica",
      q1b: "Loja ou serviço local",
      q1c: "Organização",
      q1d: "Outro",
      q2: "O que trava hoje?",
      q2a: "Agenda e atendimento",
      q2b: "Vendas e pedidos",
      q2c: "Site que não traz contato",
      q2d: "Dados que pedem cuidado",
      q3: "Quando você quer ver no ar?",
      q3a: "Nas próximas semanas",
      q3b: "Neste trimestre",
      q3c: "Ainda estou entendendo",
      q4: "Onde opera?",
      q4a: "Brasil",
      q4b: "Alemanha ou Europa",
      q4c: "Mais de um país",
      personalNote: "Dado sensível em mais de um país pede escopo. O piso é R$ 1.200 por mês.",
      termTitle: "Terminal",
      termHello: "9bitts · escreva a trava do negócio e pressione Enter.",
      termPh: "clínica com agenda no WhatsApp",
      termLabel: "O que trava hoje",
      termBtn: "Ler",
      termEmpty: "Escreva um pouco mais. Exemplo: clínica com agenda no WhatsApp.",
      replySistema: "Pelo que você escreveu, o plano que encaixa é Sistema em base pronta: R$ 690 por mês, com login, painel e 12 horas de ajuste.",
      replyAuto: "Isso é um fluxo. Automação sai a R$ 390 por mês, com alerta se parar e 5 horas de ajuste.",
      replySite: "Um site com objetivo claro encaixa no institucional: R$ 150 por mês, até 6 páginas, 2 horas de ajuste.",
      replyLoja: "Vitrine com preço encaixa no site institucional, R$ 150 por mês. Se a loja entrar, soma R$ 290. O pedido pode seguir no WhatsApp.",
      replyQuote: "Esse pedido pede conversa. O plano Personalizado tem o preço depois, quando o escopo fecha.",
      nameTitle: "O nome do negócio na tela",
      namePh: "Clínica Aurora",
      nameLabel: "Nome do negócio",
      nameEmpty: "Seu negócio",
      nameHint: "O nome fica só nesta tela. Nada é enviado.",
      previewLead: "Agenda, recado e atendimento no mesmo lugar.",
      previewCta: "Chamar no WhatsApp",
      previewSlot: "Retorno",
      storyKicker: "Um sistema, contado por inteiro",
      storyTitle: "Doctor8, do mapa ao prontuário.",
      s1t: "Uma porta para quatro países",
      s1d: "O paciente no Brasil, nos Estados Unidos, na Europa ou na Venezuela entra pela mesma rede.",
      s2t: "Profissional verificado",
      s2d: "Antes da consulta, o registro profissional é checado. A confiança não fica para depois.",
      s3t: "Pedido no mapa",
      s3d: "Quem precisa agora pede no mapa. O profissional verificado recebe a oferta.",
      s4t: "A mesma conta até o fim",
      s4d: "Pagamento, vídeo e prontuário seguem na rede que já está no ar.",
      talkCase: "Falar sobre este",
      fifteen: "Marcar 15 minutos",
      qrLabel: "Aponte o celular para continuar no WhatsApp.",
      qrAlt: "QR Code do WhatsApp da 9bitts",
      waDefault: "Olá, vim pelo site da 9bitts e quero saber mais sobre um projeto.",
      waFifteen: "Olá, vim pelo site da 9bitts e quero marcar 15 minutos de diagnóstico.",
      waSecurity: "Olá, vim pelo site da 9bitts e quero falar sobre dados de pacientes e conformidade.",
      waSite: "Olá, vim pelo site da 9bitts. O caminho que encaixa é o site institucional, R$ 150 por mês.",
      waAuto: "Olá, vim pelo site da 9bitts. O caminho que encaixa é automação, R$ 390 por mês.",
      waSystem: "Olá, vim pelo site da 9bitts. O caminho que encaixa é sistema em base pronta, R$ 690 por mês.",
      waLoja: "Olá, vim pelo site da 9bitts. Quero uma vitrine. O site institucional é R$ 150 por mês e a loja, se entrar, soma R$ 290.",
      waCase: "Olá, vim pelo site da 9bitts e quero falar sobre o projeto {name}.",
      waAudit: "Olá, vim pelo site da 9bitts. Li o endereço {host} na checagem do site e quero falar sobre ele.",
      waDiag: "Olá, vim pelo site da 9bitts. Negócio: {biz}. Trava: {pain}. Prazo: {when}. Onde: {where}. Plano sugerido: {plan}.",
      waQuote: "Olá, vim pelo site da 9bitts. Escrevi isto no terminal do site: {text}. Quero um diagnóstico."
    },
    en: {
      navLab: "Live",
      night: "You can write now. I reply in the next working hours.",
      liveLabel: "Live now",
      pathKicker: "Where to start",
      pathSite: "Website",
      pathAuto: "Automation",
      pathSystem: "System",
      noteSite: "Up to 6 pages, a form and WhatsApp. 2 hours of adjustments a month.",
      noteAuto: "One flow, with an alert if it stops. 5 hours of adjustments a month.",
      noteSystem: "Login and a panel that already exist. 12 hours of adjustments a month.",
      pathWa: "Continue on WhatsApp",
      stageOpen: "Open the live system",
      stageAria: "A slice of a live schedule, in the manner of Doctor8",
      stageTitle: "Today's schedule",
      stageR1: "Cardiology · confirmed",
      stageR2: "Dermatology · in the room",
      stageR3: "Follow-up · waiting",
      titleClinicHtml: 'A system for a clinic,<br><span class="grad-text">with a schedule and protected data.</span>',
      subClinic: "Scheduling, care and patient data on the same base that already runs at Doctor8.",
      titleStoreHtml: 'A priced storefront,<br><span class="grad-text">with the order continuing on WhatsApp.</span>',
      subStore: "People see the model and the price before they call. The shop updates the catalog in its own panel.",
      titleAutoHtml: 'A flow that tells you<br><span class="grad-text">when it stops.</span>',
      subAuto: "Spreadsheets, WhatsApp and repeated tasks become a flow with an alert and adjustment time every month.",
      compareTag: "02 · Both sides",
      compareTitleHtml: 'A page on one side.<br><span class="grad-text">A system on the other.</span>',
      compareDesc: "Drag the line. The same business, two results.",
      comparePage: "Page",
      compareSystem: "System",
      comparePageH: "Bem Estar Clinic",
      comparePageP: "Hours, address and a button to call.",
      compareSysH: "Clinic panel",
      compareSysP: "The day's schedule, the room and a record of who opened what.",
      compareRange: "Divider between the page and the system",
      seePage: "Show the page",
      seeSystem: "Show the system",
      logLabel: "Record",
      log1: "Encryption · sensitive data kept out of plain text.",
      log2: "Trail · a read access noted with the time.",
      log3: "Audit · 28 findings identified and closed.",
      log4: "LGPD and GDPR · decided before the code.",
      log5: "DPA and AV-Vertrag · signed when the case needs it.",
      log6: "Website · certificate, DNS and backup sit inside the plan.",
      talkData: "Talk about data",
      auditTitle: "Read a web address",
      auditDesc: "Paste the site. The answer says what can be seen from here: HTTPS, time, phone layout and a way to make contact. No invented score.",
      auditPh: "https://your-clinic.com",
      auditBtn: "Read address",
      auditChecking: "Reading…",
      auditHttpsOn: "The connection is HTTPS.",
      auditHttpsOff: "The connection is not HTTPS.",
      auditTime: "It answered in {ms} ms, with status {status}.",
      auditViewOn: "The page allows for a phone screen.",
      auditViewOff: "I did not find the phone-screen mark.",
      auditContactOn: "There is a form, an email or WhatsApp.",
      auditContactOff: "I did not see a form, an email or WhatsApp in this read.",
      auditHstsOn: "The browser is told to keep HTTPS.",
      auditHstsOff: "There is no instruction for the browser to keep HTTPS.",
      auditInvalid: "That text is not an address I can read.",
      auditPrivate: "Internal addresses stay out. Paste a public site.",
      auditFail: "I could not read that address just now.",
      auditNeed: "The read runs on the site server. It did not answer from here.",
      auditRate: "Too many reads in a row. Wait a moment and try again.",
      auditWa: "Talk about this address",
      labTag: "05 · Live",
      labTitleHtml: 'See your case <span class="grad-text">before the call.</span>',
      labDesc: "Four questions, one line in the terminal, or the business name on the screen. The price is the one in the table.",
      diagTitle: "Four questions",
      back: "Back",
      restart: "Start over",
      resultKicker: "Plan that fits",
      resultWa: "Take this to WhatsApp",
      progress: "{n} / 4",
      q1: "What is the business?",
      q1a: "Clinic",
      q1b: "Shop or local service",
      q1c: "Organization",
      q1d: "Something else",
      q2: "What is stuck today?",
      q2a: "Schedule and care",
      q2b: "Sales and orders",
      q2c: "A site that brings no contact",
      q2d: "Data that needs care",
      q3: "When should it be live?",
      q3a: "In the next few weeks",
      q3b: "This quarter",
      q3c: "I am still working it out",
      q4: "Where does it operate?",
      q4a: "Brazil",
      q4b: "Germany or Europe",
      q4c: "More than one country",
      personalNote: "Sensitive data across more than one country needs a scope. The floor is R$ 1,200 per month.",
      termTitle: "Terminal",
      termHello: "9bitts · write what is stuck in the business and press Enter.",
      termPh: "clinic with the schedule on WhatsApp",
      termLabel: "What is stuck today",
      termBtn: "Read",
      termEmpty: "Write a little more. Example: clinic with the schedule on WhatsApp.",
      replySistema: "From what you wrote, the plan that fits is System on an existing base: R$ 690 a month, with login, a panel and 12 hours of adjustments.",
      replyAuto: "This is a flow. Automation is R$ 390 a month, with an alert if it stops and 5 hours of adjustments.",
      replySite: "A site with a clear goal fits the institutional plan: R$ 150 a month, up to 6 pages, 2 hours of adjustments.",
      replyLoja: "A priced storefront fits the institutional site, R$ 150 a month. If the store is included, add R$ 290. The order can continue on WhatsApp.",
      replyQuote: "This request needs a conversation. The Custom plan is priced after the scope is closed.",
      nameTitle: "The business name on the screen",
      namePh: "Aurora Clinic",
      nameLabel: "Business name",
      nameEmpty: "Your business",
      nameHint: "The name stays on this screen. Nothing is sent.",
      previewLead: "Schedule, a note and care in the same place.",
      previewCta: "Message on WhatsApp",
      previewSlot: "Follow-up",
      storyKicker: "One system, told straight through",
      storyTitle: "Doctor8, from the map to the record.",
      s1t: "One door for four countries",
      s1d: "A patient in Brazil, the United States, Europe or Venezuela enters through the same network.",
      s2t: "A verified professional",
      s2d: "Before the visit, the professional license is checked. Trust is not left for later.",
      s3t: "A request on the map",
      s3d: "Someone who needs care now asks on the map. The verified professional receives the offer.",
      s4t: "The same account to the end",
      s4d: "Payment, video and the medical record stay on the network that is already live.",
      talkCase: "Talk about this",
      fifteen: "Book 15 minutes",
      qrLabel: "Point the phone here to continue on WhatsApp.",
      qrAlt: "QR code for 9bitts on WhatsApp",
      waDefault: "Hello, I came from the 9bitts website and I want to know more about a project.",
      waFifteen: "Hello, I came from the 9bitts website and I want to book 15 minutes for a diagnosis.",
      waSecurity: "Hello, I came from the 9bitts website and I want to talk about patient data and compliance.",
      waSite: "Hello, I came from the 9bitts website. The path that fits is the institutional site, R$ 150 a month.",
      waAuto: "Hello, I came from the 9bitts website. The path that fits is automation, R$ 390 a month.",
      waSystem: "Hello, I came from the 9bitts website. The path that fits is a system on an existing base, R$ 690 a month.",
      waLoja: "Hello, I came from the 9bitts website. I want a storefront. The institutional site is R$ 150 a month, and the store, if included, adds R$ 290.",
      waCase: "Hello, I came from the 9bitts website and I want to talk about the project {name}.",
      waAudit: "Hello, I came from the 9bitts website. I read the address {host} in the site check and I want to talk about it.",
      waDiag: "Hello, I came from the 9bitts website. Business: {biz}. Stuck on: {pain}. Timing: {when}. Where: {where}. Suggested plan: {plan}.",
      waQuote: "Hello, I came from the 9bitts website. I wrote this in the site terminal: {text}. I want a diagnosis."
    },
    de: {
      navLab: "Live",
      night: "Sie können jetzt schreiben. Ich antworte in der nächsten Arbeitszeit.",
      liveLabel: "Jetzt live",
      pathKicker: "Wo anfangen",
      pathSite: "Website",
      pathAuto: "Automatisierung",
      pathSystem: "System",
      noteSite: "Bis zu 6 Seiten, Formular und WhatsApp. 2 Stunden Anpassung im Monat.",
      noteAuto: "Ein Ablauf, mit Alarm wenn er stoppt. 5 Stunden Anpassung im Monat.",
      noteSystem: "Login und Bereich, die schon bestehen. 12 Stunden Anpassung im Monat.",
      pathWa: "Weiter auf WhatsApp",
      stageOpen: "Das Live-System öffnen",
      stageAria: "Ausschnitt einer laufenden Agenda, in der Art von Doctor8",
      stageTitle: "Agenda von heute",
      stageR1: "Kardiologie · bestätigt",
      stageR2: "Dermatologie · im Raum",
      stageR3: "Kontrolle · wartend",
      titleClinicHtml: 'Ein System für die Klinik,<br><span class="grad-text">mit Agenda und geschützten Daten.</span>',
      subClinic: "Termine, Behandlung und Patientendaten auf derselben Basis, die bei Doctor8 bereits läuft.",
      titleStoreHtml: 'Schaufenster mit Preis,<br><span class="grad-text">Bestellung weiter auf WhatsApp.</span>',
      subStore: "Die Person sieht Modell und Preis, bevor sie schreibt. Der Laden pflegt den Katalog im eigenen Bereich.",
      titleAutoHtml: 'Ein Ablauf, der meldet,<br><span class="grad-text">wenn er stoppt.</span>',
      subAuto: "Tabelle, WhatsApp und wiederholte Aufgaben werden ein Ablauf mit Alarm und Anpassungszeit jeden Monat.",
      compareTag: "02 · Beide Seiten",
      compareTitleHtml: 'Seite auf der einen Seite.<br><span class="grad-text">System auf der anderen.</span>',
      compareDesc: "Ziehen Sie die Linie. Dasselbe Geschäft, zwei Ergebnisse.",
      comparePage: "Seite",
      compareSystem: "System",
      comparePageH: "Klinik Bem Estar",
      comparePageP: "Öffnungszeit, Adresse und ein Button zum Schreiben.",
      compareSysH: "Klinikbereich",
      compareSysP: "Tagesagenda, Raum und Nachweis, wer was geöffnet hat.",
      compareRange: "Position der Linie zwischen Seite und System",
      seePage: "Seite zeigen",
      seeSystem: "System zeigen",
      logLabel: "Protokoll",
      log1: "Verschlüsselung · sensible Daten nicht im Klartext.",
      log2: "Spur · ein Lesezugriff mit Uhrzeit notiert.",
      log3: "Audit · 28 Befunde erkannt und geschlossen.",
      log4: "LGPD und DSGVO · entschieden vor dem Code.",
      log5: "DPA und AV-Vertrag · unterschrieben, wenn der Fall es verlangt.",
      log6: "Website · Zertifikat, DNS und Backup stecken im Plan.",
      talkData: "Über Daten sprechen",
      auditTitle: "Eine Adresse lesen",
      auditDesc: "Fügen Sie die Website ein. Die Antwort sagt, was sich von hier sehen lässt: HTTPS, Zeit, Handy und ein Kontaktweg. Keine erfundene Note.",
      auditPh: "https://ihre-klinik.de",
      auditBtn: "Adresse lesen",
      auditChecking: "Lesen…",
      auditHttpsOn: "Die Verbindung ist HTTPS.",
      auditHttpsOff: "Die Verbindung ist nicht HTTPS.",
      auditTime: "Antwort in {ms} ms, mit Status {status}.",
      auditViewOn: "Die Seite rechnet mit dem Handy.",
      auditViewOff: "Ich habe die Handy-Markierung nicht gefunden.",
      auditContactOn: "Es gibt ein Formular, eine E-Mail oder WhatsApp.",
      auditContactOff: "In dieser Lesung waren kein Formular, keine E-Mail und kein WhatsApp zu sehen.",
      auditHstsOn: "Der Browser wird angewiesen, HTTPS zu behalten.",
      auditHstsOff: "Es gibt keine Anweisung, HTTPS zu behalten.",
      auditInvalid: "Dieser Text ist keine Adresse, die ich lesen kann.",
      auditPrivate: "Interne Adressen bleiben draußen. Fügen Sie eine öffentliche Website ein.",
      auditFail: "Diese Adresse ließ sich gerade nicht lesen.",
      auditNeed: "Die Lesung läuft auf dem Server der Website. Von hier kam keine Antwort.",
      auditRate: "Zu viele Lesungen hintereinander. Warten Sie kurz und versuchen Sie es erneut.",
      auditWa: "Über diese Adresse sprechen",
      labTag: "05 · Live",
      labTitleHtml: 'Sehen Sie Ihren Fall <span class="grad-text">vor dem Gespräch.</span>',
      labDesc: "Vier Fragen, eine Zeile im Terminal oder der Name des Geschäfts auf dem Bildschirm. Der Preis ist der aus der Tabelle.",
      diagTitle: "Vier Fragen",
      back: "Zurück",
      restart: "Neu beginnen",
      resultKicker: "Passender Plan",
      resultWa: "Das mit auf WhatsApp nehmen",
      progress: "{n} / 4",
      q1: "Was ist das Geschäft?",
      q1a: "Klinik",
      q1b: "Laden oder Dienst vor Ort",
      q1c: "Organisation",
      q1d: "Etwas anderes",
      q2: "Was stockt heute?",
      q2a: "Termine und Behandlung",
      q2b: "Verkauf und Bestellungen",
      q2c: "Eine Website ohne Kontakt",
      q2d: "Daten, die Sorgfalt brauchen",
      q3: "Wann soll es live sein?",
      q3a: "In den nächsten Wochen",
      q3b: "In diesem Quartal",
      q3c: "Ich kläre es noch",
      q4: "Wo läuft es?",
      q4a: "Brasilien",
      q4b: "Deutschland oder Europa",
      q4c: "Mehr als ein Land",
      personalNote: "Sensible Daten in mehr als einem Land brauchen einen Umfang. Die Untergrenze ist R$ 1.200 pro Monat.",
      termTitle: "Terminal",
      termHello: "9bitts · schreiben Sie, was im Geschäft stockt, und drücken Sie Enter.",
      termPh: "Klinik mit Terminen auf WhatsApp",
      termLabel: "Was stockt heute",
      termBtn: "Lesen",
      termEmpty: "Schreiben Sie etwas mehr. Beispiel: Klinik mit Terminen auf WhatsApp.",
      replySistema: "Nach dem, was Sie geschrieben haben, passt System auf fertiger Basis: R$ 690 im Monat, mit Login, Bereich und 12 Stunden Anpassung.",
      replyAuto: "Das ist ein Ablauf. Automatisierung kostet R$ 390 im Monat, mit Alarm wenn er stoppt und 5 Stunden Anpassung.",
      replySite: "Eine Website mit klarem Ziel passt zum Unternehmensplan: R$ 150 im Monat, bis zu 6 Seiten, 2 Stunden Anpassung.",
      replyLoja: "Ein Schaufenster mit Preis passt zur Unternehmenswebsite, R$ 150 im Monat. Kommt der Shop dazu, sind es R$ 290 mehr. Die Bestellung kann auf WhatsApp weitergehen.",
      replyQuote: "Diese Anfrage braucht ein Gespräch. Der individuelle Plan bekommt den Preis, wenn der Umfang steht.",
      nameTitle: "Der Name des Geschäfts auf dem Bildschirm",
      namePh: "Klinik Aurora",
      nameLabel: "Name des Geschäfts",
      nameEmpty: "Ihr Geschäft",
      nameHint: "Der Name bleibt auf diesem Bildschirm. Es wird nichts gesendet.",
      previewLead: "Termine, eine Nachricht und Behandlung an einem Ort.",
      previewCta: "Auf WhatsApp schreiben",
      previewSlot: "Kontrolle",
      storyKicker: "Ein System, am Stück erzählt",
      storyTitle: "Doctor8, von der Karte zur Akte.",
      s1t: "Eine Tür für vier Länder",
      s1d: "Der Patient in Brasilien, den USA, Europa oder Venezuela kommt über dasselbe Netzwerk.",
      s2t: "Verifizierte Fachkraft",
      s2d: "Vor der Sprechstunde wird die Berufszulassung geprüft. Vertrauen kommt nicht hinterher.",
      s3t: "Anfrage auf der Karte",
      s3d: "Wer jetzt Behandlung braucht, fragt auf der Karte an. Die verifizierte Fachkraft erhält das Angebot.",
      s4t: "Dasselbe Konto bis zum Schluss",
      s4d: "Zahlung, Video und Akte bleiben in dem Netzwerk, das schon live ist.",
      talkCase: "Darüber sprechen",
      fifteen: "15 Minuten vereinbaren",
      qrLabel: "Richten Sie das Handy hierher, um auf WhatsApp weiterzumachen.",
      qrAlt: "QR-Code für 9bitts auf WhatsApp",
      waDefault: "Guten Tag, ich komme über die 9bitts-Website und möchte mehr über ein Projekt wissen.",
      waFifteen: "Guten Tag, ich komme über die 9bitts-Website und möchte 15 Minuten für eine Diagnose vereinbaren.",
      waSecurity: "Guten Tag, ich komme über die 9bitts-Website und möchte über Patientendaten und Konformität sprechen.",
      waSite: "Guten Tag, ich komme über die 9bitts-Website. Der passende Weg ist die Unternehmenswebsite, R$ 150 im Monat.",
      waAuto: "Guten Tag, ich komme über die 9bitts-Website. Der passende Weg ist Automatisierung, R$ 390 im Monat.",
      waSystem: "Guten Tag, ich komme über die 9bitts-Website. Der passende Weg ist ein System auf fertiger Basis, R$ 690 im Monat.",
      waLoja: "Guten Tag, ich komme über die 9bitts-Website. Ich möchte ein Schaufenster. Die Unternehmenswebsite kostet R$ 150 im Monat, der Shop kommt mit R$ 290 dazu.",
      waCase: "Guten Tag, ich komme über die 9bitts-Website und möchte über das Projekt {name} sprechen.",
      waAudit: "Guten Tag, ich komme über die 9bitts-Website. Ich habe die Adresse {host} in der Prüfung gelesen und möchte darüber sprechen.",
      waDiag: "Guten Tag, ich komme über die 9bitts-Website. Geschäft: {biz}. Stockt bei: {pain}. Wann: {when}. Wo: {where}. Vorgeschlagener Plan: {plan}.",
      waQuote: "Guten Tag, ich komme über die 9bitts-Website. Ich habe dies im Terminal der Website geschrieben: {text}. Ich möchte eine Diagnose."
    }
  };

  var TAGS = {
    pt: { seguranca: "03 · Segurança & Conformidade", servicos: "04 · Serviços", portfolio: "06 · Portfólio", processo: "07 · Processo", contato: "08 · Contato" },
    en: { seguranca: "03 · Security & Compliance", servicos: "04 · Services", portfolio: "06 · Portfolio", processo: "07 · Process", contato: "08 · Contact" },
    de: { seguranca: "03 · Sicherheit & Konformität", servicos: "04 · Leistungen", portfolio: "06 · Portfolio", processo: "07 · Prozess", contato: "08 · Kontakt" }
  };

  if (window.I18N) {
    Object.keys(COPY).forEach(function (lang) {
      if (!window.I18N[lang]) return;
      window.I18N[lang].visit = COPY[lang];
      window.I18N[lang].nav.laboratorio = COPY[lang].navLab;
      Object.keys(TAGS[lang]).forEach(function (section) {
        if (window.I18N[lang][section]) window.I18N[lang][section].tag = TAGS[lang][section];
      });
    });
  }

  function langNow() {
    try { return localStorage.getItem("9bitts_lang") || "pt"; } catch (e) { return "pt"; }
  }

  function tr(lang, key) {
    return window.t ? window.t(lang, key) : key;
  }

  function fill(template, map) {
    return String(template).replace(/\{(\w+)\}/g, function (_, k) {
      return map && map[k] != null ? String(map[k]) : "";
    });
  }

  function waHref(text) {
    return "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(text);
  }

  function bindCursor(el) {
    el.setAttribute("data-cursor", "hover");
    el.addEventListener("mouseenter", function () {
      var ring = document.getElementById("cursorRing");
      if (ring) ring.classList.add("hover");
    });
    el.addEventListener("mouseleave", function () {
      var ring = document.getElementById("cursorRing");
      if (ring) ring.classList.remove("hover");
    });
  }

  var CASES = [
    { match: "now.doctor8.org", screen: "map", name: "Doctor8 Now" },
    { match: "app.doctor8.org", screen: "agenda", name: "Doctor8 (Club Doctor)" },
    { match: "doctor8.com.br", screen: "verify", name: "Doctor8 (eight)" },
    { match: "seuenesio.org", screen: "search", name: "Bálsamo da Natureza" },
    { match: "acurabrasil.org", screen: "donate", name: "Acura Brasil" },
    { match: "fonte-publica", screen: "radar", name: "Fonte Pública" },
    { match: "prumo", screen: "cli", name: "prumo" },
    { match: "remetum.com", screen: "chat", name: "Remetum" },
    { match: "lukforme.com", screen: "shop", name: "Luk for Me" },
    { match: "ajoiabrasil.com.br", screen: "editorial", name: "Ajoia Brasil" },
    { match: "9bitts.com", screen: "music", name: "9bitts" }
  ];

  function caseMeta(href) {
    for (var i = 0; i < CASES.length; i++) {
      if (href.indexOf(CASES[i].match) !== -1) return CASES[i];
    }
    return { screen: "agenda", name: "9bitts" };
  }

  function enhanceCases() {
    document.querySelectorAll(".case-card").forEach(function (card) {
      if (card.querySelector(".case-screen")) return;
      var link = card.querySelector(".case-link");
      if (!link) return;
      var meta = caseMeta(link.getAttribute("href") || "");
      var screen = document.createElement("div");
      screen.className = "case-screen";
      screen.setAttribute("data-screen", meta.screen);
      screen.setAttribute("aria-hidden", "true");
      card.insertBefore(screen, card.firstChild);
      var actions = document.createElement("div");
      actions.className = "case-actions";
      var talk = document.createElement("a");
      talk.className = "case-talk";
      talk.setAttribute("data-wa", "case");
      talk.setAttribute("data-wa-case", meta.name);
      talk.href = waHref("9bitts");
      var label = document.createElement("span");
      label.setAttribute("data-i18n", "visit.talkCase");
      label.textContent = "Falar sobre este";
      talk.appendChild(label);
      bindCursor(talk);
      link.parentNode.insertBefore(actions, link);
      actions.appendChild(link);
      actions.appendChild(talk);
    });
  }

  enhanceCases();

  var selectedPath = "";
  var diag = { step: 0, answers: [], done: false };
  var lastTerm = null;
  var termTimer = 0;
  var lastAudit = null;
  var auditBusy = false;
  var storyIndex = 0;

  var DIAG = [
    { q: "visit.q1", options: [["clinic", "visit.q1a"], ["shop", "visit.q1b"], ["org", "visit.q1c"], ["other", "visit.q1d"]] },
    { q: "visit.q2", options: [["agenda", "visit.q2a"], ["sales", "visit.q2b"], ["site", "visit.q2c"], ["data", "visit.q2d"]] },
    { q: "visit.q3", options: [["soon", "visit.q3a"], ["quarter", "visit.q3b"], ["exploring", "visit.q3c"]] },
    { q: "visit.q4", options: [["br", "visit.q4a"], ["de", "visit.q4b"], ["multi", "visit.q4c"]] }
  ];

  var PLANS = {
    institucional: { price: 150, title: "price.institucional.title", note: "visit.noteSite", wa: "site" },
    automacao: { price: 390, title: "price.automacao.title", note: "visit.noteAuto", wa: "auto" },
    sistema: { price: 690, title: "price.sistema.title", note: "visit.noteSystem", wa: "system" },
    personalizado: { price: 0, title: "price.personalizado.title", note: "visit.personalNote", wa: "quote" }
  };

  var RULES = [
    { re: /cl[ií]nic|paciente|prontu|lgpd|hipaa|dsgvo|gesundheit|patient|clinic|arzt|agenda|termin|consulta/i, key: "visit.replySistema", wa: "system" },
    { re: /loja|vitrine|cat[aá]logo|shop|laden|óculos|oculos|optik|brille/i, key: "visit.replyLoja", wa: "loja" },
    { re: /planilha|automat|whats|fluxo|api\b|sheet|tabelle/i, key: "visit.replyAuto", wa: "auto" },
    { re: /site|p[aá]gina|website|seite|instituc/i, key: "visit.replySite", wa: "site" }
  ];

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function campaignBlob() {
    var q = new URLSearchParams(location.search);
    return [q.get("utm_campaign"), q.get("utm_term"), q.get("utm_content"), q.get("para")].join(" ").toLowerCase();
  }

  function heroVariant() {
    var blob = campaignBlob();
    if (/clinic|cl[ií]nic|sa[uú]de|health|arzt|wellness|bem-estar|bemestar/.test(blob)) return "clinic";
    if (/loja|shop|store|venda|otica|ótic/.test(blob)) return "store";
    if (/automat|fluxo|planilha/.test(blob)) return "auto";
    return "";
  }

  function applyVariant(lang) {
    var h1 = document.querySelector(".hero-title");
    var sub = document.querySelector(".hero-sub");
    if (!h1 || !sub) return;
    var variant = heroVariant();
    if (variant === "clinic") {
      h1.innerHTML = tr(lang, "visit.titleClinicHtml");
      sub.textContent = tr(lang, "visit.subClinic");
    } else if (variant === "store") {
      h1.innerHTML = tr(lang, "visit.titleStoreHtml");
      sub.textContent = tr(lang, "visit.subStore");
    } else if (variant === "auto") {
      h1.innerHTML = tr(lang, "visit.titleAutoHtml");
      sub.textContent = tr(lang, "visit.subAuto");
    }
  }

  function applyNight() {
    var note = document.getElementById("nightNote");
    if (!note) return;
    var hour = new Date().getHours();
    note.hidden = !(hour >= 19 || hour < 8);
  }

  function updateWaLinks(lang) {
    var map = {
      default: "visit.waDefault",
      fifteen: "visit.waFifteen",
      security: "visit.waSecurity",
      site: "visit.waSite",
      auto: "visit.waAuto",
      system: "visit.waSystem",
      loja: "visit.waLoja"
    };
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      var kind = el.getAttribute("data-wa");
      if (el.tagName === "A") {
        el.target = "_blank";
        el.rel = "noopener";
      }
      if (kind === "custom") return;
      if (kind === "case") {
        el.href = waHref(fill(tr(lang, "visit.waCase"), { name: el.getAttribute("data-wa-case") || "9bitts" }));
        return;
      }
      if (map[kind]) el.href = waHref(tr(lang, map[kind]));
    });
  }

  function setPrice(el, price, lang) {
    if (!el) return;
    if (!price) {
      el.removeAttribute("data-price-brl");
      el.textContent = tr(lang, "price.personalizado.price");
      return;
    }
    el.setAttribute("data-price-brl", String(price));
    el.setAttribute("data-recurring", "true");
    if (window.renderAllPrices) window.renderAllPrices(lang);
  }

  function renderPath(lang) {
    var box = document.getElementById("pathResult");
    if (!box) return;
    document.querySelectorAll(".path-btn").forEach(function (btn) {
      var on = btn.getAttribute("data-path") === selectedPath;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (!selectedPath || !PLANS[selectedPath]) {
      box.classList.remove("is-open");
      return;
    }
    var plan = PLANS[selectedPath];
    document.getElementById("pathName").textContent = tr(lang, plan.title);
    document.getElementById("pathNote").textContent = tr(lang, plan.note);
    setPrice(document.getElementById("pathPrice"), plan.price, lang);
    var wa = document.getElementById("pathWa");
    wa.setAttribute("data-wa", plan.wa);
    box.classList.add("is-open");
  }

  function optionLabel(step, id, lang) {
    var found = DIAG[step].options.filter(function (opt) { return opt[0] === id; })[0];
    return found ? tr(lang, found[1]) : id;
  }

  function planFor(answers) {
    var pain = answers[1];
    var where = answers[3];
    if (where === "multi" && pain === "data") return "personalizado";
    if (pain === "data" || pain === "agenda") return "sistema";
    if (pain === "sales") return "automacao";
    return "institucional";
  }

  function renderDiag(lang) {
    var q = document.getElementById("diagQ");
    var options = document.getElementById("diagOptions");
    var progress = document.getElementById("diagProgress");
    var result = document.getElementById("diagResult");
    var back = document.getElementById("diagBack");
    if (!q || !options) return;
    if (diag.done) {
      q.textContent = "";
      options.innerHTML = "";
      progress.textContent = "";
      if (back) back.hidden = true;
      result.classList.add("is-open");
      var key = planFor(diag.answers);
      var plan = PLANS[key];
      document.getElementById("diagName").textContent = tr(lang, plan.title);
      document.getElementById("diagNote").textContent = tr(lang, plan.note);
      setPrice(document.getElementById("diagPrice"), plan.price, lang);
      var summary = fill(tr(lang, "visit.waDiag"), {
        biz: optionLabel(0, diag.answers[0], lang),
        pain: optionLabel(1, diag.answers[1], lang),
        when: optionLabel(2, diag.answers[2], lang),
        where: optionLabel(3, diag.answers[3], lang),
        plan: tr(lang, plan.title)
      });
      var link = document.getElementById("diagWa");
      link.href = waHref(summary);
      link.target = "_blank";
      link.rel = "noopener";
      return;
    }
    result.classList.remove("is-open");
    var step = DIAG[diag.step];
    progress.textContent = fill(tr(lang, "visit.progress"), { n: String(diag.step + 1) });
    q.textContent = tr(lang, step.q);
    options.innerHTML = "";
    step.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = tr(lang, opt[1]);
      bindCursor(btn);
      btn.addEventListener("click", function () {
        diag.answers[diag.step] = opt[0];
        diag.answers = diag.answers.slice(0, diag.step + 1);
        if (diag.step === 3) diag.done = true;
        else diag.step += 1;
        renderDiag(langNow());
      });
      options.appendChild(btn);
    });
    if (back) back.hidden = diag.step === 0;
  }

  function writeTerm(lang, instant) {
    var screen = document.getElementById("termScreen");
    var hello = document.getElementById("termHello");
    var link = document.getElementById("termWa");
    if (!screen || !hello) return;
    Array.prototype.slice.call(screen.querySelectorAll(".term-line")).forEach(function (line) {
      if (line !== hello) line.remove();
    });
    if (link) link.hidden = true;
    if (!lastTerm) return;
    var text = tr(lang, lastTerm.key);
    var line = document.createElement("p");
    line.className = "term-line";
    screen.appendChild(line);
    function finish() {
      line.textContent = text;
      if (!link || !lastTerm.wa) return;
      var hrefText = lastTerm.wa === "quote"
        ? fill(tr(lang, "visit.waQuote"), { text: lastTerm.typed })
        : tr(lang, lastTerm.wa === "loja" ? "visit.waLoja" : lastTerm.wa === "auto" ? "visit.waAuto" : lastTerm.wa === "site" ? "visit.waSite" : "visit.waSystem");
      link.href = waHref(hrefText);
      link.hidden = false;
    }
    window.clearInterval(termTimer);
    if (instant || reducedMotion()) {
      finish();
      return;
    }
    var i = 0;
    termTimer = window.setInterval(function () {
      i += 2;
      line.textContent = text.slice(0, i);
      if (i >= text.length) {
        window.clearInterval(termTimer);
        finish();
      }
    }, 16);
  }

  function renderAudit(lang) {
    var out = document.getElementById("auditResult");
    var link = document.getElementById("auditWa");
    var label = document.getElementById("auditBtnLabel");
    if (label) label.textContent = tr(lang, auditBusy ? "visit.auditChecking" : "visit.auditBtn");
    if (!out) return;
    if (!lastAudit) {
      out.textContent = "";
      if (link) link.hidden = true;
      return;
    }
    if (lastAudit.error) {
      out.textContent = tr(lang, lastAudit.error);
      if (link) link.hidden = true;
      return;
    }
    var data = lastAudit.data;
    var host = document.createElement("strong");
    host.textContent = data.host || "";
    out.textContent = "";
    out.appendChild(host);
    out.appendChild(document.createTextNode(" " + [
      data.https ? tr(lang, "visit.auditHttpsOn") : tr(lang, "visit.auditHttpsOff"),
      fill(tr(lang, "visit.auditTime"), { ms: String(data.ms), status: String(data.status) }),
      data.viewport ? tr(lang, "visit.auditViewOn") : tr(lang, "visit.auditViewOff"),
      data.contact ? tr(lang, "visit.auditContactOn") : tr(lang, "visit.auditContactOff"),
      data.hsts ? tr(lang, "visit.auditHstsOn") : tr(lang, "visit.auditHstsOff")
    ].join(" ")));
    if (link && /^[a-z0-9.-]+$/i.test(data.host || "")) {
      link.href = waHref(fill(tr(lang, "visit.waAudit"), { host: data.host }));
      link.hidden = false;
      link.target = "_blank";
      link.rel = "noopener";
    }
  }

  function renderName(lang) {
    var input = document.getElementById("nameInput");
    var title = document.getElementById("nameTitle");
    var host = document.getElementById("nameHost");
    var slot = document.getElementById("nameSlot");
    if (!input || !title) return;
    var raw = input.value.trim().slice(0, 40);
    title.textContent = raw || tr(lang, "visit.nameEmpty");
    var base = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
    if (host) host.textContent = (base || "seunegocio").slice(0, 24) + ".agenda";
    if (slot) slot.textContent = tr(lang, "visit.previewSlot");
  }

  function setScene(index) {
    storyIndex = index;
    var stage = document.getElementById("storyStage");
    if (stage) stage.setAttribute("data-scene", String(index));
    document.querySelectorAll(".story-step").forEach(function (step, n) {
      var on = n === index;
      step.classList.toggle("is-on", on);
      if (on) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    var caption = document.getElementById("storyCaption");
    var active = document.querySelector('.story-step[data-story="' + index + '"] h3');
    if (caption && active) caption.textContent = active.textContent;
  }

  function setCompare(pct) {
    var system = document.getElementById("compareSystem");
    var fill = document.getElementById("compareFill");
    var range = document.getElementById("compareRange");
    pct = Math.max(8, Math.min(92, pct));
    if (system) system.style.width = pct + "%";
    if (fill) fill.style.width = (10000 / pct) + "%";
    if (range && String(range.value) !== String(Math.round(pct))) range.value = String(Math.round(pct));
  }

  function renderQr(lang) {
    var img = document.getElementById("waQr");
    if (!img) return;
    var code = lang === "en" || lang === "de" ? lang : "pt";
    img.src = "assets/wa-" + code + ".svg";
    img.alt = tr(lang, "visit.qrAlt");
  }

  function onLang(lang) {
    applyVariant(lang);
    applyNight();
    updateWaLinks(lang);
    renderPath(lang);
    updateWaLinks(lang);
    renderDiag(lang);
    writeTerm(lang, true);
    renderAudit(lang);
    renderName(lang);
    renderQr(lang);
    setScene(storyIndex);
    var stage = document.getElementById("stage");
    if (stage) stage.setAttribute("aria-label", tr(lang, "visit.stageAria"));
    var range = document.getElementById("compareRange");
    if (range) range.setAttribute("aria-label", tr(lang, "visit.compareRange"));
  }

  document.addEventListener("i18n:change", function (e) {
    onLang((e.detail && e.detail.lang) || langNow());
  });

  var hadSavedLang = false;
  try { hadSavedLang = !!localStorage.getItem("9bitts_lang"); } catch (e) {}

  document.addEventListener("DOMContentLoaded", function () {
    if (!hadSavedLang && /alemanha|germany|deutschland|german/.test(campaignBlob()) && window.applyLanguage) {
      window.applyLanguage("de");
    }
    applyNight();

    document.querySelectorAll(".path-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPath = btn.getAttribute("data-path");
        renderPath(langNow());
        updateWaLinks(langNow());
      });
    });

    var back = document.getElementById("diagBack");
    if (back) back.addEventListener("click", function () {
      if (diag.step === 0) return;
      diag.done = false;
      diag.step -= 1;
      renderDiag(langNow());
    });
    var restart = document.getElementById("diagRestart");
    if (restart) restart.addEventListener("click", function () {
      diag = { step: 0, answers: [], done: false };
      renderDiag(langNow());
    });

    var term = document.getElementById("terminal");
    if (term) term.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("termInput");
      var value = (input.value || "").trim().slice(0, 160);
      if (value.length < 3) lastTerm = { key: "visit.termEmpty", wa: "", typed: "" };
      else {
        var hit = null;
        for (var i = 0; i < RULES.length; i++) {
          if (RULES[i].re.test(value)) { hit = RULES[i]; break; }
        }
        lastTerm = hit
          ? { key: hit.key, wa: hit.wa, typed: value }
          : { key: "visit.replyQuote", wa: "quote", typed: value };
      }
      writeTerm(langNow(), false);
    });

    var name = document.getElementById("nameInput");
    if (name) name.addEventListener("input", function () { renderName(langNow()); });

    var audit = document.getElementById("auditForm");
    if (audit) audit.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("auditInput");
      var value = (input.value || "").trim();
      if (!value) {
        lastAudit = { error: "visit.auditInvalid" };
        renderAudit(langNow());
        return;
      }
      auditBusy = true;
      renderAudit(langNow());
      fetch("/api/audit?url=" + encodeURIComponent(value), { headers: { Accept: "application/json" } })
        .then(function (res) {
          return res.json().then(function (body) { return { ok: res.ok, status: res.status, body: body }; }).catch(function () {
            return { ok: false, status: res.status, body: null };
          });
        })
        .then(function (result) {
          auditBusy = false;
          if (!result.body || typeof result.body !== "object") {
            lastAudit = { error: "visit.auditNeed" };
          } else if (result.body.error === "invalid") lastAudit = { error: "visit.auditInvalid" };
          else if (result.body.error === "private") lastAudit = { error: "visit.auditPrivate" };
          else if (result.body.error === "rate") lastAudit = { error: "visit.auditRate" };
          else if (!result.ok) lastAudit = { error: "visit.auditFail" };
          else lastAudit = { data: result.body };
          renderAudit(langNow());
        })
        .catch(function () {
          auditBusy = false;
          lastAudit = { error: "visit.auditNeed" };
          renderAudit(langNow());
        });
    });

    var box = document.getElementById("compare");
    var range = document.getElementById("compareRange");
    if (range) range.addEventListener("input", function () { setCompare(Number(range.value)); });
    var seePage = document.getElementById("seePage");
    var seeSystem = document.getElementById("seeSystem");
    if (seePage) seePage.addEventListener("click", function () { setCompare(16); });
    if (seeSystem) seeSystem.addEventListener("click", function () { setCompare(84); });
    if (box) {
      var dragging = false;
      function move(e) {
        var rect = box.getBoundingClientRect();
        if (!rect.width) return;
        setCompare(((e.clientX - rect.left) / rect.width) * 100);
      }
      box.addEventListener("pointerdown", function (e) {
        dragging = true;
        if (box.setPointerCapture) box.setPointerCapture(e.pointerId);
        move(e);
      });
      box.addEventListener("pointermove", function (e) { if (dragging) move(e); });
      box.addEventListener("pointerup", function () { dragging = false; });
      box.addEventListener("pointercancel", function () { dragging = false; });
    }

    var steps = document.querySelectorAll(".story-step");
    if (steps.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setScene(Number(entry.target.getAttribute("data-story")) || 0);
        });
      }, { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 });
      steps.forEach(function (step) { io.observe(step); });
    }
    setScene(0);
    renderDiag(langNow());
    renderName(langNow());
    startOrbit();
  });

  function startOrbit() {
    var canvas = document.getElementById("orbit");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var nodes = [];
    document.querySelectorAll(".case-card .case-link").forEach(function (link) {
      var card = link.closest(".case-card");
      var talk = card ? card.querySelector("[data-wa-case]") : null;
      nodes.push({
        name: talk ? talk.getAttribute("data-wa-case") : "9bitts",
        href: link.href
      });
    });
    if (!nodes.length) return;
    var hover = -1;
    var angle = 0;
    var running = true;
    var points = [];

    function resize() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, rect.width) * dpr;
      canvas.height = Math.max(1, rect.height) * dpr;
    }

    function layout(spin) {
      var w = canvas.width;
      var h = canvas.height;
      var cx = w / 2;
      var cy = h / 2;
      points = nodes.map(function (node, i) {
        var a = spin + (Math.PI * 2 * i) / nodes.length;
        return {
          name: node.name,
          href: node.href,
          x: cx + Math.cos(a) * w * 0.36,
          y: cy + Math.sin(a) * h * 0.34
        };
      });
    }

    function draw() {
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(0, 240, 255, 0.28)";
      ctx.lineWidth = Math.max(1, w / 400);
      for (var i = 0; i < points.length; i++) {
        var next = points[(i + 1) % points.length];
        ctx.beginPath();
        ctx.moveTo(points[i].x, points[i].y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      }
      ctx.fillStyle = "#00f0ff";
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.max(4, w / 80), 0, Math.PI * 2);
      ctx.fill();
      points.forEach(function (p, i) {
        ctx.fillStyle = i === hover ? "#00ff9d" : "rgba(230, 245, 255, 0.9)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === hover ? w / 55 : w / 80, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function tick() {
      if (!running) return;
      if (!reducedMotion()) angle += 0.0025;
      layout(angle);
      draw();
      if (!reducedMotion()) requestAnimationFrame(tick);
    }

    function hit(e) {
      var rect = canvas.getBoundingClientRect();
      var x = (e.clientX - rect.left) * (canvas.width / rect.width);
      var y = (e.clientY - rect.top) * (canvas.height / rect.height);
      var found = -1;
      var best = 28 * (canvas.width / Math.max(rect.width, 1));
      points.forEach(function (p, i) {
        var d = Math.hypot(p.x - x, p.y - y);
        if (d < best) { best = d; found = i; }
      });
      return found;
    }

    function show(index) {
      hover = index;
      var label = document.getElementById("orbitLabel");
      if (!label) return;
      if (index < 0) {
        label.hidden = true;
        canvas.style.cursor = "default";
        return;
      }
      label.hidden = false;
      label.textContent = points[index].name + " ↗";
      canvas.style.cursor = "pointer";
      if (reducedMotion()) draw();
    }

    resize();
    layout(0);
    draw();
    window.addEventListener("resize", function () { resize(); layout(angle); draw(); });
    canvas.addEventListener("mousemove", function (e) { show(hit(e)); });
    canvas.addEventListener("mouseleave", function () { show(-1); });
    canvas.addEventListener("click", function (e) {
      var index = hit(e);
      if (index >= 0) window.open(points[index].href, "_blank", "noopener");
    });
    if ("IntersectionObserver" in window) {
      var watch = new IntersectionObserver(function (entries) {
        var visible = entries.some(function (entry) { return entry.isIntersecting; });
        if (visible && !running && !reducedMotion()) {
          running = true;
          requestAnimationFrame(tick);
        }
        if (!visible) running = false;
      });
      watch.observe(canvas);
    }
    if (!reducedMotion()) requestAnimationFrame(tick);
  }
})();
