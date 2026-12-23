/* Unidad pt-a1-01 «Olá! Na cozinha» — lección 1 (muestra). Contenido original, en portugués de Portugal (no de Brasil).
   Sin revisar por hablante nativo (needsNativeCheck). Las formas de Brasil que se nombran solo aparecen en las explicaciones en español. */
window.STUDY.units['pt-a1-01'] = {
  id: 'pt-a1-01',
  title: 'Olá! Na cozinha',
  titleEs: '¡Hola! En la cocina',
  needsNativeCheck: true,
  goals: [
    'Saludar, decir tu nombre y de dónde eres.',
    'Entender un diálogo muy corto en la cocina de un restaurante de Lisboa.',
    'Usar «ser» y «estar», y decir lo que haces ahora con «estar a» + verbo, como en Portugal.',
    'Escribir un mensaje corto para presentarte a tu jefe de cocina (la tarea de la unidad).'
  ],
  cards: [
    { id: 'pt-a1-01-c01', lang: 'pt-PT', front: 'Bom dia!',
      back: '¡Buenos días! (hasta el almuerzo; después, «Boa tarde!»)',
      example: 'Bom dia, chef!' },
    { id: 'pt-a1-01-c02', lang: 'pt-PT', front: 'Chamo-me …',
      back: 'Me llamo … (en Portugal el «me» va después del verbo, con guion)',
      example: 'Chamo-me Carlos.' },
    { id: 'pt-a1-01-c03', lang: 'pt-PT', front: 'Sou da Colômbia.',
      back: 'Soy de Colombia.',
      example: 'Sou da Colômbia. E tu, de onde és?' },
    { id: 'pt-a1-01-c04', lang: 'pt-PT', front: 'Muito prazer.',
      back: 'Mucho gusto.',
      example: 'Muito prazer, chef.' },
    { id: 'pt-a1-01-c05', lang: 'pt-PT', front: 'Obrigado. / Obrigada.',
      back: 'Gracias. (lo dice un hombre / lo dice una mujer)',
      example: 'Obrigado, chef!' },
    { id: 'pt-a1-01-c06', lang: 'pt-PT', front: 'Sim, chef!',
      back: '¡Sí, chef! (la respuesta de siempre en la cocina)',
      example: 'Corta as cebolas, por favor. — Sim, chef!' },
    { id: 'pt-a1-01-c07', lang: 'pt-PT', front: 'Estou a cortar …',
      back: 'Estoy cortando … (en Portugal: estar a + verbo)',
      example: 'Estou a cortar as cebolas.' },
    { id: 'pt-a1-01-c08', lang: 'pt-PT', front: 'Até amanhã!',
      back: '¡Hasta mañana!',
      example: 'Obrigado, chef! Até amanhã!' }
  ],
  lessons: [{
    id: 'pt-a1-01-l1',
    title: 'Primeiro dia na cozinha',
    activities: [
      { id: 'pt-a1-01-l1-a01', type: 'pretest', strand: 'language', minutes: 0.75,
        items: [
          { id: 'pt-a1-01-l1-a01-1', word: 'faca', image: '🔪',
            options: ['cuchillo', 'tenedor', 'cuchara', 'plato'], answer: 'cuchillo' },
          { id: 'pt-a1-01-l1-a01-2', word: 'cebola', image: '🧅',
            options: ['cebolla', 'ajo', 'tomate', 'papa'], answer: 'cebolla' },
          { id: 'pt-a1-01-l1-a01-3', word: 'pequeno-almoço', image: '🍳',
            options: ['desayuno', 'almuerzo', 'cena', 'merienda'], answer: 'desayuno' }
        ] },

      { id: 'pt-a1-01-l1-a02', type: 'listen', strand: 'input', minutes: 4,
        lines: [
          { voice: 'pt-PT', text: 'Bom dia! És o novo cozinheiro?', es: '¡Buenos días! ¿Eres el nuevo cocinero?' },
          { voice: 'pt-PT', text: 'Sou, sim. Bom dia, chef! Chamo-me Carlos.', es: 'Sí, lo soy. ¡Buenos días, chef! Me llamo Carlos.' },
          { voice: 'pt-PT', text: 'Muito prazer, Carlos. Eu sou a Ana. De onde és?', es: 'Mucho gusto, Carlos. Yo soy Ana. ¿De dónde eres?' },
          { voice: 'pt-PT', text: 'Sou da Colômbia.', es: 'Soy de Colombia.' },
          { voice: 'pt-PT', text: 'Ótimo! Hoje estás nas saladas. Primeiro, corta as cebolas, por favor.',
            es: '¡Muy bien! Hoy estás en las ensaladas. Primero, corta las cebollas, por favor.' },
          { voice: 'pt-PT', text: 'Sim, chef! Onde estão as facas?', es: '¡Sí, chef! ¿Dónde están los cuchillos?' },
          { voice: 'pt-PT', text: 'Estão ali, ao lado do frigorífico.', es: 'Están allí, al lado de la nevera.' },
          { voice: 'pt-PT', text: 'Obrigado, chef!', es: '¡Gracias, chef!' }
        ],
        questions: [
          { id: 'pt-a1-01-l1-a02-1', q: '¿Cómo se llama el nuevo cocinero?',
            options: ['Carlos', 'Ana', 'Pedro', 'Luís'], answer: 'Carlos',
            why: 'Dice «Chamo-me Carlos»: «Me llamo Carlos». Ana es la jefa de cocina.' },
          { id: 'pt-a1-01-l1-a02-2', q: '¿De dónde es Carlos?',
            options: ['De Colombia', 'De Portugal', 'De Brasil', 'De España'], answer: 'De Colombia',
            why: 'Dice «Sou da Colômbia»: «Soy de Colombia».' },
          { id: 'pt-a1-01-l1-a02-3', q: '¿Qué tiene que cortar primero?',
            options: ['Las cebollas', 'Los tomates', 'El pan', 'El pescado'], answer: 'Las cebollas',
            why: '«Primeiro, corta as cebolas»: «Primero, corta las cebollas».' },
          { id: 'pt-a1-01-l1-a02-4', q: '¿Dónde están los cuchillos?',
            options: ['Al lado de la nevera', 'En el horno', 'En la mesa', 'En el fregadero'], answer: 'Al lado de la nevera',
            why: '«ao lado do frigorífico»: al lado de la nevera. En Portugal la nevera es «frigorífico» (en Brasil dicen «geladeira»).' }
        ] },

      { id: 'pt-a1-01-l1-a03', type: 'read', strand: 'input', minutes: 1.5,
        title: 'Bem-vindo à equipa!',
        text: 'Bem-vindo à equipa, Carlos!\n\n' +
              'O turno começa às nove. Primeiro, o pequeno-almoço da equipa: café e pão com manteiga. ' +
              'Depois, preparamos os legumes e o peixe. O almoço começa ao meio-dia.\n\n' +
              'Na cozinha falamos com calma e dizemos sempre «Sim, chef!». No fim do turno, limpamos tudo.\n\n' +
              'Até amanhã!\nAna',
        glossary: {
          equipa: 'equipo (en Brasil dicen «equipe»)',
          turno: 'turno de trabajo',
          'começa': 'empieza',
          pequeno: 'pequeño; «pequeno-almoço» es el desayuno (en Brasil, «café da manhã»)',
          'almoço': 'almuerzo',
          'pão': 'pan (suena nasal: el aire sale también por la nariz)',
          manteiga: 'mantequilla',
          depois: 'después',
          legumes: 'verduras (¡trampa! no son «legumbres»: las legumbres son «leguminosas»)',
          peixe: 'pescado (la «x» suena «sh»)',
          meio: 'medio; «meio-dia» es el mediodía',
          falamos: 'hablamos (en Portugal la «s» final suena «sh»: «falamosh»)',
          dizemos: 'decimos',
          sempre: 'siempre',
          fim: 'fin, final',
          limpamos: 'limpiamos (la «s» final suena «sh», como en «falamos»)',
          tudo: 'todo'
        } },

      { id: 'pt-a1-01-l1-a04', type: 'chunks', strand: 'language', minutes: 1.75,
        cards: ['pt-a1-01-c01', 'pt-a1-01-c02', 'pt-a1-01-c03', 'pt-a1-01-c04',
                'pt-a1-01-c05', 'pt-a1-01-c06', 'pt-a1-01-c07', 'pt-a1-01-c08'] },

      { id: 'pt-a1-01-l1-a05', type: 'grammar', strand: 'language', minutes: 1.5,
        title: 'Ser y estar, y «estar a» + verbo',
        explanation: 'Ser (eu sou, tu és, ele/ela é): quién eres y de dónde eres. «Sou o Carlos», «Sou da Colômbia».\n\n' +
                     'Estar (eu estou, tu estás, ele/ela está): dónde estás o cómo estás ahora. «Estou na cozinha», «Estou bem».\n\n' +
                     'Lo que haces en este momento: en Portugal se dice «estar a» + el verbo sin cambiar: «Estou a cortar as cebolas» (estoy cortando las cebollas). En Brasil dicen «estou cortando»; aquí usamos la forma de Portugal.\n\n' +
                     'Entre compañeros de cocina se usa «tu» (és, estás). Con un cliente se suele decir «o senhor» o «a senhora», con el verbo como «ele/ela» (é, está). Y en Portugal es normal poner «o» o «a» delante del nombre: «Sou o Carlos», «Eu sou a Ana».',
        examples: [
          'Sou o Carlos. Sou cozinheiro. (ser: quién eres)',
          'Sou da Colômbia. (ser: de dónde eres)',
          'Estou na cozinha. (estar: dónde estás)',
          'Estou a cortar as cebolas. (ahora mismo: estar a + verbo)',
          'Tu és o novo cozinheiro? (tu, entre compañeros)'
        ] },

      { id: 'pt-a1-01-l1-a06', type: 'choice', strand: 'language', minutes: 0.75,
        items: [
          { id: 'pt-a1-01-l1-a06-1', prompt: 'Eu ___ da Colômbia.',
            options: ['sou', 'estou', 'és'], answer: 'sou',
            why: 'De dónde eres: se usa «ser». Con «eu» es «sou». «És» es para «tu».' },
          { id: 'pt-a1-01-l1-a06-2', prompt: 'Agora (eu) ___ a cortar o pão.',
            options: ['estou', 'sou', 'estás'], answer: 'estou',
            why: 'Lo que haces ahora: «estar a» + verbo. Con «eu» es «estou». «Estás» es para «tu».' }
        ] },

      { id: 'pt-a1-01-l1-a07', type: 'gap', strand: 'language', minutes: 0.75,
        items: [
          { id: 'pt-a1-01-l1-a07-1', prompt: 'Bom dia! ___-me Ana. (chamar)',
            answer: ['Chamo'],
            why: '«Me llamo Ana» es «Chamo-me Ana». En Portugal el «me» va después del verbo, con guion (en Brasil dicen «Me chamo»).' },
          { id: 'pt-a1-01-l1-a07-2', prompt: 'Estou ___ cortar as cebolas.',
            answer: ['a'],
            why: 'En Portugal, lo que haces ahora es estar + «a» + verbo: «Estou a cortar».' }
        ] },

      { id: 'pt-a1-01-l1-a08', type: 'pairs', strand: 'language', minutes: 1,
        voices: ['pt-PT'],
        pairs: [
          { id: 'pt-a1-01-l1-a08-1', a: 'avó', b: 'avô', answer: 'a',
            why: '«avó» (abuela) tiene la o abierta, con la boca más abierta. «avô» (abuelo) tiene la o cerrada.' },
          { id: 'pt-a1-01-l1-a08-2', a: 'pão', b: 'pau', answer: 'a',
            why: '«pão» (pan) es nasal: el aire sale también por la nariz. «pau» (palo) no es nasal.' },
          { id: 'pt-a1-01-l1-a08-3', a: 'mão', b: 'mau', answer: 'b',
            why: '«mau» (malo) no es nasal. «mão» (mano) sí lo es, como «pão».' },
          { id: 'pt-a1-01-l1-a08-4', a: 'vinho', b: 'vinha', answer: 'a',
            why: '«vinho» (vino) termina en un sonido débil, casi «u». «vinha» (viña) termina en una «a» débil y cerrada.' }
        ] },

      { id: 'pt-a1-01-l1-a09', type: 'speak', strand: 'output', minutes: 2,
        prompt: 'Preséntate en voz alta a la jefa de cocina, como Carlos en el diálogo: saluda, di tu nombre y de dónde eres, y despídete.\n' +
                'Bom dia, chef! Chamo-me … Sou da Colômbia. Muito prazer!\n' +
                '(¡Buenos días, chef! Me llamo … Soy de Colombia. ¡Mucho gusto!)',
        prepSeconds: 30, speakSeconds: 60 },

      { id: 'pt-a1-01-l1-a10', type: 'task', strand: 'output', minutes: 2,
        prompt: 'Tarea real: escribe en portugués de Portugal un mensaje corto (unas 25 palabras) a tu nuevo jefe de cocina en Lisboa. Saluda, di tu nombre y de dónde eres, y que empiezas mañana a las nueve. Ayuda: «Começo amanhã às nove.» (Empiezo mañana a las nueve.)',
        minWords: 20 },

      { id: 'pt-a1-01-l1-a11', type: 'shadow', strand: 'fluency', minutes: 2,
        lines: [
          { voice: 'pt-PT', text: 'Bom dia, chef! Chamo-me Carlos.' },
          { voice: 'pt-PT', text: 'Sou da Colômbia. Muito prazer!' },
          { voice: 'pt-PT', text: 'Estou a cortar as cebolas.' },
          { voice: 'pt-PT', text: 'Obrigado, chef! Até amanhã!' }
        ] },

      { id: 'pt-a1-01-l1-a12', type: 'fluency', strand: 'fluency', minutes: 2, mode: 'reread',
        text: 'Bom dia! Chamo-me Carlos. Sou da Colômbia. Sou cozinheiro. Hoje estou na cozinha. Estou a cortar as cebolas. Obrigado, chef! Até amanhã!' }
    ]
  }]
};
