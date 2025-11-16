﻿﻿﻿document.addEventListener('DOMContentLoaded', () => {
  let radarChart = null; // Armazena a instância do gráfico para futuras interações.
  const areaOrder = [ // Ordem e labels para exibição no resultado
    { key: 'carreira', label: 'Carreira' },
    { key: 'financas', label: 'Finanças' },
    { key: 'saude', label: 'Saúde' },
    { key: 'desenvolvimento', label: 'Desenvolvimento Pessoal' },
    { key: 'emocional', label: 'Saúde Emocional' },
    { key: 'relacionamentos', label: 'Relacionamentos' },
    { key: 'lazer', label: 'Lazer' },
    { key: 'contribuicao', label: 'Contribuição / Propósito' },
    { key: 'espiritual', label: 'Espiritualidade' },
    { key: 'social', label: 'Social / Conexões' },
  ];

  // Mapeamento para compatibilidade com chaves do `areas.js` e legadas.
  const storageKeysPerArea = {
    carreira: ['carreira'],
    financas: ['financas'],
    saude: ['saudeFisica', 'saude'], // Mapeia 'saudeFisica' para 'saude'
    desenvolvimento: ['desenvolvimentoPessoal', 'desenvolvimento'], // Mapeia 'desenvolvimentoPessoal' para 'desenvolvimento'
    emocional: ['saudeEmocional', 'emocional'], // Mapeia 'saudeEmocional' para 'emocional'
    relacionamentos: ['relacionamentos'],
    lazer: ['lazer'],
    contribuicao: ['contribuicao'], // 'contribuicao' não está em areas.js, mas mantemos por legado
    espiritual: ['espiritualidade', 'espiritual'], // Mapeia 'espiritualidade' para 'espiritual'
    social: ['socialConexoes', 'social'], // Mapeia 'socialConexoes' para 'social'
  };

  const areaIcons = {
    carreira: '💼',
    financas: '💰',
    saude: '❤️',
    emocional: '🧠',
    relacionamentos: '🤝',
    lazer: '🎉',
    desenvolvimento: '🚀',
    contribuicao: '🌱',
    espiritual: '✨',
    social: '🧑‍🤝‍🧑',
  };

  const rodaVidaInsights = {
    carreira: {
      low: "Meu filho, sinto que a carreira parece um fardo pesado. É a sensação de correr sem sair do lugar, vivendo no modo sobrevivência. Lembre-se que o Senhor renova as forças dos cansados. • Tire 5 minutos antes de começar o dia só para respirar fundo, em silêncio. • No intervalo, levante e alongue o corpo, mesmo que seja por 2 minutos. • À noite, anote uma única pequena coisa pela qual você é grato no seu trabalho.",
      medium: "Você está caminhando e vendo algum fruto, glória a Deus! Mas a ansiedade e a rolagem infinita no celular às vezes roubam sua paz e foco. O progresso exige disciplina, mas com gentileza. • Desligue as notificações por 15 minutos e se concentre em uma única tarefa. • Ao final do dia, reconheça uma pequena vitória, uma tarefa bem feita. Diga em voz alta: 'Consegui'.",
      high: "Que bênção ver sua carreira florescer! Continue com um coração grato e humilde, pois todo dom perfeito vem do alto. O desafio agora é manter o equilíbrio e não deixar o sucesso subir à cabeça. • Reserve um tempo de descanso real, sem pensar em trabalho. • Compartilhe uma conquista com alguém que você ama, celebrando juntos. • Ajude ou ensine alguém que está começando.",
    },
    financas: {
      low: "Irmão, eu sei que o peso das dívidas, os juros do cartão e o medo de olhar o extrato tiram o sono. A Palavra diz para lançarmos sobre Ele toda a nossa ansiedade. Vamos organizar isso com calma. • Pegue um papel e liste apenas as duas contas mais urgentes. Só isso por hoje. • Antes de fazer um corte de gasto, respire fundo. Não decida no desespero. • Faça uma oração simples, pedindo sabedoria para lidar com o dinheiro.",
      medium: "Você está se esforçando para organizar as contas, e isso é um grande passo! Mas talvez o consumo por impulso ainda apareça, trazendo aquela culpa depois. Firme o propósito no seu coração. • No domingo, dedique 10 minutos para planejar os gastos da semana. • Crie um 'pote da gratidão': a cada pequena economia, coloque uma moeda e agradeça. • Espere 24 horas antes de fazer uma compra não essencial.",
      high: "Louvado seja Deus pela sua estabilidade financeira! Você aprendeu a ser um bom mordomo. Agora, a missão é transbordar. Lembre-se de quem você era e estenda a mão. • Compartilhe uma dica financeira com um amigo que está com dificuldade. • Continue com seu orçamento, a disciplina não tira férias. • Separe uma pequena parte para abençoar alguém ou uma causa, com alegria.",
    },
    saude: {
      low: "Seu corpo está pedindo socorro. A ansiedade acelera, as noites são mal dormidas e a energia se vai. O cansaço físico e mental é real. Deus nos convida ao descanso. 'Vinde a mim, todos os que estais cansados'. • Ao acordar, antes de pegar o celular, apenas respire fundo 5 vezes. • Beba um copo de água gelada e sinta seu corpo despertar. • Faça uma caminhada de 10 minutos no fim do dia, olhando para o céu.",
      medium: "Você até tenta se cuidar, mas a correria atropela as boas intenções. Uma semana vai, na outra para. Não se culpe, apenas recomece com graça. Cada passo conta. • Faça uma pausa de 5 minutos no meio do dia, longe de qualquer tela. Apenas olhe pela janela. • Escolha um dia da semana para preparar uma refeição mais saudável, com calma. • Alongue o pescoço e os ombros enquanto espera o café passar.",
      high: "Sua saúde é um reflexo de constância e cuidado, que maravilha! Agradeça a Deus por esse templo que é seu corpo. O segredo é a manutenção. • Mantenha a rotina, mas permita-se um descanso ou uma refeição livre sem culpa. • Experimente uma nova atividade física leve para não cair na monotonia. • Antes de dormir, agradeça a Deus pela força e saúde que Ele te deu hoje.",
    },
    emocional: {
      low: "O coração está aflito, não é? A ansiedade, a comparação com a vida dos outros nas redes sociais e a culpa por não estar mais perto de Deus pesam. O choro pode durar uma noite, mas a alegria vem pela manhã. • Escreva em um caderno o que está sentindo, sem filtros. Tire do peito. • Coloque um louvor que acalma sua alma e apenas ouça por 5 minutos. • Converse com alguém de confiança, diga em voz alta: 'Não estou bem'.",
      medium: "Você já percebe seus gatilhos e tenta impor limites, isso é maturidade! Mas o excesso de estímulos e a pressão do dia a dia ainda te desequilibram. Seja paciente com seu processo. • Quando sentir a ansiedade subir, pratique a respiração 4-7-8 (inspire por 4s, segure por 7s, expire por 8s). • Limite o tempo em redes sociais que te causam comparação. • Termine o dia listando 3 coisas que deram certo, por menores que sejam.",
      high: "Você tem buscado a serenidade e o equilíbrio, e os frutos são visíveis. Sua paz interior se torna um refúgio. 'Aquietai-vos e sabei que eu sou Deus'. • Quando alguém te ferir, pratique o perdão como um exercício de libertação para você mesmo. • Use sua estabilidade para ser um ouvinte seguro para alguém que precisa desabafar. • Continue nutrindo sua mente com leituras e conteúdos que edificam.",
    },
    relacionamentos: {
      low: "A correria e as preocupações financeiras estão esfriando os laços em casa. As conversas são curtas e o cansaço fala mais alto. O amor é paciente, é benigno. É hora de regar essa área. • Chegue em casa e guarde o celular por 15 minutos. Dê atenção total a quem estiver com você. • Faça uma pergunta aberta ao seu cônjuge ou familiar, como: 'Como foi seu dia de verdade?'. E ouça. • Façam uma oração juntos antes de dormir, mesmo que curta.",
      medium: "A conexão existe, mas a rotina muitas vezes a deixa no piloto automático. Há carinho, mas falta profundidade. É preciso intencionalidade para reacender a chama. • Marque um 'café sem celular' de 20 minutos com seu cônjuge ou um amigo próximo. • Envie uma mensagem inesperada de gratidão para alguém importante na sua vida. • Elogie uma atitude, em vez de apenas a aparência.",
      high: "Seus relacionamentos são uma fonte de força e alegria, que tesouro! Vocês construíram um ambiente de confiança e apoio. A manutenção é a chave. • Continuem criando rituais: o café da manhã de domingo, a ligação na quarta-feira. • Celebrem as vitórias um do outro como se fossem suas. • Estejam presentes nos momentos difíceis, mesmo que em silêncio. A presença cura.",
    },
    lazer: {
      low: "Descansar parece um luxo e, quando acontece, a culpa vem junto. A mente não desliga, sempre pensando no que 'deveria' estar fazendo. Até o descanso precisa de permissão. • Caminhe 10 minutos ao ar livre, prestando atenção nos sons e no vento. • Assista a um vídeo engraçado, permita-se rir sem motivo. • Coloque uma música que você amava na adolescência e apenas curta o momento.",
      medium: "Você consegue ter momentos de lazer, mas a mente às vezes continua ligada no trabalho ou nas preocupações. O descanso, para ser completo, precisa ser de corpo e alma. • Escolha um hobby que não tenha nenhuma meta de produtividade, apenas pelo prazer. • Deixe o celular no modo avião por uma hora durante seu tempo livre. • Leia um livro de ficção ou algo que te transporte para outra realidade.",
      high: "Você entendeu que o lazer é tão produtivo quanto o trabalho, pois ele restaura a alma. Seu equilíbrio inspira outros. • Continue protegendo seu tempo de descanso como um compromisso inadiável. • Experimente novos tipos de lazer para manter a criatividade fluindo. • Convide alguém que está sobrecarregado para compartilhar um momento de lazer com você.",
    },
    desenvolvimento: {
      low: "A vontade de crescer existe, mas a rotina de sobrevivência e a insegurança te paralisam. Parece que não há tempo ou energia. Deus capacita os escolhidos. Comece com o mínimo. • Assista a um vídeo no YouTube de 10 minutos sobre uma habilidade que você quer aprender. • Escreva uma única meta pequena para a sua semana. Ex: 'Ler 5 páginas de um livro'. • Converse com alguém que você admira e peça um conselho.",
      medium: "Você estuda, faz cursos, mas a falta de constância e as distrações digitais atrapalham. O conhecimento entra, mas não se fixa. É preciso criar um método. • Defina um 'bloco de estudo' de 25 minutos, sem interrupções. • Anote o principal aprendizado do seu dia em um caderno. • Tente ensinar a alguém o que você acabou de aprender; isso solidifica o conhecimento.",
      high: "Você é uma pessoa que busca o crescimento de forma consistente, glória a Deus por isso! O aprendizado é parte da sua identidade. O desafio é não se tornar arrogante. • Além de aprender, dedique tempo para aplicar o que sabe em projetos práticos. • Busque conhecimento em áreas totalmente diferentes da sua, por pura curiosidade. • Seja um mentor para alguém, compartilhe seu caminho com humildade.",
    },
    contribuicao: {
      low: "O coração quer ajudar, mas o cansaço e a falta de recursos parecem impedir. 'Mais bem-aventurado é dar do que receber'. Servir não se resume a dinheiro. • Ofereça um ouvido atento a alguém que precisa desabafar, por 10 minutos. • Envie uma palavra de ânimo para um amigo que está passando por lutas. • Faça uma oração genuína por alguém que você sabe que está precisando.",
      medium: "Você já serve e contribui, mas às vezes se sente sobrecarregado ou faz de forma automática. É preciso que o serviço seja leve, e não um fardo. • Escolha uma forma de servir e se concentre nela, em vez de tentar fazer tudo. • Lembre-se do 'porquê' você serve. Reconecte-se com a motivação inicial. • Aprenda a dizer 'não' quando não puder ajudar, para não se esgotar.",
      high: "Servir é uma alegria para você, e seu impacto é visível. Sua vida transborda e abençoa outros. Continue com esse coração de servo, pois é o que agrada a Deus. • Use sua influência para mobilizar outras pessoas a servirem também. • Celebre o serviço dos outros, reconhecendo e honrando quem também está na jornada. • Descanse. Para continuar servindo bem, você também precisa ser cuidado.",
    },
    espiritual: {
      low: "A vida está tão corrida que a Bíblia fica fechada e a oração vira um 'Deus me abençoe' apressado. A alma sente sede. Mas lembre-se, Ele não está longe, basta um passo. • Leia um único versículo ao acordar e medite nele por 2 minutos. • No ônibus ou no carro, coloque um louvor e converse com Deus como se fala com um amigo. • Antes de dormir, agradeça por três coisas específicas do seu dia.",
      medium: "Você busca a Deus, vai à igreja, mas sente que a conexão na semana é inconstante. A correria do mundo tenta apagar a chama. É preciso vigiar e orar. • Crie um 'altar' no seu dia: uma pausa de 10 minutos no mesmo horário para orar ou ler a Palavra. • Participe de um pequeno grupo ou célula para ter comunhão e ser fortalecido. • Substitua 15 minutos de redes sociais por um devocional.",
      high: "Seu relacionamento com Deus é o pilar da sua vida, que firmeza! Você ouve a voz d'Ele e busca obedecer. A intimidade é seu maior tesouro. • Não se acomode. Pergunte a Deus: 'Qual o próximo passo de fé que o Senhor quer que eu dê?'. • Use sua intimidade com Deus para interceder por aqueles que estão distantes. • Compartilhe seu testemunho com simplicidade e amor, para que outros também sintam sede de Deus.",
    },
    social: {
      low: "A solidão tem batido à porta, mesmo rodeado de gente no mundo digital. As conversas são superficiais e falta aquele abraço que conforta. 'Melhor é serem dois do que um'. • Mande uma mensagem para um amigo que você não vê há tempos e proponha um café. • Participe de uma atividade na sua igreja ou comunidade local. • Dê um 'bom dia' olhando nos olhos do porteiro, do motorista, do colega.",
      medium: "Você tem amigos e participa de eventos, mas as conexões parecem não passar da superfície. Falta vulnerabilidade e tempo de qualidade. • Organize um encontro em casa, com poucos amigos, para uma conversa mais profunda. • Desligue o celular quando estiver com amigos. Esteja 100% presente. • Demonstre apoio nos momentos difíceis, não apenas nas festas.",
      high: "Você é um conector de pessoas! Sua rede de amigos é forte e você sabe cultivar relacionamentos saudáveis. Você é um ponto de apoio para muitos. • Use sua rede para ajudar outras pessoas, conectando quem precisa de ajuda com quem pode ajudar. • Organize eventos que promovam a comunhão e a amizade genuína. • Lembre-se de também ser vulnerável e pedir ajuda quando precisar. Amigos são para isso.",
    },
  };

  /**
   * Gera o texto de feedback para uma área com base na pontuação.
   * @param {string} areaKey - A chave da área (ex: 'carreira').
   * @param {number} score - A pontuação de 0 a 10.
   * @returns {string} O texto de feedback correspondente.
   */
  const generateAreaFeedback = (areaKey, score) => {
    const insights = rodaVidaInsights[areaKey];
    if (!insights) return 'Feedback para esta área não encontrado.';

    const numericScore = Number(score) || 0;
    if (numericScore <= 3) return insights.low;
    if (numericScore <= 7) return insights.medium;
    return insights.high;
  };

  /**
   * Renderiza os cards de feedback dinâmico para cada área da vida.
   * @param {object} resultData - Os dados consolidados da avaliação.
   */
  const renderFeedbackCards = (resultData) => {
    const feedbackContainer = document.querySelector('#feedback-cards-section .feedback-grid');
    if (!feedbackContainer) {
      console.error('Container de feedback (.feedback-grid) não encontrado.');
      return;
    }

    feedbackContainer.innerHTML = ''; // Limpa conteúdo anterior

    areaOrder.forEach(({ key, label }) => {
      const score = resultData.scores[key];
      const feedbackText = generateAreaFeedback(key, score);

      let scoreClass = 'score-medium';
      // Nova regra de cores: <= 5 é baixo, >= 8 é alto.
      if (score <= 5) {
        scoreClass = 'score-low';
      } else if (score >= 8) {
        scoreClass = 'score-high';
      }

      const card = document.createElement('article');
      card.className = `feedback-card ${scoreClass}`;
      card.innerHTML = `
        <div class="card-title-row">
          <span class="card-icon">${areaIcons[key] || '⭐'}</span>
          <h3>${label}</h3>
        </div>
        <span class="score-badge">Nota ${score} de 10</span>
        <p>${feedbackText.replace(/•/g, '<br>•')}</p>
      `;

      feedbackContainer.appendChild(card);
    });
  };

  /**
   * Formata o texto para o compartilhamento no WhatsApp.
   * @param {object} resultData - Os dados consolidados da avaliação.
   * @returns {string} O texto formatado para a URL do WhatsApp.
   */
  const generateWhatsAppMessage = (resultData) => {
    const { strongest, weakest } = resultData;
    const getAreaLabel = (key) => areaOrder.find((area) => area.key === key)?.label || key;

    const message = `*Resultado da minha Roda da Vida 10X* 🚀\n\nAcabei de fazer minha avaliação e descobri pontos importantes para meu desenvolvimento!\n\n*Meu ponto forte atual é:* ${getAreaLabel(strongest.key)} (${strongest.score}/10)\n*Área que precisa de mais atenção:* ${getAreaLabel(weakest.key)} (${weakest.score}/10)\n\nQuer fazer a sua também? Acesse o link e tenha mais clareza sobre sua vida!`;

    return encodeURIComponent(message);
  };

  /**
   * Popula o cabeçalho da página com as informações do usuário.
   * @param {object} user - O objeto de perfil do usuário.
   */
  const populateHeader = (user) => {
    document.getElementById('user-name').textContent = user.name || 'N/A';
    document.getElementById('user-email').textContent = user.email || 'N/A';
    document.getElementById('user-city').textContent = user.city || 'N/A';
    document.getElementById('report-date').textContent =
      new Date().toLocaleDateString('pt-BR');
  };

  /**
   * Normaliza as pontuações, lidando com chaves de armazenamento antigas e novas.
   * @param {object} storedScores - As pontuações brutas do localStorage.
   * @returns {object} Um objeto com pontuações normalizadas para cada área.
   */
  const getNormalizedScores = (storedScores) => {
    const scores = {};
    areaOrder.forEach(({ key }) => {
      const possibleKeys = storageKeysPerArea[key] || [key];
      const scoreValue = possibleKeys.reduce(
        (acc, k) => acc ?? storedScores[k],
        undefined
      );
      scores[key] = Number(scoreValue) || 0;
    });
    return scores;
  };

  /**
   * Encontra as áreas com a maior e a menor pontuação.
   * @param {object} scores - O objeto de pontuações normalizadas.
   * @returns {{strongest: object, weakest: object}} As áreas mais forte e mais fraca.
   */
  const findExtremeAreas = (scores) => {
    let strongest = { key: '', score: -1 };
    let weakest = { key: '', score: 11 };

    for (const [key, score] of Object.entries(scores)) {
      if (score > strongest.score) {
        strongest = { key, score };
      }
      if (score < weakest.score) {
        weakest = { key, score };
      }
    }
    return { strongest, weakest };
  };

  /**
   * Popula os cards de "Ponto Forte" e "Ponto Crítico".
   * @param {object} strongest - A área mais forte.
   * @param {object} weakest - A área mais fraca.
   */
  const populateAnalysisCards = (strongest, weakest) => {
    const strongCard = document.getElementById('strong-area-card');
    const weakCard = document.getElementById('weak-area-card');

    const getAreaLabel = (key) =>
      areaOrder.find((area) => area.key === key)?.label || key;

    if (strongCard) {
      strongCard.innerHTML = `
        <h3 class="analysis-card__title">Ponto Forte</h3>
        <p>Sua área de maior satisfação atual.</p>
        <span class="analysis-card__area">${getAreaLabel(strongest.key)} (${
        strongest.score
      })</span>
      `;
    }

    if (weakCard) {
      weakCard.innerHTML = `
        <h3 class="analysis-card__title">Ponto Crítico</h3>
        <p>A área que mais precisa de atenção imediata.</p>
        <span class="analysis-card__area">${getAreaLabel(weakest.key)} (${
        weakest.score
      })</span>
      `;
    }
  };

  /**
   * Renderiza o gráfico de radar com as pontuações da avaliação.
   * @param {object} resultData - Os dados consolidados da avaliação.
   */
  const renderRadarChart = (resultData) => {
    const ctx = document.getElementById('lifewheel-chart')?.getContext('2d');
    if (!ctx) {
      console.error('Elemento canvas #lifewheel-chart não encontrado.');
      return;
    }

    const labels = areaOrder.map(area => area.label);
    const data = areaOrder.map(area => resultData.scores[area.key]);

    if (radarChart) {
      radarChart.destroy();
    }

    radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Nível de Satisfação',
          data: data,
          backgroundColor: 'rgba(0, 174, 239, 0.3)',
          borderColor: 'rgba(0, 174, 239, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(0, 174, 239, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(0, 174, 239, 1)',
        }, ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            min: 0,
            max: 10,
            ticks: { stepSize: 2 },
            // Destaca os nomes das áreas no gráfico
            pointLabels: {
              font: {
                size: 14,
                weight: 'bold',
              },
              color: '#2d3748', // Cor --gray-800
            },
          },
        },
      },
    });
  };

  /**
   * Gera um relatório em PDF a partir do conteúdo principal da página.
   */
  const generatePDFReport = () => {
    const reportElement = document.getElementById('pdf-report');
    const downloadButton = document.getElementById('btn-download-pdf');
    const spinnerOverlay = document.getElementById('pdf-spinner-overlay');

    if (!reportElement) {
      console.error('Elemento principal para gerar o PDF não foi encontrado.');
      return;
    }

    downloadButton.textContent = 'Gerando PDF...';
    if (spinnerOverlay) spinnerOverlay.style.display = 'flex';
    downloadButton.disabled = true;

    html2canvas(reportElement, {
      scale: 2, // Melhora a resolução da imagem
      useCORS: true,
      logging: false,
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      const height = pdfWidth / ratio;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, height);
      pdf.save(`Relatorio-Roda-da-Vida-10X.pdf`);

      downloadButton.textContent = 'Gerar Relatório em PDF';
      downloadButton.disabled = false;
      if (spinnerOverlay) spinnerOverlay.style.display = 'none';
    }).catch(err => {
      console.error("Erro ao gerar PDF:", err);
      downloadButton.textContent = 'Erro ao gerar PDF';
      if (spinnerOverlay) spinnerOverlay.style.display = 'none';
      setTimeout(() => { downloadButton.textContent = 'Gerar Relatório em PDF'; downloadButton.disabled = false; }, 3000);
    });
  };

  /**
   * Função principal para inicializar a página de resultados.
   */
  const initializeResultPage = () => {
    const userProfile = getStoredUserProfile();
    const assessmentData = getStoredAssessment();

    if (!userProfile || !assessmentData) {
      alert(
        'Dados da avaliação não encontrados. Por favor, preencha a avaliação primeiro.'
      );
      window.location.href = 'index.html';
      return;
    }

    populateHeader(userProfile);

    const scores = getNormalizedScores(assessmentData);
    const { strongest, weakest } = findExtremeAreas(scores);

    populateAnalysisCards(strongest, weakest);

    // Objeto consolidado para ser usado por outras funções (gráfico, feedbacks, etc.)
    const resultData = {
      user: userProfile,
      scores,
      strongest,
      weakest,
    };

    // Exibe os dados no console para fins de depuração.
    console.log('Dados da Avaliação Processados:', resultData);

    // 1. Renderiza o gráfico de radar
    renderRadarChart(resultData);

    // 2. Renderiza os cards de feedback
    renderFeedbackCards(resultData);

    // 3. Configura os botões de ação
    const btnDownload = document.getElementById('btn-download-pdf');
    const btnShare = document.getElementById('btn-share-whatsapp');

    if (btnDownload) {
      btnDownload.addEventListener('click', generatePDFReport);
    }

    if (btnShare) {
      const message = generateWhatsAppMessage(resultData);
      btnShare.href = `https://wa.me/?text=${message}`;
    }
  };

  // Inicia a lógica da página.
  initializeResultPage();
});
