document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');
    const historyButton = document.getElementById('history-button');
    const newChatButton = document.getElementById('new-chat-button');
    const topicWebdevButton = document.getElementById('topic-webdev-button');
    const topicAnimeButton = document.getElementById('topic-anime-button');
    const historyModal = document.getElementById('history-modal');
    const historyDisplay = document.getElementById('history-display');
    const closeHistoryBtn = document.getElementById('close-history-btn');
    const menuToggleButton = document.getElementById('menu-toggle-button');
    const sidebar = document.getElementById('sidebar');

    // --- Conversation Flow Data ---
    const conversationNodes = {
        'start': {
            message: 'Olá! Bem-vindo(a) ao nosso serviço de atendimento. Como posso ajudar hoje?',
            choices: [
                { text: 'Quero saber sobre produtos.', nextNodeId: 'products_info' },
                { text: 'Preciso de suporte técnico.', nextNodeId: 'tech_support' },
                { text: 'Gostaria de falar com um atendente.', nextNodeId: 'human_agent' }
            ]
        },
        'products_info': {
            message: 'Temos uma vasta gama de produtos. Em qual categoria você está interessado(a)?',
            choices: [
                { text: 'Eletrônicos', nextNodeId: 'electronics_category' },
                { text: 'Roupas', nextNodeId: 'clothes_category' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ]
        },
        'electronics_category': {
            message: 'Nossos eletrônicos incluem smartphones, laptops e acessórios. Qual deles te interessa mais?',
            choices: [
                { text: 'Smartphones', nextNodeId: 'smartphones_details' },
                { text: 'Laptops', nextNodeId: 'laptops_details' },
                { text: 'Ver todos os eletrônicos', nextNodeId: 'all_electronics' },
                { text: 'Voltar às categorias', nextNodeId: 'products_info' }
            ]
        },
        'smartphones_details': {
            message: 'Nossos smartphones são de última geração, com câmeras incríveis e baterias duradouras. Deseja ver modelos específicos?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'specific_models' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' },
                { text: 'Voltar aos eletrônicos', nextNodeId: 'electronics_category' }
            ]
        },
        'laptops_details': {
            message: 'Oferecemos laptops para trabalho, estudo e jogos. Qual o seu propósito principal?',
            choices: [
                { text: 'Trabalho/Estudo', nextNodeId: 'laptops_work_study' },
                { text: 'Jogos', nextNodeId: 'laptops_gaming' },
                { text: 'Voltar aos eletrônicos', nextNodeId: 'electronics_category' }
            ]
        },
        'all_electronics': {
            message: 'Você pode navegar por todos os nossos eletrônicos em nosso site. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'laptops_work_study': {
            message: 'Temos modelos leves e potentes, ideais para produtividade. Precisa de recomendações de software?',
            choices: [
                { text: 'Sim', nextNodeId: 'software_recommendations' },
                { text: 'Não', nextNodeId: 'end_conversation' },
                { text: 'Voltar aos laptops', nextNodeId: 'laptops_details' }
            ]
        },
        'laptops_gaming': {
            message: 'Nossos laptops gamers oferecem alto desempenho e gráficos imersivos. Qual o tipo de jogo que você mais joga?',
            choices: [
                { text: 'FPS', nextNodeId: 'gaming_fps' },
                { text: 'RPG', nextNodeId: 'gaming_rpg' },
                { text: 'Voltar aos laptops', nextNodeId: 'laptops_details' }
            ]
        },
        'software_recommendations': {
            message: 'Para trabalho e estudo, recomendamos pacotes de produtividade e ferramentas de colaboração. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'gaming_fps': {
            message: 'Para FPS, laptops com altas taxas de atualização de tela e GPUs potentes são ideais. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'gaming_rpg': {
            message: 'Para RPGs, laptops com processadores robustos e bastante RAM são ótimos para mundos abertos. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'clothes_category': {
            message: 'Nossa seção de roupas inclui moda masculina, feminina e infantil. Qual te interessa?',
            choices: [
                { text: 'Moda Masculina', nextNodeId: 'mens_fashion' },
                { text: 'Moda Feminina', nextNodeId: 'womens_fashion' },
                { text: 'Moda Infantil', nextNodeId: 'kids_fashion' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ]
        },
        'mens_fashion': {
            message: 'Temos uma coleção elegante de roupas masculinas para todas as ocasiões. Deseja ver as últimas tendências?',
            choices: [
                { text: 'Sim!', nextNodeId: 'latest_mens_trends' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' },
                { text: 'Voltar às categorias de roupa', nextNodeId: 'clothes_category' }
            ]
        },
        'womens_fashion': {
            message: 'Nossa moda feminina é moderna e diversificada, perfeita para qualquer estilo. Precisa de ajuda com tamanhos?',
            choices: [
                { text: 'Sim, tabela de tamanhos.', nextNodeId: 'size_chart' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' },
                { text: 'Voltar às categorias de roupa', nextNodeId: 'clothes_category' }
            ]
        },
        'kids_fashion': {
            message: 'Roupas infantis confortáveis e divertidas para todas as idades! Alguma idade específica em mente?',
            choices: [
                { text: '0-2 anos', nextNodeId: 'kids_0_2' },
                { text: '3-8 anos', nextNodeId: 'kids_3_8' },
                { text: 'Voltar às categorias de roupa', nextNodeId: 'clothes_category' }
            ]
        },
        'latest_mens_trends': {
            message: 'As últimas tendências masculinas incluem cores neutras e cortes modernos. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'size_chart': {
            message: 'Nossa tabela de tamanhos detalhada está disponível em nosso site. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'kids_0_2': {
            message: 'Roupas para bebês e crianças pequenas, com foco em conforto e segurança. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'kids_3_8': {
            message: 'Moda infantil para crianças maiores, com designs divertidos e duráveis. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'tech_support': {
            message: 'Para qual produto você precisa de suporte técnico?',
            choices: [
                { text: 'Smartphone', nextNodeId: 'support_smartphone' },
                { text: 'Laptop', nextNodeId: 'support_laptop' },
                { text: 'Outro produto', nextNodeId: 'support_other' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ]
        },
        'support_smartphone': {
            message: 'Por favor, descreva o problema com seu smartphone. Podemos tentar resolver ou agendar um técnico.',
            choices: [
                { text: 'Não liga', nextNodeId: 'issue_power' },
                { text: 'Tela quebrada', nextNodeId: 'issue_screen' },
                { text: 'Outro problema', nextNodeId: 'issue_generic_support' },
                { text: 'Voltar ao suporte técnico', nextNodeId: 'tech_support' }
            ]
        },
        'support_laptop': {
            message: 'Qual o problema com seu laptop? Lentidão, bateria, software?',
            choices: [
                { text: 'Lentidão', nextNodeId: 'issue_slow' },
                { text: 'Bateria', nextNodeId: 'issue_battery' },
                { text: 'Software', nextNodeId: 'issue_software' },
                { text: 'Voltar ao suporte técnico', nextNodeId: 'tech_support' }
            ]
        },
        'support_other': {
            message: 'Para outros produtos, por favor, visite nossa página de FAQs ou entre em contato com nosso suporte especializado.',
            choices: [
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'issue_power': {
            message: 'Para problemas de energia, tente carregar o aparelho por 30 minutos. Se não funcionar, agende um reparo.',
            choices: [
                { text: 'Agendar reparo', nextNodeId: 'schedule_repair' },
                { text: 'Voltar ao suporte de smartphone', nextNodeId: 'support_smartphone' }
            ]
        },
        'issue_screen': {
            message: 'Uma tela quebrada geralmente requer substituição. Podemos fornecer um orçamento.',
            choices: [
                { text: 'Obter orçamento', nextNodeId: 'get_quote' },
                { text: 'Voltar ao suporte de smartphone', nextNodeId: 'support_smartphone' }
            ]
        },
        'issue_generic_support': {
            message: 'Para outros problemas, por favor, reinicie o dispositivo e entre em contato novamente se o problema persistir.',
            choices: [
                { text: 'Voltar ao suporte de smartphone', nextNodeId: 'support_smartphone' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'issue_slow': {
            message: 'Lentidão pode ser resolvida com limpeza de disco e otimização de software. Posso te guiar pelos passos?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'optimization_steps' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' },
                { text: 'Voltar ao suporte de laptop', nextNodeId: 'support_laptop' }
            ]
        },
        'issue_battery': {
            message: 'Problemas de bateria podem ser ajustados nas configurações de energia ou podem exigir uma substituição.',
            choices: [
                { text: 'Ver dicas de bateria', nextNodeId: 'battery_tips' },
                { text: 'Agendar substituição', nextNodeId: 'schedule_replacement' },
                { text: 'Voltar ao suporte de laptop', nextNodeId: 'support_laptop' }
            ]
        },
        'issue_software': {
            message: 'Problemas de software podem ser complexos. Você já tentou reinstalar o programa problemático?',
            choices: [
                { text: 'Sim, já tentei.', nextNodeId: 'software_advanced' },
                { text: 'Não, vou tentar.', nextNodeId: 'end_conversation' },
                { text: 'Voltar ao suporte de laptop', nextNodeId: 'support_laptop' }
            ]
        },
        'optimization_steps': {
            message: 'Para otimização, comece desinstalando programas não usados e limpando arquivos temporários. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'battery_tips': {
            message: 'Dicas de bateria: reduza o brilho da tela, desative o Wi-Fi/Bluetooth quando não estiver em uso. Posso ajudar com mais alguma coisa?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'schedule_repair': {
            message: 'Um técnico entrará em contato em breve para agendar seu reparo. Agradecemos a sua paciência.',
            choices: [
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'get_quote': {
            message: 'Um orçamento para a substituição da tela será enviado para o seu e-mail cadastrado. Obrigado!',
            choices: [
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'schedule_replacement': {
            message: 'Agendamos a substituição da sua bateria. Você receberá um e-mail de confirmação.',
            choices: [
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'software_advanced': {
            message: 'Para problemas de software mais avançados, recomendamos uma restauração do sistema ou contato com nosso suporte de nível 2.',
            choices: [
                { text: 'Falar com suporte nível 2', nextNodeId: 'human_agent' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ]
        },
        'human_agent': {
            message: 'Entendido! Estou transferindo você para um atendente humano. Por favor, aguarde um momento.',
            choices: [
                { text: 'Ok, aguardar.', nextNodeId: 'end_conversation' }
            ]
        },
        'end_conversation': {
            message: 'Foi um prazer ajudar! Tenha um ótimo dia. Se precisar de mais alguma coisa, sinta-se à vontade para iniciar uma nova conversa.',
            choices: [
                { text: 'Iniciar nova conversa', nextNodeId: 'start' }
            ]
        },
        'webdev_start': {
            message: 'Ótimo! Vamos falar sobre programação web. No que você está interessado(a)?',
            choices: [
                { text: 'HTML e CSS', nextNodeId: 'webdev_html_css' },
                { text: 'JavaScript', nextNodeId: 'webdev_javascript' },
                { text: 'Frameworks (React, Vue, etc.)', nextNodeId: 'webdev_frameworks' },
                { text: 'Voltar ao menu principal', nextNodeId: 'start' }
            ]
        },
        'webdev_html_css': {
            message: 'HTML e CSS são a base da web! HTML estrutura o conteúdo, enquanto CSS cuida do estilo. Quer saber sobre algum tópico específico, como flexbox ou semântica?',
            choices: [
                { text: 'Flexbox no CSS', nextNodeId: 'webdev_flexbox' },
                { text: 'HTML Semântico', nextNodeId: 'webdev_semantic' },
                { text: 'Voltar ao início da programação web', nextNodeId: 'webdev_start' }
            ]
        },
        'webdev_javascript': {
            message: 'JavaScript adiciona interatividade às páginas web. Você gostaria de aprender sobre eventos, DOM ou talvez sobre async/await?',
            choices: [
                { text: 'Eventos', nextNodeId: 'webdev_events' },
                { text: 'DOM', nextNodeId: 'webdev_dom' },
                { text: 'Async/Await', nextNodeId: 'webdev_async' },
                { text: 'Voltar ao início da programação web', nextNodeId: 'webdev_start' }
            ]
        },
        'webdev_frameworks': {
            message: 'Frameworks como React e Vue facilitam o desenvolvimento de aplicações web. Qual framework te interessa mais?',
            choices: [
                { text: 'React', nextNodeId: 'webdev_react' },
                { text: 'Vue', nextNodeId: 'webdev_vue' },
                { text: 'Voltar ao início da programação web', nextNodeId: 'webdev_start' }
            ]
        },
        'webdev_flexbox': {
            message: 'Flexbox é ótimo para layouts responsivos! Quer aprender sobre propriedades como justify-content ou align-items?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'webdev_semantic': {
            message: 'HTML semântico melhora a acessibilidade e SEO. Tags como <article> e <section> são exemplos. Quer mais detalhes?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'webdev_events': {
            message: 'Eventos em JavaScript, como cliques ou toques, são fundamentais. Quer exemplos de como usá-los?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'webdev_dom': {
            message: 'O DOM permite manipular a estrutura da página. Quer saber sobre métodos como querySelector ou addEventListener?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'webdev_async': {
            message: 'Async/await torna o código assíncrono mais legível. Quer exemplos de chamadas a APIs com async/await?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'webdev_react': {
            message: 'React é um framework poderoso para interfaces dinâmicas. Quer discutir componentes, estados ou hooks?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'webdev_vue': {
            message: 'Vue é leve e fácil de aprender. Quer saber sobre diretivas ou o sistema de componentes?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'webdev_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_start': {
            message: 'Legal, vamos falar sobre anime! Qual é o seu favorito ou quer discutir algum gênero específico?',
            choices: [
                { text: 'Shingeki no Kyojin', nextNodeId: 'anime_snk' },
                { text: 'Death Note', nextNodeId: 'anime_deathnote' },
                { text: 'Naruto', nextNodeId: 'anime_naruto' },
                { text: 'Voltar ao menu principal', nextNodeId: 'start' }
            ]
        },
        'anime_snk': {
            message: 'Shingeki no Kyojin é épico com suas batalhas de titãs! Quer falar sobre a história, personagens ou talvez as temporadas?',
            choices: [
                { text: 'História', nextNodeId: 'anime_snk_story' },
                { text: 'Personagens', nextNodeId: 'anime_snk_characters' },
                { text: 'Temporadas', nextNodeId: 'anime_snk_seasons' },
                { text: 'Voltar ao início do anime', nextNodeId: 'anime_start' }
            ]
        },
        'anime_deathnote': {
            message: 'Death Note é um thriller psicológico incrível! Interessado(a) em discutir o enredo, os personagens principais ou o impacto cultural?',
            choices: [
                { text: 'Enredo', nextNodeId: 'anime_deathnote_story' },
                { text: 'Personagens', nextNodeId: 'anime_deathnote_characters' },
                { text: 'Impacto cultural', nextNodeId: 'anime_deathnote_impact' },
                { text: 'Voltar ao início do anime', nextNodeId: 'anime_start' }
            ]
        },
        'anime_naruto': {
            message: 'Naruto é uma jornada cheia de emoção e ninjas! Quer falar sobre o enredo, os clãs ou as lutas mais memoráveis?',
            choices: [
                { text: 'Enredo', nextNodeId: 'anime_naruto_story' },
                { text: 'Clãs', nextNodeId: 'anime_naruto_clans' },
                { text: 'Lutas memoráveis', nextNodeId: 'anime_naruto_fights' },
                { text: 'Voltar ao início do anime', nextNodeId: 'anime_start' }
            ]
        },
        'anime_snk_story': {
            message: 'A história de Shingeki no Kyojin gira em torno de Eren e a luta contra titãs. Qual arco narrativo você acha mais interessante?',
            choices: [
                { text: 'Queda de Shiganshina', nextNodeId: 'anime_snk_shiganshina' },
                { text: 'Guerra por Paradis', nextNodeId: 'anime_snk_paradis' },
                { text: 'Voltar a Shingeki no Kyojin', nextNodeId: 'anime_snk' }
            ]
        },
        'anime_snk_characters': {
            message: 'Personagens como Eren, Mikasa e Levi são icônicos. Qual é o seu favorito e por quê?',
            choices: [
                { text: 'Eren', nextNodeId: 'anime_snk_eren' },
                { text: 'Mikasa', nextNodeId: 'anime_snk_mikasa' },
                { text: 'Levi', nextNodeId: 'anime_snk_levi' },
                { text: 'Voltar a Shingeki no Kyojin', nextNodeId: 'anime_snk' }
            ]
        },
        'anime_snk_seasons': {
            message: 'Shingeki no Kyojin tem temporadas incríveis. Qual temporada ou episódio você acha mais marcante?',
            choices: [
                { text: 'Temporada 1', nextNodeId: 'anime_snk_season1' },
                { text: 'Temporada 4', nextNodeId: 'anime_snk_season4' },
                { text: 'Voltar a Shingeki no Kyojin', nextNodeId: 'anime_snk' }
            ]
        },
        'anime_snk_shiganshina': {
            message: 'A Queda de Shiganshina é um arco emocionante que define o tom da série. Quer discutir mais sobre ele ou outro tema?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_snk_paradis': {
            message: 'A Guerra por Paradis é cheia de reviravoltas. O que achou do final? Quer discutir mais?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_snk_eren': {
            message: 'Eren é um personagem complexo, cheio de mudanças. O que acha da evolução dele? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_snk_mikasa': {
            message: 'Mikasa é leal e incrivelmente forte. O que acha do papel dela na história? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_snk_levi': {
            message: 'Levi é o favorito de muitos por sua habilidade e personalidade. Qual sua cena favorita dele? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_snk_season1': {
            message: 'A Temporada 1 apresentou o mundo dos titãs de forma épica. Qual foi seu momento favorito? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_snk_season4': {
            message: 'A Temporada 4 trouxe um final intenso. O que achou do desfecho? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_deathnote_story': {
            message: 'O enredo de Death Note é um jogo de gato e rato entre Light e L. Qual parte da história te marcou mais?',
            choices: [
                { text: 'O plano de Light', nextNodeId: 'anime_deathnote_light_plan' },
                { text: 'O confronto com L', nextNodeId: 'anime_deathnote_l' },
                { text: 'Voltar a Death Note', nextNodeId: 'anime_deathnote' }
            ]
        },
        'anime_deathnote_characters': {
            message: 'Light, L e Ryuk são personagens memoráveis. Qual é o seu favorito? Quer discutir mais?',
            choices: [
                { text: 'Light', nextNodeId: 'anime_deathnote_light' },
                { text: 'L', nextNodeId: 'anime_deathnote_l_char' },
                { text: 'Ryuk', nextNodeId: 'anime_deathnote_ryuk' },
                { text: 'Voltar a Death Note', nextNodeId: 'anime_deathnote' }
            ]
        },
        'anime_deathnote_impact': {
            message: 'Death Note influenciou muitos animes e até cultura pop. O que acha desse impacto? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_deathnote_light_plan': {
            message: 'O plano de Light para usar o Death Note é brilhante e controverso. O que acha das escolhas dele? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_deathnote_l': {
            message: 'O confronto entre Light e L é cheio de tensão. Qual momento foi o mais marcante para você? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_deathnote_light': {
            message: 'Light Yagami é um anti-herói fascinante. O que acha da moralidade dele? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_deathnote_l_char': {
            message: 'L é um detetive genial com manias únicas. Qual cena dele te impressionou mais? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_deathnote_ryuk': {
            message: 'Ryuk traz um toque de humor sombrio à história. O que acha do papel dele? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_naruto_story': {
            message: 'Naruto conta a história de um jovem ninja buscando aceitação. Qual arco narrativo você prefere?',
            choices: [
                { text: 'Chunin Exams', nextNodeId: 'anime_naruto_chunin' },
                { text: 'Guerra Ninja', nextNodeId: 'anime_naruto_war' },
                { text: 'Voltar a Naruto', nextNodeId: 'anime_naruto' }
            ]
        },
        'anime_naruto_clans': {
            message: 'Clãs como Uchiha e Hyuga têm papéis importantes. Qual clã te interessa mais?',
            choices: [
                { text: 'Uchiha', nextNodeId: 'anime_naruto_uchiha' },
                { text: 'Hyuga', nextNodeId: 'anime_naruto_hyuga' },
                { text: 'Voltar a Naruto', nextNodeId: 'anime_naruto' }
            ]
        },
        'anime_naruto_fights': {
            message: 'As lutas em Naruto são épicas! Qual é a sua luta favorita? Naruto vs Sasuke, talvez? Mais alguma dúvida?',
            choices: [
                { text: 'Naruto vs Sasuke', nextNodeId: 'anime_naruto_vs_sasuke' },
                { text: 'Outra luta', nextNodeId: 'anime_naruto_other_fights' },
                { text: 'Voltar a Naruto', nextNodeId: 'anime_naruto' }
            ]
        },
        'anime_naruto_chunin': {
            message: 'Os Exames Chunin são cheios de ação e crescimento dos personagens. Qual luta desse arco é sua favorita? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_naruto_war': {
            message: 'A Grande Guerra Ninja é o clímax da série. O que achou do confronto final? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_naruto_uchiha': {
            message: 'O clã Uchiha é conhecido pelo Sharingan e sua história trágica. O que acha do Itachi ou Sasuke? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_naruto_hyuga': {
            message: 'O clã Hyuga tem o Byakugan e uma dinâmica familiar complexa. O que acha da Hinata ou Neji? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_naruto_vs_sasuke': {
            message: 'Naruto vs Sasuke é uma das lutas mais icônicas. Qual momento dessa luta te marcou? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        },
        'anime_naruto_other_fights': {
            message: 'Naruto tem tantas lutas incríveis, como Rock Lee vs Gaara. Qual é a sua favorita? Mais alguma dúvida?',
            choices: [
                { text: 'Sim, por favor!', nextNodeId: 'anime_start' },
                { text: 'Não, obrigado(a).', nextNodeId: 'end_conversation' }
            ]
        }
    };

    let currentNodeId = 'start';
    let messageHistory = [];
    let isSidebarVisible = false;

    // --- Helper Functions ---
    function showMessage(message) {
        messageText.textContent = message;
        messageBox.style.display = 'flex';
    }

    function hideMessage() {
        messageBox.style.display = 'none';
    }

    function addMessageToDisplay(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.textContent = text;
        conversationDisplay.appendChild(messageDiv);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
        messageHistory.push({ text, sender });
    }

    function displayNode(nodeId) {
        const node = conversationNodes[nodeId];
        if (!node) {
            addMessageToDisplay('Erro: Nó de conversa não encontrado.', 'bot');
            choicesArea.innerHTML = '';
            return;
        }

        addMessageToDisplay(node.message, 'bot');
        choicesArea.innerHTML = '';

        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.classList.add('choice-button');
            button.textContent = choice.text;
            button.addEventListener('click', () => handleChoice(choice.text, choice.nextNodeId));
            button.addEventListener('touchstart', (e) => {
                e.preventDefault();
                handleChoice(choice.text, choice.nextNodeId);
            }, { passive: false });
            choicesArea.appendChild(button);
        });
    }

    function handleChoice(choiceText, nextNodeId) {
        addMessageToDisplay(choiceText, 'user');
        currentNodeId = nextNodeId;
        displayNode(currentNodeId);
    }

    function restartConversation() {
        showMessage('Tem certeza que deseja reiniciar a conversa?');
        closeMessageBtn.onclick = () => {
            conversationDisplay.innerHTML = '';
            addMessageToDisplay('Bem-vindo(a) ao simulador de conversa!', 'bot');
            currentNodeId = 'start';
            displayNode(currentNodeId);
            hideMessage();
        };
    }

    function showHistory() {
        historyDisplay.innerHTML = '';
        if (messageHistory.length === 0) {
            historyDisplay.textContent = 'Nenhuma mensagem no histórico.';
        } else {
            messageHistory.forEach(({ text, sender }) => {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('message', `${sender}-message`);
                messageDiv.textContent = text;
                historyDisplay.appendChild(messageDiv);
            });
        }
        historyModal.style.display = 'flex';
    }

    function hideHistory() {
        historyModal.style.display = 'none';
    }

    function startNewChat() {
        showMessage('Deseja iniciar um novo chat? Isso limpará a conversa atual.');
        closeMessageBtn.onclick = () => {
            conversationDisplay.innerHTML = '';
            messageHistory = [];
            addMessageToDisplay('Bem-vindo(a) ao simulador de conversa!', 'bot');
            currentNodeId = 'start';
            displayNode(currentNodeId);
            hideMessage();
        };
    }

    function switchToWebDev() {
        conversationDisplay.innerHTML = '';
        addMessageToDisplay('Bem-vindo(a) à conversa sobre programação web!', 'bot');
        currentNodeId = 'webdev_start';
        displayNode(currentNodeId);
    }

    function switchToAnime() {
        conversationDisplay.innerHTML = '';
        addMessageToDisplay('Bem-vindo(a) à conversa sobre anime!', 'bot');
        currentNodeId = 'anime_start';
        displayNode(currentNodeId);
    }

    function toggleSidebar() {
        isSidebarVisible = !isSidebarVisible;
        sidebar.style.display = isSidebarVisible ? 'flex' : 'none';
        menuToggleButton.textContent = isSidebarVisible ? '✖ Fechar Menu' : '☰ Menu';
    }

    // --- Event Listeners ---
    restartButton.addEventListener('click', restartConversation);
    restartButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        restartConversation();
    }, { passive: false });

    closeMessageBtn.addEventListener('click', hideMessage);
    closeMessageBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        hideMessage();
    }, { passive: false });

    messageBox.addEventListener('click', (e) => {
        if (e.target === messageBox) {
            hideMessage();
        }
    });
    messageBox.addEventListener('touchstart', (e) => {
        if (e.target === messageBox) {
            hideMessage();
        }
    }, { passive: false });

    historyButton.addEventListener('click', showHistory);
    historyButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        showHistory();
    }, { passive: false });

    closeHistoryBtn.addEventListener('click', hideHistory);
    closeHistoryBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        hideHistory();
    }, { passive: false });

    historyModal.addEventListener('click', (e) => {
        if (e.target === historyModal) {
            hideHistory();
        }
    });
    historyModal.addEventListener('touchstart', (e) => {
        if (e.target === historyModal) {
            hideHistory();
        }
    }, { passive: false });

    newChatButton.addEventListener('click', startNewChat);
    newChatButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startNewChat();
    }, { passive: false });

    topicWebdevButton.addEventListener('click', switchToWebDev);
    topicWebdevButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        switchToWebDev();
    }, { passive: false });

    topicAnimeButton.addEventListener('click', switchToAnime);
    topicAnimeButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        switchToAnime();
    }, { passive: false });

    menuToggleButton.addEventListener('click', toggleSidebar);
    menuToggleButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        toggleSidebar();
    }, { passive: false });

    // --- Initialization ---
    sidebar.style.display = 'none';
    displayNode(currentNodeId);
});