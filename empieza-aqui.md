---
layout: post
title: Empieza aquí
description: "Ruta de aprendizaje gratuita de ciberseguridad: investiga tu primera alerta, filtra registros, estudia laboratorios y aprende a verificar cambios de seguridad."
permalink: /empieza-aqui/
---

Este es mi cuaderno de aprendizaje de ciberseguridad. Encontrarás resoluciones de laboratorios, comandos de referencia y una serie dedicada a corregir configuraciones vulnerables.

<h2 id="ruta-defensiva">Ruta de defensa digital para empezar</h2>

Si estás aprendiendo ciberseguridad, no necesitas instalar herramientas para comenzar. Haz una práctica corta y luego contrasta lo aprendido con un laboratorio.

1. **Investiga tu primera alerta.** [Caso 01: ¿Fue realmente Camila?]({{ '/secdefend/' | relative_url }}?desde=secnotes). Ordena los registros, decide qué investigarías y redacta tu mini-informe antes de consultar la siguiente guía (10–15 minutos).
2. **Practica cómo filtrar registros.** [Guía de grep en SecTools]({{ '/sectools/' | relative_url }}#grep). Después de tu primer caso, utiliza una terminal simulada para encontrar eventos y distinguir observaciones de conclusiones.
3. **Lee una investigación completa.** Elige [BlueHorizon, análisis forense en Linux]({{ '/2026/12/18/TheHackerLabs-BlueHorizon.html' | relative_url }}) o [Santa Logs, análisis de eventos en Windows]({{ '/2026/06/12/TheHackerLabs-SantaLogs.html' | relative_url }}). Anota qué evidencia respalda la conclusión.
4. **Verifica un cambio de seguridad.** [Caso 02: ¿Puedes cerrar el cambio?]({{ '/secdefend/' | relative_url }}?desde=secnotes#caso-02). Practica la toma de decisiones antes de dar por terminado un cambio de hardening.

**Vuelve cuando quieras.** Consulta [SecNews]({{ '/noticias.html' | relative_url }}) los martes y jueves, y practica una nueva herramienta de [SecTools]({{ '/sectools/' | relative_url }}) los viernes. No necesitas completar todo en una sesión.

## 1. Prepara tu base

Antes de resolver una máquina, familiarízate con la terminal de Linux, permisos, procesos y servicios. Repasa también puertos TCP/UDP, DNS y peticiones HTTP. No necesitas dominarlo todo: anota los conceptos que aparezcan y vuelve sobre ellos al terminar.

## 2. Aborda un laboratorio por etapas

1. **Reconoce:** identifica el objetivo, sus puertos y los servicios expuestos.
2. **Enumera:** investiga cada servicio y formula una hipótesis a partir de lo que observas.
3. **Comprueba:** prueba la hipótesis y guarda la evidencia. Si falla, registra qué aprendiste.
4. **Profundiza:** una vez dentro, revisa identidades, permisos y configuraciones.
5. **Explica:** reconstruye la cadena completa y piensa qué cambio habría detenido cada paso.

Los laboratorios de esta web sirven para practicar en entornos propios o autorizados.

## 3. Usa los writeups como apoyo

Intenta resolver una etapa antes de leer la siguiente. Si te atascas, busca una pista concreta en el artículo y vuelve a tu terminal. Al terminar, explica con tus palabras por qué funcionó la técnica y repítela sin copiar la solución.

[Explora los artículos y filtra por técnica o sistema]({{ '/' | relative_url }}#catalog-title).

## 4. Conecta ataque y defensa

Para cada hallazgo, pregúntate: ¿qué lo permitió?, ¿qué registro o alerta podría detectarlo?, ¿cómo lo corregiría?, ¿cómo comprobaría que la corrección funciona?

La [serie de hardening de Metasploitable 2]({{ '/metasploitable2' | relative_url }}) está dedicada a esa parte del aprendizaje.

## 5. Construye tu referencia

Guarda comandos junto a su propósito, parámetros y resultado esperado. Anota versiones y errores: un comando aislado pierde utilidad si no sabes cuándo usarlo.

- [Cheatsheet de comandos]({{ '/cheatsheet/' | relative_url }})
- [Artículos por etiquetas]({{ '/tags/' | relative_url }})
- [Sobre SecNotes]({{ '/about' | relative_url }})

## Antes de dar por terminado un laboratorio

- Puedo describir la cadena de ataque sin mirar la solución.
- Entiendo qué evidencia justificó cada paso.
- Distingo la causa del fallo del comando que lo aprovechó.
- Puedo proponer una mitigación y una forma de comprobarla.
