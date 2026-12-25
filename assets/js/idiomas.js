/*
  Traduções do site. Cada linha: texto em português, inglês, francês.
  O português precisa estar igual ao que aparece na página (ou em dados.js).
  Texto sem tradução aqui continua em português. Títulos de trabalhos e nomes não são traduzidos.
*/
(function () {
  const TEXTOS = [
    // Títulos e descrições das páginas
    ['BioNano UFPE, biossensores e nanomateriais', 'BioNano UFPE, biosensors and nanomaterials', 'BioNano UFPE, biocapteurs et nanomatériaux'],
    ['Laboratório de Biodispositivos Nanoestruturados da UFPE: biossensores eletroquímicos para câncer, vírus, bactérias e parasitas.', 'Nanostructured Biodevices Laboratory at UFPE: electrochemical biosensors for cancer, viruses, bacteria and parasites.', 'Laboratoire de biodispositifs nanostructurés de l’UFPE : biocapteurs électrochimiques pour le cancer, les virus, les bactéries et les parasites.'],
    ['Equipe do BioNano UFPE', 'BioNano UFPE team', 'Équipe du BioNano UFPE'],
    ['Pessoas do BioNano com seus trabalhos e currículos Lattes.', 'BioNano members, their work and their Lattes CVs.', 'Les membres du BioNano, leurs travaux et leurs CV Lattes.'],
    ['Publicações do BioNano UFPE', 'BioNano UFPE publications', 'Publications du BioNano UFPE'],
    ['Artigos, teses, dissertações, TCCs e patentes do BioNano, com busca por alvo, autor e material.', 'BioNano articles, theses, dissertations, undergraduate theses and patents, searchable by target, author and material.', 'Articles, thèses, mémoires et brevets du BioNano, avec recherche par cible, auteur et matériau.'],

    // Menu e rodapé
    ['Pular para o conteúdo', 'Skip to content', 'Aller au contenu'],
    ['Publicações', 'Publications', 'Publications'], ['Artigos', 'Articles', 'Articles'], ['Periódicos internacionais, com DOI', 'International journals, with DOI', 'Revues internationales, avec DOI'],
    ['Teses', 'PhD theses', 'Thèses de doctorat'], ['Dissertações', 'Master’s dissertations', 'Mémoires de master'], ['Orientadas no laboratório', 'Supervised at the laboratory', 'Encadrés au laboratoire'],
    ['TCCs', 'Undergraduate theses', 'Mémoires de licence'], ['Trabalhos de conclusão de curso', 'Final undergraduate projects', 'Travaux de fin d’études'],
    ['Patentes', 'Patents', 'Brevets'], ['Dispositivos e processos do grupo', 'Devices and processes from the group', 'Dispositifs et procédés du groupe'],
    ['Todos os trabalhos', 'All works', 'Tous les travaux'], ['Busca por alvo, autor ou material', 'Search by target, author or material', 'Recherche par cible, auteur ou matériau'],
    ['Equipe', 'Team', 'Équipe'], ['Coordenação', 'Coordination', 'Coordination'], ['Docentes responsáveis', 'Faculty in charge', 'Enseignants responsables'],
    ['Doutorado', 'PhD', 'Doctorat'], ['Teses e currículos', 'Theses and CVs', 'Thèses et CV'], ['Mestrado', 'Master’s', 'Master'], ['Dissertações e currículos', 'Dissertations and CVs', 'Mémoires et CV'],
    ['Graduação', 'Undergraduate', 'Licence'], ['Colaboração', 'Collaboration', 'Collaboration'], ['Coorientação e coautoria', 'Co-supervision and co-authorship', 'Co-encadrement et co-publication'],
    ['Toda a equipe', 'Full team', 'Toute l’équipe'], ['Trabalhos e currículos', 'Works and CVs', 'Travaux et CV'],
    ['Notícias', 'News', 'Actualités'], ['Apoio', 'Support', 'Soutien'], ['Contato', 'Contact', 'Contact'], ['Fechar', 'Close', 'Fermer'],
    ['Páginas', 'Pages', 'Pages'], ['Início', 'Home', 'Accueil'], ['Trabalhos', 'Works', 'Travaux'], ['Ver no mapa', 'View on map', 'Voir sur la carte'],
    ['Laboratório de Biodispositivos Nanoestruturados', 'Nanostructured Biodevices Laboratory', 'Laboratoire de biodispositifs nanostructurés'],
    ['Departamento de Bioquímica, UFPE', 'Department of Biochemistry, UFPE', 'Département de biochimie, UFPE'], ['50670-901 Recife, PE', '50670-901 Recife, PE, Brazil', '50670-901 Recife, PE, Brésil'],
    ['Profa. Dra. Maria Danielly Lima de Oliveira, coordenadora', 'Prof. Maria Danielly Lima de Oliveira, PhD, coordinator', 'Pr Maria Danielly Lima de Oliveira, coordinatrice'],
    ['Prof. Dr. César Augusto Souza de Andrade, vice-coordenador', 'Prof. César Augusto Souza de Andrade, PhD, deputy coordinator', 'Pr César Augusto Souza de Andrade, coordinateur adjoint'],
    ['© 2026 BioNano, UFPE. Todos os direitos reservados.', '© 2026 BioNano, UFPE. All rights reserved.', '© 2026 BioNano, UFPE. Tous droits réservés.'],
    ['Artigos: Europe PMC. Teses, TCCs, patentes e Lattes: Repositório da UFPE.', 'Articles: Europe PMC. Theses, patents and Lattes CVs: UFPE Repository.', 'Articles : Europe PMC. Thèses, mémoires, brevets et CV Lattes : dépôt de l’UFPE.'],
    ['Voltar ao topo', 'Back to top', 'Retour en haut'], ['Principal', 'Main', 'Principal'], ['Escolher idioma', 'Choose language', 'Choisir la langue'], ['Redes sociais', 'Social media', 'Réseaux sociaux'],

    // Página inicial
    ['Laboratório de Biodispositivos Nanoestruturados, UFPE', 'Nanostructured Biodevices Laboratory, UFPE', 'Laboratoire de biodispositifs nanostructurés, UFPE'],
    ['Biossensores para a detecção de doenças', 'Biosensors for disease detection', 'Biocapteurs pour la détection de maladies'],
    ['O BioNano', 'About BioNano', 'Le BioNano'],
    ['O BioNano é um grupo de pesquisa do Departamento de Bioquímica da Universidade Federal de Pernambuco, no Recife, dedicado a biossensores e nanomateriais.', 'BioNano is a research group at the Department of Biochemistry of the Federal University of Pernambuco, in Recife, Brazil, dedicated to biosensors and nanomaterials.', 'Le BioNano est un groupe de recherche du département de biochimie de l’Université fédérale de Pernambuco, à Recife, au Brésil, consacré aux biocapteurs et aux nanomatériaux.'],
    ['O laboratório desenvolve sensores eletroquímicos que combinam filmes condutores, nanomateriais e elementos biológicos, como lectinas, sondas de DNA e peptídeos. Juntos, eles reconhecem oncogenes, vírus, bactérias e parasitas e convertem esse reconhecimento em sinal elétrico.', 'The laboratory develops electrochemical sensors that combine conducting films, nanomaterials and biological elements such as lectins, DNA probes and peptides. Together, they recognize oncogenes, viruses, bacteria and parasites and convert that recognition into an electrical signal.', 'Le laboratoire développe des capteurs électrochimiques qui associent des films conducteurs, des nanomatériaux et des éléments biologiques, comme des lectines, des sondes d’ADN et des peptides. Ensemble, ils reconnaissent des oncogènes, des virus, des bactéries et des parasites et convertissent cette reconnaissance en signal électrique.'],
    ['A coordenação é da Profa. Dra. Maria Danielly Lima de Oliveira e do Prof. Dr. César Augusto Souza de Andrade. O grupo forma estudantes de graduação, mestrado e doutorado, mantém o projeto de extensão BioNano Conecta e tem a Ox-Nano como startup associada.', 'It is coordinated by Prof. Maria Danielly Lima de Oliveira and Prof. César Augusto Souza de Andrade. The group trains undergraduate, master’s and PhD students, runs the BioNano Conecta outreach project and has Ox-Nano as its associated startup.', 'Il est coordonné par la Pr Maria Danielly Lima de Oliveira et le Pr César Augusto Souza de Andrade. Le groupe forme des étudiants de licence, de master et de doctorat, mène le projet de diffusion BioNano Conecta et a Ox-Nano pour start-up associée.'],
    ['Pesquisa', 'Research', 'Recherche'], ['Plataformas de detecção para câncer, vírus, bactérias e parasitas.', 'Detection platforms for cancer, viruses, bacteria and parasites.', 'Plateformes de détection pour le cancer, les virus, les bactéries et les parasites.'],
    ['Linhas de pesquisa', 'Research lines', 'Axes de recherche'],
    ['artigos recentes,', 'recent articles,', 'articles récents,'], ['teses, dissertações e TCCs e', 'theses and dissertations and', 'thèses et mémoires et'], ['patentes.', 'patents.', 'brevets.'],
    ['Acervo completo', 'Full collection', 'Fonds complet'], ['pesquisadores e estudantes, com trabalhos e currículos.', 'researchers and students, with their works and CVs.', 'chercheurs et étudiants, avec leurs travaux et leurs CV.'],
    ['Diretório da equipe', 'Team directory', 'Annuaire de l’équipe'], ['Agências de fomento, startup associada e projeto de extensão.', 'Funding agencies, associated startup and outreach project.', 'Agences de financement, start-up associée et projet de diffusion.'], ['Ver apoiadores', 'See supporters', 'Voir les soutiens'],
    ['Sobre o laboratório', 'About the laboratory', 'À propos du laboratoire'],
    ['Publicações recentes', 'Recent publications', 'Publications récentes'], ['Ver todas', 'View all', 'Tout voir'],
    ['Estrutura dos biossensores publicados pelo grupo, por alvo de detecção. Representação esquemática, sem escala.', 'Structure of the biosensors published by the group, by detection target. Schematic, not to scale.', 'Structure des biocapteurs publiés par le groupe, par cible de détection. Représentation schématique, sans échelle.'],
    ['Alvos', 'Targets', 'Cibles'], ['Alvo', 'Target', 'Cible'], ['Reconhecimento', 'Recognition', 'Reconnaissance'], ['Nanomaterial', 'Nanomaterial', 'Nanomatériau'], ['Filme condutor', 'Conducting film', 'Film conducteur'], ['Base', 'Base', 'Base'], ['Eletrodo', 'Electrode', 'Électrode'],
    ['Leucemia', 'Leukemia', 'Leucémie'], ['Câncer de próstata', 'Prostate cancer', 'Cancer de la prostate'], ['Câncer de pâncreas', 'Pancreatic cancer', 'Cancer du pancréas'], ['HPV', 'HPV', 'HPV'], ['Arbovírus', 'Arboviruses', 'Arbovirus'], ['Bactérias', 'Bacteria', 'Bactéries'], ['Esquistossomose', 'Schistosomiasis', 'Schistosomiase'],
    ['Oncogene TCF3-PBX1', 'TCF3-PBX1 oncogene', 'Oncogène TCF3-PBX1'], ['Calicreínas (serina proteases)', 'Kallikreins (serine proteases)', 'Kallicréines (sérine protéases)'], ['Células tumorais', 'Tumor cells', 'Cellules tumorales'], ['HPV de alto risco', 'High-risk HPV', 'HPV à haut risque'],
    ['Sonda de DNA', 'DNA probe', 'Sonde d’ADN'], ['Proteína vegetal EcTI', 'EcTI plant protein', 'Protéine végétale EcTI'], ['Lectina', 'Lectin', 'Lectine'], ['Peptídeo HP-MAP1', 'HP-MAP1 peptide', 'Peptide HP-MAP1'],
    ['Nanocompósito TiO₂@Pt', 'TiO₂@Pt nanocomposite', 'Nanocomposite TiO₂@Pt'], ['Nanotubos de carbono e TiO₂', 'Carbon nanotubes and TiO₂', 'Nanotubes de carbone et TiO₂'], ['Nanotubos de carbono', 'Carbon nanotubes', 'Nanotubes de carbone'], ['Pontos quânticos de grafeno', 'Graphene quantum dots', 'Points quantiques de graphène'], ['Nanopartículas de ouro', 'Gold nanoparticles', 'Nanoparticules d’or'],
    ['Polipirrol', 'Polypyrrole', 'Polypyrrole'], ['Ácido politiofeno acético', 'Polythiophene acetic acid', 'Acide polythiophène acétique'],
    ['Ler o artigo', 'Read the article', 'Lire l’article'],
    ['Notícias anteriores', 'Previous news', 'Actualités précédentes'], ['Próximas notícias', 'Next news', 'Actualités suivantes'],
    ['Cada átomo representa um trabalho publicado, orientado ou depositado.', 'Each atom represents a published, supervised or filed work.', 'Chaque atome représente un travail publié, encadré ou déposé.'], ['Ver diretório completo', 'View full directory', 'Voir l’annuaire complet'],
    ['Apoio e fomento', 'Support and funding', 'Soutien et financement'], ['Agências financiadoras declaradas nos dez artigos mais recentes do grupo.', 'Funding agencies declared in the group’s ten most recent articles.', 'Agences de financement déclarées dans les dix articles les plus récents du groupe.'], ['Contato para parcerias', 'Contact for partnerships', 'Contact pour les partenariats'],
    ['Citado nos 10 artigos', 'Cited in all 10 articles', 'Cité dans les 10 articles'], ['Citada em 8 artigos', 'Cited in 8 articles', 'Citée dans 8 articles'], ['Citada em 1 artigo', 'Cited in 1 article', 'Citée dans 1 article'], ['UFPE, sede do laboratório', 'UFPE, host institution', 'UFPE, établissement d’accueil'],
    ['Universidade Federal de Pernambuco', 'Federal University of Pernambuco', 'Université fédérale de Pernambuco'],
    ['Startup associada ao laboratório. O projeto SensorPro, em oncologia prostática, foi aprovado no resultado preliminar da chamada Universal do CNPq.', 'Startup associated with the laboratory. Its SensorPro project, in prostate oncology, was approved in the preliminary results of the CNPq Universal call.', 'Start-up associée au laboratoire. Le projet SensorPro, en oncologie prostatique, a été retenu dans les résultats préliminaires de l’appel Universal du CNPq.'],
    ['Projeto de extensão do laboratório. Em outubro de 2026 realizou o encontro Conecta Elas, sobre mulheres na ciência.', 'The laboratory’s outreach project. In October 2026 it held Conecta Elas, a meeting on women in science.', 'Projet de diffusion du laboratoire. En octobre 2026, il a organisé la rencontre Conecta Elas, sur les femmes en science.'],
    ['Ver @oxnano', 'See @oxnano', 'Voir @oxnano'], ['Ver @bionanoconecta', 'See @bionanoconecta', 'Voir @bionanoconecta'],
    ['Logo do BioNano: três moléculas de três átomos e três anéis que se ligam e se soltam', 'BioNano logo: three molecules of three atoms and three rings that bind and come apart', 'Logo du BioNano : trois molécules de trois atomes et trois anneaux qui se lient et se séparent'],

    // Perguntas frequentes
    ['Perguntas frequentes', 'Frequently asked questions', 'Questions fréquentes'], ['Não encontrou o que procura?', 'Didn’t find what you were looking for?', 'Vous n’avez pas trouvé ce que vous cherchez ?'], ['Fale com o laboratório', 'Contact the laboratory', 'Contacter le laboratoire'],
    ['O que é um biossensor eletroquímico?', 'What is an electrochemical biosensor?', 'Qu’est-ce qu’un biocapteur électrochimique ?'],
    ['É um dispositivo que une um elemento biológico, como uma lectina ou uma sonda de DNA, a um eletrodo. Quando o alvo se liga a esse elemento, a resposta elétrica do eletrodo muda, e essa mudança pode ser medida.', 'It is a device that joins a biological element, such as a lectin or a DNA probe, to an electrode. When the target binds to that element, the electrical response of the electrode changes, and that change can be measured.', 'C’est un dispositif qui associe un élément biologique, comme une lectine ou une sonde d’ADN, à une électrode. Lorsque la cible se lie à cet élément, la réponse électrique de l’électrode change, et ce changement peut être mesuré.'],
    ['Ver a estrutura dos sensores', 'See how the sensors are built', 'Voir la structure des capteurs'],
    ['O que o laboratório pesquisa?', 'What does the laboratory research?', 'Sur quoi portent les recherches du laboratoire ?'],
    ['Biossensores com superfícies nanoestruturadas para detectar marcadores de câncer, vírus, bactérias, fungos e parasitas, além de aplicações em segurança alimentar.', 'Biosensors with nanostructured surfaces to detect markers of cancer, viruses, bacteria, fungi and parasites, as well as applications in food safety.', 'Des biocapteurs à surfaces nanostructurées pour détecter des marqueurs de cancer, des virus, des bactéries, des champignons et des parasites, ainsi que des applications en sécurité alimentaire.'],
    ['Ver as publicações', 'See the publications', 'Voir les publications'],
    ['Como posso participar do grupo?', 'How can I join the group?', 'Comment rejoindre le groupe ?'],
    ['Escreva para a coordenação contando seu curso e seu interesse de pesquisa. As teses e dissertações do grupo estão ligadas aos programas de pós-graduação da UFPE em Inovação Terapêutica, Bioquímica e Fisiologia e Ciências Biológicas.', 'Write to the coordinators with your degree program and research interest. The group’s theses and dissertations belong to UFPE’s graduate programs in Therapeutic Innovation, Biochemistry and Physiology, and Biological Sciences.', 'Écrivez à la coordination en indiquant votre formation et votre intérêt de recherche. Les thèses et mémoires du groupe relèvent des programmes de 3e cycle de l’UFPE en innovation thérapeutique, en biochimie et physiologie et en sciences biologiques.'],
    ['Ver os contatos', 'See contact details', 'Voir les contacts'],
    ['Como acesso os artigos, teses e patentes?', 'How do I access the articles, theses and patents?', 'Comment accéder aux articles, thèses et brevets ?'],
    ['A página de publicações reúne os trabalhos, com busca por alvo, autor ou material. Cada item leva ao original, no site da revista ou no repositório da UFPE. Alguns artigos podem exigir assinatura da revista.', 'The publications page gathers the works, searchable by target, author or material. Each item links to the original, on the journal’s website or in the UFPE repository. Some articles may require a journal subscription.', 'La page des publications rassemble les travaux, avec une recherche par cible, auteur ou matériau. Chaque élément renvoie à l’original, sur le site de la revue ou dans le dépôt de l’UFPE. Certains articles peuvent exiger un abonnement.'],
    ['Buscar publicações', 'Search publications', 'Rechercher des publications'],
    ['Empresas e instituições podem fazer parcerias?', 'Can companies and institutions partner with the group?', 'Les entreprises et les institutions peuvent-elles établir des partenariats ?'],
    ['Propostas de parceria devem ser enviadas por e-mail à coordenação, com uma breve descrição do projeto e da instituição.', 'Partnership proposals should be emailed to the coordinators, with a brief description of the project and the institution.', 'Les propositions de partenariat doivent être envoyées par e-mail à la coordination, avec une brève description du projet et de l’institution.'],
    ['Este site oferece exames ou diagnósticos?', 'Does this website offer tests or diagnoses?', 'Ce site propose-t-il des examens ou des diagnostics ?'],
    ['Não. O conteúdo apresenta resultados de pesquisa e não substitui orientação médica. Para exames e diagnóstico, procure um serviço de saúde.', 'No. The content presents research results and does not replace medical advice. For tests and diagnosis, contact a health service.', 'Non. Le contenu présente des résultats de recherche et ne remplace pas un avis médical. Pour un examen ou un diagnostic, adressez-vous à un service de santé.'],
    ['O que são a Ox-Nano e o BioNano Conecta?', 'What are Ox-Nano and BioNano Conecta?', 'Que sont Ox-Nano et BioNano Conecta ?'],
    ['A Ox-Nano é a startup associada ao laboratório. O BioNano Conecta é o projeto de extensão, que aproxima a pesquisa do público em eventos.', 'Ox-Nano is the startup associated with the laboratory. BioNano Conecta is the outreach project, which brings research closer to the public through events.', 'Ox-Nano est la start-up associée au laboratoire. BioNano Conecta est le projet de diffusion, qui rapproche la recherche du public lors d’événements.'],

    // Notícias
    ['Defesa de TCC: triagem eletroquímica do oncogene BCR/ABL', 'Undergraduate thesis defense: electrochemical screening of the BCR/ABL oncogene', 'Soutenance de mémoire : dépistage électrochimique de l’oncogène BCR/ABL'],
    ['Júlia Gabriela apresentou um genossensor de polipirrol e nanotubos de carbono para um marcador da leucemia mieloide crônica.', 'Júlia Gabriela presented a polypyrrole and carbon nanotube genosensor for a marker of chronic myeloid leukemia.', 'Júlia Gabriela a présenté un génocapteur à base de polypyrrole et de nanotubes de carbone pour un marqueur de la leucémie myéloïde chronique.'],
    ['Defesa de TCC: detecção de serina protease no câncer de próstata', 'Undergraduate thesis defense: serine protease detection in prostate cancer', 'Soutenance de mémoire : détection d’une sérine protéase dans le cancer de la prostate'],
    ['Carlos Gabriel Farias de Santana apresentou um biossensor com a proteína vegetal EcTI, avaliado em amostras sorológicas e na linhagem celular PC3.', 'Carlos Gabriel Farias de Santana presented a biosensor using the EcTI plant protein, evaluated in serum samples and in the PC3 cell line.', 'Carlos Gabriel Farias de Santana a présenté un biocapteur utilisant la protéine végétale EcTI, évalué sur des échantillons sériques et sur la lignée cellulaire PC3.'],
    ['Projeto SensorPro aprovado na chamada Universal do CNPq', 'SensorPro project approved in the CNPq Universal call', 'Projet SensorPro retenu à l’appel Universal du CNPq'],
    ['Resultado preliminar da Chamada CNPq/FNDCT nº 06/2026. Proposta da Dra. Karen Avelino, divulgada pela Ox-Nano.', 'Preliminary results of CNPq/FNDCT call no. 06/2026. Proposal by Dr. Karen Avelino, announced by Ox-Nano.', 'Résultats préliminaires de l’appel CNPq/FNDCT nº 06/2026. Proposition de la Dre Karen Avelino, annoncée par Ox-Nano.'],
    ['Minicurso de nanotecnologia aplicada à saúde', 'Short course on nanotechnology applied to health', 'Mini-cours de nanotechnologie appliquée à la santé'],
    ['Dos fundamentos às aplicações clínicas, na 3ª Jornada de Bioquímica e Fisiologia.', 'From fundamentals to clinical applications, at the 3rd Jornada de Bioquímica e Fisiologia.', 'Des fondements aux applications cliniques, lors de la 3e Jornada de Bioquímica e Fisiologia.'],
    ['Menção honrosa no SIBAE 2026', 'Honorable mention at SIBAE 2026', 'Mention honorable au SIBAE 2026'],
    ['Carlos Gabriel Farias de Santana recebeu a distinção no XXVII Ibero-American Symposium of Electrochemistry, em São Paulo.', 'Carlos Gabriel Farias de Santana received the distinction at the XXVII Ibero-American Symposium of Electrochemistry, in São Paulo.', 'Carlos Gabriel Farias de Santana a reçu cette distinction au XXVII Ibero-American Symposium of Electrochemistry, à São Paulo.'],
    ['Encontro BioNano Conecta Elas', 'BioNano Conecta Elas meeting', 'Rencontre BioNano Conecta Elas'],
    ['Evento de extensão sobre mulheres na ciência e novas estratégias contra o câncer.', 'Outreach event on women in science and new strategies against cancer.', 'Événement sur les femmes en science et les nouvelles stratégies contre le cancer.'],
    ['Impressão 3D de modelos moleculares', '3D printing of molecular models', 'Impression 3D de modèles moléculaires'],
    ['Modelos de DNA produzidos na infraestrutura do laboratório.', 'DNA models produced at the laboratory’s facilities.', 'Modèles d’ADN produits dans les installations du laboratoire.'],
    ['Júlia Gabriela sorri diante da projeção do seu trabalho de conclusão de curso', 'Júlia Gabriela smiles in front of the projection of her undergraduate thesis', 'Júlia Gabriela sourit devant la projection de son mémoire'],
    ['Carlos Gabriel de camisa azul-marinho diante da projeção do seu trabalho', 'Carlos Gabriel in a navy shirt in front of the projection of the thesis', 'Carlos Gabriel en chemise bleu marine devant la projection du mémoire'],
    ['Integrante do BioNano grava vídeo sentada na bancada do laboratório, ao lado de uma impressora 3D', 'BioNano member recording a video at the laboratory bench, next to a 3D printer', 'Membre du BioNano enregistrant une vidéo à la paillasse du laboratoire, à côté d’une imprimante 3D'],
    ['Auditório cheio durante o encontro BioNano Conecta Elas', 'Full auditorium during the BioNano Conecta Elas meeting', 'Auditorium plein pendant la rencontre BioNano Conecta Elas'],
    ['Hélices de DNA verdes impressas em 3D sobre a mesa da impressora', 'Green 3D-printed DNA helices on the printer bed', 'Hélices d’ADN vertes imprimées en 3D sur le plateau de l’imprimante'],

    // Equipe
    ['Coordenação, pesquisadores e estudantes do laboratório, com seus trabalhos e currículos. No diagrama, cada átomo representa um trabalho.', 'The laboratory’s coordinators, researchers and students, with their works and CVs. In the diagram, each atom represents one work.', 'Coordination, chercheurs et étudiants du laboratoire, avec leurs travaux et leurs CV. Dans le diagramme, chaque atome représente un travail.'],
    ['Artigo', 'Article', 'Article'], ['Tese', 'PhD thesis', 'Thèse'], ['Dissertação', 'Dissertation', 'Mémoire de master'], ['TCC', 'Undergraduate thesis', 'Mémoire de licence'], ['Patente', 'Patent', 'Brevet'], ['Todos', 'All', 'Tous'],
    ['Coordenadora', 'Coordinator', 'Coordinatrice'], ['Vice-coordenador', 'Deputy coordinator', 'Coordinateur adjoint'], ['Profa. Dra., coordenadora', 'Professor, coordinator', 'Professeure, coordinatrice'], ['Prof. Dr., vice-coordenador', 'Professor, deputy coordinator', 'Professeur, coordinateur adjoint'],
    ['Doutora, autora do projeto SensorPro', 'PhD, author of the SensorPro project', 'Docteure, autrice du projet SensorPro'], ['Doutor, orientador de TCC', 'PhD, undergraduate thesis supervisor', 'Docteur, directeur de mémoire'],
    ['Coorientador e coautor', 'Co-supervisor and co-author', 'Co-encadrant et coauteur'], ['Coorientadora e coautora', 'Co-supervisor and co-author', 'Co-encadrante et coautrice'], ['Mestrando', 'Master’s student', 'Étudiant en master'], ['Mestre, ministrante de minicurso', 'Master’s degree, short course instructor', 'Titulaire d’un master, intervenante de mini-cours'],
    ['Currículo Lattes', 'Lattes CV', 'CV Lattes'], ['Buscar pessoa ou tema', 'Search for a person or topic', 'Rechercher une personne ou un thème'], ['Nome ou tema', 'Name or topic', 'Nom ou thème'], ['Filtrar por formação', 'Filter by academic level', 'Filtrer par niveau'], ['Mostrar toda a equipe', 'Show the full team', 'Afficher toute l’équipe'],

    // Publicações
    ['Artigos de 2025 e 2026, teses, dissertações, trabalhos de conclusão de curso e patentes do grupo.', 'The group’s articles from 2025 and 2026, theses, dissertations and patents.', 'Articles de 2025 et 2026, thèses, mémoires et brevets du groupe.'],
    ['Tipo', 'Type', 'Type'], ['Câncer', 'Cancer', 'Cancer'], ['Vírus', 'Viruses', 'Virus'], ['Bactérias e fungos', 'Bacteria and fungi', 'Bactéries et champignons'], ['Parasitas', 'Parasites', 'Parasites'], ['Alimentos', 'Food', 'Aliments'], ['Outros', 'Other', 'Autres'],
    ['Abrir pelo DOI', 'Open via DOI', 'Ouvrir par DOI'], ['Abrir no repositório da UFPE', 'Open in the UFPE repository', 'Ouvrir dans le dépôt de l’UFPE'], ['Ver publicação da defesa', 'See defense post', 'Voir l’annonce de la soutenance'],
    ['Buscar por alvo, autor ou material', 'Search by target, author or material', 'Rechercher par cible, auteur ou matériau'], ['Alvo, autor ou material', 'Target, author or material', 'Cible, auteur ou matériau'],
    ['Limpar busca e filtros', 'Clear search and filters', 'Effacer la recherche et les filtres'], ['Nenhum trabalho encontrado com esses filtros.', 'No works found with these filters.', 'Aucun travail trouvé avec ces filtres.'],
    ['Pós-Graduação em Inovação Terapêutica', 'Graduate Program in Therapeutic Innovation', 'Programme de 3e cycle en innovation thérapeutique'], ['Pós-Graduação em Bioquímica e Fisiologia', 'Graduate Program in Biochemistry and Physiology', 'Programme de 3e cycle en biochimie et physiologie'], ['Pós-Graduação em Ciências Biológicas', 'Graduate Program in Biological Sciences', 'Programme de 3e cycle en sciences biologiques'],
    ['Trabalho de conclusão de curso, UFPE', 'Undergraduate thesis, UFPE', 'Mémoire de licence, UFPE'], ['Trabalho de conclusão de curso em Farmácia, UFPE', 'Undergraduate thesis in Pharmacy, UFPE', 'Mémoire de licence en pharmacie, UFPE'], ['Patente, repositório da UFPE', 'Patent, UFPE repository', 'Brevet, dépôt de l’UFPE']
  ];

  const idioma = document.documentElement.dataset.idioma, col = { en: 1, fr: 2 }[idioma];
  window.traduzir = (s) => s;
  if (!col) return;

  const mapa = new Map(TEXTOS.map((l) => [l[0], l[col]]));
  const minusculo = new Map(TEXTOS.map((l) => [l[0].toLowerCase(), l[col]]));
  const MESES = { janeiro: ['January', 'janvier'], fevereiro: ['February', 'février'], março: ['March', 'mars'], abril: ['April', 'avril'], maio: ['May', 'mai'], junho: ['June', 'juin'], julho: ['July', 'juillet'], agosto: ['August', 'août'], setembro: ['September', 'septembre'], outubro: ['October', 'octobre'], novembro: ['November', 'novembre'], dezembro: ['December', 'décembre'] };
  const ou = (en, fr) => col === 1 ? en : fr;
  // Minúscula no meio da frase, menos em siglas (HPV, TiO₂)
  const baixo = (s) => { const t = minusculo.get(s.toLowerCase()) || s; return /^\p{Lu}[\p{Ll}’]/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t; };
  // Textos com número, nome ou data
  const REGRAS = [
    [/^(\d+) trabalhos?$/, (m) => m[1] + ou(m[1] === '1' ? ' work' : ' works', m[1] < 2 ? ' travail' : ' travaux')],
    [/^(\d+) pessoas?$/, (m) => m[1] + ou(m[1] === '1' ? ' person' : ' people', m[1] < 2 ? ' personne' : ' personnes')],
    [/^(\p{L}+) de (\d{4})$/u, (m) => MESES[m[1]] && `${MESES[m[1]][col - 1]} ${m[2]}`],
    [/^Doutorado, tese de (\d+)$/, (m) => ou('PhD, thesis ', 'Doctorat, thèse de ') + m[1]],
    [/^Mestrado, dissertação de (\d+)$/, (m) => ou('Master’s, dissertation ', 'Master, mémoire de ') + m[1]],
    [/^Graduação, TCC de (\d+)$/, (m) => ou('Undergraduate, thesis ', 'Licence, mémoire de ') + m[1]],
    [/^Currículo Lattes de (.+)$/, (m) => ou('Lattes CV of ', 'CV Lattes de ') + m[1]],
    [/^Tudo sobre (.+)$/, (m) => ou('All works on ', 'Tous les travaux : ') + baixo(m[1])],
    [/^Nenhum trabalho encontrado para “(.*)”\.$/, (m) => ou(`No works found for “${m[1]}”.`, `Aucun travail trouvé pour « ${m[1]} ».`)],
    [/^Ninguém encontrado para “(.*)”\.$/, (m) => ou(`No one found for “${m[1]}”.`, `Aucune personne trouvée pour « ${m[1]} ».`)],
    [/^Corte esquemático do sensor: (.+) e eletrodo\.$/, (m) => ou('Schematic section of the sensor: ', 'Coupe schématique du capteur : ') + m[1].split(', ').map(baixo).join(', ') + ou(' and electrode.', ' et électrode.')],
    [/^(.+), (\d{4})$/, (m) => mapa.has(m[1]) && `${mapa.get(m[1])}, ${m[2]}`]
  ];
  const traduzir = window.traduzir = (s) => {
    const limpo = s.replace(/\s+/g, ' ').trim();
    let t = mapa.get(limpo);
    for (const [r, f] of t ? [] : REGRAS) { const m = limpo.match(r); if (m && (t = f(m))) break; }
    return t ? s.match(/^\s*/)[0] + t + s.match(/\s*$/)[0] : s;
  };
  const no = (n) => {
    if (n.nodeType === 3) { const t = traduzir(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.tagName)) return;
    ['aria-label', 'alt', 'placeholder'].forEach((a) => { const v = n.getAttribute(a); if (v) { const t = traduzir(v); if (t !== v) n.setAttribute(a, t); } });
    n.childNodes.forEach(no);
  };
  document.title = traduzir(document.title);
  const desc = document.querySelector('meta[name=description]'); desc.content = traduzir(desc.content);
  no(document.body);
  // O que o site.js montar depois também é traduzido, antes de aparecer na tela
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(no))).observe(document.body, { childList: true, subtree: true });
})();
