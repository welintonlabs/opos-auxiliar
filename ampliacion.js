// Apartados del programa del Bloque I (BOE-A-2026-24839) que faltaban.
// Redactado a partir de los textos oficiales consultados el 28-11-2026.
// capitulo(tema, título, fichas, preguntas)
//   ficha: [título, texto, hueco, hueco…]  hueco: [trozo con la respuesta entre corchetes, falsa, falsa]
//   pregunta: [enunciado, CORRECTA, falsa, falsa, falsa, explicación]  (la app baraja las opciones)
{
const capitulo=(t,titulo,fichas,preguntas)=>{
 const L=window.LECCIONES[t],P=window.PREGUNTAS,desde=L.f.length,primera=P.length;
 fichas.forEach(([h,x,...huecos])=>{L.f.push([h,x]);window.HUECOS[t].push(...huecos)});
 preguntas.forEach(([q,bien,a,b,c,e])=>P.push([t,q,[bien,a,b,c],0,e]));
 window.CAPITULOS[t].push([titulo,fichas.map((_,i)=>desde+i),preguntas.map((_,i)=>primera+i)]);
};

capitulo(1,'Características, principios y deberes',[
 ['Cómo es la Constitución','Es una norma escrita en un solo texto, con 169 artículos. Su reforma exige mayorías reforzadas, reguladas en los artículos 167 y 168.',
  ['exige mayorías [reforzadas]','simples','relativas']],
 ['Unidad y autonomía','Artículo 2: la Constitución se fundamenta en la indisoluble unidad de la Nación española y reconoce y garantiza el derecho a la autonomía de las nacionalidades y regiones y la solidaridad entre todas ellas.',
  ['en la indisoluble [unidad]','soberanía','diversidad'],['y la [solidaridad] entre todas','competencia','jerarquía']],
 ['Principios del artículo 9.3','La Constitución garantiza la legalidad, la jerarquía normativa, la publicidad de las normas, la irretroactividad de las sancionadoras no favorables, la seguridad jurídica, la responsabilidad y la interdicción de la arbitrariedad de los poderes públicos.',
  ['interdicción de la [arbitrariedad]','retroactividad','publicidad'],['la [jerarquía normativa], la publicidad','autonomía financiera','descentralización']],
 ['El fundamento del orden político','Artículo 10: son fundamento del orden político y de la paz social la dignidad de la persona, sus derechos inviolables, el libre desarrollo de la personalidad y el respeto a la ley y a los derechos de los demás.',
  ['la [dignidad] de la persona','igualdad','nacionalidad']],
 ['Deberes constitucionales','Defender a España (artículo 30), contribuir al sostenimiento de los gastos públicos (artículo 31) y trabajar (artículo 35). El sistema tributario no puede tener alcance confiscatorio.',
  ['Defender a España (artículo [30])','31','35'],['alcance [confiscatorio]','recaudatorio','progresivo']]
],[
 ['Según el art. 9.3, ¿cuál NO es un principio que garantice la Constitución?','La gratuidad de la Administración','La jerarquía normativa','La seguridad jurídica','La publicidad de las normas','Art. 9.3: legalidad, jerarquía, publicidad, irretroactividad, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.'],
 ['¿Qué deber recoge el artículo 31 de la Constitución?','Contribuir al sostenimiento de los gastos públicos','Defender a España','Trabajar','Votar en las elecciones','Art. 31.1: todos contribuirán según su capacidad económica.'],
 ['Según el art. 2, la Constitución se fundamenta en:','La indisoluble unidad de la Nación española','La soberanía de las Comunidades Autónomas','La separación de poderes','La unidad de mercado','Art. 2 CE.'],
 ['Según el art. 10.1, es fundamento del orden político y de la paz social:','La dignidad de la persona','El pluralismo sindical','La autonomía local','La libertad de empresa','Art. 10.1 CE.']
]);

capitulo(2,'Funciones del Rey y del Tribunal Constitucional',[
 ['Funciones del Rey','Artículo 62: sanciona y promulga las leyes, convoca y disuelve las Cortes, convoca elecciones y referéndum, y propone el candidato a Presidente del Gobierno.',
  ['Artículo [62]','56','65'],['[sanciona y promulga] las leyes','redacta y vota','enmienda y aprueba']],
 ['Mando y gracia','El Rey tiene el mando supremo de las Fuerzas Armadas y ejerce el derecho de gracia, que no puede autorizar indultos generales.',
  ['el mando [supremo]','delegado','operativo'],['indultos [generales]','particulares','parciales']],
 ['El Rey en el exterior','Artículo 63: acredita a los embajadores, manifiesta el consentimiento del Estado en los tratados y, previa autorización de las Cortes Generales, declara la guerra y hace la paz.',
  ['previa autorización de [las Cortes Generales]','el Gobierno','el Consejo de Estado']],
 ['Competencias del Tribunal Constitucional','Artículo 161: conoce del recurso de inconstitucionalidad contra normas con fuerza de ley, del recurso de amparo y de los conflictos de competencia entre el Estado y las Comunidades Autónomas o entre estas.',
  ['recurso de [inconstitucionalidad]','casación','alzada'],['conflictos de [competencia]','jurisdicción militar','familia']],
 ['Quién puede recurrir','Recurso de inconstitucionalidad: Presidente del Gobierno, Defensor del Pueblo, 50 Diputados, 50 Senadores y órganos ejecutivos y Asambleas autonómicas. Amparo: quien tenga interés legítimo, el Defensor del Pueblo y el Ministerio Fiscal.',
  ['[50] Diputados','25','70'],['Defensor del Pueblo y el [Ministerio Fiscal]','Consejo de Estado','Tribunal de Cuentas']]
],[
 ['¿Cuál NO es una función del Rey según el art. 62?','Aprobar los proyectos de ley','Sancionar y promulgar las leyes','Ejercer el derecho de gracia','El mando supremo de las Fuerzas Armadas','Art. 62 CE. Aprobar proyectos de ley corresponde al Consejo de Ministros.'],
 ['Para declarar la guerra, el Rey necesita:','Autorización previa de las Cortes Generales','Autorización del Tribunal Constitucional','Un referéndum','Informe del Consejo de Estado','Art. 63.3 CE.'],
 ['¿Cuántos Diputados pueden interponer un recurso de inconstitucionalidad?','50','25','70','35','Art. 162.1 a) CE.'],
 ['¿Quién NO está legitimado para el recurso de inconstitucionalidad?','Un ciudadano particular','El Defensor del Pueblo','El Presidente del Gobierno','50 Senadores','Art. 162.1 CE. El particular puede recurrir en amparo.']
]);

capitulo(3,'Atribuciones y organización de las Cámaras',[
 ['Qué hacen las Cortes','Artículo 66: ejercen la potestad legislativa del Estado, aprueban sus Presupuestos y controlan la acción del Gobierno. Son inviolables.',
  ['la potestad [legislativa]','reglamentaria','judicial'],['Son [inviolables]','consultivas','irrenunciables']],
 ['Garantías de sus miembros','Diputados y Senadores tienen inviolabilidad por sus opiniones e inmunidad: solo pueden ser detenidos en flagrante delito. Sus causas las juzga la Sala de lo Penal del Tribunal Supremo.',
  ['en [flagrante delito]','caso de querella','periodo de vacaciones'],['la Sala de lo [Penal]','Civil','Militar']],
 ['Organización interna','Cada Cámara aprueba su Reglamento por mayoría absoluta y elige a su Presidente y a su Mesa. Funcionan en Pleno y por Comisiones.',
  ['Reglamento por mayoría [absoluta]','simple','de 2/3'],['en Pleno y por [Comisiones]','Delegaciones','Ponencias judiciales']],
 ['Lo que no se delega','No pueden aprobarse por Comisiones delegadas la reforma constitucional, las cuestiones internacionales, las leyes orgánicas y de bases y los Presupuestos Generales del Estado.',
  ['leyes orgánicas y de [bases]','presupuestos locales','ordenanzas']],
 ['Diputación Permanente y acuerdos','En cada Cámara hay una Diputación Permanente de al menos 21 miembros. Para adoptar acuerdos debe asistir la mayoría de los miembros. El voto es personal e indelegable.',
  ['al menos [21] miembros','15','31'],['personal e [indelegable]','secreto','revocable']]
],[
 ['La Diputación Permanente se compone como mínimo de:','21 miembros','15 miembros','25 miembros','31 miembros','Art. 78.1 CE.'],
 ['¿Qué puede aprobar una Comisión Legislativa Permanente por delegación?','Un proyecto de ley ordinaria','Una reforma constitucional','Una ley orgánica','Los Presupuestos Generales','Art. 75.2 y 75.3 CE.'],
 ['Durante su mandato, los Diputados solo pueden ser detenidos:','En caso de flagrante delito','Con autorización del Gobierno','Por orden del Defensor del Pueblo','Tras una moción de censura','Art. 71.2 CE.'],
 ['Los Reglamentos de las Cámaras requieren en su votación final:','Mayoría absoluta','Mayoría simple','Mayoría de 3/5','Mayoría de 2/3','Art. 72.1 CE.']
]);

capitulo(4,'La organización judicial',[
 ['Cuatro órdenes','La Ley Orgánica del Poder Judicial regula los órdenes civil, penal, contencioso-administrativo y social. El civil conoce además de lo no atribuido a otro orden.',
  ['civil, penal, contencioso-administrativo y [social]','mercantil','fiscal'],['El [civil] conoce además','penal','social']],
 ['Qué tribunales hay','Artículo 26 de la LOPJ: jueces de paz, Tribunales de Instancia, Audiencias Provinciales, Tribunales Superiores de Justicia, Tribunal Central de Instancia, Audiencia Nacional y Tribunal Supremo.',
  ['Tribunales de [Instancia]','Casación','Cuentas'],['Audiencias [Provinciales]','Municipales','Comarcales']],
 ['El Ministerio Fiscal','Promueve la justicia en defensa de la legalidad, los derechos de los ciudadanos y el interés público. Actúa con unidad de actuación y dependencia jerárquica, y con legalidad e imparcialidad.',
  ['dependencia [jerárquica]','funcional del juez','territorial'],['legalidad e [imparcialidad]','oportunidad','autonomía']]
],[
 ['Según la LOPJ, ¿cuál NO es un tribunal del Poder Judicial?','El Tribunal Constitucional','El Tribunal de Instancia','La Audiencia Provincial','La Audiencia Nacional','Art. 26 LOPJ. El Tribunal Constitucional no forma parte del Poder Judicial.'],
 ['El Ministerio Fiscal actúa según los principios de:','Unidad de actuación y dependencia jerárquica','Independencia de cada fiscal frente a los demás','Oportunidad y descentralización','Colegialidad y rotación','Art. 124.2 CE.'],
 ['¿Qué orden conoce de las materias no atribuidas a otro?','El civil','El penal','El social','El contencioso-administrativo','Art. 9.2 LOPJ.']
]);

capitulo(5,'Presidente, Consejo de Ministros y cese',[
 ['El Presidente del Gobierno','Representa al Gobierno, establece su programa político y propone al Rey la disolución de las Cámaras, previa deliberación del Consejo de Ministros.',
  ['previa deliberación del [Consejo de Ministros]','Consejo de Estado','Congreso'],['[Representa] al Gobierno','Juzga','Elige']],
 ['El nombramiento de los ministros','Los demás miembros del Gobierno son nombrados y separados por el Rey, a propuesta de su Presidente (artículo 100).',
  ['nombrados y separados por [el Rey]','el Congreso','el Senado'],['(artículo [100])','98','99']],
 ['El Consejo de Ministros','Es el órgano colegiado del Gobierno. Aprueba los proyectos de ley, el de Presupuestos, los Reales Decretos-leyes y los Legislativos. Declara el estado de alarma y el de excepción, y propone al Congreso el de sitio.',
  ['órgano [colegiado]','unipersonal','consultivo'],['propone al Congreso el de [sitio]','guerra','emergencia']],
 ['Cuándo cesa el Gobierno','Cesa tras las elecciones generales, por pérdida de la confianza parlamentaria, o por dimisión o fallecimiento del Presidente (artículo 101). Sigue en funciones hasta que tome posesión el nuevo.',
  ['(artículo [101])','98','113'],['Sigue en [funciones]','excedencia','suspenso']]
],[
 ['¿Cuál NO es causa de cese del Gobierno?','El fin del periodo de sesiones','La celebración de elecciones generales','El fallecimiento de su Presidente','La pérdida de la confianza parlamentaria','Art. 101.1 CE.'],
 ['¿Quién aprueba el proyecto de Presupuestos Generales del Estado?','El Consejo de Ministros','El Congreso','El Presidente del Gobierno en solitario','El Tribunal de Cuentas','Art. 5 Ley 50/1997. Las Cortes aprueban después la ley.'],
 ['Los ministros son nombrados por:','El Rey, a propuesta del Presidente del Gobierno','El Congreso, por mayoría simple','El Presidente del Gobierno directamente','El Senado','Art. 100 CE.']
]);

capitulo(6,'Los 17 objetivos, uno a uno',[
 ['Del 1 al 6','1 fin de la pobreza; 2 hambre cero; 3 salud y bienestar; 4 educación de calidad; 5 igualdad de género; 6 agua limpia y saneamiento.',
  ['[2] hambre cero','1','3'],['[3] salud y bienestar','4','6'],['[6] agua limpia','7','14']],
 ['Del 7 al 12','7 energía asequible y no contaminante; 8 trabajo decente y crecimiento económico; 9 industria, innovación e infraestructura; 10 reducción de las desigualdades; 11 ciudades y comunidades sostenibles; 12 producción y consumo responsables.',
  ['[7] energía asequible','6','9'],['[8] trabajo decente','9','10'],['[11] ciudades','9','12']],
 ['Del 13 al 17','13 acción por el clima; 14 vida submarina; 15 vida de ecosistemas terrestres; 16 paz, justicia e instituciones sólidas; 17 alianzas para lograr los objetivos.',
  ['[14] vida submarina','15','13'],['[15] vida de ecosistemas','14','16'],['[17] alianzas','16','15']]
],[
 ['El ODS 3 es:','Salud y bienestar','Hambre cero','Agua limpia y saneamiento','Educación de calidad','ODS 3: salud y bienestar.'],
 ['El ODS 11 es:','Ciudades y comunidades sostenibles','Producción y consumo responsables','Acción por el clima','Reducción de las desigualdades','ODS 11: ciudades sostenibles.'],
 ['El ODS 17 es:','Alianzas para lograr los objetivos','Paz, justicia e instituciones sólidas','Vida submarina','Fin de la pobreza','ODS 17: alianzas.'],
 ['«Agua limpia y saneamiento» es el ODS:','6','7','14','3','ODS 6.']
]);

capitulo(7,'Límites al acceso y buen gobierno',[
 ['A quién obliga','Las normas de transparencia se aplican a las Administraciones estatal, autonómica y local, a la Seguridad Social y a otras entidades del sector público (artículo 2).',
  ['(artículo [2])','12','14']],
 ['Límites al acceso','El acceso puede limitarse si perjudica, entre otros, a la seguridad nacional, la defensa, las relaciones exteriores, la seguridad pública o la protección del medio ambiente (artículo 14).',
  ['(artículo [14])','17','20'],['entre otros, a la [seguridad nacional]','publicidad institucional','participación ciudadana']],
 ['Cómo se aplican los límites','Los límites deben aplicarse de forma justificada y proporcionada, valorando si hay un interés superior que justifique el acceso.',
  ['justificada y [proporcionada]','automática','absoluta']],
 ['Buen gobierno','En el Estado, el título de buen gobierno se aplica a los miembros del Gobierno, Secretarios de Estado y demás altos cargos (artículo 25). El artículo 26 fija sus principios.',
  ['(artículo [25])','24','14'],['El artículo [26] fija','23','33']]
],[
 ['Los límites al derecho de acceso se recogen en el artículo:','14','12','20','24','Art. 14 Ley 19/2013.'],
 ['¿Cuál NO figura como límite al acceso en el art. 14?','El interés periodístico','La defensa','La seguridad pública','La protección del medio ambiente','Art. 14.1 Ley 19/2013.'],
 ['La aplicación de los límites al acceso debe ser:','Justificada y proporcionada','Automática','Autorizada siempre por un juez','Sometida a referéndum','Art. 14.2 Ley 19/2013.'],
 ['Los principios de buen gobierno están en el artículo:','26','14','17','5','Art. 26 Ley 19/2013.']
]);

capitulo(8,'Funciones de cada órgano',[
 ['Los Ministerios','La Administración General del Estado se organiza en Presidencia del Gobierno y Ministerios (artículo 57). Todo Ministerio tiene una Subsecretaría y, dependiendo de ella, una Secretaría General Técnica.',
  ['(artículo [57])','55','61'],['tiene una [Subsecretaría]','Secretaría de Estado','Delegación']],
 ['Ministros y Secretarios de Estado','El Ministro dirige su Departamento y ejerce la potestad reglamentaria en sus materias. El Secretario de Estado responde directamente de la ejecución de la acción del Gobierno en un sector específico.',
  ['la potestad [reglamentaria]','legislativa','judicial'],['de la [ejecución] de la acción','aprobación','fiscalización']],
 ['Secretario general técnico','Depende del Subsecretario y se ocupa de los servicios comunes que se le atribuyan y, en todo caso, de producción normativa, asistencia jurídica y publicaciones.',
  ['Depende del [Subsecretario]','Ministro','Director general'],['asistencia jurídica y [publicaciones]','recaudación','contratación exterior']],
 ['Directores y Subdirectores generales','El Director general gestiona una o varias áreas del Ministerio. El Subdirector general es el responsable inmediato de los proyectos asignados y de la gestión ordinaria.',
  ['El [Subdirector general] es el responsable','Secretario general','Subsecretario']]
],[
 ['¿De quién depende el Secretario general técnico?','Del Subsecretario','Del Secretario de Estado','Del Director general','Del Delegado del Gobierno','Art. 65.1 Ley 40/2015.'],
 ['¿Quién ejerce la potestad reglamentaria en las materias de su Departamento?','El Ministro','El Subsecretario','El Director general','El Secretario general','Art. 61 Ley 40/2015.'],
 ['¿Con qué órgano cuenta en todo caso un Ministerio?','Una Subsecretaría','Una Secretaría de Estado','Una Secretaría general','Una Delegación','Art. 58.2 Ley 40/2015.']
]);

capitulo(9,'Cómo nacen las Comunidades; municipio e isla',[
 ['Acceso a la autonomía','Artículo 143: pueden constituirse en Comunidad Autónoma las provincias limítrofes con características comunes, los territorios insulares y las provincias con entidad regional histórica.',
  ['Artículo [143]','137','151'],['las provincias [limítrofes]','costeras','despobladas']],
 ['La iniciativa autonómica','En el artículo 143 corresponde a las Diputaciones interesadas u órgano interinsular y a dos terceras partes de los municipios. El artículo 151 exige tres cuartas partes de los municipios y referéndum.',
  ['a [dos terceras] partes','cuatro quintas','una quinta'],['exige [tres cuartas] partes','dos terceras','cuatro quintas']],
 ['Instituciones autonómicas','En el modelo del artículo 152 hay una Asamblea Legislativa, un Consejo de Gobierno y un Presidente elegido por la Asamblea y nombrado por el Rey.',
  ['elegido por [la Asamblea]','el Senado','el Gobierno central']],
 ['Municipio y Diputación','El municipio es la entidad local básica; sus elementos son el territorio, la población y la organización. En toda Diputación hay Presidente, Vicepresidentes, Junta de Gobierno y Pleno.',
  ['el territorio, la [población] y la organización','bandera','hacienda'],['Junta de Gobierno y [Pleno]','Asamblea vecinal','Consejo Consultivo']],
 ['Las islas','En Canarias, los Cabildos Insulares son los órganos de gobierno, administración y representación de cada isla.',
  ['los [Cabildos] Insulares','Parlamentos','Ayuntamientos']]
],[
 ['Los elementos del municipio son:','Territorio, población y organización','Territorio, presupuesto y escudo','Población, ordenanzas y alcalde','Término, padrón y hacienda','Art. 11.2 Ley 7/1985.'],
 ['¿Qué artículo permite constituirse en Comunidad a las provincias limítrofes con características comunes?','143','137','149','152','Art. 143.1 CE.'],
 ['El Presidente autonómico del modelo del art. 152 es nombrado por:','El Rey','El Presidente del Gobierno','El Senado','El Delegado del Gobierno','Art. 152.1 CE.'],
 ['En Canarias, el órgano de gobierno de cada isla es:','El Cabildo Insular','La Diputación provincial','El Consejo comarcal','La Mancomunidad','Art. 41 Ley 7/1985.']
]);

capitulo(10,'Las siete instituciones y sus funciones',[
 ['Las instituciones','Parlamento Europeo, Consejo Europeo, Consejo, Comisión, Tribunal de Justicia, Banco Central Europeo y Tribunal de Cuentas (artículo 13 del TUE).',
  ['(artículo [13] del TUE)','15','17'],['Banco Central Europeo y [Tribunal de Cuentas]','Defensor del Pueblo Europeo','Comité de las Regiones']],
 ['Parlamento y Consejo','Ejercen juntos la función legislativa y la presupuestaria. El Parlamento elige al Presidente de la Comisión y no pasa de 750 miembros más el Presidente.',
  ['la función legislativa y la [presupuestaria]','judicial','monetaria'],['no pasa de [750] miembros','705','720']],
 ['Cómo decide el Consejo','El Consejo decide por mayoría cualificada, salvo cuando los Tratados dispongan otra cosa.',
  ['por mayoría [cualificada]','simple','absoluta']],
 ['Comisión y Tribunal de Justicia','La Comisión promueve el interés general, vela por los Tratados y ejecuta el presupuesto. El Tribunal de Justicia de la UE comprende el Tribunal de Justicia, el Tribunal General y los tribunales especializados.',
  ['ejecuta el [presupuesto]','Derecho penal','mandato del Parlamento'],['el Tribunal [General]','Federal','de Apelación']]
],[
 ['¿Cuál NO es una institución de la UE según el art. 13 del TUE?','El Comité de las Regiones','El Banco Central Europeo','El Tribunal de Cuentas','El Consejo Europeo','Art. 13.1 TUE.'],
 ['¿Quién elige al Presidente de la Comisión?','El Parlamento Europeo','El Consejo de la UE','El Tribunal de Justicia','El Banco Central Europeo','Art. 14.1 TUE.'],
 ['Como regla general, el Consejo decide por:','Mayoría cualificada','Unanimidad','Mayoría simple','Mayoría de 3/5','Art. 16.3 TUE.'],
 ['¿Quién ejecuta el presupuesto de la Unión?','La Comisión','El Parlamento Europeo','El Tribunal de Cuentas','El Consejo Europeo','Art. 17.1 TUE.']
]);

capitulo(11,'Interesados, revisión de oficio y lesividad',[
 ['Quién es interesado','Quien promueve el procedimiento, quien tiene derechos que puedan resultar afectados y quien, con intereses legítimos afectados, se persone antes de la resolución definitiva (artículo 4).',
  ['(artículo [4])','3','53'],['se [persone] antes','registre','abstenga']],
 ['Revisión de oficio','Artículo 106: en cualquier momento la Administración puede declarar de oficio la nulidad de actos nulos, previo dictamen favorable del Consejo de Estado u órgano autonómico equivalente.',
  ['dictamen [favorable]','no vinculante','verbal'],['del [Consejo de Estado]','Tribunal de Cuentas','Defensor del Pueblo']],
 ['Declaración de lesividad','Para impugnar ante los tribunales un acto favorable anulable, la Administración lo declara antes lesivo para el interés público. No puede hacerlo pasados 4 años (artículo 107).',
  ['pasados [4] años','2','6'],['(artículo [107])','106','112']],
 ['Qué se puede recurrir','Alzada y reposición caben contra resoluciones y contra actos de trámite que decidan el fondo, impidan seguir, causen indefensión o un perjuicio irreparable. La reposición es potestativa.',
  ['La reposición es [potestativa]','obligatoria','judicial'],['un perjuicio [irreparable]','económico','leve']]
],[
 ['La revisión de oficio de un acto nulo exige dictamen favorable de:','El Consejo de Estado u órgano autonómico equivalente','El Tribunal Constitucional','El Tribunal de Cuentas','El Defensor del Pueblo','Art. 106.1 Ley 39/2015.'],
 ['La declaración de lesividad no puede adoptarse pasados:','4 años','1 año','2 años','6 años','Art. 107.2 Ley 39/2015.'],
 ['El recurso de reposición es:','Potestativo','Obligatorio antes de cualquier otro','Judicial','Propio de actos que no agotan la vía administrativa','Art. 123 Ley 39/2015.'],
 ['¿Quién es interesado en un procedimiento?','Quien lo promueve como titular de derechos o intereses legítimos','Cualquier ciudadano que lo conozca','El funcionario que lo instruye','Quien lea el anuncio en el BOE','Art. 4.1 Ley 39/2015.']
]);

capitulo(11,'El recurso contencioso-administrativo',[
 ['Qué controla','La actuación de las Administraciones sujeta al Derecho Administrativo, las disposiciones inferiores a la ley y los Decretos legislativos que excedan la delegación (artículo 1 de la Ley 29/1998).',
  ['disposiciones inferiores a la [ley]','Constitución','directiva'],['los Decretos [legislativos] que excedan','leyes orgánicas','tratados']],
 ['Actividad impugnable','Se admite contra disposiciones generales y contra actos expresos y presuntos que pongan fin a la vía administrativa.',
  ['actos expresos y [presuntos]','políticos','privados']],
 ['Capacidad y legitimación','Tienen capacidad procesal quienes la tengan según la Ley de Enjuiciamiento Civil y también los menores para los derechos que puedan ejercer solos. Están legitimadas las personas con un derecho o interés legítimo.',
  ['también los [menores]','extranjeros no residentes','jubilados'],['un derecho o interés [legítimo]','patrimonial','general']],
 ['Representación y defensa','Ante órganos unipersonales el Procurador es voluntario y el Abogado obligatorio. Ante órganos colegiados son obligatorios Procurador y Abogado.',
  ['el Abogado [obligatorio]','voluntario','innecesario'],['Ante órganos [colegiados] son','consultivos','administrativos']]
],[
 ['Ante un órgano unipersonal es obligatorio actuar con:','Abogado','Procurador','Notario','Gestor administrativo','Art. 23.1 Ley 29/1998.'],
 ['Ante un órgano colegiado son necesarios:','Procurador y Abogado','Solo Abogado','Solo Procurador','Ninguno de los dos','Art. 23.2 Ley 29/1998. Los funcionarios tienen excepciones en cuestiones de personal.'],
 ['La ley que regula la jurisdicción contencioso-administrativa es la:','Ley 29/1998','Ley 39/2015','Ley 40/2015','Ley 19/2013','Ley 29/1998, de 13 de julio.'],
 ['El contencioso conoce de los Decretos legislativos cuando:','Exceden los límites de la delegación','Siempre','Nunca','Los sanciona el Rey','Art. 1.1 Ley 29/1998.']
]);

capitulo(12,'Obligaciones y delegado de protección de datos',[
 ['Responsabilidad del responsable','Debe aplicar medidas técnicas y organizativas para garantizar y poder demostrar que cumple el Reglamento (artículo 24).',
  ['y poder [demostrar]','ocultar','delegar'],['(artículo [24])','30','37']],
 ['Registro de actividades','Cada responsable lleva un registro de las actividades de tratamiento, que recoge entre otros datos sus fines (artículo 30).',
  ['lleva un [registro] de las actividades','archivo histórico','censo'],['(artículo [30])','24','33']],
 ['Seguridad','El responsable y el encargado aplican medidas de seguridad adecuadas al riesgo (artículo 32).',
  ['adecuadas al [riesgo]','presupuesto','tamaño de la plantilla'],['(artículo [32])','37','24']],
 ['Delegado de protección de datos','Es obligatorio, entre otros casos, cuando trata datos una autoridad u organismo público, salvo los tribunales en su función judicial (artículo 37).',
  ['salvo los [tribunales]','ayuntamientos','ministerios'],['(artículo [37])','33','30']]
],[
 ['¿Debe designar delegado de protección de datos un organismo público?','Sí, salvo los tribunales en su función judicial','No, nunca','Solo si tiene más de 250 empleados','Solo si se lo pide la Agencia','Art. 37.1 a) RGPD.'],
 ['El registro de actividades de tratamiento está en el artículo:','30','24','32','37','Art. 30 RGPD.'],
 ['Las medidas de seguridad deben ser adecuadas:','Al riesgo','Al presupuesto','Al número de empleados','A la antigüedad de los datos','Art. 32 RGPD.']
]);

capitulo(13,'Carrera, interinos y situaciones',[
 ['Funcionarios de carrera','Tienen nombramiento legal, relación estatutaria regulada por el Derecho Administrativo y servicios de carácter permanente (artículo 9).',
  ['de carácter [permanente]','temporal','eventual'],['(artículo [9])','8','10']],
 ['Interinos','Se nombran por razones justificadas de necesidad y urgencia, con carácter temporal, para funciones propias de funcionarios de carrera (artículo 10).',
  ['necesidad y [urgencia]','confianza','antigüedad'],['(artículo [10])','9','12']],
 ['Planificación de efectivos','La planificación de recursos humanos busca la eficacia de los servicios y la eficiencia económica, dimensionando y distribuyendo bien los efectivos (artículo 69).',
  ['(artículo [69])','70','76']],
 ['Servicios especiales','Pasan a esta situación, por ejemplo, quienes son nombrados miembros del Gobierno o altos cargos (artículo 87).',
  ['(artículo [87])','88','90']],
 ['Suspensión de funciones','El suspenso queda privado de sus funciones y derechos. Pierde el puesto si la suspensión supera los 6 meses (artículo 90).',
  ['supera los [6] meses','3','12'],['(artículo [90])','89','96']]
],[
 ['La suspensión determina la pérdida del puesto cuando excede de:','6 meses','3 meses','1 año','2 años','Art. 90.1 TREBEP.'],
 ['Los funcionarios interinos se nombran por razones de:','Necesidad y urgencia','Confianza','Antigüedad','Libre designación política','Art. 10.1 TREBEP.'],
 ['Un funcionario nombrado alto cargo pasa a la situación de:','Servicios especiales','Excedencia voluntaria','Suspensión de funciones','Servicio en otras Administraciones','Art. 87.1 TREBEP.'],
 ['La planificación de recursos humanos se regula en el artículo:','69','70','76','85','Art. 69 TREBEP.']
]);

capitulo(14,'Derechos, deberes, indemnizaciones y sanciones',[
 ['Derechos individuales','Entre ellos: la inamovilidad en la condición de funcionario de carrera, el desempeño efectivo de las funciones, la carrera y promoción, las retribuciones y las indemnizaciones (artículo 14).',
  ['la [inamovilidad] en la condición','movilidad','rotación'],['(artículo [14])','52','95']],
 ['Indemnizaciones','Los funcionarios perciben las indemnizaciones correspondientes por razón del servicio (artículo 28).',
  ['por razón del [servicio]','antigüedad','grupo'],['(artículo [28])','23','24']],
 ['Deberes y conducta','Artículo 52: desempeñar las tareas con diligencia y velar por los intereses generales, con principios como objetividad, integridad, neutralidad, imparcialidad, confidencialidad y transparencia.',
  ['Artículo [52]','14','96'],['integridad, [neutralidad]','lealtad política','rentabilidad']],
 ['Sanciones','Entre ellas: separación del servicio (solo por faltas muy graves), suspensión firme de funciones hasta 6 años y traslado forzoso (artículo 96).',
  ['solo por faltas [muy graves]','graves','leves'],['hasta [6] años','3','10']]
],[
 ['La separación del servicio solo puede sancionar faltas:','Muy graves','Graves','Leves','De cualquier clase','Art. 96.1 a) TREBEP.'],
 ['La suspensión firme de funciones puede durar como máximo:','6 años','3 años','4 años','10 años','Art. 96.1 c) TREBEP.'],
 ['¿Cuál es un derecho individual del art. 14?','La inamovilidad en la condición de funcionario de carrera','Elegir libremente cualquier puesto','Fijar la propia retribución','No ser evaluado','Art. 14 a) TREBEP.'],
 ['Los deberes y principios de conducta empiezan en el artículo:','52','14','76','96','Art. 52 TREBEP.']
]);

capitulo(15,'Contenido y estructura del presupuesto',[
 ['Qué son','Los Presupuestos son la expresión cifrada, conjunta y sistemática de los derechos y obligaciones a liquidar en el ejercicio por el sector público estatal (artículo 32 de la Ley 47/2003).',
  ['expresión [cifrada], conjunta','aproximada','política'],['(artículo [32] de','33','40']],
 ['El ejercicio y el contenido','El ejercicio presupuestario coincide con el año natural (artículo 34). Hay presupuestos limitativos y presupuestos estimativos, según la entidad (artículo 33).',
  ['con el año [natural]','académico','agrícola'],['presupuestos [estimativos]','sancionadores','privados']],
 ['Estructura de los gastos','Los gastos se clasifican, entre otras formas, por clasificación orgánica, por programas y económica (artículo 40).',
  ['clasificación [orgánica]','geográfica','alfabética'],['por [programas]','meses','funcionarios'],['(artículo [40])','33','73']]
],[
 ['El ejercicio presupuestario coincide con:','El año natural','El curso académico','La legislatura','El periodo de sesiones','Art. 34.1 Ley 47/2003.'],
 ['¿Cuál es una clasificación de los gastos del art. 40?','La clasificación por programas','La clasificación alfabética','La clasificación por antigüedad','La clasificación por votaciones','Art. 40 Ley 47/2003: orgánica, por programas y económica, entre otras.'],
 ['La definición legal de los Presupuestos está en el artículo:','32','40','73','140','Art. 32 Ley 47/2003.']
]);

capitulo(16,'Conceptos clave de igualdad y apoyo',[
 ['Discriminación directa e indirecta','Directa: trato menos favorable por razón de sexo. Indirecta: una disposición, criterio o práctica aparentemente neutros que deja en desventaja a personas de un sexo sin justificación (LO 3/2007, artículo 6).',
  ['aparentemente [neutros]','ilegales','directos'],['(LO 3/2007, artículo [6])','3','14']],
 ['Violencia de género','La LO 1/2004 actúa contra la violencia que ejercen los hombres sobre las mujeres que son o han sido sus cónyuges o parejas, aun sin convivencia.',
  ['aun sin [convivencia]','denuncia','sentencia']],
 ['Igualdad de trato','El artículo 2 de la ley integral de igualdad de trato la reconoce a toda persona con independencia de su nacionalidad, edad o residencia legal.',
  ['o residencia [legal]','fiscal','temporal']],
 ['Discapacidad: principios','Entre ellos: dignidad y autonomía, vida independiente, no discriminación, igualdad de oportunidades y accesibilidad universal (RDL 1/2013, artículo 3).',
  ['vida [independiente]','tutelada','institucional'],['accesibilidad [universal]','limitada','condicionada']],
 ['Servicios de dependencia','El Catálogo incluye prevención, promoción de la autonomía personal, teleasistencia, ayuda a domicilio y centros de día y de noche, entre otros (artículo 15 de la ley de dependencia).',
  ['personal, [teleasistencia]','vivienda protegida','becas'],['ayuda a [domicilio]','distancia','la contratación']]
],[
 ['Una práctica aparentemente neutra que pone en desventaja a un sexo, sin justificación, es:','Discriminación indirecta','Discriminación directa','Acción positiva','Presencia equilibrada','Art. 6.2 LO 3/2007.'],
 ['Para aplicar la LO 1/2004 entre pareja o expareja, ¿se exige convivencia?','No, se aplica aun sin convivencia','Sí, siempre','Sí, al menos un año','Solo si hay matrimonio','Art. 1.1 LO 1/2004.'],
 ['¿Cuál es un servicio del Catálogo de dependencia?','La teleasistencia','La vivienda protegida','Las becas de estudio','La pensión de jubilación','Art. 15 Ley 39/2006.'],
 ['¿Cuál es un principio del RDL 1/2013?','La vida independiente','La tutela obligatoria','La separación en centros','La gratuidad fiscal','Art. 3 RDL 1/2013.']
]);
}
