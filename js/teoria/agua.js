/* Fundamento teórico de los módulos de cálculo en el agua. El formato está explicado en s1.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {}), R = CALC.crudo;

  T.mezcla = {
    teoria: [
      { t: 'Balance de masa', p: R`En un tanque de mezcla completa la concentración es la misma en todos los puntos, y también en la salida. La masa cambia según la diferencia entre lo que entra y lo que sale.`, ec: R`V\,\frac{dC}{dt}=Q\,C_e-Q\,C\ \Rightarrow\ \frac{dC}{dt}=\frac{Q}{V}\,(C_e-C)` },
      { t: 'Solución y comprobación', p: R`La función que cumple esa igualdad y vale $C_0$ al comienzo es una exponencial. Al derivarla se recupera el balance.`, ec: [R`C(t)=C_e+(C_0-C_e)\,e^{-Qt/V}`, R`C^{\prime}(t)=-\frac{Q}{V}(C_0-C_e)\,e^{-Qt/V}=\frac{Q}{V}\left(C_e-C(t)\right)`] },
      { t: 'Límite', p: R`Cuando $t\to\infty$ la exponencial tiende a cero. La recta $C=C_e$ es una asíntota horizontal y no depende de la concentración inicial.`, ec: R`\lim_{t\to\infty}C(t)=C_e` },
      { t: 'Tiempo de residencia', p: R`$\theta=V/Q$ es la escala de tiempo del proceso. En $t=\theta$ se ha recorrido el 63,2 % del cambio; en $3\theta$, el 95 %, y en $4{,}6\,\theta$, el 99 %.`, ec: R`\frac{C(t)-C_0}{C_e-C_0}=1-e^{-t/\theta}` },
      { t: 'Si además hay una reacción', p: R`Cuando el contaminante decae dentro del tanque a razón de $kC$, la concentración de equilibrio se obtiene al igualar la derivada a cero, sin resolver la ecuación.`, ec: R`Q\,C_e-Q\,C-kVC=0\ \Rightarrow\ C_{\infty}=\frac{Q\,C_e}{Q+kV}` },
    ],
    supuestos: ['La mezcla es completa e instantánea. En un tanque real hay zonas muertas y cortocircuitos.', 'El volumen y los caudales son constantes, y la sustancia no reacciona ni se evapora.'],
    preguntas: [
      [R`¿En qué momento cambia más rápido la concentración?`, R`Al comienzo, cuando la diferencia $C_e-C$ es mayor. Después la razón de cambio disminuye siempre.`],
      ['Dos tanques tienen distinto volumen y el mismo tiempo de residencia. ¿Se lavan igual de rápido?', R`Sí. En la solución solo aparece el cociente $Q/V$.`],
      ['¿Por qué renovar una vez el volumen no reemplaza toda el agua?', R`Porque sale mezcla. Queda una fracción $e^{-1}\approx0{,}37$ del agua inicial.`],
    ],
    fuentes: ['stewart', 'chapra', 'larson'],
  };

  T.vaciado = {
    teoria: [
      { t: 'Ley de Torricelli', p: R`La velocidad ideal del chorro es la que tendría un cuerpo que cae desde la superficie hasta el orificio. El coeficiente de descarga corrige la contracción del chorro y las pérdidas.`, ec: [R`v=\sqrt{2gh}`, R`Q=C_d\,a\,\sqrt{2gh}`] },
      { t: 'Ecuación del nivel', p: R`El volumen que sale es el que pierde el tanque. En un tanque de sección constante $A$ la derivada del nivel es proporcional a su raíz.`, ec: R`A\,\frac{dh}{dt}=-C_d\,a\,\sqrt{2gh}\ \Rightarrow\ \frac{dh}{dt}=-k\sqrt h,\qquad k=\frac{C_d\,a}{A}\sqrt{2g}` },
      { t: 'La raíz del nivel es lineal', p: R`Con la regla de la cadena, la derivada de $\sqrt h$ resulta constante. Ese es el modo más simple de resolver el problema y de comprobarlo con mediciones.`, ec: R`\frac{d}{dt}\sqrt h=\frac{1}{2\sqrt h}\,\frac{dh}{dt}=-\frac k2\ \Rightarrow\ h(t)=\left(\sqrt{h_0}-\frac k2\,t\right)^2` },
      { t: 'Tiempo de vaciado', p: R`Es el doble del que se obtendría con el caudal inicial constante, porque el caudal medio es la mitad del inicial.`, ec: R`T=\frac{2\sqrt{h_0}}{k}=\frac{A}{C_d\,a}\sqrt{\frac{2h_0}{g}}` },
      { t: 'Alcance del chorro', p: R`Desde un orificio lateral situado a una altura $y$ del suelo, en un tanque con nivel $H$, el chorro cae a una distancia $x$. El máximo está a media altura.`, ec: R`x(y)=2\sqrt{y\,(H-y)}\ \Rightarrow\ x^{\prime}(y)=0\ \text{ en }\ y=\frac H2` },
    ],
    supuestos: [R`El tanque es mucho más ancho que el orificio, de modo que la velocidad de la superficie se desprecia.`, R`$C_d$ es constante. En la realidad cambia un poco cuando el nivel es muy bajo.`, R`Se usa $g=9{,}81\ \text{m/s}^2$, y el tanque está abierto a la atmósfera.`],
    preguntas: [
      ['A la mitad del tiempo de vaciado, ¿qué fracción del agua queda?', R`La cuarta parte, porque $h=h_0\left(1-\frac tT\right)^2$ y con $t=\frac T2$ da $\frac{h_0}{4}$.`],
      ['Si se duplica el diámetro del orificio, ¿cómo cambia el tiempo?', 'Se divide entre 4, porque el área del orificio se multiplica por 4.'],
      ['¿Qué forma debería tener un tanque para que el nivel bajara a velocidad constante?', R`El área tendría que ser proporcional a $\sqrt h$. Con sección circular, el radio es proporcional a $\sqrt[4]{h}$: es la forma de un reloj de agua.`],
    ],
    fuentes: ['mott', 'stewart', 'larson'],
  };

  T.hidrograma = {
    teoria: [
      { t: 'Una potencia que sube y una exponencial que baja', p: R`Al comienzo domina la potencia y el caudal crece. Después domina la exponencial y el caudal vuelve al valor base.`, ec: R`Q(t)=Q_b+Q_p\left(\frac{t}{t_p}\right)^{n}e^{\,n\left(1-t/t_p\right)}` },
      { t: 'Máximo', p: R`La derivada tiene un solo cero para $t>0$ y cambia de positiva a negativa: hay un máximo absoluto en $t_p$.`, ec: R`Q^{\prime}(t)=\frac{n\,Q_p}{t_p}\left(\frac{t}{t_p}\right)^{n-1}\left(1-\frac{t}{t_p}\right)e^{\,n\left(1-t/t_p\right)}` },
      { t: 'Inflexiones', p: R`Son simétricas respecto al pico. En la primera el caudal sube más rápido y en la segunda baja más rápido.`, ec: R`Q^{\prime\prime}(t)=0\ \Rightarrow\ t=t_p\left(1\pm\frac{1}{\sqrt n}\right)` },
      { t: 'De dónde sale la forma', p: R`Nash (1957) representó la cuenca como varios embalses lineales iguales en serie. Con $N$ embalses de constante $K$, la respuesta es una curva gamma con $n=N-1$ y $t_p=(N-1)K$.`, ec: R`u(t)=\frac{1}{K\,(N-1)!}\left(\frac tK\right)^{N-1}e^{-t/K}` },
      { t: 'Hallar n con dos tiempos', p: 'Si se leen en un registro el tiempo al pico y el de ascenso más rápido, el parámetro de forma se despeja.', ec: R`n=\left(1-\frac{t_1}{t_p}\right)^{-2}` },
    ],
    supuestos: ['Es una sola crecida, producida por una lluvia, y el caudal base es constante.', 'La curva gamma es un modelo. Un hidrograma real puede tener varios picos y se ajusta con mediciones.', 'Los valores de los escenarios son ilustrativos y no corresponden a un río.'],
    preguntas: [
      ['¿Qué significa que el caudal tenga un punto de inflexión antes del pico?', 'Que el ascenso es más rápido en ese momento. Es la peor condición para quien está en la orilla, aunque el caudal todavía no sea el máximo.'],
      [R`¿Qué pasa con la forma del hidrograma cuando $n$ aumenta?`, R`Las inflexiones se acercan al pico, a una distancia $\frac{t_p}{\sqrt n}$, y la crecida se concentra.`],
      ['La urbanización de una cuenca reduce el tiempo al pico. ¿Cómo cambia la rapidez de ascenso si el pico es el mismo?', R`Aumenta: $Q^{\prime}$ es inversamente proporcional a $t_p$.`],
    ],
    fuentes: ['nash', 'chowmm', 'stewart'],
  };

  T.logistica = {
    teoria: [
      { t: 'Crecimiento con límite', p: R`La tasa por habitante no es constante: disminuye de forma lineal a medida que la población se acerca a $K$. Verhulst propuso este modelo en 1838.`, ec: R`\frac{dP}{dt}=rP\left(1-\frac PK\right)` },
      { t: 'Solución', p: R`La gráfica tiene forma de S y dos asíntotas horizontales, $P=0$ y $P=K$.`, ec: R`P(t)=\frac{K}{1+B\,e^{-rt}},\qquad B=\frac{K-P_0}{P_0}` },
      { t: 'Inflexión', p: R`La segunda derivada se obtiene de la propia ecuación con la regla de la cadena. Cambia de signo en $P=\frac K2$, donde el crecimiento es máximo.`, ec: [R`P^{\prime\prime}=r\left(1-\frac{2P}{K}\right)P^{\prime}`, R`P^{\prime}_{\text{máx}}=\frac{rK}{4}`] },
      { t: 'De la población al caudal', p: R`El caudal medio diario es la población por el consumo de cada habitante. Con 86.400 s por día queda en L/s, y su derivada es proporcional a $P^{\prime}$.`, ec: R`q=\frac{P\cdot d}{86.400}\qquad \frac{dq}{dt}=\frac{d}{86.400}\,\frac{dP}{dt}` },
      { t: 'Valores de diseño en Colombia', p: 'El artículo 43 de la Resolución 0330 de 2017 fija la dotación neta máxima según la altura sobre el nivel del mar: 140 L por habitante al día por debajo de 1.000 m, 130 entre 1.000 y 2.000 m, y 120 por encima de 2.000 m. El caudal medio se corrige después con las pérdidas y con los coeficientes de consumo máximo diario y horario.' },
    ],
    supuestos: [R`$r$ y $K$ son constantes. En una ciudad real dependen de la migración y de la economía, y se estiman con los censos.`, 'La demanda es el caudal medio, sin pérdidas ni coeficientes de consumo máximo.', 'Las casas y el tanque de la escena representan proporciones, no cantidades.'],
    preguntas: [
      ['¿En qué se parecen el modelo logístico y el exponencial al comienzo?', R`Si $P$ es mucho menor que $K$, el paréntesis vale casi 1 y queda $P^{\prime}\approx rP$, que es el crecimiento exponencial.`],
      [R`La población inicial es mayor que $\frac K2$. ¿Tiene la gráfica una inflexión para $t>0$?`, 'No. La inflexión quedó en el pasado, y la curva es cóncava hacia abajo desde el inicio.'],
      ['¿Por qué ampliar el acueducto justo en la inflexión puede ser tarde?', 'Porque es cuando la demanda aumenta más rápido, y una obra tarda años en diseñarse y construirse.'],
    ],
    fuentes: ['verhulst', 'stewart', 'ras', 'lopezcualla'],
  };

  T.diametro = {
    teoria: [
      { t: 'Dos costos opuestos', p: R`El costo anual de la tubería crece con el diámetro. El de la energía disminuye, porque la pérdida por fricción de Darcy–Weisbach es proporcional a $\frac{1}{D^5}$.`, ec: [R`h_f=\frac{8fLQ^2}{\pi^2gD^5}`, R`C(D)=a\,D^{1{,}5}+\frac{b}{D^{5}}`] },
      { t: 'Punto crítico', p: 'Se iguala a cero la derivada del costo total. Lo que se compensa en el óptimo son las razones de cambio de los dos costos, no los costos.', ec: R`1{,}5\,a\,D^{0{,}5}=\frac{5b}{D^{6}}\ \Rightarrow\ D=\left(\frac{5b}{1{,}5\,a}\right)^{1/6{,}5}` },
      { t: 'Es un mínimo absoluto', p: R`La segunda derivada es positiva para todo $D>0$, y el costo tiende a infinito en los dos extremos del dominio.`, ec: R`C^{\prime\prime}(D)=\frac{0{,}75\,a}{\sqrt D}+\frac{30\,b}{D^{7}}>0` },
      { t: 'Qué parte es energía', p: R`De $C^{\prime}(D)=0$ se deduce que la tubería cuesta $\frac{5}{1{,}5}$ veces la energía. En el óptimo la energía es el 23 % del total, sin importar el caudal ni los precios.` },
      { t: 'Poca sensibilidad cerca del mínimo', p: R`Como la derivada es cero, el primer término de Taylor que cuenta es el cuadrático. Un diámetro 10 % mayor que el económico encarece solo 3,1 %, y uno 10 % menor, 4,8 %. Por eso se puede redondear al diámetro comercial.`, ec: R`\frac{\Delta C}{C}\approx\frac{5\cdot1{,}5}{2}\left(\frac{\Delta D}{D}\right)^2` },
      { t: 'Relación con el caudal', p: R`Aquí $D$ es proporcional a $Q^{3/6{,}5}=Q^{0{,}46}$. La fórmula de Bresse, $D=K\sqrt Q$, tiene casi el mismo exponente.` },
    ],
    supuestos: [R`El coeficiente de fricción es fijo, $f=0{,}02$; la eficiencia del bombeo es 70 % y la tubería se paga con una cuota anual del 12 % de su costo.`, R`El costo del tubo instalado crece como $D^{1{,}5}$. Es un valor ilustrativo que se debe reemplazar por cotizaciones.`, 'Solo se cuenta la energía que se gasta en fricción. La que eleva el agua no depende del diámetro y no cambia el óptimo.'],
    preguntas: [
      ['Si sube el precio de la energía, ¿el diámetro económico aumenta o disminuye?', R`Aumenta, pero poco: $D$ es proporcional al precio elevado a $\frac{1}{6{,}5}$. Si el precio se duplica, el diámetro aumenta 11 %.`],
      ['Entre dos diámetros comerciales, ¿se escoge siempre el más cercano al óptimo?', 'No. Se compara el costo de los dos. La curva sube más rápido hacia los diámetros pequeños, y suele convenir el mayor.'],
      ['¿Por qué no aparece la altura a la que se bombea?', 'Porque su costo es constante respecto al diámetro y su derivada es cero.'],
    ],
    fuentes: ['lopezcualla', 'mott', 'stewart'],
  };

  T.vertedero = {
    teoria: [
      { t: 'De una altura a un caudal', p: R`Se suma el aporte de franjas horizontales, cada una con la velocidad de Torricelli $\sqrt{2gz}$. El resultado es una potencia de la carga $h$.`, ec: [R`Q=\frac23\,C_d\sqrt{2g}\;b\,h^{3/2}\quad\text{(rectangular)}`, R`Q=\frac{8}{15}\,C_d\sqrt{2g}\,\tan\frac{\theta}{2}\;h^{5/2}\quad\text{(triangular)}`] },
      { t: 'Derivada', p: R`En una función potencia $Q=kh^n$, la derivada es $n$ veces el cociente entre el caudal y la carga. No hace falta conocer $k$.`, ec: R`\frac{dQ}{dh}=n\,k\,h^{n-1}=n\,\frac{Q}{h}` },
      { t: 'Propagación del error', p: R`La diferencial convierte el error de lectura en error de caudal. El error relativo se multiplica por el exponente.`, ec: R`\frac{dQ}{Q}=n\,\frac{dh}{h}` },
      { t: 'Qué forma conviene', p: 'El vertedero triangular amplifica más el error relativo de la carga, pero con caudales pequeños produce cargas mucho mayores. El balance favorece a la V cuando el caudal es bajo y a la cresta rectangular cuando es alto.' },
      { t: 'Calibrar con mediciones', p: R`Al tomar logaritmos, la potencia se vuelve una recta de pendiente $n$. Así se comprueba con datos si el exponente es el de la teoría.`, ec: R`\ln Q=\ln k+n\,\ln h` },
    ],
    supuestos: ['Pared delgada, lámina con aire por debajo y velocidad de llegada despreciable.', R`$C_d$ constante. En los manuales depende de la carga y de la geometría del canal.`, 'La escena es un esquema: las alturas no están a escala.'],
    preguntas: [
      [R`¿Por qué el error relativo es mayor cuando la carga es pequeña?`, R`Porque el error de lectura $dh$ es casi siempre el mismo, de 1 a 2 mm, y se divide entre una $h$ menor.`],
      ['El nivel aumenta 1 cm. ¿Aumenta el caudal lo mismo con 10 que con 30 cm de carga?', R`No. $\frac{dQ}{dh}$ crece con $h$: en un vertedero triangular es proporcional a $h^{3/2}$.`],
      [R`¿Cómo cambia el caudal si el ángulo pasa de $60^\circ$ a $120^\circ$ con la misma carga?`, R`Se multiplica por $\frac{\tan60^\circ}{\tan30^\circ}=3$.`],
    ],
    fuentes: ['bos', 'mott', 'stewart'],
  };

  T.infiltracion = {
    teoria: [
      { t: 'Una lámina y su derivada', p: R`$F(t)$ es la altura de agua que ha entrado al suelo, en milímetros. Su derivada, $f(t)$, es la capacidad de infiltración, en milímetros por hora. Un milímetro equivale a un litro por metro cuadrado.`, ec: R`f(t)=\frac{dF}{dt}` },
      { t: 'Modelo de Horton', p: R`La capacidad parte de $f_0$ y decae de forma exponencial hasta un valor final $f_c$, a medida que el suelo se humedece.`, ec: [R`f(t)=f_c+(f_0-f_c)\,e^{-kt}`, R`F(t)=f_c\,t+\frac{f_0-f_c}{k}\left(1-e^{-kt}\right)`] },
      { t: 'Qué dicen las derivadas', p: R`$F^{\prime}=f>0$: la lámina siempre crece. $F^{\prime\prime}=f^{\prime}<0$: crece cada vez más despacio.`, ec: R`f^{\prime}(t)=-k\,(f_0-f_c)\,e^{-kt}=-k\,(f-f_c)` },
      { t: 'Asíntota oblicua', p: R`Cuando $t$ crece, la gráfica de $F$ se acerca a una recta de pendiente $f_c$.`, ec: R`F(t)\approx f_c\,t+\frac{f_0-f_c}{k}` },
      { t: 'Escorrentía', p: R`Si la intensidad de la lluvia $i$ es mayor que la capacidad, la diferencia $i-f$ corre por la superficie. Empieza cuando las dos se igualan.`, ec: R`f(t)=i\ \Rightarrow\ t=\frac1k\,\ln\frac{f_0-f_c}{i-f_c}` },
    ],
    supuestos: ['Se supone que hay agua suficiente en la superficie desde el inicio. Si llueve menos que la capacidad, esta decae más despacio y la escorrentía empieza después.', 'El suelo es homogéneo y la profundidad del frente húmedo de la escena es un esquema.', R`Los valores de $f_0$, $f_c$ y $k$ son ilustrativos. Los de un suelo real se miden con un infiltrómetro.`],
    preguntas: [
      [R`¿Qué unidades tiene $k$ y qué indica su inverso?`, R`Unidades de 1/tiempo. En un tiempo $\frac1k$ se ha recorrido el 63 % de la diferencia entre $f_0$ y $f_c$.`],
      [R`¿Por qué se puede hallar $f_c$ con mediciones de $F$?`, R`Porque para tiempos grandes la gráfica de $F$ es casi una recta, y su pendiente es $f_c$.`],
      ['Al pavimentar un terreno, ¿qué parámetro cambia y qué le pasa a la escorrentía?', R`$f_0$ y $f_c$ caen casi a cero, y casi toda la lluvia escurre desde el comienzo.`],
    ],
    fuentes: ['horton', 'chowmm', 'stewart'],
  };

  T.energia = {
    teoria: [
      { t: 'Energía específica', p: R`Es la energía por unidad de peso, medida desde el fondo del canal: la profundidad más la altura de velocidad. En un canal rectangular se usa el caudal por unidad de ancho, $q=\frac Qb$.`, ec: R`E(y)=y+\frac{v^2}{2g}=y+\frac{q^2}{2g\,y^2}` },
      { t: 'Profundidad crítica', p: R`Con $q$ fijo, $E$ tiende a infinito cuando $y\to0^{+}$ y cuando $y\to\infty$. Entre los dos extremos hay un mínimo.`, ec: [R`E^{\prime}(y)=1-\frac{q^2}{g\,y^3}=0\ \Rightarrow\ y_c=\sqrt[3]{\frac{q^2}{g}}`, R`E_{\text{mín}}=\frac32\,y_c`] },
      { t: 'La derivada y el número de Froude', p: R`Como $\mathrm{Fr}^2=\frac{v^2}{gy}=\frac{q^2}{gy^3}$, el signo de la derivada distingue los regímenes.`, ec: R`E^{\prime}(y)=1-\mathrm{Fr}^2`, d: R`$\mathrm{Fr}<1$: subcrítico, y $E$ crece con $y$. $\mathrm{Fr}>1$: supercrítico, y $E$ decrece con $y$.` },
      { t: 'Profundidades alternas', p: R`Cada energía mayor que la mínima se alcanza con dos profundidades. Son raíces de una ecuación cúbica, y conocida una se halla la otra.`, ec: R`y_2=\frac{V_1+\sqrt{V_1^2+4V_1y_1}}{2},\qquad V_1=\frac{q^2}{2g\,y_1^2}` },
      { t: 'Caudal máximo con una energía dada', p: R`Si lo que está fijo es $E$, el caudal es $q=y\sqrt{2g(E-y)}$. Su máximo también está en la profundidad crítica, $y=\frac23E$.`, ec: R`q_{\text{máx}}=\sqrt{g\left(\tfrac23E\right)^3}` },
      { t: 'Escalón en el fondo', p: R`Un escalón de altura $\Delta z$ resta energía específica al flujo. En régimen subcrítico el nivel baja, y si $\Delta z=E_1-E_{\text{mín}}$ el flujo se vuelve crítico sobre él. Así funcionan muchos aforadores.` },
    ],
    supuestos: ['Canal rectangular, de poca pendiente, con velocidad uniforme en la sección.', 'No se consideran pérdidas de energía.', R`Se usa $g=9{,}81\ \text{m/s}^2$.`],
    preguntas: [
      ['¿Por qué se evita diseñar un canal cerca de la profundidad crítica?', R`Porque ahí $E^{\prime}\approx0$: una variación pequeña de energía cambia mucho la profundidad, y la superficie ondula.`],
      ['El agua en régimen subcrítico pasa sobre un escalón pequeño. ¿El nivel sube o baja?', R`Baja. $E$ disminuye en $\Delta z$ y la profundidad, en $\frac{\Delta z}{1-\mathrm{Fr}^2}$, que es mayor: la superficie del agua desciende.`],
      [R`¿Cómo cambia la profundidad crítica si el caudal se multiplica por 8?`, R`Se multiplica por $8^{2/3}=4$.`],
    ],
    fuentes: ['chow', 'mott', 'stewart'],
  };

  T.regulacion = {
    teoria: [
      { t: 'Balance de volumen', p: 'La razón de cambio del volumen es el caudal que entra menos el que sale. El tanque se llena cuando la entrada es mayor y se vacía cuando es menor.', ec: R`V^{\prime}(t)=Q_e(t)-Q_s(t)` },
      { t: 'Volumen extremo', p: R`Los puntos críticos están donde $Q_e=Q_s$. Hay un máximo cuando $V^{\prime}$ pasa de positiva a negativa, es decir, cuando el consumo empieza a superar la entrada.` },
      { t: 'Consumo sinusoidal', p: R`Un consumo que varía con período de 24 h alrededor de su media permite obtener el volumen de forma exacta.`, ec: [R`q(t)=Q_m\left[1+a\cos\frac{\pi(t-t_p)}{12}\right]`, R`V^{\prime}(t)=-a\,Q_m\cos\frac{\pi(t-t_p)}{12}=0\ \Rightarrow\ t=t_p\pm6`] },
      { t: 'Volumen de regulación', p: R`Es la diferencia entre el máximo y el mínimo. Equivale a una fracción $\frac a\pi$ del consumo del día.`, ec: R`V_{\text{máx}}-V_{\text{mín}}=\frac{24\,a\,Q_m}{\pi}`, d: 'Es el área entre las curvas de entrada y de consumo, que en el curso siguiente se calcula con una integral.' },
      { t: 'La norma', p: 'El artículo 81 de la Resolución 0330 de 2017 toma como volumen de diseño el mayor entre la capacidad de regulación, que se calcula con el patrón de consumo, y un tercio del volumen que se distribuye el día de máximo consumo.' },
    ],
    supuestos: ['El consumo sigue una sola onda al día. Un patrón real tiene dos o tres picos y se mide.', 'La entrada es constante durante las 24 horas y el tanque está lleno en su hora de volumen máximo.', 'No se incluyen el agua para incendios ni la reserva para emergencias.'],
    preguntas: [
      ['¿A qué hora baja más rápido el nivel?', R`A la hora de mayor consumo, $t_p$, donde $V^{\prime}$ es mínima. Es un punto de inflexión de $V$.`],
      ['¿Qué pasa con el volumen de regulación si se bombea solo de noche?', 'Aumenta mucho, porque la entrada y el consumo dejan de coincidir y el tanque debe guardar casi todo el consumo del día.'],
      ['¿Por qué el tanque no está más vacío en el pico de consumo?', R`Porque en el pico $V^{\prime}$ es negativa: el volumen todavía disminuye. El mínimo llega cuando $V^{\prime}=0$.`],
    ],
    fuentes: ['ras', 'lopezcualla', 'stewart'],
  };
})(typeof window !== 'undefined' ? window : globalThis);
