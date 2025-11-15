class GameManager {
    constructor() {
        this.screens = {
            'welcome': document.getElementById('welcome-screen'),
            'python-importance': document.getElementById('python-importance'),
            'story': document.getElementById('story-screen'),
            'theory': document.getElementById('theory-screen'),
            'level-1-intro': document.getElementById('level-1-intro-screen'),
            'level-2-intro': document.getElementById('level-2-intro-screen'),
            'level-3-intro': document.getElementById('level-3-intro-screen'),
            'level-4-intro': document.getElementById('level-4-intro-screen'),
            'level-5-intro': document.getElementById('level-5-intro-screen'),
            'level-6-intro': document.getElementById('level-6-intro-screen'),
            'quiz': document.getElementById('quiz-screen'),
            'challenge': document.getElementById('challenge-screen'),
            'level-complete': document.getElementById('level-complete-screen')
        };
        
this.currentLevel = 1;
        this.levels = [
            { id: 1, name: 'Fundamentos de Python', unlocked: true },
            { id: 2, name: 'Bucles y controles de flujo', unlocked: false },
            { id: 3, name: 'Condiciones y lógica', unlocked: false },
            { id: 4, name: 'Variables y tipos', unlocked: false },
            { id: 5, name: 'Funciones y entrada de datos', unlocked: false },
            { id: 6, name: 'Depuración de errores', unlocked: false }
        ];

        this.quizData = {
            1: [
                { question: "¿Qué imprime este código?<br><pre><code>print(\"Hola\" * 3)</code></pre>", options: ["HolaHolaHola", "Hola*3", "Hola 3", "Hola Hola Hola"], correct: 0 },
                { question: "¿Qué pasa con este código?<br><pre><code># print(\"Listo para correr\")</code></pre>", options: ["Imprime el mensaje", "Muestra un error", "No imprime nada", "Repite el mensaje"], correct: 2 },
                { question: "Si escribes:<br><pre><code>print(\"¡A toda velocidad!\")</code></pre><br>¿Qué ocurre?", options: ["Se imprime el texto", "Da error", "El texto se repite", "El programa no corre"], correct: 0 },
                { question: "¿Qué hace el comando print()?", options: ["Guarda información", "Muestra texto o resultados", "Borra datos", "Repite una acción"], correct: 1 },
                { question: "¿Qué imprimirá esto?<br><pre><code>print(5 + 5)</code></pre>", options: ["55", "10", "\"5 + 5\"", "Error"], correct: 1 },
                { question: "¿Qué pasa aquí?<br><pre><code>print(\"5\" + \"5\")</code></pre>", options: ["55", "10", "Error", "\"10\""], correct: 0 },
                { question: "En Python, ¿para qué sirve el símbolo #?", options: ["Multiplicar", "Hacer comentarios", "Dividir", "Crear texto"], correct: 1 },
                { question: "¿Qué imprime este código?<br><pre><code>print(\"Meta\" , \"final\")</code></pre>", options: ["Meta final", "\"Meta final\"", "Meta,final", "Error"], correct: 0 },
                { question: "¿Cuál es la función principal para mostrar algo en pantalla?", options: ["write()", "display()", "print()", "show()"], correct: 2 },
                { question: "¿Qué tipo de lenguaje es Python?", options: ["De bajo nivel", "De alto nivel", "De máquina", "Binario"], correct: 1 }
            ],
            2: [
                { question: "¿Qué hace un bucle \"for\"?", options: ["Ejecuta algo una sola vez", "Repite acciones", "Borra variables", "Detiene el código"], correct: 1 },
                { question: "¿Qué imprime?<br><pre><code>for i in range(3):<br>    print(\"🏎️\")</code></pre>", options: ["Una vez", "Tres veces", "Cuatro veces", "Error"], correct: 1 },
                { question: "En range(5), ¿cuántas vueltas da el auto?", options: ["4", "5", "6", "0"], correct: 1 },
                { question: "¿Qué tipo de bucle se repite mientras una condición es verdadera?", options: ["if", "for", "while", "loop"], correct: 2 },
                { question: "¿Qué imprime?<br><pre><code>for vuelta in range(2):<br>    print(\"Vuelta\", vuelta)</code></pre>", options: ["Vuelta 1", "Vuelta 0 y 1", "Vuelta 2", "Error"], correct: 1 },
                { question: "¿Qué pasa si el bucle while nunca cambia su condición?", options: ["Se repite para siempre", "Da error", "Solo corre una vez", "No inicia"], correct: 0 },
                { question: "¿Qué palabra se usa para salir de un bucle?", options: ["stop", "break", "exit", "quit"], correct: 1 },
                { question: "¿Qué hace \"continue\"?", options: ["Detiene todo", "Salta una vuelta y sigue", "Reinicia el bucle", "Cierra el programa"], correct: 1 },
                { question: "¿Qué hace este código?<br><pre><code>for i in range(3):<br>    pass</code></pre>", options: ["Error", "No hace nada", "Imprime algo", "Se repite 0 veces"], correct: 1 },
                { question: "¿Qué palabra se usa para definir un bucle infinito?", options: ["while True", "for forever", "loop()", "endless"], correct: 0 }
            ],
            3: [
                { question: "¿Qué palabra se usa para crear una función?", options: ["func", "def", "make", "run"], correct: 1 },
                { question: "¿Qué hace este código?<br><pre><code>def arrancar():<br>    print(\"Motor encendido\")</code></pre>", options: ["Ejecuta el mensaje", "Crea una función", "Da error", "Imprime vacío"], correct: 1 },
                { question: "¿Cómo se llama la función anterior?", options: ["run()", "arrancar()", "motor()", "print()"], correct: 1 },
                { question: "¿Qué hace esto?<br><pre><code>arrancar()</code></pre>", options: ["Crea la función", "Llama a la función", "Detiene la función", "La borra"], correct: 1 },
                { question: "¿Qué significa input()?", options: ["Salida", "Entrada de datos", "Error", "Bucle"], correct: 1 },
                { question: "¿Qué hace este código?<br><pre><code>nombre = input(\"Tu nombre: \")</code></pre>", options: ["Imprime el nombre", "Pide al usuario que escriba", "Da error", "Repite el texto"], correct: 1 },
                { question: "Si el usuario escribe \"Mari\", ¿qué guarda la variable?", options: ["\"Mari\"", "Mari sin comillas", "Nada", "Error"], correct: 0 },
                { question: "¿Qué devuelve una función si no tiene \"return\"?", options: ["Nada (None)", "Cero", "Error", "Texto"], correct: 0 },
                { question: "¿Qué hace return?", options: ["Termina el programa", "Envía un resultado", "Repite algo", "Bucle"], correct: 1 },
                { question: "¿Qué ocurre si llamas una función que no existe?", options: ["Error", "Nada", "La crea automáticamente", "Imprime vacío"], correct: 0 }
            ],
            4: [
                { question: "¿Qué hace una condición?", options: ["Detiene el código", "Toma decisiones", "Borra variables", "Repite acciones"], correct: 1 },
                { question: "¿Qué imprime?<br><pre><code>if 10 > 5:<br>    print(\"Avanza\")</code></pre>", options: ["Avanza", "Error", "No imprime", "10 > 5"], correct: 0 },
                { question: "¿Qué palabra sigue si la primera condición no se cumple?", options: ["next", "else", "elif", "end"], correct: 1 },
                { question: "¿Qué significa elif?", options: ["Si no", "Si no, pero... otra condición", "Final", "Error"], correct: 1 },
                { question: "¿Qué imprime?<br><pre><code>velocidad = 100<br>if velocidad > 120:<br>    print(\"Muy rápido\")<br>else:<br>    print(\"Velocidad segura\")</code></pre>", options: ["Muy rápido", "Velocidad segura", "Error", "100"], correct: 1 },
                { question: "¿Qué operador lógico significa \"y\"?", options: ["or", "and", "not", "if"], correct: 1 },
                { question: "¿Qué significa \"or\"?", options: ["Y", "O", "Negar", "Ninguno"], correct: 1 },
                { question: "¿Qué imprime?<br><pre><code>if not True:<br>    print(\"Frenar\")<br>else:<br>    print(\"Seguir\")</code></pre>", options: ["Frenar", "Seguir", "Error", "Nada"], correct: 1 },
                { question: "En un \"if\", ¿qué parte se ejecuta solo si es verdadera?", options: ["La del else", "El bloque del if", "Ninguna", "Ambas"], correct: 1 },
                { question: "¿Qué pasa si no se cumple ninguna condición?", options: ["Error", "No se ejecuta nada", "Se repite", "Se reinicia"], correct: 1 }
            ],
            5: [
                { question: "¿Qué es una variable?", options: ["Un bucle", "Un valor que puede cambiar", "Una función", "Un error"], correct: 1 },
                { question: "¿Cuál de estas es una variable válida?", options: ["2nombre", "nombre_2", "nombre-2", "print"], correct: 1 },
                { question: "¿Qué tipo de dato es 3.14?", options: ["int", "float", "string", "bool"], correct: 1 },
                { question: "¿Qué tipo de dato es \"Python\"?", options: ["string", "int", "bool", "float"], correct: 0 },
                { question: "¿Qué tipo de dato es True?", options: ["int", "bool", "str", "float"], correct: 1 },
                { question: "¿Qué tipo de dato es 45?", options: ["float", "int", "string", "bool"], correct: 1 },
                { question: "¿Qué pasa si haces esto?<br><pre><code>velocidad = 100<br>velocidad = \"Rápido\"</code></pre>", options: ["Error", "Se cambia el valor", "Se borra", "Da advertencia"], correct: 1 },
                { question: "¿Qué hace la función type()?", options: ["Cambia el tipo", "Muestra el tipo de dato", "Borra", "Convierte texto"], correct: 1 },
                { question: "¿Cómo conviertes un número a texto?", options: ["str()", "int()", "float()", "text()"], correct: 0 },
                { question: "¿Cómo conviertes texto a número entero?", options: ["str()", "int()", "float()", "bool()"], correct: 1 }
            ],
            6: [
                { question: "¿Qué imprime este código?<br><pre><code>x = [1, 2, 3]<br>print(x[1:])</code></pre>", options: ["[1, 2]", "[2, 3]", "[1, 2, 3]", "[3]"], correct: 1 },
                { question: "¿Qué resultado tiene este código?<br><pre><code>for i in range(3):<br>    print(i, end=\"-\")</code></pre>", options: ["0-1-2-", "012", "0 1 2", "i-i-i"], correct: 0 },
                { question: "¿Qué muestra este programa?<br><pre><code>def carrera(vuelta):<br>    if vuelta == 1:<br>        return \"¡Acelera!\"<br>    else:<br>        return \"Mantén el ritmo\"<br><br>print(carrera(2))</code></pre>", options: ["¡Acelera!", "Mantén el ritmo", "vuelta = 2", "Error"], correct: 1 },
                { question: "¿Cuál es el valor final de puntos?<br><pre><code>puntos = 0<br>for i in range(3):<br>    puntos += i</code></pre>", options: ["6", "3", "2", "3"], correct: 3 },
                { question: "¿Qué hace este código?<br><pre><code>autos = [\"Rojo\", \"Azul\", \"Verde\"]<br>autos.append(\"Negro\")</code></pre>", options: ["Borra el último auto", "Agrega un nuevo auto", "Crea una nueva lista", "Ordena la lista"], correct: 1 },
                { question: "¿Qué imprime?<br><pre><code>def turbo(velocidad=100):<br>    return velocidad + 50<br><br>print(turbo())</code></pre>", options: ["150", "100", "50", "Error"], correct: 0 },
                { question: "¿Cuál es el resultado?<br><pre><code>x = 10<br>y = 5<br>print(x // y)</code></pre>", options: ["2", "2.0", "5", "10"], correct: 0 },
                { question: "¿Qué imprime este código?<br><pre><code>pista = [\"curva\", \"recta\", \"meta\"]<br>for parte in pista:<br>    print(parte.upper())</code></pre>", options: ["curva recta meta", "CURVA RECTA META", "['CURVA', 'RECTA', 'META']", "Error"], correct: 1 },
                { question: "¿Qué valor tendrá resultado?<br><pre><code>def motor(potencia):<br>    return potencia * 2<br><br>resultado = motor(3)</code></pre>", options: ["3", "6", "2", "Error"], correct: 1 },
                { question: "¿Qué imprime este código al final de la carrera?<br><pre><code>combustible = 10<br>while combustible > 0:<br>    combustible -= 2<br>print(\"¡Fin de la carrera!\")</code></pre>", options: ["¡Fin de la carrera!", "10", "8", "Error"], correct: 0 }
            ]
        };
        
        this.challengeData = {
            1: [
                {
                    title: '¡Arrancando motores! 🏁',
                    instruction: 'Imprime "¡Vamos, piloto!"',
                    options: [
                        { text: 'print(Vamos, piloto)', correct: false },
                        { text: 'print("¡Vamos, piloto!")', correct: true },
                        { text: 'print(\'Vamos piloto)', correct: false },
                        { text: 'print("Vamos piloto")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción b.'
                },
                {
                    title: 'Muestra la primera letra de "Turbo"',
                    instruction: 'Muestra la primera letra de "Turbo"',
                    options: [
                        { text: 'print("Turbo"[0])', correct: true },
                        { text: 'print("Turbo"[1])', correct: false },
                        { text: 'print("Turbo".first)', correct: false },
                        { text: 'print("T")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Cuenta cuántas letras tiene "Carrera"',
                    instruction: 'Cuenta cuántas letras tiene "Carrera"',
                    options: [
                        { text: 'print(len("Carrera"))', correct: true },
                        { text: 'print("Carrera".count())', correct: false },
                        { text: 'print("Carrera"[0])', correct: false },
                        { text: 'print(length("Carrera"))', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Cambia estado = "Lento" a "Rápido" y muéstralo',
                    instruction: 'Cambia estado = "Lento" a "Rápido" y muéstralo',
                    options: [
                        { text: 'estado = "Rápido"\nprint(estado)', correct: true },
                        { text: 'estado = "Rápido"\nprint("estado")', correct: false },
                        { text: 'print("Rápido")', correct: false },
                        { text: 'estado == "Rápido"', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Imprime el resultado de 10 + 5',
                    instruction: 'Imprime el resultado de 10 + 5',
                    options: [
                        { text: 'print("10+5")', correct: false },
                        { text: 'print(10+5)', correct: true },
                        { text: 'print("15")', correct: false },
                        { text: 'print(10,5)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción b.'
                }
            ],
            2: [
                {
                    title: '¡Repite la pista! 🔄',
                    instruction: 'Imprime "Turbo" 3 veces usando for',
                    options: [
                        { text: 'for i in range(3): print("Turbo")', correct: true },
                        { text: 'while i < 3: print("Turbo")', correct: false },
                        { text: 'print("Turbo"*3)', correct: false },
                        { text: 'for i in 3: print("Turbo")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Haz un bucle while que imprima 1, 2 y 3',
                    instruction: 'Haz un bucle while que imprima 1, 2 y 3',
                    options: [
                        { text: 'x = 1\nwhile x <= 3:\nprint(x)\nx += 1', correct: true },
                        { text: 'while x <= 3: print(x)', correct: false },
                        { text: 'for x in 1:3: print(x)', correct: false },
                        { text: 'print(1,2,3)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Imprime los números del 1 al 5 usando for',
                    instruction: 'Imprime los números del 1 al 5 usando for',
                    options: [
                        { text: 'for i in range(1,6): print(i)', correct: true },
                        { text: 'for i in range(5): print(i)', correct: false },
                        { text: 'print(range(1,6))', correct: false },
                        { text: 'for i in 1..5: print(i)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Haz que un bucle se detenga cuando llegue a 3 usando break',
                    instruction: 'Haz que un bucle se detenga cuando llegue a 3 usando break',
                    options: [
                        { text: 'for i in range(5):\nif i==3: break\nprint(i)', correct: true },
                        { text: 'for i in range(5): continue', correct: false },
                        { text: 'while i < 3: break', correct: false },
                        { text: 'for i in range(5): print(i)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Recorre las letras de "Piloto"',
                    instruction: 'Recorre las letras de "Piloto"',
                    options: [
                        { text: 'for l in "Piloto": print(l)', correct: true },
                        { text: 'print("Piloto"[1])', correct: false },
                        { text: 'for i in 6: print("Piloto")', correct: false },
                        { text: 'print("Piloto")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                }
            ],
            3: [
                {
                    title: '¡Pit Stop! 🛠️',
                    instruction: 'Función que imprima "¡Hola, piloto!"',
                    options: [
                        { text: 'def saludo(): print("¡Hola, piloto!")\nsaludo()', correct: true },
                        { text: 'saludo(): print("Hola")', correct: false },
                        { text: 'def saludo: print("¡Hola!")', correct: false },
                        { text: 'print(saludo())', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Función que reciba un número y lo doble',
                    instruction: 'Función que reciba un número y lo doble',
                    options: [
                        { text: 'def doble(x): return x*2\nprint(doble(3))', correct: true },
                        { text: 'def doble(x): print(x*2)', correct: false },
                        { text: 'doble(3)*2', correct: false },
                        { text: 'print(doble(x))', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Función que repita una palabra 2 veces',
                    instruction: 'Función que repita una palabra 2 veces',
                    options: [
                        { text: 'def eco(pal): print(pal*2)\neco("Turbo")', correct: true },
                        { text: 'def eco(): print(pal*2)', correct: false },
                        { text: 'eco("Turbo"*2)', correct: false },
                        { text: 'print("Turbo"*2)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Función que diga "Hola" si no recibe nombre',
                    instruction: 'Función que diga "Hola" si no recibe nombre',
                    options: [
                        { text: 'def saludo(nombre="Invitado"): print("Hola " + nombre)\nsaludo()', correct: true },
                        { text: 'def saludo(nombre): print("Hola")', correct: false },
                        { text: 'saludo("Invitado")', correct: false },
                        { text: 'print(saludo())', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Pide un número al usuario y muéstralo',
                    instruction: 'Pide un número al usuario y muéstralo',
                    options: [
                        { text: 'x = input("Número: ")\nprint(x)', correct: true },
                        { text: 'x = int(input())\nprint(x*2)', correct: false },
                        { text: 'print(input)', correct: false },
                        { text: 'x = input()', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                }
            ],
            4: [
                {
                    title: '¡Curvas peligrosas! ⚠️',
                    instruction: 'Si velocidad > 5 imprime "¡Acelera!"',
                    options: [
                        { text: 'if velocidad > 5: print("¡Acelera!")', correct: true },
                        { text: 'if velocidad < 5: print("¡Acelera!")', correct: false },
                        { text: 'print(velocidad > 5)', correct: false },
                        { text: 'velocidad > 5: print("¡Acelera!")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Si velocidad < 0 imprime "¡Freno!"',
                    instruction: 'Si velocidad < 0 imprime "¡Freno!"',
                    options: [
                        { text: 'if velocidad < 0: print("¡Freno!")', correct: true },
                        { text: 'if velocidad > 0: print("¡Freno!")', correct: false },
                        { text: 'print("¡Freno!")', correct: false },
                        { text: 'velocidad < 0 print("¡Freno!")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Si color = "rojo" imprime "Alto", si color = "verde" imprime "Sigue"',
                    instruction: 'Si color = "rojo" imprime "Alto", si color = "verde" imprime "Sigue"',
                    options: [
                        { text: 'if color == "rojo": print("Alto")\nelif color == "verde": print("Sigue")', correct: true },
                        { text: 'if color = "rojo": print("Alto")', correct: false },
                        { text: 'print("Alto" if color=="rojo" else "Sigue")', correct: false },
                        { text: 'color == "rojo" -> print("Alto")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Si velocidad está entre 1 y 10 imprime "En zona segura"',
                    instruction: 'Si velocidad está entre 1 y 10 imprime "En zona segura"',
                    options: [
                        { text: 'if velocidad >= 1 and velocidad <= 10: print("En zona segura")', correct: true },
                        { text: 'if velocidad > 1 or velocidad < 10: print("En zona segura")', correct: false },
                        { text: 'print("En zona segura")', correct: false },
                        { text: 'if 1 < velocidad < 10 print("En zona segura")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Usa operador ternario: "Listo" si velocidad ≥ 6, sino "Detente"',
                    instruction: 'Usa operador ternario: "Listo" si velocidad ≥ 6, sino "Detente"',
                    options: [
                        { text: 'resultado = "Listo" if velocidad >=6 else "Detente"\nprint(resultado)', correct: true },
                        { text: 'if velocidad>=6: print("Listo") else: print("Detente")', correct: false },
                        { text: 'print("Listo" if velocidad>=6)', correct: false },
                        { text: 'resultado = "Listo" or "Detente"', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                }
            ],
            5: [
                {
                    title: '¡Chequeo de auto! 🔧',
                    instruction: '¿Qué tipo de dato es velocidad = 120?',
                    options: [
                        { text: 'float', correct: false },
                        { text: 'int', correct: true },
                        { text: 'str', correct: false },
                        { text: 'bool', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción b.'
                },
                {
                    title: 'Suma 30 a velocidad y muéstralo',
                    instruction: 'Suma 30 a velocidad y muéstralo',
                    options: [
                        { text: 'print(velocidad + 30)', correct: true },
                        { text: 'print("velocidad + 30")', correct: false },
                        { text: 'print(velocidad + "30")', correct: false },
                        { text: 'print(velocidad - 30)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Imprime "Meta" repetido 2 veces',
                    instruction: 'Imprime "Meta" repetido 2 veces',
                    options: [
                        { text: 'print("Meta" + 2)', correct: false },
                        { text: 'print("Meta"*2)', correct: true },
                        { text: 'print("Meta"3)', correct: false },
                        { text: 'print(2"Meta")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción b.'
                },
                {
                    title: 'Si x=5 e y=5, imprime si son iguales',
                    instruction: 'Si x=5 e y=5, imprime si son iguales',
                    options: [
                        { text: 'print(x=y)', correct: false },
                        { text: 'print(x==y)', correct: true },
                        { text: 'print(x!=y)', correct: false },
                        { text: 'print(x equals y)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción b.'
                },
                {
                    title: 'Muestra la primera letra de "Turbo"',
                    instruction: 'Muestra la primera letra de "Turbo"',
                    options: [
                        { text: 'print("Turbo"[0])', correct: true },
                        { text: 'print("Turbo"[1])', correct: false },
                        { text: 'print("T")', correct: false },
                        { text: 'print("Turbo".first)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                }
            ],
            6: [
                {
                    title: '¡Evita el choque! 🚧',
                    instruction: 'Corrige: print "Arrancando"',
                    options: [
                        { text: 'print("Arrancando")', correct: true },
                        { text: 'print(\'Arrancando)', correct: false },
                        { text: 'print Arrancando', correct: false },
                        { text: 'print("Arrancando)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Corrige: if 5 > 3 print("Mayor")',
                    instruction: 'Corrige: if 5 > 3 print("Mayor")',
                    options: [
                        { text: 'if 5 > 3: print("Mayor")', correct: true },
                        { text: 'if 5 > 3 then print("Mayor")', correct: false },
                        { text: 'if 5 > 3 {print("Mayor")}', correct: false },
                        { text: 'if 5 > 3 print("Mayor")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Corrige: x = "Velocidad',
                    instruction: 'Corrige: x = "Velocidad',
                    options: [
                        { text: 'x = "Velocidad"', correct: true },
                        { text: 'x = Velocidad', correct: false },
                        { text: 'x = \'Velocidad', correct: false },
                        { text: 'x = Velocidad"', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Corrige: print("Turbo" + 5)',
                    instruction: 'Corrige: print("Turbo" + 5)',
                    options: [
                        { text: 'print("Turbo" + str(5))', correct: true },
                        { text: 'print("Turbo" + "5")', correct: false },
                        { text: 'print("Turbo" * 5)', correct: false },
                        { text: 'print("Turbo"+5)', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                },
                {
                    title: 'Corrige: def saludo() print("Hola piloto")',
                    instruction: 'Corrige: def saludo() print("Hola piloto")',
                    options: [
                        { text: 'def saludo(): print("Hola piloto")', correct: true },
                        { text: 'def saludo: print("Hola piloto")', correct: false },
                        { text: 'saludo(): print("Hola piloto")', correct: false },
                        { text: 'def saludo{} print("Hola piloto")', correct: false }
                    ],
                    explanation: 'La respuesta correcta es la opción a.'
                }
            ]
        };
        
        this.engine = null;
        this.car = null;
        this.currentScreen = null;
        this.autoAdvanceTimeout = null;
        
        this.init();
    }
    
    init() {
        // Initialize game engine
        this.engine = new GameEngine('game-canvas');
        
        // Create player's car
        this.car = this.engine.createCar(
            this.engine.width / 2,
            this.engine.height - 100,
            '#ff3366'
        );
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize the game
        this.initializeEventListeners();
        this.showScreen('welcome');
        this.initializeAudio();
        this.initializeChallengeSystem();
    }
    
    initializeChallengeSystem() {
        // Initialize challenge components
        import('./dragDrop.js').then(({ dragDropManager }) => {
            this.dragDropManager = dragDropManager;
            
            // Listen for drag and drop completion
            document.addEventListener('dragDropCompleted', (e) => {
                if (e.detail.level === this.currentLevel) {
                    this.challengeState.dragDropCompleted = true;
                    this.checkChallengeCompletion();
                }
            });
        });

        // Initialize code editor
        import('./codeEditor.js').then(({ codeEditor }) => {
            this.codeEditor = codeEditor;
            
            // Listen for code challenge completion
            document.addEventListener('codeChallengeCompleted', (e) => {
                if (e.detail.level === this.currentLevel) {
                    this.challengeState.codeChallengeCompleted = true;
                    this.checkChallengeCompletion();
                }
            });
        });

        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const tabId = e.target.dataset.tab;
                this.switchTab(tabId);
            });
        });

        // Navigation buttons
        document.getElementById('back-to-theory').addEventListener('click', () => {
            this.showScreen('theory');
        });

        document.getElementById('next-challenge').addEventListener('click', () => {
            this.completeLevel();
        });
    }

    switchTab(tabId) {
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });

        // Deactivate all tab buttons
        document.querySelectorAll('.tab-button').forEach(button => {
            button.classList.remove('active');
        });

        // Activate selected tab
        document.getElementById(tabId).classList.add('active');
        document.querySelector(`.tab-button[data-tab="${tabId}"]`).classList.add('active');
    }

    checkChallengeCompletion() {
        const nextButton = document.getElementById('next-challenge');
        
        if (this.challengeState.dragDropCompleted && this.challengeState.codeChallengeCompleted) {
            nextButton.disabled = false;
            nextButton.classList.add('pulse');
            
            // Show confetti or other celebration
            this.celebrateCompletion();
        }
    }

    celebrateCompletion() {
        // Add confetti or other celebration effects
        const confettiSettings = {
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        };
        
        // If you have a confetti library, you can uncomment this:
        // confetti(confettiSettings);
        
        // Play success sound
        const successSound = document.getElementById('success-sound');
        if (successSound) {
            successSound.currentTime = 0;
            successSound.play().catch(e => console.log('Audio play failed:', e));
        }
    }

    // Función para cargar el cuestionario después de la teoría
    loadQuiz(level) {
        this.showScreen('quiz', { level });
    }
    
    completeLevel() {
        // Mark level as completed
        this.levels[this.currentLevel - 1].completed = true;
        
        // Unlock next level if exists
        if (this.currentLevel < this.levels.length) {
            this.levels[this.currentLevel].unlocked = true;
        }
        
        // Show level complete screen
        this.showLevelComplete({
            level: this.currentLevel,
            nextAction: () => {
                // After completing the quiz, go to the next level or back to menu
                this.currentLevel++;
                if (this.currentLevel <= this.levels.length) {
                    this.showScreen(`level-${this.currentLevel}-intro`);
                } else {
                    this.showScreen('welcome');
                }
            }
        });
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('start-btn').addEventListener('click', () => {
            this.showScreen('python-importance');
            this.animateCarToCenter();
        });
        
        document.getElementById('continue-btn').addEventListener('click', () => {
            this.showScreen('story');
            this.animateCarToCenter();
        });
        
        document.getElementById('start-learning').addEventListener('click', () => {
            this.startLevel(this.currentLevel);
        });
        
        // Level introduction buttons
        document.getElementById('start-level-2-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 2 });
        });
        document.getElementById('start-level-3-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 3 });
        });
        document.getElementById('start-level-4-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 4 });
        });
        document.getElementById('start-level-5-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 5 });
        });
        document.getElementById('start-level-6-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 6 });
        });
        
        // Level navigation
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const level = parseInt(e.target.dataset.level);
                if (this.levels[level - 1].unlocked) {
                    this.startLevel(level);
                }
            });
        });
        
        // Quiz and challenge controls
        document.getElementById('run-code').addEventListener('click', () => this.runChallengeCode());
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (this.engine) {
                this.engine.width = this.engine.canvas.width = window.innerWidth;
                this.engine.height = this.engine.canvas.height = window.innerHeight;
                this.engine.render();
            }
        });
    }
    
    showScreen(screenId, data = {}) {
        // Hide all screens
        Object.values(this.screens).forEach(screen => {
            if (screen) screen.classList.remove('active');
        });
        
        // Show the requested screen
        const screen = this.screens[screenId];
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
            
            // Initialize screen-specific content
            switch(screenId) {
                case 'theory':
                    this.loadTheoryContent(data.level || 1);
                    break;
                case 'level-1-intro':
                    this.loadLevelIntro(data.level || 1);
                    break;
                case 'level-2-intro':
                    this.loadLevelIntro(data.level || 2);
                    break;
                case 'level-3-intro':
                    this.loadLevelIntro(data.level || 3);
                    break;
                case 'level-4-intro':
                    this.loadLevelIntro(data.level || 4);
                    break;
                case 'level-5-intro':
                    this.loadLevelIntro(data.level || 5);
                    break;
                case 'level-6-intro':
                    this.loadLevelIntro(data.level || 6);
                    break;
                case 'quiz':
                    this.loadQuizQuestions(data.level || 1);
                    break;
                case 'challenge':
                    this.loadChallenge(data.level || 1);
                    break;
                case 'level-complete':
                    this.showLevelComplete(data);
                    break;
            }
        }
        
        // Play screen transition animation
        this.animateScreenTransition(screen);
    }
    
    animateScreenTransition(screen) {
        if (!screen) return;

        // Reset animation
        screen.style.animation = 'none';
        void screen.offsetWidth; // Trigger reflow

        // Choose animation based on screen type (simplified)
        const currentScreenId = this.currentScreen;
        let animationClass = 'fade-in-zoom';

        // Different animations for different screen transitions (simpler)
        switch(currentScreenId) {
            case 'welcome':
                animationClass = 'race-start';
                break;
            case 'python-importance':
                animationClass = 'slide-in-right';
                break;
            case 'story':
                animationClass = 'screen-slide-up';
                break;
            case 'theory':
                animationClass = 'fade-in-zoom';
                break;
            case 'quiz':
                animationClass = 'screen-slide-up';
                break;
            case 'challenge':
                animationClass = 'race-start';
                break;
            case 'level-complete':
                animationClass = 'screen-slide-down';
                break;
            default:
                animationClass = 'fade-in-zoom';
        }

        // Apply the animation class
        screen.className = screen.className.replace(/\b(fade-in-zoom|slide-in-right|slide-in-left|screen-slide-up|screen-slide-down|race-start)\b/g, '');
        screen.classList.add(animationClass);

        // Simplified particle effect (reduced count)
        if (this.engine) {
            this.createSimpleTransitionParticles(screen);
        }

        // Play transition sound effect (simplified)
        this.playTransitionSound(currentScreenId);
    }

    createSimpleTransitionParticles(screen) {
        if (!this.engine || !this.car) return;

        // Create fewer particles for less overwhelming effect
        const particleCount = 20; // Reduced from 50
        const colors = ['#ff3366', '#4CAF50', '#FFC107'];

        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const color = colors[Math.floor(Math.random() * colors.length)];
                this.engine.createParticles(
                    Math.random() * this.engine.width,
                    Math.random() * this.engine.height,
                    1,
                    color,
                    {
                        speed: 3 + Math.random() * 5, // Reduced speed
                        size: 2 + Math.random() * 2, // Smaller particles
                        life: 800 + Math.random() * 1000, // Shorter life
                        direction: Math.random() * Math.PI * 2
                    }
                );
            }, i * 30); // Slower particle creation
        }
    }

    showCountdownTransition() {
        // Simplified countdown without overlay
        const gameContainer = document.getElementById('game-container');
        if (!gameContainer) return;

        let count = 3;
        const countdownInterval = setInterval(() => {
            count--;

            if (count > 0) {
                // Simple visual feedback
                gameContainer.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    gameContainer.style.transform = 'scale(1)';
                }, 200);

                // Play click sound
                const clickSound = document.getElementById('click-sound');
                if (clickSound) {
                    clickSound.currentTime = 0;
                    clickSound.volume = 0.2;
                    clickSound.play().catch(e => console.log('Countdown sound failed:', e));
                }
            } else {
                clearInterval(countdownInterval);

                // Play race start sound (simplified)
                const raceSound = document.getElementById('race-start-sound');
                if (raceSound) {
                    raceSound.currentTime = 0;
                    raceSound.volume = 0.3;
                    raceSound.play().catch(e => console.log('Race start sound failed:', e));
                }
            }
        }, 800);
    }

    animateTrafficLight() {
        const trafficLight = document.querySelector('.traffic-light');
        if (!trafficLight) return;

        const lights = trafficLight.querySelectorAll('.light');
        let currentLight = 0;

        const lightSequence = () => {
            lights.forEach((light, index) => {
                light.classList.remove('active');
                if (index === currentLight) {
                    light.classList.add('active');
                }
            });

            currentLight++;
            if (currentLight < lights.length) {
                setTimeout(lightSequence, 800);
            } else {
                // All lights active - GO!
                setTimeout(() => {
                    lights.forEach(light => light.classList.add('active'));
                    trafficLight.classList.add('sequence');
                }, 200);
            }
        };

        setTimeout(lightSequence, 500);
    }

    createRacingTransitionParticles(screen) {
        if (!this.engine || !this.car) return;

        // Create particles that simulate speed and movement
        const particleCount = 50;
        const colors = ['#ff3366', '#ff9900', '#4CAF50', '#2196F3', '#FFC107'];

        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const color = colors[Math.floor(Math.random() * colors.length)];
                this.engine.createParticles(
                    Math.random() * this.engine.width,
                    Math.random() * this.engine.height,
                    1,
                    color,
                    {
                        speed: 5 + Math.random() * 10,
                        size: 2 + Math.random() * 4,
                        life: 1000 + Math.random() * 2000,
                        direction: Math.random() * Math.PI * 2
                    }
                );
            }, i * 20);
        }

        // Animate car to emphasize the racing theme
        this.animateCarForTransition();
    }

    animateCarForTransition() {
        if (!this.car) return;

        // Store original position
        const originalX = this.car.x;
        const originalY = this.car.y;

        // Simple car animation (less intense)
        this.car.x = originalX - 50;
        this.car.y = originalY;

        // Animate car moving to center
        let progress = 0;
        const animate = () => {
            progress += 0.05;
            if (progress < 1) {
                this.car.x = originalX - 50 + (progress * 50);
                this.car.rotation = Math.sin(progress * Math.PI) * 0.1;
                requestAnimationFrame(animate);
            } else {
                // Reset to original position
                this.car.x = originalX;
                this.car.y = originalY;
                this.car.rotation = 0;
            }
        };

        animate();
    }

    animateCarTransition(screen) {
        // Simple car movement effect (less overwhelming)
        const carElement = document.createElement('div');
        carElement.innerHTML = '🏎️';
        carElement.style.cssText = `
            position: absolute;
            font-size: 2rem;
            z-index: 1000;
            pointer-events: none;
            animation: carLogoMove 1.2s ease-in-out forwards;
            left: -80px;
            top: 50%;
            transform: translateY(-50%);
        `;

        document.body.appendChild(carElement);

        // Remove the element after animation
        setTimeout(() => {
            if (carElement.parentNode) {
                carElement.parentNode.removeChild(carElement);
            }
        }, 1200);
    }

    playTransitionSound(screenId) {
        // Play appropriate sound based on transition type (simplified)
        const soundMap = {
            'welcome': 'bg-music',
            'quiz': 'click-sound',
            'challenge': 'success-sound',
            'level-complete': 'complete-sound'
        };

        const soundId = soundMap[screenId];
        if (soundId) {
            const sound = document.getElementById(soundId);
            if (sound) {
                sound.currentTime = 0;
                sound.volume = 0.3; // Reduced volume
                sound.play().catch(e => console.log('Audio play failed:', e));
            }
        }

        // Background music has been removed as per user request
    }
    
    animateCarToCenter() {
        if (!this.car) return;
        
        // Animate car to center of screen
        this.car.x = this.engine.width / 2;
        this.car.y = this.engine.height - 100;
        this.car.rotation = 0;
        this.car.speed = 0;
        
        // Add some particles for effect
        this.engine.createParticles(
            this.car.x,
            this.car.y,
            50,
            '#ff9900',
            { speed: 2, size: 3, life: 1500 }
        );
    }
    
    startLevel(levelNumber) {
        this.currentLevel = levelNumber;
        if (levelNumber === 1) {
            this.showScreen('theory', { level: levelNumber });
        } else {
            this.showScreen(`level-${levelNumber}-intro`, { level: levelNumber });
        }
    }
    
    loadLevelIntro(level) {
        const levelNames = {
            1: '🏁 ¡Arrancando motores! – Fundamentos de Python',
            2: '🔄 ¡Repite la pista! – Bucles',
            3: '🛠️ ¡Pit Stop! – Funciones y entrada de datos',
            4: '⚠️ ¡Curvas peligrosas! – Condiciones y lógica',
            5: '🔧 ¡Chequeo de auto! – Variables y tipos',
            6: '🚧 ¡Evita el choque! – ¡Identifica el error!'
        };

        const levelSubtitles = {
            1: 'Motor encendido, piloto ⚡',
            2: 'Bienvenido al circuito infinito 🌀',
            3: 'Tu equipo está listo, jefe de boxes 🧑‍🔧',
            4: 'La pista cambia, la mente decide 🏎️💨',
            5: 'Cada dato cuenta 🔩',
            6: '¡Alerta en el taller! 🚨'
        };

        const levelDescriptions = {
            1: 'Esta es tu primera carrera en el mundo del código. Aprende a controlar tu máquina, dominar la pista y programar cada movimiento con precisión.',
            2: 'Aquí no basta con acelerar: debes mantener el ritmo, repetir maniobras y salir del ciclo en el momento justo. Solo los pilotos que controlan el flujo llegan a la meta.',
            3: 'Crea funciones, da órdenes, recibe información. Eres el estratega que coordina cada parte del auto. La carrera se gana con inteligencia, no solo velocidad.',
            4: 'El semáforo, los obstáculos y los rivales pondrán a prueba tu lógica. Si piensas bien, avanzas; si dudas, pierdes. Usa tus condiciones… y domina la carrera.',
            5: 'Combustible, velocidad, posición… tus variables son la clave del rendimiento. Aprende a controlarlas y a usar cada tipo con precisión. El piloto que domina sus datos, domina la pista.',
            6: 'El motor falló, algo no salió bien. Pero un verdadero piloto no se rinde: analiza, repara y vuelve a acelerar. Los errores no te detienen… te hacen más rápido 🏆'
        };

        const titleEl = document.getElementById('level-intro-title');
        const subtitleEl = document.getElementById('level-intro-subtitle');
        const descriptionEl = document.getElementById('level-intro-description');
        const iconEl = document.getElementById('level-intro-icon');

        if (titleEl) titleEl.textContent = levelNames[level];
        if (subtitleEl) subtitleEl.textContent = levelSubtitles[level];
        if (descriptionEl) descriptionEl.textContent = levelDescriptions[level];
        if (iconEl) iconEl.className = levelIcons[level];
    }
    
    loadTheoryContent(level) {
        const theoryContent = {
            1: {
                title: '🏁 ¡Arrancando motores! – Fundamentos de Python',
                cards: [
                    {
                        title: 'Qué es Python: motor del coche',
                        content: 'Python es un lenguaje de programación de alto nivel: su sintaxis es clara y parecida al lenguaje humano. Permite dar órdenes paso a paso a la computadora (como un piloto que sigue instrucciones del equipo).',
                        example: 'print("¡Arrancamos!")',
                        explanation: 'print es una función que muestra texto en la pantalla. Entre paréntesis y comillas ponemos el mensaje. Al ejecutar, la computadora escribe "¡Arrancamos!".',
                        comparison: 'Python = motor. Sin motor, el auto no se mueve. Sin tus instrucciones (código), la computadora no hace nada.',
                        tips: ['Imagina cada línea de código como una chispa en el motor: si falta una, el coche no arranca.']
                    },
                    {
                        title: 'print(): mostrar en pantalla',
                        content: 'print() es la manera más simple y directa de comunicar lo que hace tu programa. Se usa para depurar (ver variables) y para mostrar resultados. Acepta números, texto o combinaciones, y puedes separar elementos con comas.',
                        example: 'print("Vas en la vuelta", 3)',
                        explanation: 'La función toma varios argumentos: "Vas en la vuelta" (texto) y 3 (número). Python los muestra separados por espacios por defecto.',
                        comparison: 'print() = las pantallas del circuito que muestran "Vueltas", "Tiempo" o mensajes del equipo al piloto.',
                        tips: ['Usa print() para comprobar valores durante el desarrollo: es el tablero de diagnóstico del coche.']
                    },
                    {
                        title: 'Comentarios: señales de advertencia',
                        content: 'Los comentarios, con #, sirven para explicar el código a humanos. No se ejecutan. Son esenciales para mantener código legible y para recordar por qué tomaste una decisión.',
                        example: '# Reduce velocidad antes de la curva 3\nprint("Reduciendo velocidad")',
                        explanation: 'La línea que comienza con # se ignora al ejecutar. Sirve para cualquier nota: propósito, pasos pendientes, o advertencias.',
                        comparison: 'Un comentario es como un cono o una señal en la pista: no cambia la carrera, pero evita accidentes.',
                        tips: ['Comenta "por qué" haces algo, no solo "qué" hace la línea.']
                    },
                    {
                        title: 'Operadores básicos: velocidad y distancia',
                        content: 'Los operadores aritméticos permiten hacer cálculos con valores: + (suma), - (resta), * (multiplicación), / (división). Se usan con variables para calcular distancias, tiempos, puntuaciones, etc.',
                        example: 'distancia = 10\nvueltas = 3\ntotal = distancia * vueltas\nprint("Total recorrido:", total)',
                        explanation: 'Asignas valores a distancia y vueltas. * multiplica ambos valores y guarda el resultado en total. print muestra el total.',
                        comparison: 'Operadores = pedales y frenos. + acelera, - reduce, * multiplica el efecto (más vueltas), / reparte el combustible entre pilotos.',
                        tips: ['Prioriza operaciones con paréntesis si la fórmula es compleja, como en física de carrera.']
                    },
                    {
                        title: 'Tipos de datos: piezas del coche',
                        content: 'Los tipos principales en Python para principiantes son: int (enteros), float (decimales), str (texto), bool (True/False). Saber el tipo evita errores y te ayuda a escoger operaciones correctas.',
                        example: 'vel = 120       # int\ntiempo = 2.5    # float\nnombre = "Rayo" # str\nactivo = True   # bool',
                        explanation: 'vel es un número sin decimales. tiempo tiene decimales. nombre es texto entre comillas. activo indica encendido/apagado.',
                        comparison: 'Cada tipo es una parte del coche: motor (int), tanque (float), etiqueta del piloto (str), interruptor de encendido (bool).',
                        tips: ['Verifica el tipo con type(variable) cuando no estés seguro.']
                    },
                    {
                        title: 'Strings y multiplicación',
                        content: 'En Python, multiplicar una cadena por un entero repite esa cadena. Útil para mensajes repetitivos o efectos sencillos.',
                        example: 'print("¡Vamos! " * 3)',
                        explanation: '"¡Vamos! " es el string. * 3 repite el string tres veces.',
                        comparison: 'Es como presionar repetidamente el claxon o los anuncios de la tribuna: un mismo mensaje varias veces.',
                        tips: ['Úsalo para generar separadores visuales (ej: "-" * 30) en la consola.']
                    },
                    {
                        title: 'Indexar strings: mirar el tablero',
                        content: 'Los strings son secuencias de caracteres indexadas desde 0. Puedes acceder a letras, hacer "slices" (subcadenas) y medir su longitud con len().',
                        example: 'nombre = "Rayo"\nprint(nombre[0])   # "R"\nprint(nombre[1:3]) # "ay"\nprint(len(nombre)) # 4',
                        explanation: 'nombre[0] devuelve la primera letra. nombre[1:3] devuelve desde índice 1 hasta 2. len() cuenta caracteres.',
                        comparison: 'Indexar es mirar una luz específica del tablero; len() es revisar cuántas luces hay.',
                        tips: ['Recuerda que el primer índice es 0, no 1.']
                    }
                ]
            },
            2: {
                title: '🔄 ¡Repite la pista! – Bucles',
                cards: [
                    {
                        title: 'Qué es un bucle: dar vueltas',
                        content: 'Un bucle repite un bloque de instrucciones automáticamente. Evita repetir código manualmente y automatiza tareas como contar vueltas, actualizar cronómetros o procesar listas.',
                        example: 'for i in range(3):\n    print("¡Vuelta", i+1, "completa!")',
                        explanation: 'range(3) genera 0,1,2. i toma cada valor y ejecuta print tres veces.',
                        comparison: 'El bucle es la condición que te hace dar vueltas en la pista sin detenerte para escribir nuevas instrucciones.',
                        tips: ['Usa i+1 para mostrar la vuelta empezando desde 1.']
                    },
                    {
                        title: 'for: vueltas contadas',
                        content: 'for itera sobre una secuencia (como range() o listas). Es ideal cuando sabes cuántas repeticiones necesitas.',
                        example: 'for i in range(5):\n    print("Acelera en la recta", i)',
                        explanation: 'El bucle recorre 5 iteraciones: i = 0..4. Puedes usar i dentro del cuerpo para lógica dependiente de la iteración.',
                        comparison: 'for = practicar 5 arrancadas exactamente.',
                        tips: ['Puedes iterar sobre listas: for rival in lista_rivales:.']
                    },
                    {
                        title: 'while: vueltas con condición',
                        content: 'while ejecuta mientras la condición sea True. Útil cuando no se conoce de antemano cuántas repeticiones harán falta, pero hay una condición que terminará el bucle.',
                        example: 'x = 0\nwhile x < 3:\n    print("Curva", x+1)\n    x += 1',
                        explanation: 'Se evalúa x < 3. Si es True, entra y ejecuta. x += 1 evita bucle infinito.',
                        comparison: 'while = sigue dando vueltas hasta que el tanque esté vacío.',
                        tips: ['Siempre actualiza la variable de la condición dentro del bucle para evitar ciclos infinitos.']
                    },
                    {
                        title: 'break: freno de emergencia',
                        content: 'break termina el bucle inmediatamente, saltando todo lo que faltaba por ejecutar en esa estructura.',
                        example: 'for i in range(10):\n    if i == 5:\n        break\n    print("i =", i)',
                        explanation: 'En la iteración donde i==5, break sale del for.',
                        comparison: 'break = bandera roja: detienes la carrera por seguridad.',
                        tips: ['Úsalo para parar cuando encuentres un resultado esperado y ahorrar tiempo.']
                    },
                    {
                        title: 'continue: saltar vuelta',
                        content: 'continue salta el resto del cuerpo del bucle en la iteración actual y pasa a la siguiente iteración.',
                        example: 'for i in range(5):\n    if i == 2:\n        continue\n    print(i)',
                        explanation: 'Cuando i==2, continue evita ejecutar print y sigue con i==3.',
                        comparison: 'continue = esquivar un obstáculo en una vuelta y seguir corriendo.',
                        tips: ['Útil para ignorar datos inválidos sin detener todo el proceso.']
                    },
                    {
                        title: 'range(): contar vueltas',
                        content: 'range() genera secuencias de números: range(stop) o range(start, stop, step). Muy usado en for.',
                        example: 'for i in range(1, 6, 2):  # 1, 3, 5\n    print(i)',
                        explanation: 'start=1, stop=6 (no incluido), step=2. Genera 1,3,5.',
                        comparison: 'range() = marcar las vueltas que vas a completar y en qué intervalos.',
                        tips: ['range(len(lista)) te ayuda a iterar por índices si necesitas posición y valor.']
                    },
                    {
                        title: 'Combinar loops y condicionales: práctica en la pista',
                        content: 'Combinar for/while con if te permite tomar decisiones en cada iteración, evaluando condiciones dinámicas.',
                        example: 'for velocidad in [80, 120, 150]:\n    if velocidad > 100:\n        print("Turbo")\n    else:\n        print("Normal")',
                        explanation: 'Recorres la lista de velocidades; en cada vuelta decides el estado.',
                        comparison: 'Es como ajustar estrategia según lo que encuentres en cada vuelta (lluvia, rival adelantando, etc.).',
                        tips: ['Divide tareas en bucles pequeños y claros para facilitar la lectura.']
                    }
                ]
            },
            3: {
                title: '🛠️ ¡Pit Stop! – Funciones y entrada de datos',
                cards: [
                    {
                        title: 'Funciones: el taller del coche',
                        content: 'Una función es un bloque de código con un nombre que realiza una tarea específica. Evita repetir código y organiza proyectos. Se define con def nombre(...): y se ejecuta llamándola por su nombre.',
                        example: 'def saludo():\n    print("¡Acelera!")\n\nsaludo()  # Llamada a la función',
                        explanation: 'def saludo(): define la función. El bloque indentado contiene las instrucciones. saludo() ejecuta ese bloque.',
                        comparison: 'Las funciones son los pit stops: vas, hacen algo concreto (cambiar llantas) y sales listo.',
                        tips: ['Dale nombres descriptivos a tus funciones (calcula_tiempo, actualiza_marcador).']
                    },
                    {
                        title: 'Parámetros: piezas intercambiables',
                        content: 'Las funciones pueden recibir datos de entrada (parámetros) para trabajar con información variable. Eso las hace reutilizables para distintos escenarios.',
                        example: 'def doblar(velocidad):\n    return velocidad * 2\n\nprint(doblar(5))  # 10',
                        explanation: 'velocidad es el parámetro local dentro de la función. return envía el resultado fuera de la función.',
                        comparison: 'Parámetros = indicar al mecánico cuánta gasolina o qué neumáticos usar.',
                        tips: ['Puedes pasar múltiples parámetros separados por comas.']
                    },
                    {
                        title: 'return: entregar velocidad extra',
                        content: 'return finaliza la función y devuelve un valor al código que la llamó. Si no pones return, la función devuelve None.',
                        example: 'def turbo():\n    return 50\n\nprint(turbo() + 20)  # 70',
                        explanation: 'turbo() devuelve 50; sumas 20 y obtienes 70.',
                        comparison: 'return = salir del pit stop con una mejora concreta (turbo) que puedes usar luego.',
                        tips: ['Usa return para resultados que necesites calcular y seguir usando.']
                    },
                    {
                        title: 'input(): piloto decide',
                        content: 'input() pausa la ejecución y espera que el usuario escriba algo; devuelve siempre una cadena (str). Para usar números hay que convertirlos.',
                        example: 'nombre = input("Nombre del coche: ")\nprint("Piloto:", nombre)',
                        explanation: 'Aparece el mensaje y el programa espera la entrada. Guarda lo escrito en nombre como texto.',
                        comparison: 'input() = preguntar al piloto su estrategia antes de la salida.',
                        tips: ['Convierte con int() o float() si esperas números.']
                    },
                    {
                        title: 'Conversión de tipos: medir combustible',
                        content: 'input() devuelve texto; si necesitas cálculos, convierte con int() (enteros) o float() (decimales). Si la entrada no es un número válido, producirá error — maneja excepciones si es necesario.',
                        example: 'n = int(input("Vueltas: "))\nprint("Dobles:", n * 2)',
                        explanation: 'int() convierte la entrada a entero para poder multiplicar.',
                        comparison: 'Es como medir litros de gasolina con una regla: si no conviertes, no puedes calcular consumo.',
                        tips: ['Valida la entrada: verifica que n.isdigit() o usa try/except.']
                    },
                    {
                        title: 'Valores por defecto: copiloto listo',
                        content: 'Puedes dar valores por defecto a parámetros para que la función funcione aunque no le pases ese dato.',
                        example: 'def saludo(piloto="Invitado"):\n    return "Hola " + piloto\n\nprint(saludo())        # Hola Invitado\nprint(saludo("Mari"))  # Hola Mari',
                        explanation: 'Si no envías piloto, se usa "Invitado".',
                        comparison: 'Valor por defecto = copiloto suplente que sabe qué hacer si no hay instrucciones.',
                        tips: ['Útil para funciones que deben tener comportamiento por omisión.']
                    },
                    {
                        title: 'Combinar funciones y bucles: práctica en la pista',
                        content: 'Llamar funciones desde bucles permite repetir operaciones organizadas, limpiar código y reutilizar lógica.',
                        example: 'def acelerar():\n    print("¡Acelera!")\n\nfor i in range(3):\n    acelerar()',
                        explanation: 'Defines la acción acelerar y la repites 3 veces con for.',
                        comparison: 'Es como programar una serie de pit stops iguales en varias vueltas.',
                        tips: ['Divide tareas complejas en funciones pequeñas y claras.']
                    }
                ]
            },
            4: {
                title: '⚠️ ¡Curvas peligrosas! – Condiciones y lógica',
                cards: [
                    {
                        title: 'if: semáforo verde',
                        content: 'if permite ejecutar código solo si se cumple una condición booleana (True/False). Es la base de la toma de decisiones.',
                        example: 'velocidad = 120\nif velocidad > 100:\n    print("Turbo activado")',
                        explanation: 'Evalúa velocidad > 100; si es True, ejecuta el bloque indentado.',
                        comparison: 'if = semáforo que te permite pasar solo si está verde.',
                        tips: ['Siempre escribe condiciones claras; evita comparaciones confusas.']
                    },
                    {
                        title: 'else: semáforo rojo',
                        content: 'else define el bloque alterno que se ejecuta si la condición del if no se cumple.',
                        example: 'if velocidad > 150:\n    print("Turbo")\nelse:\n    print("Mantener velocidad")',
                        explanation: 'Si velocidad > 150 es False, se ejecuta else.',
                        comparison: 'else = frenar si el semáforo no está en verde.',
                        tips: ['Usa else para cubrir el caso restante y evitar valores sin controlar.']
                    },
                    {
                        title: 'elif: semáforo amarillo',
                        content: 'elif permite encadenar condiciones adicionales entre if y else. Útil para múltiples estados.',
                        example: 'if velocidad > 150:\n    print("Turbo")\nelif velocidad > 100:\n    print("Mantener")\nelse:\n    print("Frena")',
                        explanation: 'Revisa la primera condición; si no es True, prueba la siguiente; si ninguna, entra en else.',
                        comparison: 'elif = semáforo con amarillo: situación intermedia que requiere cuidado.',
                        tips: ['Ordena condiciones de la más específica a la más general.']
                    },
                    {
                        title: 'Operadores lógicos: combinar freno y acelerador',
                        content: 'and, or, not permiten combinar condiciones complejas: and requiere que ambas sean True. or requiere al menos una True. not invierte el valor.',
                        example: 'x = 12\nif x > 10 and x < 20:\n    print("Rango seguro")',
                        explanation: 'Evalúa dos comparaciones: ambas deben cumplirse para entrar.',
                        comparison: 'Operadores lógicos = mirar dos señales a la vez (temperatura y humedad) antes de decidir.',
                        tips: ['Agrupa condiciones claras para evitar errores lógicos.']
                    },
                    {
                        title: 'Comparaciones: controlar posición',
                        content: 'Comparadores ==, !=, >, <, >=, <= permiten comparar valores; == es igualdad, = es asignación (no confundir).',
                        example: 'vuelta = 5\nif vuelta == 5:\n    print("Meta alcanzada")',
                        explanation: 'vuelta == 5 pregunta si vuelta vale 5; si es cierto, se ejecuta el bloque.',
                        comparison: 'Comparaciones = verificar si estás en la posición correcta para entrar a pits o cruzar la meta.',
                        tips: ['No uses = dentro de condiciones: eso asigna, no compara.']
                    },
                    {
                        title: 'Condición en una línea: decisión exprés',
                        content: 'La expresión condicional X if condición else Y permite asignar valores rápidos en una sola línea.',
                        example: 'vel = 120\nestado = "Acelera" if vel > 100 else "Frena"\nprint(estado)',
                        explanation: 'Si vel > 100 es True, estado será "Acelera", si no, "Frena".',
                        comparison: 'Es como decidir "usar turbo" al vuelo sin escribir varias líneas.',
                        tips: ['Úsalo para asignaciones simples y limpias, no para lógica compleja.']
                    },
                    {
                        title: 'Booleanos: luces del coche',
                        content: 'Valores booleanos True y False representan estados binarios (encendido/apagado). Se usan en condiciones y para controlar flujos.',
                        example: 'motor = True\nif motor:\n    print("Coche listo")',
                        explanation: 'motor ya es booleano; if motor: es equivalente a if motor == True:.',
                        comparison: 'Booleanos = luces de alerta: encendidas (True) o apagadas (False).',
                        tips: ['Usa booleanos para banderas de estado: en_pits = False.']
                    }
                ]
            },
            5: {
                title: '🔧 ¡Chequeo de auto! – Variables y tipos',
                cards: [
                    {
                        title: 'Variables: nombre y velocidad',
                        content: 'Una variable es un nombre que apunta a un valor en memoria. Puedes cambiar ese valor. Piensa en una etiqueta pegada al tanque de gasolina.',
                        example: 'nombre = "Rayo"\nvelocidad = 120\nprint(nombre, "va a", velocidad, "km/h")',
                        explanation: 'Asignas nombre y velocidad. print muestra ambos separados por comas.',
                        comparison: 'Variables = etiquetas en partes del coche que puedes actualizar (presión de neumáticos, nivel de fuel).',
                        tips: ['Usa nombres descriptivos: vel_max en vez de v.']
                    },
                    {
                        title: 'Tipos de datos: piezas del coche',
                        content: 'Revisión de tipos con ejemplos prácticos: int, float, str, bool. Cada tipo permite operaciones concretas; mezclar tipos sin conversión causa errores.',
                        example: 'v = 100       # int\nt = 2.5       # float\np = "Turbo"   # str\nactivo = True # bool',
                        explanation: 'Identifica qué tipo usar según la necesidad: contar vueltas (int) vs. tiempo parcial (float).',
                        comparison: 'Seleccionar tipo = elegir la pieza adecuada para la tarea.',
                        tips: ['Convierte cuando necesites mezclar (ej: str(5) para concatenar).']
                    },
                    {
                        title: 'Operaciones con variables: combinar piezas y velocidad',
                        content: 'Puedes operar numéricamente y concatenar strings. La operación depende del tipo de cada variable.',
                        example: 'x = 5\ny = 2\nprint(x + y)         # 7\nprint(str(x) + str(y))  # "52"',
                        explanation: 'x+y suma. Para unir números como texto, conviértelos a str.',
                        comparison: 'Sumar tiempos vs. unir etiquetas en el marcador.',
                        tips: ['Evita errores de tipo convirtiendo explícitamente antes de operaciones mixtas.']
                    },
                    {
                        title: 'Indexado y longitud: mirar ruedas y pista',
                        content: 'Además de strings, las listas también tienen índices y se les puede aplicar len() para medir tamaño.',
                        example: 'coche = "Rayo"\nprint(coche[0])    # R\nprint(len(coche))  # 4\n\nrivales = ["Ana", "Luis"]\nprint(rivales[1])  # "Luis"\nprint(len(rivales))# 2',
                        explanation: 'Indexas para obtener elementos; len() te dice cuántos hay.',
                        comparison: 'Indexar = revisar rueda específica; len() = contar el número de ruedas en el pit.',
                        tips: ['Ten cuidado con índices fuera de rango: rivals[10] dará error si no existe.']
                    },
                    {
                        title: 'Operadores de comparación: decisiones rápidas',
                        content: 'Comparaciones devuelven booleanos y se usan para dirigir el flujo del programa. Muy útiles en condicionales y bucles.',
                        example: 'vel = 120\nprint(vel > 100)  # True',
                        explanation: 'vel > 100 pregunta si la velocidad es mayor que 100; devuelve True o False.',
                        comparison: 'Comparadores = sensores que te dicen si pasaste cierto umbral.',
                        tips: ['Combínalos con and/or para condiciones complejas.']
                    },
                    {
                        title: 'Concatenar strings y números: marcador de vueltas',
                        content: 'Para mostrar texto junto con números, conviene convertir números a str o usar comas en print() que manejan conversiones automáticamente.',
                        example: 'vueltas = 3\nprint("Vueltas: " + str(vueltas))\n# o\nprint("Vueltas:", vueltas)',
                        explanation: '+ requiere ambos operandos como str. Con coma, print separa y convierte automáticamente para mostrar.',
                        comparison: 'Es como pegar el número de vuelta en el marcador: debe estar en formato legible.',
                        tips: ['Prefiere print("texto", variable) para evitar conversiones manuales.']
                    },
                    {
                        title: 'Booleanos en condiciones: listo para arrancar',
                        content: 'Usar booleanos en condicionales permite controlar estados: encendido/apagado, en pits/no en pits, etc.',
                        example: 'motor = True\nif motor:\n    print("Coche listo")\nelse:\n    print("Revisar motor")',
                        explanation: 'if motor: evalúa True si motor es True. Ejecuta la rama correspondiente.',
                        comparison: 'Booleanos = interruptores en el panel: basta True para iniciar la secuencia.',
                        tips: ['Usa nombres claros para booleanos (en_pits, luz_roja) para que las condiciones sean legibles.']
                    }
                ]
            },
            6: {
                title: '🚧 ¡Evita el choque! – ¡Identifica el error!',
                cards: [
                    {
                        title: 'Paréntesis en print: encender motor',
                        content: 'Error común: Escribir print "Hola" (sin paréntesis) — eso da error en Python 3.',
                        example: '# Incorrecto (Python 3)\n# print "Hola"\n\n# Correcto\nprint("Hola")',
                        explanation: 'En Python 3 print es una función y requiere paréntesis.',
                        comparison: 'Olvidar paréntesis = intentar arrancar sin llave: el coche no responde.',
                        tips: ['Si te aparece SyntaxError, revisa paréntesis y comillas.']
                    },
                    {
                        title: 'Dos puntos en if y definiciones: señales correctas',
                        content: 'Error común: Olvidar los dos puntos : al final de if, for, def, etc.',
                        example: '# Incorrecto\n# if velocidad > 100\n#     print("Turbo")\n\n# Correcto\nif velocidad > 100:\n    print("Turbo")\n\n# Incorrecto\n# def acelerar()\n#     return velocidad*2\n\n# Correcto\ndef acelerar():\n    return velocidad * 2',
                        explanation: 'Los : indican comienzo de un bloque indentado.',
                        comparison: 'Falta de : = señal mal puesta en la pista: nadie sabe cuándo empieza la maniobra.',
                        tips: ['Si copias código, verifica que cada estructura de control termine con :.']
                    },
                    {
                        title: 'Comillas cerradas: tapa del tanque',
                        content: 'Error común: Olvidar cerrar comillas produce SyntaxError.',
                        example: '# Incorrecto\n# x = "Turbo\n\n# Correcto\nx = "Turbo"',
                        explanation: 'Cada comilla de apertura debe tener su cierre.',
                        comparison: 'Comillas abiertas = tapa del tanque abierta: puede haber "derrames" (errores).',
                        tips: ['Usa comillas simples o dobles pero sé consistente; editores muestran emparejamiento.']
                    },
                    {
                        title: 'Tipos compatibles: combustible y aceite',
                        content: 'Error común: Intentar sumar texto y números: TypeError.',
                        example: '# Incorrecto\n# print("Vueltas: " + 5)\n\n# Correcto\nprint("Vueltas: " + str(5))\n# o\nprint("Vueltas:", 5)',
                        explanation: 'Concatena strings con strings; números conviértelos o usa comas en print.',
                        comparison: 'Mezclar tipos = poner aceite donde va la gasolina: produce fallo.',
                        tips: ['Si dudas, usa print("texto", variable) para evitar conversiones.']
                    },
                    {
                        title: 'Indentación: carriles de la pista',
                        content: 'Error común: Bloques mal indentados causan IndentationError o comportamiento inesperado.',
                        example: '# Incorrecto\nfor i in range(3):\nprint(i)\n\n# Correcto\nfor i in range(3):\n    print(i)',
                        explanation: 'Python usa la indentación para delimitar bloques; no hay {} como en otros lenguajes.',
                        comparison: 'Indentación = carril. Si te sales del carril, chocan las instrucciones.',
                        tips: ['Usa 4 espacios por nivel de indentación y configura tu editor para insertarlos.']
                    },
                    {
                        title: 'División entre cero: evitar choque',
                        content: 'Error común: Dividir por cero produce ZeroDivisionError.',
                        example: '# Evitar\n# print(5 / 0)  # Error\n\n# Comprobar antes\ndivisor = 0\nif divisor != 0:\n    print(5 / divisor)\nelse:\n    print("No se puede dividir entre cero")',
                        explanation: 'Verifica divisor antes de dividir.',
                        comparison: 'Dividir por cero = chocar contra un muro invisible: detiene la carrera.',
                        tips: ['Usa try/except si no controlas la entrada del usuario.']
                    },
                    {
                        title: 'input y conversiones: medir combustible',
                        content: 'Error común: input() devuelve texto; sumar texto y número sin conversión causa TypeError.',
                        example: '# Incorrecto si el usuario escribe 5\n# x = input("Número: ")\n# print(x + 5)  # Error\n\n# Correcto\nx = int(input("Número: "))\nprint(x + 5)',
                        explanation: 'Convierte la entrada al tipo necesario antes de operar.',
                        comparison: 'Medir combustible en texto = leer el tanque con los ojos cerrados.',
                        tips: ['Envuelve la conversión en try/except ValueError para manejar entradas inválidas.']
                    }
                ]
            }
        };
        
        const content = theoryContent[level] || theoryContent[1];
        const container = document.getElementById('theory-cards');
        
        if (!container) return;
        
        // Clear previous content
        container.innerHTML = '';
        
        // Add cards
        content.cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'theory-card';
            cardEl.innerHTML = this.createTheoryCard(card, index, content.cards.length);
            
            // Add event listeners for navigation
            const nextBtn = cardEl.querySelector('.next-card');
            const prevBtn = cardEl.querySelector('.prev-card');
            
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    if (index === content.cards.length - 1) {
                        this.showScreen('quiz', { level });
                    } else {
                        const nextCardEl = document.createElement('div');
                        nextCardEl.className = 'theory-card slide-in-right';
                        nextCardEl.innerHTML = this.createTheoryCard(content.cards[index + 1], index + 1, content.cards.length);
                        container.innerHTML = '';
                        container.appendChild(nextCardEl);
                        this.setupCardNavigation(nextCardEl, content, index + 1, level);
                    }
                });
            }
            
            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    const prevCardEl = document.createElement('div');
                    prevCardEl.className = 'theory-card slide-in-left';
                    prevCardEl.innerHTML = this.createTheoryCard(content.cards[index - 1], index - 1, content.cards.length);
                    container.innerHTML = '';
                    container.appendChild(prevCardEl);
                    this.setupCardNavigation(prevCardEl, content, index - 1, level);
                });
            }

            if(index === 0) {
                 container.appendChild(cardEl);
                 this.setupCardNavigation(cardEl, content, 0, level);
            }
        });
    }

    setupCardNavigation(cardEl, content, index, level) {
        const nextBtn = cardEl.querySelector('.next-card');
        const prevBtn = cardEl.querySelector('.prev-card');
        const container = document.getElementById('theory-cards');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (index < content.cards.length - 1) {
                    const nextCardEl = document.createElement('div');
                    nextCardEl.className = 'theory-card slide-in-right';
                    nextCardEl.innerHTML = this.createTheoryCard(content.cards[index + 1], index + 1, content.cards.length);
                    container.innerHTML = '';
                    container.appendChild(nextCardEl);
                    this.setupCardNavigation(nextCardEl, content, index + 1, level);
                } else {
                    this.showScreen('quiz', { level });
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (index > 0) {
                    const prevCardEl = document.createElement('div');
                    prevCardEl.className = 'theory-card slide-in-left';
                    prevCardEl.innerHTML = this.createTheoryCard(content.cards[index - 1], index - 1, content.cards.length);
                    container.innerHTML = '';
                    container.appendChild(prevCardEl);
                    this.setupCardNavigation(prevCardEl, content, index - 1, level);
                }
            });
        }
    }
    
    createTheoryCard(card, index, total) {
        return `
            <div class="theory-card-header">
                <h3>${card.title}</h3>
                <span class="card-number">${index + 1}/${total}</span>
            </div>
            <div class="theory-card-content">
                ${card.example ? `
                <div class="code-section">
                    <pre><code>${card.example}</code></pre>
                </div>
                ` : ''}

                <div class="theory-info">
                    ${card.content ? `<p class="theory-content">${card.content}</p>` : ''}
                    ${card.explanation ? `<p class="theory-explanation">${card.explanation}</p>` : ''}
                    ${card.comparison ? `<p class="theory-comparison">${card.comparison}</p>` : ''}
                </div>

                ${card.tips ? `
                <div class="tips">
                    <h4>💡 Truco del piloto</h4>
                    <ul>
                        ${card.tips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
            </div>
            <div class="theory-card-footer">
                ${index > 0 ? '<button class="btn btn-secondary prev-card">Anterior</button>' : ''}
                <button class="btn btn-primary next-card">
                    ${index === total - 1 ? '¡A las preguntas!' : 'Siguiente'}
                </button>
            </div>
        `;
    }
    
    loadQuizQuestions(level) {
        this.currentQuestionIndex = 0;
        this.currentChallengeIndex = 0;
        this.score = 0;
        this.questions = this.quizData[level] || [];
        document.getElementById('quiz-progress').style.width = '0%';
        this.displayQuestion();
    }

    displayQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            // Después del Kahoot, ir directamente a la actividad de Drag & Drop
            this.currentChallengeIndex = 0;
            this.showScreen('challenge', { 
                level: this.currentLevel,
                challengeType: 'dragdrop' // Especificar que es un reto de arrastrar y soltar
            });
            return;
        }

        const questionData = this.questions[this.currentQuestionIndex];
        document.getElementById('question-number').textContent = `${this.currentQuestionIndex + 1}/${this.questions.length}`;
        document.getElementById('question-text').innerHTML = questionData.question;

        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        const optionColors = ['red', 'blue', 'yellow', 'green'];

        // Kahoot-style shapes for each option
        const kahootShapes = [
            '<i class="fas fa-triangle-exclamation" style="color: #ff4757;"></i>', // Red triangle
            '<i class="fas fa-circle" style="color: #3742fa;"></i>', // Blue circle
            '<i class="fas fa-square" style="color: #ffa502;"></i>', // Yellow square
            '<i class="fas fa-diamond" style="color: #2ed573;"></i>' // Green diamond (using gem icon)
        ];

        questionData.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = `btn option-btn ${optionColors[index]}`;
            button.innerHTML = `
                <div class="option-shape">
                    ${kahootShapes[index]}
                </div>
                <span class="option-text">${option}</span>
            `;
            button.addEventListener('click', () => this.selectAnswer(index, button));
            optionsContainer.appendChild(button);
        });

        document.getElementById('next-question').style.display = 'none';
        document.getElementById('feedback-text').textContent = '';
        this.startTimer(20);
    }

    startTimer(duration) {
        let timeLeft = duration;
        const timerEl = document.getElementById('timer');
        timerEl.textContent = timeLeft;
        timerEl.style.color = 'var(--light)';

        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            timeLeft--;
            timerEl.textContent = timeLeft;
            if (timeLeft <= 5) timerEl.style.color = 'var(--danger)';
            if (timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.selectAnswer(-1); // -1 indicates timeout
            }
        }, 1000);
    }

    selectAnswer(selectedIndex) {
        clearInterval(this.timerInterval);
        const questionData = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option-btn');
        const isCorrect = selectedIndex === questionData.correct;

        // Deshabilitar todos los botones de opción
        options.forEach(btn => {
            btn.disabled = true;
        });

        // Resaltar la respuesta correcta
        options[questionData.correct].classList.add('correct');
        
        // Si la respuesta es incorrecta, resaltar la opción incorrecta seleccionada
        if (selectedIndex >= 0 && !isCorrect) {
            options[selectedIndex].classList.add('incorrect');
        }

        const feedbackText = document.getElementById('feedback-text');
        if (isCorrect) {
            this.score += 100;
            feedbackText.textContent = '¡Correcto!';
            feedbackText.style.color = 'var(--success)';
            this.engine.createParticles(this.engine.width / 2, this.engine.height / 2, 50, '#4CAF50');
            document.getElementById('success-sound').play();
        } else {
            feedbackText.textContent = '¡Incorrecto! La respuesta correcta es: ' + questionData.options[questionData.correct];
            feedbackText.style.color = 'var(--danger)';
            this.engine.createParticles(this.engine.width / 2, this.engine.height / 2, 50, '#F44336');
            document.getElementById('error-sound').play();
        }

        // Mostrar el botón de siguiente pregunta
        const nextButton = document.getElementById('next-question');
        nextButton.style.display = 'block';
        nextButton.onclick = () => {
            this.currentQuestionIndex++;
            this.displayQuestion();
        };

        // Actualizar la barra de progreso
        const progress = (this.currentQuestionIndex + 1) / this.questions.length * 100;
        document.getElementById('quiz-progress').style.width = `${progress}%`;
    }
    
    loadChallenge(level) {
        this.challenges = this.challengeData[level] || [];
        this.currentChallengeIndex = 0;
        this.displayChallenge();
    }

    displayChallenge() {
        // Limpiar timeout automático si existe
        if (this.autoAdvanceTimeout) {
            clearTimeout(this.autoAdvanceTimeout);
            this.autoAdvanceTimeout = null;
        }

        if (this.currentChallengeIndex >= this.challenges.length) {
            // Completar nivel y desbloquear el siguiente
            this.unlockNextLevel();
            this.showScreen('level-complete', { score: this.score, correctAnswers: this.score / 100 });
            return;
        }

        const challengeData = this.challenges[this.currentChallengeIndex];
        document.getElementById('challenge-title').textContent = challengeData.title;
        document.getElementById('challenge-code').innerHTML = `<h2 style="font-size: 1.4rem; color: var(--accent); margin-bottom: 1rem; text-align: center; font-weight: bold; line-height: 1.6; word-wrap: break-word; overflow-wrap: break-word; hyphens: auto; max-width: 100%;">${challengeData.instruction}</h2>`;

        // Reset fuel gauge to 0 when starting a new level
        if (this.currentChallengeIndex === 0) {
            const fuelFill = document.getElementById('fuel-gauge-fill');
            const fuelLevel = document.querySelector('.fuel-gauge-level');
            if (fuelFill && fuelLevel) {
                fuelFill.style.height = '0%';
                fuelLevel.textContent = '0/' + this.challenges.length;
            }
        }

        // Update fuel gauge with current progress
        this.updateFuelGauge();

        // Crear zona de drag and drop con mejor alineación
        const optionsContainer = document.getElementById('challenge-options');
        optionsContainer.innerHTML = `
            <div class="drag-drop-container">
                <div class="drag-zone">
                    <h3>Arrastra la respuesta correcta aquí</h3>
                    <div class="drop-zone" id="drop-zone">
                        <i class="fas fa-hand-paper"></i>
                        <p>Suelta aquí la opción correcta</p>
                    </div>
                </div>
                <div class="options-zone">
                    <h3>Opciones disponibles</h3>
                    <div class="draggable-options" id="draggable-options">
                        ${challengeData.options.map((option, index) => `
                            <div class="draggable-option" draggable="true" data-index="${index}">
                                <div class="option-content">
                                    <span class="option-letter">${String.fromCharCode(97 + index)})</span>
                                    <span class="option-text">${option.text}</span>
                                </div>
                                <i class="fas fa-grip-lines"></i>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="fuel-gauge">
                    <div class="fuel-gauge-container">
                        <div class="fuel-gauge-label">
                            <i class="fas fa-gas-pump"></i>
                            <span>Combustible</span>
                        </div>
                        <div class="fuel-gauge-tank">
                            <div class="fuel-gauge-fill" id="fuel-gauge-fill"></div>
                            <div class="fuel-gauge-level">${this.currentChallengeIndex + 1}/${this.challenges.length}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="challenge-actions" id="challenge-actions" style="display: none;">
                <button id="next-challenge-btn" class="btn btn-primary racing-button">
                    <i class="fas fa-arrow-right"></i> Siguiente Reto
                </button>
            </div>
        `;

        // Agregar estilos CSS para drag and drop
        this.addDragDropStyles();

        // Configurar eventos de drag and drop
        this.setupDragDropEvents(challengeData);

        document.getElementById('challenge-feedback').textContent = '';

        // Mostrar botón de siguiente desde el inicio para mejor UX
        const nextButton = document.getElementById('next-challenge-btn');
        const challengeActions = document.getElementById('challenge-actions');
        challengeActions.style.display = 'flex';
        nextButton.style.display = 'inline-block';
        nextButton.textContent = '¡Listo para el siguiente reto!';
    }

    updateFuelGauge() {
        const fuelFill = document.getElementById('fuel-gauge-fill');
        const fuelLevel = document.querySelector('.fuel-gauge-level');
        if (fuelFill && fuelLevel) {
            const progress = (this.currentChallengeIndex / this.challenges.length) * 100;
            fuelFill.style.height = `${progress}%`;
            fuelLevel.textContent = `${this.currentChallengeIndex + 1}/${this.challenges.length}`;
        }
    }

    addDragDropStyles() {
        if (document.getElementById('drag-drop-styles')) return;

        const style = document.createElement('style');
        style.id = 'drag-drop-styles';
        style.textContent = `
            .drag-drop-container {
                display: flex;
                gap: 2rem;
                margin-top: 2rem;
                justify-content: space-between;
                align-items: stretch;
                width: 100%;
                max-width: 1600px;
                height: 500px;
                padding: 0 2rem;
            }

            .drag-zone, .options-zone {
                flex: 1.2;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 2rem;
                border: 2px solid rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
                display: flex;
                flex-direction: column;
                min-height: 450px;
            }

            .fuel-gauge {
                width: 140px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 1.5rem;
                border: 2px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 450px;
            }

            .fuel-gauge-container {
                width: 100%;
                text-align: center;
            }

            .fuel-gauge-label {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                margin-bottom: 1rem;
                color: var(--accent);
                font-size: 0.9rem;
                font-weight: bold;
            }

            .fuel-gauge-tank {
                position: relative;
                width: 70px;
                height: 250px;
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 8px;
                margin: 0 auto;
                overflow: hidden;
            }

            .fuel-gauge-fill {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                background: linear-gradient(180deg, #4CAF50, #8BC34A);
                border-radius: 0 0 6px 6px;
                transition: height 0.5s ease;
                height: 0%;
                box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
            }

            .fuel-gauge-fill::after {
                content: '';
                position: absolute;
                top: -2px;
                left: 0;
                right: 0;
                height: 2px;
                background: linear-gradient(90deg, #8BC34A, #4CAF50, #8BC34A);
                animation: fuelShine 2s ease-in-out infinite;
            }

            @keyframes fuelShine {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 1; }
            }

            .fuel-gauge-level {
                position: absolute;
                bottom: -30px;
                left: 50%;
                transform: translateX(-50%);
                color: var(--light);
                font-size: 0.9rem;
                font-weight: bold;
                background: rgba(0, 0, 0, 0.7);
                padding: 0.4rem 0.8rem;
                border-radius: 15px;
                white-space: nowrap;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
                border: 1px solid rgba(255, 255, 255, 0.2);
            }

            .challenge-actions {
                display: flex;
                justify-content: center;
                margin-top: 2rem;
                gap: 1rem;
            }

            .drag-zone h3, .options-zone h3 {
                color: var(--accent);
                font-size: 1.2rem;
                margin-bottom: 1rem;
                text-align: center;
            }

            .drop-zone {
                min-height: 150px;
                border: 3px dashed rgba(255, 255, 255, 0.3);
                border-radius: 10px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background: rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            }

            .drop-zone:hover {
                border-color: var(--accent);
                background: rgba(255, 193, 7, 0.1);
            }

            .drop-zone.drag-over {
                border-color: var(--success);
                background: rgba(76, 175, 80, 0.2);
                transform: scale(1.02);
            }

            .drop-zone i {
                font-size: 3rem;
                color: rgba(255, 255, 255, 0.5);
                margin-bottom: 1rem;
            }

            .drop-zone p {
                color: rgba(255, 255, 255, 0.7);
                font-size: 1rem;
                text-align: center;
            }

            .draggable-options {
                display: grid;
                gap: 1rem;
            }

            .draggable-option {
                background: var(--dark);
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 10px;
                padding: 1rem;
                cursor: grab;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
            }

            .draggable-option:active {
                transform: translateY(1px) scale(0.99);
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
                transition: all 0.1s ease;
                animation: draggablePress 0.15s ease-out;
            }

            @keyframes draggablePress {
                0% {
                    transform: translateY(0) scale(1);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                }
                50% {
                    transform: translateY(2px) scale(0.98);
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
                }
                100% {
                    transform: translateY(1px) scale(0.99);
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
                }
            }

            .draggable-option.dragging {
                opacity: 0.5;
                transform: rotate(5deg);
            }

            .draggable-option.correct {
                background: var(--success);
                border-color: var(--success);
                color: white;
                animation: pulse 0.5s;
            }

            .draggable-option.incorrect {
                background: var(--danger);
                border-color: var(--danger);
                color: white;
                animation: shake 0.5s;
            }

            .option-content {
                display: flex;
                align-items: center;
                gap: 1rem;
                flex: 1;
            }

            .option-letter {
                background: var(--primary);
                color: white;
                width: 30px;
                height: 30px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 0.8rem;
            }

            .option-text {
                color: var(--light);
                font-size: 1rem;
                flex: 1;
            }

            .draggable-option i {
                color: rgba(255, 255, 255, 0.5);
                font-size: 1.2rem;
            }

            @media (max-width: 1200px) {
                .drag-drop-container {
                    max-width: 100%;
                    padding: 0 1rem;
                    height: auto;
                    min-height: 450px;
                }

                .fuel-gauge {
                    width: 120px;
                    min-height: 400px;
                }

                .fuel-gauge-tank {
                    width: 60px;
                    height: 200px;
                }
            }

            @media (max-width: 768px) {
                .drag-drop-container {
                    flex-direction: column;
                    gap: 1.5rem;
                    height: auto;
                    max-height: 900px;
                    padding: 0;
                }

                .drag-zone, .options-zone {
                    min-height: 300px;
                    flex: none;
                    width: 100%;
                }

                .fuel-gauge {
                    width: 100%;
                    min-height: 250px;
                    order: -1;
                }

                .fuel-gauge-tank {
                    width: 70px;
                    height: 150px;
                }

                .drop-zone {
                    min-height: 120px;
                }

                .draggable-option {
                    padding: 1rem;
                }

                .challenge-actions {
                    margin-top: 1.5rem;
                }
            }
        `;
        document.head.appendChild(style);
    }

    setupDragDropEvents(challengeData) {
        const dropZone = document.getElementById('drop-zone');
        const draggableOptions = document.querySelectorAll('.draggable-option');
        let draggedElement = null;

        // Eventos para elementos arrastrables
        draggableOptions.forEach(option => {
            option.addEventListener('dragstart', (e) => {
                draggedElement = option;
                option.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/html', option.outerHTML);
            });

            option.addEventListener('dragend', () => {
                option.classList.remove('dragging');
                draggedElement = null;
            });
        });

        // Eventos para zona de soltar
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            dropZone.classList.add('drag-over');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('drag-over');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drag-over');

            if (draggedElement) {
                const selectedIndex = parseInt(draggedElement.dataset.index);
                this.selectChallengeAnswer(selectedIndex, draggedElement, challengeData);
            }
        });
    }

    selectChallengeAnswer(selectedIndex, element, challengeData) {
        const isCorrect = challengeData.options[selectedIndex].correct;

        // Deshabilitar todas las opciones después de responder
        const draggableOptions = document.querySelectorAll('.draggable-option');
        draggableOptions.forEach(option => {
            option.draggable = false;
            option.style.cursor = 'default';
        });

        if (isCorrect) {
            element.classList.add('correct');
            this.score += 100;
            this.animateCarProgress();
            // Update fuel gauge immediately after correct answer
            this.updateFuelGauge();
        } else {
            element.classList.add('incorrect');
            // Marcar respuesta correcta
            challengeData.options.forEach((opt, idx) => {
                if (opt.correct) {
                    draggableOptions[idx].classList.add('correct');
                }
            });
        }

        // Update fuel gauge with current progress
        this.updateFuelGauge();

        // Mostrar feedback
        const feedback = document.getElementById('challenge-feedback');
        feedback.textContent = isCorrect ? '¡Correcto! +100 puntos' : `Incorrecto. ${challengeData.explanation}`;
        feedback.style.color = isCorrect ? '#4CAF50' : '#f44336';

        // Get button and container elements
        const nextButton = document.getElementById('next-challenge-btn');
        const challengeActions = document.getElementById('challenge-actions');
        
        // Ensure the button is visible and clickable
        if (challengeActions) {
            challengeActions.style.display = 'flex';
            challengeActions.style.justifyContent = 'center';
            challengeActions.style.opacity = '1';
        }
        
        // Configure the next button
        if (nextButton) {
            nextButton.style.display = 'inline-block';
            nextButton.textContent = 'Siguiente Reto';
            nextButton.disabled = false;
            nextButton.style.opacity = '1';
            nextButton.style.cursor = 'pointer';
            
            // Set up click handler
            nextButton.onclick = () => {
                clearTimeout(this.autoAdvanceTimeout);
                if (this.currentChallengeIndex < this.challenges.length - 1) {
                    this.currentChallengeIndex++;
                    this.displayChallenge();
                } else {
                    this.completeLevel();
                }
            };
        }

        // Configurar avance automático como respaldo
        this.autoAdvanceTimeout = setTimeout(() => {
            if (this.currentChallengeIndex < this.challenges.length - 1) {
                this.currentChallengeIndex++;
                this.displayChallenge();
            } else {
                // Limpiar interval
                clearInterval(countdownInterval);
                if (document.getElementById('auto-advance-indicator')) {
                    document.body.removeChild(autoAdvanceIndicator);
                }
                this.completeLevel();
            }
        }, 5000);

        // Mostrar indicador de avance automático
        const autoAdvanceIndicator = document.createElement('div');
        autoAdvanceIndicator.id = 'auto-advance-indicator';
        autoAdvanceIndicator.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(255, 193, 7, 0.9);
            color: #000;
            padding: 10px 15px;
            border-radius: 25px;
            font-size: 0.9rem;
            font-weight: bold;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: fadeInOut 5s ease-in-out;
        `;
        autoAdvanceIndicator.textContent = 'Avanzando automáticamente en 5 segundos...';
        document.body.appendChild(autoAdvanceIndicator);

        // Actualizar contador cada segundo
        let countdown = 5;
        const countdownInterval = setInterval(() => {
            countdown--;
            autoAdvanceIndicator.textContent = `Avanzando automáticamente en ${countdown} segundo${countdown !== 1 ? 's' : ''}...`;
            if (countdown <= 0) {
                clearInterval(countdownInterval);
                document.body.removeChild(autoAdvanceIndicator);
            }
        }, 1000);

        // Configurar botón manual
        nextButton.onclick = () => {
            // Limpiar auto-advance
            clearTimeout(this.autoAdvanceTimeout);
            clearInterval(countdownInterval);
            if (document.getElementById('auto-advance-indicator')) {
                document.body.removeChild(autoAdvanceIndicator);
            }

            if (this.currentChallengeIndex < this.challenges.length - 1) {
                this.currentChallengeIndex++;
                this.displayChallenge();
            } else {
                this.completeLevel();
            }
        };

        // Limpiar interval si el usuario hace clic manualmente
        const clearAutoAdvance = () => {
            clearTimeout(this.autoAdvanceTimeout);
            clearInterval(countdownInterval);
            if (document.getElementById('auto-advance-indicator')) {
                document.body.removeChild(autoAdvanceIndicator);
            }
        };
    }

    advanceToNextChallenge() {
        if (this.currentChallengeIndex < this.challenges.length - 1) {
            this.currentChallengeIndex++;
            this.displayChallenge();
        } else {
            this.completeLevel();
        }
    }

    completeLevel() {
        this.unlockNextLevel();
        this.showScreen('level-complete', { score: this.score, correctAnswers: this.score / 100 });
    }

    runChallengeCode() {
        // Code execution logic
    }
    
    showLevelComplete(data) {
        const nextLevel = this.currentLevel + 1;
        const nextLevelUnlocked = nextLevel <= this.levels.length && this.levels[nextLevel - 1].unlocked;

        document.getElementById('completed-level').textContent = this.currentLevel;
        document.getElementById('correct-answers').textContent = data.correctAnswers;
        document.getElementById('score').textContent = data.score;

        if (nextLevelUnlocked) {
            document.getElementById('next-level-btn').textContent = `¡Jugar Nivel ${nextLevel}!`;
            document.getElementById('next-level-btn').onclick = () => {
                this.startLevel(nextLevel);
            };
        } else {
            document.getElementById('next-level-btn').textContent = '¡Nivel Completado!';
            document.getElementById('next-level-btn').onclick = () => {
                this.showScreen('welcome'); // Volver al menú
            };
        }

        // Mostrar niveles desbloqueados
        this.updateLevelButtons();
    }

    updateLevelButtons() {
        document.querySelectorAll('.level-btn').forEach((btn, index) => {
            const level = index + 1;
            if (this.levels[index].unlocked) {
                btn.classList.add('unlocked');
                btn.classList.remove('locked');
                btn.onclick = () => this.startLevel(level);
            } else {
                btn.classList.add('locked');
                btn.classList.remove('unlocked');
                btn.onclick = null;
            }
        });
    }
    
    unlockNextLevel() {
        if (this.currentLevel < this.levels.length) {
            this.levels[this.currentLevel].unlocked = true;
            return true;
        }
        return false;
    }
}

