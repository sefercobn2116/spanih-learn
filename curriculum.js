// Canonical 6-Month Spanish Speaking Curriculum (A0 -> B2)
window.SPANISH_CURRICULUM = (function () {
  const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2'];

  const TOPICS = {
    basics: { tr: 'Temel İletişim', en: 'Core Basics' },
    questions: { tr: 'Soru & Bağlaç', en: 'Questions & Links' },
    numbers: { tr: 'Sayı & Zaman', en: 'Numbers & Time' },
    verbs: { tr: 'Temel Fiiller', en: 'Core Verbs' },
    food: { tr: 'Kafe & Restoran', en: 'Café & Food' },
    city: { tr: 'Şehir & Ulaşım', en: 'City & Travel' },
    shopping: { tr: 'Alışveriş & Para', en: 'Shopping & Money' },
    daily: { tr: 'Günlük Hayat', en: 'Daily Life' },
    past: { tr: 'Geçmiş Zaman', en: 'Past Tense' },
    future: { tr: 'Plan & Gelecek', en: 'Plans & Future' },
    health: { tr: 'Sağlık & Ev', en: 'Health & Home' },
    work: { tr: 'İş & Toplantı', en: 'Work & Projects' },
    opinions: { tr: 'Fikir & Duygu', en: 'Opinions & Feelings' },
    fluency: { tr: 'Bağlaç & Akıcılık', en: 'Connectors & Fluency' },
    idioms: { tr: 'Doğal İfadeler', en: 'Natural Idioms' }
  };

  const CARDS = [
    // ================= A0 (40 cards) =================
    {
      id: 'a0_1', level: 'A0', topic: 'basics',
      es: 'Hola / Buenos días', tr: 'Merhaba / Günaydın', en: 'Hello / Good morning',
      exEs: 'Hola, buenos días.', exTr: 'Merhaba, günaydın.', exEn: 'Hello, good morning.',
      keywords: ['hola', 'buenos', 'dias'],
      tipTr: 'İspanyolcada "h" harfi her zaman sessizdir: "Ola" diye okunur.',
      tipEn: 'The Spanish "h" is always silent: pronounce "Hola" as "ola".'
    },
    {
      id: 'a0_2', level: 'A0', topic: 'basics',
      es: 'Perdón / Disculpa', tr: 'Özür dilerim / Affedersin', en: 'Sorry / Excuse me',
      exEs: 'Perdón, no entiendo.', exTr: 'Affedersin, anlamıyorum.', exEn: 'Excuse me, I do not understand.',
      keywords: ['perdon', 'disculpa']
    },
    {
      id: 'a0_3', level: 'A0', topic: 'basics',
      es: 'Por favor / Gracias', tr: 'Lütfen / Teşekkürler', en: 'Please / Thank you',
      exEs: 'Un café, por favor. Gracias.', exTr: 'Bir kahve lütfen. Teşekkürler.', exEn: 'A coffee, please. Thank you.',
      keywords: ['favor', 'gracias']
    },
    {
      id: 'a0_4', level: 'A0', topic: 'basics',
      es: 'Yo / Tú / Nosotros', tr: 'Ben / Sen / Biz', en: 'I / You / We',
      exEs: 'Yo hablo, tú escuchas.', exTr: 'Ben konuşuyorum, sen dinliyorsun.', exEn: 'I speak, you listen.',
      keywords: ['yo', 'tu', 'nosotros']
    },
    {
      id: 'a0_5', level: 'A0', topic: 'basics',
      es: 'Sí / No', tr: 'Evet / Hayır', en: 'Yes / No',
      exEs: 'No, no quiero ahora.', exTr: 'Hayır, şimdi istemiyorum.', exEn: 'No, I do not want to now.',
      keywords: ['si', 'no']
    },
    {
      id: 'a0_6', level: 'A0', topic: 'questions',
      es: '¿Por qué? / Porque', tr: 'Neden? / Çünkü', en: 'Why? / Because',
      exEs: '¿Por qué? Porque sí.', exTr: 'Neden? Çünkü öyle.', exEn: 'Why? Because I say so.',
      keywords: ['por', 'porque']
    },
    {
      id: 'a0_7', level: 'A0', topic: 'questions',
      es: 'Pero / Y', tr: 'Ama / Ve', en: 'But / And',
      exEs: 'Quiero café, pero no tengo agua.', exTr: 'Kahve istiyorum ama suyum yok.', exEn: 'I want coffee, but I have no water.',
      keywords: ['pero', 'y']
    },
    {
      id: 'a0_8', level: 'A0', topic: 'basics',
      es: 'Todo / Nada', tr: 'Her şey / Hiçbir şey', en: 'Everything / Nothing',
      exEs: 'No tengo nada ahora.', exTr: 'Şu an hiçbir şeyim yok.', exEn: 'I have nothing right now.',
      keywords: ['todo', 'nada']
    },
    {
      id: 'a0_9', level: 'A0', topic: 'basics',
      es: 'Buenas tardes / Buenas noches', tr: 'İyi günler / İyi akşamlar', en: 'Good afternoon / Good evening',
      exEs: 'Buenas tardes, ¿cómo está?', exTr: 'İyi günler, nasılsınız?', exEn: 'Good afternoon, how are you?',
      keywords: ['tardes', 'noches', 'buenas']
    },
    {
      id: 'a0_10', level: 'A0', topic: 'basics',
      es: 'Adiós / Hasta luego', tr: 'Hoşça kal / Sonra görüşürüz', en: 'Goodbye / See you later',
      exEs: 'Gracias por todo, hasta luego.', exTr: 'Her şey için teşekkürler, görüşürüz.', exEn: 'Thanks for everything, see you later.',
      keywords: ['adios', 'luego', 'hasta']
    },
    {
      id: 'a0_11', level: 'A0', topic: 'basics',
      es: 'Mucho gusto / Encantado', tr: 'Tanıştığıma memnun oldum', en: 'Nice to meet you',
      exEs: 'Hola, soy Deniz. Mucho gusto.', exTr: 'Merhaba, ben Deniz. Memnun oldum.', exEn: 'Hi, I am Deniz. Nice to meet you.',
      keywords: ['gusto', 'encantado', 'encantada']
    },
    {
      id: 'a0_12', level: 'A0', topic: 'basics',
      es: '¿Cómo te llamas? / Me llamo...', tr: 'Adın ne? / Adım...', en: 'What is your name? / My name is...',
      exEs: 'Me llamo Alex, ¿y tú?', exTr: 'Adım Alex, ya senin?', exEn: 'My name is Alex, and you?',
      keywords: ['llamas', 'llamo']
    },
    {
      id: 'a0_13', level: 'A0', topic: 'basics',
      es: '¿Cómo estás? / Muy bien', tr: 'Nasılsın? / Çok iyiyim', en: 'How are you? / Very well',
      exEs: '¿Cómo estás hoy? Muy bien, gracias.', exTr: 'Bugün nasılsın? Çok iyiyim, teşekkürler.', exEn: 'How are you today? Very well, thanks.',
      keywords: ['estas', 'bien', 'como']
    },
    {
      id: 'a0_14', level: 'A0', topic: 'basics',
      es: 'Más despacio, por favor', tr: 'Daha yavaş, lütfen', en: 'More slowly, please',
      exEs: 'No entiendo bien, más despacio por favor.', exTr: 'İyi anlamıyorum, lütfen daha yavaş.', exEn: 'I do not understand well, more slowly please.',
      keywords: ['despacio', 'mas', 'favor'],
      tipTr: 'İlk 6 ayda en çok kullanacağın hayatta kalma cümlesi!',
      tipEn: 'Your #1 survival phrase in real conversations!'
    },
    {
      id: 'a0_15', level: 'A0', topic: 'basics',
      es: '¿Puedes repetir?', tr: 'Tekrar edebilir misin?', en: 'Can you repeat?',
      exEs: 'Perdón, ¿puedes repetir eso?', exTr: 'Affedersin, bunu tekrar edebilir misin?', exEn: 'Sorry, can you repeat that?',
      keywords: ['repetir', 'puedes', 'puede']
    },
    {
      id: 'a0_16', level: 'A0', topic: 'basics',
      es: 'No hablo mucho español', tr: 'Çok İspanyolca konuşmuyorum', en: 'I do not speak much Spanish',
      exEs: 'Estoy aprendiendo, no hablo mucho español.', exTr: 'Öğreniyorum, henüz çok İspanyolca konuşmuyorum.', exEn: 'I am learning, I do not speak much Spanish.',
      keywords: ['hablo', 'espanol', 'mucho']
    },
    {
      id: 'a0_17', level: 'A0', topic: 'questions',
      es: '¿Qué? / ¿Quién?', tr: 'Ne? / Kim?', en: 'What? / Who?',
      exEs: '¿Qué es esto? ¿Quién es él?', exTr: 'Bu nedir? O kim?', exEn: 'What is this? Who is he?',
      keywords: ['que', 'quien']
    },
    {
      id: 'a0_18', level: 'A0', topic: 'questions',
      es: '¿Dónde? / ¿Cuándo?', tr: 'Nerede? / Ne zaman?', en: 'Where? / When?',
      exEs: '¿Dónde está el baño? ¿Cuándo salimos?', exTr: 'Tuvalet nerede? Ne zaman çıkıyoruz?', exEn: 'Where is the bathroom? When do we leave?',
      keywords: ['donde', 'cuando']
    },
    {
      id: 'a0_19', level: 'A0', topic: 'questions',
      es: '¿Cuánto cuesta?', tr: 'Ne kadar? (Fiyatı)', en: 'How much does it cost?',
      exEs: 'Disculpa, ¿cuánto cuesta este café?', exTr: 'Affedersin, bu kahve ne kadar?', exEn: 'Excuse me, how much does this coffee cost?',
      keywords: ['cuanto', 'cuesta']
    },
    {
      id: 'a0_20', level: 'A0', topic: 'questions',
      es: '¿Cómo se dice...?', tr: '... nasıl denir?', en: 'How do you say...?',
      exEs: '¿Cómo se dice "su" en español?', exTr: 'İspanyolcada "su" nasıl denir?', exEn: 'How do you say "water" in Spanish?',
      keywords: ['dice', 'como']
    },
    {
      id: 'a0_21', level: 'A0', topic: 'verbs',
      es: 'Ser (soy / eres / es)', tr: 'Olmak (kalıcı özellik/kimlik)', en: 'To be (identity/permanent)',
      exEs: 'Soy estudiante y soy de Turquía.', exTr: 'Öğrenciyim ve Türkiyeliyim.', exEn: 'I am a student and I am from Turkey.',
      keywords: ['ser', 'soy', 'eres', 'es', 'somos', 'son'],
      tipTr: 'Meslek, milliyet, karakter ve saat için SER kullanılır.',
      tipEn: 'Use SER for identity, origin, profession, and time.'
    },
    {
      id: 'a0_22', level: 'A0', topic: 'verbs',
      es: 'Estar (estoy / estás / está)', tr: 'Olmak (konum/geçici durum)', en: 'To be (location/state)',
      exEs: 'Estoy en Madrid y estoy muy feliz.', exTr: 'Madrid’deyim ve çok mutluyum.', exEn: 'I am in Madrid and I am very happy.',
      keywords: ['estar', 'estoy', 'estas', 'esta', 'estamos', 'estan'],
      tipTr: 'Nerede olduğun ve o an nasıl hissettiğin için ESTAR kullanılır.',
      tipEn: 'Use ESTAR for physical location and temporary feelings.'
    },
    {
      id: 'a0_23', level: 'A0', topic: 'verbs',
      es: 'Querer (quiero / quieres)', tr: 'İstemek', en: 'To want',
      exEs: 'Quiero hablar español contigo.', exTr: 'Seninle İspanyolca konuşmak istiyorum.', exEn: 'I want to speak Spanish with you.',
      keywords: ['querer', 'quiero', 'quieres', 'quiere', 'queremos']
    },
    {
      id: 'a0_24', level: 'A0', topic: 'verbs',
      es: 'Necesitar (necesito / necesitas)', tr: 'İhtiyaç duymak', en: 'To need',
      exEs: 'Necesito ayuda, por favor.', exTr: 'Yardıma ihtiyacım var, lütfen.', exEn: 'I need help, please.',
      keywords: ['necesitar', 'necesito', 'necesitas', 'necesita']
    },
    {
      id: 'a0_25', level: 'A0', topic: 'verbs',
      es: 'Poder (puedo / puedes)', tr: 'Yapabilmek (-ebilmek)', en: 'To be able to / Can',
      exEs: '¿Puedo pagar con tarjeta?', exTr: 'Kartla ödeyebilir miyim?', exEn: 'Can I pay by card?',
      keywords: ['poder', 'puedo', 'puedes', 'puede', 'podemos']
    },
    {
      id: 'a0_26', level: 'A0', topic: 'verbs',
      es: 'Entender / Saber', tr: 'Anlamak / Bilmek', en: 'To understand / To know',
      exEs: 'Entiendo un poco, pero no sé la palabra.', exTr: 'Biraz anlıyorum ama kelimeyi bilmiyorum.', exEn: 'I understand a little, but I do not know the word.',
      keywords: ['entender', 'entiendo', 'entiendes', 'saber', 'se', 'sabes']
    },
    {
      id: 'a0_27', level: 'A0', topic: 'numbers',
      es: 'Uno / Dos / Tres / Cuatro / Cinco', tr: '1 / 2 / 3 / 4 / 5', en: '1 / 2 / 3 / 4 / 5',
      exEs: 'Quiero dos cafés y cinco minutos.', exTr: 'İki kahve ve beş dakika istiyorum.', exEn: 'I want two coffees and five minutes.',
      keywords: ['uno', 'dos', 'tres', 'cuatro', 'cinco']
    },
    {
      id: 'a0_28', level: 'A0', topic: 'numbers',
      es: 'Seis / Siete / Ocho / Nueve / Diez', tr: '6 / 7 / 8 / 9 / 10', en: '6 / 7 / 8 / 9 / 10',
      exEs: 'Trabajo desde las ocho hasta las diez.', exTr: 'Sekizden ona kadar çalışıyorum.', exEn: 'I work from eight until ten.',
      keywords: ['seis', 'siete', 'ocho', 'nueve', 'diez']
    },
    {
      id: 'a0_29', level: 'A0', topic: 'numbers',
      es: 'Veinte / Cincuenta / Cien', tr: '20 / 50 / 100', en: '20 / 50 / 100',
      exEs: 'Son veinte euros, gracias.', exTr: 'Yirmi euro tutuyor, teşekkürler.', exEn: 'That is twenty euros, thank you.',
      keywords: ['veinte', 'cincuenta', 'cien']
    },
    {
      id: 'a0_30', level: 'A0', topic: 'basics',
      es: 'Aquí / Allí', tr: 'Burada / Orada', en: 'Here / There',
      exEs: 'La mesa está aquí, no allí.', exTr: 'Masa burada, orada değil.', exEn: 'The table is here, not there.',
      keywords: ['aqui', 'alli']
    },
    {
      id: 'a0_31', level: 'A0', topic: 'basics',
      es: 'Esto / Eso', tr: 'Bu / Şu', en: 'This / That',
      exEs: 'Quiero esto, por favor.', exTr: 'Bunu istiyorum, lütfen.', exEn: 'I want this, please.',
      keywords: ['esto', 'eso']
    },
    {
      id: 'a0_32', level: 'A0', topic: 'basics',
      es: 'Bueno / Malo', tr: 'İyi / Kötü', en: 'Good / Bad',
      exEs: 'Es una buena idea.', exTr: 'Bu iyi bir fikir.', exEn: 'It is a good idea.',
      keywords: ['bueno', 'buena', 'malo', 'mala']
    },
    {
      id: 'a0_33', level: 'A0', topic: 'basics',
      es: 'Grande / Pequeño', tr: 'Büyük / Küçük', en: 'Big / Small',
      exEs: 'Un agua grande y un café pequeño.', exTr: 'Büyük bir su ve küçük bir kahve.', exEn: 'A large water and a small coffee.',
      keywords: ['grande', 'pequeno', 'pequena']
    },
    {
      id: 'a0_34', level: 'A0', topic: 'basics',
      es: 'También / Tampoco', tr: 'Ben de (aynı şekilde) / Ben de değil', en: 'Also / Neither',
      exEs: 'Yo también quiero aprender rápido.', exTr: 'Ben de hızlı öğrenmek istiyorum.', exEn: 'I also want to learn fast.',
      keywords: ['tambien', 'tampoco']
    },
    {
      id: 'a0_35', level: 'A0', topic: 'basics',
      es: 'Con / Sin', tr: 'İle (-lı) / -sız (olmadan)', en: 'With / Without',
      exEs: 'Un café con leche, sin azúcar.', exTr: 'Sütlü, şekersiz bir kahve.', exEn: 'A coffee with milk, without sugar.',
      keywords: ['con', 'sin']
    },
    {
      id: 'a0_36', level: 'A0', topic: 'basics',
      es: 'Hay / No hay', tr: 'Var / Yok', en: 'There is / There is not',
      exEs: '¿Hay wifi aquí? Sí, hay.', exTr: 'Burada wifi var mı? Evet, var.', exEn: 'Is there wifi here? Yes, there is.',
      keywords: ['hay']
    },
    {
      id: 'a0_37', level: 'A0', topic: 'basics',
      es: 'Un poco / Mucho', tr: 'Biraz / Çok', en: 'A little / A lot',
      exEs: 'Hablo un poco de español todos los días.', exTr: 'Her gün biraz İspanyolca konuşuyorum.', exEn: 'I speak a little Spanish every day.',
      keywords: ['poco', 'mucho']
    },
    {
      id: 'a0_38', level: 'A0', topic: 'basics',
      es: 'Claro / Por supuesto', tr: 'Tabii ki / Elbette', en: 'Sure / Of course',
      exEs: '¡Claro! Podemos hablar ahora.', exTr: 'Tabii ki! Şimdi konuşabiliriz.', exEn: 'Of course! We can talk now.',
      keywords: ['claro', 'supuesto']
    },
    {
      id: 'a0_39', level: 'A0', topic: 'basics',
      es: 'De nada / No pasa nada', tr: 'Rica ederim / Sorun değil', en: 'You are welcome / No problem',
      exEs: 'Perdón por el error. — No pasa nada.', exTr: 'Hata için özür dilerim. — Sorun değil.', exEn: 'Sorry for the mistake. — No problem.',
      keywords: ['nada', 'pasa']
    },
    {
      id: 'a0_40', level: 'A0', topic: 'basics',
      es: 'Vale / Perfecto', tr: 'Tamam / Mükemmel', en: 'Okay / Perfect',
      exEs: 'Vale, nos vemos mañana a las diez.', exTr: 'Tamam, yarın saat onda görüşürüz.', exEn: 'Okay, see you tomorrow at ten.',
      keywords: ['vale', 'perfecto']
    },

    // ================= A1 (40 cards) =================
    {
      id: 'a1_1', level: 'A1', topic: 'food',
      es: 'El camarero / La cuenta', tr: 'Garson / Hesap', en: 'Waiter / Bill',
      exEs: 'Camarero, la cuenta por favor.', exTr: 'Garson, hesap lütfen.', exEn: 'Waiter, the bill, please.',
      keywords: ['camarero', 'cuenta']
    },
    {
      id: 'a1_2', level: 'A1', topic: 'food',
      es: 'La propina', tr: 'Bahşiş', en: 'Tip',
      exEs: 'No doy propina hoy.', exTr: 'Bugün bahşiş vermiyorum.', exEn: 'I am not tipping today.',
      keywords: ['propina']
    },
    {
      id: 'a1_3', level: 'A1', topic: 'food',
      es: 'Caliente / Frío', tr: 'Sıcak / Soğuk', en: 'Hot / Cold',
      exEs: 'El café está frío.', exTr: 'Kahve soğuk.', exEn: 'The coffee is cold.',
      keywords: ['caliente', 'frio', 'fria']
    },
    {
      id: 'a1_4', level: 'A1', topic: 'numbers',
      es: 'Hoy / Mañana / Ahora', tr: 'Bugün / Yarın / Şimdi', en: 'Today / Tomorrow / Now',
      exEs: 'Hoy trabajo, mañana descanso.', exTr: 'Bugün çalışıyorum, yarın dinleniyorum.', exEn: 'I am working today; tomorrow I am resting.',
      keywords: ['hoy', 'manana', 'ahora']
    },
    {
      id: 'a1_5', level: 'A1', topic: 'food',
      es: 'Agua / Cerveza / Vino', tr: 'Su / Bira / Şarap', en: 'Water / Beer / Wine',
      exEs: 'Compro agua, pero compras cerveza.', exTr: 'Ben su alıyorum ama sen bira alıyorsun.', exEn: 'I am buying water, but you are buying beer.',
      keywords: ['agua', 'cerveza', 'vino']
    },
    {
      id: 'a1_6', level: 'A1', topic: 'food',
      es: 'Para llevar / Para tomar aquí', tr: 'Paket (götürmek için) / Burada içmek için', en: 'To go / For here',
      exEs: 'Quiero dos bocadillos para llevar.', exTr: 'Götürmek için iki sandviç istiyorum.', exEn: 'I want two sandwiches to go.',
      keywords: ['llevar', 'tomar']
    },
    {
      id: 'a1_7', level: 'A1', topic: 'food',
      es: 'La carta / El menú', tr: 'Menü / Günün menüsü', en: 'The menu / Set menu',
      exEs: '¿Me trae la carta, por favor?', exTr: 'Bana menüyü getirebilir misiniz lütfen?', exEn: 'Could you bring me the menu, please?',
      keywords: ['carta', 'menu']
    },
    {
      id: 'a1_8', level: 'A1', topic: 'food',
      es: 'Desayuno / Almuerzo / Cena', tr: 'Kahvaltı / Öğle yemeği / Akşam yemeği', en: 'Breakfast / Lunch / Dinner',
      exEs: 'Ceno a las nueve de la noche.', exTr: 'Akşam dokuzda yemek yiyorum.', exEn: 'I have dinner at nine at night.',
      keywords: ['desayuno', 'almuerzo', 'cena', 'ceno', 'desayuno']
    },
    {
      id: 'a1_9', level: 'A1', topic: 'food',
      es: 'Me gustaría / Quisiera', tr: 'İsterdim (kibar sipariş)', en: 'I would like',
      exEs: 'Me gustaría una mesa para dos.', exTr: 'İki kişilik bir masa isterdim.', exEn: 'I would like a table for two.',
      keywords: ['gustaria', 'quisiera']
    },
    {
      id: 'a1_10', level: 'A1', topic: 'food',
      es: 'Está muy rico', tr: 'Çok lezzetli', en: 'It is very delicious',
      exEs: 'La paella está muy rica hoy.', exTr: 'Paella bugün çok lezzetli.', exEn: 'The paella is very delicious today.',
      keywords: ['rico', 'rica']
    },
    {
      id: 'a1_11', level: 'A1', topic: 'verbs',
      es: 'Vivir / Trabajar / Estudiar', tr: 'Yaşamak / Çalışmak / Ders çalışmak', en: 'To live / To work / To study',
      exEs: 'Vivo en Estambul y estudio español.', exTr: 'İstanbul’da yaşıyorum ve İspanyolca çalışıyorum.', exEn: 'I live in Istanbul and study Spanish.',
      keywords: ['vivir', 'vivo', 'trabajar', 'trabajo', 'estudiar', 'estudio']
    },
    {
      id: 'a1_12', level: 'A1', topic: 'verbs',
      es: 'Comer / Beber', tr: 'Yemek / İçmek', en: 'To eat / To drink',
      exEs: 'Comemos juntos y bebemos té.', exTr: 'Birlikte yemek yiyoruz ve çay içiyoruz.', exEn: 'We eat together and drink tea.',
      keywords: ['comer', 'como', 'comemos', 'beber', 'bebo', 'bebemos']
    },
    {
      id: 'a1_13', level: 'A1', topic: 'verbs',
      es: 'Hacer (hago / haces / hace)', tr: 'Yapmak', en: 'To do / To make',
      exEs: '¿Qué haces este fin de semana?', exTr: 'Bu hafta sonu ne yapıyorsun?', exEn: 'What are you doing this weekend?',
      keywords: ['hacer', 'hago', 'haces', 'hace', 'hacemos']
    },
    {
      id: 'a1_14', level: 'A1', topic: 'verbs',
      es: 'Decir (digo / dices / dice)', tr: 'Söylemek', en: 'To say / To tell',
      exEs: 'Siempre digo la verdad.', exTr: 'Her zaman doğruyu söylüyorum.', exEn: 'I always tell the truth.',
      keywords: ['decir', 'digo', 'dices', 'dice', 'decimos']
    },
    {
      id: 'a1_15', level: 'A1', topic: 'verbs',
      es: 'Venir (vengo / vienes / viene)', tr: 'Gelmek', en: 'To come',
      exEs: '¿Vienes conmigo al cine?', exTr: 'Benimle sinemaya geliyor musun?', exEn: 'Are you coming with me to the cinema?',
      keywords: ['venir', 'vengo', 'vienes', 'viene', 'venimos']
    },
    {
      id: 'a1_16', level: 'A1', topic: 'daily',
      es: 'Me gusta / No me gusta', tr: 'Hoşuma gidiyor / Hoşuma gitmiyor', en: 'I like / I do not like',
      exEs: 'Me gusta mucho hablar contigo.', exTr: 'Seninle konuşmak çok hoşuma gidiyor.', exEn: 'I really like talking with you.',
      keywords: ['gusta', 'gustan'],
      tipTr: 'Çoğul isimlerde "me gustan" kullanılır: Me gustan los libros.',
      tipEn: 'Use "me gustan" with plural nouns: Me gustan los libros.'
    },
    {
      id: 'a1_17', level: 'A1', topic: 'numbers',
      es: '¿Qué hora es? / Son las...', tr: 'Saat kaç? / Saat...', en: 'What time is it? / It is...',
      exEs: 'Son las tres y media de la tarde.', exTr: 'Öğleden sonra saat üç buçuk.', exEn: 'It is three thirty in the afternoon.',
      keywords: ['hora', 'son', 'media']
    },
    {
      id: 'a1_18', level: 'A1', topic: 'numbers',
      es: 'Siempre / A veces / Nunca', tr: 'Her zaman / Bazen / Asla', en: 'Always / Sometimes / Never',
      exEs: 'Siempre practico por la mañana.', exTr: 'Her zaman sabahları pratik yapıyorum.', exEn: 'I always practice in the morning.',
      keywords: ['siempre', 'veces', 'nunca']
    },
    {
      id: 'a1_19', level: 'A1', topic: 'numbers',
      es: 'Temprano / Tarde', tr: 'Erken / Geç', en: 'Early / Late',
      exEs: 'Hoy llego tarde al trabajo.', exTr: 'Bugün işe geç kalıyorum.', exEn: 'Today I arrive late to work.',
      keywords: ['temprano', 'tarde']
    },
    {
      id: 'a1_20', level: 'A1', topic: 'numbers',
      es: 'Lunes / Viernes / Fin de semana', tr: 'Pazartesi / Cuma / Hafta sonu', en: 'Monday / Friday / Weekend',
      exEs: 'El viernes salgo con amigos.', exTr: 'Cuma günü arkadaşlarla çıkıyorum.', exEn: 'On Friday I go out with friends.',
      keywords: ['lunes', 'viernes', 'semana']
    },
    {
      id: 'a1_21', level: 'A1', topic: 'city',
      es: 'La calle / La plaza', tr: 'Cadde (Sokak) / Meydan', en: 'Street / Square',
      exEs: 'La farmacia está en esta calle.', exTr: 'Eczane bu caddede.', exEn: 'The pharmacy is on this street.',
      keywords: ['calle', 'plaza']
    },
    {
      id: 'a1_22', level: 'A1', topic: 'city',
      es: 'Todo recto / Girar', tr: 'Dümdüz / Dönmek', en: 'Straight ahead / To turn',
      exEs: 'Sigue todo recto y gira a la izquierda.', exTr: 'Dümdüz devam et ve sola dön.', exEn: 'Go straight ahead and turn left.',
      keywords: ['recto', 'girar', 'gira']
    },
    {
      id: 'a1_23', level: 'A1', topic: 'city',
      es: 'El metro / El autobús / El taxi', tr: 'Metro / Otobüs / Taksi', en: 'Metro / Bus / Taxi',
      exEs: 'Tomo el metro para ir al centro.', exTr: 'Merkeze gitmek için metroya biniyorum.', exEn: 'I take the metro to go downtown.',
      keywords: ['metro', 'autobus', 'taxi']
    },
    {
      id: 'a1_24', level: 'A1', topic: 'shopping',
      es: 'Caro / Barato', tr: 'Pahalı / Ucuz', en: 'Expensive / Cheap',
      exEs: 'Este hotel es bonito pero caro.', exTr: 'Bu otel güzel ama pahalı.', exEn: 'This hotel is nice but expensive.',
      keywords: ['caro', 'cara', 'barato', 'barata']
    },
    {
      id: 'a1_25', level: 'A1', topic: 'shopping',
      es: 'Efectivo / Tarjeta', tr: 'Nakit / Kart', en: 'Cash / Card',
      exEs: 'No tengo efectivo, pago con tarjeta.', exTr: 'Nakitim yok, kartla ödüyorum.', exEn: 'I have no cash, I pay by card.',
      keywords: ['efectivo', 'tarjeta']
    },
    {
      id: 'a1_26', level: 'A1', topic: 'shopping',
      es: 'La tienda / El supermercado', tr: 'Dükkan / Süpermarket', en: 'Shop / Supermarket',
      exEs: 'Voy al supermercado a comprar fruta.', exTr: 'Meyve almaya süpermarkete gidiyorum.', exEn: 'I am going to the supermarket to buy fruit.',
      keywords: ['tienda', 'supermercado']
    },
    {
      id: 'a1_27', level: 'A1', topic: 'daily',
      es: 'La familia / El amigo', tr: 'Aile / Arkadaş', en: 'Family / Friend',
      exEs: 'Mi amigo vive cerca de mi familia.', exTr: 'Arkadaşım ailemin yakınında yaşıyor.', exEn: 'My friend lives near my family.',
      keywords: ['familia', 'amigo', 'amiga']
    },
    {
      id: 'a1_28', level: 'A1', topic: 'daily',
      es: 'Contento / Cansado / Ocupado', tr: 'Mutlu / Yorgun / Meşgul', en: 'Happy / Tired / Busy',
      exEs: 'Estoy cansado pero muy contento.', exTr: 'Yorgunum ama çok mutluyum.', exEn: 'I am tired but very happy.',
      keywords: ['contento', 'cansado', 'ocupado']
    },
    {
      id: 'a1_29', level: 'A1', topic: 'daily',
      es: 'Levantarse / Dormir', tr: 'Kalkmak / Uyumak', en: 'To get up / To sleep',
      exEs: 'Me levanto a las siete y duermo ocho horas.', exTr: 'Saat yedide kalkıyorum ve sekiz saat uyuyorum.', exEn: 'I get up at seven and sleep eight hours.',
      keywords: ['levanto', 'levantarse', 'duermo', 'dormir']
    },
    {
      id: 'a1_30', level: 'A1', topic: 'daily',
      es: 'Leer / Escuchar / Escribir', tr: 'Okumak / Dinlemek / Yazmak', en: 'To read / To listen / To write',
      exEs: 'Escucho un podcast y escribo frases.', exTr: 'Bir podcast dinliyorum ve cümleler yazıyorum.', exEn: 'I listen to a podcast and write sentences.',
      keywords: ['leer', 'leo', 'escuchar', 'escucho', 'escribir', 'escribo']
    },
    {
      id: 'a1_31', level: 'A1', topic: 'daily',
      es: 'Tener hambre / Tener sed', tr: 'Acıkmak / Susamak', en: 'To be hungry / To be thirsty',
      exEs: 'Tengo mucha hambre, vamos a comer.', exTr: 'Çok acıktım, hadi yemek yiyelim.', exEn: 'I am very hungry, let us go eat.',
      keywords: ['hambre', 'sed']
    },
    {
      id: 'a1_32', level: 'A1', topic: 'daily',
      es: 'Tener frío / Tener calor', tr: 'Üşümek / Sıcaklamak', en: 'To be cold / To be hot',
      exEs: '¿Tienes frío? Cierro la ventana.', exTr: 'Üşüyor musun? Pencereyi kapatıyorum.', exEn: 'Are you cold? I am closing the window.',
      keywords: ['frio', 'calor']
    },
    {
      id: 'a1_33', level: 'A1', topic: 'daily',
      es: 'La llave / El teléfono', tr: 'Anahtar / Telefon', en: 'Key / Phone',
      exEs: 'No encuentro mis llaves ni mi teléfono.', exTr: 'Anahtarlarımı da telefonumu da bulamıyorum.', exEn: 'I cannot find my keys or my phone.',
      keywords: ['llave', 'llaves', 'telefono']
    },
    {
      id: 'a1_34', level: 'A1', topic: 'daily',
      es: 'Buscar / Encontrar', tr: 'Aramak / Bulmak', en: 'To look for / To find',
      exEs: 'Busco un buen café en este barrio.', exTr: 'Bu mahallede iyi bir kafe arıyorum.', exEn: 'I am looking for a good café in this neighborhood.',
      keywords: ['buscar', 'busco', 'encontrar', 'encuentro']
    },
    {
      id: 'a1_35', level: 'A1', topic: 'daily',
      es: 'Abrir / Cerrar', tr: 'Açmak / Kapatmak', en: 'To open / To close',
      exEs: 'La tienda abre a las nueve.', exTr: 'Dükkan saat dokuzda açılıyor.', exEn: 'The shop opens at nine.',
      keywords: ['abrir', 'abre', 'cerrar', 'cierra']
    },
    {
      id: 'a1_36', level: 'A1', topic: 'daily',
      es: 'Antes / Después', tr: 'Önce / Sonra', en: 'Before / After',
      exEs: 'Después del trabajo voy al gimnasio.', exTr: 'İşten sonra spor salonuna gidiyorum.', exEn: 'After work I go to the gym.',
      keywords: ['antes', 'despues']
    },
    {
      id: 'a1_37', level: 'A1', topic: 'daily',
      es: 'Nuevo / Viejo', tr: 'Yeni / Eski', en: 'New / Old',
      exEs: 'Tengo un trabajo nuevo en una empresa joven.', exTr: 'Genç bir şirkette yeni bir işim var.', exEn: 'I have a new job at a young company.',
      keywords: ['nuevo', 'nueva', 'viejo', 'vieja']
    },
    {
      id: 'a1_38', level: 'A1', topic: 'daily',
      es: 'Fácil / Difícil', tr: 'Kolay / Zor', en: 'Easy / Difficult',
      exEs: 'Al principio es difícil, luego es fácil.', exTr: 'Başlangıçta zor, sonra kolay.', exEn: 'At first it is hard, then it is easy.',
      keywords: ['facil', 'dificil']
    },
    {
      id: 'a1_39', level: 'A1', topic: 'daily',
      es: 'Esperar / Ayudar', tr: 'Beklemek / Yardım etmek', en: 'To wait / To help',
      exEs: '¿Me puedes ayudar? Te espero fuera.', exTr: 'Bana yardım edebilir misin? Seni dışarıda bekliyorum.', exEn: 'Can you help me? I will wait for you outside.',
      keywords: ['esperar', 'espero', 'ayudar', 'ayudas']
    },
    {
      id: 'a1_40', level: 'A1', topic: 'daily',
      es: 'Llamar / Preguntar', tr: 'Aramak (telefon/çağırmak) / Sormak', en: 'To call / To ask',
      exEs: 'Te llamo luego para preguntar la hora.', exTr: 'Saati sormak için seni sonra ararım.', exEn: 'I will call you later to ask the time.',
      keywords: ['llamar', 'llamo', 'preguntar', 'pregunto']
    },

    // ================= A2 (40 cards) =================
    {
      id: 'a2_1', level: 'A2', topic: 'verbs',
      es: 'Tener (tengo / tienes)', tr: 'Sahip olmak', en: 'To have',
      exEs: 'No tengo dinero, pero tienes tiempo.', exTr: 'Param yok ama senin zamanın var.', exEn: 'I have no money, but you have time.',
      keywords: ['tener', 'tengo', 'tienes', 'tiene', 'tenemos']
    },
    {
      id: 'a2_2', level: 'A2', topic: 'verbs',
      es: 'Ir (voy / vas)', tr: 'Gitmek', en: 'To go',
      exEs: 'Voy a casa, ¿adónde vas?', exTr: 'Eve gidiyorum, nereye gidiyorsun?', exEn: 'I am going home; where are you going?',
      keywords: ['ir', 'voy', 'vas', 'va', 'vamos']
    },
    {
      id: 'a2_3', level: 'A2', topic: 'shopping',
      es: 'Pagar / Gastar', tr: 'Ödemek / Harcamak', en: 'To pay / To spend',
      exEs: '¿Por qué gastas todo el dinero?', exTr: 'Neden tüm parayı harcıyorsun?', exEn: 'Why are you spending all the money?',
      keywords: ['pagar', 'pago', 'gastar', 'gasto', 'gastas']
    },
    {
      id: 'a2_4', level: 'A2', topic: 'city',
      es: 'Derecha / Izquierda / Cerca', tr: 'Sağ / Sol / Yakın', en: 'Right / Left / Nearby',
      exEs: 'La estación está cerca, a la derecha.', exTr: 'İstasyon yakın, sağda.', exEn: 'The station is nearby, on the right.',
      keywords: ['derecha', 'izquierda', 'cerca']
    },
    {
      id: 'a2_5', level: 'A2', topic: 'future',
      es: 'Voy a + infinitivo', tr: '... yapacağım (yakın gelecek)', en: 'I am going to...',
      exEs: 'Mañana voy a hablar español todo el día.', exTr: 'Yarın bütün gün İspanyolca konuşacağım.', exEn: 'Tomorrow I am going to speak Spanish all day.',
      keywords: ['voy', 'vas', 'va', 'vamos'],
      tipTr: 'Gelecek zaman çekimi öğrenmeden hemen gelecekten konuşmanın en hızlı yolu!',
      tipEn: 'Fastest way to talk about the future without memorizing future endings!'
    },
    {
      id: 'a2_6', level: 'A2', topic: 'past',
      es: 'Ayer / La semana pasada', tr: 'Dün / Geçen hafta', en: 'Yesterday / Last week',
      exEs: 'Ayer hablé con un amigo de Madrid.', exTr: 'Dün Madridli bir arkadaşımla konuştum.', exEn: 'Yesterday I spoke with a friend from Madrid.',
      keywords: ['ayer', 'pasada']
    },
    {
      id: 'a2_7', level: 'A2', topic: 'past',
      es: 'Fui / Fuiste (ir & ser)', tr: 'Gittim / Oldum', en: 'I went / I was',
      exEs: 'El sábado fui al centro y fue genial.', exTr: 'Cumartesi merkeze gittim ve harikaydı.', exEn: 'On Saturday I went downtown and it was great.',
      keywords: ['fui', 'fuiste', 'fue', 'fuimos']
    },
    {
      id: 'a2_8', level: 'A2', topic: 'past',
      es: 'Hice / Tuve / Estuve', tr: 'Yaptım / Sahip oldum / Bulundum', en: 'I did / I had / I was',
      exEs: 'Ayer hice deporte y tuve un buen día.', exTr: 'Dün spor yaptım ve güzel bir gün geçirdim.', exEn: 'Yesterday I worked out and had a good day.',
      keywords: ['hice', 'tuve', 'estuve']
    },
    {
      id: 'a2_9', level: 'A2', topic: 'past',
      es: 'Vi / Comí / Salí', tr: 'Gördüm / Yedim / Çıktım', en: 'I saw / I ate / I went out',
      exEs: 'Vi una película y comí tapas.', exTr: 'Bir film izledim ve tapas yedim.', exEn: 'I watched a movie and ate tapas.',
      keywords: ['vi', 'comi', 'sali']
    },
    {
      id: 'a2_10', level: 'A2', topic: 'past',
      es: 'Me gustó / Lo pasé bien', tr: 'Hoşuma gitti / İyi vakit geçirdim', en: 'I liked it / I had a good time',
      exEs: 'Me gustó mucho el viaje, lo pasé muy bien.', exTr: 'Yolculuk çok hoşuma gitti, çok iyi vakit geçirdim.', exEn: 'I liked the trip a lot, I had a great time.',
      keywords: ['gusto', 'pase']
    },
    {
      id: 'a2_11', level: 'A2', topic: 'past',
      es: 'Ya / Todavía', tr: 'Artık / Hâlâ', en: 'Already / Still',
      exEs: 'Ya terminé el trabajo, pero todavía estoy aquí.', exTr: 'İşi çoktan bitirdim ama hâlâ buradayım.', exEn: 'I already finished work, but I am still here.',
      keywords: ['ya', 'todavia']
    },
    {
      id: 'a2_12', level: 'A2', topic: 'city',
      es: 'El billete / La maleta / El pasaporte', tr: 'Bilet / Bavul / Pasaport', en: 'Ticket / Suitcase / Passport',
      exEs: 'Aquí tienes mi pasaporte y mi billete.', exTr: 'İşte pasaportum ve biletim.', exEn: 'Here is my passport and my ticket.',
      keywords: ['billete', 'maleta', 'pasaporte']
    },
    {
      id: 'a2_13', level: 'A2', topic: 'city',
      es: 'La reserva / La habitación', tr: 'Rezervasyon / Oda', en: 'Reservation / Room',
      exEs: 'Tengo una reserva para dos noches.', exTr: 'İki gecelik bir rezervasyonum var.', exEn: 'I have a reservation for two nights.',
      keywords: ['reserva', 'habitacion']
    },
    {
      id: 'a2_14', level: 'A2', topic: 'city',
      es: 'El retraso / Perder el tren', tr: 'Gecikme / Treni kaçırmak', en: 'Delay / To miss the train',
      exEs: 'El vuelo tiene retraso y perdí el tren.', exTr: 'Uçuşta gecikme var ve treni kaçırdım.', exEn: 'The flight is delayed and I missed the train.',
      keywords: ['retraso', 'perder', 'perdi', 'tren']
    },
    {
      id: 'a2_15', level: 'A2', topic: 'health',
      es: 'Me duele... / Tengo fiebre', tr: '... ağrıyor / Ateşim var', en: 'My ... hurts / I have a fever',
      exEs: 'Me duele la cabeza y tengo fiebre.', exTr: 'Başım ağrıyor ve ateşim var.', exEn: 'My head hurts and I have a fever.',
      keywords: ['duele', 'fiebre', 'cabeza']
    },
    {
      id: 'a2_16', level: 'A2', topic: 'health',
      es: 'La farmacia / La receta / El médico', tr: 'Eczane / Reçete / Doktor', en: 'Pharmacy / Prescription / Doctor',
      exEs: 'Necesito ir al médico para pedir una receta.', exTr: 'Reçete istemek için doktora gitmem lazım.', exEn: 'I need to see the doctor to ask for a prescription.',
      keywords: ['farmacia', 'receta', 'medico']
    },
    {
      id: 'a2_17', level: 'A2', topic: 'shopping',
      es: 'Cambiar / Devolver / El recibo', tr: 'Değiştirmek / İade etmek / Fiş', en: 'To exchange / To return / Receipt',
      exEs: 'Quiero cambiar esta camisa, tengo el recibo.', exTr: 'Bu gömleği değiştirmek istiyorum, fişim var.', exEn: 'I want to exchange this shirt, I have the receipt.',
      keywords: ['cambiar', 'devolver', 'recibo']
    },
    {
      id: 'a2_18', level: 'A2', topic: 'shopping',
      es: 'Probarse / La talla', tr: 'Denemek (kıyafet) / Beden', en: 'To try on / Size',
      exEs: '¿Puedo probármelo en una talla más grande?', exTr: 'Bunun bir beden büyüğünü deneyebilir miyim?', exEn: 'Can I try it on in a larger size?',
      keywords: ['probarse', 'probarmelo', 'talla']
    },
    {
      id: 'a2_19', level: 'A2', topic: 'daily',
      es: 'Prefiero / Me encanta', tr: 'Tercih ederim / Bayılıyorum', en: 'I prefer / I love',
      exEs: 'Me encanta viajar, pero prefiero el tren.', exTr: 'Seyahat etmeye bayılıyorum ama treni tercih ederim.', exEn: 'I love traveling, but I prefer the train.',
      keywords: ['prefiero', 'encanta']
    },
    {
      id: 'a2_20', level: 'A2', topic: 'daily',
      es: 'Más que / Menos que / Tan como', tr: '...-den daha çok / daha az / kadar', en: 'More than / Less than / As ... as',
      exEs: 'Madrid es más grande que Sevilla.', exTr: 'Madrid, Sevilla’dan daha büyüktür.', exEn: 'Madrid is bigger than Seville.',
      keywords: ['mas', 'menos', 'tan']
    },
    {
      id: 'a2_21', level: 'A2', topic: 'daily',
      es: 'Mejor / Peor', tr: 'Daha iyi / Daha kötü', en: 'Better / Worse',
      exEs: 'Hoy hablo mucho mejor que ayer.', exTr: 'Bugün dünden çok daha iyi konuşuyorum.', exEn: 'Today I speak much better than yesterday.',
      keywords: ['mejor', 'peor']
    },
    {
      id: 'a2_22', level: 'A2', topic: 'health',
      es: 'Alquilar / El piso / El barrio', tr: 'Kiralamak / Daire / Mahalle', en: 'To rent / Apartment / Neighborhood',
      exEs: 'Quiero alquilar un piso en un barrio tranquilo.', exTr: 'Sakin bir mahallede daire kiralamak istiyorum.', exEn: 'I want to rent an apartment in a quiet neighborhood.',
      keywords: ['alquilar', 'piso', 'barrio']
    },
    {
      id: 'a2_23', level: 'A2', topic: 'health',
      es: 'Hace calor / Hace frío / Llueve', tr: 'Hava sıcak / Hava soğuk / Yağmur yağıyor', en: 'It is hot / It is cold / It is raining',
      exEs: 'Llueve mucho y hace bastante frío.', exTr: 'Çok yağmur yağıyor ve hava oldukça soğuk.', exEn: 'It is raining heavily and it is quite cold.',
      keywords: ['calor', 'frio', 'llueve']
    },
    {
      id: 'a2_24', level: 'A2', topic: 'verbs',
      es: 'Conocer vs Saber', tr: 'Tanımak (kişi/yer) / Bilmek (bilgi)', en: 'To know (person/place) vs To know (fact)',
      exEs: 'Conozco Barcelona, pero no sé dónde está ese museo.', exTr: 'Barselona’yı biliyorum/tanıyorum ama o müzenin nerede olduğunu bilmiyorum.', exEn: 'I know Barcelona, but I do not know where that museum is.',
      keywords: ['conocer', 'conozco', 'saber', 'se']
    },
    {
      id: 'a2_25', level: 'A2', topic: 'verbs',
      es: 'Quedar con alguien', tr: 'Biriyle buluşmak (sözleşmek)', en: 'To meet up with someone',
      exEs: 'He quedado con Marta a las siete.', exTr: 'Marta ile saat yedide sözleştim.', exEn: 'I arranged to meet Marta at seven.',
      keywords: ['quedar', 'quedado', 'quedo']
    },
    {
      id: 'a2_26', level: 'A2', topic: 'verbs',
      es: 'Tardar en', tr: '... süresi almak (gecikmek/vakit almak)', en: 'To take time to',
      exEs: 'El autobús tarda veinte minutos en llegar.', exTr: 'Otobüsün gelmesi yirmi dakika sürüyor.', exEn: 'The bus takes twenty minutes to arrive.',
      keywords: ['tardar', 'tarda', 'tardo']
    },
    {
      id: 'a2_27', level: 'A2', topic: 'verbs',
      es: 'Dejar de / Empezar a', tr: 'Bırakmak / Başlamak', en: 'To stop doing / To start doing',
      exEs: 'Voy a empezar a hablar cada día.', exTr: 'Her gün konuşmaya başlayacağım.', exEn: 'I am going to start speaking every day.',
      keywords: ['dejar', 'empezar', 'empiezo']
    },
    {
      id: 'a2_28', level: 'A2', topic: 'verbs',
      es: 'Volver a + infinitivo', tr: 'Tekrar yapmak', en: 'To do again',
      exEs: '¿Puedes volver a decirlo, por favor?', exTr: 'Bunu tekrar söyleyebilir misin lütfen?', exEn: 'Can you say that again, please?',
      keywords: ['volver', 'vuelvo', 'vuelve']
    },
    {
      id: 'a2_29', level: 'A2', topic: 'verbs',
      es: 'Acabar de + infinitivo', tr: 'Henüz / Az önce yapmış olmak', en: 'To have just done',
      exEs: 'Acabo de llegar a la oficina.', exTr: 'Ofise az önce geldim.', exEn: 'I have just arrived at the office.',
      keywords: ['acabar', 'acabo', 'acaba'],
      tipTr: '"Acabo de + mastar" günlük konuşmada "az önce yaptım" demenin en doğal yoludur.',
      tipEn: '"Acabo de + infinitive" is the most natural way to say "I just did something".'
    },
    {
      id: 'a2_30', level: 'A2', topic: 'future',
      es: 'El próximo mes / Dentro de', tr: 'Gelecek ay / ... içinde', en: 'Next month / Within',
      exEs: 'El próximo mes viajo a Valencia.', exTr: 'Gelecek ay Valensiya’ya seyahat ediyorum.', exEn: 'Next month I am traveling to Valencia.',
      keywords: ['proximo', 'proxima', 'dentro']
    },
    {
      id: 'a2_31', level: 'A2', topic: 'daily',
      es: 'Tener que + infinitivo', tr: 'Zorunda olmak (-meli/-malı)', en: 'To have to',
      exEs: 'Tengo que practicar diez minutos hoy.', exTr: 'Bugün on dakika pratik yapmalıyım.', exEn: 'I have to practice ten minutes today.',
      keywords: ['tengo', 'tienes', 'tiene', 'que']
    },
    {
      id: 'a2_32', level: 'A2', topic: 'daily',
      es: 'Hay que + infinitivo', tr: 'Yapmak lazım (genel gereklilik)', en: 'One must / It is necessary to',
      exEs: 'Para hablar bien, hay que escuchar mucho.', exTr: 'İyi konuşmak için çok dinlemek gerekir.', exEn: 'To speak well, you have to listen a lot.',
      keywords: ['hay', 'que']
    },
    {
      id: 'a2_33', level: 'A2', topic: 'daily',
      es: 'Estar seguro / Tener razón', tr: 'Emin olmak / Haklı olmak', en: 'To be sure / To be right',
      exEs: 'Tienes razón, estoy seguro de eso.', exTr: 'Haklısın, bundan eminim.', exEn: 'You are right, I am sure about that.',
      keywords: ['seguro', 'segura', 'razon']
    },
    {
      id: 'a2_34', level: 'A2', topic: 'daily',
      es: 'Olvidar / Recordar', tr: 'Unutmak / Hatırlamak', en: 'To forget / To remember',
      exEs: 'Siempre olvido esa palabra, pero hoy la recuerdo.', exTr: 'O kelimeyi hep unuturum ama bugün hatırlıyorum.', exEn: 'I always forget that word, but today I remember it.',
      keywords: ['olvidar', 'olvido', 'recordar', 'recuerdo']
    },
    {
      id: 'a2_35', level: 'A2', topic: 'daily',
      es: 'Explicar / Repetir', tr: 'Açıklamak / Tekrarlamak', en: 'To explain / To repeat',
      exEs: '¿Me lo puedes explicar con otro ejemplo?', exTr: 'Bunu bana başka bir örnekle açıklayabilir misin?', exEn: 'Can you explain it to me with another example?',
      keywords: ['explicar', 'explico', 'repetir']
    },
    {
      id: 'a2_36', level: 'A2', topic: 'daily',
      es: 'Depender de / Parecer', tr: 'Bağlı olmak / Gibi görünmek', en: 'To depend on / To seem',
      exEs: 'Depende del día, pero me parece bien.', exTr: 'Gününe bağlı ama bana uygun görünüyor.', exEn: 'It depends on the day, but it seems fine to me.',
      keywords: ['depender', 'depende', 'parecer', 'parece']
    },
    {
      id: 'a2_37', level: 'A2', topic: 'past',
      es: 'Cuando era niño / Antes', tr: 'Çocukken / Eskiden', en: 'When I was a child / Before',
      exEs: 'Cuando era niño vivía en una ciudad pequeña.', exTr: 'Çocukken küçük bir şehirde yaşıyordum.', exEn: 'When I was a child I lived in a small city.',
      keywords: ['cuando', 'era', 'nino', 'vivia']
    },
    {
      id: 'a2_38', level: 'A2', topic: 'city',
      es: 'Cruzar / Seguir / Doblar', tr: 'Karşıya geçmek / Devam etmek / Dönmek', en: 'To cross / To continue / To turn',
      exEs: 'Cruza la plaza y sigue hasta el semáforo.', exTr: 'Meydanı geç ve trafik ışığına kadar devam et.', exEn: 'Cross the square and continue to the traffic light.',
      keywords: ['cruzar', 'cruza', 'seguir', 'sigue']
    },
    {
      id: 'a2_39', level: 'A2', topic: 'food',
      es: 'Alergia / Vegetariano / Picante', tr: 'Alerji / Vejetaryen / Acılı', en: 'Allergy / Vegetarian / Spicy',
      exEs: '¿Este plato es muy picante?', exTr: 'Bu yemek çok acılı mı?', exEn: 'Is this dish very spicy?',
      keywords: ['alergia', 'vegetariano', 'picante']
    },
    {
      id: 'a2_40', level: 'A2', topic: 'daily',
      es: 'Por primera vez / Otra vez', tr: 'İlk kez / Tekrar', en: 'For the first time / Again',
      exEs: 'Hablo con un nativo por primera vez.', exTr: 'İlk kez ana dili İspanyolca olan biriyle konuşuyorum.', exEn: 'I am speaking with a native speaker for the first time.',
      keywords: ['primera', 'vez', 'otra']
    },

    // ================= B1 (40 cards) =================
    {
      id: 'b1_1', level: 'B1', topic: 'work',
      es: 'El presupuesto / El sueldo', tr: 'Bütçe / Maaş', en: 'Budget / Salary',
      exEs: 'Gastaste todo el presupuesto en dos días.', exTr: 'Tüm bütçeyi iki günde harcadın.', exEn: 'You spent the whole budget in two days.',
      keywords: ['presupuesto', 'sueldo']
    },
    {
      id: 'b1_2', level: 'B1', topic: 'work',
      es: 'La reunión / El proyecto', tr: 'Toplantı / Proje', en: 'Meeting / Project',
      exEs: 'Tengo una reunión importante mañana.', exTr: 'Yarın önemli bir toplantım var.', exEn: 'I have an important meeting tomorrow.',
      keywords: ['reunion', 'proyecto']
    },
    {
      id: 'b1_3', level: 'B1', topic: 'work',
      es: 'Ahorro / Deuda', tr: 'Birikim / Borç', en: 'Savings / Debt',
      exEs: 'No tengo ahorros, solo deudas.', exTr: 'Birikimim yok, sadece borcum var.', exEn: 'I have no savings, only debt.',
      keywords: ['ahorro', 'ahorros', 'deuda', 'deudas']
    },
    {
      id: 'b1_4', level: 'B1', topic: 'work',
      es: 'El plazo / La fecha límite', tr: 'Süre / Son teslim tarihi', en: 'Term / Deadline',
      exEs: 'El plazo del proyecto termina el viernes.', exTr: 'Projenin süresi cuma günü doluyor.', exEn: 'The project deadline ends on Friday.',
      keywords: ['plazo', 'fecha', 'limite']
    },
    {
      id: 'b1_5', level: 'B1', topic: 'work',
      es: 'El acuerdo / Negociar', tr: 'Anlaşma / Müzakere etmek', en: 'Agreement / To negotiate',
      exEs: 'Queremos llegar a un acuerdo justo.', exTr: 'Adil bir anlaşmaya varmak istiyoruz.', exEn: 'We want to reach a fair agreement.',
      keywords: ['acuerdo', 'negociar', 'negociamos']
    },
    {
      id: 'b1_6', level: 'B1', topic: 'work',
      es: 'El cliente / La factura', tr: 'Müşteri / Fatura', en: 'Client / Invoice',
      exEs: 'Ya envié la factura al cliente.', exTr: 'Faturayı müşteriye çoktan gönderdim.', exEn: 'I already sent the invoice to the client.',
      keywords: ['cliente', 'factura']
    },
    {
      id: 'b1_7', level: 'B1', topic: 'opinions',
      es: 'Creo que / Me parece que', tr: 'Bence (sanırım) / Bana öyle geliyor ki', en: 'I think that / It seems to me that',
      exEs: 'Creo que esta solución es mucho mejor.', exTr: 'Bence bu çözüm çok daha iyi.', exEn: 'I think this solution is much better.',
      keywords: ['creo', 'parece']
    },
    {
      id: 'b1_8', level: 'B1', topic: 'opinions',
      es: 'En mi opinión / Desde mi punto de vista', tr: 'Benim fikrime göre / Benim açımdan', en: 'In my opinion / From my point of view',
      exEs: 'En mi opinión, debemos empezar hoy.', exTr: 'Benim fikrime göre bugün başlamalıyız.', exEn: 'In my opinion, we should start today.',
      keywords: ['opinion', 'punto', 'vista']
    },
    {
      id: 'b1_9', level: 'B1', topic: 'opinions',
      es: 'Estoy de acuerdo / No estoy de acuerdo', tr: 'Katılıyorum / Katılmıyorum', en: 'I agree / I disagree',
      exEs: 'Estoy totalmente de acuerdo contigo.', exTr: 'Sana tamamen katılıyorum.', exEn: 'I completely agree with you.',
      keywords: ['acuerdo', 'estoy']
    },
    {
      id: 'b1_10', level: 'B1', topic: 'opinions',
      es: 'Preocuparse / Alegrarse', tr: 'Endişelenmek / Sevinmek', en: 'To worry / To be glad',
      exEs: 'No te preocupes, todo va a salir bien.', exTr: 'Endişelenme, her şey yoluna girecek.', exEn: 'Do not worry, everything will turn out fine.',
      keywords: ['preocupes', 'preocupa', 'alegro', 'alegra']
    },
    {
      id: 'b1_11', level: 'B1', topic: 'opinions',
      es: 'Tener ganas de', tr: 'Canı istemek / Hevesli olmak', en: 'To feel like doing',
      exEs: 'Tengo muchas ganas de viajar a España.', exTr: 'İspanya’ya seyahat etmeyi çok istiyorum.', exEn: 'I really feel like traveling to Spain.',
      keywords: ['ganas']
    },
    {
      id: 'b1_12', level: 'B1', topic: 'opinions',
      es: 'Dar igual / Importar', tr: 'Fark etmemek / Önemli olmak', en: 'Not to matter / To care',
      exEs: 'Me da igual la hora, tú decides.', exTr: 'Saat benim için fark etmez, sen karar ver.', exEn: 'The time does not matter to me, you decide.',
      keywords: ['igual', 'importa', 'importar']
    },
    {
      id: 'b1_13', level: 'B1', topic: 'fluency',
      es: 'Además / También', tr: 'Ayrıca / Üstelik', en: 'Besides / Furthermore',
      exEs: 'Es rápido y además es muy económico.', exTr: 'Hızlı ve ayrıca çok ekonomik.', exEn: 'It is fast and besides, it is very affordable.',
      keywords: ['ademas']
    },
    {
      id: 'b1_14', level: 'B1', topic: 'fluency',
      es: 'Entonces / Por eso', tr: 'O zaman (öyleyse) / Bu yüzden', en: 'So / Therefore',
      exEs: 'Estaba lloviendo, por eso nos quedamos en casa.', exTr: 'Yağmur yağıyordu, bu yüzden evde kaldık.', exEn: 'It was raining, that is why we stayed home.',
      keywords: ['entonces', 'eso']
    },
    {
      id: 'b1_15', level: 'B1', topic: 'fluency',
      es: 'Mientras / Durante', tr: 'İken (esnasında) / Süresince', en: 'While / During',
      exEs: 'Mientras cocino, escucho noticias en español.', exTr: 'Yemek yaparken İspanyolca haber dinliyorum.', exEn: 'While I cook, I listen to news in Spanish.',
      keywords: ['mientras', 'durante']
    },
    {
      id: 'b1_16', level: 'B1', topic: 'fluency',
      es: 'De repente / Al final', tr: 'Birdenbire / Sonunda', en: 'Suddenly / In the end',
      exEs: 'Al final conseguimos resolver el problema.', exTr: 'Sonunda sorunu çözmeyi başardık.', exEn: 'In the end we managed to solve the problem.',
      keywords: ['repente', 'final']
    },
    {
      id: 'b1_17', level: 'B1', topic: 'fluency',
      es: 'Aunque', tr: '-se bile / -e rağmen', en: 'Although / Even though',
      exEs: 'Aunque estoy cansado, sigo practicando.', exTr: 'Yorgun olmama rağmen pratik yapmaya devam ediyorum.', exEn: 'Although I am tired, I keep practicing.',
      keywords: ['aunque']
    },
    {
      id: 'b1_18', level: 'B1', topic: 'verbs',
      es: 'Conseguir / Lograr', tr: 'Başarmak / Elde etmek', en: 'To achieve / To manage to',
      exEs: 'Conseguí hablar diez minutos sin parar.', exTr: 'Durmadan on dakika konuşmayı başardım.', exEn: 'I managed to speak for ten minutes without stopping.',
      keywords: ['conseguir', 'consegui', 'consigo', 'lograr', 'logre']
    },
    {
      id: 'b1_19', level: 'B1', topic: 'verbs',
      es: 'Intentar / Probar', tr: 'Denemek / Çabalamak', en: 'To try / To attempt',
      exEs: 'Intento pensar directamente en español.', exTr: 'Doğrudan İspanyolca düşünmeye çalışıyorum.', exEn: 'I try to think directly in Spanish.',
      keywords: ['intentar', 'intento', 'probar', 'pruebo']
    },
    {
      id: 'b1_20', level: 'B1', topic: 'verbs',
      es: 'Aconsejar / Recomendar', tr: 'Tavsiye etmek / Önermek', en: 'To advise / To recommend',
      exEs: '¿Qué libro me recomiendas para empezar?', exTr: 'Başlamak için bana hangi kitabı önerirsin?', exEn: 'Which book do you recommend for me to start with?',
      keywords: ['aconsejar', 'recomendar', 'recomiendas', 'recomiendo']
    },
    {
      id: 'b1_21', level: 'B1', topic: 'verbs',
      es: 'Quedarse / Irse', tr: 'Kalmak / Gitmek (ayrılmak)', en: 'To stay / To leave',
      exEs: 'Me quedo un rato más y luego me voy.', exTr: 'Biraz daha kalıyorum, sonra gidiyorum.', exEn: 'I am staying a little longer and then leaving.',
      keywords: ['quedarse', 'quedo', 'irse', 'voy']
    },
    {
      id: 'b1_22', level: 'B1', topic: 'verbs',
      es: 'Darse cuenta de', tr: 'Farkına varmak', en: 'To realize',
      exEs: 'Me di cuenta del error demasiado tarde.', exTr: 'Hatanın farkına çok geç vardım.', exEn: 'I realized the mistake too late.',
      keywords: ['cuenta', 'darse', 'di']
    },
    {
      id: 'b1_23', level: 'B1', topic: 'verbs',
      es: 'Estar acostumbrado a', tr: 'Alışkın olmak', en: 'To be used to',
      exEs: 'Ya estoy acostumbrado a hablar rápido.', exTr: 'Artık hızlı konuşmaya alışkınım.', exEn: 'I am already used to speaking fast.',
      keywords: ['acostumbrado', 'acostumbrada']
    },
    {
      id: 'b1_24', level: 'B1', topic: 'work',
      es: 'Aplazar / Cancelar la cita', tr: 'Ertelemek / Randevuyu iptal etmek', en: 'To postpone / To cancel the appointment',
      exEs: 'Necesito aplazar la cita hasta el jueves.', exTr: 'Randevuyu perşembeye kadar ertelemem gerekiyor.', exEn: 'I need to postpone the appointment until Thursday.',
      keywords: ['aplazar', 'cancelar', 'cita']
    },
    {
      id: 'b1_25', level: 'B1', topic: 'work',
      es: 'Encargarse de', tr: 'Üstlenmek / İlgilenmek', en: 'To be in charge of / Take care of',
      exEs: 'Yo me encargo de organizar la reunión.', exTr: 'Toplantıyı organize etmeyi ben üstleniyorum.', exEn: 'I will take care of organizing the meeting.',
      keywords: ['encargarse', 'encargo', 'encarga']
    },
    {
      id: 'b1_26', level: 'B1', topic: 'work',
      es: 'Resolver / Solucionar', tr: 'Çözmek / Çözümlemek', en: 'To solve / To resolve',
      exEs: 'Tenemos que solucionar este fallo hoy.', exTr: 'Bu hatayı bugün çözmemiz lazım.', exEn: 'We need to fix this issue today.',
      keywords: ['resolver', 'resuelvo', 'solucionar', 'soluciono']
    },
    {
      id: 'b1_27', level: 'B1', topic: 'future',
      es: 'Si tengo tiempo, iré...', tr: 'Zamanım olursa gideceğim...', en: 'If I have time, I will go...',
      exEs: 'Si practico cada día, hablaré con soltura.', exTr: 'Her gün pratik yaparsam akıcı konuşacağım.', exEn: 'If I practice every day, I will speak fluently.',
      keywords: ['ire', 'hablare', 'si']
    },
    {
      id: 'b1_28', level: 'B1', topic: 'future',
      es: 'Me gustaría / Debería / Podría', tr: 'İsterdim / Yapmalıyım / Yapabilirdim', en: 'I would like / I should / I could',
      exEs: 'Debería estudiar vocabulario antes de dormir.', exTr: 'Uyumadan önce kelime çalışmalıyım.', exEn: 'I should study vocabulary before sleeping.',
      keywords: ['deberia', 'podria', 'gustaria']
    },
    {
      id: 'b1_29', level: 'B1', topic: 'opinions',
      es: 'Ojalá + presente / subjuntivo', tr: 'Keşke / İnşallah / Umarım', en: 'Hopefully / I wish',
      exEs: 'Ojalá podamos viajar juntos este año.', exTr: 'Umarım bu yıl birlikte seyahat edebiliriz.', exEn: 'Hopefully we can travel together this year.',
      keywords: ['ojala']
    },
    {
      id: 'b1_30', level: 'B1', topic: 'opinions',
      es: 'Espero que tengas...', tr: 'Umarım ... sahip olursun / iyi geçer', en: 'I hope you have...',
      exEs: 'Espero que tengas un buen día.', exTr: 'Umarım güzel bir gün geçirirsin.', exEn: 'I hope you have a good day.',
      keywords: ['espero', 'tengas']
    },
    {
      id: 'b1_31', level: 'B1', topic: 'daily',
      es: 'Llevar + gerundio (-ando / -iendo)', tr: 'Bir süredir yapıyor olmak', en: 'To have been doing',
      exEs: 'Llevo dos meses estudiando español.', exTr: 'İki aydır İspanyolca çalışıyorum.', exEn: 'I have been studying Spanish for two months.',
      keywords: ['llevo', 'llevas', 'estudiando', 'trabajando'],
      tipTr: '"Llevo + süre + -ando/-iendo" tam "şu kadar zamandır yapıyorum" kalıbıdır!',
      tipEn: '"Llevo + time + -ing" is the exact natural pattern for "I have been doing X for Y".'
    },
    {
      id: 'b1_32', level: 'B1', topic: 'daily',
      es: 'Seguir + gerundio', tr: 'Yapmaya devam etmek', en: 'To keep doing',
      exEs: 'Sigo practicando aunque cometa errores.', exTr: 'Hata yapsam da pratik yapmaya devam ediyorum.', exEn: 'I keep practicing even if I make mistakes.',
      keywords: ['sigo', 'sigues', 'practicando']
    },
    {
      id: 'b1_33', level: 'B1', topic: 'daily',
      es: 'Hacer falta', tr: 'Gerekmek / Eksik olmak', en: 'To be needed / Necessary',
      exEs: 'No hace falta que pagues ahora.', exTr: 'Şimdi ödemene gerek yok.', exEn: 'There is no need for you to pay now.',
      keywords: ['falta', 'hace']
    },
    {
      id: 'b1_34', level: 'B1', topic: 'daily',
      es: 'Tener sentido / No tiene sentido', tr: 'Mantıklı olmak / Anlamsız', en: 'To make sense',
      exEs: 'Lo que dices tiene mucho sentido.', exTr: 'Söylediklerin çok mantıklı.', exEn: 'What you are saying makes a lot of sense.',
      keywords: ['sentido']
    },
    {
      id: 'b1_35', level: 'B1', topic: 'work',
      es: 'Compartir / Enviar / Descargar', tr: 'Paylaşmak / Göndermek / İndirmek', en: 'To share / To send / To download',
      exEs: 'Te comparto el documento por correo.', exTr: 'Belgeyi seninle e-posta üzerinden paylaşıyorum.', exEn: 'I am sharing the document with you by email.',
      keywords: ['compartir', 'comparto', 'enviar', 'envio', 'descargar']
    },
    {
      id: 'b1_36', level: 'B1', topic: 'opinions',
      es: 'Por una parte / Por otra parte', tr: 'Bir yandan / Diğer yandan', en: 'On one hand / On the other hand',
      exEs: 'Por una parte es caro, por otra es muy útil.', exTr: 'Bir yandan pahalı, diğer yandan çok faydalı.', exEn: 'On one hand it is expensive, on the other it is very useful.',
      keywords: ['parte']
    },
    {
      id: 'b1_37', level: 'B1', topic: 'opinions',
      es: 'Enfadado / Nervioso / Tranquilo', tr: 'Sinirli / Gergin / Sakin', en: 'Angry / Nervous / Calm',
      exEs: 'Estaba nervioso antes del examen, pero ya estoy tranquilo.', exTr: 'Sınavdan önce gergindim ama artık sakinim.', exEn: 'I was nervous before the exam, but now I am calm.',
      keywords: ['enfadado', 'nervioso', 'tranquilo']
    },
    {
      id: 'b1_38', level: 'B1', topic: 'fluency',
      es: 'De todas formas / En cualquier caso', tr: 'Her halükârda / Yine de', en: 'Anyway / In any case',
      exEs: 'De todas formas, llámame cuando llegues.', exTr: 'Her halükârda, vardığında beni ara.', exEn: 'Anyway, call me when you arrive.',
      keywords: ['formas', 'caso']
    },
    {
      id: 'b1_39', level: 'B1', topic: 'fluency',
      es: 'En vez de / En lugar de', tr: '... yerine', en: 'Instead of',
      exEs: 'En vez de traducir palabra por palabra, piensa en la idea.', exTr: 'Kelime kelime çevirmek yerine fikri düşün.', exEn: 'Instead of translating word by word, think of the idea.',
      keywords: ['vez', 'lugar']
    },
    {
      id: 'b1_40', level: 'B1', topic: 'fluency',
      es: 'A pesar de', tr: '...-e rağmen', en: 'Despite / In spite of',
      exEs: 'A pesar del ruido, dormí toda la noche.', exTr: 'Gürültüye rağmen bütün gece uyudum.', exEn: 'Despite the noise, I slept all night.',
      keywords: ['pesar']
    },

    // ================= B2 (40 cards) =================
    {
      id: 'b2_1', level: 'B2', topic: 'fluency',
      es: 'Sin embargo / No obstante', tr: 'Bununla birlikte / Buna rağmen', en: 'However / Nevertheless',
      exEs: 'No tenemos dinero; sin embargo, viajamos.', exTr: 'Paramız yok; buna rağmen seyahat ediyoruz.', exEn: 'We have no money; nevertheless, we are travelling.',
      keywords: ['embargo', 'obstante']
    },
    {
      id: 'b2_2', level: 'B2', topic: 'fluency',
      es: 'En realidad / De hecho', tr: 'Aslında / Nitekim (hatta)', en: 'Actually / In fact',
      exEs: 'En realidad, fue culpa tuya.', exTr: 'Aslında senin hatandı.', exEn: 'Actually, it was your fault.',
      keywords: ['realidad', 'hecho']
    },
    {
      id: 'b2_3', level: 'B2', topic: 'opinions',
      es: 'Confiar / Engañar', tr: 'Güvenmek / Kandırmak', en: 'To trust / To deceive',
      exEs: 'Confío en ti, así que no me engañes.', exTr: 'Sana güveniyorum, bu yüzden beni kandırma.', exEn: 'I trust you, so do not deceive me.',
      keywords: ['confiar', 'confio', 'enganar', 'enganes']
    },
    {
      id: 'b2_4', level: 'B2', topic: 'fluency',
      es: 'Por lo tanto / En consecuencia', tr: 'Dolayısıyla / Sonuç olarak', en: 'Therefore / Consequently',
      exEs: 'No hubo acuerdo; por lo tanto, pospusimos el plan.', exTr: 'Anlaşma olmadı; dolayısıyla planı erteledik.', exEn: 'There was no agreement; therefore, we postponed the plan.',
      keywords: ['tanto', 'consecuencia']
    },
    {
      id: 'b2_5', level: 'B2', topic: 'fluency',
      es: 'Es decir / O sea', tr: 'Yani / Başka bir deyişle', en: 'That is to say / I mean',
      exEs: 'Trabajamos en remoto, es decir, desde casa.', exTr: 'Uzaktan, yani evden çalışıyoruz.', exEn: 'We work remotely, that is to say, from home.',
      keywords: ['decir', 'sea']
    },
    {
      id: 'b2_6', level: 'B2', topic: 'fluency',
      es: 'Mientras tanto / Al mismo tiempo', tr: 'Bu arada / Aynı zamanda', en: 'Meanwhile / At the same time',
      exEs: 'Mientras tanto, podemos revisar los detalles.', exTr: 'Bu arada detayları gözden geçirebiliriz.', exEn: 'Meanwhile, we can review the details.',
      keywords: ['tanto', 'tiempo']
    },
    {
      id: 'b2_7', level: 'B2', topic: 'fluency',
      es: 'Para que + subjuntivo', tr: '... olsun diye / -mesi için', en: 'So that / In order that',
      exEs: 'Te lo explico claro para que no haya dudas.', exTr: 'Şüphe kalmasın diye sana açıkça anlatıyorum.', exEn: 'I am explaining it clearly so there are no doubts.',
      keywords: ['para', 'haya']
    },
    {
      id: 'b2_8', level: 'B2', topic: 'fluency',
      es: 'Antes de que / Sin que', tr: '...-meden önce / ... olmadan', en: 'Before / Without',
      exEs: 'Avísame antes de que empiece la reunión.', exTr: 'Toplantı başlamadan önce bana haber ver.', exEn: 'Let me know before the meeting starts.',
      keywords: ['antes', 'empiece']
    },
    {
      id: 'b2_9', level: 'B2', topic: 'fluency',
      es: 'A menos que / Con tal de que', tr: '...-medikçe / ... şartıyla', en: 'Unless / Provided that',
      exEs: 'Saldremos pronto a menos que surja un problema.', exTr: 'Bir sorun çıkmadıkça erken çıkacağız.', exEn: 'We will leave early unless a problem comes up.',
      keywords: ['menos', 'tal']
    },
    {
      id: 'b2_10', level: 'B2', topic: 'opinions',
      es: 'Dudar que / No creer que', tr: 'Şüphe duymak / Sanmamak', en: 'To doubt that / Not to think that',
      exEs: 'Dudo que terminemos hoy sin ayuda.', exTr: 'Yardım olmadan bugün bitireceğimizden şüpheliyim.', exEn: 'I doubt we will finish today without help.',
      keywords: ['dudo', 'dudar', 'creo']
    },
    {
      id: 'b2_11', level: 'B2', topic: 'opinions',
      es: 'Si tuviera tiempo, haría...', tr: 'Zamanım olsaydı yapardım...', en: 'If I had time, I would do...',
      exEs: 'Si pudiera elegir, viviría cerca del mar.', exTr: 'Seçebilseydim deniz kenarında yaşardım.', exEn: 'If I could choose, I would live by the sea.',
      keywords: ['tuviera', 'pudiera', 'haria', 'viviria']
    },
    {
      id: 'b2_12', level: 'B2', topic: 'idioms',
      es: 'Tener en cuenta', tr: 'Dikkate almak / Hesaba katmak', en: 'To take into account',
      exEs: 'Hay que tener en cuenta todos los gastos.', exTr: 'Tüm masrafları hesaba katmak gerekir.', exEn: 'We have to take all expenses into account.',
      keywords: ['tener', 'cuenta']
    },
    {
      id: 'b2_13', level: 'B2', topic: 'idioms',
      es: 'Valer la pena', tr: 'Değmek (zahmete değer)', en: 'To be worth it',
      exEs: 'Practicar cada día realmente vale la pena.', exTr: 'Her gün pratik yapmak gerçekten zahmete değer.', exEn: 'Practicing every day is really worth it.',
      keywords: ['vale', 'valer', 'pena']
    },
    {
      id: 'b2_14', level: 'B2', topic: 'idioms',
      es: 'Echar una mano', tr: 'El atmak / Yardım etmek', en: 'To lend a hand',
      exEs: '¿Me echas una mano con esta presentación?', exTr: 'Bu sunumla ilgili bana bir el atar mısın?', exEn: 'Can you lend me a hand with this presentation?',
      keywords: ['echar', 'echas', 'mano']
    },
    {
      id: 'b2_15', level: 'B2', topic: 'idioms',
      es: 'Dar en el clavo', tr: 'Tam isabet ettirmek', en: 'To hit the nail on the head',
      exEs: 'Con ese comentario diste en el clavo.', exTr: 'O yorumla tam isabet ettirdin.', exEn: 'With that comment you hit the nail on the head.',
      keywords: ['clavo', 'dar', 'diste']
    },
    {
      id: 'b2_16', level: 'B2', topic: 'idioms',
      es: 'Por si acaso', tr: 'Ne olur ne olmaz diye', en: 'Just in case',
      exEs: 'Llevo paraguas por si acaso llueve.', exTr: 'Ne olur ne olmaz diye şemsiye alıyorum.', exEn: 'I am taking an umbrella just in case it rains.',
      keywords: ['acaso']
    },
    {
      id: 'b2_17', level: 'B2', topic: 'idioms',
      es: 'A fin de cuentas / Al fin y al cabo', tr: 'Sonuçta / Nihayetinde', en: 'After all / At the end of the day',
      exEs: 'A fin de cuentas, lo importante es comunicarse.', exTr: 'Nihayetinde önemli olan iletişim kurmaktır.', exEn: 'At the end of the day, the important thing is communicating.',
      keywords: ['cuentas', 'cabo']
    },
    {
      id: 'b2_18', level: 'B2', topic: 'idioms',
      es: 'No tener ni idea', tr: 'Hiç fikri olmamak', en: 'To have no clue',
      exEs: 'Sinceramente, no tengo ni idea de qué pasó.', exTr: 'Dürüst olmak gerekirse ne olduğuna dair hiçbir fikrim yok.', exEn: 'Honestly, I have no idea what happened.',
      keywords: ['idea']
    },
    {
      id: 'b2_19', level: 'B2', topic: 'idioms',
      es: 'Hacerse cargo de / Asumir', tr: 'Sorumluluğu üstlenmek', en: 'To take charge / Assume responsibility',
      exEs: 'Asumo la responsabilidad del retraso.', exTr: 'Gecikmenin sorumluluğunu üstleniyorum.', exEn: 'I take responsibility for the delay.',
      keywords: ['cargo', 'asumir', 'asumo']
    },
    {
      id: 'b2_20', level: 'B2', topic: 'work',
      es: 'Plantear una propuesta', tr: 'Bir öneri sunmak / ortaya koymak', en: 'To put forward a proposal',
      exEs: 'Quiero plantear una alternativa más viable.', exTr: 'Daha uygulanabilir bir alternatif sunmak istiyorum.', exEn: 'I want to propose a more viable alternative.',
      keywords: ['plantear', 'propuesta']
    },
    {
      id: 'b2_21', level: 'B2', topic: 'work',
      es: 'El rendimiento / La eficacia', tr: 'Performans / Verimlilik', en: 'Performance / Efficiency',
      exEs: 'Este cambio mejoró mucho nuestro rendimiento.', exTr: 'Bu değişiklik performansımızı çok artırdı.', exEn: 'This change greatly improved our performance.',
      keywords: ['rendimiento', 'eficacia']
    },
    {
      id: 'b2_22', level: 'B2', topic: 'work',
      es: 'Aprobar / Rechazar', tr: 'Onaylamak / Reddetmek', en: 'To approve / To reject',
      exEs: 'El comité aprobó el nuevo plan anual.', exTr: 'Komite yeni yıllık planı onayladı.', exEn: 'The committee approved the new annual plan.',
      keywords: ['aprobar', 'aprobo', 'rechazar', 'rechazo']
    },
    {
      id: 'b2_23', level: 'B2', topic: 'opinions',
      es: 'Resultar sorprendente / Útil', tr: 'Şaşırtıcı / Faydalı gelmek (olmak)', en: 'To turn out surprising / useful',
      exEs: 'Me resultó muy útil hablar sin guion.', exTr: 'Metinsiz konuşmak bana çok faydalı geldi.', exEn: 'Speaking without a script turned out very useful for me.',
      keywords: ['resultar', 'resulto']
    },
    {
      id: 'b2_24', level: 'B2', topic: 'opinions',
      es: 'Agradecer / Valorar', tr: 'Minnettar olmak / Değer vermek', en: 'To appreciate / To value',
      exEs: 'Agradezco mucho tu sinceridad y apoyo.', exTr: 'Samimiyetin ve desteğin için çok teşekkür ederim.', exEn: 'I really appreciate your honesty and support.',
      keywords: ['agradecer', 'agradezco', 'valorar', 'valoro']
    },
    {
      id: 'b2_25', level: 'B2', topic: 'opinions',
      es: 'Exagerar / Minimizar', tr: 'Abartmak / Küçümsemek', en: 'To exaggerate / To downplay',
      exEs: 'No exageres, el error tiene fácil arreglo.', exTr: 'Abartma, hatanın çözümü kolay.', exEn: 'Do not exaggerate, the mistake is easy to fix.',
      keywords: ['exagerar', 'exageres', 'minimizar']
    },
    {
      id: 'b2_26', level: 'B2', topic: 'fluency',
      es: 'En cuanto a / Respecto a', tr: '... konusuna gelince / ... ile ilgili', en: 'Regarding / As for',
      exEs: 'En cuanto al presupuesto, tenemos margen.', exTr: 'Bütçeye gelince, hareket alanımız var.', exEn: 'As for the budget, we have room.',
      keywords: ['cuanto', 'respecto']
    },
    {
      id: 'b2_27', level: 'B2', topic: 'fluency',
      es: 'Lo que pasa es que...', tr: 'Mesele şu ki... (olan şu ki)', en: 'The thing is that...',
      exEs: 'Lo que pasa es que nadie nos avisó a tiempo.', exTr: 'Mesele şu ki kimse bizi zamanında uyarmadı.', exEn: 'The thing is that nobody warned us in time.',
      keywords: ['pasa']
    },
    {
      id: 'b2_28', level: 'B2', topic: 'fluency',
      es: 'A medida que', tr: '...-dıkça (zamanla paralel)', en: 'As / Progressively as',
      exEs: 'A medida que hablas, ganas confianza.', exTr: 'Konuştukça özgüven kazanırsın.', exEn: 'As you speak, you gain confidence.',
      keywords: ['medida']
    },
    {
      id: 'b2_29', level: 'B2', topic: 'fluency',
      es: 'Aun así / De todos modos', tr: 'Yine de / Buna rağmen', en: 'Even so / Still',
      exEs: 'Fue complicado; aun así, mantuvimos la calma.', exTr: 'Zordu; yine de sakinliğimizi koruduk.', exEn: 'It was complicated; even so, we kept calm.',
      keywords: ['aun', 'asi']
    },
    {
      id: 'b2_30', level: 'B2', topic: 'idioms',
      es: 'Ponerse en el lugar de', tr: 'Kendini birinin yerine koymak', en: 'To put oneself in someone’s shoes',
      exEs: 'Intenta ponerte en mi lugar por un segundo.', exTr: 'Bir saniyeliğine kendini benim yerime koymaya çalış.', exEn: 'Try to put yourself in my shoes for a second.',
      keywords: ['ponerte', 'lugar']
    },
    {
      id: 'b2_31', level: 'B2', topic: 'idioms',
      es: 'Tomar una decisión', tr: 'Karar vermek', en: 'To make a decision',
      exEs: 'Todavía no hemos tomado una decisión definitiva.', exTr: 'Henüz kesin bir karar vermedik.', exEn: 'We still have not made a final decision.',
      keywords: ['tomar', 'decision']
    },
    {
      id: 'b2_32', level: 'B2', topic: 'idioms',
      es: 'Meter la pata', tr: 'Pot kırmak / Çam devirmek', en: 'To put one’s foot in it / Mess up',
      exEs: 'Metí la pata al mencionar ese tema.', exTr: 'O konudan bahsederek pot kırdım.', exEn: 'I put my foot in it by mentioning that topic.',
      keywords: ['meter', 'meti', 'pata']
    },
    {
      id: 'b2_33', level: 'B2', topic: 'idioms',
      es: 'Hacerse un lío', tr: 'Kafası karışmak / İşleri karıştırmak', en: 'To get confused / Mixed up',
      exEs: 'Al principio me hacía un lío con los tiempos verbales.', exTr: 'Başlangıçta fiil zamanlarında kafam çok karışıyordu.', exEn: 'At first I used to get mixed up with verb tenses.',
      keywords: ['lio', 'hacia']
    },
    {
      id: 'b2_34', level: 'B2', topic: 'idioms',
      es: 'Ir al grano', tr: 'Sadede gelmek / Doğrudan konuya girmek', en: 'To get to the point',
      exEs: 'Tenemos poco tiempo, vamos al grano.', exTr: 'Az zamanımız var, sadede gelelim.', exEn: 'We have little time, let us get to the point.',
      keywords: ['grano']
    },
    {
      id: 'b2_35', level: 'B2', topic: 'idioms',
      es: 'Costar un ojo de la cara', tr: 'Çok pahalıya patlamak', en: 'To cost an arm and a leg',
      exEs: 'Vivir en el centro cuesta un ojo de la cara.', exTr: 'Merkezde yaşamak çok pahalıya patlıyor.', exEn: 'Living downtown costs an arm and a leg.',
      keywords: ['ojo', 'cara']
    },
    {
      id: 'b2_36', level: 'B2', topic: 'work',
      es: 'El entorno laboral / La conciliación', tr: 'İş ortamı / İş-yaşam dengesi', en: 'Work environment / Work-life balance',
      exEs: 'Valoro mucho la conciliación en mi trabajo.', exTr: 'İşimde iş-yaşam dengesine çok değer veriyorum.', exEn: 'I really value work-life balance in my job.',
      keywords: ['entorno', 'conciliacion']
    },
    {
      id: 'b2_37', level: 'B2', topic: 'opinions',
      es: 'Desmentir / Confirmar', tr: 'Yalanlamak / Doğrulamak', en: 'To deny / To confirm',
      exEs: 'La empresa desmintió los rumores rápidamente.', exTr: 'Şirket söylentileri hızla yalanladı.', exEn: 'The company quickly denied the rumors.',
      keywords: ['desmentir', 'desmintio', 'confirmar']
    },
    {
      id: 'b2_38', level: 'B2', topic: 'opinions',
      es: 'Aprovechar la oportunidad', tr: 'Fırsatı değerlendirmek', en: 'To seize the opportunity',
      exEs: 'Quiero aprovechar esta oportunidad para mejorar.', exTr: 'Gelişmek için bu fırsatı değerlendirmek istiyorum.', exEn: 'I want to seize this opportunity to improve.',
      keywords: ['aprovechar', 'oportunidad']
    },
    {
      id: 'b2_39', level: 'B2', topic: 'fluency',
      es: 'Tanto... como...', tr: 'Hem ... hem de ...', en: 'Both ... and ...',
      exEs: 'Tanto el tono como las palabras son importantes.', exTr: 'Hem ses tonu hem de kelimeler önemli.', exEn: 'Both the tone and the words are important.',
      keywords: ['tanto', 'como']
    },
    {
      id: 'b2_40', level: 'B2', topic: 'fluency',
      es: 'Me suena / Me llama la atención', tr: 'Tanıdık geliyor / Dikkatimi çekiyor', en: 'It rings a bell / Catches my attention',
      exEs: 'Me llama la atención lo rápido que aprendiste.', exTr: 'Ne kadar hızlı öğrendiğin dikkatimi çekiyor.', exEn: 'It strikes me how quickly you learned.',
      keywords: ['suena', 'llama', 'atencion']
    }
  ];

  // 20 Single-Turn Speaking Scenes (A0 -> B2)
  const SCENES = [
    { level: 'A0', titleTr: 'A0: İlk Tanışma & İtiraz', titleEn: 'A0: First Meeting & Refusal', directiveTr: '"Affedersin, şimdi seninle konuşmak istemiyorum. Neden? Çünkü hayır." de.', directiveEn: 'Say: "Excuse me, I do not want to talk to you now. Why? Because no."', target: 'Perdón, no quiero hablar contigo ahora. ¿Por qué? Porque no.', keywords: ['perdón', 'no', 'quiero', 'hablar', 'ahora'] },
    { level: 'A0', titleTr: 'A0: Kendini Tanıtma', titleEn: 'A0: Introducing Yourself', directiveTr: '"Merhaba, günaydın. Ben Deniz, çok memnun oldum. Biraz İspanyolca konuşuyorum." de.', directiveEn: 'Say: "Hello, good morning. I am Deniz, nice to meet you. I speak a little Spanish."', target: 'Hola, buenos días. Soy Deniz, mucho gusto. Hablo un poco de español.', keywords: ['hola', 'soy', 'gusto', 'hablo', 'español'] },
    { level: 'A0', titleTr: 'A0: Yavaş Konuşma Ricası', titleEn: 'A0: Asking to Slow Down', directiveTr: '"Affedersin, anlamıyorum. Daha yavaş lütfen, tekrar edebilir misin?" de.', directiveEn: 'Say: "Excuse me, I do not understand. More slowly please, can you repeat?"', target: 'Perdón, no entiendo. Más despacio por favor, ¿puedes repetir?', keywords: ['perdón', 'entiendo', 'despacio', 'repetir'] },
    { level: 'A0', titleTr: 'A0: Kafede Hızlı Sipariş', titleEn: 'A0: Quick Café Order', directiveTr: '"Sütlü ve şekersiz büyük bir kahve lütfen. Teşekkürler!" de.', directiveEn: 'Say: "A large coffee with milk and without sugar, please. Thank you!"', target: 'Un café grande con leche y sin azúcar, por favor. Gracias.', keywords: ['café', 'leche', 'azúcar', 'favor', 'gracias'] },

    { level: 'A1', titleTr: 'A1: Restoranda Soğuk Kahve', titleEn: 'A1: Cold Coffee at Restaurant', directiveTr: '"Garson, bu kahve soğuk! Bugün bahşiş vermiyorum, hesabı istiyorum." de.', directiveEn: 'Say: "Waiter, this coffee is cold! I am not tipping today; I want the bill."', target: 'Camarero, este café está frío. Hoy no doy propina, quiero la cuenta.', keywords: ['camarero', 'café', 'frío', 'propina', 'cuenta'] },
    { level: 'A1', titleTr: 'A1: Market & Ödeme', titleEn: 'A1: Market & Payment', directiveTr: '"Affedersin, bu ne kadar? Nakitim yok, kartla ödeyebilir miyim?" de.', directiveEn: 'Say: "Excuse me, how much is this? I have no cash, can I pay by card?"', target: 'Disculpa, ¿cuánto cuesta esto? No tengo efectivo, ¿puedo pagar con tarjeta?', keywords: ['cuánto', 'cuesta', 'efectivo', 'pagar', 'tarjeta'] },
    { level: 'A1', titleTr: 'A1: Metroya Yol Tarifi', titleEn: 'A1: Directions to Metro', directiveTr: '"Affedersin, metro yakın mı? Dümdüz git, sonra sola dön." de.', directiveEn: 'Say: "Excuse me, is the metro nearby? Go straight ahead, then turn left."', target: 'Disculpa, ¿el metro está cerca? Sigue todo recto y gira a la izquierda.', keywords: ['metro', 'cerca', 'recto', 'izquierda'] },
    { level: 'A1', titleTr: 'A1: Günlük Rutin', titleEn: 'A1: Daily Routine', directiveTr: '"Sabah yedide kalkıyorum, akşam sekizde arkadaşlarla yemek yiyorum." de.', directiveEn: 'Say: "I get up at seven in the morning, and eat with friends at eight at night."', target: 'Me levanto a las siete de la mañana y como con amigos a las ocho de la noche.', keywords: ['levanto', 'siete', 'amigos', 'ocho'] },

    { level: 'A2', titleTr: 'A2: Bütçe & Eve Dönüş', titleEn: 'A2: Budget & Going Home', directiveTr: '"Neden tüm parayı harcıyorsun? Param yok, eve gidiyorum." de.', directiveEn: 'Say: "Why are you spending all the money? I have no money; I am going home."', target: '¿Por qué gastas todo el dinero? No tengo dinero, voy a casa.', keywords: ['por qué', 'gastas', 'dinero', 'tengo', 'voy', 'casa'] },
    { level: 'A2', titleTr: 'A2: Dün Ne Yaptın?', titleEn: 'A2: What Did You Do Yesterday?', directiveTr: '"Dün merkeze gittim, film izledim ve çok iyi vakit geçirdim." de.', directiveEn: 'Say: "Yesterday I went downtown, watched a movie, and had a great time."', target: 'Ayer fui al centro, vi una película y lo pasé muy bien.', keywords: ['ayer', 'fui', 'película', 'pasé', 'bien'] },
    { level: 'A2', titleTr: 'A2: Eczanede Baş Ağrısı', titleEn: 'A2: Headache at Pharmacy', directiveTr: '"Merhaba, başım ağrıyor ve ateşim var. Reçetesiz bir şey alabilir miyim?" de.', directiveEn: 'Say: "Hello, my head hurts and I have a fever. Can I get something without prescription?"', target: 'Hola, me duele la cabeza y tengo fiebre. ¿Puedo comprar algo sin receta?', keywords: ['duele', 'cabeza', 'fiebre', 'receta'] },
    { level: 'A2', titleTr: 'A2: Yarınki Plan', titleEn: 'A2: Plan for Tomorrow', directiveTr: '"Yarın saat onda Marta ile buluşacağım, sonra müzeye gideceğiz." de.', directiveEn: 'Say: "Tomorrow at ten I will meet Marta, then we are going to go to the museum."', target: 'Mañana voy a quedar con Marta a las diez y luego vamos al museo.', keywords: ['mañana', 'voy', 'quedar', 'luego', 'museo'] },

    { level: 'B1', titleTr: 'B1: İş & Bütçe Hesaplaşması', titleEn: 'B1: Work & Budget Reckoning', directiveTr: '"Tüm bütçeyi harcadın; birikimimiz yok, sadece borç var!" de.', directiveEn: 'Say: "You spent the whole budget; we have no savings, only debt!"', target: 'Gastaste todo el presupuesto; no tenemos ahorros, solo deudas.', keywords: ['presupuesto', 'tenemos', 'ahorros', 'deudas'] },
    { level: 'B1', titleTr: 'B1: Toplantı Erteleme', titleEn: 'B1: Postponing a Meeting', directiveTr: '"Endişelenme, randevuyu cuma gününe ertelememiz gerekiyor. Ben organize etmeyi üstleniyorum." de.', directiveEn: 'Say: "Do not worry, we need to postpone the appointment until Friday. I will organize it."', target: 'No te preocupes, tenemos que aplazar la cita hasta el viernes. Yo me encargo de organizarla.', keywords: ['preocupes', 'aplazar', 'cita', 'viernes', 'encargo'] },
    { level: 'B1', titleTr: 'B1: Fikir Paylaşımı', titleEn: 'B1: Sharing an Opinion', directiveTr: '"Benim açımdan sana tamamen katılıyorum. Bence hemen başlamalıyız." de.', directiveEn: 'Say: "From my point of view, I totally agree with you. I think we should start right away."', target: 'Desde mi punto de vista, estoy totalmente de acuerdo contigo. Creo que deberíamos empezar ya.', keywords: ['punto', 'vista', 'acuerdo', 'creo', 'empezar'] },
    { level: 'B1', titleTr: 'B1: Öğrenme Süreci', titleEn: 'B1: Learning Progress', directiveTr: '"Üç aydır İspanyolca çalışıyorum ve hata yapsam da pratik yapmaya devam ediyorum." de.', directiveEn: 'Say: "I have been studying Spanish for three months and keep practicing even if I make mistakes."', target: 'Llevo tres meses estudiando español y sigo practicando aunque cometa errores.', keywords: ['llevo', 'estudiando', 'sigo', 'practicando', 'aunque'] },

    { level: 'B2', titleTr: 'B2: İroni Kapanışı', titleEn: 'B2: Ironic Finale', directiveTr: '"Aslında senin hatandı; buna rağmen sana güveniyorum ama beni kandırma." de.', directiveEn: 'Say: "Actually, it was your fault; nevertheless, I trust you, but do not deceive me."', target: 'En realidad, fue culpa tuya; sin embargo, confío en ti, pero no me engañes.', keywords: ['realidad', 'sin embargo', 'confío', 'engañes'] },
    { level: 'B2', titleTr: 'B2: Bütçe & Masraf Müzakeresi', titleEn: 'B2: Budget & Cost Negotiation', directiveTr: '"Tüm masrafları hesaba katmak lazım; dolayısıyla daha uygulanabilir bir öneri sunuyorum." de.', directiveEn: 'Say: "We must take all expenses into account; therefore, I propose a more viable option."', target: 'Hay que tener en cuenta todos los gastos; por lo tanto, planteo una propuesta más viable.', keywords: ['cuenta', 'gastos', 'tanto', 'planteo', 'propuesta'] },
    { level: 'B2', titleTr: 'B2: Doğrudan Konuya Girme', titleEn: 'B2: Getting to the Point', directiveTr: '"Mesele şu ki zamanımız az, sadede gelelim ve bugün kesin bir karar verelim." de.', directiveEn: 'Say: "The thing is we have little time, let us get to the point and make a final decision today."', target: 'Lo que pasa es que tenemos poco tiempo, vamos al grano y tomemos una decisión hoy.', keywords: ['pasa', 'tiempo', 'grano', 'decisión'] },
    { level: 'B2', titleTr: 'B2: Koşul & Varsayım', titleEn: 'B2: Hypothetical Condition', directiveTr: '"Zamanım olsaydı deniz kenarında yaşardım; her halükârda şu an pratik yapmaya değer." de.', directiveEn: 'Say: "If I had time I would live by the sea; anyway, practicing right now is worth it."', target: 'Si tuviera tiempo viviría cerca del mar; de todas formas, practicar ahora vale la pena.', keywords: ['tuviera', 'viviría', 'mar', 'vale', 'pena'] },
    { level: 'B1', titleTr: 'B1: Daire Gösterimi', titleEn: 'B1: Apartment Viewing', directiveTr: '"Bu daireyi kiralamak istiyorum. Depozit ve aidat ne kadar?" de.', directiveEn: 'Say: "I want to rent this apartment. How much are the deposit and maintenance fee?"', target: 'Quiero alquilar este piso. ¿Cuánto son la fianza y la comunidad?', keywords: ['alquilar', 'piso', 'fianza', 'comunidad'] },
    { level: 'B1', titleTr: 'B1: İş Görüşmesi', titleEn: 'B1: Job Interview', directiveTr: '"Deneyimin neler ve neden bu pozisyonu istiyorsun?" de.', directiveEn: 'Say: "What is your experience and why do you want this position?"', target: 'Tengo dos años de experiencia y quiero crecer profesionalmente en esta empresa.', keywords: ['experiencia', 'crecer', 'empresa', 'profesionalmente'] },
    { level: 'B2', titleTr: 'B2: Doktor Randevusu', titleEn: 'B2: Doctor Appointment', directiveTr: '"Son birkaç gündür ağrım var ve çok yorgunum. Ne yapmalıyım?" de.', directiveEn: 'Say: "I have had pain for a few days and I am very tired. What should I do?"', target: 'Hace varios días que tengo dolor y estoy muy cansado. ¿Qué debo hacer?', keywords: ['dolor', 'cansado', 'varios', 'días', 'debo'] },
    { level: 'B2', titleTr: 'B2: Otel Şikayeti', titleEn: 'B2: Hotel Complaint', directiveTr: '"Odam temizlenmemiş ve duştan su sızıyor. Yöneticiyle konuşmak istiyorum." de.', directiveEn: 'Say: "My room has not been cleaned and the shower is leaking. I want to speak to the manager."', target: 'Mi habitación no se ha limpiado y la ducha gotea. Quiero hablar con el gerente.', keywords: ['habitación', 'limpiado', 'ducha', 'gerente'] }
  ];

  // Multi-Turn Interactive Roleplay Dialogues (16 scenarios across A0-B2)
  const ROLEPLAYS = [
    {
      id: 'rp_a0_cafe', level: 'A0',
      titleTr: 'Kafede İlk Sipariş', titleEn: 'First Café Order',
      contextTr: 'Madrid’de bir kafedesin. Garson seninle konuşuyor.',
      contextEn: 'You are at a café in Madrid. The waiter greets you.',
      partnerName: 'Camarero',
      turns: [
        {
          partnerEs: '¡Hola! Buenos días. ¿Qué desea tomar?',
          partnerTr: 'Merhaba! Günaydın. Ne içmek istersiniz?',
          partnerEn: 'Hello! Good morning. What would you like to have?',
          promptTr: 'Sütlü ve şekersiz bir kahve + bir su iste (kibar ol).',
          promptEn: 'Order a coffee with milk, without sugar, and a water politely.',
          targetEs: 'Buenos días. Quiero un café con leche sin azúcar y agua, por favor.',
          keywords: ['café', 'leche', 'agua', 'favor']
        },
        {
          partnerEs: 'Claro, ¿el café lo quiere grande o pequeño?',
          partnerTr: 'Tabii, kahveyi büyük mü küçük mü istersiniz?',
          partnerEn: 'Sure, do you want the coffee large or small?',
          promptTr: '"Büyük lütfen, küçük değil" de.',
          promptEn: 'Say "Large please, not small".',
          targetEs: 'Grande por favor, no pequeño.',
          keywords: ['grande', 'favor']
        },
        {
          partnerEs: 'Perfecto. Son cinco euros con cincuenta. ¿Efectivo o tarjeta?',
          partnerTr: 'Harika. Beş buçuk euro. Nakit mi kart mı?',
          partnerEn: 'Perfect. That is 5.50 euros. Cash or card?',
          promptTr: '"Kartla, teşekkürler" de.',
          promptEn: 'Say "With card, thank you".',
          targetEs: 'Con tarjeta, muchas gracias.',
          keywords: ['tarjeta', 'gracias']
        }
      ]
    },
    {
      id: 'rp_a0_meet', level: 'A0',
      titleTr: 'Yeni Biriyle Tanışma', titleEn: 'Meeting Someone New',
      contextTr: 'Bir İspanyolca buluşmasında Lucía ile tanışıyorsun.',
      contextEn: 'You meet Lucía at a language exchange meetup.',
      partnerName: 'Lucía',
      turns: [
        {
          partnerEs: '¡Hola! Soy Lucía. ¿Cómo te llamas tú?',
          partnerTr: 'Merhaba! Ben Lucía. Senin adın ne?',
          partnerEn: 'Hi! I am Lucía. What is your name?',
          promptTr: 'Adını söyle ve memnun olduğunu belirt.',
          promptEn: 'Say your name and that it is nice to meet her.',
          targetEs: 'Hola, me llamo Deniz. Mucho gusto.',
          keywords: ['hola', 'llamo', 'gusto']
        },
        {
          partnerEs: 'Encantada. ¿De dónde eres? ¿Hablas mucho español?',
          partnerTr: 'Memnun oldum. Nerelisin? Çok İspanyolca konuşuyor musun?',
          partnerEn: 'Nice to meet you. Where are you from? Do you speak much Spanish?',
          promptTr: 'Nereli olduğunu ("Soy de...") söyle ve biraz İspanyolca konuştuğunu ekle.',
          promptEn: 'Say where you are from ("Soy de...") and add you speak a little Spanish.',
          targetEs: 'Soy de Turquía. Hablo un poco de español, pero quiero aprender.',
          keywords: ['soy', 'hablo', 'poco', 'español']
        },
        {
          partnerEs: '¡Qué bien! Si hablo rápido me avisas, ¿vale?',
          partnerTr: 'Ne güzel! Hızlı konuşursam bana söylersin, tamam mı?',
          partnerEn: 'How nice! Let me know if I speak fast, okay?',
          promptTr: '"Tamam! Daha yavaş lütfen, teşekkürler" de.',
          promptEn: 'Say "Okay! More slowly please, thank you".',
          targetEs: 'Vale, más despacio por favor. Gracias.',
          keywords: ['vale', 'despacio', 'gracias']
        }
      ]
    },
    {
      id: 'rp_a1_directions', level: 'A1',
      titleTr: 'Sokakta Yol Sorma', titleEn: 'Asking Directions',
      contextTr: 'Merkez istasyona gitmeye çalışıyorsun ve bir yerliye soruyorsun.',
      contextEn: 'You are trying to find the main train station.',
      partnerName: 'Carlos',
      turns: [
        {
          partnerEs: 'Buenos días, ¿necesitas ayuda?',
          partnerTr: 'Günaydın, yardıma ihtiyacın var mı?',
          partnerEn: 'Good morning, do you need help?',
          promptTr: 'Evet de, istasyonun yakın olup olmadığını sor.',
          promptEn: 'Say yes and ask if the station is nearby.',
          targetEs: 'Sí, disculpa, ¿la estación está cerca de aquí?',
          keywords: ['estación', 'cerca', 'aquí']
        },
        {
          partnerEs: 'Sí, está a cinco minutos. Sigue todo recto y gira a la derecha en la plaza.',
          partnerTr: 'Evet, beş dakika. Dümdüz devam et ve meydanda sağa dön.',
          partnerEn: 'Yes, it is five minutes away. Go straight and turn right at the square.',
          promptTr: 'Emin olmak için tekrar sor: "Önce dümdüz, sonra sağa mı?"',
          promptEn: 'Confirm by asking: "First straight ahead, then right?"',
          targetEs: '¿Primero todo recto y después a la derecha?',
          keywords: ['recto', 'derecha']
        },
        {
          partnerEs: '¡Exacto! No tiene pérdida. ¡Buen viaje!',
          partnerTr: 'Aynen öyle! Kaybolmazsın. İyi yolculuklar!',
          partnerEn: 'Exactly! You cannot miss it. Have a nice trip!',
          promptTr: 'Teşekkür et ve hoşça kal de.',
          promptEn: 'Say thank you and see you later.',
          targetEs: 'Muchas gracias, hasta luego.',
          keywords: ['gracias', 'luego']
        }
      ]
    },
    {
      id: 'rp_a1_restaurant', level: 'A1',
      titleTr: 'Restoranda Soğuk Kahve Sorunu', titleEn: 'Cold Coffee at Restaurant',
      contextTr: 'Garson soğuk bir kahve getirdi ve akşam yemeği hesabını soruyorsun.',
      contextEn: 'The waiter brought cold coffee and you want to fix it and pay.',
      partnerName: 'Camarera',
      turns: [
        {
          partnerEs: 'Aquí tiene su café y su tostada. ¿Todo bien?',
          partnerTr: 'Buyurun kahveniz ve tostunuz. Her şey yolunda mı?',
          partnerEn: 'Here is your coffee and toast. Everything good?',
          promptTr: '"Affedersin, bu kahve soğuk. Sıcak kahve istiyorum" de.',
          promptEn: 'Say "Excuse me, this coffee is cold. I want hot coffee."',
          targetEs: 'Perdón, este café está frío. Quiero un café caliente, por favor.',
          keywords: ['perdón', 'café', 'frío', 'caliente']
        },
        {
          partnerEs: '¡Lo siento muchísimo! Ahora mismo le traigo uno caliente.',
          partnerTr: 'Çok özür dilerim! Hemen sıcak bir tane getiriyorum.',
          partnerEn: 'I am so sorry! I will bring you a hot one right away.',
          promptTr: 'Teşekkür et ve şimdi çok lezzetli olduğunu + hesabı istediğini söyle.',
          promptEn: 'Thank her, say it is delicious now and ask for the bill.',
          targetEs: 'Gracias, ahora está muy rico. La cuenta por favor.',
          keywords: ['gracias', 'rico', 'cuenta']
        }
      ]
    },
    {
      id: 'rp_a2_weekend', level: 'A2',
      titleTr: 'Hafta Sonu Sohbeti (Geçmiş & Gelecek)', titleEn: 'Weekend Chat (Past & Future)',
      contextTr: 'Arkadaşın Sofía pazartesi sabahı hafta sonunu soruyor.',
      contextEn: 'Your friend Sofía asks about your weekend on Monday morning.',
      partnerName: 'Sofía',
      turns: [
        {
          partnerEs: '¡Buenos días! ¿Qué hiciste el fin de semana?',
          partnerTr: 'Günaydın! Hafta sonu ne yaptın?',
          partnerEn: 'Good morning! What did you do over the weekend?',
          promptTr: '"Cumartesi arkadaşlarla dışarı çıktım ve film izledim. Çok eğlendim!" de.',
          promptEn: 'Say "On Saturday I went out with friends and watched a movie. I had a great time!"',
          targetEs: 'El sábado salí con amigos y vi una película. Lo pasé muy bien.',
          keywords: ['salí', 'amigos', 'película', 'pasé', 'bien']
        },
        {
          partnerEs: '¡Qué guay! ¿Y qué vas a hacer este próximo viernes?',
          partnerTr: 'Ne harika! Peki bu gelecek cuma ne yapacaksın?',
          partnerEn: 'How cool! And what are you going to do this coming Friday?',
          promptTr: '"Hava sıcaksa sahile gideceğim ama çalışmam gerekiyor" de.',
          promptEn: 'Say "If it is warm I am going to go to the beach, or say what you have to do."',
          targetEs: 'Voy a descansar en casa porque tengo que trabajar mucho esta semana.',
          keywords: ['voy', 'tengo', 'trabajar']
        }
      ]
    },
    {
      id: 'rp_a2_pharmacy', level: 'A2',
      titleTr: 'Eczanede İlaç Alma', titleEn: 'At the Pharmacy',
      contextTr: 'Kendini iyi hissetmiyorsun ve eczacıyla konuşuyorsun.',
      contextEn: 'You do not feel well and speak with the pharmacist.',
      partnerName: 'Farmacéutico',
      turns: [
        {
          partnerEs: 'Hola, buenas tardes. ¿Qué le pasa?',
          partnerTr: 'Merhaba, iyi günler. Neyiniz var?',
          partnerEn: 'Hello, good afternoon. What is wrong?',
          promptTr: '"Dünden beri başım ağrıyor ve biraz ateşim var" de.',
          promptEn: 'Say "Since yesterday my head hurts and I have a bit of a fever."',
          targetEs: 'Desde ayer me duele la cabeza y tengo un poco de fiebre.',
          keywords: ['duele', 'cabeza', 'fiebre']
        },
        {
          partnerEs: 'Tome estas pastillas cada ocho horas después de comer. ¿Tiene alguna alergia?',
          partnerTr: 'Yemekten sonra her sekiz saatte bir bu hapları alın. Herhangi bir alerjiniz var mı?',
          partnerEn: 'Take these pills every 8 hours after eating. Do you have any allergies?',
          promptTr: '"Hayır, alerjim yok. Reçete gerekiyor mu?" diye sor.',
          promptEn: 'Say "No, I have no allergies. Do I need a prescription?"',
          targetEs: 'No, no tengo alergias. ¿Hace falta receta?',
          keywords: ['no', 'alergias', 'receta']
        }
      ]
    },
    {
      id: 'rp_b1_meeting', level: 'B1',
      titleTr: 'İş Toplantısı & Bütçe', titleEn: 'Work Meeting & Budget',
      contextTr: 'İş arkadaşın Javier proje bütçesini tartışıyor.',
      contextEn: 'Your colleague Javier is discussing the project budget.',
      partnerName: 'Javier',
      turns: [
        {
          partnerEs: 'Mira, creo que gastamos demasiado presupuesto este mes. ¿Qué opinas?',
          partnerTr: 'Bak, bence bu ay bütçeden çok fazla harcadık. Sen ne düşünüyorsun?',
          partnerEn: 'Look, I think we spent too much budget this month. What do you think?',
          promptTr: 'Katıldığını söyle ve son teslim tarihinin cuma olduğunu hatırlat.',
          promptEn: 'Say you agree and remind him the deadline is Friday.',
          targetEs: 'Estoy de acuerdo contigo. Además, el plazo termina el viernes.',
          keywords: ['acuerdo', 'plazo', 'viernes']
        },
        {
          partnerEs: 'Tienes razón. ¿Crees que debemos aplazar la reunión con el cliente?',
          partnerTr: 'Haklısın. Müşteriyle toplantıyı ertelememiz gerektiğini düşünüyor musun?',
          partnerEn: 'You are right. Do you think we should postpone the client meeting?',
          promptTr: '"Hayır, ben organize etmeyi üstleniyorum; endişelenme, çözeceğiz" de.',
          promptEn: 'Say "No, I will take care of organizing it; do not worry, we will solve it."',
          targetEs: 'No te preocupes, yo me encargo de organizarla y vamos a solucionarlo.',
          keywords: ['preocupes', 'encargo', 'solucionar']
        }
      ]
    },
    {
      id: 'rp_b2_negotiation', level: 'B2',
      titleTr: 'B2 Müzakere & Anlaşma', titleEn: 'B2 Negotiation & Agreement',
      contextTr: 'Bir proje gecikmesi üzerine yöneticin Elena ile konuşuyorsun.',
      contextEn: 'You are negotiating a project delay with your manager Elena.',
      partnerName: 'Elena',
      turns: [
        {
          partnerEs: 'El cliente está molesto por el retraso. ¿Cómo planteas solucionarlo?',
          partnerTr: 'Müşteri gecikmeden rahatsız. Bunu nasıl çözmeyi öneriyorsun?',
          partnerEn: 'The client is upset about the delay. How do you propose solving it?',
          promptTr: '"Mesele şu ki tüm masrafları hesaba katmalıyız; ancak sorumluluğu üstleniyorum" de.',
          promptEn: 'Say "The thing is we must take all costs into account; however, I take responsibility."',
          targetEs: 'Lo que pasa es que hay que tener en cuenta los gastos; sin embargo, asumo la responsabilidad.',
          keywords: ['pasa', 'cuenta', 'embargo', 'asumo']
        },
        {
          partnerEs: 'Agradezco tu franqueza. Vamos al grano: ¿qué fecha propones?',
          partnerTr: 'Açık sözlülüğüne teşekkür ederim. Sadede gelelim: hangi tarihi öneriyorsun?',
          partnerEn: 'I appreciate your honesty. Let us get to the point: what date do you propose?',
          promptTr: '"Şüphe kalmasın diye bugün yeni bir öneri sunuyorum; eminim değecektir" de.',
          promptEn: 'Say "So there are no doubts, I am proposing a new plan today; it is worth it."',
          targetEs: 'Para que no haya dudas, planteo una nueva propuesta hoy; vale la pena.',
          keywords: ['dudas', 'planteo', 'propuesta', 'pena']
        }
      ]
    },
    {
      id: 'rp_b1_apartment', level: 'B1',
      titleTr: 'B1: Daire Kiralama Görüşmesi', titleEn: 'B1: Apartment Viewing',
      contextTr: 'Emlakçıyla bir daireyi görüntülüyorsun ve koşulları soruyorsun.',
      contextEn: 'You are viewing an apartment with the agent and asking about the terms.',
      partnerName: 'Inmobiliaria',
      turns: [
        {
          partnerEs: 'Buenos días. Este piso tiene dos habitaciones y un balcón. ¿Le interesa?',
          partnerTr: 'Günaydın. Bu daire iki odalı ve bir balkonlu. İlginiz var mı?',
          partnerEn: 'Good morning. This flat has two bedrooms and a balcony. Are you interested?',
          promptTr: '"Evet, ilgileniyorum. Aylık kira ne kadar?" de.',
          promptEn: 'Say "Yes, I am interested. How much is the monthly rent?"',
          targetEs: 'Sí, me interesa. ¿Cuánto es el alquiler mensual?',
          keywords: ['interesa', 'alquiler', 'mensual']
        },
        {
          partnerEs: 'Setecientos cincuenta euros al mes, más los gastos de comunidad.',
          partnerTr: 'Aylık yedi yüz elli avro, aidat hariç.',
          partnerEn: 'Seven hundred fifty euros a month, plus community fees.',
          promptTr: '"Depozit olarak kaç aylık kira istersiniz?" sor.',
          promptEn: 'Ask "How many months of rent do you want as a deposit?"',
          targetEs: '¿Cuántas mensualidades de fianza pide?',
          keywords: ['mensualidades', 'fianza', 'pide']
        },
        {
          partnerEs: 'Dos meses de fianza. ¿Le gustaría verlo mañana a las seis?',
          partnerTr: 'İki aylık depozit. Yarın altıya görmek ister misin?',
          partnerEn: 'Two months deposit. Would you like to see it tomorrow at six?',
          promptTr: '"Mümkün değil, çarşamba akşamı olabilir mi?" de.',
          promptEn: 'Say "Not possible; could it be Wednesday evening?"',
          targetEs: 'No me viene bien. ¿Podría ser el miércoles por la tarde?',
          keywords: ['viene', 'podría', 'miércoles', 'tarde']
        }
      ]
    },
    {
      id: 'rp_b1_interview', level: 'B1',
      titleTr: 'B1: İş Görüşmesi', titleEn: 'B1: Job Interview',
      contextTr: 'İş mülakatında personel sorumlusu seninle geçmişin hakkında konuşuyor.',
      contextEn: 'In a job interview, the HR officer talks with you about your background.',
      partnerName: 'Responsable de RRHH',
      turns: [
        {
          partnerEs: 'Hábleme de su experiencia previa en atención al cliente.',
          partnerTr: 'Müşteri hizmetlerindeki geçmiş deneyiminizden bahsedin.',
          partnerEn: 'Tell me about your previous experience in customer service.',
          promptTr: '"İki yıl bir kafede çalıştım ve müşterilere yardımcı oldum." de.',
          promptEn: 'Say "I worked in a café for two years and helped customers."',
          targetEs: 'Trabajé dos años en una cafetería y ayudaba a los clientes.',
          keywords: ['trabajé', 'dos años', 'cafetería', 'clientes']
        },
        {
          partnerEs: '¿Por qué quiere trabajar en nuestra empresa?',
          partnerTr: 'Neden şirketimizde çalışmak istiyorsun?',
          partnerEn: 'Why do you want to work at our company?',
          promptTr: '"Çünkü buralarda iyi bir ekiple gelişmek istiyorum." de.',
          promptEn: 'Say "Because I want to grow with a good team here."',
          targetEs: 'Porque quiero crecer con un buen equipo aquí.',
          keywords: ['quiero', 'crecer', 'equipo', 'aquí']
        }
      ]
    },
    {
      id: 'rp_b2_doctor', level: 'B2',
      titleTr: 'B2: Doktor Randevusu', titleEn: 'B2: Doctor Appointment',
      contextTr: 'Aile hekiminle belirtilerini anlatıyorsun.',
      contextEn: 'You are describing your symptoms to the general practitioner.',
      partnerName: 'Médico',
      turns: [
        {
          partnerEs: 'Buenos días. ¿Qué le trae por aquí hoy?',
          partnerTr: 'Günaydın. Neden bugün geldiniz?',
          partnerEn: 'Good morning. What brings you here today?',
          promptTr: '"Son bir haftadır göğsümde ağrım var ve nefes almak zor." de.',
          promptEn: 'Say "For a week I have had chest pain and breathing is difficult."',
          targetEs: 'Desde hace una semana tengo dolor en el pecho y me cuesta respirar.',
          keywords: ['semana', 'dolor', 'pecho', 'cuesta', 'respirar']
        },
        {
          partnerEs: '¿Toma algún medicamento o tiene alguna alergia conocida?',
          partnerTr: 'Bir ilaç mı kullanıyorsun veya bilinen bir alerjin var mı?',
          partnerEn: 'Do you take any medication or have any known allergies?',
          promptTr: '"Hayır, alerjim yok ama antibiyotik kullanıyordum." de.',
          promptEn: 'Say "No allergies, but I was taking antibiotics."',
          targetEs: 'No tengo alergias, pero estaba tomando antibióticos.',
          keywords: ['alergias', 'tomando', 'antibióticos']
        }
      ]
    },
    {
      id: 'rp_b2_hotel', level: 'B2',
      titleTr: 'B2: Otel Şikayeti', titleEn: 'B2: Hotel Complaint',
      contextTr: 'Resepsiyonda odanın temizliğini ve ısınma sorununu bildiriyorsun.',
      contextEn: 'At reception you report a room cleaning and heating problem.',
      partnerName: 'Recepcionista',
      turns: [
        {
          partnerEs: 'Buenas tardes. ¿En qué le puedo ayudar?',
          partnerTr: 'İyi günler. Size nasıl yardımcı olabilirim?',
          partnerEn: 'Good afternoon. How can I help you?',
          promptTr: '"Affedersin, oda temiz değil ve ısıtma çalışmıyor." de.',
          promptEn: 'Say "Excuse me, the room is not clean and the heating is not working."',
          targetEs: 'Disculpe, la habitación no está limpia y la calefacción no funciona.',
          keywords: ['disculpe', 'habitación', 'calefacción', 'funciona']
        },
        {
          partnerEs: 'Lo siento mucho. Le cambiamos de habitación ahora mismo.',
          partnerTr: 'Çok özür dileriz. Hemen odanızı değiştiriyoruz.',
          partnerEn: 'I am very sorry. We will change your room right away.',
          promptTr: '"Teşekkür ederim. Anahtarları da güncellemeyi unutmayın." de.',
          promptEn: 'Say "Thank you. Do not forget to update the keys."',
          targetEs: 'Gracias. No se olvide de actualizar las llaves.',
          keywords: ['gracias', 'olvide', 'actualizar', 'llaves']
        }
      ]
    }
  ];

  // Shadowing / Pronunciation Sentences across A0-B2
  const SHADOWING_ITEMS = [
    { level: 'A0', es: 'Hola, buenos días. ¿Cómo estás hoy?', tr: 'Merhaba, günaydın. Bugün nasılsın?', en: 'Hello, good morning. How are you today?' },
    { level: 'A0', es: 'Perdón, no entiendo. ¿Puedes hablar más despacio?', tr: 'Affedersin, anlamıyorum. Daha yavaş konuşabilir misin?', en: 'Excuse me, I do not understand. Can you speak more slowly?' },
    { level: 'A0', es: 'Un café con leche y un vaso de agua, por favor.', tr: 'Sütlü bir kahve ve bir bardak su lütfen.', en: 'A coffee with milk and a glass of water, please.' },
    { level: 'A0', es: 'No quiero nada ahora, muchas gracias.', tr: 'Şimdi hiçbir şey istemiyorum, çok teşekkürler.', en: 'I do not want anything now, thank you very much.' },
    { level: 'A1', es: 'Disculpa, ¿cuánto cuesta este libro?', tr: 'Affedersin, bu kitap ne kadar?', en: 'Excuse me, how much does this book cost?' },
    { level: 'A1', es: 'Sigue todo recto y gira a la izquierda en la esquina.', tr: 'Dümdüz devam et ve köşeden sola dön.', en: 'Go straight ahead and turn left at the corner.' },
    { level: 'A1', es: 'Hoy trabajo hasta las seis y después descanso.', tr: 'Bugün altıya kadar çalışıyorum, sonra dinleniyorum.', en: 'Today I work until six and then I rest.' },
    { level: 'A1', es: 'Me gusta mucho hablar español contigo.', tr: 'Seninle İspanyolca konuşmak çok hoşuma gidiyor.', en: 'I really like speaking Spanish with you.' },
    { level: 'A2', es: 'Ayer fui al mercado y compré fruta fresca.', tr: 'Dün pazara gittim ve taze meyve aldım.', en: 'Yesterday I went to the market and bought fresh fruit.' },
    { level: 'A2', es: 'Mañana voy a estudiar treinta minutos por la mañana.', tr: 'Yarın sabah otuz dakika çalışacağım.', en: 'Tomorrow I am going to study thirty minutes in the morning.' },
    { level: 'A2', es: 'Acabo de llegar a casa porque el tren tuvo retraso.', tr: 'Eve az önce geldim çünkü tren gecikti.', en: 'I just arrived home because the train was delayed.' },
    { level: 'B1', es: 'Llevo tres meses practicando todos los días en voz alta.', tr: 'Üç aydır her gün yüksek sesle pratik yapıyorum.', en: 'I have been practicing out loud every day for three months.' },
    { level: 'B1', es: 'Creo que deberíamos llegar a un acuerdo antes del viernes.', tr: 'Bence cumadan önce bir anlaşmaya varmalıyız.', en: 'I think we should reach an agreement before Friday.' },
    { level: 'B1', es: 'Aunque estoy cansado, sigo aprendiendo frases nuevas.', tr: 'Yorgun olmama rağmen yeni cümleler öğrenmeye devam ediyorum.', en: 'Although I am tired, I keep learning new phrases.' },
    { level: 'B2', es: 'En realidad, vale la pena cometer errores para ganar soltura.', tr: 'Aslında akıcılık kazanmak için hata yapmaya değer.', en: 'Actually, it is worth making mistakes to gain fluency.' },
    { level: 'B2', es: 'A medida que escuchas más, entiendes sin traducir.', tr: 'Daha çok dinledikçe çeviri yapmadan anlarsın.', en: 'As you listen more, you understand without translating.' },
    { level: 'A2', es: '¿A qué hora abre el museo mañana?', tr: 'Müze yarın saat kaçta açılıyor?', en: 'What time does the museum open tomorrow?' },
    { level: 'B1', es: '¿Puede repetirlo, por favor? No le he oído bien.', tr: 'Tekrar eder misiniz lütfen, iyi duymadım.', en: 'Can you repeat that please, I did not hear well.' },
    { level: 'B1', es: 'Necesito hablar con el gerente, es importante.', tr: 'Yöneticiyle konuşmam gerekiyor, önemli.', en: 'I need to speak to the manager, it is important.' },
    { level: 'B2', es: 'Me gustaría reservar una mesa para dos personas.', tr: 'İki kişilik bir masa ayarlamak isterim.', en: 'I would like to reserve a table for two people.' },
    { level: 'B2', es: 'Llevo una hora esperando y aún no me han atendido.', tr: 'Bir saattir bekliyorum ve henüz ilgilenilmedi.', en: 'I have been waiting for an hour and they still have not attended to me.' },
    { level: 'B2', es: '¿Podría decirme dónde está la estación de tren más cercana?', tr: 'En yakın tren istasyonu nerede bana söyler misiniz?', en: 'Could you tell me where the nearest train station is?' }
  ];

  // Level Exams (6 Written + 4 Voice per level, with alternative accepted answers)
  const EXAMS = {
    A0: {
      written: [
        { tr: 'Merhaba, günaydın.', en: 'Hello, good morning.', es: 'Hola, buenos días', accept: ['hola buenos dias'] },
        { tr: 'Affedersin, anlamıyorum.', en: 'Excuse me, I do not understand.', es: 'Perdón, no entiendo', accept: ['perdon no entiendo', 'disculpa no entiendo'] },
        { tr: 'Bir kahve lütfen, teşekkürler.', en: 'A coffee, please, thank you.', es: 'Un café por favor, gracias', accept: ['un cafe por favor gracias', 'por favor un cafe gracias'] },
        { tr: 'Neden? Çünkü istemiyorum.', en: 'Why? Because I do not want to.', es: '¿Por qué? Porque no quiero', accept: ['por que porque no quiero', 'por que porque yo no quiero'] },
        { tr: 'Daha yavaş, lütfen.', en: 'More slowly, please.', es: 'Más despacio, por favor', accept: ['mas despacio por favor'] },
        { tr: 'Kahve istiyorum ama suyum yok.', en: 'I want coffee, but I have no water.', es: 'Quiero café, pero no tengo agua', accept: ['quiero cafe pero no tengo agua', 'yo quiero cafe pero no tengo agua'] }
      ],
      voice: [
        { tr: '"Merhaba, günaydın" de', en: 'Say "Hello, good morning"', es: 'Hola, buenos días', kw: ['hola', 'buenos', 'días'] },
        { tr: '"Affedersin, şimdi istemiyorum" de', en: 'Say "Excuse me, I do not want to now"', es: 'Perdón, no quiero ahora', kw: ['perdón', 'no', 'quiero', 'ahora'] },
        { tr: '"Kahve istiyorum ama suyum yok" de', en: 'Say "I want coffee, but I have no water"', es: 'Quiero café pero no tengo agua', kw: ['quiero', 'café', 'pero', 'agua'] },
        { tr: '"Daha yavaş, lütfen. Tekrar edebilir misin?" de', en: 'Say "More slowly please. Can you repeat?"', es: 'Más despacio por favor, ¿puedes repetir?', kw: ['despacio', 'favor', 'repetir'] }
      ]
    },
    A1: {
      written: [
        { tr: 'Garson, hesap lütfen.', en: 'Waiter, the bill, please.', es: 'Camarero, la cuenta por favor', accept: ['camarero la cuenta por favor', 'la cuenta por favor camarero'] },
        { tr: 'Kahve soğuk.', en: 'The coffee is cold.', es: 'El café está frío', accept: ['el cafe esta frio', 'cafe esta frio'] },
        { tr: 'Bugün bahşiş vermiyorum.', en: 'I am not tipping today.', es: 'Hoy no doy propina', accept: ['hoy no doy propina', 'yo hoy no doy propina'] },
        { tr: 'Ben su alıyorum ama sen bira alıyorsun.', en: 'I am buying water, but you are buying beer.', es: 'Compro agua pero compras cerveza', accept: ['compro agua pero compras cerveza', 'yo compro agua pero tu compras cerveza'] },
        { tr: 'Kartla ödeyebilir miyim?', en: 'Can I pay by card?', es: '¿Puedo pagar con tarjeta?', accept: ['puedo pagar con tarjeta'] },
        { tr: 'Dümdüz git ve sola dön.', en: 'Go straight ahead and turn left.', es: 'Sigue todo recto y gira a la izquierda', accept: ['sigue todo recto y gira a la izquierda', 'todo recto y gira a la izquierda'] }
      ],
      voice: [
        { tr: '"Garson, hesap lütfen" de', en: 'Say "Waiter, the bill, please"', es: 'Camarero, la cuenta por favor', kw: ['camarero', 'cuenta', 'favor'] },
        { tr: '"Bu kahve soğuk" de', en: 'Say "This coffee is cold"', es: 'Este café está frío', kw: ['café', 'frío'] },
        { tr: '"Bugün çalışıyorum, yarın dinleniyorum" de', en: 'Say "I work today, tomorrow I rest"', es: 'Hoy trabajo, mañana descanso', kw: ['hoy', 'trabajo', 'mañana'] },
        { tr: '"Nakitim yok, kartla ödüyorum" de', en: 'Say "I have no cash, I pay by card"', es: 'No tengo efectivo, pago con tarjeta', kw: ['efectivo', 'pago', 'tarjeta'] }
      ]
    },
    A2: {
      written: [
        { tr: 'Neden tüm parayı harcıyorsun?', en: 'Why are you spending all the money?', es: '¿Por qué gastas todo el dinero?', accept: ['por que gastas todo el dinero', 'por que tu gastas todo el dinero'] },
        { tr: 'Param yok ama senin zamanın var.', en: 'I have no money, but you have time.', es: 'No tengo dinero pero tienes tiempo', accept: ['no tengo dinero pero tienes tiempo', 'no tengo dinero pero tu tienes tiempo', 'yo no tengo dinero pero tu tienes tiempo'] },
        { tr: 'Eve gidiyorum, sen nereye gidiyorsun?', en: 'I am going home; where are you going?', es: 'Voy a casa, ¿adónde vas?', accept: ['voy a casa adonde vas', 'voy a casa a donde vas', 'yo voy a casa adonde vas'] },
        { tr: 'İstasyon yakın, sağda.', en: 'The station is nearby, on the right.', es: 'La estación está cerca, a la derecha', accept: ['la estacion esta cerca a la derecha'] },
        { tr: 'Dün sinemaya gittim.', en: 'Yesterday I went to the cinema.', es: 'Ayer fui al cine', accept: ['ayer fui al cine', 'ayer yo fui al cine'] },
        { tr: 'Yarın İspanyolca konuşacağım.', en: 'Tomorrow I am going to speak Spanish.', es: 'Mañana voy a hablar español', accept: ['manana voy a hablar espanol', 'manana hablare espanol'] }
      ],
      voice: [
        { tr: '"Neden tüm parayı harcıyorsun?" de', en: 'Say "Why are you spending all the money?"', es: '¿Por qué gastas todo el dinero?', kw: ['por qué', 'gastas', 'dinero'] },
        { tr: '"Param yok ama zamanın var" de', en: 'Say "I have no money, but you have time"', es: 'No tengo dinero pero tienes tiempo', kw: ['tengo', 'dinero', 'tienes', 'tiempo'] },
        { tr: '"Eve gidiyorum, nereye gidiyorsun?" de', en: 'Say "I am going home, where are you going?"', es: 'Voy a casa, ¿adónde vas?', kw: ['voy', 'casa', 'vas'] },
        { tr: '"Dün merkeze gittim ve iyi vakit geçirdim" de', en: 'Say "Yesterday I went downtown and had a good time"', es: 'Ayer fui al centro y lo pasé muy bien', kw: ['ayer', 'fui', 'centro', 'bien'] }
      ]
    },
    B1: {
      written: [
        { tr: 'Tüm bütçeyi harcadın.', en: 'You spent the whole budget.', es: 'Gastaste todo el presupuesto', accept: ['gastaste todo el presupuesto', 'tu gastaste todo el presupuesto'] },
        { tr: 'Yarın önemli bir toplantım var.', en: 'I have an important meeting tomorrow.', es: 'Tengo una reunión importante mañana', accept: ['tengo una reunion importante manana', 'manana tengo una reunion importante'] },
        { tr: 'Birikimim yok, sadece borcum var.', en: 'I have no savings, only debt.', es: 'No tengo ahorros, solo deudas', accept: ['no tengo ahorros solo deudas'] },
        { tr: 'Seninle tamamen aynı fikirdeyim.', en: 'I completely agree with you.', es: 'Estoy totalmente de acuerdo contigo', accept: ['estoy totalmente de acuerdo contigo', 'estoy de acuerdo contigo'] },
        { tr: 'Üç aydır İspanyolca çalışıyorum.', en: 'I have been studying Spanish for three months.', es: 'Llevo tres meses estudiando español', accept: ['llevo tres meses estudiando espanol'] },
        { tr: 'Endişelenme, ben hallederim.', en: 'Do not worry, I will take care of it.', es: 'No te preocupes, yo me encargo', accept: ['no te preocupes yo me encargo', 'no te preocupes me encargo'] }
      ],
      voice: [
        { tr: '"Tüm bütçeyi harcadın" de', en: 'Say "You spent the whole budget"', es: 'Gastaste todo el presupuesto', kw: ['gastaste', 'presupuesto'] },
        { tr: '"Yarın toplantım var" de', en: 'Say "I have a meeting tomorrow"', es: 'Tengo una reunión mañana', kw: ['tengo', 'reunión', 'mañana'] },
        { tr: '"Birikimim yok, sadece borç var" de', en: 'Say "I have no savings, only debt"', es: 'No tengo ahorros solo deudas', kw: ['tengo', 'ahorros', 'deudas'] },
        { tr: '"Sana tamamen katılıyorum" de', en: 'Say "I totally agree with you"', es: 'Estoy totalmente de acuerdo contigo', kw: ['acuerdo', 'contigo'] }
      ]
    },
    B2: {
      written: [
        { tr: 'Paramız yok, buna rağmen seyahat ediyoruz.', en: 'We have no money; nevertheless, we are travelling.', es: 'No tenemos dinero, sin embargo viajamos', accept: ['no tenemos dinero sin embargo viajamos'] },
        { tr: 'Aslında senin hatandı.', en: 'Actually, it was your fault.', es: 'En realidad, fue culpa tuya', accept: ['en realidad fue culpa tuya', 'de hecho fue culpa tuya'] },
        { tr: 'Sana güveniyorum, bu yüzden beni kandırma.', en: 'I trust you, so do not deceive me.', es: 'Confío en ti, así que no me engañes', accept: ['confio en ti asi que no me enganes'] },
        { tr: 'Yorgun olmama rağmen çok çalışıyorum.', en: 'Although I am tired, I work hard.', es: 'Trabajo mucho aunque estoy cansado', accept: ['trabajo mucho aunque estoy cansado', 'aunque estoy cansado trabajo mucho'] },
        { tr: 'Tüm masrafları hesaba katmalıyız.', en: 'We must take all expenses into account.', es: 'Hay que tener en cuenta todos los gastos', accept: ['hay que tener en cuenta todos los gastos', 'debemos tener en cuenta todos los gastos'] },
        { tr: 'Her gün pratik yapmaya gerçekten değer.', en: 'Practicing every day is really worth it.', es: 'Practicar cada día realmente vale la pena', accept: ['practicar cada dia realmente vale la pena', 'vale la pena practicar cada dia'] }
      ],
      voice: [
        { tr: '"Aslında senin hatandı" de', en: 'Say "Actually, it was your fault"', es: 'En realidad, fue culpa tuya', kw: ['realidad', 'culpa', 'tuya'] },
        { tr: '"Buna rağmen seyahat ediyoruz" de', en: 'Say "Nevertheless, we are travelling"', es: 'Sin embargo, viajamos', kw: ['sin embargo', 'viajamos'] },
        { tr: '"Sana güveniyorum, beni kandırma" de', en: 'Say "I trust you, do not deceive me"', es: 'Confío en ti, no me engañes', kw: ['confío', 'engañes'] },
        { tr: '"Zamanım olsaydı daha çok seyahat ederdim" de', en: 'Say "If I had time I would travel more"', es: 'Si tuviera tiempo viajaría más', kw: ['tuviera', 'tiempo', 'viajaría'] }
      ]
    }
  };

  // Expanded Grammar Pattern Engine (12 Verbs x 5 Subjects x 4 Tenses)
  const VERBS = [
    {
      inf: 'hablar', tr: 'konuşmak', en: 'to speak', objEs: 'español', objTr: 'İspanyolca', objEn: 'Spanish',
      present: { yo: 'hablo', tu: 'hablas', el: 'habla', nos: 'hablamos', ellos: 'hablan' },
      past: { yo: 'hablé', tu: 'hablaste', el: 'habló', nos: 'hablamos', ellos: 'hablaron' }
    },
    {
      inf: 'ser', tr: 'olmak (kimlik)', en: 'to be (identity)', objEs: 'de aquí', objTr: 'buralı', objEn: 'from here',
      present: { yo: 'soy', tu: 'eres', el: 'es', nos: 'somos', ellos: 'son' },
      past: { yo: 'fui', tu: 'fuiste', el: 'fue', nos: 'fuimos', ellos: 'fueron' }
    },
    {
      inf: 'estar', tr: 'olmak (durum/yer)', en: 'to be (state/place)', objEs: 'en casa', objTr: 'evde', objEn: 'at home',
      present: { yo: 'estoy', tu: 'estás', el: 'está', nos: 'estamos', ellos: 'están' },
      past: { yo: 'estuve', tu: 'estuviste', el: 'estuvo', nos: 'estuvimos', ellos: 'estuvieron' }
    },
    {
      inf: 'tener', tr: 'sahip olmak', en: 'to have', objEs: 'tiempo', objTr: 'zaman', objEn: 'time',
      present: { yo: 'tengo', tu: 'tienes', el: 'tiene', nos: 'tenemos', ellos: 'tienen' },
      past: { yo: 'tuve', tu: 'tuviste', el: 'tuvo', nos: 'tuvimos', ellos: 'tuvieron' }
    },
    {
      inf: 'ir', tr: 'gitmek', en: 'to go', objEs: 'al centro', objTr: 'merkeze', objEn: 'downtown',
      present: { yo: 'voy', tu: 'vas', el: 'va', nos: 'vamos', ellos: 'van' },
      past: { yo: 'fui', tu: 'fuiste', el: 'fue', nos: 'fuimos', ellos: 'fueron' }
    },
    {
      inf: 'hacer', tr: 'yapmak', en: 'to do / make', objEs: 'el trabajo', objTr: 'işi', objEn: 'the work',
      present: { yo: 'hago', tu: 'haces', el: 'hace', nos: 'hacemos', ellos: 'hacen' },
      past: { yo: 'hice', tu: 'hiciste', el: 'hizo', nos: 'hicimos', ellos: 'hicieron' }
    },
    {
      inf: 'querer', tr: 'istemek', en: 'to want', objEs: 'un café', objTr: 'bir kahve', objEn: 'a coffee',
      present: { yo: 'quiero', tu: 'quieres', el: 'quiere', nos: 'queremos', ellos: 'quieren' },
      past: { yo: 'quise', tu: 'quisiste', el: 'quiso', nos: 'quisimos', ellos: 'quisieron' }
    },
    {
      inf: 'poder', tr: 'yapabilmek', en: 'to be able to', objEs: 'ayudar', objTr: 'yardım etmek', objEn: 'help',
      present: { yo: 'puedo', tu: 'puedes', el: 'puede', nos: 'podemos', ellos: 'pueden' },
      past: { yo: 'pude', tu: 'pudiste', el: 'pudo', nos: 'pudimos', ellos: 'pudieron' }
    },
    {
      inf: 'comprar', tr: 'satın almak', en: 'to buy', objEs: 'fruta', objTr: 'meyve', objEn: 'fruit',
      present: { yo: 'compro', tu: 'compras', el: 'compra', nos: 'compramos', ellos: 'compran' },
      past: { yo: 'compré', tu: 'compraste', el: 'compró', nos: 'compramos', ellos: 'compraron' }
    },
    {
      inf: 'comer', tr: 'yemek', en: 'to eat', objEs: 'paella', objTr: 'paella', objEn: 'paella',
      present: { yo: 'como', tu: 'comes', el: 'come', nos: 'comemos', ellos: 'comen' },
      past: { yo: 'comí', tu: 'comiste', el: 'comió', nos: 'comimos', ellos: 'comieron' }
    },
    {
      inf: 'decir', tr: 'söylemek', en: 'to say', objEs: 'la verdad', objTr: 'doğruyu', objEn: 'the truth',
      present: { yo: 'digo', tu: 'dices', el: 'dice', nos: 'decimos', ellos: 'dicen' },
      past: { yo: 'dije', tu: 'dijiste', el: 'dijo', nos: 'dijimos', ellos: 'dijeron' }
    },
    {
      inf: 'saber', tr: 'bilmek', en: 'to know', objEs: 'la respuesta', objTr: 'cevabı', objEn: 'the answer',
      present: { yo: 'sé', tu: 'sabes', el: 'sabe', nos: 'sabemos', ellos: 'saben' },
      past: { yo: 'supe', tu: 'supiste', el: 'supo', nos: 'supimos', ellos: 'supieron' }
    }
  ];

  const SUBJECTS = [
    { id: 'yo', labelTr: 'Ben (Yo)', labelEn: 'I (Yo)', trPrefix: 'Ben', enSubj: 'I' },
    { id: 'tu', labelTr: 'Sen (Tú)', labelEn: 'You (Tú)', trPrefix: 'Sen', enSubj: 'you' },
    { id: 'el', labelTr: 'O (Él/Ella)', labelEn: 'He/She', trPrefix: 'O', enSubj: 'he / she' },
    { id: 'nos', labelTr: 'Biz (Nosotros)', labelEn: 'We', trPrefix: 'Biz', enSubj: 'we' },
    { id: 'ellos', labelTr: 'Onlar (Ellos)', labelEn: 'They', trPrefix: 'Onlar', enSubj: 'they' }
  ];

  const PRONUNCIATION_RULES = [
    {
      letter: 'H', soundTr: 'Sessiz (Hiç okunmaz)', soundEn: 'Silent (never pronounced)',
      exEs: 'Hola, hablar, ahora', exReadTr: '"Ola, ablar, aora"', exReadEn: '"o-la, a-blar, a-o-ra"'
    },
    {
      letter: 'Ñ', soundTr: 'NY (İnce n + y)', soundEn: 'NY (like "canyon")',
      exEs: 'España, mañana, niño', exReadTr: '"Espanya, manyana, ninyo"', exReadEn: '"Es-pa-nya, ma-nya-na"'
    },
    {
      letter: 'LL / Y', soundTr: 'Y sesi (çoğu lehçede)', soundEn: 'Y sound (like "yes")',
      exEs: 'Me llamo, calle, yo', exReadTr: '"Me yamo, kaye, yo"', exReadEn: '"Me ya-mo, ka-ye, yo"'
    },
    {
      letter: 'J / G(+e,i)', soundTr: 'Boğazdan sert H', soundEn: 'Strong breathy H',
      exEs: 'Trabajo, gente, gimnasio', exReadTr: '"Trabaho, hente, himnasyo"', exReadEn: '"Tra-ba-ho, hen-te"'
    },
    {
      letter: 'C(+e,i) / Z', soundTr: 'İspanya: Peltek TH · LatAm: S', soundEn: 'Spain: TH ("think") · LatAm: S',
      exEs: 'Cerveza, gracias, cinco', exReadTr: '"Serbesa / Therbetha"', exReadEn: '"Ser-ve-sa / Ther-ve-tha"'
    },
    {
      letter: 'QU / GU(+e,i)', soundTr: 'U okunmaz -> K / G', soundEn: 'Silent U -> K / hard G',
      exEs: 'Quiero, qué, guitarra', exReadTr: '"Kyero, ke, gitarra"', exReadEn: '"Kye-ro, ke, gi-ta-rra"'
    },
    {
      letter: 'R / RR', soundTr: 'Tek R yumuşak · Çift RR titreşimli', soundEn: 'Single R soft tap · RR rolled',
      exEs: 'Pero vs Perro, caro vs carro', exReadTr: '"Pero (ama) / Perro (köpek)"', exReadEn: '"Pe-ro (but) / Pe-rro (dog)"'
    },
    {
      letter: 'V / B', soundTr: 'İkisi de yumuşak B gibi okunur', soundEn: 'Both sound like a soft B',
      exEs: 'Vino, vivir, bueno', exReadTr: '"Bino, bibir, bweno"', exReadEn: '"Bee-no, bee-beer, bwe-no"'
    }
  ];

  const PODCASTS = [
    {
      id: '201598403', level: 'A0', title: 'Coffee Break Spanish', publisher: 'Coffee Break Languages',
      descriptionTr: 'Sıfırdan başlayanlar için yapılandırılmış dersler; başlangıçta kelime ve temel cümlelere odaklan.',
      descriptionEn: 'Structured lessons for complete beginners. Focus on vocabulary and basic sentences at first.',
      tipTr: 'İlk 15 bölümü yürürken dinle ve her ifadeyi yüksek sesle tekrar et.',
      tipEn: 'Listen to the first 15 episodes while walking and repeat each phrase out loud.'
    },
    {
      id: '201598403', level: 'A1', title: 'Coffee Break Spanish (Season 1-2)', publisher: 'Coffee Break Languages',
      descriptionTr: 'Kısa derslerle temel konuşma kalıplarını pekiştir; duyduğun ifadeleri yüksek sesle tekrar et.',
      descriptionEn: 'Reinforce basic speaking patterns with short lessons; repeat the phrases you hear out loud.',
      tipTr: 'Her bölüm sonrası öğrendiğin 3 cümleyi kendi hayatına uyarlayıp sesli söyle.',
      tipEn: 'After each episode, adapt 3 phrases to your own life and say them aloud.'
    },
    {
      id: '1743450850', level: 'A2', title: 'Hoy Hablamos Básico', publisher: 'Hoy Hablamos',
      descriptionTr: 'Temel-orta düzey için anlaşılır İspanyolca; önce ana fikri, ikinci dinleyişte yeni ifadeleri yakala.',
      descriptionEn: 'Clear Spanish for beginner to lower-intermediate learners. Listen for the main idea, then catch new phrases.',
      tipTr: '1. dinleyişte durdurma, 2. dinleyişte bilmediğin 3 ifadeyi Tekrar sekmesine kaydet.',
      tipEn: 'Listen once without pausing, then note 3 new phrases on your second listen.'
    },
    {
      id: '1479285354', level: 'B1', title: 'Intermediate Spanish Podcast', publisher: 'Spanish Language Coach',
      descriptionTr: 'Orta seviye için doğal anlatım; dinlerken bilmediğin üç ifadeyi not al.',
      descriptionEn: 'Natural speech for intermediate learners. Write down three unfamiliar phrases as you listen.',
      tipTr: 'Bölüm bittikten sonra 60 saniye boyunca konuyu İspanyolca özetle.',
      tipEn: 'After the episode, summarize the topic out loud in Spanish for 60 seconds.'
    },
    {
      id: '976549237', level: 'B1', title: 'Español con Juan', publisher: '1001 Reasons To Learn Spanish',
      descriptionTr: 'İspanyolca anlatımla kelime ve hikâye çalışması; ana fikri İspanyolca özetlemeyi dene.',
      descriptionEn: 'Vocabulary and stories explained in Spanish. Try summarizing the main idea in Spanish.',
      tipTr: 'Juan’ın hikâyelerindeki geçmiş zaman fiillerine özellikle kulak ver.',
      tipEn: 'Pay special attention to past-tense verbs in Juan’s stories.'
    },
    {
      id: '1201483158', level: 'B2', title: 'Hoy Hablamos', publisher: 'Hoy Hablamos',
      descriptionTr: 'Doğal tempolu günlük konularla ileri dinleme pratiği; bağlaçları ve görüş bildiren ifadeleri takip et.',
      descriptionEn: 'Advanced listening practice with everyday topics at a natural pace. Track connectors and expressions of opinion.',
      tipTr: '0.98x hızda gölgeleme (shadowing) yaparak cümle ritmini taklit et.',
      tipEn: 'Shadow at natural speed to mirror Spanish rhythm and connectors.'
    },
    {
      id: '1657847710', level: 'B2', title: 'La penúltima voluntad', publisher: 'Coffee Break Spanish',
      descriptionTr: 'İleri seviyeye yönelik sesli drama; bağlamdan anlam çıkar ve dinledikten sonra olayı kendi cümlelerinle anlat.',
      descriptionEn: 'An audio drama for advanced learners. Infer meaning from context, then retell the story in your own words.',
      tipTr: 'Her sahne sonunda karakterlerin bir sonraki adımını tahmin ederek konuş.',
      tipEn: 'At the end of each scene, predict what happens next out loud in Spanish.'
    }
  ];

  // 6-Month Speaking Roadmap (180 Days)
  const ROADMAP = [
    {
      phase: 1, level: 'A0', monthsTr: '1–15. Gün', monthsEn: 'Days 1–15',
      titleTr: 'Hayatta Kalma & Ses Çıkarma', titleEn: 'Survival & Finding Your Voice',
      goalTr: 'Telaffuzu çöz, günlük selamlaşma ve kafe siparişini takılmadan söyle.',
      goalEn: 'Master core sounds, greetings, and order at a café without freezing.'
    },
    {
      phase: 2, level: 'A1', monthsTr: '16–40. Gün', monthsEn: 'Days 16–40',
      titleTr: 'Günlük Hayat & Şimdiki Zaman', titleEn: 'Daily Life & Present Tense',
      goalTr: 'Şehirde yol sor, alışveriş yap, kendi rutinini 5-6 cümleyle anlat.',
      goalEn: 'Ask directions, shop, and describe your daily routine in 5-6 sentences.'
    },
    {
      phase: 3, level: 'A2', monthsTr: '41–90. Gün', monthsEn: 'Days 41–90',
      titleTr: 'Geçmiş Hikâyeler & Yakın Gelecek', titleEn: 'Past Stories & Future Plans',
      goalTr: 'Dün ne yaptığını ve yarın ne yapacağını ("voy a...") akıcı anlat.',
      goalEn: 'Describe what you did yesterday and what you will do tomorrow fluently.'
    },
    {
      phase: 4, level: 'B1', monthsTr: '91–140. Gün', monthsEn: 'Days 91–140',
      titleTr: 'İş, Toplantı & Fikir Beyanı', titleEn: 'Work, Opinions & Longer Turns',
      goalTr: 'Nedenlerini açıklayarak fikir savun, iş/randevu diyaloglarını yönet.',
      goalEn: 'Defend opinions with reasons and handle work or appointment calls.'
    },
    {
      phase: 5, level: 'B2', monthsTr: '141–180. Gün', monthsEn: 'Days 141–180',
      titleTr: 'Akıcı Bağlaçlar, İkna & Doğal İspanyolca', titleEn: 'Nuance, Debate & Natural Idioms',
      goalTr: 'Deyimler, bağlaçlar ve varsayımlarla 10+ dakika kesintisiz sohbet et.',
      goalEn: 'Hold 10+ minute natural conversations with connectors and nuance.'
    }
  ];

  return {
    LEVELS,
    TOPICS,
    CARDS,
    SCENES,
    ROLEPLAYS,
    SHADOWING_ITEMS,
    EXAMS,
    VERBS,
    SUBJECTS,
    PRONUNCIATION_RULES,
    PODCASTS,
    ROADMAP
  };
})();
