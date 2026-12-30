// Nomes, cores e textos da anatomia. Em cada animal, `nomes`, `sobre` e `ossos` trocam o texto geral quando o modelo daquele animal está incompleto.
// Cada linha: [padrão da peça no modelo, id, nome, cor (órgãos)]
export const ESPECIES = {
  gato: { nome: 'Gato', camadas: ['ossos', 'musculos', 'orgaos'], fato: '13 pares de costelas, clavículas pequenas e uma coluna muito flexível.' },
  cao: { nome: 'Cão', camadas: ['ossos', 'orgaos'], fato: '13 pares de costelas e peito profundo. O crânio varia bastante de uma raça para outra.', nota: 'Por causa da licença dos modelos, faltam ossos da perna (tíbia e fíbula), do antebraço (rádio), do pescoço (atlas) e da ponta das patas da frente. Também faltam os músculos e o encéfalo.',
    ossos: 'Faltam alguns ossos', nomes: { radio: 'Ulna' }, sobre: { cervicais: ['São sete na maioria dos mamíferos. Aqui aparecem seis: falta a primeira, o atlas, que sustenta a cabeça.'], radio: ['Forma o antebraço junto com o rádio, que ainda não aparece neste modelo.'] } },
  cavalo: { nome: 'Cavalo', camadas: ['ossos', 'orgaos'], fato: '18 pares de costelas, um só dedo em cada pata e um intestino grosso muito volumoso.', nota: 'Ainda faltam os músculos, a traqueia, o esôfago e a tireoide. Entram assim que houver um modelo realista com licença de uso.' },
  boi: { nome: 'Boi', camadas: ['ossos', 'orgaos'], fato: '13 pares de costelas, dois dedos principais em cada pata e estômago com quatro câmaras.', nota: 'Ainda faltam os músculos, o encéfalo, a traqueia, o esôfago e a tireoide. Entram assim que houver um modelo realista com licença de uso.' },
};
export const CAMADAS = { ossos: 'Esqueleto', musculos: 'Músculos', orgaos: 'Órgãos' };
export const PECAS = {
  ossos: [
    [/^skull/, 'cranio', 'Crânio'], [/^mandible/, 'mandibula', 'Mandíbula'], [/^hyoid/, 'hioide', 'Hioide'], [/^(atlas|axis|vertebra-c|vertebrae-cervical)/, 'cervicais', 'Vértebras do pescoço'], [/^vertebrae-thoracic/, 'toracicas', 'Vértebras torácicas'], [/^(vertebra-l|vertebrae-lumbar)/, 'lombares', 'Vértebras lombares'], [/^sacrum/, 'sacro', 'Sacro'], [/^vertebrae-caudal/, 'cauda', 'Vértebras da cauda'],
    [/^ribs/, 'costelas', 'Costelas'], [/^(sternum|manubrium)/, 'esterno', 'Esterno'], [/^clavicle/, 'clavicula', 'Clavícula'], [/^scapula/, 'escapula', 'Escápula'], [/^humerus/, 'umero', 'Úmero'], [/^(radius|ulna)/, 'radio', 'Rádio e ulna'], [/^(carpus|metacarpus|phalanges-thoracic)/, 'mao', 'Ossos da pata da frente'],
    [/^os-coxae/, 'pelve', 'Pelve'], [/^femur/, 'femur', 'Fêmur'], [/^patella/, 'patela', 'Patela'], [/^(tibia|fibula)/, 'tibia', 'Tíbia e fíbula'], [/^(tarsus|metatarsus|phalanges-pelvic)/, 'pe', 'Ossos da pata de trás'],
  ],
  orgaos: [
    [/^brain/, 'cerebro', 'Encéfalo', 0xc9a698], [/^heart/, 'coracao', 'Coração', 0x8f3029], [/^(great-vessels|aorta|pulmonary-trunk|pulmonary-veins)/, 'vasos', 'Grandes vasos', 0x9a3430], [/^venae-cavae/, 'vasos', 'Grandes vasos', 0x4b5070], [/^lungs/, 'pulmoes', 'Pulmões', 0xc49088], [/^trachea/, 'traqueia', 'Traqueia', 0xd3c0a8], [/^esophagus/, 'esofago', 'Esôfago', 0xa06a5e],
    [/^stomach/, 'estomago', 'Estômago', 0xb98474], [/^rumen/, 'rumen', 'Rúmen', 0xa98368], [/^reticulum/, 'reticulo', 'Retículo', 0xad7f69], [/^omasum/, 'omaso', 'Omaso', 0x9c705d], [/^abomasum/, 'abomaso', 'Abomaso', 0xb98873],
    [/^liver/, 'figado', 'Fígado', 0x6e2a20], [/^pancreas/, 'pancreas', 'Pâncreas', 0xc7a07f], [/^spleen/, 'baco', 'Baço', 0x59283a], [/^small-intestine/, 'delgado', 'Intestino delgado', 0xc08a7a], [/^(large-intestine|large-colon|small-colon|cecum)/, 'grosso', 'Intestino grosso', 0xa87764], [/^kidneys/, 'rins', 'Rins', 0x7d3428], [/^urinary-bladder/, 'bexiga', 'Bexiga', 0xc9ab8f], [/^thyroid/, 'tireoide', 'Tireoide', 0x9a4338],
  ],
  musculos: [
    [/^temporalis/, 'temporal', 'Temporal'], [/^masseter/, 'masseter', 'Masseter'], [/^digastricus/, 'digastrico', 'Digástrico'], [/^(rectus-capitis|obliquus-capitis)/, 'nuca', 'Músculos da nuca'], [/^mylohyoideus/, 'milo', 'Milo-hióideo'], [/^sternohyoideus/, 'esternohioideo', 'Esterno-hióideo'], [/^sternocephalicus/, 'esternocefalico', 'Esternocefálico'], [/^brachiocephalicus/, 'braquiocefalico', 'Braquiocefálico'], [/^omotransversarius/, 'omotransverso', 'Omotransverso'],
    [/^trapezius/, 'trapezio', 'Trapézio'], [/^rhomboideus/, 'romboide', 'Romboide'], [/^latissimus/, 'grandedorsal', 'Grande dorsal'], [/^epaxial/, 'eretores', 'Eretores da coluna'], [/^serratus/, 'serratil', 'Serrátil ventral'], [/^pectorales/, 'peitorais', 'Peitorais'], [/^obliquus-(in|ex)ternus-ab/, 'obliquos', 'Oblíquos do abdome'], [/^rectus-abdominis/, 'reto', 'Reto do abdome'], [/^diaphragm/, 'diafragma', 'Diafragma'], [/^sacrocaudales/, 'caudais', 'Músculos da cauda'],
    [/^supraspinatus/, 'supraespinhal', 'Supraespinhal'], [/^infraspinatus/, 'infraespinhal', 'Infraespinhal'], [/^teres/, 'redondo', 'Redondo maior'], [/^deltoideus/, 'deltoide', 'Deltoide'], [/^(brachialis|biceps-brachii)/, 'biceps', 'Bíceps braquial e braquial'], [/^(triceps|anconeus)/, 'triceps', 'Tríceps braquial'], [/^(pronator|flexor-carpi|flexor-digitorum-superficialis-thoracic)/, 'flexoresfrente', 'Flexores do antebraço'], [/^(extensor-carpi|extensor-digitorum-(communis|lateralis)|brachioradialis)/, 'extensoresfrente', 'Extensores do antebraço'],
    [/^gluteus/, 'gluteos', 'Glúteos'], [/^tensor/, 'tensor', 'Tensor da fáscia lata'], [/^sartorius/, 'sartorio', 'Sartório'], [/^quadriceps/, 'quadriceps', 'Quadríceps femoral'], [/^biceps-femoris/, 'bicepsfemoral', 'Bíceps femoral'], [/^(semi|caudofemoralis)/, 'posteriores', 'Posteriores da coxa'], [/^(adductor|gracilis)/, 'adutores', 'Adutores e grácil'], [/^(gastrocnemius|soleus|flexor-digitorum-superficialis-pelvic)/, 'panturrilha', 'Panturrilha'], [/^(tibialis|extensor-digitorum-longus|fibularis)/, 'perna', 'Extensores da perna'],
  ],
};
// Atalhos mostrados em cada camada; no boi o estômago é dividido em câmaras
export const ATALHOS = { ossos: ['cranio', 'cervicais', 'costelas', 'escapula', 'pelve', 'femur'], musculos: ['masseter', 'trapezio', 'triceps', 'grandedorsal', 'gluteos', 'quadriceps'], orgaos: ['coracao', 'pulmoes', 'figado', 'estomago', 'rumen', 'abomaso', 'baco', 'rins', 'delgado', 'tireoide'] };
// [texto, área de exame relacionada]
export const SOBRE = {
  rins: ['Filtram o sangue e controlam a água do corpo. A bioquímica acompanha a função renal com dosagens como ureia e creatinina.', 'bioquimica'],
  figado: ['Processa nutrientes, remédios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber lesões hepáticas.', 'bioquimica'],
  tireoide: ['Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansaço, ganho de peso e queda de pelo.', 'hormonios'],
  femur: ['Dentro dos ossos fica a medula, que fabrica as células do sangue. Leishmaniose e erliquiose podem afetar essa produção, e o hemograma costuma dar o primeiro sinal.', 'hematologia'],
  coracao: ['Bombeia o sangue para todo o corpo. Alterações no potássio, medidas no sangue, podem afetar o ritmo dos batimentos.', 'bioquimica'],
  pulmoes: ['Levam oxigênio ao sangue e retiram o gás carbônico. O hemograma ajuda a investigar infecções respiratórias.', 'hematologia'],
  vasos: ['Levam e trazem o sangue de todo o corpo. É do sangue que sai a amostra da maioria dos exames.', 'hematologia'],
  baco: ['Filtra o sangue e participa da defesa do corpo. Pode aumentar em doenças como erliquiose e leishmaniose.', 'sorologia'],
  pancreas: ['Produz insulina e enzimas digestivas. A glicose no sangue ajuda a acompanhar o seu funcionamento.', 'bioquimica'],
  delgado: ['Absorve a maior parte dos nutrientes. A perda de proteínas pelo intestino pode aparecer na bioquímica.', 'bioquimica'],
  grosso: ['Absorve água e abriga a fermentação dos alimentos. No cavalo, ocupa grande parte do abdome.'],
  estomago: ['Começa a digestão das proteínas e libera o alimento aos poucos para o intestino.'], rumen: ['A maior das quatro câmaras. Micróbios fermentam o capim antes de o alimento seguir adiante.'], reticulo: ['Trabalha junto com o rúmen e retém objetos pesados engolidos com o pasto.'], omaso: ['Tem dobras em forma de folhas que absorvem água.'], abomaso: ['É o estômago que produz ácido, parecido com o do cão e do gato.'],
  bexiga: ['Guarda a urina antes da eliminação.'], cerebro: ['Comanda os movimentos, os sentidos e o funcionamento dos órgãos.'], traqueia: ['Leva o ar até os pulmões.'], esofago: ['Leva o alimento da boca ao estômago.'],
  quadriceps: ['Estende o joelho. Uma lesão muscular pode elevar a enzima CK, dosada na bioquímica.', 'bioquimica'], gluteos: ['Estendem o quadril e dão impulso ao andar.'], triceps: ['Estende o cotovelo e sustenta o peso na pata da frente.'], trapezio: ['Une o pescoço e o dorso à escápula.'], grandedorsal: ['Puxa a pata da frente para trás durante o passo.'], masseter: ['Fecha a boca e dá força à mordida.'], diafragma: ['Separa o tórax do abdome e comanda a respiração.'],
  cranio: ['Protege o encéfalo e abriga os olhos, as cavidades nasais e os dentes de cima.'], cervicais: ['São sete na maioria dos mamíferos, do pescoço curto do gato ao longo do cavalo.'], costelas: ['Protegem coração e pulmões e abrem espaço a cada respiração.'], escapula: ['Prende a pata da frente ao tronco por músculos, sem articulação óssea direta.'], pelve: ['Liga as patas de trás à coluna e transmite o impulso do passo.'],
};
