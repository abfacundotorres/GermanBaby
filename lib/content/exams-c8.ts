// Simulacro C1 (8): lectura, escucha y escritura con textos propios (no son materiales oficiales).
// La respuesta correcta va primera en `c`; la pantalla mezcla las opciones.

import type { ListenQuestion } from "../curriculum.ts";
import type { Exam } from "./exams.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const EXAMS_C8: Exam[] = [
  {
    id: "c1-8",
    level: "C1",
    title: "Simulacro C1 · 8",
    lesen: [
      {
        title: "Das Recht auf Unerreichbarkeit",
        text: [
          "In mehreren europäischen Ländern wird derzeit darüber gestritten, ob Beschäftigte ein gesetzliches Recht darauf haben sollten, außerhalb der Arbeitszeit nicht erreichbar zu sein. Befürworter verweisen darauf, dass die ständige Verfügbarkeit per Telefon und E-Mail die Erholung beeinträchtige und langfristig die Gesundheit gefährde.",
          "Gegner halten dem entgegen, ein solches Gesetz sei kaum durchsetzbar und greife zu stark in die Vertragsfreiheit ein. Gerade in Berufen mit unregelmäßigen Zeiten ließen sich klare Grenzen nur schwer ziehen. Zudem schätzten viele Beschäftigte die Flexibilität, die es ihnen erlaube, private Termine tagsüber zu erledigen und dafür abends zu arbeiten.",
          "Arbeitsrechtler plädieren deshalb für differenzierte Lösungen: Statt einer starren Regel könnten Betriebe verbindliche Vereinbarungen treffen, in denen festgelegt wird, wann Erreichbarkeit erwartet werden darf und wann nicht. Entscheidend sei letztlich, dass die Initiative nicht allein bei den Einzelnen liege, die sich ohnehin schwer gegen Erwartungen ihrer Vorgesetzten wehren könnten.",
        ],
        questions: [
          c("¿Qué argumentan los defensores de la medida?", ["Que la disponibilidad constante perjudica el descanso y la salud", "Que aumenta el sueldo", "Que reduce los costos", "Que mejora la productividad"], "«die Erholung beeinträchtige»."),
          c("¿Qué objeción plantean los críticos?", ["Que sería difícil de aplicar y limita la libertad contractual", "Que es muy cara", "Que ya existe", "Que perjudica a los jefes"], "«kaum durchsetzbar»."),
          tf("Según el texto, a muchos empleados les gusta la flexibilidad.", true, "«schätzten viele Beschäftigte die Flexibilität»."),
          c("¿Qué proponen los especialistas en derecho laboral?", ["Acuerdos vinculantes en cada empresa", "Una ley rígida", "No regular nada", "Prohibir el correo"], "«verbindliche Vereinbarungen»."),
          c("¿Por qué no debería recaer la iniciativa solo en cada persona?", ["Porque difícilmente puede oponerse a las expectativas de sus superiores", "Porque no le interesa", "Porque no conoce la ley", "Porque trabaja poco"], "«schwer gegen Erwartungen ihrer Vorgesetzten wehren»."),
          c("¿Cuál es la actitud general del texto?", ["Presenta ambas posturas con matices", "Defiende la ley sin reservas", "Rechaza toda regulación", "Cuenta una anécdota personal"], "Se exponen «Befürworter», «Gegner» y una propuesta intermedia."),
        ],
      },
      {
        title: "Stadtluft macht frei – und krank?",
        text: [
          "Der Studie zufolge leben inzwischen mehr als drei Viertel der Menschen in Deutschland in Städten. Dort sind die Wege kurz, das kulturelle Angebot ist groß, und die Verdienstmöglichkeiten sind besser als auf dem Land. Gleichwohl weisen die Ergebnisse darauf hin, dass Stadtbewohner häufiger unter Stress und Schlafstörungen leiden.",
          "Als Ursachen nennen die Forscher vor allem den Lärm und die geringe Zahl an Grünflächen. Wer in der Nähe eines Parks wohne, empfinde den Alltag als weniger belastend, selbst wenn die Wohnung klein sei. Besonders betroffen seien Menschen, die bei geöffnetem Fenster schlafen müssten, weil sie sich keine Klimaanlage leisten könnten.",
          "Stadtplaner reagieren darauf, indem sie Dächer begrünen und Straßen für Autos sperren. Kritiker bezweifeln jedoch, dass diese Maßnahmen ausreichen, solange die Mieten steigen und Familien an den Stadtrand verdrängt werden. Letztlich hänge der Erfolg davon ab, ob bezahlbarer Wohnraum und Lebensqualität zusammen gedacht würden.",
        ],
        questions: [
          c("¿Qué proporción vive en ciudades?", ["Más de tres cuartos", "La mitad", "Un cuarto", "Casi todos"], "«mehr als drei Viertel»."),
          c("¿Qué problema muestran los resultados?", ["Más estrés y trastornos del sueño", "Más gasto", "Menos trabajo", "Menos amigos"], "«Stress und Schlafstörungen»."),
          c("¿Cuáles son las causas principales?", ["El ruido y la falta de espacios verdes", "El tránsito y el precio", "La contaminación y el calor", "El trabajo y la familia"], "«Lärm und die geringe Zahl an Grünflächen»."),
          tf("Vivir cerca de un parque hace el día a día menos pesado.", true, "«weniger belastend»."),
          c("¿Qué hacen los urbanistas?", ["Poner vegetación en los techos y cerrar calles a los autos", "Construir autopistas", "Bajar los alquileres", "Cerrar los parques"], "«Dächer begrünen und Straßen für Autos sperren»."),
          c("¿Cuál es la duda de los críticos?", ["Que esas medidas no alcancen mientras suban los alquileres", "Que son muy caras", "Que nadie las usa", "Que son ilegales"], "«solange die Mieten steigen»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Interview: Vertrauen in die Wissenschaft",
        setting: "Un periodista entrevista a una sociología sobre la confianza en la ciencia",
        lines: [
          { who: "m", name: "Moderator", de: "Frau Professor Brandt, immer wieder heißt es, das Vertrauen in die Wissenschaft sinke. Stimmt das überhaupt?" },
          { who: "f", name: "Prof. Brandt", de: "Davon kann keine Rede sein. Laut mehreren Umfragen vertraut der Großteil der Bevölkerung den Forschern, gleichwohl gibt es eine laute Minderheit, die das Gegenteil behauptet." },
          { who: "m", name: "Moderator", de: "Woran liegt es dann, dass dieser Eindruck entsteht?" },
          { who: "f", name: "Prof. Brandt", de: "Zum einen verbreiten sich Falschmeldungen in sozialen Netzwerken rasend schnell. Zum anderen verspricht eine Schlagzeile oft mehr, als die Studie hält." },
          { who: "m", name: "Moderator", de: "Tragen auch die Wissenschaftler eine Mitverantwortung?" },
          { who: "f", name: "Prof. Brandt", de: "Unbedingt. Wer Ergebnisse veröffentlicht, sollte deutlich sagen, was sich belegen lässt und was nur vermutet wird. Ein Satz wie «Es dürfte sein» ist ehrlicher als eine falsche Sicherheit." },
          { who: "m", name: "Moderator", de: "Das klingt, als müssten die Forscher besser erklären. Was raten Sie den Lesern?" },
          { who: "f", name: "Prof. Brandt", de: "Quellen zu prüfen und mindestens zwei Berichte zu vergleichen. Und zu akzeptieren, dass sich Wissen verändert, ohne dass jemand gelogen hätte." },
          { who: "m", name: "Moderator", de: "Ein Wort zum Schluss: Wie lässt sich Vertrauen langfristig stärken?" },
          { who: "f", name: "Prof. Brandt", de: "Durch Offenheit. Wer seine Methoden zeigt und Fehler einräumt, gewinnt mehr Glaubwürdigkeit, als er verliert." },
        ],
        questions: [
          c("¿Qué responde sobre la caída de confianza?", ["Que es falso: la mayoría confía en los investigadores", "Que es cierto", "Que depende del país", "Que no hay datos"], "«Davon kann keine Rede sein»."),
          c("¿Qué causa el efecto de desconfianza?", ["Las noticias falsas y los titulares exagerados", "Los errores de los laboratorios", "Los precios", "La falta de estudios"], "«Falschmeldungen» y «Schlagzeile»."),
          c("¿Qué deberían hacer los científicos al publicar?", ["Diferenciar lo comprobado de lo supuesto", "Evitar los medios", "Publicar menos", "Simplificarlo todo"], "«was sich belegen lässt und was nur vermutet wird»."),
          fi("¿Cuántos informes recomienda comparar como mínimo?", ["2", "zwei"], "«mindestens zwei Berichte»."),
          tf("La entrevistada dice que el conocimiento cambia porque alguien miente.", false, "«ohne dass jemand gelogen hätte»."),
          c("¿Cómo se fortalece la confianza a largo plazo?", ["Con transparencia y admitiendo errores", "Con más dinero", "Con leyes", "Con menos publicaciones"], "«Durch Offenheit»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un comentario para una revista: en tu ciudad se discute si se deben prohibir los autos en el centro. Presentá tu postura, sopesá argumentos a favor y en contra, respondé a una objeción y proponé una solución intermedia. Usá fórmulas de concesión (obgleich, gleichwohl, selbst wenn), estilo indirecto y al menos un verbo funcional (in Betracht ziehen, in Kauf nehmen, zur Sprache bringen).",
      focus: ["klare These und Struktur", "Konzessivsätze (obgleich, gleichwohl, selbst wenn)", "Funktionsverbgefüge", "Kompromiss im Schluss mit Abwägung"],
      minSentences: 12,
      hint: "Tesis, argumentos con concesiones, objeción con respuesta, solución intermedia y cierre ponderado; variá estructuras y registro formal.",
    },
  },
];
