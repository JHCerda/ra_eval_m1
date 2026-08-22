// Base de datos estructurada con el contenido íntegro del PDF
const quizData = [
    {
        id: 1,
        question: "01/10 ¿Cuál es el periodo máximo de permanencia fuera del entorno habitual para que una actividad sea considerada turismo según la Organización Mundial del Turismo?",
        options: { A: "A. Noventa días", B: "B. Seis meses", C: "C. Un año consecutivo", D: "D. Dos años" },
        hint: "Recuerde el límite temporal estándar que diferencia a un viajero de un residente a largo plazo.",
        correct: "C",
        feedback: {
            A: "Respuesta incorrecta. Este es un límite común para visas de turista en muchos países, pero no es el límite temporal de la definición académica de turismo.",
            B: "Respuesta incorrecta. Aunque seis meses entran en el rango, el límite técnico definido por la Organización Mundial del Turismo es un año completo.",
            C: "Respuesta correcta. ¡Exacto! La definición de la Organización Mundial del Turismo establece que el viaje y la permanencia deben ser por un periodo consecutivo inferior a un año.",
            D: "Respuesta incorrecta. Superar el año de estancia suele cambiar la categorización de la persona de turista a residente temporal o migrante.",
        }
    },
    {
        id: 2,
        question: "02/10 Para los Monotributistas que deseen ser Promotores Independientes, ¿qué código de actividad deben declarar ante ARCA?",
        options: { A: "A. [801900]", B: "B. [791101]", C: "C. [751234]", D: "D. [791909]" },
        hint: "El código empieza con los dígitos 791.",
        correct: "D",
        feedback: {
            A: "Respuesta incorrecta Este código pertenece a un rubro distinto y no permitiría la emisión correcta de facturas por asesoría de viajes.",
            B: "Respuesta incorrecta Este código no corresponde a los servicios de apoyo turístico especificados en los requisitos para promotores.",
            C: "Respuesta incorrecta Este es un número aleatorio que no guarda relación con la clasificación de actividades económicas de turismo.",
            D: "Respuesta correcta ¡Exacto! Este código identifica específicamente los Servicios Complementarios De Apoyo Turístico N.C.P. requeridos para facturar comisiones."
        }
    },
    {
        id: 3,
        question: "03/10 ¿Qué característica de los servicios turísticos impide que estos puedan ser almacenados o inventariados para su venta posterior?",
        options: { A: "A. Perecibilidad", B: "B. Estacionalidad", C: "C. Intangibilidad", D: "D. Variabilidad"  },
        hint: "Piense en lo que sucede con una habitación de hotel que no se alquila una noche específica.",
        correct: "A",
        feedback: {
            A: "Respuesta correcta ¡Exacto! La perecibilidad implica que si un servicio no se consume en el momento de su producción (como un asiento de avión vacío), se pierde definitivamente.",
            B: "Respuesta incorrecta. La estacionalidad se refiere a los picos de demanda en ciertas fechas, no a la naturaleza perecedera del inventario.",
            C: "Respuesta incorrecta. La intangibilidad trata sobre la naturaleza no física del servicio, mientras que la imposibilidad de guardarlo es un concepto temporal.",
            D: "Respuesta incorrecta. La variabilidad se refiere a los cambios en la calidad del servicio, no a la imposibilidad de guardarlo.",
        }
    },
    {
        id: 4,
        question: "04/10 ¿Cuál es la función principal del consultor de viajes cuando gestiona documentación y pagos por cuenta del cliente?",
        options: { A: "A. Promocionar", B: "B. Diseñar", C: "C. Intermediar",D: "D. Asesorar", },
        hint: "Esta función implica actuar como el nexo operativo entre el viajero y el prestador del servicio.",
        correct: "C",
        feedback: {
            A: "Respuesta incorrecta. La promoción es una tarea de marketing digital o ventas, no la gestión administrativa de la reserva.",
            B: "Respuesta incorrecta. Diseñar implica la creación, organización y promoción de la experiencia turística desde cero.",
            C: "Respuesta correcta. ¡Exacto! La intermediación es el proceso de actuar como puente entre el cliente y el proveedor para concretar reservas y transacciones.",
            D: "Respuesta incorrecta. Asesorar se enfoca en brindar información y conocimientos sobre destinos y requisitos sanitarios.",
        }
    },
    {
        id: 5,
        question: "05/10 ¿En qué se basa principalmente la estrategia de Yield Management según el material?",
        options: { A: "A. En la conducta del cliente aplicando restricciones y beneficios", B: "B. En las características físicas del producto", C: "C. En la eliminación total de las escalas en vuelos", D: "D. En el pago exclusivo a través de tarjetas de crédito" },
        hint: "Considere qué factor externo (el usuario) motiva el cambio en las restricciones de venta.",
        correct: "A",
        feedback: {
            A: "Respuesta correcta. ¡Exacto! El Yield Management busca inducir la compra analizando el comportamiento del usuario y ajustando las condiciones.",
            B: "Respuesta incorrecta. Centrarse en las características del producto es más propio de la evolución hacia el Revenue Management.",
            C: "Respuesta incorrecta. Las escalas son una particularidad comercial de los aéreos, pero no definen la base del Yield Management.",
            D: "Respuesta incorrecta. Aunque el pago es parte del proceso, esta estrategia se centra en la gestión de la demanda y el precio, no en el método de pago."
        }
    },
    {
        id: 6,
        question: "06/10 Según la estructura vista de Ricale, ¿qué plataforma se utiliza para la autogestión de servicios que NO son aéreos?",
        options: { A: "A. StayRED", B: "B. GDS-Direct", C: "C. DMC-Portal", D: "D. FlyRED" },
        hint: "El nombre de esta plataforma evoca la idea de 'permanencia' o 'estadía' en inglés.",
        correct: "A",
        feedback: {
            A: "Respuesta correcta. ¡Exacto! StayRED es la herramienta destinada a hoteles, autos, cruceros, traslados y excursiones.",
            B: "Respuesta incorrecta. El GDS es un sistema de distribución global utilizado por los proveedores, pero Ricale tiene sus propias interfaces.",
            C: "Respuesta incorrecta. DMC es un término para operadores locales, no es el nombre de la plataforma de autogestión mencionada.",
            D: "Respuesta incorrecta. FlyRED es la plataforma dedicada exclusivamente a la autogestión de tickets aéreos."
        }
    },
    {
        id: 7,
        question: "07/10 ¿Qué implica el 'Carácter Indisociable' de los servicios turísticos?",
        options: { A: "A. Que la calidad depende únicamente del precio pagado", B: "B. Que la producción y el consumo ocurren simultáneamente con el cliente", C: "C. Que los proveedores no pueden trabajar con intermediarios", D: "D. Que el servicio puede ser probado antes de comprarlo" },
        hint: "Piense en la relación temporal entre el momento en que se presta el servicio y el momento en que se recibe.",
        correct: "B",
        feedback: {
            A: "Respuesta incorrecta. La calidad depende de múltiples factores subjetivos y del entorno, no solo del valor monetario.",
            B: "Respuesta correcta. ¡Exacto! A diferencia de un producto físico que se fabrica y luego se vende, el servicio se crea mientras el cliente lo vive.",
            C: "Respuesta incorrecta. La estructura del sistema turístico depende fuertemente de la colaboración entre proveedores e intermediarios.",
            D: "Respuesta incorrecta. Debido a la intangibilidad, el servicio no puede probarse físicamente de antemano."
        }
    },
    {
        id: 8,
        question: "08/10 ¿Cuál de los siguientes es un ejemplo de un Ente Regulador mencionado en el sistema turístico?",
        options: { A: "A. IATA", B: "B. OTA", C: "C. GDS", D: "D. DMC" },
        hint: "Busque las siglas de la organización que agrupa a las líneas aéreas a nivel mundial.",
        correct: "A",
        feedback: {
            A: "Respuesta correcta. ¡Exacto! IATA (Asociación Internacional de Transporte Aéreo) es uno de los principales entes que regulan la aviación comercial.",
            B: "Respuesta incorrecta. Las OTAs son agencias de viajes online que funcionan como intermediarios, no como reguladores.",
            C: "Respuesta incorrecta. Los GDS son proveedores tecnológicos de distribución, no entidades reguladoras gubernamentales o internacionales.",
            D: "Respuesta incorrecta. Un DMC es un proveedor de servicios en destino, operando bajo las reglas de otros entes."
        }
    },
    {
        id: 9,
        question: "09/10 Dentro de la evolución al Revenue Management, ¿qué elemento permite al cliente personalizar su viaje añadiendo servicios extras?",
        options: { A: "A. UATP", B: "B. Stop Over", C: "C. Ancillaries", D:"D. PNR"  },
        hint: "Este término en inglés se refiere a productos auxiliares o complementarios.",
        correct: "C",
        feedback: {
            A: "Respuesta incorrecta. UATP es una forma de pago específica de la industria, no un servicio adicional de personalización.",
            B: "Respuesta incorrecta. Un Stop Over es una parada técnica o voluntaria en una ruta aérea, considerada parte del itinerario principal.",
            C: "Respuesta correcta. ¡Exacto! Los ancillaries son servicios adicionales (como selección de asiento o equipaje extra) que complementan el producto principal.",
            D: "Respuesta incorrecta. El PNR es el registro del nombre del pasajero o código de reserva, no un servicio en sí mismo.",
        }
    },
    {
        id: 10,
        question: "10/10 ¿Qué sector de la estructura de Ricale se encarga de la liquidación de comisiones a los promotores?",
        options: { A: "A. Operaciones por Productos", B: "B. Gestión Comercial", C: "C. Marketing Digital", D: "D. Administración" },
        hint: "Es el área responsable de las tareas contables y el flujo de dinero de la organización.",
        correct: "D",
        feedback: {
            A: "Respuesta incorrecta. Este sector se encarga de las cotizaciones, reservas y postventa de los servicios.",
            B: "Respuesta incorrecta. Este sector se enfoca en el soporte al cliente y la relación comercial inicial.",
            C: "Respuesta incorrecta. Su función es la promoción y posicionamiento de la marca, no la gestión financiera de comisiones.",
            D: "Respuesta correcta. ¡Exacto! El departamento de administración gestiona la facturación, pagos a proveedores y el pago de comisiones."
        }
    }
];

// Variables de Control de Estado de la Aplicación
let currentQuestionIndex = 0;
// Array para registrar qué opción seleccionó el usuario en cada pregunta (null de fábrica)
let userAnswers = new Array(quizData.length).fill(null);

// Elementos del DOM
const container = document.getElementById('quiz-question-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');
const scoreText = document.getElementById('score-text');

// Función que renderiza únicamente la pregunta activa
function renderCurrentQuestion() {
    const item = quizData[currentQuestionIndex];
    const savedAnswer = userAnswers[currentQuestionIndex];

    let html = `
        <div class="question-card">
            <p class="question-text">${item.question}</p>

            <div class="options-container">
                ${['A', 'B', 'C', 'D'].map(letter => {
                    const isChecked = savedAnswer === letter ? 'checked' : '';
                    return `
                        <label class="option-label" id="label-${letter}">
                            <input type="radio" name="current-option" value="${letter}" ${isChecked} onchange="saveSelection('${letter}')">
                            ${item.options[letter]}
                        </label>
                    `;
                }).join('')}
            </div>
            
            <div class="hint-wrapper">
                <button class="hint-toggle-btn" onclick="toggleHint()">💡 Pista</button>
            
                <div id="hint-box" class="hint-box" style="display: none;">
                <p class="hint-text">${item.hint}</p>
                </div>
            </div>
            
            <div id="instant-feedback" class="feedback-box hidden"></div>
        </div>
    `;

    container.innerHTML = html;
    updateNavigationButtons();
}

// Alternar visibilidad de la pista
function toggleHint() {
    const hintBox = document.getElementById('hint-box');
    if (hintBox.style.display === "none") {
        hintBox.style.display = "block";
    } else {
        hintBox.style.display = "none";
    }
}

// Almacenar temporalmente la opción que el alumno elija
function saveSelection(letter) {
    userAnswers[currentQuestionIndex] = letter;
}

// Administrar los estados de los botones de navegación inferior
function updateNavigationButtons() {
    // Control de botón anterior
    prevBtn.disabled = currentQuestionIndex === 0;

    // Control de botón siguiente / finalizar
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.textContent = "Finalizar Cuestionario";
        nextBtn.classList.add('finish-style');
    } else {
        nextBtn.textContent = "Siguiente →";
        nextBtn.classList.remove('finish-style');
    }
}

// Procesar el movimiento entre preguntas o gatillar el resultado final
function handleNext() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        renderCurrentQuestion();
    } else {
        // Si estábamos en la última pregunta, procesamos la corrección total
        displayFinalResults();
    }
}

function handlePrev() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderCurrentQuestion();
    }
}

// Calcular puntaje y estructurar la corrección exhaustiva basada en el PDF
function displayFinalResults() {
    // Ocultar componentes de navegación y de preguntas únicas
    container.style.display = "none";
    document.querySelector('.navigation-container').style.display = "none";

    let score = 0;
    let finalSummaryHtml = `<h2>Revisión de respuestas:</h2>`;

    quizData.forEach((item, index) => {
        const userChoice = userAnswers[index];
        const isCorrect = userChoice === item.correct;
        
        if (isCorrect) score++;

        finalSummaryHtml += `
            <div class="result-card" style="border-left: 5px solid ${isCorrect ? '#28a745' : '#dc3545'}; min-hight: 200px">
                <p class="question-text">${item.question}</p>
                <p><strong>Tu respuesta:</strong> ${userChoice ? item.options[userChoice] : '<span style="color:#dc3545;">No respondida</span>'}</p>
                
                <div class="feedback-box ${isCorrect ? 'correct-style' : 'incorrect-style'}" style="display:block;">
                    ${userChoice ? item.feedback[userChoice] : '⚠️ ' + item.feedback[item.correct]}
                </div>
            </div>
        `;
    });

    // Inyectar resultados y sumario en la caja final
    scoreText.innerHTML = `<h3>Puntaje final: ${score} / ${quizData.length} (Nota: ${(score / quizData.length * 10).toFixed(1)} / 10)</h3>`;
    resultContainer.insertAdjacentHTML('beforeend', finalSummaryHtml);
    resultContainer.classList.remove('hidden');
}

// Controladores de eventos de inicialización
prevBtn.addEventListener('click', handlePrev);
nextBtn.addEventListener('click', handleNext);
window.addEventListener('DOMContentLoaded', renderCurrentQuestion);