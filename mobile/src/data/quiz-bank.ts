import type { QuizQuestion } from './expanded-content';

export type EnglishLevel = QuizQuestion['level'];
type Template = (index: number) => Omit<QuizQuestion, 'level'>;

const names=['Marta','Leo','Sara','Daniel','Emma','Noah','Lucía','Tom','Sofía','Alex'];
const places=['Lima','Cusco','Madrid','London','Quito','Bogotá','Dublin','Toronto','Sydney','New York'];
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','weekdays','weekends','school days'];
const objects=['the report','the email','the project','the article','the room','the application','the lesson','the order','the document','the plan'];
const verbs=[['write','wrote','written'],['see','saw','seen'],['take','took','taken'],['choose','chose','chosen'],['speak','spoke','spoken'],['drive','drove','driven'],['eat','ate','eaten'],['give','gave','given'],['forget','forgot','forgotten'],['break','broke','broken']];
const q=(prompt:string,options:string[],answer:number,explanation:string)=>({prompt,options,answer,explanation});

const templates:Record<EnglishLevel,Template[]>={
  A1:[
    i=>q(`${names[i]} ___ English every ${days[i]}.`,['study','studies','studying','is study'],1,'La tercera persona singular añade -s o -es.'),
    i=>q(`___ ${names[i]} live in ${places[i]}?`,['Do','Does','Is','Has'],1,'Con tercera persona y un verbo léxico usamos does + forma base.'),
    i=>q(`${names[i]} and I ___ classmates.`,['am','is','are','be'],2,'Dos personas, incluida I, equivalen a we y usan are.'),
    i=>q(`I need ___ ${['umbrella','apple','orange','hour','answer','email','idea','address','egg','appointment'][i]}.`,['a','an','the one','many'],1,'Se usa an antes de un sonido vocálico.'),
    i=>q(`${names[i]} is my friend. ___ is very kind.`,['He/She','Him/Her','His/Hers','Their'],0,'Se necesita un pronombre sujeto.'),
    i=>q(`Our class is ___ ${days[i]}.`,['at','on','in','to'],1,'Los días y fechas llevan on.'),
    i=>q(`${names[i]} can ___ very well.`,['swims','to swim','swim','swimming'],2,'Después de can usamos la forma base sin to.'),
    i=>q(`There ___ ${i+2} chairs in the room.`,['is','are','has','be'],1,'There are introduce entidades plurales.'),
  ],
  A2:[
    i=>q(`${names[i]} ___ to ${places[i]} last year.`,['goes','went','has gone','was go'],1,'Un momento pasado terminado exige past simple.'),
    i=>q(`At eight yesterday, I ___ ${objects[i]}.`,['finished','was finishing','am finishing','have finish'],1,'Past continuous muestra una actividad en progreso en un momento pasado.'),
    i=>q(`${places[i]} is ___ than my town.`,['big','bigger','the biggest','more big'],1,'Los adjetivos cortos forman el comparativo con -er.'),
    i=>q(`Look at those clouds over ${places[i]}! It ___.`,['rains','is going to rain','will to rain','rained'],1,'Going to expresa una predicción basada en evidencia.'),
    i=>q(`We do not have ___ time to finish ${objects[i]}.`,['many','much','a few','several'],1,'Time es incontable y usa much.'),
    i=>q(`${names[i]} has lived here ___ ${2015+i}.`,['for','since','during','ago'],1,'Since introduce el punto de inicio.'),
    i=>q(`You ___ check ${objects[i]} before sending it.`,['should','would have','used','can to'],0,'Should se usa para dar consejo.'),
    i=>q(`${names[i]} enjoys ___ about ${places[i]}.`,['to read','read','reading','reads'],2,'Enjoy va seguido de una forma en -ing.'),
  ],
  B1:[
    i=>q(`I have never ___ ${verbs[i][0]} that before.`,[verbs[i][0],verbs[i][1],verbs[i][2],`${verbs[i][0]}ing`],2,'Present perfect usa have + participio.'),
    i=>q(`By the time ${names[i]} arrived, we ___ ${objects[i]}.`,['finished','had finished','have finished','were finish'],1,'Past perfect indica anterioridad respecto de otro momento pasado.'),
    i=>q(`If I had more time, I ___ ${objects[i]} again.`,['review','will review','would review','would have reviewed'],2,'Segundo condicional: if + past, would + base.'),
    i=>q(`${objects[i][0].toUpperCase()+objects[i].slice(1)} ___ every ${days[i]}.`,['checks','is checked','is checking','has check'],1,'La pasiva presente usa am/is/are + participio.'),
    i=>q(`${names[i]} is the person ___ helped me in ${places[i]}.`,['which','whose','who','where'],2,'Who introduce una relativa referida a una persona.'),
    i=>q(`${names[i]} said that ${names[i]} ___ busy.`,['is','was','will','has'],1,'En estilo indirecto, is normalmente retrocede a was.'),
    i=>q(`Could you tell me where ${objects[i]} ___?`,['is','is it','does it be','it is?'],0,'Las preguntas indirectas conservan el orden afirmativo.'),
    i=>q(`Although ${names[i]} was tired, ___ continued working.`,['because','but','he/she','despite'],2,'Although ya introduce el contraste y necesita una cláusula completa.'),
  ],
  B2:[
    i=>q(`${names[i]} ___ on ${objects[i]} for three hours.`,['works','has been working','had work','is worked'],1,'Present perfect continuous enfatiza duración hasta ahora.'),
    i=>q(`By next ${days[i]}, we ___ ${objects[i]}.`,['complete','will complete','will have completed','completed'],2,'Future perfect marca algo terminado antes de un punto futuro.'),
    i=>q(`If ${names[i]} had left earlier, ___ the train.`,['would catch','would have caught','will catch','caught'],1,'Tercer condicional: would have + participio.'),
    i=>q(`I wish I ___ more about ${objects[i]}.`,['know','knew','will know','have knowing'],1,'Wish + past expresa una situación presente deseada.'),
    i=>q(`${names[i]} ___ forgotten the meeting; the calendar was clear.`,['must','might have','should to have','can have'],1,'Might have expresa una posibilidad pasada.'),
    i=>q(`I am having ${objects[i]} ___.`,['check','checked','to check','checking me'],1,'Have something done usa objeto + participio.'),
    i=>q(`${names[i]} is believed ___ in ${places[i]}.`,['living','to live','that lives','live'],1,'La pasiva de reporting verb usa to-infinitive.'),
    i=>q(`Not only ___ ${objects[i]}, but she also presented it.`,['she wrote','did she write','she did wrote','wrote she'],1,'Not only al inicio exige inversión auxiliar-sujeto.'),
  ],
  C1:[
    i=>q(`Only after reading ${objects[i]} ___ the problem.`,['we understood','did we understand','we did understood','understood we'],1,'Only + expresión inicial provoca inversión.'),
    i=>q(`What ${names[i]} needs ___ more reliable evidence.`,['are','is','have','being'],1,'Una wh-cleft singular normalmente concuerda con is.'),
    i=>q(`If I had moved to ${places[i]}, I ___ there now.`,['would live','would have lived','will live','lived'],0,'Condicional mixto: condición pasada y resultado presente.'),
    i=>q(`${objects[i][0].toUpperCase()+objects[i].slice(1)}, ___ carefully, revealed the error.`,['reviewing','having been reviewed','has reviewed','was reviewing it'],1,'La cláusula participial pasiva perfecta expresa anterioridad.'),
    i=>q(`It is essential that ${names[i]} ___ informed.`,['is','was','be','will be'],2,'El subjuntivo formal usa la forma base be.'),
    i=>q(`${objects[i][0].toUpperCase()+objects[i].slice(1)} is useful, ___ somewhat incomplete.`,['albeit','despite','even it','whereas'],0,'Albeit introduce una concesión compacta.'),
    i=>q(`The findings are ___ with research from ${places[i]}.`,['consistent','capable','dependent to','relevant of'],0,'La colocación correcta es consistent with.'),
    i=>q(`Choose the cautious claim about ${objects[i]}.`,['It definitely proves the point.','It may suggest a broader pattern.','It is obviously unquestionable.','Everyone must accept it.'],1,'May suggest expresa cautela académica.'),
  ],
  C2:[
    i=>q(`Had ${names[i]} been informed, ___ attended.`,['would have','would','had','will have'],0,'La inversión equivale a If + past perfect.'),
    i=>q(`Choose the best nominalisation of “They analysed ${objects[i]} carefully.”`,[`Their careful analysis of ${objects[i]}`,`Their analysing careful ${objects[i]}`,`${objects[i]} carefully analysed them`,'They did a careful analyse'],0,'Analysis es el sustantivo y careful funciona como adjetivo.'),
    i=>q(`${names[i]} can solve the problem, and I ___.`,['can too','do so can','can solve it so','am too can'],0,'El auxiliar sustituye el predicado recuperable.'),
    i=>q(`Little ___ how important ${objects[i]} would become.`,['we knew','did we know','we did knew','knew we'],1,'Little con sentido negativo al inicio exige inversión.'),
    i=>q(`The explanation of ${objects[i]} was deliberately ___.`,['equivocal','ubiquitous','meticulous of','substantiate'],0,'Equivocal significa ambiguo o abierto a interpretaciones.'),
    i=>q(`Choose the most appropriate academic wording for ${objects[i]}.`,['This proves everything.','The evidence appears to lend support to this interpretation.','Obviously, nobody can disagree.','This totally settles it.'],1,'Appears to y lend support calibran la certeza.'),
    i=>q(`Choose the sentence without a dangling modifier.`,[`After reviewing ${objects[i]}, ${names[i]} revised it.`,`After reviewing ${objects[i]}, several errors were obvious.`,`To improve ${objects[i]}, more time was needed by it.`,`Having read ${objects[i]}, the conclusion appeared.`],0,'El sujeto debe ser quien realiza la acción de la cláusula participial.'),
    i=>q(`The evidence from ${places[i]} does not ___ the claim.`,['substantiate','substantial','substantiation','substantially'],0,'Tras does not se requiere un verbo en forma base.'),
  ],
};

function generatedFor(level:EnglishLevel):QuizQuestion[]{
  return templates[level].flatMap(template=>Array.from({length:10},(_,index)=>({...template(index),level})));
}

export function buildQuizBank(existing:QuizQuestion[]):Record<EnglishLevel,QuizQuestion[]>{
  return (['A1','A2','B1','B2','C1','C2'] as EnglishLevel[]).reduce((bank,level)=>{
    const explicit=existing.filter(question=>question.level===level);
    const unique=[...explicit,...generatedFor(level)].filter((question,index,all)=>all.findIndex(item=>item.prompt===question.prompt)===index);
    let reinforcement=0;
    while(unique.length<100){
      const source=explicit[reinforcement%explicit.length]??generatedFor(level)[reinforcement%80];
      unique.push({...source,prompt:`Consolidación ${level} ${reinforcement+1}: ${source.prompt}`});
      reinforcement++;
    }
    bank[level]=unique.slice(0,100);
    return bank;
  },{} as Record<EnglishLevel,QuizQuestion[]>);
}

export function randomQuizSession(bank:QuizQuestion[],size=30):QuizQuestion[]{
  const shuffled=[...bank];
  for(let index=shuffled.length-1;index>0;index--){
    const target=Math.floor(Math.random()*(index+1));
    [shuffled[index],shuffled[target]]=[shuffled[target],shuffled[index]];
  }
  return shuffled.slice(0,size);
}
