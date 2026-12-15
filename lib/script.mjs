export const data = {
  "actors": [
    {
      "id": "eluard",
      "name": "Eluard",
      "color": "#293B59"
    },
    {
      "id": "julissa",
      "name": "Julissa",
      "color": "#9C2862"
    },
    {
      "id": "salomon",
      "name": "Salomón",
      "color": "#155C83"
    },
    {
      "id": "denise",
      "name": "Denise",
      "color": "#8E4226"
    },
    {
      "id": "ivaneska",
      "name": "Ivaneska",
      "color": "#286B43"
    },
    {
      "id": "edward",
      "name": "Edward",
      "color": "#62449B"
    },
    {
      "id": "ana_sofia",
      "name": "Ana Sofía",
      "color": "#A14778"
    },
    {
      "id": "amy",
      "name": "Amy",
      "color": "#976015"
    },
    {
      "id": "naomy",
      "name": "Naomy",
      "color": "#007477"
    }
  ],
  "scenes": {
    "01": {
      "title": "Un mundo que espera",
      "environment": "Una ciudad oscura; temor, injusticia y preguntas sin respuesta. La música lenta se vuelve solemne con Isaías.",
      "emotion": "Pasar de preocupación y cansancio a curiosidad y una primera luz de esperanza."
    },
    "02": {
      "title": "Consejero Admirable: la sabiduría que nos guía",
      "environment": "Caminos divididos, señales contradictorias y un sendero iluminado.",
      "emotion": "De la incertidumbre a la confianza; el Consejero aporta calma, no dramatismo."
    },
    "03": {
      "title": "Dios Poderoso: el que tiene poder para salvar",
      "environment": "Barca, viento, lluvia y relámpagos; silencio repentino cuando Jesús habla.",
      "emotion": "Subir la tensión de manera controlada; tras la orden de Jesús, hacer un contraste claro hacia el asombro y la calma."
    },
    "04": {
      "title": "Padre Eterno: el amor que nunca nos abandona",
      "environment": "Un niño queda atrás, una figura vuelve a cuidarlo; pastor, ovejas y pan compartido.",
      "emotion": "Intimidad y consuelo; transmitir seguridad y ternura sin sentimentalismo excesivo."
    },
    "05": {
      "title": "Príncipe de Paz: el que nos reconcilia con Dios",
      "environment": "Personas enfrentadas, separación y una cruz; las figuras se acercan lentamente.",
      "emotion": "Comenzar con tensión contenida, pasar por reflexión y terminar con reconciliación y esperanza."
    },
    "06": {
      "title": "La promesa se cumple en Belén",
      "environment": "Noche, viaje a Belén, establo, estrella y pesebre; después, campo de pastores.",
      "emotion": "Expectación, humildad y reverencia; crecer hacia el gozo del anuncio y cerrar con gratitud."
    },
    "07": {
      "title": "Nuestra respuesta: adorar y anunciar",
      "environment": "El pesebre reúne a los personajes; la música crece suavemente.",
      "emotion": "Celebración agradecida, convicción y un cierre unido; no acelerar las proclamaciones."
    }
  },
  "lines": [
    {
      "code": "E01_V01",
      "scene": "01",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Solemne, pausado; dejar sentir la oscuridad.",
      "text": "Hace mucho tiempo, el mundo parecía caminar entre sombras. Había temor, injusticia, dolor y preguntas sin respuesta. Las familias esperaban días mejores. Los pueblos anhelaban justicia. Y el corazón de las personas buscaba una esperanza que no se desvaneciera.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E01_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E01_V02",
      "scene": "01",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Preocupación sincera; buscar una respuesta.",
      "text": "Elías, ¿crees que algún día las cosas serán diferentes? Parece que, por más que intentamos hacer el bien, siempre aparecen nuevos problemas.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E01_V02_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E01_V03",
      "scene": "01",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Duda reflexiva; no perder claridad.",
      "text": "No lo sé. A veces quisiera que alguien pudiera decirnos qué camino seguir. Hay tantas decisiones y tantas voces que no sabemos en quién confiar.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E01_V03_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E01_V04",
      "scene": "01",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Vulnerable, con temor contenido.",
      "text": "Y cuando llega el miedo, ¿quién puede protegernos? Somos pequeños frente a tantas dificultades.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E01_V04_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E01_V05",
      "scene": "01",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Dolor ante la violencia; anhelo de paz.",
      "text": "También quisiera que terminara el odio. Las personas se lastiman, se separan y hasta se hacen la guerra. ¿De verdad puede existir una paz que dure?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E01_V05_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E01_V06",
      "scene": "01",
      "role": "Isaías",
      "actor": "Denise",
      "direction": "Autoridad serena; iluminar «Salvador».",
      "text": "Escuchen, pueblo que camina en oscuridad. Dios no se ha olvidado de ustedes. Él ha prometido enviar un Salvador. No será como los gobernantes de este mundo. Su llegada traerá esperanza.",
      "profile": {
        "description": "Profeta que anuncia la promesa de Dios ante un pueblo que vive en oscuridad. Porta el pergamino.",
        "voice": "Voz asentada, solemne y segura, con proyección moderada. Dar peso a «Salvador» y «promesas». Evitar imitar una voz anciana o gritar."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E01_V06_Denise_Isaias.wav"
        }
      ]
    },
    {
      "code": "E01_V07",
      "scene": "01",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Curiosidad con esperanza.",
      "text": "¿Y cómo sabremos quién es?",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E01_V07_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E01_V08",
      "scene": "01",
      "role": "Isaías",
      "actor": "Denise",
      "direction": "Seguro; destacar «cada nombre».",
      "text": "Dios nos ha revelado sus nombres. Cada nombre nos mostrará quién es este Salvador y lo que hará por su pueblo.",
      "profile": {
        "description": "Profeta que anuncia la promesa de Dios ante un pueblo que vive en oscuridad. Porta el pergamino.",
        "voice": "Voz asentada, solemne y segura, con proyección moderada. Dar peso a «Salvador» y «promesas». Evitar imitar una voz anciana o gritar."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E01_V08_Denise_Isaias.wav"
        }
      ]
    },
    {
      "code": "E01_V09",
      "scene": "01",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Sorpresa; pausa después de «nombres».",
      "text": "Cuatro nombres... ¿Cuatro pistas sobre el Salvador?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E01_V09_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E01_V10",
      "scene": "01",
      "role": "Isaías",
      "actor": "Denise",
      "direction": "Solemne y alentador; marcar «promesas».",
      "text": "No son solamente nombres. Son promesas. Guárdenlas en el corazón. Cuando llegue el momento, comprenderán que todas se cumplen en una sola persona.",
      "profile": {
        "description": "Profeta que anuncia la promesa de Dios ante un pueblo que vive en oscuridad. Porta el pergamino.",
        "voice": "Voz asentada, solemne y segura, con proyección moderada. Dar peso a «Salvador» y «promesas». Evitar imitar una voz anciana o gritar."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E01_V10_Denise_Isaias.wav"
        }
      ]
    },
    {
      "code": "E01_V11",
      "scene": "01",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Abrir la expectativa del viaje.",
      "text": "Y así comenzó el viaje para descubrir al Salvador prometido.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E01_V11_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E02_V01",
      "scene": "02",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Reflexivo; plantear la pregunta central.",
      "text": "La primera pregunta era: ¿quién puede mostrarnos el camino correcto? En un mundo lleno de opiniones, deseos y decisiones equivocadas, necesitaban una sabiduría más grande que la suya.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E02_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E02_V02",
      "scene": "02",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Confusión real, no desesperación.",
      "text": "Mira todos estos caminos. Cada persona dice que conoce el mejor. ¿Cómo sabremos cuál elegir?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E02_V02_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E02_V03",
      "scene": "02",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Tentativa; como una idea espontánea.",
      "text": "Tal vez debamos seguir lo que sentimos.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E02_V03_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E02_V04",
      "scene": "02",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Explicativo, cercano, sin reproche.",
      "text": "Muchas veces nuestro corazón desea cosas que parecen buenas, pero que terminan alejándonos de lo que realmente necesitamos. La Palabra de Dios nos recuerda que necesitamos su sabiduría y no solamente nuestros propios deseos.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E02_V04_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E02_V05",
      "scene": "02",
      "role": "Consejero",
      "actor": "Julissa",
      "direction": "Calma acogedora; dar confianza.",
      "text": "No teman preguntar. No tienen que resolverlo todo por ustedes mismos. La sabiduría de Dios es perfecta. Él conoce el camino y puede guiarlos.",
      "profile": {
        "description": "Figura simbólica de la sabiduría perfecta de Jesús; orienta a quienes no saben qué camino seguir.",
        "voice": "Voz serena, amable y firme; como quien guía sin juzgar. Articular despacio, con pequeñas pausas; sin tono de regaño."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E02_V05_Julissa_Consejero.wav"
        }
      ]
    },
    {
      "code": "E02_V06",
      "scene": "02",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Duda íntima; voz ligeramente más suave.",
      "text": "¿Y si estamos tristes o confundidos?",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E02_V06_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E02_V07",
      "scene": "02",
      "role": "Consejero",
      "actor": "Julissa",
      "direction": "Empático; separar las ideas con pausas.",
      "text": "Pueden acercarse a Él con sus alegrías, tristezas, preguntas y temores. Jesús no solamente escucha: también actúa para nuestro bien. Su Palabra nos enseña, corrige nuestros pasos y nos conduce de regreso a Dios.",
      "profile": {
        "description": "Figura simbólica de la sabiduría perfecta de Jesús; orienta a quienes no saben qué camino seguir.",
        "voice": "Voz serena, amable y firme; como quien guía sin juzgar. Articular despacio, con pequeñas pausas; sin tono de regaño."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E02_V07_Julissa_Consejero.wav"
        }
      ]
    },
    {
      "code": "E02_V08",
      "scene": "02",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Comprensión creciente; dejar la frase abierta.",
      "text": "Entonces el Salvador no será solamente alguien que da buenos consejos...",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E02_V08_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E02_V09",
      "scene": "02",
      "role": "Consejero",
      "actor": "Julissa",
      "direction": "Afirmación serena; destacar el nombre.",
      "text": "Así es. Isaías lo llama «Consejero Admirable». Su sabiduría es extraordinaria, sobrenatural. Él no se equivoca ni necesita aprender cuál es el mejor camino.",
      "profile": {
        "description": "Figura simbólica de la sabiduría perfecta de Jesús; orienta a quienes no saben qué camino seguir.",
        "voice": "Voz serena, amable y firme; como quien guía sin juzgar. Articular despacio, con pequeñas pausas; sin tono de regaño."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E02_V09_Julissa_Consejero.wav"
        }
      ]
    },
    {
      "code": "E02_V10",
      "scene": "02",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Admiración contenida y claridad.",
      "text": "Jesús vino a un mundo oscuro y mostró la sabiduría perfecta de Dios. Cuando creció, enseñó con autoridad; incluso a los doce años asombró a quienes escuchaban su entendimiento de las Escrituras. En Él encontramos la sabiduría que necesitamos.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E02_V10_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E02_V11",
      "scene": "02",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Alivio; primera certeza.",
      "text": "Ya entiendo la primera promesa. El Salvador será nuestro Consejero Admirable: podemos confiar en su Palabra y pedirle dirección.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E02_V11_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E02_V12",
      "scene": "02",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Inquietud renovada; abrir la escena siguiente.",
      "text": "Pero saber qué hacer no siempre significa que tengamos fuerzas para hacerlo. ¿Quién podrá salvarnos cuando el problema sea más grande que nosotros?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E02_V12_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E03_V01",
      "scene": "03",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Grave, pero no fatalista.",
      "text": "No bastaba con conocer el camino; necesitaban a alguien con poder para rescatarlos. El mundo estaba quebrantado por el pecado, y ningún ser humano podía vencer por sí solo a sus enemigos más grandes: el pecado y la muerte.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E03_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E03_V02",
      "scene": "03",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Alarma; respiración breve y controlada.",
      "text": "¡La tormenta es demasiado fuerte! ¡No podemos controlarla!",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E03_V02_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E03_V03",
      "scene": "03",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Urgencia; pedir ayuda con temor.",
      "text": "¡Necesitamos ayuda! ¿Dónde está el Salvador prometido?",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E03_V03_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E03_V04",
      "scene": "03",
      "role": "Discípulo 1",
      "actor": "Denise",
      "direction": "Angustia directa; llamar al Maestro.",
      "text": "¡Maestro! ¿No te importa que nos hundamos?",
      "profile": {
        "description": "Está en la barca durante la tormenta: pasa del miedo a un asombro reverente al ver el mar en calma.",
        "voice": "Primera frase urgente, con temor real; después, bajar la intensidad, respirar y preguntar con admiración. Diferenciar de Isaías con un registro más conversacional."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E03_V04_Denise_Discipulo_1.wav"
        }
      ]
    },
    {
      "code": "E03_V05",
      "scene": "03",
      "role": "Discípulo 2",
      "actor": "Ana Sofía",
      "direction": "Temor inmediato; ritmo rápido y claro.",
      "text": "¡Despierta! ¡La tormenta nos va a vencer!",
      "profile": {
        "description": "Compañero en la barca; siente que la tormenta los supera y pide ayuda a Jesús.",
        "voice": "Urgente, entrecortado y espontáneo; proyectar sin saturar el micrófono. No convertir la angustia en un grito cómico."
      },
      "assignments": [
        {
          "actorId": "ana_sofia",
          "filename": "E03_V05_Ana_Sofia_Discipulo_2.wav"
        }
      ]
    },
    {
      "code": "E03_V06",
      "scene": "03",
      "role": "Jesús adulto",
      "actor": "Edward",
      "direction": "Orden firme, sin gritar; dos frases nítidas.",
      "text": "¡Calla! ¡Enmudece!",
      "profile": {
        "description": "Jesús demuestra autoridad sobre el viento y el mar sin necesidad de violencia.",
        "voice": "Voz firme y tranquila, breve y perfectamente articulada. Separar ambas órdenes con una pausa mínima; autoridad sin ira ni grito."
      },
      "assignments": [
        {
          "actorId": "edward",
          "filename": "E03_V06_Edward_Jesus_adulto.wav"
        }
      ]
    },
    {
      "code": "E03_V07",
      "scene": "03",
      "role": "Discípulo 1",
      "actor": "Denise",
      "direction": "Tras el silencio, asombro reverente.",
      "text": "¿Quién es este, que hasta el viento y el mar le obedecen?",
      "profile": {
        "description": "Está en la barca durante la tormenta: pasa del miedo a un asombro reverente al ver el mar en calma.",
        "voice": "Primera frase urgente, con temor real; después, bajar la intensidad, respirar y preguntar con admiración. Diferenciar de Isaías con un registro más conversacional."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E03_V07_Denise_Discipulo_1.wav"
        }
      ]
    },
    {
      "code": "E03_V08",
      "scene": "03",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Calma; enfatizar «Dios Poderoso».",
      "text": "Los discípulos vieron que Jesús no era solamente un maestro sabio. Él tenía autoridad sobre la creación. El viento y el mar obedecían su voz. Era Dios Poderoso.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E03_V08_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E03_V09",
      "scene": "03",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Reflexión más profunda, sin prisa.",
      "text": "¿Y cuando el enemigo no es una tormenta, sino el pecado, la culpa o la muerte?",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E03_V09_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E03_V10",
      "scene": "03",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Solemne; esperanza al decir «resucitó».",
      "text": "Jesús vino para hacer lo que nosotros no podíamos hacer. Es completamente Dios y completamente hombre. Su poder no se mostró dominando con violencia, sino acercándose con amor. Vino como un niño humilde, vivió sin pecado, murió en nuestro lugar y resucitó.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E03_V10_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E03_V11",
      "scene": "03",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Sorpresa gozosa por el contraste.",
      "text": "¡Qué sorprendente! El Dios Poderoso vino como un bebé.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E03_V11_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E03_V12",
      "scene": "03",
      "role": "Mensajero",
      "actor": "Julissa",
      "direction": "Convicción y aliento; sostener la voz.",
      "text": "Así lo anunció Isaías: «Dios Poderoso». No hay temor, debilidad ni enemigo más grande que su poder para salvar. Y cuando nos sentimos cansados, Él fortalece a los débiles.",
      "profile": {
        "description": "Anuncia los nombres Dios Poderoso y Príncipe de Paz y explica su significado para los viajeros.",
        "voice": "Tono luminoso y convencido, más declarativo que el Consejero. Destacar los nombres y cerrar las frases con esperanza."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E03_V12_Julissa_Mensajero.wav"
        }
      ]
    },
    {
      "code": "E03_V13",
      "scene": "03",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Seguridad creciente; cierre firme.",
      "text": "No dependemos de nuestra propia fuerza. Nuestro Salvador tiene poder para rescatarnos.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E03_V13_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E03_V14",
      "scene": "03",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Suave transición hacia el cuidado.",
      "text": "Pero los viajeros todavía tenían otra pregunta: si Dios es tan poderoso, ¿se acercará a nosotros? ¿Cuidará de nosotros siempre?",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E03_V14_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E04_V01",
      "scene": "04",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Tierno y contemplativo.",
      "text": "La tercera promesa hablaba de un cuidado que no termina. Las personas pueden cansarse, las cosas pueden cambiar y aun quienes nos aman no siempre pueden estar a nuestro lado. Pero Dios prometió un Salvador cuyo cuidado permanece para siempre.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E04_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E04_V02",
      "scene": "04",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Temor a la soledad; voz cercana.",
      "text": "A veces tenemos miedo de quedarnos solos. ¿Quién estará con nosotros cuando estemos débiles?",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E04_V02_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E04_V03",
      "scene": "04",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Pregunta sincera, casi íntima.",
      "text": "¿Y quién cuidará de nosotros cuando no sepamos siquiera qué necesitamos?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E04_V03_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E04_V04",
      "scene": "04",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Cálido; enumerar con calma.",
      "text": "Jesús nos muestra el corazón del Padre. Él conoce a los suyos, los cuida y no los abandona. Como el buen pastor, guía a su pueblo y promete llevarlo a un lugar donde ya no habrá hambre, sed, dolor ni lágrimas.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E04_V04_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E04_V05",
      "scene": "04",
      "role": "Buen pastor",
      "actor": "Edward",
      "direction": "Cuidado y seguridad; tono protector.",
      "text": "Mis ovejas oyen mi voz. Yo las conozco y ellas me siguen. Yo les doy vida eterna, y nadie las arrebatará de mi mano.",
      "profile": {
        "description": "Figura del cuidado de Jesús: guía, conoce y protege a sus ovejas. No es uno de los pastores de Belén.",
        "voice": "Conservar la identidad vocal de Jesús, pero con ternura, calma y cercanía. Afirmar «nadie las arrebatará» sin dureza."
      },
      "assignments": [
        {
          "actorId": "edward",
          "filename": "E04_V05_Edward_Buen_pastor.wav"
        }
      ]
    },
    {
      "code": "E04_V06",
      "scene": "04",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Alivio; certeza tranquila.",
      "text": "Entonces podemos confiar en Él, incluso cuando no entendemos lo que sucede.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E04_V06_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E04_V07",
      "scene": "04",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Didáctico y preciso; diferenciar Padre e Hijo.",
      "text": "Isaías llama al Salvador «Padre Eterno». Este nombre no significa que Jesús sea la misma persona que Dios Padre. Jesús es el Hijo y revela perfectamente cómo es el Padre: su amor, compasión, provisión y protección. Jesús existe desde siempre y su cuidado no tiene fin.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E04_V07_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E04_V08",
      "scene": "04",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Descubrimiento sencillo y confiado.",
      "text": "Él conoce nuestras necesidades antes de que se las pidamos.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E04_V08_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E04_V09",
      "scene": "04",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Gratitud; destacar perdón y salvación.",
      "text": "Y nos da lo más importante: perdón y salvación por medio de Jesús.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E04_V09_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E04_V10",
      "scene": "04",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Narrar con compasión; culminar con esperanza.",
      "text": "En una ocasión, Jesús alimentó a una multitud con unos pocos panes y peces. Él vio la necesidad de las personas y proveyó. Pero la mayor provisión fue entregar su propia vida para que pudiéramos recibir perdón y vida eterna.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E04_V10_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E04_V11",
      "scene": "04",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Consuelo profundo; respirar antes del cierre.",
      "text": "Ya no tenemos que vivir pensando que estamos solos. Su amor no tiene principio ni final.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E04_V11_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E04_V12",
      "scene": "04",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Reflexivo; introducir la necesidad de paz.",
      "text": "Hemos encontrado sabiduría, poder y cuidado eterno. Pero ¿cómo puede haber paz si nuestro pecado nos separa de Dios y las personas siguen haciéndose daño?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E04_V12_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E05_V01",
      "scene": "05",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Serio; transmitir heridas y necesidad.",
      "text": "Querían una paz verdadera, no una pausa breve entre conflictos. Querían que las heridas fueran sanadas y que la separación terminara.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E05_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E05_V02",
      "scene": "05",
      "role": "Persona 1",
      "actor": "Denise",
      "direction": "Dolor contenido; tono cerrado.",
      "text": "No quiero perdonarlo. Lo que hizo fue demasiado grande.",
      "profile": {
        "description": "Persona herida por un conflicto; se resiste a perdonar, pero luego se atreve a buscar reconciliación.",
        "voice": "Primera intervención seca y contenida, más dolida que agresiva; segunda vulnerable, con una pausa antes de la pregunta. No caricaturizar el enojo."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E05_V02_Denise_Persona_1.wav"
        }
      ]
    },
    {
      "code": "E05_V03",
      "scene": "05",
      "role": "Persona 2",
      "actor": "Amy",
      "direction": "Distancia defensiva, cansancio.",
      "text": "Yo tampoco quiero acercarme. Siempre terminamos lastimándonos.",
      "profile": {
        "description": "Persona distanciada por las heridas del conflicto. Al final reconoce su necesidad de pedir perdón.",
        "voice": "Inicio defensivo, fatigado; después voz suave y honesta. Dejar que «pedir perdón» suene a decisión sincera, no a disculpa automática."
      },
      "assignments": [
        {
          "actorId": "amy",
          "filename": "E05_V03_Amy_Persona_2.wav"
        }
      ]
    },
    {
      "code": "E05_V04",
      "scene": "05",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Tristeza lúcida; sin acusar.",
      "text": "Así está nuestro mundo. A veces decimos palabras que no podemos retirar y hacemos cosas que no podemos reparar.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E05_V04_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E05_V05",
      "scene": "05",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Preocupación profunda; pregunta abierta.",
      "text": "Y nuestro pecado también nos separa de Dios. ¿Quién puede arreglar algo tan profundo?",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E05_V05_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E05_V06",
      "scene": "05",
      "role": "Mensajero",
      "actor": "Julissa",
      "direction": "Firme y esperanzador; marcar el nombre.",
      "text": "Isaías anunció que el Salvador sería llamado «Príncipe de Paz». Su paz no sería solamente un sentimiento ni una tregua hecha por manos humanas. Él vendría a reconciliarnos con Dios.",
      "profile": {
        "description": "Anuncia los nombres Dios Poderoso y Príncipe de Paz y explica su significado para los viajeros.",
        "voice": "Tono luminoso y convencido, más declarativo que el Consejero. Destacar los nombres y cerrar las frases con esperanza."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E05_V06_Julissa_Mensajero.wav"
        }
      ]
    },
    {
      "code": "E05_V07",
      "scene": "05",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Solemne ante la cruz; terminar con esperanza.",
      "text": "La Biblia enseña que Jesús sostiene todas las cosas. Aunque el pecado nos hizo rebeldes y nos alejó de Dios, Jesús vino a hacer lo que nosotros no podíamos hacer: por medio de su muerte en la cruz, hizo la paz y abrió el camino para volver al Padre.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E05_V07_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E05_V08",
      "scene": "05",
      "role": "Persona 1",
      "actor": "Denise",
      "direction": "Vulnerabilidad; tender un puente.",
      "text": "¿Podemos comenzar de nuevo?",
      "profile": {
        "description": "Persona herida por un conflicto; se resiste a perdonar, pero luego se atreve a buscar reconciliación.",
        "voice": "Primera intervención seca y contenida, más dolida que agresiva; segunda vulnerable, con una pausa antes de la pregunta. No caricaturizar el enojo."
      },
      "assignments": [
        {
          "actorId": "denise",
          "filename": "E05_V08_Denise_Persona_1.wav"
        }
      ]
    },
    {
      "code": "E05_V09",
      "scene": "05",
      "role": "Persona 2",
      "actor": "Amy",
      "direction": "Sincera, suave; disposición a perdonar.",
      "text": "Sí. Quiero pedir perdón y también aprender a perdonar.",
      "profile": {
        "description": "Persona distanciada por las heridas del conflicto. Al final reconoce su necesidad de pedir perdón.",
        "voice": "Inicio defensivo, fatigado; después voz suave y honesta. Dejar que «pedir perdón» suene a decisión sincera, no a disculpa automática."
      },
      "assignments": [
        {
          "actorId": "amy",
          "filename": "E05_V09_Amy_Persona_2.wav"
        }
      ]
    },
    {
      "code": "E05_V10",
      "scene": "05",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Crecer de consuelo a esperanza futura.",
      "text": "La paz que Jesús trae comienza con nuestra reconciliación con Dios y transforma también la manera en que tratamos a los demás. Un día Cristo regresará y hará nuevas todas las cosas. Ya no habrá guerra, dolor ni tristeza. Su reino de paz no tendrá fin.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E05_V10_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E05_V11",
      "scene": "05",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Gratitud; dejar la frase suspendida.",
      "text": "La Navidad celebra que el Príncipe de Paz ya vino...",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E05_V11_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E05_V12",
      "scene": "05",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Continuar la frase anterior, con esperanza.",
      "text": "...y también nos hace esperar el día en que regresará como Rey.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E05_V12_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E05_V13",
      "scene": "05",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Recapitular con claridad y crear expectativa.",
      "text": "Los cuatro nombres ya no eran un misterio. El Salvador sería la sabiduría que guía, el poder que salva, el amor que cuida para siempre y la paz que reconcilia. Pero ¿cuándo llegaría? ¿Y cómo vendría?",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E05_V13_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E06_V01",
      "scene": "06",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Expectante; contraste entre grandeza y humildad.",
      "text": "Pasaron los años. Las generaciones esperaron. Y cuando llegó el momento señalado por Dios, la promesa comenzó a cumplirse de una manera que pocos habrían imaginado. No llegó un ejército. No hubo un palacio preparado ni una multitud de gobernantes. Dios vino al mundo como un bebé.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E06_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E06_V02",
      "scene": "06",
      "role": "José",
      "actor": "Edward",
      "direction": "Cansancio leve, protección y calma.",
      "text": "María, no encontramos lugar para hospedarnos. Descansaremos aquí.",
      "profile": {
        "description": "Acompaña a María en Belén, no encuentra alojamiento y procura un lugar donde descansar.",
        "voice": "Voz humana, protectora y algo cansada; serenidad a pesar de la dificultad. Más cotidiana que Jesús y el Buen pastor."
      },
      "assignments": [
        {
          "actorId": "edward",
          "filename": "E06_V02_Edward_Jose.wav"
        }
      ]
    },
    {
      "code": "E06_V03",
      "scene": "06",
      "role": "María (madre de Jesús, M10)",
      "actor": "Ana Sofía",
      "direction": "Dulzura y fe; sin prisa.",
      "text": "Dios está con nosotros. Él cumplirá su promesa.",
      "profile": {
        "description": "Madre de Jesús, en un ambiente humilde y tras un viaje agotador. Confía en que Dios cumplirá su promesa.",
        "voice": "Voz dulce, reposada y segura, con cansancio leve y esperanza profunda. No sonar temerosa ni infantil; distinguirla del Discípulo 2."
      },
      "assignments": [
        {
          "actorId": "ana_sofia",
          "filename": "E06_V03_Ana_Sofia_Maria_madre_de_Jesus_M10.wav"
        }
      ]
    },
    {
      "code": "E06_V04",
      "scene": "06",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Reverencia; dejar respirar los cuatro nombres.",
      "text": "Y allí, en la humildad de un establo, nació Jesús. El Consejero Admirable, Dios Poderoso, Padre Eterno y Príncipe de Paz había venido a nosotros.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E06_V04_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E06_V05",
      "scene": "06",
      "role": "Ángel",
      "actor": "Amy",
      "direction": "Tranquilizar primero; luego gozo luminoso.",
      "text": "¡No teman! Porque les traigo buenas noticias de gran alegría para todo el pueblo: hoy les ha nacido, en la ciudad de David, un Salvador, que es Cristo el Señor. Esto les servirá de señal: encontrarán al niño envuelto en pañales y acostado en un pesebre.",
      "profile": {
        "description": "Anuncia a los pastores el nacimiento del Salvador; su primera misión es tranquilizarlos.",
        "voice": "Voz clara, brillante y gozosa, con solemnidad. «¡No teman!» es tranquilizador; elevar la alegría en el anuncio sin gritar."
      },
      "assignments": [
        {
          "actorId": "amy",
          "filename": "E06_V05_Amy_Angel.wav"
        }
      ]
    },
    {
      "code": "E06_V06",
      "scene": "06",
      "role": "Coro de ángeles",
      "actor": "Todos",
      "direction": "Unísono jubiloso, reverente.",
      "text": "¡Gloria a Dios en las alturas, y en la tierra paz!",
      "profile": {
        "description": "Voces celestiales que celebran el nacimiento de Jesús.",
        "voice": "Unísono amplio, alegre y reverente. Mantener el mismo ritmo y las mismas pausas; no cantar salvo indicación de dirección."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E06_V06_Eluard_Coro_de_angeles.wav"
        },
        {
          "actorId": "julissa",
          "filename": "E06_V06_Julissa_Coro_de_angeles.wav"
        },
        {
          "actorId": "salomon",
          "filename": "E06_V06_Salomon_Coro_de_angeles.wav"
        },
        {
          "actorId": "denise",
          "filename": "E06_V06_Denise_Coro_de_angeles.wav"
        },
        {
          "actorId": "ivaneska",
          "filename": "E06_V06_Ivaneska_Coro_de_angeles.wav"
        },
        {
          "actorId": "edward",
          "filename": "E06_V06_Edward_Coro_de_angeles.wav"
        },
        {
          "actorId": "ana_sofia",
          "filename": "E06_V06_Ana_Sofia_Coro_de_angeles.wav"
        },
        {
          "actorId": "amy",
          "filename": "E06_V06_Amy_Coro_de_angeles.wav"
        },
        {
          "actorId": "naomy",
          "filename": "E06_V06_Naomy_Coro_de_angeles.wav"
        }
      ]
    },
    {
      "code": "E06_V07",
      "scene": "06",
      "role": "Pastor 1",
      "actor": "Julissa",
      "direction": "Entusiasmo espontáneo; invitar a caminar.",
      "text": "¡Vamos a Belén! ¡Veamos lo que el Señor nos ha anunciado!",
      "profile": {
        "description": "Pastor de Belén que impulsa a los demás a ir al pesebre y anuncia el cumplimiento de la promesa.",
        "voice": "Voz cotidiana, entusiasta y espontánea; más rápida que la del Consejero o Mensajero. Reverencia al llegar al pesebre."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E06_V07_Julissa_Pastor_1.wav"
        }
      ]
    },
    {
      "code": "E06_V08",
      "scene": "06",
      "role": "Pastor 2",
      "actor": "Naomy",
      "direction": "Asombro gozoso, breve y claro.",
      "text": "¡El Salvador ha nacido!",
      "profile": {
        "description": "Pastor de Belén que celebra el nacimiento y proclama el nombre Príncipe de Paz.",
        "voice": "Voz vivaz y admirada, con alegría sincera. Frases breves, claras y enérgicas; evitar competir con Pastor 1."
      },
      "assignments": [
        {
          "actorId": "naomy",
          "filename": "E06_V08_Naomy_Pastor_2.wav"
        }
      ]
    },
    {
      "code": "E06_V09",
      "scene": "06",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Descubrimiento reverente; tono cálido.",
      "text": "El Consejero Admirable vino a mostrarnos la sabiduría de Dios.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E06_V09_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E06_V10",
      "scene": "06",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Convicción; contraste niño y poder.",
      "text": "El Dios Poderoso vino como un niño, pero tiene poder para salvarnos del pecado y de la muerte.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E06_V10_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E06_V11",
      "scene": "06",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Ternura; dar peso al amor eterno.",
      "text": "El Padre Eterno nos muestra el amor y el cuidado de Dios, un amor que nunca termina.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E06_V11_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E06_V12",
      "scene": "06",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Esperanza serena, mirada al futuro.",
      "text": "Y el Príncipe de Paz vino a reconciliarnos con Dios y un día traerá paz para siempre.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E06_V12_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E06_V13",
      "scene": "06",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Solemnidad en la cruz; elevar al hablar de resurrección.",
      "text": "El niño del pesebre crecería. Enseñaría con sabiduría, mostraría el poder de Dios, cuidaría a los suyos y entregaría su vida en la cruz. Pero la muerte no tendría la última palabra: Jesús resucitaría. Y un día volverá como Rey.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E06_V13_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E06_V14",
      "scene": "06",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Emoción contenida; énfasis en Salvador.",
      "text": "La promesa no era solamente que nacería un niño. La promesa era que Dios nos daría al Salvador que necesitábamos.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E06_V14_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E06_V15",
      "scene": "06",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Gozo pleno, sin saturar.",
      "text": "¡La esperanza ha llegado! ¡Jesús ha venido!",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E06_V15_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E06_V16",
      "scene": "06",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Cierre cálido, seguro y esperanzador.",
      "text": "Por eso celebramos la Navidad. No porque todo en nuestro mundo esté bien, sino porque Dios cumplió su promesa. Jesús vino a rescatarnos y volverá para hacer nuevas todas las cosas.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E06_V16_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E07_V01",
      "scene": "07",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Alegría narrativa; ritmo natural.",
      "text": "Cuando los pastores vieron al niño, no se quedaron callados. Contaron lo que habían escuchado y visto, y regresaron glorificando y alabando a Dios.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E07_V01_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E07_V02",
      "scene": "07",
      "role": "Pastor 1",
      "actor": "Julissa",
      "direction": "Gozo y certeza; voz abierta.",
      "text": "¡Dios ha cumplido su promesa!",
      "profile": {
        "description": "Pastor de Belén que impulsa a los demás a ir al pesebre y anuncia el cumplimiento de la promesa.",
        "voice": "Voz cotidiana, entusiasta y espontánea; más rápida que la del Consejero o Mensajero. Reverencia al llegar al pesebre."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E07_V02_Julissa_Pastor_1.wav"
        }
      ]
    },
    {
      "code": "E07_V03",
      "scene": "07",
      "role": "Pastor 2",
      "actor": "Naomy",
      "direction": "Alegría espontánea y clara.",
      "text": "¡El Salvador ha nacido!",
      "profile": {
        "description": "Pastor de Belén que celebra el nacimiento y proclama el nombre Príncipe de Paz.",
        "voice": "Voz vivaz y admirada, con alegría sincera. Frases breves, claras y enérgicas; evitar competir con Pastor 1."
      },
      "assignments": [
        {
          "actorId": "naomy",
          "filename": "E07_V03_Naomy_Pastor_2.wav"
        }
      ]
    },
    {
      "code": "E07_V04",
      "scene": "07",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Gratitud sincera; invitar a reflexionar.",
      "text": "Nosotros también podemos responder con gratitud. Jesús merece algo más que un lugar entre las muchas cosas que hacemos en Navidad.",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E07_V04_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E07_V05",
      "scene": "07",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Convicción; separar las cuatro acciones.",
      "text": "Podemos confiar en su sabiduría, descansar en su poder, vivir seguros en su cuidado y compartir la paz que hemos recibido.",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E07_V05_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E07_V06",
      "scene": "07",
      "role": "Narrador",
      "actor": "Eluard",
      "direction": "Esperanza y llamado cercano.",
      "text": "Y mientras esperamos que Jesús regrese, recordamos que su reino no tendrá fin. El mundo todavía necesita su paz, y nosotros podemos anunciar esta buena noticia a todos.",
      "profile": {
        "description": "Conduce toda la historia; conoce el sentido de la promesa y enlaza las siete escenas. No es un personaje de la acción.",
        "voice": "Voz cálida, clara y estable; ritmo contemplativo, con pausas antes de cada revelación. Evoluciona de solemnidad a alegría. No sonar como un locutor apresurado."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E07_V06_Eluard_Narrador.wav"
        }
      ]
    },
    {
      "code": "E07_V07",
      "scene": "07",
      "role": "María (viajera, M01)",
      "actor": "Ivaneska",
      "direction": "Proclamación clara, con energía.",
      "text": "¡Jesús es nuestro Consejero Admirable!",
      "profile": {
        "description": "Joven viajera que busca respuestas al dolor y la confusión. Empieza vulnerable, descubre las cuatro promesas y termina agradecida.",
        "voice": "Voz juvenil, cercana y sincera. Preguntas genuinas, respiración más corta ante el peligro y tono cada vez más seguro. En Belén, emoción contenida y gratitud."
      },
      "assignments": [
        {
          "actorId": "ivaneska",
          "filename": "E07_V07_Ivaneska_Maria_viajera_M01.wav"
        }
      ]
    },
    {
      "code": "E07_V08",
      "scene": "07",
      "role": "Elías",
      "actor": "Salomón",
      "direction": "Firmeza jubilosa.",
      "text": "¡Jesús es nuestro Dios Poderoso!",
      "profile": {
        "description": "Viajero reflexivo, preocupado por el sufrimiento y la injusticia. Busca soluciones y aprende a confiar en el Salvador.",
        "voice": "Tono natural, reflexivo y algo inquieto al comienzo. Marcar las preguntas sin exagerar. La sorpresa se transforma en convicción y gozo."
      },
      "assignments": [
        {
          "actorId": "salomon",
          "filename": "E07_V08_Salomon_Elias.wav"
        }
      ]
    },
    {
      "code": "E07_V09",
      "scene": "07",
      "role": "Pastor 1",
      "actor": "Julissa",
      "direction": "Calidez y reverencia; no correr.",
      "text": "¡Jesús es nuestro Padre Eterno, que revela el amor y el cuidado del Padre!",
      "profile": {
        "description": "Pastor de Belén que impulsa a los demás a ir al pesebre y anuncia el cumplimiento de la promesa.",
        "voice": "Voz cotidiana, entusiasta y espontánea; más rápida que la del Consejero o Mensajero. Reverencia al llegar al pesebre."
      },
      "assignments": [
        {
          "actorId": "julissa",
          "filename": "E07_V09_Julissa_Pastor_1.wav"
        }
      ]
    },
    {
      "code": "E07_V10",
      "scene": "07",
      "role": "Pastor 2",
      "actor": "Naomy",
      "direction": "Gozo y paz; sostener el cierre.",
      "text": "¡Jesús es nuestro Príncipe de Paz!",
      "profile": {
        "description": "Pastor de Belén que celebra el nacimiento y proclama el nombre Príncipe de Paz.",
        "voice": "Voz vivaz y admirada, con alegría sincera. Frases breves, claras y enérgicas; evitar competir con Pastor 1."
      },
      "assignments": [
        {
          "actorId": "naomy",
          "filename": "E07_V10_Naomy_Pastor_2.wav"
        }
      ]
    },
    {
      "code": "E07_V11",
      "scene": "07",
      "role": "Declaración final",
      "actor": "Todos",
      "direction": "Unísono; pausa entre exclamaciones.",
      "text": "¡Jesucristo es el Salvador prometido! ¡Gloria a Dios por el regalo de Jesús!",
      "profile": {
        "description": "El elenco declara unido que Jesús es el Salvador prometido.",
        "voice": "Voces sincronizadas, firmes y jubilosas. Pausa entre las dos exclamaciones. Cierre claro, sin gritos ni palabras añadidas."
      },
      "assignments": [
        {
          "actorId": "eluard",
          "filename": "E07_V11_Eluard_Declaracion_final.wav"
        },
        {
          "actorId": "julissa",
          "filename": "E07_V11_Julissa_Declaracion_final.wav"
        },
        {
          "actorId": "salomon",
          "filename": "E07_V11_Salomon_Declaracion_final.wav"
        },
        {
          "actorId": "denise",
          "filename": "E07_V11_Denise_Declaracion_final.wav"
        },
        {
          "actorId": "ivaneska",
          "filename": "E07_V11_Ivaneska_Declaracion_final.wav"
        },
        {
          "actorId": "edward",
          "filename": "E07_V11_Edward_Declaracion_final.wav"
        },
        {
          "actorId": "ana_sofia",
          "filename": "E07_V11_Ana_Sofia_Declaracion_final.wav"
        },
        {
          "actorId": "amy",
          "filename": "E07_V11_Amy_Declaracion_final.wav"
        },
        {
          "actorId": "naomy",
          "filename": "E07_V11_Naomy_Declaracion_final.wav"
        }
      ]
    }
  ]
};
