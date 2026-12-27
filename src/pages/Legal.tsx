import React, { useEffect } from 'react';

const Legal: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bgDark py-12 px-4 text-gray-300">
      <div className="container mx-auto max-w-4xl bg-surface border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8 text-center border-b border-white/10 pb-6">
          Información Legal y Términos de Servicio
        </h1>

        <article className="space-y-8 text-sm leading-relaxed">
          <header className="space-y-3 border-b border-white/10 pb-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              POLÍTICA DE PRIVACIDAD Y TRATAMIENTO DE DATOS PERSONALES
            </h2>
            <div className="space-y-1 text-gray-300">
              <p>
                <strong className="text-white">Tu Canción</strong>
              </p>
              <p>
                <strong className="text-white">Versión:</strong> 2.5
              </p>
              <p>
                <strong className="text-white">Última actualización:</strong> 26 de diciembre de 2026
              </p>
            </div>
          </header>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              1. Responsable del tratamiento de datos personales
            </h3>
            <p>
              Esta Política regula la recopilación, utilización, almacenamiento, comunicación y protección de los datos personales de quienes utilizan <strong className="text-white">Tu Canción</strong>, sitio web destinado a la solicitud y contratación de canciones personalizadas.
            </p>
            <p>La responsable del tratamiento es:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong className="text-white">Responsable:</strong> Viviana Castillo Letelier.
              </li>
              <li>
                <strong className="text-white">Correo electrónico:</strong>{' '}
                <a href="mailto:contacto@tucancion.app" className="text-accent hover:underline">
                  contacto@tucancion.app
                </a>
              </li>
              <li>
                <strong className="text-white">Sitio web:</strong>{' '}
                <a
                  href="https://tucancion.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  https://tucancion.app
                </a>
              </li>
            </ul>
            <p>
              La responsable administra directamente el servicio y trata los datos personales asociados a las solicitudes de los usuarios.
            </p>
            <p>
              Esta política se rige por la legislación chilena sobre protección de datos personales, especialmente la Ley N.º 19.628 vigente y las modificaciones introducidas por la Ley N.º 21.719, cuya entrada en vigor está prevista para el 15 de octubre de 2027.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              2. Datos personales que podemos recopilar
            </h3>
            <p>
              Para prestar el servicio, Tu Canción puede recopilar las siguientes categorías de información:
            </p>

            <h4 className="font-bold text-white pt-2">2.1. Datos de identificación y contacto</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Nombre o identificación proporcionada por el usuario.</li>
              <li>Dirección de correo electrónico.</li>
              <li>Información necesaria para identificar y administrar la cuenta.</li>
            </ul>

            <h4 className="font-bold text-white pt-2">2.2. Datos relacionados con las solicitudes</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Historias, experiencias personales y relatos.</li>
              <li>Ideas, instrucciones, textos, letras y referencias para crear canciones.</li>
              <li>Preferencias musicales, estilos, instrumentos, géneros y estados de ánimo.</li>
              <li>Otros antecedentes necesarios para preparar, producir y entregar la canción personalizada.</li>
            </ul>

            <h4 className="font-bold text-white pt-2">2.3. Información de pagos</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Comprobantes de transferencia u otros documentos adjuntados para acreditar pagos.</li>
              <li>Información sobre la recepción y verificación de los pagos.</li>
              <li>Antecedentes necesarios para administrar solicitudes y resolver consultas o controversias.</li>
            </ul>
            <p>
              Tu Canción no solicita los datos completos de tarjetas bancarias ni las claves de acceso a cuentas financieras.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">3. Finalidades del tratamiento</h3>
            <p>
              Los datos personales serán tratados exclusivamente para las siguientes finalidades relacionadas con el servicio:
            </p>
            <p>a) Crear y administrar las cuentas de usuario.</p>
            <p>b) Recibir y gestionar solicitudes de canciones personalizadas.</p>
            <p>
              c) Producir y entregar las canciones conforme a las instrucciones y preferencias del usuario, utilizando las herramientas externas necesarias.
            </p>
            <p>d) Verificar los pagos y mantener los registros correspondientes.</p>
            <p>
              e) Comunicarnos con el usuario sobre su solicitud, entrega, consultas o eventuales incidencias.
            </p>
            <p>f) Mantener la seguridad y el funcionamiento del sitio web.</p>
            <p>
              g) Cumplir obligaciones legales, atender requerimientos de autoridades y ejercer o defender derechos cuando corresponda.
            </p>
            <p>
              Los datos no serán utilizados para finalidades incompatibles con las anteriores sin una base legal que lo permita.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              4. Bases legales y autorización para el tratamiento
            </h3>

            <h4 className="font-bold text-white pt-2">4.1. Régimen legal vigente</h4>
            <p>
              Hasta el 14 de octubre de 2027, el tratamiento se realizará conforme a la Ley N.º 19.628, que exige autorización expresa del titular, salvo que exista una habilitación legal aplicable.
            </p>
            <p>
              La autorización deberá ser informada y otorgarse por escrito o mediante un medio electrónico idóneo que permita dejar constancia de ella.
            </p>

            <h4 className="font-bold text-white pt-2">
              4.2. Bases de legitimidad conforme a la Ley N.º 21.719
            </h4>
            <p>
              Desde el 15 de octubre de 2027, Tu Canción aplicará la base de legitimidad correspondiente a cada tratamiento:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong className="text-white">Ejecución contractual y medidas precontractuales:</strong> administrar cuentas, recibir solicitudes, producir y entregar canciones y realizar las actuaciones solicitadas por el usuario.
              </li>
              <li>
                <strong className="text-white">Obligación legal:</strong> cumplir deberes legales, incluidos los relativos a antecedentes y registros que deban conservarse.
              </li>
              <li>
                <strong className="text-white">Interés legítimo:</strong> proteger la plataforma frente a accesos no autorizados, fraudes o usos abusivos, previa evaluación de la necesidad del tratamiento y de los derechos del titular.
              </li>
              <li>
                <strong className="text-white">Ejercicio o defensa de derechos:</strong> formular, ejercer o defender reclamaciones ante tribunales u organismos públicos.
              </li>
              <li>
                <strong className="text-white">Consentimiento:</strong> realizar tratamientos que requieran autorización, como el de datos sensibles cuando corresponda.
              </li>
            </ul>
            <p>
              Cada base se utilizará únicamente para la finalidad que justifique su aplicación.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              5. Contenidos e información proporcionados para crear canciones
            </h3>
            <p>
              El usuario puede proporcionar historias personales, experiencias, nombres, mensajes, textos, letras y otros antecedentes necesarios para crear su canción. Estos contenidos podrían incluir datos personales del propio usuario o de terceras personas.
            </p>
            <p>
              El usuario deberá evitar proporcionar datos de terceros que no sean necesarios y contar con las autorizaciones correspondientes cuando entregue información personal de otras personas.
            </p>
            <p>
              Tu Canción utilizará estos contenidos exclusivamente para prestar el servicio solicitado y no los destinará a publicidad propia, publicaciones promocionales ni finalidades ajenas al servicio sin la autorización correspondiente.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              6. Proveedores tecnológicos y destinatarios de los datos
            </h3>
            <p>
              Tu Canción utiliza <strong className="text-white">Google Firebase</strong>, de Google, para la autenticación, almacenamiento y funcionamiento de la plataforma, y <strong className="text-white">Suno, Inc.</strong> y <strong className="text-white">Musicful</strong> para la generación de canciones mediante inteligencia artificial. Para producirlas, podrán transmitirse a estos proveedores los textos, instrucciones, letras y referencias necesarios.
            </p>
            <p>
              Estos servicios pueden almacenar o tratar información fuera de Chile, incluidos Estados Unidos y otros países, conforme a sus propias condiciones y políticas de privacidad:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Suno:{' '}
                <a
                  href="https://suno.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline break-all"
                >
                  https://suno.com/privacy
                </a>
              </li>
              <li>
                Musicful:{' '}
                <a
                  href="https://www.musicful.ai/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline break-all"
                >
                  https://www.musicful.ai/privacy-policy/
                </a>
              </li>
              <li>
                Google Firebase:{' '}
                <a
                  href="https://firebase.google.com/support/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline break-all"
                >
                  https://firebase.google.com/support/privacy
                </a>
              </li>
            </ul>
            <p>
              Las transferencias internacionales se realizarán conforme a la legislación chilena aplicable. Hasta el 14 de octubre de 2027, se regirán por la Ley N.º 19.628 y las autorizaciones que correspondan. Desde el 15 de octubre de 2027, deberán ajustarse a los artículos 27 y 28 de la Ley N.º 21.719, mediante los mecanismos y garantías legalmente previstos.
            </p>
            <p>
              Los datos también podrán comunicarse a autoridades, tribunales u organismos competentes cuando exista una obligación legal o un requerimiento válido.
            </p>
            <p>
              Tu Canción no vende los datos personales de sus usuarios ni los entrega a terceros para campañas publicitarias propias.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">7. Datos personales sensibles</h3>
            <p>
              Las historias proporcionadas para crear canciones podrían revelar información íntima o sensible, como antecedentes de salud, creencias o experiencias traumáticas.
            </p>
            <p>
              Tu Canción recomienda evitar datos sensibles que no sean indispensables. Cuando el usuario decida proporcionarlos, su tratamiento requerirá la autorización expresa y específica que corresponda conforme a la legislación aplicable.
            </p>
            <p>
              Estos datos se utilizarán únicamente para producir la canción solicitada. No se emplearán para elaborar perfiles, clasificar usuarios ni realizar finalidades ajenas al servicio.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              8. Conservación y eliminación de los datos
            </h3>
            <p>
              Tu Canción conservará los datos personales y contenidos únicamente durante el tiempo necesario para cumplir las finalidades de esta política.
            </p>
            <p>
              Como regla general, la responsable eliminará manualmente, en un plazo máximo de <strong className="text-white">un mes contado desde la finalización del servicio contratado</strong>, los datos y contenidos asociados al usuario, incluidas las cuentas, comprobantes de pago, historias, textos, letras, instrucciones, demos, canciones terminadas, archivos de audio y demás materiales relacionados con la solicitud.
            </p>
            <p>
              Esta eliminación comprenderá los sistemas de Tu Canción y las plataformas externas utilizadas para producir las canciones. La responsable realizará directamente las gestiones de eliminación mediante las herramientas disponibles en cada plataforma.
            </p>
            <p>
              <strong className="text-white">Excepciones legales:</strong> podrán conservarse los antecedentes que deban mantenerse por obligación legal o que sean necesarios para formular, ejercer o defender derechos. En estos casos, la conservación se limitará a los datos y plazos correspondientes.
            </p>
            <p>
              La canción entregada al cliente podrá permanecer en poder de este indefinidamente, conforme a las condiciones de uso y licencia del servicio. Esto no obliga a Tu Canción a conservar una copia de los datos o materiales utilizados para producirla.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              9. Derechos de los titulares de datos personales
            </h3>
            <p>
              Los usuarios podrán ejercer los derechos reconocidos por la legislación chilena aplicable.
            </p>

            <h4 className="font-bold text-white pt-2">
              9.1. Derechos bajo la Ley N.º 19.628 vigente
            </h4>
            <p>Mientras se encuentre vigente su texto actual, el titular podrá solicitar:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Información sobre los datos personales que Tu Canción mantiene sobre él, su origen, finalidad y destinatarios.
              </li>
              <li>
                Rectificación de datos erróneos, inexactos, equívocos o incompletos.
              </li>
              <li>Cancelación o bloqueo cuando corresponda conforme a la ley.</li>
            </ul>
            <p>
              Su ejercicio estará sujeto a las condiciones y excepciones legales aplicables.
            </p>

            <h4 className="font-bold text-white pt-2">
              9.2. Derechos conforme a la Ley N.º 21.719
            </h4>
            <p>
              Desde el 15 de octubre de 2027, y conforme a las condiciones de dicha ley, los titulares podrán ejercer los siguientes derechos:
            </p>
            <p>
              a) <strong className="text-white">Acceso:</strong> conocer si se tratan sus datos y obtener la información correspondiente.
            </p>
            <p>
              b) <strong className="text-white">Rectificación:</strong> corregir datos inexactos, incompletos o desactualizados.
            </p>
            <p>
              c) <strong className="text-white">Supresión:</strong> solicitar la eliminación de sus datos cuando se cumplan los requisitos legales.
            </p>
            <p>
              d) <strong className="text-white">Oposición:</strong> oponerse a determinados tratamientos en los casos previstos por la ley.
            </p>
            <p>
              e) <strong className="text-white">Portabilidad:</strong> solicitar una copia de sus datos en los términos legales.
            </p>
            <p>
              f) <strong className="text-white">Bloqueo:</strong> solicitar la suspensión temporal del tratamiento cuando corresponda.
            </p>
            <p>
              g) <strong className="text-white">Revocación del consentimiento:</strong> retirar una autorización otorgada para tratamientos basados en el consentimiento, sin efecto retroactivo.
            </p>
            <p>
              El ejercicio de estos derechos no impedirá conservar los antecedentes exigidos por ley o amparados en otra base legítima aplicable.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              10. Procedimiento para ejercer los derechos
            </h3>
            <p>
              Para realizar consultas o ejercer sus derechos, el usuario podrá escribir a{' '}
              <a href="mailto:contacto@tucancion.app" className="text-accent hover:underline font-bold">
                contacto@tucancion.app
              </a>
              , indicando su nombre, el correo electrónico asociado a su cuenta y el derecho que desea ejercer.
            </p>
            <p>
              Tu Canción podrá solicitar antecedentes razonables para verificar la identidad del solicitante y evitar accesos o modificaciones no autorizados.
            </p>
            <p>
              Las solicitudes se atenderán conforme a los plazos y procedimientos legales vigentes al momento de su presentación.
            </p>
            <p>
              Mientras rija el texto actual de la Ley N.º 19.628, el titular podrá ejercer las acciones judiciales previstas en su artículo 16 cuando corresponda. Desde la entrada en vigor de la Ley N.º 21.719, podrá recurrir ante la Agencia de Protección de Datos Personales en los casos y condiciones establecidos por dicha normativa.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">11. Seguridad y confidencialidad</h3>
            <p>
              Tu Canción adopta medidas técnicas y organizativas razonables para proteger los datos personales contra pérdida, acceso no autorizado, alteración, divulgación o uso indebido.
            </p>
            <p>
              Estas medidas incluyen, según los servicios utilizados, autenticación de cuentas, conexiones seguras, proveedores tecnológicos con medidas de seguridad, restricción de acceso a la información y eliminación de datos conforme a los plazos establecidos.
            </p>
            <p>
              Ningún sistema informático ni transmisión por internet garantiza seguridad absoluta. Tu Canción adoptará medidas razonables para prevenir y gestionar incidentes conforme a las obligaciones legales aplicables.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">12. Cookies y tecnologías similares</h3>
            <p>
              El sitio web puede utilizar cookies y tecnologías similares para su funcionamiento, autenticación, seguridad y mantenimiento de las sesiones, así como para recordar preferencias y facilitar el uso de sus funcionalidades.
            </p>
            <p>
              Los servicios externos integrados también podrían utilizar tecnologías propias, conforme a sus políticas.
            </p>
            <p>
              El usuario podrá administrar o bloquear las cookies desde su navegador, aunque deshabilitar las necesarias podría afectar algunas funcionalidades del sitio.
            </p>
            <p>
              Tu Canción no utilizará cookies o tecnologías de seguimiento con fines publicitarios ajenos al servicio sin la autorización correspondiente.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              13. Tratamiento de datos de menores de edad
            </h3>
            <p>
              Tu Canción no está destinado a recopilar deliberadamente datos personales de menores sin las autorizaciones exigidas por la legislación aplicable.
            </p>
            <p>
              Si una solicitud incluye información personal de un menor, el usuario deberá contar con las autorizaciones de quien esté legalmente facultado para otorgarlas. Tu Canción podrá limitar o rechazar el tratamiento cuando no existan antecedentes suficientes para acreditarlas.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              14. Decisiones automatizadas y elaboración de perfiles
            </h3>
            <p>
              Tu Canción no utiliza datos personales para adoptar decisiones automatizadas que produzcan efectos jurídicos sobre los usuarios o les afecten significativamente de manera similar, ni elabora perfiles para clasificarlos, evaluar características personales o determinar su acceso a derechos o servicios.
            </p>
            <p>
              Las herramientas de inteligencia artificial utilizadas cumplen una función de producción musical a partir de las instrucciones y contenidos entregados por el usuario; no toman decisiones automatizadas sobre su persona.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">15. Modificaciones de esta política</h3>
            <p>
              Tu Canción podrá actualizar esta política para reflejar cambios legales, tecnológicos, operativos o relacionados con el servicio.
            </p>
            <p>
              Las modificaciones se publicarán en esta misma sección del sitio web, indicando la versión y fecha de actualización. Cuando impliquen una nueva finalidad de tratamiento o requieran autorización adicional, se solicitará el consentimiento correspondiente cuando así lo exija la legislación aplicable.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">16. Legislación aplicable</h3>
            <p>
              Esta política se rige por las leyes de la República de Chile, especialmente la Ley N.º 19.628 y sus modificaciones.
            </p>
            <p>
              Desde la entrada en vigor de la Ley N.º 21.719, se aplicarán sus nuevas disposiciones conforme a los plazos y condiciones establecidos en dicha normativa.
            </p>
            <p>
              Las cuestiones relacionadas con el tratamiento de datos personales se abordarán conforme a la legislación chilena y a las competencias de las autoridades y tribunales correspondientes.
            </p>
          </section>

          <footer className="border-t border-white/10 pt-6 space-y-1 text-gray-300">
            <p>
              <strong className="text-white">Tu Canción</strong>
            </p>
            <p>
              <strong className="text-white">Responsable:</strong> Viviana Castillo Letelier
            </p>
            <p>
              <strong className="text-white">Contacto:</strong>{' '}
              <a href="mailto:contacto@tucancion.app" className="text-accent hover:underline">
                contacto@tucancion.app
              </a>
            </p>
            <p>
              <strong className="text-white">Versión 2.5 — 26 de diciembre de 2026</strong>
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
};

export default Legal;