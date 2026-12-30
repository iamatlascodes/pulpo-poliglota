/* Unidad «Tu opinión» para todas las lenguas menos el andaluz (EPA).
   Se añade al final de cada curso para no mover las lecciones que ya existen.
   Cada lengua: [notas, lecciones [palabras, frases], pistas]. */
{
  const NOMBRES = ['Me gusta, no me gusta', '¿Cómo es?', 'Yo opino que…', '¿Por qué?'];
  const unidad = (tip, l) => ({ t: 'Tu opinión', goal: 'Di qué te gusta, qué opinas y por qué', art: 'star', tip, l: l.map(([w, s], j) => ({ t: NOMBRES[j], w, s })) });

  const OP = {
    el: [
      ['Μου αρέσει es «me gusta» (una cosa) y μου αρέσουν, «me gustan» (varias).', 'Los adjetivos en -ο son neutros, como «esto es fácil»: είναι εύκολο. Con ταινία, que es femenina, cambian: βαρετή.', 'Γιατί pregunta «por qué» y también responde «porque». Επειδή solo responde.'], [
      [`λατρεύω=me encanta | δεν μου αρέσει=no me gusta | σου αρέσουν=te gustan | η ταινία=la película | το τραγούδι=la canción | προτιμώ=prefiero`,
       `Μου αρέσει η ταινία.=Me gusta la película. | Δεν μου αρέσει το τραγούδι.=No me gusta la canción. | Σου αρέσουν τα βιβλία;=¿Te gustan los libros? | Λατρεύω τη μουσική.=Me encanta la música. | Προτιμώ το τσάι.=Prefiero el té.`],
      [`ενδιαφέρον=interesante | βαρετό=aburrido | διασκεδαστικό=divertido | εύκολο=fácil | σημαντικό=importante | χρήσιμο=útil`,
       `Είναι πολύ ενδιαφέρον.=Es muy interesante. | Το βιβλίο είναι βαρετό.=El libro es aburrido. | Δεν είναι εύκολο.=No es fácil. | Είναι σημαντικό και χρήσιμο.=Es importante y útil.`],
      [`πιστεύω=creo, opino | κατά τη γνώμη μου=en mi opinión | συμφωνώ=estoy de acuerdo | διαφωνώ=no estoy de acuerdo | έχεις δίκιο=tienes razón | δεν νομίζω=no lo creo`,
       `Πιστεύω ότι είναι σημαντικό.=Creo que es importante. | Κατά τη γνώμη μου, είναι εύκολο.=En mi opinión, es fácil. | Συμφωνώ μαζί σου.=Estoy de acuerdo contigo. | Διαφωνώ, είναι βαρετό.=No estoy de acuerdo, es aburrido.`],
      [`γι' αυτό=por eso | επίσης=también | υπερβολικά=demasiado | ο λόγος=la razón, el motivo | καλύτερο=mejor | χειρότερο=peor`,
       `Γιατί δεν σου αρέσει;=¿Por qué no te gusta? | Μου αρέσει επειδή είναι διασκεδαστικό.=Me gusta porque es divertido. | Δεν μου αρέσει επειδή είναι βαρετό.=No me gusta porque es aburrido. | Είναι υπερβολικά ακριβό.=Es demasiado caro. | Είναι χρήσιμο, γι' αυτό μου αρέσει.=Es útil, por eso me gusta.`]],
      `τσάι=té|κατά=según|γνώμη=opinión|μου=mi; a mí|γι'=por|είναι=es|ότι=que`],
    oc: [
      ['M’agrade es «me gusta» y m’agraden, «me gustan». Para negar, non delante: non m’agrade.', 'Pensar que se une delante de vocal: pensi qu’ei facil, «pienso que es fácil».', 'Per qué, separado, pregunta. Perque, junto, responde.'], [
      [`m'agrade=me gusta | non m'agrade=no me gusta | m'agraden=me gustan | t'agrade=te gusta | era musica=la música | era pellicula=la película`,
       `M'agrade era musica.=Me gusta la música. | Non m'agrade eth peish.=No me gusta el pescado. | T'agrade era pellicula?=¿Te gusta la película? | M'agraden es gats.=Me gustan los gatos.`],
      [`interessant=interesante | divertit=divertido | facil=fácil | dificil=difícil | important=importante | lèg=feo`,
       `Ei fòrça interessant.=Es muy interesante. | Er aranés ei facil.=El aranés es fácil. | Non ei dificil.=No es difícil. | Eth gosset ei lèg.=El perro es feo.`],
      [`pensi que=creo que, pienso que | ena mia opinion=en mi opinión | sò d'acòrd=estoy de acuerdo | non sò d'acòrd=no estoy de acuerdo | as rason=tienes razón | pensi que non=creo que no`,
       `Pensi qu'ei important.=Creo que es importante./Pienso que es importante. | Ena mia opinion, ei facil.=En mi opinión, es fácil. | Non sò d'acòrd damb tu.=No estoy de acuerdo contigo. | As rason, ei fòrça car.=Tienes razón, es muy caro.`],
      [`per qué?=¿por qué? | perque=porque | mès=pero | tanben=también | massa=demasiado | per açò=por eso`,
       `Per qué t'agrade?=¿Por qué te gusta? | M'agrade perque ei divertit.=Me gusta porque es divertido. | Non m'agrade perque ei massa long.=No me gusta porque es demasiado largo. | Ei dificil, mès m'agrade.=Es difícil, pero me gusta.`]],
      `aranés=aranés|pensi=creo, pienso|ena=en la|opinion=opinión|gats=gatos|damb=con|que=que|qu'ei=que es|long=largo|qué=qué|per=por|es=eres; los|musica=música`],
    eu: [
      ['Gustatzen zait es «me gusta» y gustatzen zaizkit, «me gustan». En las negativas, zait pasa delante: ez zait gustatzen.', 'Uste dut es «creo». El verbo de lo que crees acaba en -la: garrantzitsua dela, «que es importante».', '«Porque» va pegado al final del verbo: da es «es» y delako, «porque es».'], [
      [`gustatzen zait=me gusta | ez zait gustatzen=no me gusta | gustatzen zaizkit=me gustan | gustatzen zaizu=te gusta | musika=la música | filma=la película`,
       `Musika gustatzen zait.=Me gusta la música. | Ez zait arraina gustatzen.=No me gusta el pescado. | Filma gustatzen zaizu?=¿Te gusta la película? | Katuak gustatzen zaizkit.=Me gustan los gatos.`],
      [`interesgarria=interesante | aspergarria=aburrido | dibertigarria=divertido | erraza=fácil | zaila=difícil | garrantzitsua=importante`,
       `Oso interesgarria da.=Es muy interesante. | Filma aspergarria da.=La película es aburrida. | Euskara ez da zaila.=El euskera no es difícil. | Oso dibertigarria da.=Es muy divertido./Es muy divertida.`],
      [`uste dut=creo | nire ustez=en mi opinión | ados nago=estoy de acuerdo | ez nago ados=no estoy de acuerdo | arrazoi duzu=tienes razón | ez dut uste=no lo creo`,
       `Uste dut garrantzitsua dela.=Creo que es importante. | Nire ustez, erraza da.=En mi opinión, es fácil. | Ez nago ados zurekin.=No estoy de acuerdo contigo. | Arrazoi duzu, oso garestia da.=Tienes razón, es muy caro.`],
      [`zergatik?=¿por qué? | delako=porque es | baina=pero | ere bai=también | garestiegia=demasiado caro | horregatik=por eso`,
       `Zergatik gustatzen zaizu?=¿Por qué te gusta? | Gustatzen zait dibertigarria delako.=Me gusta porque es divertido./Me gusta porque es divertida. | Ez zait gustatzen aspergarria delako.=No me gusta porque es aburrido./No me gusta porque es aburrida. | Zaila da, baina gustatzen zait.=Es difícil, pero me gusta.`]],
      `gustatzen=gustar|zait=me (es)|zaizkit=me (son)|zaizu=te (es)|katuak=los gatos|uste=creer; opinión|ustez=según la opinión|dela=que es|zurekin=contigo|arrazoi=razón|ados=de acuerdo; vale`],
    gl: [
      ['Gústame es «me gusta» y gústanme, «me gustan». En las negativas el pronombre pasa delante: non me gusta.', 'Doado es la palabra propia para «fácil»; fácil también es correcta.', 'Por que, separado, pregunta. Porque, junto, responde.'], [
      [`gústame=me gusta | non me gusta=no me gusta | gústanme=me gustan | gústache=te gusta | encántame=me encanta | a película=la película`,
       `Gústame a película.=Me gusta la película. | Non me gusta o peixe.=No me gusta el pescado. | Gústache a praia?=¿Te gusta la playa? | Encántame a música.=Me encanta la música.`],
      [`interesante=interesante | aburrido=aburrido | divertido=divertido | doado/fácil=fácil | difícil=difícil | feo=feo`,
       `É moi interesante.=Es muy interesante. | A película é aburrida.=La película es aburrida. | O galego é doado./O galego é fácil.=El gallego es fácil. | Non é difícil.=No es difícil.`],
      [`creo que=creo que | na miña opinión=en mi opinión | estou de acordo=estoy de acuerdo | non estou de acordo=no estoy de acuerdo | tes razón=tienes razón | non o creo=no lo creo`,
       `Creo que é importante.=Creo que es importante. | Na miña opinión, é aburrido.=En mi opinión, es aburrido. | Non estou de acordo contigo.=No estoy de acuerdo contigo. | Tes razón, é moi caro.=Tienes razón, es muy caro.`],
      [`por que?=¿por qué? | porque=porque | pero=pero | tamén=también | demasiado=demasiado | por iso=por eso`,
       `Por que che gusta?=¿Por qué te gusta? | Gústame porque é divertido.=Me gusta porque es divertido. | Non me gusta porque é demasiado longo.=No me gusta porque es demasiado largo. | É difícil, pero gústame.=Es difícil, pero me gusta.`]],
      `me=me|creo=creo|de=de|caro=caro|gusta=gusta|música=música|aburrida=aburrida|importante=importante|contigo=contigo|che=te|longo=largo|que=que; qué|por=por|na=en la|razón=razón|opinión=opinión`],
    sh: [
      ['Sviđa mi se es «me gusta», aplicado a algo concreto. Para gustos en general se usa volim: volim more, «me gusta el mar».', 'El adjetivo cambia con el nombre: film je zanimljiv, knjiga je zanimljiva. Suelto acaba en -o: zanimljivo je.', 'Zašto pregunta «por qué» y jer responde «porque».'], [
      [`sviđa mi se=me gusta | ne sviđa mi se=no me gusta | sviđa ti se=te gusta | volim=me encanta, quiero | film=la película | knjiga=el libro`,
       `Sviđa mi se film./Film mi se sviđa.=Me gusta la película. | Ne sviđa mi se knjiga.=No me gusta el libro. | Sviđa li ti se hotel?=¿Te gusta el hotel? | Volim more.=Me encanta el mar.`],
      [`zanimljivo=interesante | dosadno=aburrido | zabavno=divertido | lako=fácil | teško=difícil | važno=importante`,
       `Film je zanimljiv.=La película es interesante. | Knjiga je dosadna.=El libro es aburrido. | To nije teško.=Eso no es difícil. | To je vrlo važno.=Eso es muy importante.`],
      [`mislim da=creo que | po mom mišljenju=en mi opinión | slažem se=estoy de acuerdo | ne slažem se=no estoy de acuerdo | imaš pravo/u pravu si=tienes razón | ne mislim tako=no opino eso`,
       `Mislim da je važno.=Creo que es importante. | Po mom mišljenju, film je dosadan.=En mi opinión, la película es aburrida. | Ne slažem se s tobom./Ne slažem se sa tobom.=No estoy de acuerdo contigo. | Imaš pravo, vrlo je skupo./U pravu si, vrlo je skupo.=Tienes razón, es muy caro.`],
      [`zašto?=¿por qué? | jer=porque | ali=pero | također/takođe=también | previše=demasiado | zato=por eso`,
       `Zašto ti se sviđa?=¿Por qué te gusta? | Sviđa mi se jer je zabavno.=Me gusta porque es divertido. | Ne sviđa mi se jer je dosadno.=No me gusta porque es aburrido. | Teško je, ali mi se sviđa.=Es difícil, pero me gusta.`]],
      `mislim=creo|sviđa=gusta|mi=me|ti=tú; te|se=se|zanimljiv=interesante|dosadna=aburrida|dosadan=aburrido|to=eso|nije=no es|misliš=opinas|da=sí; que|s=con|sa=con|tobom=ti|imaš=tienes|pravo=razón; recto|pravu=razón|u=en|po=según|mom=mi|mišljenju=opinión|slažem=estoy de acuerdo|vrlo=muy|more=mar`],
    va: [
      ['M’agrada es «me gusta» y m’agraden, «me gustan». Para negar, no delante: no m’agrada.', '«No lo creo» se dice no ho crec: ho es «lo» cuando significa «eso».', 'Per què, separado, pregunta. Perquè, junto, responde.'], [
      [`m'agrada=me gusta | no m'agrada=no me gusta | m'agraden=me gustan | t'agrada=te gusta | m'encanta=me encanta | la pel·lícula=la película`,
       `M'agrada la pel·lícula.=Me gusta la película. | No m'agrada el peix.=No me gusta el pescado. | T'agrada la platja?=¿Te gusta la playa? | M'encanta la música.=Me encanta la música.`],
      [`interessant=interesante | avorrit=aburrido | divertit=divertido | fàcil=fácil | difícil=difícil | important=importante`,
       `És molt interessant.=Es muy interesante. | La pel·lícula és avorrida.=La película es aburrida. | El valencià és fàcil.=El valenciano es fácil. | No és difícil.=No es difícil.`],
      [`crec que=creo que | en la meua opinió=en mi opinión | estic d'acord=estoy de acuerdo | no estic d'acord=no estoy de acuerdo | tens raó=tienes razón | no ho crec=no lo creo`,
       `Crec que és important.=Creo que es importante. | En la meua opinió, és avorrit.=En mi opinión, es aburrido. | No estic d'acord amb tu.=No estoy de acuerdo contigo. | Tens raó, és molt car.=Tienes razón, es muy caro.`],
      [`per què?=¿por qué? | perquè=porque | però=pero | també=también | massa=demasiado | per això=por eso`,
       `Per què t'agrada?=¿Por qué te gusta? | M'agrada perquè és divertit.=Me gusta porque es divertido. | No m'agrada perquè és massa llarg.=No me gusta porque es demasiado largo. | És difícil, però m'agrada.=Es difícil, pero me gusta.`]],
      `música=música|avorrida=aburrida|crec=creo|que=que|opinió=opinión|en=en|amb=con|raó=razón|per=por|què=qué|llarg=largo|ho=lo (eso)`],
    lb: [
      ['Et gefält mir es «me gusta». La persona va detrás: mir (a mí), dir (a ti).', 'Ech hunn … gär sirve para gustos en general, con el nombre en medio: ech hu Musek gär.', 'Después de well (porque), el verbo se va al final: well et lëschteg ass.'], [
      [`et gefält mir=me gusta | et gefält mir net=no me gusta | gefält et dir?=¿te gusta? | ech hu gär=me gusta (en general) | de Film=la película | d'Buch=el libro`,
       `De Film gefält mir.=Me gusta la película. | D'Buch gefält mir net.=No me gusta el libro. | Gefält dir den Hotel?=¿Te gusta el hotel? | Ech hu Musek gär.=Me gusta la música.`],
      [`interessant=interesante | langweileg=aburrido | lëschteg=divertido | einfach=fácil | schwéier=difícil | wichteg=importante`,
       `Et ass ganz interessant.=Es muy interesante. | De Film ass langweileg.=La película es aburrida. | Dat ass net einfach.=Eso no es fácil./Esto no es fácil. | D'Buch ass lëschteg.=El libro es divertido.`],
      [`ech mengen=creo, opino | menger Meenung no=en mi opinión | ech sinn averstanen=estoy de acuerdo | ech sinn net averstanen=no estoy de acuerdo | du hues Recht=tienes razón | ech mengen net=no lo creo`,
       `Ech mengen, et ass wichteg.=Creo que es importante. | Menger Meenung no ass et einfach.=En mi opinión, es fácil. | Ech sinn net averstanen.=No estoy de acuerdo. | Du hues Recht, et ass ganz deier.=Tienes razón, es muy caro.`],
      [`firwat?=¿por qué? | well=porque | mee=pero | och=también | ze=demasiado | dofir=por eso`,
       `Firwat gefält et dir?=¿Por qué te gusta? | Et gefält mir, well et lëschteg ass.=Me gusta porque es divertido. | Et gefält mir net, well et langweileg ass.=No me gusta porque es aburrido. | Et ass schwéier, mee et gefält mir.=Es difícil, pero me gusta.`]],
      `gefält=gusta|mir=a mí; nosotros|dir=a ti; ti|musek=música|gär=con gusto|hu=tengo|dat=eso, esto|mengen=creo|menger=mi|meenung=opinión|averstanen=de acuerdo|hues=tienes|recht=razón`],
    arg: [
      ['Me fa goyo es «me gusta» y me fan goyo, «me gustan». También se dice me cuaca y m’agrada.', 'Creyer es «creer»: creigo, creyes, creye.', 'Per qué, separado, pregunta. Perque, junto, responde. En muchas zonas se dice por qué y porque.'], [
      [`me fa goyo/me cuaca/m'agrada=me gusta | no me fa goyo/no me cuaca/no m'agrada=no me gusta | me fan goyo/me cuacan/m'agradan=me gustan | te fa goyo/te cuaca/t'agrada=te gusta | la musica=la música | la cinta=la película`,
       `Me fa goyo la musica./La musica me fa goyo./Me cuaca la musica./M'agrada la musica.=Me gusta la música. | No me fa goyo lo peix./No me cuaca lo peix./No m'agrada lo peix.=No me gusta el pescado. | Te fa goyo la cinta?/Te cuaca la cinta?/T'agrada la cinta?/Te fa goyo la pelicula?/Te cuaca la pelicula?/T'agrada la pelicula?=¿Te gusta la película? | Me fan goyo los gatos./Me cuacan los gatos./M'agradan los gatos.=Me gustan los gatos.`],
      [`interesant=interesante | aburriu=aburrido | divertiu=divertido | fácil=fácil | difícil=difícil | important=importante`,
       `Ye muit interesant.=Es muy interesante. | La cinta ye aburrida./La pelicula ye aburrida.=La película es aburrida. | L'aragonés ye fácil.=El aragonés es fácil. | No ye difícil.=No es difícil.`],
      [`creigo que=creo que | en a mía opinión=en mi opinión | soi d'acuerdo=estoy de acuerdo | no soi d'acuerdo=no estoy de acuerdo | tiens razón/tienes razón=tienes razón | creigo que no=creo que no`,
       `Creigo que ye important.=Creo que es importante. | En a mía opinión, ye fácil.=En mi opinión, es fácil. | No soi d'acuerdo con tu.=No estoy de acuerdo contigo. | Tiens razón, ye muit caro./Tienes razón, ye muit caro.=Tienes razón, es muy caro.`],
      [`per qué?/por qué?=¿por qué? | perque/porque=porque | pero=pero | tamién=también | masiau/demasiau=demasiado | per ixo/por ixo=por eso`,
       `Per qué te fa goyo?/Por qué te fa goyo?/Per qué te cuaca?/Per qué t'agrada?=¿Por qué te gusta? | Me fa goyo perque ye divertiu./Me fa goyo porque ye divertiu./Me cuaca perque ye divertiu./M'agrada perque ye divertiu.=Me gusta porque es divertido. | No me fa goyo perque ye masiau largo./No me fa goyo porque ye masiau largo./No me cuaca perque ye masiau largo./No m'agrada perque ye masiau largo.=No me gusta porque es demasiado largo. | Ye difícil, pero me fa goyo./Ye difícil, pero me cuaca./Ye difícil, pero m'agrada.=Es difícil, pero me gusta.`]],
      `fa=hace|fan=hacen|goyo=gusto, alegría|cuaca=gusta|creigo=creo|que=que|opinión=opinión|aburrida=aburrida|gatos=gatos|con=con|razón=razón|d'acuerdo=de acuerdo; vale|ixo=eso|l'aragonés=el aragonés`],
    ma: [
      ['Kay3jebni es «me gusta» con palabras masculinas; con femeninas, kat3jebni. Para negar, ma- y -ch: makay3jebnich.', 'Una mujer dice mttaf9a en vez de mttafe9.', '3lach pregunta «por qué» y 7it responde «porque».'], [
      [`kay3jebni=me gusta | makay3jebnich=no me gusta | kay3jbek=te gusta | film=película | ktab=libro | musi9a=música`,
       `Kay3jebni lfilm.=Me gusta la película. | Makay3jebnich l7ut.=No me gusta el pescado. | Kay3jbek atay?=¿Te gusta el té? | Kat3jebni lmusi9a.=Me gusta la música.`],
      [`momti3=divertido, ameno | momil=aburrido | sahl=fácil | s3ib=difícil | mohim=importante | mufid=útil`,
       `Lfilm momil.=La película es aburrida. | Lktab mufid.=El libro es útil. | Darija machi s3iba.=El dariya no es difícil. | Hadchi mohim bezzaf.=Esto es muy importante.`],
      [`kandenn=creo | f nadari=en mi opinión | mttafe9/mttaf9a=de acuerdo | machi mttafe9/machi mttaf9a=no estoy de acuerdo | 3endek l7e9=tienes razón | makandennch=no lo creo`,
       `Kandenn bli hadchi mohim.=Creo que esto es importante. | F nadari, lfilm momti3.=En mi opinión, la película es divertida. | Ana mttafe9 m3ak./Ana mttaf9a m3ak.=Estoy de acuerdo contigo. | 3endek l7e9, ghali bezzaf.=Tienes razón, es muy caro.`],
      [`3lach?=¿por qué? | 7it=porque | walakin=pero | 7ta ana=yo también | bezzaf=mucho, muy | dakchi 3lach=por eso`,
       `3lach kay3jbek?=¿Por qué te gusta? | Kay3jebni 7it momti3.=Me gusta porque es divertido. | Makay3jebnich 7it momil.=No me gusta porque es aburrido. | S3ib, walakin kay3jebni.=Es difícil, pero me gusta.`]],
      `lfilm=la película|lktab=el libro|lmusi9a=la música|kat3jebni=me gusta (femenino)|s3iba=difícil (femenino)|hadchi=esto|bli=que|f=en|m3ak=contigo|l7e9=la razón|3endek=tienes|7ta=también|dakchi=eso|nadari=mi opinión`],
  };
  for (const [k, [tip, l, f]] of Object.entries(OP)) { LANGS[k].units.push(unidad(tip, l)); if (f) LANGS[k].forms += '|' + f; }

  /* Asturleonés: castellano ~ asturiano ~ leonés ~ mirandés (una sola columna = igual en las tres) */
  const FILAS = [
    [`me gusta ~ préstame/gústame ~ préstame/gústame ~ gusto de
no me gusta ~ nun me presta/nun me gusta ~ nun me presta/nun me gusta ~ nun gusto de
te gusta ~ préstate/gústate ~ préstate/gústate ~ gustas de
la música ~ la música
la película ~ la película ~ la película ~ l filme
el libro ~ el llibru ~ el llibru ~ l lhibro`,
     `Me gusta la música. ~ Préstame la música./Gústame la música. ~ Préstame la música./Gústame la música. ~ Gusto de la música.
No me gusta la película. ~ Nun me presta la película./Nun me gusta la película. ~ Nun me presta la película./Nun me gusta la película. ~ Nun gusto de l filme.
¿Te gusta el pescado? ~ ¿Préstate'l pescáu?/¿Gústate'l pescáu? ~ ¿Préstate'l peixe?/¿Gústate'l peixe? ~ Gustas de l peixe?
Me gusta mucho. ~ Préstame muncho./Gústame muncho. ~ Préstame muito./Gústame muito. ~ Gusto muito.`],
    [`interesante ~ interesante ~ interesante ~ antressante
aburrido ~ aburríu ~ aburríu ~ aborrecido
divertido ~ divertíu ~ divertíu ~ dibertido
fácil ~ fácil ~ fácil ~ fácele
difícil ~ difícil ~ difícil ~ defícel
importante ~ importante ~ importante ~ amportante`,
     `Es muy interesante. ~ Ye mui interesante. ~ Ye mui interesante. ~ Ye mui antressante.
El libro es aburrido. ~ El llibru ye aburríu. ~ El llibru ye aburríu. ~ L lhibro ye aborrecido.
No es difícil. ~ Nun ye difícil. ~ Nun ye difícil. ~ Nun ye defícel.
Esto es importante. ~ Esto ye importante. ~ Esto ye importante. ~ Esto ye amportante.`],
    [`creo que ~ creo que ~ creo que ~ cuido que
en mi opinión ~ na mio opinión ~ na mia opinión ~ na mie oupenion
estoy de acuerdo ~ toi d'acuerdu ~ estói d'acuerdu ~ stou d'acuordo
no estoy de acuerdo ~ nun toi d'acuerdu ~ nun estói d'acuerdu ~ nun stou d'acuordo
tienes razón ~ tienes razón ~ tienes razón ~ tenes rezon
creo que no ~ creo que non ~ creo que non ~ cuido que nó`,
     `Creo que es importante. ~ Creo que ye importante. ~ Creo que ye importante. ~ Cuido que ye amportante.
En mi opinión, es fácil. ~ Na mio opinión, ye fácil. ~ Na mia opinión, ye fácil. ~ Na mie oupenion, ye fácele.
No estoy de acuerdo, es aburrido. ~ Nun toi d'acuerdu, ye aburríu. ~ Nun estói d'acuerdu, ye aburríu. ~ Nun stou d'acuordo, ye aborrecido.
Tienes razón, es muy caro. ~ Tienes razón, ye mui caro. ~ Tienes razón, ye mui caro. ~ Tenes rezon, ye mui caro.`],
    [`¿por qué? ~ ¿por qué? ~ ¿por qué? ~ porquei?
porque ~ porque
pero ~ pero ~ pero ~ mas
también ~ tamién ~ tamién ~ tamien
demasiado ~ demasiao ~ demasiáu ~ demasiado
por eso ~ por eso ~ por eso ~ por esso`,
     `¿Por qué te gusta? ~ ¿Por qué te presta?/¿Por qué te gusta? ~ ¿Por qué te presta?/¿Por qué te gusta? ~ Porquei gustas?
Me gusta porque es divertido. ~ Préstame porque ye divertíu./Gústame porque ye divertíu. ~ Préstame porque ye divertíu./Gústame porque ye divertíu. ~ Gusto porque ye dibertido.
No me gusta porque es aburrido. ~ Nun me presta porque ye aburríu./Nun me gusta porque ye aburríu. ~ Nun me presta porque ye aburríu./Nun me gusta porque ye aburríu. ~ Nun gusto porque ye aborrecido.
Es difícil, pero me gusta. ~ Ye difícil, pero préstame./Ye difícil, pero gústame. ~ Ye difícil, pero préstame./Ye difícil, pero gústame. ~ Ye defícel, mas gusto.`],
  ];
  const NOTAS = [
    ['Préstame es la forma más propia de decir «me gusta»; gústame también vale.', 'En las negativas el pronombre pasa delante: nun me presta.', '«En mi opinión» no lleva artículo aparte: en + la se une en na, na mio opinión.'],
    ['Préstame es muy propio de León para «me gusta»; gústame también vale.', 'En las negativas el pronombre pasa delante: nun me presta.', '«En mi opinión» no lleva artículo aparte: en + la se une en na, na mia opinión.'],
    ['En mirandés se dice gustar de, como en portugués: gusto de la música.', 'Cuido que es «creo que», y mas, «pero».', 'Porquei pregunta «por qué» y porque responde.'],
  ];
  const PISTAS = [
    `me=me|te=te|presta=gusta|gusta=gusta|préstate'l=te gusta el|gústate'l=te gusta el|muncho=mucho|llibru=libro|música=música|esto=esto|creo=creo|que=que|opinión=opinión|d'acuerdu=de acuerdo|razón=razón|qué=qué|ye=es`,
    `me=me|te=te|presta=gusta|gusta=gusta|préstate'l=te gusta el|gústate'l=te gusta el|peixe=pescado|muito=mucho|llibru=libro|música=música|esto=esto|creo=creo|que=que|opinión=opinión|d'acuerdu=de acuerdo|razón=razón|qué=qué|ye=es`,
    `gusto=me gusta|gustas=te gusta|música=música|filme=película|lhibro=libro|peixe=pescado|muito=mucho|cuido=creo|que=que|oupenion=opinión|d'acuordo=de acuerdo|rezon=razón|ye=es`,
  ];
  ['ast', 'leo', 'mir'].forEach((k, v) => {
    const col = b => b.split('\n').map(f => { const c = f.split(' ~ ').map(x => x.trim()); return (c[v + 1] || c[1]) + '=' + c[0]; }).join(' | ');
    const V = LANGS.al.vars[k];
    V.units.push(unidad(NOTAS[v], FILAS.map(l => l.map(col))));
    V.forms += '|' + PISTAS[v];
  });
}
