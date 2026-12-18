# 00 · Manifiesto ODD

## Propósito

Casa Ámbar es una marca de moda que quiere sentirse cercana, cuidada y fácil de comprar. Este proyecto usa el método ODD para convertir esa intención en un prototipo verificable y en una ruta clara hacia WordPress + WooCommerce, evitando decisiones improvisadas o funcionalidades sin justificación.

## Principios de trabajo

1. **La experiencia antes que la tecnología.** Primero se define qué necesita la clienta en cada momento (descubrir, elegir talla, confiar, pagar); después se elige cómo implementarlo.
2. **Mobile-first y editorial.** La primera vista debe funcionar en un teléfono real: lectura clara, acciones alcanzables, imágenes protagonistas y navegación sin fricción. En escritorio se amplía la composición, no se complica.
3. **Una sola fuente de verdad.** El prototipo es la referencia visual y funcional vigente. La documentación registra el porqué y las reglas; si algo difiere, se corrige y se anota.
4. **Decisiones con rastro.** Toda decisión relevante queda registrada con contexto, alternativas descartadas y consecuencias. Las suposiciones se marcan como supuestos, no como hechos.
5. **Demo honesta.** El prototipo debe verse terminado y ser claro cuando algo es simulado: pagos, pedidos, cuentas, inventario y envíos no son reales. Los datos de ejemplo se identifican como sustituibles.
6. **Contenido y comercio separados del diseño.** Los productos, precios, existencias y políticas son datos; la interfaz debe poder recibirlos de una fuente real en WordPress sin rediseñar la experiencia.
7. **Accesibilidad como parte del acabado.** Navegación por teclado, foco visible, etiquetas, contraste, movimiento reducido y mensajes de estado forman parte de la definición de terminado.
8. **Evidencia antes de cerrar.** Un flujo no está terminado porque “se ve bien”: debe probarse en escritorio y móvil, con estados vacíos, errores, límites y persistencia.
9. **Privacidad mínima.** El prototipo no envía datos a servidores; solo usa `localStorage` para carrito y favoritos. La tienda real deberá tratar datos personales con aviso, base legal y seguridad adecuados.
10. **Conversión sin oscuros.** Sin cargos sorpresa, sin mensajes de urgencia falsos, sin ocultar costos de envío. La confianza es parte de la propuesta de marca.

## Límites de esta etapa

- Es una **prueba de concepto visual e interactiva**, no una tienda operativa.
- No hay backend, base de datos, autenticación, pasarela de pago, cálculo real de envíos, apartado de inventario ni envío de correos.
- El checkout y la cuenta son recorridos simulados en el navegador.
- Los textos legales son ejemplos y requieren revisión profesional antes de publicar.
- Las fotografías, precios, stock, horarios y datos de contacto son de demostración hasta que negocio los confirme.

## Definición de terminado para el prototipo

Un flujo se considera terminado cuando:

- Se puede completar en escritorio y móvil sin depender de un dispositivo específico.
- Tiene estados iniciales, de éxito, vacíos, límite y error cuando aplica.
- Respeta las reglas de negocio registradas (stock, envíos, pagos, totales).
- Es accesible con teclado y lectores de pantalla en lo esencial.
- No produce errores de consola ni overflow horizontal.
- Está documentado en el flujo correspondiente y en el registro de cambios.

## Ritual de trabajo

1. **Entender:** brief, marca, público, restricciones y datos disponibles.
2. **Prototipar:** construir la experiencia con contenido realista de demostración.
3. **Probar:** recorridos completos, casos límite, capturas y revisión visual.
4. **Documentar:** decisiones, estado real, límites y backlog priorizado.
5. **Decidir el siguiente corte:** qué se valida con negocio antes de pasar a WordPress/WooCommerce.
