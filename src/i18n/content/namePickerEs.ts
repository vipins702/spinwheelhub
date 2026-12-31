import type { NamePickerContent } from '../../pages/NamePickerPage'

// Spanish translation of /wheel-of-names.
//
// Written as page content rather than a key-by-key string dump so the prose can be
// natural Spanish instead of literal English word order. The storage key is separate
// from the English page: a Spanish visitor's class list is not the English one.
export const namePickerEs: NamePickerContent = {
    path: '/es/wheel-of-names',
    seoTitle: 'Ruleta de Nombres — Elegir un Nombre al Azar | SpinWheelHub',
    description: 'Ruleta de nombres gratis: pega una lista y gira la ruleta para elegir un nombre al azar. Quita los que ya han salido para que nadie repita. Sin registro.',
    keywords: 'ruleta de nombres, elegir un nombre al azar, selector de nombres, ruleta de nombres al azar, sorteo de nombres, ruleta para elegir',
    h1: 'Ruleta de Nombres',
    intro: 'Pega tus nombres, gira la ruleta y obtén un ganador. Activa «quitar después de elegir» para que nadie salga dos veces.',
    storageKey: 'swh_picker_names_es',
    schemaName: 'Ruleta de Nombres - SpinWheelHub',
    sections: [
        {
            heading: 'Cómo usar la ruleta de nombres',
            paragraphs: [
                'Escribe o pega los nombres, uno por línea. También puedes pulsar Importar para cargar una lista de clase desde un archivo .txt o .csv. Después gira la ruleta o pulsa «Elegir sin girar» cuando solo necesites un nombre rápido.',
                'Activa «Quitar nombres después de elegirlos» y cada ganador sale de la ruleta, así nadie repite. Cuando ya han salido todos, pulsa «Devolver a todos» y empieza de nuevo.',
            ],
        },
        {
            heading: 'Un selector de nombres al azar para el aula',
            paragraphs: [
                'El profesorado lo usa para preguntar al alumnado, decidir quién expone primero o elegir un ayudante del día. Pega la lista de la clase una vez: se guarda en este navegador, así que mañana seguirá ahí.',
                'El alumnado suele fiarse más de una ruleta que de la elección del profesor. Todos ven cómo gira y cada nombre tiene la misma probabilidad. Si prefieres dividir la clase en grupos, usa el [generador de equipos aleatorios](/team-generator).',
            ],
        },
        {
            heading: 'Sorteos, rifas y juegos de fiesta',
            paragraphs: [
                'Pega los nombres de todos los participantes y gira en directo o en una pantalla compartida, para que la gente vea cómo se elige el ganador. Para sorteos más grandes con registro guardado del sorteo, prueba el [selector de sorteos](/giveaway).',
                'En una fiesta decide quién empieza, quién elige la película o quién friega los platos. Para un intercambio de regalos, el [generador de amigo invisible](/secret-santa) empareja a todos de una vez.',
            ],
        },
        {
            heading: '¿De verdad es aleatorio?',
            paragraphs: [
                'Sí. Cada nombre ocupa una porción idéntica de la ruleta y el punto donde se detiene lo decide el generador de números aleatorios de tu navegador. Si un nombre aparece dos veces en la lista tiene el doble de probabilidad, así que quita los duplicados si quieres que todos tengan las mismas oportunidades.',
                '¿Quieres otros colores, un título o un enlace que puedas compartir? Crea el tuyo en la [ruleta personalizada](/custom-wheel-of-names).',
            ],
        },
    ],
    faqs: [
        { q: '¿Cómo elijo un nombre al azar de una lista?', a: 'Pega la lista en el cuadro, un nombre por línea, y gira la ruleta. El nombre donde se detiene el puntero es tu elección. Pulsa «Elegir sin girar» para una respuesta inmediata.' },
        { q: '¿Puedo evitar que el mismo nombre salga dos veces?', a: 'Sí. Marca «Quitar nombres después de elegirlos». Cada ganador sale de la ruleta hasta que pulses «Devolver a todos».' },
        { q: '¿Cuántos nombres puedo añadir?', a: 'No hay un límite fijo. Las listas largas siguen funcionando, aunque los nombres de la ruleta se ven más pequeños. Aun así, todos tienen la misma probabilidad.' },
        { q: '¿Se guardan o se suben mis nombres?', a: 'Tu lista nunca se sube. Solo se recuerda en este navegador para que siga ahí la próxima vez. Pulsa Borrar para quitarla.' },
        { q: '¿Puedo usarla en un proyector o pizarra digital?', a: 'Sí. Pulsa Pantalla completa bajo la ruleta para llenar la pantalla; funciona bien en un proyector de aula o en una pantalla compartida durante una videollamada.' },
    ],
    ui: {
        allWheels: 'Todas las ruletas',
        namesLabel: 'Nombres (uno por línea)',
        removeAfter: 'Quitar nombres después de elegirlos',
        putBack: 'Devolver a todos',
        pick: 'Elegir sin girar',
        pickedSoFar: 'Elegidos hasta ahora',
        copy: 'Copiar',
        copied: 'Copiado',
        clear: 'Borrar',
        allPicked: 'Ya han salido todos.',
        addNames: 'Añade nombres para empezar.',
        babyPrompt: '¿Buscas nombres de bebé? Prueba la',
        babyLink: 'ruleta de nombres de bebé',
        faqHeading: 'Preguntas frecuentes',
        list: {
            import: 'Importar',
            importAria: 'Importar nombres desde un archivo',
            tidy: 'Ordenar',
            tidyTitle: 'Separa los nombres por comas y quita los duplicados',
            save: 'Guardar',
            clear: 'Borrar',
            cleared: 'Lista borrada.',
            hint: 'Importa un archivo .txt o .csv, o pega nombres separados por comas y pulsa Ordenar. Tu lista se queda en este navegador.',
        },
        wheel: {
            settings: 'Ajustes',
            fullscreen: 'Pantalla completa',
            exit: 'Salir',
            exitFullscreenTitle: 'Salir de pantalla completa',
            fullscreenTitle: 'Pantalla completa (ideal para aulas)',
            spin: '¡Gira la ruleta!',
            wheelSettings: 'Ajustes de la ruleta',
            duringSpin: 'Durante el giro',
            sound: 'Sonido',
            soundTicking: 'Sonido de tic',
            soundClick: 'Sonido de clic',
            soundBell: 'Sonido de campana',
            soundNone: 'Ninguno',
            volume: 'Volumen',
            appearance: 'Apariencia',
            displayDuplicates: 'Mostrar duplicados',
            spinSlowly: 'Girar despacio',
            clapping: 'Aplausos al mostrar el resultado',
            spinTime: 'Duración del giro (segundos)',
            maxNames: 'Número máximo de nombres visibles en la ruleta',
            maxNamesNote: 'Todos los nombres del cuadro tienen la misma probabilidad de ganar, independientemente de este valor.',
            congratulations: '¡Enhorabuena!',
            winnerIs: 'El ganador es:',
            meaning: 'Significado:',
            spinAgain: '🎯 Girar otra vez',
            shareResult: 'Compartir este resultado',
            close: 'Cerrar',
        },
    },
}
