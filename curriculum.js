// Canonical 6-Month Spanish Speaking Curriculum (A0 -> B2)
window.SPANISH_CURRICULUM = (function () {
  const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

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
    idioms: { tr: 'Doğal İfadeler', en: 'Natural Idioms' },
    ds1_zamirler: { tr: "Zamirler, Edatlar, Bağlaçlar", en: "Pronouns, Prepositions, Conjunctions" },
    ds1_temel_fiiller: { tr: "Temel Fiiller ve Çekimleri", en: "Core Verbs and Conjugations" },
    ds1_insan: { tr: "İnsan, Aile, Vücut, Sağlık", en: "People, Family, Body, Health" },
    ds1_ev: { tr: "Ev, Eşya, Giyim, Renkler", en: "Home, Objects, Clothing, Colors" },
    ds1_yemek: { tr: "Yiyecek, İçecek, Restoran", en: "Food, Drink, Restaurant" },
    ds1_sehir: { tr: "Şehir, Ulaşım, Seyahat, Doğa", en: "City, Transport, Travel, Nature" },
    ds1_egitim: { tr: "Eğitim, İş, Ekonomi, Teknoloji", en: "Education, Work, Economy, Technology" },
    ds1_soyut: { tr: "Soyut Kavramlar, Toplum, Akademik ve İleri Fiil/Sifat", en: "Abstract Concepts, Society, Academic & Advanced Verb/Adj" },
    ds2_selam: { tr: "Sokak Ağzı Selamlaşma ve Günlük Tepkiler", en: "Street Spanish Greetings & Daily Reactions" },
    ds2_rompehielos: { tr: "Kafe, Bar ve Masadan Masaya Tanışma", en: "Café, Bar & Table-to-Table Introductions" },
    ds2_flort: { tr: "Flört, İltifat ve Etkileme Cümleri", en: "Flirting, Compliments & Pick-up Lines" },
    ds2_quedar: { tr: "İletişim Bilgisi İsteme ve Buluşma Teklifi", en: "Contact Exchange & Meeting Invitations" },
    ds2_argo: { tr: "Sokak Dili Argo Sözlüğü ve Kök/Çekimleri", en: "Street Slang Glossary & Roots/Conjugations" },
    speak_street: { tr: "Sokak Konuşması", en: "Street Conversation" },
    speak_flirt: { tr: "Flört ve İltifat", en: "Flirting & Compliments" },
    speak_scene: { tr: "Sahne Senaryoları", en: "Speaking Scenes" },
    speak_shadow: { tr: "Gölgeleme", en: "Shadowing" },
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
    },
    {
      id: "ds1_s1_001", level: "A0", topic: "ds1_zamirler",
      es: "yo", tr: "ben", en: '',
      exEs: "Yo soy de aquí y me gusta vivir conmigo mismo.", exTr: '', exEn: '',
      keywords: ["me", "mí", "conmigo"],
    },
    {
      id: "ds1_s1_002", level: "A0", topic: "ds1_zamirler",
      es: "tú", tr: "sen", en: '',
      exEs: "Tú vienes conmigo y te doy mi libro.", exTr: '', exEn: '',
      keywords: ["te", "ti", "contigo"],
    },
    {
      id: "ds1_s1_003", level: "A0", topic: "ds1_zamirler",
      es: "él", tr: "o (eril)", en: '',
      exEs: "Él lo sabe y se lo dice a su amigo.", exTr: '', exEn: '',
      keywords: ["lo", "le", "se", "consigo"],
    },
    {
      id: "ds1_s1_004", level: "A0", topic: "ds1_zamirler",
      es: "ella", tr: "o (dişil)", en: '',
      exEs: "Ella la ve y le habla cada día.", exTr: '', exEn: '',
      keywords: ["la", "le", "se", "consigo"],
    },
    {
      id: "ds1_s1_005", level: "A0", topic: "ds1_zamirler",
      es: "usted", tr: "siz (resmi)", en: '',
      exEs: "Usted tiene razón, le escucho.", exTr: '', exEn: '',
      keywords: ["lo", "la", "le", "se"],
    },
    {
      id: "ds1_s1_006", level: "A0", topic: "ds1_zamirler",
      es: "nosotros", tr: "biz", en: '',
      exEs: "Nosotros nos vamos ahora.", exTr: '', exEn: '',
      keywords: ["nosotras", "nos"],
    },
    {
      id: "ds1_s1_007", level: "A0", topic: "ds1_zamirler",
      es: "vosotros", tr: "siz (çoğul)", en: '',
      exEs: "Vosotros os quedáis aquí hoy.", exTr: '', exEn: '',
      keywords: ["vosotras", "os"],
    },
    {
      id: "ds1_s1_008", level: "A0", topic: "ds1_zamirler",
      es: "ellos", tr: "onlar", en: '',
      exEs: "Ellos les dan las llaves a ellas.", exTr: '', exEn: '',
      keywords: ["ellas", "los", "las", "les", "se"],
    },
    {
      id: "ds1_s1_009", level: "A0", topic: "ds1_zamirler",
      es: "mi", tr: "benim", en: '',
      exEs: "Mi casa y mis perros son míos.", exTr: '', exEn: '',
      keywords: ["mis", "mío", "mía", "míos", "mías"],
    },
    {
      id: "ds1_s1_010", level: "A0", topic: "ds1_zamirler",
      es: "tu", tr: "senin", en: '',
      exEs: "Tu coche y tus cosas son tuyas.", exTr: '', exEn: '',
      keywords: ["tus", "tuyo", "tuya", "tuyos", "tuyas"],
    },
    {
      id: "ds1_s1_011", level: "A0", topic: "ds1_zamirler",
      es: "su", tr: "onun/sizin/onların", en: '',
      exEs: "Su idea y sus planes son suyos.", exTr: '', exEn: '',
      keywords: ["sus", "suyo", "suya", "suyos", "suyas"],
    },
    {
      id: "ds1_s1_012", level: "A0", topic: "ds1_zamirler",
      es: "nuestro", tr: "bizim", en: '',
      exEs: "Nuestro país y nuestra gente.", exTr: '', exEn: '',
      keywords: ["nuestra", "nuestros", "nuestras"],
    },
    {
      id: "ds1_s1_013", level: "A0", topic: "ds1_zamirler",
      es: "este", tr: "bu", en: '',
      exEs: "Este día y esta noche son buenos.", exTr: '', exEn: '',
      keywords: ["esta", "esto", "estos", "estas"],
    },
    {
      id: "ds1_s1_014", level: "A0", topic: "ds1_zamirler",
      es: "ese", tr: "şu", en: '',
      exEs: "Ese chico y esa chica hablan.", exTr: '', exEn: '',
      keywords: ["esa", "eso", "esos", "esas"],
    },
    {
      id: "ds1_s1_015", level: "A0", topic: "ds1_zamirler",
      es: "aquel", tr: "o (uzak)", en: '',
      exEs: "Aquel año y aquella época pasaron.", exTr: '', exEn: '',
      keywords: ["aquella", "aquello", "aquellos", "aquellas"],
    },
    {
      id: "ds1_s1_016", level: "A0", topic: "ds1_zamirler",
      es: "algo", tr: "bir şey", en: '',
      exEs: "Quiero algo de comer, no tengo nada.", exTr: '', exEn: '',
      keywords: ["nada (hiçbir şey)"],
    },
    {
      id: "ds1_s1_017", level: "A0", topic: "ds1_zamirler",
      es: "alguien", tr: "birisi", en: '',
      exEs: "Hay alguien allí, pero nadie responde.", exTr: '', exEn: '',
      keywords: ["nadie (hiç kimse)"],
    },
    {
      id: "ds1_s1_018", level: "A0", topic: "ds1_zamirler",
      es: "todo", tr: "her şey / bütün", en: '',
      exEs: "Todos saben toda la verdad.", exTr: '', exEn: '',
      keywords: ["toda", "todos", "todas"],
    },
    {
      id: "ds1_s1_019", level: "A0", topic: "ds1_zamirler",
      es: "mucho", tr: "çok", en: '',
      exEs: "Hay mucha gente y muchos coches.", exTr: '', exEn: '',
      keywords: ["mucha", "muchos", "muchas"],
    },
    {
      id: "ds1_s1_020", level: "A0", topic: "ds1_zamirler",
      es: "poco", tr: "az", en: '',
      exEs: "Tengo poco tiempo y pocas dudas.", exTr: '', exEn: '',
      keywords: ["poca", "pocos", "pocas"],
    },
    {
      id: "ds1_s1_021", level: "A0", topic: "ds1_zamirler",
      es: "otro", tr: "diğer, başka", en: '',
      exEs: "Dame otro vaso y otra taza.", exTr: '', exEn: '',
      keywords: ["otra", "otros", "otras"],
    },
    {
      id: "ds1_s1_022", level: "A0", topic: "ds1_zamirler",
      es: "mismo", tr: "aynı", en: '',
      exEs: "Es el mismo problema de la misma forma.", exTr: '', exEn: '',
      keywords: ["misma", "mismos", "mismas"],
    },
    {
      id: "ds1_s1_023", level: "A0", topic: "ds1_zamirler",
      es: "qué", tr: "ne", en: '',
      exEs: "¿Qué quieres y cuál prefieres?", exTr: '', exEn: '',
      keywords: ["cuál", "cuáles (hangi)"],
    },
    {
      id: "ds1_s1_024", level: "A0", topic: "ds1_zamirler",
      es: "quién", tr: "kim", en: '',
      exEs: "¿Quién es él y quiénes son ellos?", exTr: '', exEn: '',
      keywords: ["quiénes (kimler)"],
    },
    {
      id: "ds1_s1_025", level: "A0", topic: "ds1_zamirler",
      es: "dónde", tr: "nerede", en: '',
      exEs: "¿Dónde vives y adónde vas?", exTr: '', exEn: '',
      keywords: ["adónde (nereye)", "de dónde (nereden)"],
    },
    {
      id: "ds1_s1_026", level: "A0", topic: "ds1_zamirler",
      es: "cuándo", tr: "ne zaman", en: '',
      exEs: "¿Cuándo llegas y hasta cuándo te quedas?", exTr: '', exEn: '',
      keywords: ["desde cuándo", "hasta cuándo"],
    },
    {
      id: "ds1_s1_027", level: "A0", topic: "ds1_zamirler",
      es: "cómo", tr: "nasıl", en: '',
      exEs: "¿Cómo estás? Hazlo como yo.", exTr: '', exEn: '',
      keywords: ["como (gibi)"],
    },
    {
      id: "ds1_s1_028", level: "A0", topic: "ds1_zamirler",
      es: "por qué", tr: "neden", en: '',
      exEs: "¿Por qué lloras? Porque estoy triste.", exTr: '', exEn: '',
      keywords: ["porque (çünkü)"],
    },
    {
      id: "ds1_s1_029", level: "A0", topic: "ds1_zamirler",
      es: "cuánto", tr: "ne kadar", en: '',
      exEs: "¿Cuánto cuesta y cuántas horas son?", exTr: '', exEn: '',
      keywords: ["cuánta", "cuántos", "cuántas"],
    },
    {
      id: "ds1_s2_001", level: "A1", topic: "ds1_temel_fiiller",
      es: "ser", tr: "olmak (kalıcı)", en: '',
      exEs: "Soy médico y ella es profesora; ayer fue un buen día.", exTr: '', exEn: '',
      keywords: ["soy", "eres", "es", "somos", "sois", "son", "fui", "fue", "sido"],
    },
    {
      id: "ds1_s2_002", level: "A1", topic: "ds1_temel_fiiller",
      es: "estar", tr: "olmak (durum/yer)", en: '',
      exEs: "Estoy en casa, pero ayer estuve enfermo.", exTr: '', exEn: '',
      keywords: ["estoy", "estás", "está", "estamos", "están", "estuve", "estuvo", "estado"],
    },
    {
      id: "ds1_s2_003", level: "A1", topic: "ds1_temel_fiiller",
      es: "tener", tr: "sahip olmak", en: '',
      exEs: "Tengo hambre y tienes sed; tuvimos suerte.", exTr: '', exEn: '',
      keywords: ["tengo", "tienes", "tiene", "tenemos", "tienen", "tuve", "tuvo", "tenido"],
    },
    {
      id: "ds1_s2_004", level: "A1", topic: "ds1_temel_fiiller",
      es: "haber", tr: "var olmak (yardımcı)", en: '',
      exEs: "Hay mucha gente; he terminado el trabajo.", exTr: '', exEn: '',
      keywords: ["he", "has", "ha", "hemos", "han", "hay (var)", "hubo", "habido"],
    },
    {
      id: "ds1_s2_005", level: "A1", topic: "ds1_temel_fiiller",
      es: "hacer", tr: "yapmak", en: '',
      exEs: "Hago la cena; él hizo todo el proyecto.", exTr: '', exEn: '',
      keywords: ["hago", "haces", "hace", "hacemos", "hacen", "hice", "hizo", "hecho"],
    },
    {
      id: "ds1_s2_006", level: "A1", topic: "ds1_temel_fiiller",
      es: "ir", tr: "gitmek", en: '',
      exEs: "Voy al trabajo; ayer fuimos a la playa.", exTr: '', exEn: '',
      keywords: ["voy", "vas", "va", "vamos", "van", "fui", "fue", "ido"],
    },
    {
      id: "ds1_s2_007", level: "A1", topic: "ds1_temel_fiiller",
      es: "venir", tr: "gelmek", en: '',
      exEs: "Vengo de Madrid; ella vino con su novio.", exTr: '', exEn: '',
      keywords: ["vengo", "vienes", "viene", "venimos", "vienen", "vine", "vino", "venido"],
    },
    {
      id: "ds1_s2_008", level: "A1", topic: "ds1_temel_fiiller",
      es: "decir", tr: "söylemek", en: '',
      exEs: "Digo la verdad; me dijo que no venía.", exTr: '', exEn: '',
      keywords: ["digo", "dices", "dice", "decimos", "dicen", "dije", "dijo", "dicho"],
    },
    {
      id: "ds1_s2_009", level: "A1", topic: "ds1_temel_fiiller",
      es: "poder", tr: "-ebilmek", en: '',
      exEs: "No puedo dormir; ayer no pude salir.", exTr: '', exEn: '',
      keywords: ["puedo", "puedes", "puede", "podemos", "pueden", "pude", "pudo", "podido"],
    },
    {
      id: "ds1_s2_010", level: "A1", topic: "ds1_temel_fiiller",
      es: "querer", tr: "istemek, sevmek", en: '',
      exEs: "Quiero agua; te quiero mucho.", exTr: '', exEn: '',
      keywords: ["quiero", "quieres", "quiere", "queremos", "quieren", "quise", "quiso", "querido"],
    },
    {
      id: "ds1_s2_011", level: "A1", topic: "ds1_temel_fiiller",
      es: "saber", tr: "bilmek", en: '',
      exEs: "No sé nada; lo supe ayer por la tarde.", exTr: '', exEn: '',
      keywords: ["sé", "sabes", "sabe", "sabemos", "saben", "supe", "supo", "sabido"],
    },
    {
      id: "ds1_s2_012", level: "A1", topic: "ds1_temel_fiiller",
      es: "conocer", tr: "tanımak", en: '',
      exEs: "Conozco a Juan; nos conocimos en verano.", exTr: '', exEn: '',
      keywords: ["conozco", "conoces", "conoce", "conocemos", "conocen", "conocí", "conocido"],
    },
    {
      id: "ds1_s2_013", level: "A1", topic: "ds1_temel_fiiller",
      es: "ver", tr: "görmek", en: '',
      exEs: "Veo el mar; ¿has visto esa película?", exTr: '', exEn: '',
      keywords: ["veo", "ves", "ve", "vemos", "ven", "vi", "vio", "visto"],
    },
    {
      id: "ds1_s2_014", level: "A1", topic: "ds1_temel_fiiller",
      es: "dar", tr: "vermek", en: '',
      exEs: "Te doy mi mano; me dio un regalo.", exTr: '', exEn: '',
      keywords: ["doy", "das", "da", "damos", "dan", "di", "dio", "dado"],
    },
    {
      id: "ds1_s2_015", level: "A1", topic: "ds1_temel_fiiller",
      es: "poner", tr: "koymak", en: '',
      exEs: "Pongo la mesa; se puso el abrigo.", exTr: '', exEn: '',
      keywords: ["pongo", "pones", "pone", "ponemos", "ponen", "puse", "puso", "puesto"],
    },
    {
      id: "ds1_s2_016", level: "A1", topic: "ds1_temel_fiiller",
      es: "salir", tr: "çıkmak", en: '',
      exEs: "Salgo ahora; salimos de fiesta anoche.", exTr: '', exEn: '',
      keywords: ["salgo", "sales", "sale", "salimos", "salen", "salí", "salió", "salido"],
    },
    {
      id: "ds1_s2_017", level: "A1", topic: "ds1_temel_fiiller",
      es: "llegar", tr: "varmak", en: '',
      exEs: "Llego pronto; el avión llegó tarde.", exTr: '', exEn: '',
      keywords: ["llego", "llegas", "llega", "llegamos", "llegan", "llegué", "llegó", "llegado"],
    },
    {
      id: "ds1_s2_018", level: "A1", topic: "ds1_temel_fiiller",
      es: "pasar", tr: "geçmek, olmak", en: '',
      exEs: "¿Qué pasa? Pasamos por tu calle.", exTr: '', exEn: '',
      keywords: ["paso", "pasas", "pasa", "pasamos", "pasan", "pasé", "pasó", "pasado"],
    },
    {
      id: "ds1_s2_019", level: "A1", topic: "ds1_temel_fiiller",
      es: "quedar", tr: "kalmak, buluşmak", en: '',
      exEs: "Quedamos a las ocho; no queda pan.", exTr: '', exEn: '',
      keywords: ["quedo", "quedas", "queda", "quedamos", "quedan", "quedé", "quedado"],
    },
    {
      id: "ds1_s2_020", level: "A1", topic: "ds1_temel_fiiller",
      es: "llevar", tr: "götürmek, giymek", en: '',
      exEs: "Llevo gafas; me llevó al aeropuerto.", exTr: '', exEn: '',
      keywords: ["llevo", "llevas", "lleva", "llevamos", "llevan", "llevé", "llevado"],
    },
    {
      id: "ds1_s2_021", level: "A1", topic: "ds1_temel_fiiller",
      es: "traer", tr: "getirmek", en: '',
      exEs: "Traigo vino; nos trajo buenas noticias.", exTr: '', exEn: '',
      keywords: ["traigo", "traes", "trae", "traemos", "traen", "traje", "trajo", "traído"],
    },
    {
      id: "ds1_s2_022", level: "A1", topic: "ds1_temel_fiiller",
      es: "tomar", tr: "almak, içmek", en: '',
      exEs: "Tomo café; tomamos el tren.", exTr: '', exEn: '',
      keywords: ["tomo", "tomas", "toma", "tomamos", "toman", "tomé", "tomado"],
    },
    {
      id: "ds1_s2_023", level: "A1", topic: "ds1_temel_fiiller",
      es: "coger", tr: "tutmak, yakalamak", en: '',
      exEs: "Cojo el autobús; cogió el teléfono.", exTr: '', exEn: '',
      keywords: ["cojo", "coges", "coge", "cogemos", "cogen", "cogí", "cogido"],
    },
    {
      id: "ds1_s2_024", level: "A1", topic: "ds1_temel_fiiller",
      es: "dejar", tr: "bırakmak, izin vermek", en: '',
      exEs: "Dejo las llaves aquí; déjame en paz.", exTr: '', exEn: '',
      keywords: ["dejo", "dejas", "deja", "dejamos", "dejan", "dejé", "dejado"],
    },
    {
      id: "ds1_s2_025", level: "A1", topic: "ds1_temel_fiiller",
      es: "seguir", tr: "devam etmek", en: '',
      exEs: "Sigo aquí; sigue todo recto.", exTr: '', exEn: '',
      keywords: ["sigo", "sigues", "sigue", "seguimos", "siguen", "seguí", "siguió", "seguido"],
    },
    {
      id: "ds1_s2_026", level: "A1", topic: "ds1_temel_fiiller",
      es: "encontrar", tr: "bulmak", en: '',
      exEs: "Encuentro la solución; lo encontré en el suelo.", exTr: '', exEn: '',
      keywords: ["encuentro", "encuentras", "encuentra", "encontramos", "encuentran", "encontré", "encontrado"],
    },
    {
      id: "ds1_s2_027", level: "A1", topic: "ds1_temel_fiiller",
      es: "llamar", tr: "aramak, çağırmak", en: '',
      exEs: "Me llamo Ali; te llamo luego.", exTr: '', exEn: '',
      keywords: ["llamo", "llamas", "llama", "llamamos", "llaman", "llamé", "llamado"],
    },
    {
      id: "ds1_s2_028", level: "A1", topic: "ds1_temel_fiiller",
      es: "pensar", tr: "düşünmek", en: '',
      exEs: "Pienso en ti; pensé que estabas allí.", exTr: '', exEn: '',
      keywords: ["pienso", "piensas", "piensa", "pensamos", "piensan", "pensé", "pensado"],
    },
    {
      id: "ds1_s2_029", level: "A1", topic: "ds1_temel_fiiller",
      es: "creer", tr: "inanmak, sanmak", en: '',
      exEs: "Creo que sí; no me creyó.", exTr: '', exEn: '',
      keywords: ["creo", "crees", "cree", "creemos", "creen", "creí", "creído"],
    },
    {
      id: "ds1_s2_030", level: "A1", topic: "ds1_temel_fiiller",
      es: "sentir", tr: "hissetmek", en: '',
      exEs: "Lo siento; me siento muy bien.", exTr: '', exEn: '',
      keywords: ["siento", "sientes", "siente", "sentimos", "sienten", "sentí", "sintió", "sentido"],
    },
    {
      id: "ds1_s2_031", level: "A1", topic: "ds1_temel_fiiller",
      es: "vivir", tr: "yaşamak", en: '',
      exEs: "Vivo en España; vivió cien años.", exTr: '', exEn: '',
      keywords: ["vivo", "vives", "vive", "vivimos", "viven", "viví", "vivido"],
    },
    {
      id: "ds1_s2_032", level: "A1", topic: "ds1_temel_fiiller",
      es: "morir", tr: "ölmek", en: '',
      exEs: "Muero de sueño; murió en paz.", exTr: '', exEn: '',
      keywords: ["muero", "mueres", "muere", "morimos", "mueren", "morí", "murió", "muerto"],
    },
    {
      id: "ds1_s2_033", level: "A1", topic: "ds1_temel_fiiller",
      es: "hablar", tr: "konuşmak", en: '',
      exEs: "Hablo español; hablamos durante horas.", exTr: '', exEn: '',
      keywords: ["hablo", "hablas", "habla", "hablamos", "hablan", "hablé", "hablado"],
    },
    {
      id: "ds1_s2_034", level: "A1", topic: "ds1_temel_fiiller",
      es: "escuchar", tr: "dinlemek", en: '',
      exEs: "Escucho música; escúchame bien.", exTr: '', exEn: '',
      keywords: ["escucho", "escuchas", "escucha", "escuchamos", "escuchan", "escuché", "escuchado"],
    },
    {
      id: "ds1_s2_035", level: "A1", topic: "ds1_temel_fiiller",
      es: "oír", tr: "duymak", en: '',
      exEs: "Oigo un ruido; ¿oyes eso?", exTr: '', exEn: '',
      keywords: ["oigo", "oyes", "oye", "oímos", "oyen", "oí", "oyó", "oído"],
    },
    {
      id: "ds1_s2_036", level: "A1", topic: "ds1_temel_fiiller",
      es: "mirar", tr: "bakmak", en: '',
      exEs: "Mira esto; me miró a los ojos.", exTr: '', exEn: '',
      keywords: ["miro", "miras", "mira", "miramos", "miran", "miré", "mirado"],
    },
    {
      id: "ds1_s2_037", level: "A1", topic: "ds1_temel_fiiller",
      es: "buscar", tr: "aramak", en: '',
      exEs: "Busco trabajo; busqué por todas partes.", exTr: '', exEn: '',
      keywords: ["busco", "buscas", "busca", "buscamos", "buscan", "busqué", "buscado"],
    },
    {
      id: "ds1_s2_038", level: "A1", topic: "ds1_temel_fiiller",
      es: "esperar", tr: "beklemek, ummak", en: '',
      exEs: "Te espero fuera; espero que vengas.", exTr: '', exEn: '',
      keywords: ["espero", "esperas", "espera", "esperamos", "esperan", "esperé", "esperado"],
    },
    {
      id: "ds1_s2_039", level: "A1", topic: "ds1_temel_fiiller",
      es: "entrar", tr: "girmek", en: '',
      exEs: "Entro en la tienda; entró sin llamar.", exTr: '', exEn: '',
      keywords: ["entro", "entras", "entra", "entramos", "entran", "entré", "entrado"],
    },
    {
      id: "ds1_s2_040", level: "A1", topic: "ds1_temel_fiiller",
      es: "volver", tr: "geri dönmek", en: '',
      exEs: "Vuelvo enseguida; ha vuelto a casa.", exTr: '', exEn: '',
      keywords: ["vuelvo", "vuelves", "vuelve", "volvemos", "vuelven", "volví", "vuelto"],
    },
    {
      id: "ds1_s2_041", level: "A1", topic: "ds1_temel_fiiller",
      es: "empezar", tr: "başlamak", en: '',
      exEs: "Empiezo hoy; la clase empezó tarde.", exTr: '', exEn: '',
      keywords: ["empiezo", "empiezas", "empieza", "empezamos", "empiezan", "empecé", "empezado"],
    },
    {
      id: "ds1_s2_042", level: "A1", topic: "ds1_temel_fiiller",
      es: "comenzar", tr: "başlamak", en: '',
      exEs: "Comienza el juego; comenzamos ya.", exTr: '', exEn: '',
      keywords: ["comienzo", "comienzas", "comienza", "comenzamos", "comienzan", "comencé", "comenzado"],
    },
    {
      id: "ds1_s2_043", level: "A1", topic: "ds1_temel_fiiller",
      es: "terminar", tr: "bitirmek", en: '',
      exEs: "Termino pronto; ya hemos terminado.", exTr: '', exEn: '',
      keywords: ["termino", "terminas", "termina", "terminamos", "terminan", "terminé", "terminado"],
    },
    {
      id: "ds1_s2_044", level: "A1", topic: "ds1_temel_fiiller",
      es: "acabar", tr: "bitirmek, tükenmek", en: '',
      exEs: "Acabo de llegar; se acabó el tiempo.", exTr: '', exEn: '',
      keywords: ["acabo", "acabas", "acaba", "acabamos", "acaban", "acabé", "acabado"],
    },
    {
      id: "ds1_s2_045", level: "A1", topic: "ds1_temel_fiiller",
      es: "leer", tr: "okumak", en: '',
      exEs: "Leo un libro; leyó toda la carta.", exTr: '', exEn: '',
      keywords: ["leo", "lees", "lee", "leemos", "leen", "leí", "leyó", "leído"],
    },
    {
      id: "ds1_s2_046", level: "A1", topic: "ds1_temel_fiiller",
      es: "escribir", tr: "yazmak", en: '',
      exEs: "Escribo un mensaje; está escrito aquí.", exTr: '', exEn: '',
      keywords: ["escribo", "escribes", "escribe", "escribimos", "escriben", "escribí", "escrito"],
    },
    {
      id: "ds1_s2_047", level: "A1", topic: "ds1_temel_fiiller",
      es: "aprender", tr: "öğrenmek", en: '',
      exEs: "Aprendo rápido; hemos aprendido mucho.", exTr: '', exEn: '',
      keywords: ["aprendo", "aprendes", "aprende", "aprendemos", "aprenden", "aprendí", "aprendido"],
    },
    {
      id: "ds1_s2_048", level: "A1", topic: "ds1_temel_fiiller",
      es: "enseñar", tr: "öğretmek", en: '',
      exEs: "Enseño idiomas; me enseñó la ciudad.", exTr: '', exEn: '',
      keywords: ["enseño", "enseñas", "enseña", "enseñamos", "enseñan", "enseñé", "enseñado"],
    },
    {
      id: "ds1_s2_049", level: "A1", topic: "ds1_temel_fiiller",
      es: "estudiar", tr: "ders çalışmak", en: '',
      exEs: "Estudio medicina; estudió en Madrid.", exTr: '', exEn: '',
      keywords: ["estudio", "estudias", "estudia", "estudiamos", "estudian", "estudié", "estudiado"],
    },
    {
      id: "ds1_s2_050", level: "A1", topic: "ds1_temel_fiiller",
      es: "entender", tr: "anlamak", en: '',
      exEs: "No entiendo nada; ¿me entiendes?", exTr: '', exEn: '',
      keywords: ["entiendo", "entiendes", "entiende", "entendemos", "entienden", "entendí", "entendido"],
    },
    {
      id: "ds1_s2_051", level: "A1", topic: "ds1_temel_fiiller",
      es: "comprender", tr: "kavramak", en: '',
      exEs: "Comprendo tu situación; todo comprendido.", exTr: '', exEn: '',
      keywords: ["comprendo", "comprendes", "comprende", "comprendemos", "comprenden", "comprendí", "comprendido"],
    },
    {
      id: "ds1_s2_052", level: "A1", topic: "ds1_temel_fiiller",
      es: "recordar", tr: "hatırlamak", en: '',
      exEs: "Recuerdo tu cara; no lo recordé.", exTr: '', exEn: '',
      keywords: ["recuerdo", "recuerdas", "recuerda", "recordamos", "recuerdan", "recordé", "recordado"],
    },
    {
      id: "ds1_s2_053", level: "A1", topic: "ds1_temel_fiiller",
      es: "olvidar", tr: "unutmak", en: '',
      exEs: "Siempre olvido las llaves; no me olvides.", exTr: '', exEn: '',
      keywords: ["olvido", "olvidas", "olvida", "olvidamos", "olvidan", "olvidé", "olvidado"],
    },
    {
      id: "ds1_s2_054", level: "A1", topic: "ds1_temel_fiiller",
      es: "trabajar", tr: "çalışmak", en: '',
      exEs: "Trabajo mucho; trabajó toda la noche.", exTr: '', exEn: '',
      keywords: ["trabajo", "trabajas", "trabaja", "trabajamos", "trabajan", "trabajé", "trabajado"],
    },
    {
      id: "ds1_s2_055", level: "A1", topic: "ds1_temel_fiiller",
      es: "descansar", tr: "dinlenmek", en: '',
      exEs: "Descanso el domingo; descansa un poco.", exTr: '', exEn: '',
      keywords: ["descanso", "descansas", "descansa", "descansamos", "descansan", "descansé", "descansado"],
    },
    {
      id: "ds1_s2_056", level: "A1", topic: "ds1_temel_fiiller",
      es: "comer", tr: "yemek yemek", en: '',
      exEs: "Comemos juntos; comí demasiado.", exTr: '', exEn: '',
      keywords: ["como", "comes", "come", "comemos", "comen", "comí", "comido"],
    },
    {
      id: "ds1_s2_057", level: "A1", topic: "ds1_temel_fiiller",
      es: "beber", tr: "içmek", en: '',
      exEs: "Bebo agua; bebieron mucho vino.", exTr: '', exEn: '',
      keywords: ["bebo", "bebes", "bebe", "bebemos", "beben", "bebí", "bebido"],
    },
    {
      id: "ds1_s2_058", level: "A1", topic: "ds1_temel_fiiller",
      es: "cocinar", tr: "pişirmek", en: '',
      exEs: "Cocino pasta; cocinó muy rico.", exTr: '', exEn: '',
      keywords: ["cocino", "cocinas", "cocina", "cocinamos", "cocinan", "cociné", "cocinado"],
    },
    {
      id: "ds1_s2_059", level: "A1", topic: "ds1_temel_fiiller",
      es: "comprar", tr: "satın almak", en: '',
      exEs: "Compro pan; compramos una casa.", exTr: '', exEn: '',
      keywords: ["compro", "compras", "compra", "compramos", "compran", "compré", "comprado"],
    },
    {
      id: "ds1_s2_060", level: "A1", topic: "ds1_temel_fiiller",
      es: "vender", tr: "satmak", en: '',
      exEs: "Vendo mi coche; lo vendió barato.", exTr: '', exEn: '',
      keywords: ["vendo", "vendes", "vende", "vendemos", "venden", "vendí", "vendido"],
    },
    {
      id: "ds1_s2_061", level: "A1", topic: "ds1_temel_fiiller",
      es: "pagar", tr: "ödemek", en: '',
      exEs: "Pago yo; pagué con tarjeta.", exTr: '', exEn: '',
      keywords: ["pago", "pagas", "paga", "pagamos", "pagan", "pagué", "pagado"],
    },
    {
      id: "ds1_s2_062", level: "A1", topic: "ds1_temel_fiiller",
      es: "costar", tr: "mal olmak", en: '',
      exEs: "Cuesta diez euros; me costó mucho esfuerzo.", exTr: '', exEn: '',
      keywords: ["cuesta", "cuestan", "costó", "costado"],
    },
    {
      id: "ds1_s2_063", level: "A1", topic: "ds1_temel_fiiller",
      es: "abrir", tr: "açmak", en: '',
      exEs: "Abro la puerta; la tienda está abierta.", exTr: '', exEn: '',
      keywords: ["abro", "abres", "abre", "abrimos", "abren", "abrí", "abierto"],
    },
    {
      id: "ds1_s2_064", level: "A1", topic: "ds1_temel_fiiller",
      es: "cerrar", tr: "kapatmak", en: '',
      exEs: "Cierro la ventana; está cerrado hoy.", exTr: '', exEn: '',
      keywords: ["cierro", "cierras", "cierra", "cerramos", "cierran", "cerré", "cerrado"],
    },
    {
      id: "ds1_s2_065", level: "A1", topic: "ds1_temel_fiiller",
      es: "jugar", tr: "oynamak", en: '',
      exEs: "Juego al fútbol; jugamos bien.", exTr: '', exEn: '',
      keywords: ["juego", "juegas", "juega", "jugamos", "juegan", "jugué", "jugado"],
    },
    {
      id: "ds1_s2_066", level: "A1", topic: "ds1_temel_fiiller",
      es: "correr", tr: "koşmak", en: '',
      exEs: "Corro cada mañana; corrió rápido.", exTr: '', exEn: '',
      keywords: ["corro", "corres", "corre", "corremos", "corren", "corrí", "corrido"],
    },
    {
      id: "ds1_s2_067", level: "A1", topic: "ds1_temel_fiiller",
      es: "caminar", tr: "yürümek", en: '',
      exEs: "Camino por el parque; caminamos mucho.", exTr: '', exEn: '',
      keywords: ["camino", "caminas", "camina", "caminamos", "caminan", "caminé", "caminado"],
    },
    {
      id: "ds1_s2_068", level: "A1", topic: "ds1_temel_fiiller",
      es: "andar", tr: "yürümek, dolaşmak", en: '',
      exEs: "¿Cómo andas? Anduvimos por el centro.", exTr: '', exEn: '',
      keywords: ["ando", "andas", "anda", "andamos", "andan", "anduve", "anduvo", "andado"],
    },
    {
      id: "ds1_s2_069", level: "A1", topic: "ds1_temel_fiiller",
      es: "subir", tr: "çıkmak, binmek", en: '',
      exEs: "Subo las escaleras; subió al coche.", exTr: '', exEn: '',
      keywords: ["subo", "subes", "sube", "subimos", "suben", "subí", "subido"],
    },
    {
      id: "ds1_s2_070", level: "A1", topic: "ds1_temel_fiiller",
      es: "bajar", tr: "inmek, indirmek", en: '',
      exEs: "Bajo ahora; bajaron los precios.", exTr: '', exEn: '',
      keywords: ["bajo", "bajas", "baja", "bajamos", "bajan", "bajé", "bajado"],
    },
    {
      id: "ds1_s2_071", level: "A1", topic: "ds1_temel_fiiller",
      es: "dormir", tr: "uyumak", en: '',
      exEs: "Duermo ocho horas; durmió bien.", exTr: '', exEn: '',
      keywords: ["duermo", "duermes", "duerme", "dormimos", "duermen", "dormí", "durmió", "dormido"],
    },
    {
      id: "ds1_s2_072", level: "A1", topic: "ds1_temel_fiiller",
      es: "despertar", tr: "uyanmak", en: '',
      exEs: "Me despierto temprano; despertó tarde.", exTr: '', exEn: '',
      keywords: ["despierto", "despiertas", "despierta", "despertamos", "despiertan", "desperté", "despertado"],
    },
    {
      id: "ds1_s2_073", level: "A1", topic: "ds1_temel_fiiller",
      es: "levantarse", tr: "kalkmak", en: '',
      exEs: "Me levanto a las siete.", exTr: '', exEn: '',
      keywords: ["me levanto", "te levantas", "se levanta", "me levanté", "levantado"],
    },
    {
      id: "ds1_s2_074", level: "A1", topic: "ds1_temel_fiiller",
      es: "sentarse", tr: "oturmak", en: '',
      exEs: "Siéntate aquí, por favor.", exTr: '', exEn: '',
      keywords: ["me siento", "te sientas", "se sienta", "me senté", "sentado"],
    },
    {
      id: "ds1_s2_075", level: "A1", topic: "ds1_temel_fiiller",
      es: "vestirse", tr: "giyinmek", en: '',
      exEs: "Me visto rápido; está bien vestido.", exTr: '', exEn: '',
      keywords: ["me visto", "te vistes", "se viste", "me vestí", "vestido"],
    },
    {
      id: "ds1_s2_076", level: "A1", topic: "ds1_temel_fiiller",
      es: "ducharse", tr: "duş almak", en: '',
      exEs: "Me ducho con agua fría.", exTr: '', exEn: '',
      keywords: ["me ducho", "te duchas", "se ducha", "me duché", "duchado"],
    },
    {
      id: "ds1_s2_077", level: "A1", topic: "ds1_temel_fiiller",
      es: "lavar", tr: "yıkamak", en: '',
      exEs: "Lavo la ropa; me lavo las manos.", exTr: '', exEn: '',
      keywords: ["lavo", "lavas", "lava", "lavamos", "lavan", "lavé", "lavado"],
    },
    {
      id: "ds1_s2_078", level: "A1", topic: "ds1_temel_fiiller",
      es: "limpiar", tr: "temizlemek", en: '',
      exEs: "Limpio la cocina; está todo limpio.", exTr: '', exEn: '',
      keywords: ["limpio", "limpias", "limpia", "limpiamos", "limpian", "limpié", "limpiado"],
    },
    {
      id: "ds1_s2_079", level: "A1", topic: "ds1_temel_fiiller",
      es: "reír", tr: "gülmek", en: '',
      exEs: "Me río mucho contigo; se rieron todos.", exTr: '', exEn: '',
      keywords: ["río", "ríes", "ríe", "reímos", "ríen", "reí", "rió", "reído"],
    },
    {
      id: "ds1_s2_080", level: "A1", topic: "ds1_temel_fiiller",
      es: "llorar", tr: "ağlamak", en: '',
      exEs: "No llores más; lloró de alegría.", exTr: '', exEn: '',
      keywords: ["lloro", "lloras", "llora", "lloramos", "lloran", "lloré", "llorado"],
    },
    {
      id: "ds1_s2_081", level: "A1", topic: "ds1_temel_fiiller",
      es: "ayudar", tr: "yardım etmek", en: '',
      exEs: "Te ayudo; me ayudaron mucho.", exTr: '', exEn: '',
      keywords: ["ayudo", "ayudas", "ayuda", "ayudamos", "ayudan", "ayudé", "ayudado"],
    },
    {
      id: "ds1_s2_082", level: "A1", topic: "ds1_temel_fiiller",
      es: "necesitar", tr: "ihtiyaç duymak", en: '',
      exEs: "Necesito ayuda; necesitamos tiempo.", exTr: '', exEn: '',
      keywords: ["necesito", "necesitas", "necesita", "necesitamos", "necesitan", "necesité", "necesitado"],
    },
    {
      id: "ds1_s2_083", level: "A1", topic: "ds1_temel_fiiller",
      es: "gustar", tr: "hoşlanmak", en: '',
      exEs: "Me gusta el café; me gustan tus ojos.", exTr: '', exEn: '',
      keywords: ["me gusta", "te gusta", "le gusta", "nos gusta", "les gusta", "gustó"],
    },
    {
      id: "ds1_s2_084", level: "A1", topic: "ds1_temel_fiiller",
      es: "encantar", tr: "bayılmak", en: '',
      exEs: "Me encanta esta ciudad.", exTr: '', exEn: '',
      keywords: ["me encanta", "te encanta", "le encanta", "encantó"],
    },
    {
      id: "ds1_s2_085", level: "A1", topic: "ds1_temel_fiiller",
      es: "doler", tr: "ağrımak", en: '',
      exEs: "Me duele la cabeza; me duelen los pies.", exTr: '', exEn: '',
      keywords: ["duele", "duelen", "dolió", "dolido"],
    },
    {
      id: "ds1_s2_086", level: "A1", topic: "ds1_temel_fiiller",
      es: "faltar", tr: "eksik olmak, kalmak", en: '',
      exEs: "Falta sal; faltan cinco minutos.", exTr: '', exEn: '',
      keywords: ["falta", "faltan", "faltó", "faltado"],
    },
    {
      id: "ds1_s2_087", level: "A1", topic: "ds1_temel_fiiller",
      es: "sobrar", tr: "artmak, fazla gelmek", en: '',
      exEs: "Sobra comida; me sobra tiempo.", exTr: '', exEn: '',
      keywords: ["sobra", "sobran", "sobró", "sobrado"],
    },
    {
      id: "ds1_s2_088", level: "A1", topic: "ds1_temel_fiiller",
      es: "importar", tr: "önemli olmak", en: '',
      exEs: "No me importa; importa mucho.", exTr: '', exEn: '',
      keywords: ["importa", "importan", "importó", "importado"],
    },
    {
      id: "ds1_s2_089", level: "A1", topic: "ds1_temel_fiiller",
      es: "parecer", tr: "görünmek, benzemek", en: '',
      exEs: "Me parece bien; se parece a ti.", exTr: '', exEn: '',
      keywords: ["parezco", "pareces", "parece", "parecemos", "parecen", "parecía"],
    },
    {
      id: "ds1_s2_090", level: "A1", topic: "ds1_temel_fiiller",
      es: "conducir", tr: "araba sürmek", en: '',
      exEs: "Conduzco despacio; condujo toda la noche.", exTr: '', exEn: '',
      keywords: ["conduzco", "conduces", "conduce", "conducimos", "conducen", "conduje", "conducido"],
    },
    {
      id: "ds1_s2_091", level: "A1", topic: "ds1_temel_fiiller",
      es: "viajar", tr: "seyahat etmek", en: '',
      exEs: "Viajo mucho; viajamos por Europa.", exTr: '', exEn: '',
      keywords: ["viajo", "viajas", "viaja", "viajamos", "viajan", "viajé", "viajado"],
    },
    {
      id: "ds1_s2_092", level: "A1", topic: "ds1_temel_fiiller",
      es: "enviar", tr: "göndermek", en: '',
      exEs: "Te envío la foto; ya lo envié.", exTr: '', exEn: '',
      keywords: ["envío", "envías", "envía", "enviamos", "envían", "envié", "enviado"],
    },
    {
      id: "ds1_s2_093", level: "A1", topic: "ds1_temel_fiiller",
      es: "recibir", tr: "almak, teslim almak", en: '',
      exEs: "Recibo tu mensaje; recibió un premio.", exTr: '', exEn: '',
      keywords: ["recibo", "recibes", "recibe", "recibimos", "reciben", "recibí", "recibido"],
    },
    {
      id: "ds1_s2_094", level: "A1", topic: "ds1_temel_fiiller",
      es: "pedir", tr: "istemek, sipariş vermek", en: '',
      exEs: "Pido una cerveza; pidió perdón.", exTr: '', exEn: '',
      keywords: ["pido", "pides", "pide", "pedimos", "piden", "pedí", "pidió", "pedido"],
    },
    {
      id: "ds1_s2_095", level: "A1", topic: "ds1_temel_fiiller",
      es: "preguntar", tr: "sormak", en: '',
      exEs: "Te pregunto algo; preguntó por ti.", exTr: '', exEn: '',
      keywords: ["pregunto", "preguntas", "pregunta", "preguntamos", "preguntan", "pregunté", "preguntado"],
    },
    {
      id: "ds1_s2_096", level: "A1", topic: "ds1_temel_fiiller",
      es: "responder", tr: "cevap vermek", en: '',
      exEs: "No responde; respondió rápido.", exTr: '', exEn: '',
      keywords: ["respondo", "respondes", "responde", "respondemos", "responden", "respondí", "respondido"],
    },
    {
      id: "ds1_s2_097", level: "A1", topic: "ds1_temel_fiiller",
      es: "contestar", tr: "yanıtlamak", en: '',
      exEs: "Contesta el teléfono; no contestó.", exTr: '', exEn: '',
      keywords: ["contesto", "contestas", "contesta", "contestamos", "contestan", "contesté", "contestado"],
    },
    {
      id: "ds1_s2_098", level: "A1", topic: "ds1_temel_fiiller",
      es: "explicar", tr: "açıklamak", en: '',
      exEs: "Te explico ahora; lo explicó bien.", exTr: '', exEn: '',
      keywords: ["explico", "explicas", "explica", "explicamos", "explican", "expliqué", "explicado"],
    },
    {
      id: "ds1_s2_099", level: "A1", topic: "ds1_temel_fiiller",
      es: "repetir", tr: "tekrar etmek", en: '',
      exEs: "Repite por favor; lo repitió dos veces.", exTr: '', exEn: '',
      keywords: ["repito", "repites", "repite", "repetimos", "repiten", "repetí", "repitió", "repetido"],
    },
    {
      id: "ds1_s2_100", level: "A1", topic: "ds1_temel_fiiller",
      es: "cambiar", tr: "değiştirmek", en: '',
      exEs: "Cambio de ropa; has cambiado mucho.", exTr: '', exEn: '',
      keywords: ["cambio", "cambias", "cambia", "cambiamos", "cambian", "cambié", "cambiado"],
    },
    {
      id: "ds1_s2_101", level: "A1", topic: "ds1_temel_fiiller",
      es: "ganar", tr: "kazanmak", en: '',
      exEs: "Gano dinero; ganamos el partido.", exTr: '', exEn: '',
      keywords: ["gano", "ganas", "gana", "ganamos", "ganan", "gané", "ganado"],
    },
    {
      id: "ds1_s2_102", level: "A1", topic: "ds1_temel_fiiller",
      es: "perder", tr: "kaybetmek", en: '',
      exEs: "Pierdo el tren; perdió las llaves.", exTr: '', exEn: '',
      keywords: ["pierdo", "pierdes", "pierde", "perdemos", "pierden", "perdí", "perdido"],
    },
    {
      id: "ds1_s2_103", level: "A1", topic: "ds1_temel_fiiller",
      es: "pagar", tr: "ödemek", en: '',
      exEs: "Pago la cuenta; ya está pagado.", exTr: '', exEn: '',
      keywords: ["pago", "pagas", "paga", "pagamos", "pagan", "pagué", "pagado"],
    },
    {
      id: "ds1_s2_104", level: "A1", topic: "ds1_temel_fiiller",
      es: "gastar", tr: "harcamak", en: '',
      exEs: "Gasto poco; gastó todo su dinero.", exTr: '', exEn: '',
      keywords: ["gasto", "gastas", "gasta", "gastamos", "gastan", "gasté", "gastado"],
    },
    {
      id: "ds1_s2_105", level: "A1", topic: "ds1_temel_fiiller",
      es: "ahorrar", tr: "biriktirmek", en: '',
      exEs: "Ahorro para viajar.", exTr: '', exEn: '',
      keywords: ["ahorro", "ahorras", "ahorra", "ahorramos", "ahorran", "ahorré", "ahorrado"],
    },
    {
      id: "ds1_s2_106", level: "A1", topic: "ds1_temel_fiiller",
      es: "romper", tr: "kırmak", en: '',
      exEs: "Rompo el vaso; está roto.", exTr: '', exEn: '',
      keywords: ["rompo", "rompes", "rompe", "rompemos", "rompen", "rompí", "roto"],
    },
    {
      id: "ds1_s2_107", level: "A1", topic: "ds1_temel_fiiller",
      es: "arreglar", tr: "tamir etmek, düzeltmek", en: '',
      exEs: "Arreglo el coche; todo arreglado.", exTr: '', exEn: '',
      keywords: ["arreglo", "arreglas", "arregla", "arreglamos", "arreglan", "arreglé", "arreglado"],
    },
    {
      id: "ds1_s2_108", level: "A1", topic: "ds1_temel_fiiller",
      es: "cortar", tr: "kesmek", en: '',
      exEs: "Corto el pan; se cortó el dedo.", exTr: '', exEn: '',
      keywords: ["corto", "cortas", "corta", "cortamos", "cortan", "corté", "cortado"],
    },
    {
      id: "ds1_s2_109", level: "A1", topic: "ds1_temel_fiiller",
      es: "caer", tr: "düşmek", en: '',
      exEs: "Me caigo; cayó al suelo.", exTr: '', exEn: '',
      keywords: ["caigo", "caes", "cae", "caemos", "caen", "caí", "cayó", "caído"],
    },
    {
      id: "ds1_s2_110", level: "A1", topic: "ds1_temel_fiiller",
      es: "tirar", tr: "atmak, çekmek", en: '',
      exEs: "Tira la basura; tira de la puerta.", exTr: '', exEn: '',
      keywords: ["tiro", "tiras", "tira", "tiramos", "tiran", "tiré", "tirado"],
    },
    {
      id: "ds1_s2_111", level: "A1", topic: "ds1_temel_fiiller",
      es: "empujar", tr: "itmek", en: '',
      exEs: "Empuja fuerte para abrir.", exTr: '', exEn: '',
      keywords: ["empujo", "empujas", "empuja", "empujamos", "empujan", "empujé", "empujado"],
    },
    {
      id: "ds1_s2_112", level: "A1", topic: "ds1_temel_fiiller",
      es: "tocar", tr: "dokunmak, çalmak (enstrüman)", en: '',
      exEs: "Toco la guitarra; te toca a ti.", exTr: '', exEn: '',
      keywords: ["toco", "tocas", "toca", "tocamos", "tocan", "toqué", "tocado"],
    },
    {
      id: "ds1_s2_113", level: "A1", topic: "ds1_temel_fiiller",
      es: "bailar", tr: "dans etmek", en: '',
      exEs: "Bailamos salsa; baila muy bien.", exTr: '', exEn: '',
      keywords: ["bailo", "bailas", "baila", "bailamos", "bailan", "bailé", "bailado"],
    },
    {
      id: "ds1_s2_114", level: "A1", topic: "ds1_temel_fiiller",
      es: "cantar", tr: "şarkı söylemek", en: '',
      exEs: "Canto en la ducha; cantó una canción.", exTr: '', exEn: '',
      keywords: ["canto", "cantas", "canta", "cantamos", "cantan", "canté", "cantado"],
    },
    {
      id: "ds1_s2_115", level: "A1", topic: "ds1_temel_fiiller",
      es: "nadar", tr: "yüzmek", en: '',
      exEs: "Nado en el mar; nadamos juntos.", exTr: '', exEn: '',
      keywords: ["nado", "nadas", "nada", "nadamos", "nadan", "nadé", "nadado"],
    },
    {
      id: "ds1_s2_116", level: "A1", topic: "ds1_temel_fiiller",
      es: "volar", tr: "uçmak", en: '',
      exEs: "El pájaro vuela; volamos mañana.", exTr: '', exEn: '',
      keywords: ["vuelo", "vuelas", "vuela", "volamos", "vuelan", "volé", "volado"],
    },
    {
      id: "ds1_s3_001", level: "A1", topic: "ds1_insan",
      es: "persona", tr: "kişi", en: '',
      exEs: "Es una buena persona; hay diez personas.", exTr: '', exEn: '',
      keywords: ["personas", "personal", "personaje"],
    },
    {
      id: "ds1_s3_002", level: "A1", topic: "ds1_insan",
      es: "gente", tr: "insanlar", en: '',
      exEs: "Mucha gente vive en la ciudad.", exTr: '', exEn: '',
      keywords: ["gentes"],
    },
    {
      id: "ds1_s3_003", level: "A1", topic: "ds1_insan",
      es: "hombre", tr: "erkek, adam", en: '',
      exEs: "Ese hombre es alto; los hombres hablan.", exTr: '', exEn: '',
      keywords: ["hombres", "hombría"],
    },
    {
      id: "ds1_s3_004", level: "A1", topic: "ds1_insan",
      es: "mujer", tr: "kadın", en: '',
      exEs: "Esa mujer es inteligente; las mujeres trabajan.", exTr: '', exEn: '',
      keywords: ["mujeres", "mujeriego"],
    },
    {
      id: "ds1_s3_005", level: "A1", topic: "ds1_insan",
      es: "niño", tr: "çocuk", en: '',
      exEs: "El niño juega; las niñas estudian.", exTr: '', exEn: '',
      keywords: ["niña", "niños", "niñas", "niñez"],
    },
    {
      id: "ds1_s3_006", level: "A1", topic: "ds1_insan",
      es: "joven", tr: "genç", en: '',
      exEs: "Es muy joven; los jóvenes salen hoy.", exTr: '', exEn: '',
      keywords: ["jóvenes", "juventud"],
    },
    {
      id: "ds1_s3_007", level: "A1", topic: "ds1_insan",
      es: "adulto", tr: "yetişkin", en: '',
      exEs: "Ya eres un adulto responsable.", exTr: '', exEn: '',
      keywords: ["adulta", "adultos", "adultez"],
    },
    {
      id: "ds1_s3_008", level: "A1", topic: "ds1_insan",
      es: "anciano", tr: "yaşlı", en: '',
      exEs: "Ayudo a los ancianos del barrio.", exTr: '', exEn: '',
      keywords: ["anciana", "ancianos", "ancianas"],
    },
    {
      id: "ds1_s3_009", level: "A1", topic: "ds1_insan",
      es: "padre", tr: "baba", en: '',
      exEs: "Mi padre y mi madre viven juntos.", exTr: '', exEn: '',
      keywords: ["madre (anne)", "padres (ebeveynler)"],
    },
    {
      id: "ds1_s3_010", level: "A1", topic: "ds1_insan",
      es: "hijo", tr: "evlat", en: '',
      exEs: "Tengo un hijo y dos hijas.", exTr: '', exEn: '',
      keywords: ["hija", "hijos", "hijas"],
    },
    {
      id: "ds1_s3_011", level: "A1", topic: "ds1_insan",
      es: "hermano", tr: "kardeş", en: '',
      exEs: "Mi hermano mayor y mi hermana menor.", exTr: '', exEn: '',
      keywords: ["hermana", "hermanos", "hermanas"],
    },
    {
      id: "ds1_s3_012", level: "A1", topic: "ds1_insan",
      es: "abuelo", tr: "dede", en: '',
      exEs: "Mis abuelos tienen ochenta años.", exTr: '', exEn: '',
      keywords: ["abuela (büyükanne)", "abuelos", "abuelas"],
    },
    {
      id: "ds1_s3_013", level: "A1", topic: "ds1_insan",
      es: "nieto", tr: "torun", en: '',
      exEs: "El nieto visita a su abuela.", exTr: '', exEn: '',
      keywords: ["nieta", "nietos", "nietas"],
    },
    {
      id: "ds1_s3_014", level: "A1", topic: "ds1_insan",
      es: "tío", tr: "amca, dayı", en: '',
      exEs: "Mi tío vive en Barcelona.", exTr: '', exEn: '',
      keywords: ["tía (hala", "teyze)", "tíos", "tías"],
    },
    {
      id: "ds1_s3_015", level: "A1", topic: "ds1_insan",
      es: "primo", tr: "kuzen", en: '',
      exEs: "Mis primos vienen este verano.", exTr: '', exEn: '',
      keywords: ["prima", "primos", "primas"],
    },
    {
      id: "ds1_s3_016", level: "A1", topic: "ds1_insan",
      es: "sobrino", tr: "yeğen", en: '',
      exEs: "Mi sobrina es muy simpática.", exTr: '', exEn: '',
      keywords: ["sobrina", "sobrinos", "sobrinas"],
    },
    {
      id: "ds1_s3_017", level: "A1", topic: "ds1_insan",
      es: "esposo", tr: "eş, koca", en: '',
      exEs: "Su esposo trabaja en el banco.", exTr: '', exEn: '',
      keywords: ["esposa (karı)", "esposos"],
    },
    {
      id: "ds1_s3_018", level: "A1", topic: "ds1_insan",
      es: "novio", tr: "sevgili, nişanlı", en: '',
      exEs: "Ella es mi novia; somos novios.", exTr: '', exEn: '',
      keywords: ["novia", "novios", "novias"],
    },
    {
      id: "ds1_s3_019", level: "A1", topic: "ds1_insan",
      es: "vecino", tr: "komşu", en: '',
      exEs: "El vecino de arriba hace ruido.", exTr: '', exEn: '',
      keywords: ["vecina", "vecinos", "vecinas"],
    },
    {
      id: "ds1_s3_020", level: "A1", topic: "ds1_insan",
      es: "cuerpo", tr: "vücut", en: '',
      exEs: "Tiene buen cuerpo; cuida tu cuerpo.", exTr: '', exEn: '',
      keywords: ["cuerpos", "corporal"],
    },
    {
      id: "ds1_s3_021", level: "A1", topic: "ds1_insan",
      es: "cabeza", tr: "baş, kafa", en: '',
      exEs: "Me duele la cabeza hoy.", exTr: '', exEn: '',
      keywords: ["cabezas", "cabezazo"],
    },
    {
      id: "ds1_s3_022", level: "A1", topic: "ds1_insan",
      es: "cara", tr: "yüz", en: '',
      exEs: "Tienes una cara muy bonita.", exTr: '', exEn: '',
      keywords: ["caras", "caradura"],
    },
    {
      id: "ds1_s3_023", level: "A1", topic: "ds1_insan",
      es: "pelo", tr: "saç", en: '',
      exEs: "Tiene el pelo largo y negro.", exTr: '', exEn: '',
      keywords: ["pelos", "peludo"],
    },
    {
      id: "ds1_s3_024", level: "A1", topic: "ds1_insan",
      es: "ojo", tr: "göz", en: '',
      exEs: "Tus ojos son verdes; cierra los ojos.", exTr: '', exEn: '',
      keywords: ["ojos", "ojera", "mirada"],
    },
    {
      id: "ds1_s3_025", level: "A1", topic: "ds1_insan",
      es: "oreja", tr: "kulak", en: '',
      exEs: "Tengo frío en las orejas.", exTr: '', exEn: '',
      keywords: ["orejas", "oído (iç kulak", "duyma)"],
    },
    {
      id: "ds1_s3_026", level: "A1", topic: "ds1_insan",
      es: "nariz", tr: "burun", en: '',
      exEs: "Tiene la nariz pequeña.", exTr: '', exEn: '',
      keywords: ["narices"],
    },
    {
      id: "ds1_s3_027", level: "A1", topic: "ds1_insan",
      es: "boca", tr: "ağız", en: '',
      exEs: "Abre la boca; cierra la boca.", exTr: '', exEn: '',
      keywords: ["bocas", "bocado"],
    },
    {
      id: "ds1_s3_028", level: "A1", topic: "ds1_insan",
      es: "diente", tr: "diş", en: '',
      exEs: "Me lavo los dientes cada día.", exTr: '', exEn: '',
      keywords: ["dientes", "muela (azı dişi)"],
    },
    {
      id: "ds1_s3_029", level: "A1", topic: "ds1_insan",
      es: "lengua", tr: "dil", en: '',
      exEs: "Habla tres lenguas; se mordió la lengua.", exTr: '', exEn: '',
      keywords: ["lenguas", "lenguaje"],
    },
    {
      id: "ds1_s3_030", level: "A1", topic: "ds1_insan",
      es: "cuello", tr: "boyun", en: '',
      exEs: "Me duele el cuello y la garganta.", exTr: '', exEn: '',
      keywords: ["cuellos", "garganta (boğaz)"],
    },
    {
      id: "ds1_s3_031", level: "A1", topic: "ds1_insan",
      es: "hombro", tr: "omuz", en: '',
      exEs: "Me duele el hombro derecho.", exTr: '', exEn: '',
      keywords: ["hombros"],
    },
    {
      id: "ds1_s3_032", level: "A1", topic: "ds1_insan",
      es: "brazo", tr: "kol", en: '',
      exEs: "Dame un abrazo; tiene brazos fuertes.", exTr: '', exEn: '',
      keywords: ["brazos", "abrazo (sarılma)"],
    },
    {
      id: "ds1_s3_033", level: "A1", topic: "ds1_insan",
      es: "mano", tr: "el", en: '',
      exEs: "Dame la mano; lávate las manos.", exTr: '', exEn: '',
      keywords: ["manos", "manotazo"],
    },
    {
      id: "ds1_s3_034", level: "A1", topic: "ds1_insan",
      es: "dedo", tr: "parmak", en: '',
      exEs: "Tengo cinco dedos en cada mano.", exTr: '', exEn: '',
      keywords: ["dedos", "uña (tırnak)"],
    },
    {
      id: "ds1_s3_035", level: "A1", topic: "ds1_insan",
      es: "pecho", tr: "göğüs", en: '',
      exEs: "Le late fuerte el corazón en el pecho.", exTr: '', exEn: '',
      keywords: ["pechos", "corazón (kalp)"],
    },
    {
      id: "ds1_s3_036", level: "A1", topic: "ds1_insan",
      es: "espalda", tr: "sırt", en: '',
      exEs: "Me duele la espalda de trabajar.", exTr: '', exEn: '',
      keywords: ["espaldas"],
    },
    {
      id: "ds1_s3_037", level: "A1", topic: "ds1_insan",
      es: "estómago", tr: "mide", en: '',
      exEs: "Tengo el estómago lleno.", exTr: '', exEn: '',
      keywords: ["estómagos", "barriga (karın)"],
    },
    {
      id: "ds1_s3_038", level: "A1", topic: "ds1_insan",
      es: "pierna", tr: "bacak", en: '',
      exEs: "Tiene las piernas largas.", exTr: '', exEn: '',
      keywords: ["piernas", "rodilla (diz)"],
    },
    {
      id: "ds1_s3_039", level: "A1", topic: "ds1_insan",
      es: "pie", tr: "ayak", en: '',
      exEs: "Voy a pie; me duelen los pies.", exTr: '', exEn: '',
      keywords: ["pies", "tobillo (ayak bileği)"],
    },
    {
      id: "ds1_s3_040", level: "A1", topic: "ds1_insan",
      es: "piel", tr: "cilt, deri", en: '',
      exEs: "Tiene la piel muy suave.", exTr: '', exEn: '',
      keywords: ["pieles"],
    },
    {
      id: "ds1_s3_041", level: "A1", topic: "ds1_insan",
      es: "sangre", tr: "kan", en: '',
      exEs: "Tiene sangre fría; le sale sangre.", exTr: '', exEn: '',
      keywords: ["sangres", "sangrar (kanamak)"],
    },
    {
      id: "ds1_s3_042", level: "A1", topic: "ds1_insan",
      es: "hueso", tr: "kemik", en: '',
      exEs: "Se rompió un hueso de la pierna.", exTr: '', exEn: '',
      keywords: ["huesos"],
    },
    {
      id: "ds1_s3_043", level: "A1", topic: "ds1_insan",
      es: "salud", tr: "sağlık", en: '',
      exEs: "La salud es lo más importante.", exTr: '', exEn: '',
      keywords: ["saludable (sağlıklı)"],
    },
    {
      id: "ds1_s3_044", level: "A1", topic: "ds1_insan",
      es: "enfermedad", tr: "hastalık", en: '',
      exEs: "Es una enfermedad grave; está enfermo.", exTr: '', exEn: '',
      keywords: ["enfermo", "enferma", "enfermos"],
    },
    {
      id: "ds1_s3_045", level: "A1", topic: "ds1_insan",
      es: "dolor", tr: "ağrı, acı", en: '',
      exEs: "Siento un dolor fuerte aquí.", exTr: '', exEn: '',
      keywords: ["dolores", "doloroso"],
    },
    {
      id: "ds1_s3_046", level: "A1", topic: "ds1_insan",
      es: "fiebre", tr: "ateş", en: '',
      exEs: "El niño tiene mucha fiebre.", exTr: '', exEn: '',
      keywords: ["fiebres"],
    },
    {
      id: "ds1_s3_047", level: "A1", topic: "ds1_insan",
      es: "medicina", tr: "ilaç, tıp", en: '',
      exEs: "Toma esta medicina cada ocho horas.", exTr: '', exEn: '',
      keywords: ["medicinas", "médico (doktor)"],
    },
    {
      id: "ds1_s3_048", level: "A1", topic: "ds1_insan",
      es: "hospital", tr: "hastane", en: '',
      exEs: "Está en el hospital desde ayer.", exTr: '', exEn: '',
      keywords: ["hospitales", "clínica"],
    },
    {
      id: "ds1_s4_001", level: "A1", topic: "ds1_ev",
      es: "casa", tr: "ev", en: '',
      exEs: "Mi casa es tu casa; volvemos al hogar.", exTr: '', exEn: '',
      keywords: ["casas", "casero", "hogar (yuva)"],
    },
    {
      id: "ds1_s4_002", level: "A1", topic: "ds1_ev",
      es: "piso", tr: "daire, kat", en: '',
      exEs: "Vivo en el tercer piso.", exTr: '', exEn: '',
      keywords: ["pisos", "apartamento"],
    },
    {
      id: "ds1_s4_003", level: "A1", topic: "ds1_ev",
      es: "edificio", tr: "bina", en: '',
      exEs: "Es un edificio muy moderno.", exTr: '', exEn: '',
      keywords: ["edificios"],
    },
    {
      id: "ds1_s4_004", level: "A1", topic: "ds1_ev",
      es: "habitación", tr: "oda", en: '',
      exEs: "La habitación tiene dos camas.", exTr: '', exEn: '',
      keywords: ["habitaciones", "cuarto"],
    },
    {
      id: "ds1_s4_005", level: "A1", topic: "ds1_ev",
      es: "salón", tr: "salon", en: '',
      exEs: "Estamos viendo la tele en el salón.", exTr: '', exEn: '',
      keywords: ["salones", "sala"],
    },
    {
      id: "ds1_s4_006", level: "A1", topic: "ds1_ev",
      es: "cocina", tr: "mutfak", en: '',
      exEs: "La cocina es grande y limpia.", exTr: '', exEn: '',
      keywords: ["cocinas", "cocinero"],
    },
    {
      id: "ds1_s4_007", level: "A1", topic: "ds1_ev",
      es: "baño", tr: "banyo", en: '',
      exEs: "¿Dónde está el baño, por favor?", exTr: '', exEn: '',
      keywords: ["baños", "aseo (tuvalet)"],
    },
    {
      id: "ds1_s4_008", level: "A1", topic: "ds1_ev",
      es: "dormitorio", tr: "yatak odası", en: '',
      exEs: "Voy al dormitorio a descansar.", exTr: '', exEn: '',
      keywords: ["dormitorios"],
    },
    {
      id: "ds1_s4_009", level: "A1", topic: "ds1_ev",
      es: "jardín", tr: "bahçe", en: '',
      exEs: "Hay flores en el jardín.", exTr: '', exEn: '',
      keywords: ["jardines", "jardinero"],
    },
    {
      id: "ds1_s4_010", level: "A1", topic: "ds1_ev",
      es: "puerta", tr: "kapı", en: '',
      exEs: "Abre la puerta; cierra la puerta.", exTr: '', exEn: '',
      keywords: ["puertas", "portero"],
    },
    {
      id: "ds1_s4_011", level: "A1", topic: "ds1_ev",
      es: "ventana", tr: "pencere", en: '',
      exEs: "Mira por la ventana.", exTr: '', exEn: '',
      keywords: ["ventanas"],
    },
    {
      id: "ds1_s4_012", level: "A1", topic: "ds1_ev",
      es: "pared", tr: "duvar", en: '',
      exEs: "La pared es de color blanco.", exTr: '', exEn: '',
      keywords: ["paredes", "muro"],
    },
    {
      id: "ds1_s4_013", level: "A1", topic: "ds1_ev",
      es: "techo", tr: "tavan, çatı", en: '',
      exEs: "El techo es muy alto.", exTr: '', exEn: '',
      keywords: ["techos", "tejado"],
    },
    {
      id: "ds1_s4_014", level: "A1", topic: "ds1_ev",
      es: "suelo", tr: "zemin, yer", en: '',
      exEs: "El libro cayó al suelo.", exTr: '', exEn: '',
      keywords: ["suelos"],
    },
    {
      id: "ds1_s4_015", level: "A1", topic: "ds1_ev",
      es: "escalera", tr: "merdiven", en: '',
      exEs: "Sube por la escalera.", exTr: '', exEn: '',
      keywords: ["escaleras"],
    },
    {
      id: "ds1_s4_016", level: "A1", topic: "ds1_ev",
      es: "llave", tr: "anahtar", en: '',
      exEs: "Perdí las llaves de casa.", exTr: '', exEn: '',
      keywords: ["llaves", "llavero"],
    },
    {
      id: "ds1_s4_017", level: "A1", topic: "ds1_ev",
      es: "luz", tr: "ışık, elektrik", en: '',
      exEs: "Enciende la luz; no hay luz.", exTr: '', exEn: '',
      keywords: ["luces", "apagar", "encender"],
    },
    {
      id: "ds1_s4_018", level: "A1", topic: "ds1_ev",
      es: "mesa", tr: "masa", en: '',
      exEs: "Pon los platos en la mesa.", exTr: '', exEn: '',
      keywords: ["mesas", "mesita"],
    },
    {
      id: "ds1_s4_019", level: "A1", topic: "ds1_ev",
      es: "silla", tr: "sandalye", en: '',
      exEs: "Siéntate en esa silla.", exTr: '', exEn: '',
      keywords: ["sillas", "sillón (koltuk)"],
    },
    {
      id: "ds1_s4_020", level: "A1", topic: "ds1_ev",
      es: "sofá", tr: "kanepe", en: '',
      exEs: "Duermo en el sofá.", exTr: '', exEn: '',
      keywords: ["sofás"],
    },
    {
      id: "ds1_s4_021", level: "A1", topic: "ds1_ev",
      es: "cama", tr: "yatak", en: '',
      exEs: "Voy a la cama; haz la cama.", exTr: '', exEn: '',
      keywords: ["camas", "sábana (çarşaf)"],
    },
    {
      id: "ds1_s4_022", level: "A1", topic: "ds1_ev",
      es: "almohada", tr: "yastık", en: '',
      exEs: "Necesito una almohada suave.", exTr: '', exEn: '',
      keywords: ["almohadas"],
    },
    {
      id: "ds1_s4_023", level: "A1", topic: "ds1_ev",
      es: "armario", tr: "dolap", en: '',
      exEs: "La ropa está en el armario.", exTr: '', exEn: '',
      keywords: ["armarios"],
    },
    {
      id: "ds1_s4_024", level: "A1", topic: "ds1_ev",
      es: "estante", tr: "raf", en: '',
      exEs: "Pon los libros en el estante.", exTr: '', exEn: '',
      keywords: ["estantes", "estantería"],
    },
    {
      id: "ds1_s4_025", level: "A1", topic: "ds1_ev",
      es: "espejo", tr: "ayna", en: '',
      exEs: "Se mira en el espejo.", exTr: '', exEn: '',
      keywords: ["espejos"],
    },
    {
      id: "ds1_s4_026", level: "A1", topic: "ds1_ev",
      es: "reloj", tr: "saat", en: '',
      exEs: "Miro el reloj; es tarde.", exTr: '', exEn: '',
      keywords: ["relojes"],
    },
    {
      id: "ds1_s4_027", level: "A1", topic: "ds1_ev",
      es: "lámpara", tr: "lamba", en: '',
      exEs: "Enciende la lámpara de noche.", exTr: '', exEn: '',
      keywords: ["lámparas"],
    },
    {
      id: "ds1_s4_028", level: "A1", topic: "ds1_ev",
      es: "cuadro", tr: "tablo", en: '',
      exEs: "Ese cuadro es muy bonito.", exTr: '', exEn: '',
      keywords: ["cuadros", "pintura"],
    },
    {
      id: "ds1_s4_029", level: "A1", topic: "ds1_ev",
      es: "nevera", tr: "buzdolabı", en: '',
      exEs: "La leche está en la nevera.", exTr: '', exEn: '',
      keywords: ["neveras", "frigorífico"],
    },
    {
      id: "ds1_s4_030", level: "A1", topic: "ds1_ev",
      es: "horno", tr: "fırın", en: '',
      exEs: "El pollo está en el horno.", exTr: '', exEn: '',
      keywords: ["hornos", "microondas"],
    },
    {
      id: "ds1_s4_031", level: "A1", topic: "ds1_ev",
      es: "lavadora", tr: "çamaşır makinesi", en: '',
      exEs: "Pon la ropa en la lavadora.", exTr: '', exEn: '',
      keywords: ["lavadoras"],
    },
    {
      id: "ds1_s4_032", level: "A1", topic: "ds1_ev",
      es: "televisor", tr: "televizyon", en: '',
      exEs: "Apaga el televisor.", exTr: '', exEn: '',
      keywords: ["televisores", "tele"],
    },
    {
      id: "ds1_s4_033", level: "A1", topic: "ds1_ev",
      es: "plato", tr: "tabak", en: '',
      exEs: "Lava los platos sucios.", exTr: '', exEn: '',
      keywords: ["platos"],
    },
    {
      id: "ds1_s4_034", level: "A1", topic: "ds1_ev",
      es: "vaso", tr: "bardak", en: '',
      exEs: "Dame un vaso de agua.", exTr: '', exEn: '',
      keywords: ["vasos", "copa (kadeh)"],
    },
    {
      id: "ds1_s4_035", level: "A1", topic: "ds1_ev",
      es: "taza", tr: "fincan", en: '',
      exEs: "Una taza de café, por favor.", exTr: '', exEn: '',
      keywords: ["tazas"],
    },
    {
      id: "ds1_s4_036", level: "A1", topic: "ds1_ev",
      es: "botella", tr: "şişe", en: '',
      exEs: "Una botella de vino tinto.", exTr: '', exEn: '',
      keywords: ["botellas"],
    },
    {
      id: "ds1_s4_037", level: "A1", topic: "ds1_ev",
      es: "cuchara", tr: "kaşık", en: '',
      exEs: "Necesito una cuchara para la sopa.", exTr: '', exEn: '',
      keywords: ["cucharas", "cucharita"],
    },
    {
      id: "ds1_s4_038", level: "A1", topic: "ds1_ev",
      es: "tenedor", tr: "çatal", en: '',
      exEs: "Come con tenedor y cuchillo.", exTr: '', exEn: '',
      keywords: ["tenedores"],
    },
    {
      id: "ds1_s4_039", level: "A1", topic: "ds1_ev",
      es: "cuchillo", tr: "bıçak", en: '',
      exEs: "Este cuchillo no corta.", exTr: '', exEn: '',
      keywords: ["cuchillos"],
    },
    {
      id: "ds1_s4_040", level: "A1", topic: "ds1_ev",
      es: "servilleta", tr: "peçete", en: '',
      exEs: "Tráeme una servilleta.", exTr: '', exEn: '',
      keywords: ["servilletas"],
    },
    {
      id: "ds1_s4_041", level: "A1", topic: "ds1_ev",
      es: "ropa", tr: "giysi", en: '',
      exEs: "Compro ropa nueva hoy.", exTr: '', exEn: '',
      keywords: ["ropas", "vestimenta"],
    },
    {
      id: "ds1_s4_042", level: "A1", topic: "ds1_ev",
      es: "camisa", tr: "gömlek", en: '',
      exEs: "Lleva una camisa blanca.", exTr: '', exEn: '',
      keywords: ["camisas", "camiseta (tişört)"],
    },
    {
      id: "ds1_s4_043", level: "A1", topic: "ds1_ev",
      es: "pantalón", tr: "pantolon", en: '',
      exEs: "Me gustan tus pantalones.", exTr: '', exEn: '',
      keywords: ["pantalones", "vaqueros (kot)"],
    },
    {
      id: "ds1_s4_044", level: "A1", topic: "ds1_ev",
      es: "falda", tr: "etek", en: '',
      exEs: "Lleva una falda corta.", exTr: '', exEn: '',
      keywords: ["faldas"],
    },
    {
      id: "ds1_s4_045", level: "A1", topic: "ds1_ev",
      es: "vestido", tr: "elbise", en: '',
      exEs: "Qué vestido tan bonito llevas.", exTr: '', exEn: '',
      keywords: ["vestidos"],
    },
    {
      id: "ds1_s4_046", level: "A1", topic: "ds1_ev",
      es: "chaqueta", tr: "ceket", en: '',
      exEs: "Ponte la chaqueta, hace frío.", exTr: '', exEn: '',
      keywords: ["chaquetas"],
    },
    {
      id: "ds1_s4_047", level: "A1", topic: "ds1_ev",
      es: "abrigo", tr: "palto, mont", en: '',
      exEs: "Lleva un abrigo largo.", exTr: '', exEn: '',
      keywords: ["abrigos"],
    },
    {
      id: "ds1_s4_048", level: "A1", topic: "ds1_ev",
      es: "suéter", tr: "kazak", en: '',
      exEs: "Este suéter es muy caliente.", exTr: '', exEn: '',
      keywords: ["suéteres", "jersey"],
    },
    {
      id: "ds1_s4_049", level: "A1", topic: "ds1_ev",
      es: "zapato", tr: "ayakkabı", en: '',
      exEs: "Me gustan tus zapatos negros.", exTr: '', exEn: '',
      keywords: ["zapatos", "zapatilla (spor ayakkabı)"],
    },
    {
      id: "ds1_s4_050", level: "A1", topic: "ds1_ev",
      es: "bota", tr: "bot, çizme", en: '',
      exEs: "Lleva botas de cuero.", exTr: '', exEn: '',
      keywords: ["botas"],
    },
    {
      id: "ds1_s4_051", level: "A1", topic: "ds1_ev",
      es: "calcetín", tr: "çorap", en: '',
      exEs: "Ponte los calcetines.", exTr: '', exEn: '',
      keywords: ["calcetines"],
    },
    {
      id: "ds1_s4_052", level: "A1", topic: "ds1_ev",
      es: "sombrero", tr: "şapka", en: '',
      exEs: "Lleva un sombrero de sol.", exTr: '', exEn: '',
      keywords: ["sombreros", "gorra (kep)"],
    },
    {
      id: "ds1_s4_053", level: "A1", topic: "ds1_ev",
      es: "gafas", tr: "gözlük", en: '',
      exEs: "Necesito gafas para leer.", exTr: '', exEn: '',
      keywords: ["gafas de sol"],
    },
    {
      id: "ds1_s4_054", level: "A1", topic: "ds1_ev",
      es: "bolso", tr: "çanta", en: '',
      exEs: "Guarda el móvil en el bolso.", exTr: '', exEn: '',
      keywords: ["bolsos", "mochila (sırt çantası)"],
    },
    {
      id: "ds1_s4_055", level: "A1", topic: "ds1_ev",
      es: "blanco", tr: "beyaz", en: '',
      exEs: "La nieve es blanca; camisa blanca.", exTr: '', exEn: '',
      keywords: ["blanca", "blancos", "blancas"],
    },
    {
      id: "ds1_s4_056", level: "A1", topic: "ds1_ev",
      es: "negro", tr: "siyah", en: '',
      exEs: "Un café negro; zapatos negros.", exTr: '', exEn: '',
      keywords: ["negra", "negros", "negras"],
    },
    {
      id: "ds1_s4_057", level: "A1", topic: "ds1_ev",
      es: "gris", tr: "gri", en: '',
      exEs: "El cielo está gris hoy.", exTr: '', exEn: '',
      keywords: ["grises"],
    },
    {
      id: "ds1_s4_058", level: "A1", topic: "ds1_ev",
      es: "rojo", tr: "kırmızı", en: '',
      exEs: "Un coche rojo; labios rojos.", exTr: '', exEn: '',
      keywords: ["roja", "rojos", "rojas"],
    },
    {
      id: "ds1_s4_059", level: "A1", topic: "ds1_ev",
      es: "azul", tr: "mavi", en: '',
      exEs: "El mar azul; ojos azules.", exTr: '', exEn: '',
      keywords: ["azules", "marino", "celeste"],
    },
    {
      id: "ds1_s4_060", level: "A1", topic: "ds1_ev",
      es: "verde", tr: "yeşil", en: '',
      exEs: "El bosque verde; manzanas verdes.", exTr: '', exEn: '',
      keywords: ["verdes"],
    },
    {
      id: "ds1_s4_061", level: "A1", topic: "ds1_ev",
      es: "amarillo", tr: "sarı", en: '',
      exEs: "El sol amarillo; flores amarillas.", exTr: '', exEn: '',
      keywords: ["amarilla", "amarillos", "amarillas"],
    },
    {
      id: "ds1_s4_062", level: "A1", topic: "ds1_ev",
      es: "naranja", tr: "turuncu", en: '',
      exEs: "Una camiseta naranja.", exTr: '', exEn: '',
      keywords: ["naranjas"],
    },
    {
      id: "ds1_s4_063", level: "A1", topic: "ds1_ev",
      es: "rosa", tr: "pembe", en: '',
      exEs: "Una flor rosa; bolso rosa.", exTr: '', exEn: '',
      keywords: ["rosas", "rosado"],
    },
    {
      id: "ds1_s4_064", level: "A1", topic: "ds1_ev",
      es: "morado", tr: "mor", en: '',
      exEs: "Un vestido morado.", exTr: '', exEn: '',
      keywords: ["morada", "morados", "violeta"],
    },
    {
      id: "ds1_s4_065", level: "A1", topic: "ds1_ev",
      es: "marrón", tr: "kahverengi", en: '',
      exEs: "Ojos marrones; zapatos marrones.", exTr: '', exEn: '',
      keywords: ["marrones"],
    },
    {
      id: "ds1_s5_001", level: "A1", topic: "ds1_yemek",
      es: "comida", tr: "yemek", en: '',
      exEs: "La comida española es deliciosa.", exTr: '', exEn: '',
      keywords: ["comidas"],
    },
    {
      id: "ds1_s5_002", level: "A1", topic: "ds1_yemek",
      es: "bebida", tr: "içecek", en: '',
      exEs: "¿Qué bebida quieres tomar?", exTr: '', exEn: '',
      keywords: ["bebidas"],
    },
    {
      id: "ds1_s5_003", level: "A1", topic: "ds1_yemek",
      es: "desayuno", tr: "kahvaltı", en: '',
      exEs: "El desayuno es a las ocho.", exTr: '', exEn: '',
      keywords: ["desayunar (kahvaltı yapmak)"],
    },
    {
      id: "ds1_s5_004", level: "A1", topic: "ds1_yemek",
      es: "almuerzo", tr: "öğle yemeği", en: '',
      exEs: "Vamos a almorzar juntos.", exTr: '', exEn: '',
      keywords: ["almorzar"],
    },
    {
      id: "ds1_s5_005", level: "A1", topic: "ds1_yemek",
      es: "cena", tr: "akşam yemeği", en: '',
      exEs: "¿Qué hay para la cena?", exTr: '', exEn: '',
      keywords: ["cenar (akşam yemeği yemek)"],
    },
    {
      id: "ds1_s5_006", level: "A1", topic: "ds1_yemek",
      es: "pan", tr: "ekmek", en: '',
      exEs: "Compra pan fresco en la panadería.", exTr: '', exEn: '',
      keywords: ["panes", "panadería (fırın)"],
    },
    {
      id: "ds1_s5_007", level: "A1", topic: "ds1_yemek",
      es: "arroz", tr: "pirinç, pilav", en: '',
      exEs: "Me gusta el arroz con pollo.", exTr: '', exEn: '',
      keywords: ["arroces", "paella"],
    },
    {
      id: "ds1_s5_008", level: "A1", topic: "ds1_yemek",
      es: "carne", tr: "et", en: '',
      exEs: "No como carne; carne de ternera.", exTr: '', exEn: '',
      keywords: ["carnes", "carnicería"],
    },
    {
      id: "ds1_s5_009", level: "A1", topic: "ds1_yemek",
      es: "pollo", tr: "tavuk", en: '',
      exEs: "Pollo asado con patatas.", exTr: '', exEn: '',
      keywords: ["pollos"],
    },
    {
      id: "ds1_s5_010", level: "A1", topic: "ds1_yemek",
      es: "pescado", tr: "balık", en: '',
      exEs: "Comemos pescado fresco hoy.", exTr: '', exEn: '',
      keywords: ["pescados", "mariscos (deniz ürünleri)"],
    },
    {
      id: "ds1_s5_011", level: "A1", topic: "ds1_yemek",
      es: "huevo", tr: "yumurta", en: '',
      exEs: "Dos huevos fritos, por favor.", exTr: '', exEn: '',
      keywords: ["huevos", "tortilla"],
    },
    {
      id: "ds1_s5_012", level: "A1", topic: "ds1_yemek",
      es: "queso", tr: "peynir", en: '',
      exEs: "Pan con queso y jamón.", exTr: '', exEn: '',
      keywords: ["quesos"],
    },
    {
      id: "ds1_s5_013", level: "A1", topic: "ds1_yemek",
      es: "leche", tr: "süt", en: '',
      exEs: "Café con leche caliente.", exTr: '', exEn: '',
      keywords: ["leches", "lácteos"],
    },
    {
      id: "ds1_s5_014", level: "A1", topic: "ds1_yemek",
      es: "mantequilla", tr: "tereyağı", en: '',
      exEs: "Tostada con mantequilla y mermelada.", exTr: '', exEn: '',
      keywords: ["mantequillas"],
    },
    {
      id: "ds1_s5_015", level: "A1", topic: "ds1_yemek",
      es: "aceite", tr: "yağ", en: '',
      exEs: "Aceite de oliva virgen.", exTr: '', exEn: '',
      keywords: ["aceites", "oliva (zeytin)"],
    },
    {
      id: "ds1_s5_016", level: "A1", topic: "ds1_yemek",
      es: "vinagre", tr: "sirke", en: '',
      exEs: "Ensalada con aceite y vinagre.", exTr: '', exEn: '',
      keywords: ["vinagres"],
    },
    {
      id: "ds1_s5_017", level: "A1", topic: "ds1_yemek",
      es: "sal", tr: "tuz", en: '',
      exEs: "Pásame la sal, está soso.", exTr: '', exEn: '',
      keywords: ["sales", "salado (tuzlu)"],
    },
    {
      id: "ds1_s5_018", level: "A1", topic: "ds1_yemek",
      es: "pimienta", tr: "karabiber", en: '',
      exEs: "Un poco de pimienta negra.", exTr: '', exEn: '',
      keywords: ["pimientas"],
    },
    {
      id: "ds1_s5_019", level: "A1", topic: "ds1_yemek",
      es: "azúcar", tr: "şeker", en: '',
      exEs: "Café sin azúcar, gracias.", exTr: '', exEn: '',
      keywords: ["azúcares", "dulce (tatlı)"],
    },
    {
      id: "ds1_s5_020", level: "A1", topic: "ds1_yemek",
      es: "miel", tr: "bal", en: '',
      exEs: "Té con limón y miel.", exTr: '', exEn: '',
      keywords: ["mieles"],
    },
    {
      id: "ds1_s5_021", level: "A1", topic: "ds1_yemek",
      es: "sopa", tr: "çorba", en: '',
      exEs: "Sopa caliente para el invierno.", exTr: '', exEn: '',
      keywords: ["sopas", "caldo"],
    },
    {
      id: "ds1_s5_022", level: "A1", topic: "ds1_yemek",
      es: "ensalada", tr: "salata", en: '',
      exEs: "Una ensalada mixta, por favor.", exTr: '', exEn: '',
      keywords: ["ensaladas"],
    },
    {
      id: "ds1_s5_023", level: "A1", topic: "ds1_yemek",
      es: "fruta", tr: "meyve", en: '',
      exEs: "Como fruta todos los días.", exTr: '', exEn: '',
      keywords: ["frutas", "frutería"],
    },
    {
      id: "ds1_s5_024", level: "A1", topic: "ds1_yemek",
      es: "verdura", tr: "sebze", en: '',
      exEs: "Hay que comer muchas verduras.", exTr: '', exEn: '',
      keywords: ["verduras"],
    },
    {
      id: "ds1_s5_025", level: "A1", topic: "ds1_yemek",
      es: "manzana", tr: "elma", en: '',
      exEs: "Una manzana roja y dulce.", exTr: '', exEn: '',
      keywords: ["manzanas"],
    },
    {
      id: "ds1_s5_026", level: "A1", topic: "ds1_yemek",
      es: "plátano", tr: "muz", en: '',
      exEs: "Como un plátano antes de correr.", exTr: '', exEn: '',
      keywords: ["plátanos", "banana"],
    },
    {
      id: "ds1_s5_027", level: "A1", topic: "ds1_yemek",
      es: "naranja", tr: "portakal", en: '',
      exEs: "Zumo de naranja natural.", exTr: '', exEn: '',
      keywords: ["naranjas"],
    },
    {
      id: "ds1_s5_028", level: "A1", topic: "ds1_yemek",
      es: "limón", tr: "limon", en: '',
      exEs: "Agua con limón y hielo.", exTr: '', exEn: '',
      keywords: ["limones"],
    },
    {
      id: "ds1_s5_029", level: "A1", topic: "ds1_yemek",
      es: "fresa", tr: "çilek", en: '',
      exEs: "Fresas con nata.", exTr: '', exEn: '',
      keywords: ["fresas"],
    },
    {
      id: "ds1_s5_030", level: "A1", topic: "ds1_yemek",
      es: "uva", tr: "üzüm", en: '',
      exEs: "Uvas blancas y negras.", exTr: '', exEn: '',
      keywords: ["uvas"],
    },
    {
      id: "ds1_s5_031", level: "A1", topic: "ds1_yemek",
      es: "tomate", tr: "domates", en: '',
      exEs: "Ensalada de tomate y queso.", exTr: '', exEn: '',
      keywords: ["tomates"],
    },
    {
      id: "ds1_s5_032", level: "A1", topic: "ds1_yemek",
      es: "patata", tr: "patates", en: '',
      exEs: "Patatas fritas con salsa.", exTr: '', exEn: '',
      keywords: ["patatas", "papa"],
    },
    {
      id: "ds1_s5_033", level: "A1", topic: "ds1_yemek",
      es: "cebolla", tr: "soğan", en: '',
      exEs: "Corta la cebolla fina.", exTr: '', exEn: '',
      keywords: ["cebollas"],
    },
    {
      id: "ds1_s5_034", level: "A1", topic: "ds1_yemek",
      es: "ajo", tr: "sarımsak", en: '',
      exEs: "Pan con ajo y aceite.", exTr: '', exEn: '',
      keywords: ["ajos"],
    },
    {
      id: "ds1_s5_035", level: "A1", topic: "ds1_yemek",
      es: "zanahoria", tr: "havuç", en: '',
      exEs: "Crema de zanahoria.", exTr: '', exEn: '',
      keywords: ["zanahorias"],
    },
    {
      id: "ds1_s5_036", level: "A1", topic: "ds1_yemek",
      es: "lechuga", tr: "marul", en: '',
      exEs: "Lechuga fresca para la ensalada.", exTr: '', exEn: '',
      keywords: ["lechugas"],
    },
    {
      id: "ds1_s5_037", level: "A1", topic: "ds1_yemek",
      es: "agua", tr: "su", en: '',
      exEs: "Una botella de agua sin gas.", exTr: '', exEn: '',
      keywords: ["aguas", "mineral"],
    },
    {
      id: "ds1_s5_038", level: "A1", topic: "ds1_yemek",
      es: "café", tr: "kahve", en: '',
      exEs: "Tomamos un café rápido.", exTr: '', exEn: '',
      keywords: ["cafés", "cafetería"],
    },
    {
      id: "ds1_s5_039", level: "A1", topic: "ds1_yemek",
      es: "té", tr: "çay", en: '',
      exEs: "Un té verde caliente.", exTr: '', exEn: '',
      keywords: ["tés", "infusión"],
    },
    {
      id: "ds1_s5_040", level: "A1", topic: "ds1_yemek",
      es: "zumo", tr: "meyve suyu", en: '',
      exEs: "Zumo de manzana frío.", exTr: '', exEn: '',
      keywords: ["zumos", "jugo"],
    },
    {
      id: "ds1_s5_041", level: "A1", topic: "ds1_yemek",
      es: "vino", tr: "şarap", en: '',
      exEs: "Una copa de vino tinto.", exTr: '', exEn: '',
      keywords: ["vinos", "tinto", "blanco"],
    },
    {
      id: "ds1_s5_042", level: "A1", topic: "ds1_yemek",
      es: "cerveza", tr: "bira", en: '',
      exEs: "Dos cervezas bien frías.", exTr: '', exEn: '',
      keywords: ["cervezas", "caña"],
    },
    {
      id: "ds1_s5_043", level: "A1", topic: "ds1_yemek",
      es: "postre", tr: "tatlı", en: '',
      exEs: "¿Qué hay de postre hoy?", exTr: '', exEn: '',
      keywords: ["postres"],
    },
    {
      id: "ds1_s5_044", level: "A1", topic: "ds1_yemek",
      es: "helado", tr: "dondurma", en: '',
      exEs: "Un helado de chocolate.", exTr: '', exEn: '',
      keywords: ["helados", "heladería"],
    },
    {
      id: "ds1_s5_045", level: "A1", topic: "ds1_yemek",
      es: "pastel", tr: "pasta, kek", en: '',
      exEs: "Pastel de cumpleaños.", exTr: '', exEn: '',
      keywords: ["pasteles", "tarta"],
    },
    {
      id: "ds1_s5_046", level: "A1", topic: "ds1_yemek",
      es: "camarero", tr: "garson", en: '',
      exEs: "¡Camarero, la cuenta por favor!", exTr: '', exEn: '',
      keywords: ["camarera", "camareros"],
    },
    {
      id: "ds1_s5_047", level: "A1", topic: "ds1_yemek",
      es: "cuenta", tr: "hesap", en: '',
      exEs: "Nos trae la cuenta, por favor.", exTr: '', exEn: '',
      keywords: ["cuentas"],
    },
    {
      id: "ds1_s5_048", level: "A1", topic: "ds1_yemek",
      es: "menú", tr: "menü", en: '',
      exEs: "¿Nos deja ver el menú?", exTr: '', exEn: '',
      keywords: ["menús", "carta"],
    },
    {
      id: "ds1_s5_049", level: "A1", topic: "ds1_yemek",
      es: "propina", tr: "bahşiş", en: '',
      exEs: "Dejamos una buena propina.", exTr: '', exEn: '',
      keywords: ["propinas"],
    },
    {
      id: "ds1_s5_050", level: "A1", topic: "ds1_yemek",
      es: "rico", tr: "lezzetli, zengin", en: '',
      exEs: "¡Qué rica está esta comida!", exTr: '', exEn: '',
      keywords: ["rica", "ricos", "ricas"],
    },
    {
      id: "ds1_s5_051", level: "A1", topic: "ds1_yemek",
      es: "picante", tr: "acılı", en: '',
      exEs: "Esta salsa es muy picante.", exTr: '', exEn: '',
      keywords: ["picantes"],
    },
    {
      id: "ds1_s5_052", level: "A1", topic: "ds1_yemek",
      es: "caliente", tr: "sıcak", en: '',
      exEs: "Ten cuidado, el plato está caliente.", exTr: '', exEn: '',
      keywords: ["calientes"],
    },
    {
      id: "ds1_s5_053", level: "A1", topic: "ds1_yemek",
      es: "frío", tr: "soğuk", en: '',
      exEs: "Hace frío; cerveza fría.", exTr: '', exEn: '',
      keywords: ["fría", "fríos", "frías"],
    },
    {
      id: "ds1_s6_001", level: "A2", topic: "ds1_sehir",
      es: "ciudad", tr: "şehir", en: '',
      exEs: "Madrid es una ciudad increíble.", exTr: '', exEn: '',
      keywords: ["ciudades"],
    },
    {
      id: "ds1_s6_002", level: "A2", topic: "ds1_sehir",
      es: "pueblo", tr: "kasaba, köy", en: '',
      exEs: "Vivo en un pueblo pequeño.", exTr: '', exEn: '',
      keywords: ["pueblos"],
    },
    {
      id: "ds1_s6_003", level: "A2", topic: "ds1_sehir",
      es: "país", tr: "ülke", en: '',
      exEs: "¿De qué país eres?", exTr: '', exEn: '',
      keywords: ["países"],
    },
    {
      id: "ds1_s6_004", level: "A2", topic: "ds1_sehir",
      es: "mundo", tr: "dünya", en: '',
      exEs: "Viajar por todo el mundo.", exTr: '', exEn: '',
      keywords: ["mundos", "mundial"],
    },
    {
      id: "ds1_s6_005", level: "A2", topic: "ds1_sehir",
      es: "calle", tr: "sokak, cadde", en: '',
      exEs: "Cruza la calle con cuidado.", exTr: '', exEn: '',
      keywords: ["calles", "callejón"],
    },
    {
      id: "ds1_s6_006", level: "A2", topic: "ds1_sehir",
      es: "avenida", tr: "bulvar", en: '',
      exEs: "Vive en la avenida principal.", exTr: '', exEn: '',
      keywords: ["avenidas"],
    },
    {
      id: "ds1_s6_007", level: "A2", topic: "ds1_sehir",
      es: "plaza", tr: "meydan", en: '',
      exEs: "Quedamos en la plaza mayor.", exTr: '', exEn: '',
      keywords: ["plazas"],
    },
    {
      id: "ds1_s6_008", level: "A2", topic: "ds1_sehir",
      es: "parque", tr: "park", en: '',
      exEs: "Paseamos por el parque.", exTr: '', exEn: '',
      keywords: ["parques"],
    },
    {
      id: "ds1_s6_009", level: "A2", topic: "ds1_sehir",
      es: "puente", tr: "köprü", en: '',
      exEs: "Cruza el puente sobre el río.", exTr: '', exEn: '',
      keywords: ["puentes"],
    },
    {
      id: "ds1_s6_010", level: "A2", topic: "ds1_sehir",
      es: "esquina", tr: "köşe", en: '',
      exEs: "El bar está en la esquina.", exTr: '', exEn: '',
      keywords: ["esquinas"],
    },
    {
      id: "ds1_s6_011", level: "A2", topic: "ds1_sehir",
      es: "derecha", tr: "sağ", en: '',
      exEs: "Gira a la derecha; sigue recto.", exTr: '', exEn: '',
      keywords: ["derecho", "recto (düz)"],
    },
    {
      id: "ds1_s6_012", level: "A2", topic: "ds1_sehir",
      es: "izquierda", tr: "sol", en: '',
      exEs: "Está a mano izquierda.", exTr: '', exEn: '',
      keywords: ["izquierdo", "izquierda"],
    },
    {
      id: "ds1_s6_013", level: "A2", topic: "ds1_sehir",
      es: "cerca", tr: "yakın", en: '',
      exEs: "El metro está muy cerca de aquí.", exTr: '', exEn: '',
      keywords: ["cercano", "cercana"],
    },
    {
      id: "ds1_s6_014", level: "A2", topic: "ds1_sehir",
      es: "lejos", tr: "uzak", en: '',
      exEs: "Mi casa está lejos del centro.", exTr: '', exEn: '',
      keywords: ["lejano", "lejana"],
    },
    {
      id: "ds1_s6_015", level: "A2", topic: "ds1_sehir",
      es: "norte", tr: "kuzey", en: '',
      exEs: "Viajamos al norte de España.", exTr: '', exEn: '',
      keywords: ["sur (güney)", "este (doğu)", "oeste (batı)"],
    },
    {
      id: "ds1_s6_016", level: "A2", topic: "ds1_sehir",
      es: "tienda", tr: "mağaza", en: '',
      exEs: "Entramos en esa tienda de ropa.", exTr: '', exEn: '',
      keywords: ["tiendas"],
    },
    {
      id: "ds1_s6_017", level: "A2", topic: "ds1_sehir",
      es: "supermercado", tr: "süpermarket", en: '',
      exEs: "Voy a comprar al supermercado.", exTr: '', exEn: '',
      keywords: ["supermercados"],
    },
    {
      id: "ds1_s6_018", level: "A2", topic: "ds1_sehir",
      es: "mercado", tr: "pazar", en: '',
      exEs: "Fruta fresca en el mercado.", exTr: '', exEn: '',
      keywords: ["mercados"],
    },
    {
      id: "ds1_s6_019", level: "A2", topic: "ds1_sehir",
      es: "farmacia", tr: "eczane", en: '',
      exEs: "Compro medicinas en la farmacia.", exTr: '', exEn: '',
      keywords: ["farmacias"],
    },
    {
      id: "ds1_s6_020", level: "A2", topic: "ds1_sehir",
      es: "banco", tr: "banka", en: '',
      exEs: "Voy al banco a sacar dinero.", exTr: '', exEn: '',
      keywords: ["bancos", "cajero"],
    },
    {
      id: "ds1_s6_021", level: "A2", topic: "ds1_sehir",
      es: "biblioteca", tr: "kütüphane", en: '',
      exEs: "Estudio en la biblioteca.", exTr: '', exEn: '',
      keywords: ["bibliotecas"],
    },
    {
      id: "ds1_s6_022", level: "A2", topic: "ds1_sehir",
      es: "museo", tr: "müze", en: '',
      exEs: "Visitamos el museo de arte.", exTr: '', exEn: '',
      keywords: ["museos"],
    },
    {
      id: "ds1_s6_023", level: "A2", topic: "ds1_sehir",
      es: "iglesia", tr: "kilise", en: '',
      exEs: "La iglesia antigua del pueblo.", exTr: '', exEn: '',
      keywords: ["iglesias", "catedral"],
    },
    {
      id: "ds1_s6_024", level: "A2", topic: "ds1_sehir",
      es: "cine", tr: "sinema", en: '',
      exEs: "Vamos al cine esta noche.", exTr: '', exEn: '',
      keywords: ["cines", "película"],
    },
    {
      id: "ds1_s6_025", level: "A2", topic: "ds1_sehir",
      es: "teatro", tr: "tiyatro", en: '',
      exEs: "Una obra de teatro muy buena.", exTr: '', exEn: '',
      keywords: ["teatros", "obra"],
    },
    {
      id: "ds1_s6_026", level: "A2", topic: "ds1_sehir",
      es: "coche", tr: "araba", en: '',
      exEs: "Conduzco mi coche nuevo.", exTr: '', exEn: '',
      keywords: ["coches", "carro", "auto"],
    },
    {
      id: "ds1_s6_027", level: "A2", topic: "ds1_sehir",
      es: "autobús", tr: "otobüs", en: '',
      exEs: "Cojo el autobús número diez.", exTr: '', exEn: '',
      keywords: ["autobuses", "bus"],
    },
    {
      id: "ds1_s6_028", level: "A2", topic: "ds1_sehir",
      es: "tren", tr: "tren", en: '',
      exEs: "El tren sale a las cinco.", exTr: '', exEn: '',
      keywords: ["trenes", "estación"],
    },
    {
      id: "ds1_s6_029", level: "A2", topic: "ds1_sehir",
      es: "metro", tr: "metro", en: '',
      exEs: "Viajo en metro cada día.", exTr: '', exEn: '',
      keywords: ["metros"],
    },
    {
      id: "ds1_s6_030", level: "A2", topic: "ds1_sehir",
      es: "avión", tr: "uçak", en: '',
      exEs: "El avión aterriza pronto.", exTr: '', exEn: '',
      keywords: ["aviones", "vuelo"],
    },
    {
      id: "ds1_s6_031", level: "A2", topic: "ds1_sehir",
      es: "barco", tr: "gemi", en: '',
      exEs: "Viajamos en barco a la isla.", exTr: '', exEn: '',
      keywords: ["barcos"],
    },
    {
      id: "ds1_s6_032", level: "A2", topic: "ds1_sehir",
      es: "bicicleta", tr: "bisiklet", en: '',
      exEs: "Voy en bicicleta al parque.", exTr: '', exEn: '',
      keywords: ["bicicletas", "bici"],
    },
    {
      id: "ds1_s6_033", level: "A2", topic: "ds1_sehir",
      es: "estación", tr: "istasyon", en: '',
      exEs: "La estación de tren está cerca.", exTr: '', exEn: '',
      keywords: ["estaciones"],
    },
    {
      id: "ds1_s6_034", level: "A2", topic: "ds1_sehir",
      es: "parada", tr: "durak", en: '',
      exEs: "Espero en la parada del bus.", exTr: '', exEn: '',
      keywords: ["paradas"],
    },
    {
      id: "ds1_s6_035", level: "A2", topic: "ds1_sehir",
      es: "aeropuerto", tr: "havalimanı", en: '',
      exEs: "Llegamos al aeropuerto a tiempo.", exTr: '', exEn: '',
      keywords: ["aeropuertos"],
    },
    {
      id: "ds1_s6_036", level: "A2", topic: "ds1_sehir",
      es: "billete", tr: "bilet", en: '',
      exEs: "Compro un billete de ida y vuelta.", exTr: '', exEn: '',
      keywords: ["billetes", "entrada"],
    },
    {
      id: "ds1_s6_037", level: "A2", topic: "ds1_sehir",
      es: "pasaporte", tr: "pasaport", en: '',
      exEs: "Muestra tu pasaporte aquí.", exTr: '', exEn: '',
      keywords: ["pasaportes"],
    },
    {
      id: "ds1_s6_038", level: "A2", topic: "ds1_sehir",
      es: "maleta", tr: "valiz", en: '',
      exEs: "Hago la maleta para el viaje.", exTr: '', exEn: '',
      keywords: ["maletas", "equipaje"],
    },
    {
      id: "ds1_s6_039", level: "A2", topic: "ds1_sehir",
      es: "hotel", tr: "otel", en: '',
      exEs: "Tengo una reserva en el hotel.", exTr: '', exEn: '',
      keywords: ["hoteles", "reserva"],
    },
    {
      id: "ds1_s6_040", level: "A2", topic: "ds1_sehir",
      es: "viaje", tr: "seyahat", en: '',
      exEs: "¡Buen viaje, amigo!", exTr: '', exEn: '',
      keywords: ["viajes", "viajero"],
    },
    {
      id: "ds1_s6_041", level: "A2", topic: "ds1_sehir",
      es: "mapa", tr: "harita", en: '',
      exEs: "Miramos el mapa de la ciudad.", exTr: '', exEn: '',
      keywords: ["mapas"],
    },
    {
      id: "ds1_s6_042", level: "A2", topic: "ds1_sehir",
      es: "naturaleza", tr: "doğa", en: '',
      exEs: "Me encanta la naturaleza.", exTr: '', exEn: '',
      keywords: ["natural", "naturales"],
    },
    {
      id: "ds1_s6_043", level: "A2", topic: "ds1_sehir",
      es: "sol", tr: "güneş", en: '',
      exEs: "Hace mucho sol hoy.", exTr: '', exEn: '',
      keywords: ["soles", "soleado"],
    },
    {
      id: "ds1_s6_044", level: "A2", topic: "ds1_sehir",
      es: "luna", tr: "ay", en: '',
      exEs: "La luna llena brilla en el cielo.", exTr: '', exEn: '',
      keywords: ["lunas"],
    },
    {
      id: "ds1_s6_045", level: "A2", topic: "ds1_sehir",
      es: "estrella", tr: "yıldız", en: '',
      exEs: "Mira las estrellas esta noche.", exTr: '', exEn: '',
      keywords: ["estrellas"],
    },
    {
      id: "ds1_s6_046", level: "A2", topic: "ds1_sehir",
      es: "cielo", tr: "gökyüzü", en: '',
      exEs: "El cielo está azul y despejado.", exTr: '', exEn: '',
      keywords: ["cielos"],
    },
    {
      id: "ds1_s6_047", level: "A2", topic: "ds1_sehir",
      es: "nube", tr: "bulut", en: '',
      exEs: "Hay muchas nubes grises.", exTr: '', exEn: '',
      keywords: ["nubes", "nublado"],
    },
    {
      id: "ds1_s6_048", level: "A2", topic: "ds1_sehir",
      es: "lluvia", tr: "yağmur", en: '',
      exEs: "Me gusta el sonido de la lluvia.", exTr: '', exEn: '',
      keywords: ["lluvias", "llover (yağmak)"],
    },
    {
      id: "ds1_s6_049", level: "A2", topic: "ds1_sehir",
      es: "nieve", tr: "kar", en: '',
      exEs: "Hay nieve en las montañas.", exTr: '', exEn: '',
      keywords: ["nieves", "nevar (kar yağmak)"],
    },
    {
      id: "ds1_s6_050", level: "A2", topic: "ds1_sehir",
      es: "viento", tr: "rüzgar", en: '',
      exEs: "Hace mucho viento en la playa.", exTr: '', exEn: '',
      keywords: ["vientos"],
    },
    {
      id: "ds1_s6_051", level: "A2", topic: "ds1_sehir",
      es: "mar", tr: "deniz", en: '',
      exEs: "Nadamos en el mar tranquilo.", exTr: '', exEn: '',
      keywords: ["mares"],
    },
    {
      id: "ds1_s6_052", level: "A2", topic: "ds1_sehir",
      es: "playa", tr: "plaj, sahil", en: '',
      exEs: "Vamos a la playa este finde.", exTr: '', exEn: '',
      keywords: ["playas"],
    },
    {
      id: "ds1_s6_053", level: "A2", topic: "ds1_sehir",
      es: "isla", tr: "ada", en: '',
      exEs: "Vivir en una isla tropical.", exTr: '', exEn: '',
      keywords: ["islas"],
    },
    {
      id: "ds1_s6_054", level: "A2", topic: "ds1_sehir",
      es: "río", tr: "nehir", en: '',
      exEs: "El río pasa por la ciudad.", exTr: '', exEn: '',
      keywords: ["ríos"],
    },
    {
      id: "ds1_s6_055", level: "A2", topic: "ds1_sehir",
      es: "lago", tr: "göl", en: '',
      exEs: "Pescamos en el lago.", exTr: '', exEn: '',
      keywords: ["lagos"],
    },
    {
      id: "ds1_s6_056", level: "A2", topic: "ds1_sehir",
      es: "montaña", tr: "dağ", en: '',
      exEs: "Subimos a la montaña alta.", exTr: '', exEn: '',
      keywords: ["montañas"],
    },
    {
      id: "ds1_s6_057", level: "A2", topic: "ds1_sehir",
      es: "bosque", tr: "orman", en: '',
      exEs: "Caminamos por el bosque.", exTr: '', exEn: '',
      keywords: ["bosques"],
    },
    {
      id: "ds1_s6_058", level: "A2", topic: "ds1_sehir",
      es: "árbol", tr: "ağaç", en: '',
      exEs: "Un árbol grande y verde.", exTr: '', exEn: '',
      keywords: ["árboles"],
    },
    {
      id: "ds1_s6_059", level: "A2", topic: "ds1_sehir",
      es: "flor", tr: "çiçek", en: '',
      exEs: "Te regalo estas flores.", exTr: '', exEn: '',
      keywords: ["flores"],
    },
    {
      id: "ds1_s6_060", level: "A2", topic: "ds1_sehir",
      es: "animal", tr: "hayvan", en: '',
      exEs: "Me gustan mucho los animales.", exTr: '', exEn: '',
      keywords: ["animales"],
    },
    {
      id: "ds1_s6_061", level: "A2", topic: "ds1_sehir",
      es: "perro", tr: "köpek", en: '',
      exEs: "Paseo a mi perro por la tarde.", exTr: '', exEn: '',
      keywords: ["perra", "perros", "perras"],
    },
    {
      id: "ds1_s6_062", level: "A2", topic: "ds1_sehir",
      es: "gato", tr: "kedi", en: '',
      exEs: "El gato duerme en el sofá.", exTr: '', exEn: '',
      keywords: ["gata", "gatos", "gatas"],
    },
    {
      id: "ds1_s6_063", level: "A2", topic: "ds1_sehir",
      es: "pájaro", tr: "kuş", en: '',
      exEs: "Los pájaros cantan por la mañana.", exTr: '', exEn: '',
      keywords: ["pájaros", "ave"],
    },
    {
      id: "ds1_s6_064", level: "A2", topic: "ds1_sehir",
      es: "caballo", tr: "at", en: '',
      exEs: "Montar a caballo en el campo.", exTr: '', exEn: '',
      keywords: ["caballos", "yegua"],
    },
    {
      id: "ds1_s7_001", level: "B1", topic: "ds1_egitim",
      es: "escuela", tr: "okul", en: '',
      exEs: "Los niños van a la escuela.", exTr: '', exEn: '',
      keywords: ["escuelas", "escolar"],
    },
    {
      id: "ds1_s7_002", level: "B1", topic: "ds1_egitim",
      es: "universidad", tr: "üniversite", en: '',
      exEs: "Estudio derecho en la universidad.", exTr: '', exEn: '',
      keywords: ["universidades"],
    },
    {
      id: "ds1_s7_003", level: "B1", topic: "ds1_egitim",
      es: "profesor", tr: "öğretmen", en: '',
      exEs: "El profesor explica la lección.", exTr: '', exEn: '',
      keywords: ["profesora", "profesores"],
    },
    {
      id: "ds1_s7_004", level: "B1", topic: "ds1_egitim",
      es: "alumno", tr: "öğrenci", en: '',
      exEs: "Los alumnos escuchan atentos.", exTr: '', exEn: '',
      keywords: ["alumna", "alumnos", "estudiante"],
    },
    {
      id: "ds1_s7_005", level: "B1", topic: "ds1_egitim",
      es: "clase", tr: "ders, sınıf", en: '',
      exEs: "Tenemos clase de español hoy.", exTr: '', exEn: '',
      keywords: ["clases", "aula"],
    },
    {
      id: "ds1_s7_006", level: "B1", topic: "ds1_egitim",
      es: "examen", tr: "sınav", en: '',
      exEs: "Tengo un examen difícil mañana.", exTr: '', exEn: '',
      keywords: ["exámenes", "aprobar", "suspender"],
    },
    {
      id: "ds1_s7_007", level: "B1", topic: "ds1_egitim",
      es: "nota", tr: "not", en: '',
      exEs: "Saqué buena nota en el examen.", exTr: '', exEn: '',
      keywords: ["notas"],
    },
    {
      id: "ds1_s7_008", level: "B1", topic: "ds1_egitim",
      es: "tarea", tr: "ödev, görev", en: '',
      exEs: "Hago la tarea antes de cenar.", exTr: '', exEn: '',
      keywords: ["tareas", "deberes"],
    },
    {
      id: "ds1_s7_009", level: "B1", topic: "ds1_egitim",
      es: "libro", tr: "kitap", en: '',
      exEs: "Leo un libro interesante.", exTr: '', exEn: '',
      keywords: ["libros", "librería"],
    },
    {
      id: "ds1_s7_010", level: "B1", topic: "ds1_egitim",
      es: "cuaderno", tr: "defter", en: '',
      exEs: "Escribe en tu cuaderno.", exTr: '', exEn: '',
      keywords: ["cuadernos"],
    },
    {
      id: "ds1_s7_011", level: "B1", topic: "ds1_egitim",
      es: "bolígrafo", tr: "tükenmez kalem", en: '',
      exEs: "¿Me prestas un bolígrafo?", exTr: '', exEn: '',
      keywords: ["bolígrafos", "boli"],
    },
    {
      id: "ds1_s7_012", level: "B1", topic: "ds1_egitim",
      es: "lápiz", tr: "kurşun kalem", en: '',
      exEs: "Dibujo con un lápiz.", exTr: '', exEn: '',
      keywords: ["lápices"],
    },
    {
      id: "ds1_s7_013", level: "B1", topic: "ds1_egitim",
      es: "papel", tr: "kağıt", en: '',
      exEs: "Escribe tu nombre en el papel.", exTr: '', exEn: '',
      keywords: ["papeles"],
    },
    {
      id: "ds1_s7_014", level: "B1", topic: "ds1_egitim",
      es: "palabra", tr: "kelime", en: '',
      exEs: "No entiendo esa palabra.", exTr: '', exEn: '',
      keywords: ["palabras"],
    },
    {
      id: "ds1_s7_015", level: "B1", topic: "ds1_egitim",
      es: "frase", tr: "cümle", en: '',
      exEs: "Forma una frase correcta.", exTr: '', exEn: '',
      keywords: ["frases", "oración"],
    },
    {
      id: "ds1_s7_016", level: "B1", topic: "ds1_egitim",
      es: "idioma", tr: "dil", en: '',
      exEs: "Hablo tres idiomas extranjeros.", exTr: '', exEn: '',
      keywords: ["idiomas", "lengua"],
    },
    {
      id: "ds1_s7_017", level: "B1", topic: "ds1_egitim",
      es: "diccionario", tr: "sözlük", en: '',
      exEs: "Busca la palabra en el diccionario.", exTr: '', exEn: '',
      keywords: ["diccionarios"],
    },
    {
      id: "ds1_s7_018", level: "B1", topic: "ds1_egitim",
      es: "trabajo", tr: "iş", en: '',
      exEs: "Busco un trabajo mejor.", exTr: '', exEn: '',
      keywords: ["trabajos", "trabajar"],
    },
    {
      id: "ds1_s7_019", level: "B1", topic: "ds1_egitim",
      es: "empleo", tr: "istihdam, iş", en: '',
      exEs: "Hay poco empleo este año.", exTr: '', exEn: '',
      keywords: ["empleos", "empleado", "desempleo"],
    },
    {
      id: "ds1_s7_020", level: "B1", topic: "ds1_egitim",
      es: "empresa", tr: "şirket", en: '',
      exEs: "Trabajo en una empresa grande.", exTr: '', exEn: '',
      keywords: ["empresas", "empresario"],
    },
    {
      id: "ds1_s7_021", level: "B1", topic: "ds1_egitim",
      es: "oficina", tr: "ofis", en: '',
      exEs: "Voy a la oficina a las nueve.", exTr: '', exEn: '',
      keywords: ["oficinas"],
    },
    {
      id: "ds1_s7_022", level: "B1", topic: "ds1_egitim",
      es: "jefe", tr: "patron, şef", en: '',
      exEs: "Mi jefe es muy exigente.", exTr: '', exEn: '',
      keywords: ["jefa", "jefes"],
    },
    {
      id: "ds1_s7_023", level: "B1", topic: "ds1_egitim",
      es: "compañero", tr: "arkadaş (iş/okul)", en: '',
      exEs: "Mis compañeros son muy majos.", exTr: '', exEn: '',
      keywords: ["compañera", "compañeros"],
    },
    {
      id: "ds1_s7_024", level: "B1", topic: "ds1_egitim",
      es: "cliente", tr: "müşteri", en: '',
      exEs: "El cliente siempre tiene razón.", exTr: '', exEn: '',
      keywords: ["clientes", "clientela"],
    },
    {
      id: "ds1_s7_025", level: "B1", topic: "ds1_egitim",
      es: "reunión", tr: "toplantı", en: '',
      exEs: "Tengo una reunión importante ahora.", exTr: '', exEn: '',
      keywords: ["reuniones"],
    },
    {
      id: "ds1_s7_026", level: "B1", topic: "ds1_egitim",
      es: "proyecto", tr: "proje", en: '',
      exEs: "Trabajamos en un nuevo proyecto.", exTr: '', exEn: '',
      keywords: ["proyectos"],
    },
    {
      id: "ds1_s7_027", level: "B1", topic: "ds1_egitim",
      es: "contrato", tr: "sözleşme", en: '',
      exEs: "Firmo el contrato mañana.", exTr: '', exEn: '',
      keywords: ["contratos", "contratar"],
    },
    {
      id: "ds1_s7_028", level: "B1", topic: "ds1_egitim",
      es: "sueldo", tr: "maaş", en: '',
      exEs: "Me subieron el sueldo este mes.", exTr: '', exEn: '',
      keywords: ["sueldos", "salario"],
    },
    {
      id: "ds1_s7_029", level: "B1", topic: "ds1_egitim",
      es: "médico", tr: "doktor", en: '',
      exEs: "Voy al médico porque estoy mal.", exTr: '', exEn: '',
      keywords: ["médica", "médicos"],
    },
    {
      id: "ds1_s7_030", level: "B1", topic: "ds1_egitim",
      es: "enfermero", tr: "hemşire", en: '',
      exEs: "La enfermera me cuidó bien.", exTr: '', exEn: '',
      keywords: ["enfermera", "enfermeros"],
    },
    {
      id: "ds1_s7_031", level: "B1", topic: "ds1_egitim",
      es: "ingeniero", tr: "mühendis", en: '',
      exEs: "Es ingeniero informático.", exTr: '', exEn: '',
      keywords: ["ingeniera", "ingenieros"],
    },
    {
      id: "ds1_s7_032", level: "B1", topic: "ds1_egitim",
      es: "abogado", tr: "avukat", en: '',
      exEs: "Habla con tu abogado primero.", exTr: '', exEn: '',
      keywords: ["abogada", "abogados"],
    },
    {
      id: "ds1_s7_033", level: "B1", topic: "ds1_egitim",
      es: "periodista", tr: "gazeteci", en: '',
      exEs: "El periodista escribe la noticia.", exTr: '', exEn: '',
      keywords: ["periodistas"],
    },
    {
      id: "ds1_s7_034", level: "B1", topic: "ds1_egitim",
      es: "escritor", tr: "yazar", en: '',
      exEs: "Es un escritor muy famoso.", exTr: '', exEn: '',
      keywords: ["escritora", "escritores"],
    },
    {
      id: "ds1_s7_035", level: "B1", topic: "ds1_egitim",
      es: "artista", tr: "sanatçı", en: '',
      exEs: "Un artista con mucho talento.", exTr: '', exEn: '',
      keywords: ["artistas"],
    },
    {
      id: "ds1_s7_036", level: "B1", topic: "ds1_egitim",
      es: "policía", tr: "polis", en: '',
      exEs: "Llama a la policía rápido.", exTr: '', exEn: '',
      keywords: ["policías"],
    },
    {
      id: "ds1_s7_037", level: "B1", topic: "ds1_egitim",
      es: "dinero", tr: "para", en: '',
      exEs: "No tengo suficiente dinero.", exTr: '', exEn: '',
      keywords: ["dineros"],
    },
    {
      id: "ds1_s7_038", level: "B1", topic: "ds1_egitim",
      es: "moneda", tr: "para birimi / bozukluk", en: '',
      exEs: "El euro es nuestra moneda.", exTr: '', exEn: '',
      keywords: ["monedas"],
    },
    {
      id: "ds1_s7_039", level: "B1", topic: "ds1_egitim",
      es: "precio", tr: "fiyat", en: '',
      exEs: "¿Cuál es el precio de esto?", exTr: '', exEn: '',
      keywords: ["precios"],
    },
    {
      id: "ds1_s7_040", level: "B1", topic: "ds1_egitim",
      es: "tarjeta", tr: "kart", en: '',
      exEs: "Pago con tarjeta de crédito.", exTr: '', exEn: '',
      keywords: ["tarjetas", "crédito", "débito"],
    },
    {
      id: "ds1_s7_041", level: "B1", topic: "ds1_egitim",
      es: "efectivo", tr: "nakit", en: '',
      exEs: "Solo aceptan pago en efectivo.", exTr: '', exEn: '',
      keywords: ["efectivos"],
    },
    {
      id: "ds1_s7_042", level: "B1", topic: "ds1_egitim",
      es: "factura", tr: "fatura", en: '',
      exEs: "Necesito la factura de la compra.", exTr: '', exEn: '',
      keywords: ["facturas"],
    },
    {
      id: "ds1_s7_043", level: "B1", topic: "ds1_egitim",
      es: "recibo", tr: "makbuz, fiş", en: '',
      exEs: "Guarda el recibo por si acaso.", exTr: '', exEn: '',
      keywords: ["recibos", "ticket"],
    },
    {
      id: "ds1_s7_044", level: "B1", topic: "ds1_egitim",
      es: "impuesto", tr: "vergi", en: '',
      exEs: "Pagamos muchos impuestos.", exTr: '', exEn: '',
      keywords: ["impuestos"],
    },
    {
      id: "ds1_s7_045", level: "B1", topic: "ds1_egitim",
      es: "deuda", tr: "borç", en: '',
      exEs: "Pagó todas sus deudas.", exTr: '', exEn: '',
      keywords: ["deudas"],
    },
    {
      id: "ds1_s7_046", level: "B1", topic: "ds1_egitim",
      es: "inversión", tr: "yatırım", en: '',
      exEs: "Es una buena inversión a futuro.", exTr: '', exEn: '',
      keywords: ["inversiones", "invertir"],
    },
    {
      id: "ds1_s7_047", level: "B1", topic: "ds1_egitim",
      es: "negocio", tr: "ticaret, iş", en: '',
      exEs: "Hacemos negocios juntos.", exTr: '', exEn: '',
      keywords: ["negocios"],
    },
    {
      id: "ds1_s7_048", level: "B1", topic: "ds1_egitim",
      es: "ordenador", tr: "bilgisayar", en: '',
      exEs: "Trabajo con el ordenador.", exTr: '', exEn: '',
      keywords: ["ordenadores", "computadora"],
    },
    {
      id: "ds1_s7_049", level: "B1", topic: "ds1_egitim",
      es: "pantalla", tr: "ekran", en: '',
      exEs: "La pantalla del móvil está rota.", exTr: '', exEn: '',
      keywords: ["pantallas"],
    },
    {
      id: "ds1_s7_050", level: "B1", topic: "ds1_egitim",
      es: "teclado", tr: "klavye", en: '',
      exEs: "Escribo rápido en el teclado.", exTr: '', exEn: '',
      keywords: ["teclados", "ratón (fare)"],
    },
    {
      id: "ds1_s7_051", level: "B1", topic: "ds1_egitim",
      es: "teléfono", tr: "telefon", en: '',
      exEs: "Contesta el teléfono, por favor.", exTr: '', exEn: '',
      keywords: ["teléfonos", "móvil", "celular"],
    },
    {
      id: "ds1_s7_052", level: "B1", topic: "ds1_egitim",
      es: "red", tr: "ağ", en: '',
      exEs: "Las redes sociales son útiles.", exTr: '', exEn: '',
      keywords: ["redes", "social"],
    },
    {
      id: "ds1_s7_053", level: "B1", topic: "ds1_egitim",
      es: "correo", tr: "posta, e-posta", en: '',
      exEs: "Te mando un correo hoy.", exTr: '', exEn: '',
      keywords: ["correos", "electrónico"],
    },
    {
      id: "ds1_s7_054", level: "B1", topic: "ds1_egitim",
      es: "mensaje", tr: "mesaj", en: '',
      exEs: "Recibí tu mensaje anoche.", exTr: '', exEn: '',
      keywords: ["mensajes"],
    },
    {
      id: "ds1_s7_055", level: "B1", topic: "ds1_egitim",
      es: "archivo", tr: "dosya", en: '',
      exEs: "Guarda el archivo en el ordenador.", exTr: '', exEn: '',
      keywords: ["archivos", "carpeta (klasör)"],
    },
    {
      id: "ds1_s7_056", level: "B1", topic: "ds1_egitim",
      es: "datos", tr: "veriler", en: '',
      exEs: "Analizamos los datos del mes.", exTr: '', exEn: '',
      keywords: ["dato"],
    },
    {
      id: "ds1_s7_057", level: "B1", topic: "ds1_egitim",
      es: "aplicación", tr: "uygulama", en: '',
      exEs: "Descarga esta aplicación gratis.", exTr: '', exEn: '',
      keywords: ["aplicaciones", "app"],
    },
    {
      id: "ds1_s7_058", level: "B1", topic: "ds1_egitim",
      es: "contraseña", tr: "şifre", en: '',
      exEs: "Olvidé mi contraseña.", exTr: '', exEn: '',
      keywords: ["contraseñas"],
    },
    {
      id: "ds1_s8_001", level: "C1", topic: "ds1_soyut",
      es: "vida", tr: "hayat", en: '',
      exEs: "La vida es corta, disfrútala.", exTr: '', exEn: '',
      keywords: ["vidas", "vital"],
    },
    {
      id: "ds1_s8_002", level: "C1", topic: "ds1_soyut",
      es: "muerte", tr: "ölüm", en: '',
      exEs: "La vida y la muerte.", exTr: '', exEn: '',
      keywords: ["muertes", "mortal"],
    },
    {
      id: "ds1_s8_003", level: "C1", topic: "ds1_soyut",
      es: "amor", tr: "aşk", en: '',
      exEs: "El amor verdadero existe.", exTr: '', exEn: '',
      keywords: ["amores", "amoroso"],
    },
    {
      id: "ds1_s8_004", level: "C1", topic: "ds1_soyut",
      es: "odio", tr: "nefret", en: '',
      exEs: "El odio no lleva a nada.", exTr: '', exEn: '',
      keywords: ["odios", "odiar"],
    },
    {
      id: "ds1_s8_005", level: "C1", topic: "ds1_soyut",
      es: "paz", tr: "barış", en: '',
      exEs: "Queremos vivir en paz.", exTr: '', exEn: '',
      keywords: ["paces", "pacífico"],
    },
    {
      id: "ds1_s8_006", level: "C1", topic: "ds1_soyut",
      es: "guerra", tr: "savaş", en: '',
      exEs: "La guerra destruye el país.", exTr: '', exEn: '',
      keywords: ["guerras", "guerrero"],
    },
    {
      id: "ds1_s8_007", level: "C1", topic: "ds1_soyut",
      es: "libertad", tr: "özgürlük", en: '',
      exEs: "Luchamos por nuestra libertad.", exTr: '', exEn: '',
      keywords: ["libertades", "libre"],
    },
    {
      id: "ds1_s8_008", level: "C1", topic: "ds1_soyut",
      es: "justicia", tr: "adalet", en: '',
      exEs: "Pedimos justicia para todos.", exTr: '', exEn: '',
      keywords: ["justicias", "justo"],
    },
    {
      id: "ds1_s8_009", level: "C1", topic: "ds1_soyut",
      es: "verdad", tr: "gerçek, doğru", en: '',
      exEs: "Dime toda la verdad.", exTr: '', exEn: '',
      keywords: ["verdades", "verdadero"],
    },
    {
      id: "ds1_s8_010", level: "C1", topic: "ds1_soyut",
      es: "mentira", tr: "yalan", en: '',
      exEs: "No soporto las mentiras.", exTr: '', exEn: '',
      keywords: ["mentiras", "mentiroso"],
    },
    {
      id: "ds1_s8_011", level: "C1", topic: "ds1_soyut",
      es: "realidad", tr: "gerçeklik", en: '',
      exEs: "Acepta la realidad tal como es.", exTr: '', exEn: '',
      keywords: ["realidades", "real"],
    },
    {
      id: "ds1_s8_012", level: "C1", topic: "ds1_soyut",
      es: "sueño", tr: "rüya, uyku", en: '',
      exEs: "Cumplí mi gran sueño.", exTr: '', exEn: '',
      keywords: ["sueños", "soñar"],
    },
    {
      id: "ds1_s8_013", level: "C1", topic: "ds1_soyut",
      es: "idea", tr: "fikir", en: '',
      exEs: "Tengo una idea brillante.", exTr: '', exEn: '',
      keywords: ["ideas", "ideal"],
    },
    {
      id: "ds1_s8_014", level: "C1", topic: "ds1_soyut",
      es: "opinión", tr: "görüş", en: '',
      exEs: "Respeto tu opinión personal.", exTr: '', exEn: '',
      keywords: ["opiniones", "opinar"],
    },
    {
      id: "ds1_s8_015", level: "C1", topic: "ds1_soyut",
      es: "razón", tr: "sebep, akıl", en: '',
      exEs: "Tienes toda la razón.", exTr: '', exEn: '',
      keywords: ["razones", "razonable"],
    },
    {
      id: "ds1_s8_016", level: "C1", topic: "ds1_soyut",
      es: "causa", tr: "neden", en: '',
      exEs: "Buscamos la causa del error.", exTr: '', exEn: '',
      keywords: ["causas", "causar"],
    },
    {
      id: "ds1_s8_017", level: "C1", topic: "ds1_soyut",
      es: "consecuencia", tr: "sonuç", en: '',
      exEs: "Asume las consecuencias.", exTr: '', exEn: '',
      keywords: ["consecuencias"],
    },
    {
      id: "ds1_s8_018", level: "C1", topic: "ds1_soyut",
      es: "problema", tr: "sorun", en: '',
      exEs: "Resolvemos el problema juntos.", exTr: '', exEn: '',
      keywords: ["problemas", "problemático"],
    },
    {
      id: "ds1_s8_019", level: "C1", topic: "ds1_soyut",
      es: "solución", tr: "çözüm", en: '',
      exEs: "Encontramos una buena solución.", exTr: '', exEn: '',
      keywords: ["soluciones", "solucionar"],
    },
    {
      id: "ds1_s8_020", level: "C1", topic: "ds1_soyut",
      es: "duda", tr: "şüphe", en: '',
      exEs: "No tengo ninguna duda.", exTr: '', exEn: '',
      keywords: ["dudas", "dudar"],
    },
    {
      id: "ds1_s8_021", level: "C1", topic: "ds1_soyut",
      es: "éxito", tr: "başarı", en: '',
      exEs: "Te deseo mucho éxito.", exTr: '', exEn: '',
      keywords: ["éxitos", "exitoso"],
    },
    {
      id: "ds1_s8_022", level: "C1", topic: "ds1_soyut",
      es: "fracaso", tr: "başarısızlık", en: '',
      exEs: "Aprende de cada fracaso.", exTr: '', exEn: '',
      keywords: ["fracasos", "fracasar"],
    },
    {
      id: "ds1_s8_023", level: "C1", topic: "ds1_soyut",
      es: "esfuerzo", tr: "çaba", en: '',
      exEs: "Vale la pena el esfuerzo.", exTr: '', exEn: '',
      keywords: ["esfuerzos", "esforzarse"],
    },
    {
      id: "ds1_s8_024", level: "C1", topic: "ds1_soyut",
      es: "oportunidad", tr: "fırsat", en: '',
      exEs: "Aprovecha esta oportunidad.", exTr: '', exEn: '',
      keywords: ["oportunidades"],
    },
    {
      id: "ds1_s8_025", level: "C1", topic: "ds1_soyut",
      es: "riesgo", tr: "risk", en: '',
      exEs: "Es un riesgo necesario.", exTr: '', exEn: '',
      keywords: ["riesgos", "arriesgado"],
    },
    {
      id: "ds1_s8_026", level: "C1", topic: "ds1_soyut",
      es: "cambio", tr: "değişim", en: '',
      exEs: "El cambio empieza por ti.", exTr: '', exEn: '',
      keywords: ["cambios", "cambiar"],
    },
    {
      id: "ds1_s8_027", level: "C1", topic: "ds1_soyut",
      es: "desarrollo", tr: "gelişim", en: '',
      exEs: "El desarrollo del país avanza.", exTr: '', exEn: '',
      keywords: ["desarrollos", "desarrollar"],
    },
    {
      id: "ds1_s8_028", level: "C1", topic: "ds1_soyut",
      es: "historia", tr: "tarih, hikaye", en: '',
      exEs: "Me gusta la historia antigua.", exTr: '', exEn: '',
      keywords: ["historias", "histórico"],
    },
    {
      id: "ds1_s8_029", level: "C1", topic: "ds1_soyut",
      es: "cultura", tr: "kültür", en: '',
      exEs: "Conocer otra cultura enriquece.", exTr: '', exEn: '',
      keywords: ["culturas", "cultural"],
    },
    {
      id: "ds1_s8_030", level: "C1", topic: "ds1_soyut",
      es: "sociedad", tr: "toplum", en: '',
      exEs: "Vivimos en una sociedad moderna.", exTr: '', exEn: '',
      keywords: ["sociedades", "social"],
    },
    {
      id: "ds1_s8_031", level: "C1", topic: "ds1_soyut",
      es: "gobierno", tr: "hükümet", en: '',
      exEs: "El gobierno aprobó la ley.", exTr: '', exEn: '',
      keywords: ["gobiernos", "gobernar"],
    },
    {
      id: "ds1_s8_032", level: "C1", topic: "ds1_soyut",
      es: "política", tr: "siyaset", en: '',
      exEs: "No me interesa la política.", exTr: '', exEn: '',
      keywords: ["políticas", "político"],
    },
    {
      id: "ds1_s8_033", level: "C1", topic: "ds1_soyut",
      es: "ley", tr: "yasa, kanun", en: '',
      exEs: "Todos somos iguales ante la ley.", exTr: '', exEn: '',
      keywords: ["leyes", "legal"],
    },
    {
      id: "ds1_s8_034", level: "C1", topic: "ds1_soyut",
      es: "derecho", tr: "hak, hukuk", en: '',
      exEs: "Tenemos derecho a opinar.", exTr: '', exEn: '',
      keywords: ["derechos"],
    },
    {
      id: "ds1_s8_035", level: "C1", topic: "ds1_soyut",
      es: "deber", tr: "görev", en: '',
      exEs: "Cumple con tu deber.", exTr: '', exEn: '',
      keywords: ["deberes"],
    },
    {
      id: "ds1_s8_036", level: "C1", topic: "ds1_soyut",
      es: "seguridad", tr: "güvenlik", en: '',
      exEs: "La seguridad es lo primero.", exTr: '', exEn: '',
      keywords: ["seguridades", "seguro"],
    },
    {
      id: "ds1_s8_037", level: "C1", topic: "ds1_soyut",
      es: "peligro", tr: "tehlike", en: '',
      exEs: "Hay peligro de accidente.", exTr: '', exEn: '',
      keywords: ["peligros", "peligroso"],
    },
    {
      id: "ds1_s8_038", level: "C1", topic: "ds1_soyut",
      es: "prueba", tr: "kanıt, sınav", en: '',
      exEs: "No hay pruebas contra él.", exTr: '', exEn: '',
      keywords: ["pruebas", "probar"],
    },
    {
      id: "ds1_s8_039", level: "C1", topic: "ds1_soyut",
      es: "ambiente", tr: "çevre, ortam", en: '',
      exEs: "Cuidamos el medio ambiente.", exTr: '', exEn: '',
      keywords: ["ambientes", "ambiental"],
    },
    {
      id: "ds1_s8_040", level: "C1", topic: "ds1_soyut",
      es: "población", tr: "nüfus", en: '',
      exEs: "La población crece rápido.", exTr: '', exEn: '',
      keywords: ["poblaciones"],
    },
    {
      id: "ds1_s8_041", level: "C1", topic: "ds1_soyut",
      es: "igualdad", tr: "eşitlik", en: '',
      exEs: "Luchamos por la igualdad.", exTr: '', exEn: '',
      keywords: ["igualdades", "igual"],
    },
    {
      id: "ds1_s8_042", level: "C1", topic: "ds1_soyut",
      es: "acuerdo", tr: "anlaşma", en: '',
      exEs: "Llegamos a un buen acuerdo.", exTr: '', exEn: '',
      keywords: ["acuerdos", "acordar"],
    },
    {
      id: "ds1_s8_043", level: "C1", topic: "ds1_soyut",
      es: "confianza", tr: "güven", en: '',
      exEs: "Tengo plena confianza en ti.", exTr: '', exEn: '',
      keywords: ["confianzas", "confiar"],
    },
    {
      id: "ds1_s8_044", level: "C1", topic: "ds1_soyut",
      es: "respeto", tr: "saygı", en: '',
      exEs: "El respeto es fundamental.", exTr: '', exEn: '',
      keywords: ["respetos", "respetar"],
    },
    {
      id: "ds1_s8_045", level: "C1", topic: "ds1_soyut",
      es: "miedo", tr: "korku", en: '',
      exEs: "No tengas miedo de fallar.", exTr: '', exEn: '',
      keywords: ["miedos", "miedoso"],
    },
    {
      id: "ds1_s8_046", level: "C1", topic: "ds1_soyut",
      es: "esperanza", tr: "umut", en: '',
      exEs: "Nunca pierdas la esperanza.", exTr: '', exEn: '',
      keywords: ["esperanzas", "esperar"],
    },
    {
      id: "ds1_s8_047", level: "C1", topic: "ds1_soyut",
      es: "orgullo", tr: "gurur", en: '',
      exEs: "Siento orgullo de ti.", exTr: '', exEn: '',
      keywords: ["orgullos", "orgulloso"],
    },
    {
      id: "ds1_s8_048", level: "C1", topic: "ds1_soyut",
      es: "culpa", tr: "suç, kabahat", en: '',
      exEs: "No es culpa tuya.", exTr: '', exEn: '',
      keywords: ["culpas", "culpable"],
    },
    {
      id: "ds1_s8_049", level: "C1", topic: "ds1_soyut",
      es: "experiencia", tr: "deneyim", en: '',
      exEs: "Tengo mucha experiencia laboral.", exTr: '', exEn: '',
      keywords: ["experiencias"],
    },
    {
      id: "ds1_s8_050", level: "C1", topic: "ds1_soyut",
      es: "habilidad", tr: "beceri", en: '',
      exEs: "Tiene gran habilidad social.", exTr: '', exEn: '',
      keywords: ["habilidades", "hábil"],
    },
    {
      id: "ds1_s8_051", level: "C1", topic: "ds1_soyut",
      es: "actitud", tr: "tutum", en: '',
      exEs: "Me gusta tu actitud positiva.", exTr: '', exEn: '',
      keywords: ["actitudes"],
    },
    {
      id: "ds1_s8_052", level: "C1", topic: "ds1_soyut",
      es: "ventaja", tr: "avantaj", en: '',
      exEs: "Es una gran ventaja.", exTr: '', exEn: '',
      keywords: ["ventajas", "desventaja"],
    },
    {
      id: "ds1_s8_053", level: "C1", topic: "ds1_soyut",
      es: "objetivo", tr: "amaç, hedef", en: '',
      exEs: "Logramos nuestro objetivo.", exTr: '', exEn: '',
      keywords: ["objetivos"],
    },
    {
      id: "ds1_s8_054", level: "C1", topic: "ds1_soyut",
      es: "lograr", tr: "başarmak", en: '',
      exEs: "Logramos terminar a tiempo.", exTr: '', exEn: '',
      keywords: ["logro", "logra", "logre", "logrado"],
    },
    {
      id: "ds1_s8_055", level: "C1", topic: "ds1_soyut",
      es: "aceptar", tr: "kabul etmek", en: '',
      exEs: "Acepto tu invitación.", exTr: '', exEn: '',
      keywords: ["acepto", "acepta", "acepte", "aceptado"],
    },
    {
      id: "ds1_s8_056", level: "C1", topic: "ds1_soyut",
      es: "rechazar", tr: "reddetmek", en: '',
      exEs: "Rechazó la oferta de trabajo.", exTr: '', exEn: '',
      keywords: ["rechazo", "rechaza", "rechace", "rechazado"],
    },
    {
      id: "ds1_s8_057", level: "C1", topic: "ds1_soyut",
      es: "permitir", tr: "izin vermek", en: '',
      exEs: "No está permitido fumar aquí.", exTr: '', exEn: '',
      keywords: ["permito", "permite", "permita", "permitido"],
    },
    {
      id: "ds1_s8_058", level: "C1", topic: "ds1_soyut",
      es: "prohibir", tr: "yasaklamak", en: '',
      exEs: "Prohibido el paso.", exTr: '', exEn: '',
      keywords: ["prohíbo", "prohíbe", "prohíba", "prohibido"],
    },
    {
      id: "ds1_s8_059", level: "C1", topic: "ds1_soyut",
      es: "exigir", tr: "talep etmek", en: '',
      exEs: "Exijo una explicación clara.", exTr: '', exEn: '',
      keywords: ["exijo", "exige", "exija", "exigido"],
    },
    {
      id: "ds1_s8_060", level: "C1", topic: "ds1_soyut",
      es: "evitar", tr: "kaçınmak", en: '',
      exEs: "Evita cometer el mismo error.", exTr: '', exEn: '',
      keywords: ["evito", "evita", "evite", "evitado"],
    },
    {
      id: "ds1_s8_061", level: "C1", topic: "ds1_soyut",
      es: "mejorar", tr: "iyileştirmek", en: '',
      exEs: "Tu español mejora cada día.", exTr: '', exEn: '',
      keywords: ["mejoro", "mejora", "mejore", "mejorado"],
    },
    {
      id: "ds1_s8_062", level: "C1", topic: "ds1_soyut",
      es: "aumentar", tr: "artmak, artırmak", en: '',
      exEs: "Aumentan los precios este año.", exTr: '', exEn: '',
      keywords: ["aumento", "aumenta", "aumente", "aumentado"],
    },
    {
      id: "ds1_s8_063", level: "C1", topic: "ds1_soyut",
      es: "disminuir", tr: "azalmak", en: '',
      exEs: "Disminuye el riesgo de error.", exTr: '', exEn: '',
      keywords: ["disminuyo", "disminuye", "disminuya"],
    },
    {
      id: "ds1_s8_064", level: "C1", topic: "ds1_soyut",
      es: "crear", tr: "yaratmak", en: '',
      exEs: "Creamos algo nuevo juntos.", exTr: '', exEn: '',
      keywords: ["creo", "crea", "cree", "creado"],
    },
    {
      id: "ds1_s8_065", level: "C1", topic: "ds1_soyut",
      es: "destruir", tr: "yok etmek", en: '',
      exEs: "El fuego destruyó el bosque.", exTr: '', exEn: '',
      keywords: ["destruyo", "destruye", "destruya", "destruido"],
    },
    {
      id: "ds1_s8_066", level: "C1", topic: "ds1_soyut",
      es: "producir", tr: "üretmek", en: '',
      exEs: "España produce buen aceite.", exTr: '', exEn: '',
      keywords: ["produzco", "produce", "produzca", "producido"],
    },
    {
      id: "ds1_s8_067", level: "C1", topic: "ds1_soyut",
      es: "mantener", tr: "sürdürmek", en: '',
      exEs: "Mantenemos el contacto.", exTr: '', exEn: '',
      keywords: ["mantengo", "mantiene", "mantenga", "mantenido"],
    },
    {
      id: "ds1_s8_068", level: "C1", topic: "ds1_soyut",
      es: "ocurrir", tr: "meydana gelmek", en: '',
      exEs: "¿Qué ocurrió anoche?", exTr: '', exEn: '',
      keywords: ["ocurre", "ocurra", "ocurrido"],
    },
    {
      id: "ds1_s8_069", level: "C1", topic: "ds1_soyut",
      es: "depender", tr: "bağlı olmak", en: '',
      exEs: "Todo depende de ti.", exTr: '', exEn: '',
      keywords: ["dependo", "depende", "dependa", "dependido"],
    },
    {
      id: "ds1_s8_070", level: "C1", topic: "ds1_soyut",
      es: "incluir", tr: "dahil etmek", en: '',
      exEs: "El precio incluye desayuno.", exTr: '', exEn: '',
      keywords: ["incluyo", "incluye", "incluya", "incluido"],
    },
    {
      id: "ds1_s8_071", level: "C1", topic: "ds1_soyut",
      es: "compartir", tr: "paylaşmak", en: '',
      exEs: "Compartimos el mismo piso.", exTr: '', exEn: '',
      keywords: ["comparto", "comparte", "comparta", "compartido"],
    },
    {
      id: "ds1_s8_072", level: "C1", topic: "ds1_soyut",
      es: "comparar", tr: "karşılaştırmak", en: '',
      exEs: "No compares tu vida con otras.", exTr: '', exEn: '',
      keywords: ["comparo", "compara", "compare", "comparado"],
    },
    {
      id: "ds1_s8_073", level: "C1", topic: "ds1_soyut",
      es: "demostrar", tr: "kanıtlamak", en: '',
      exEs: "Demuestra lo que vales.", exTr: '', exEn: '',
      keywords: ["demuestro", "demuestra", "demuestre", "demostrado"],
    },
    {
      id: "ds1_s8_074", level: "C1", topic: "ds1_soyut",
      es: "confiar", tr: "güvenmek", en: '',
      exEs: "Confío plenamente en ti.", exTr: '', exEn: '',
      keywords: ["confío", "confía", "confíe", "confiado"],
    },
    {
      id: "ds1_s8_075", level: "C1", topic: "ds1_soyut",
      es: "prometer", tr: "söz vermek", en: '',
      exEs: "Te prometo que iré.", exTr: '', exEn: '',
      keywords: ["prometo", "promete", "prometa", "prometido"],
    },
    {
      id: "ds1_s8_076", level: "C1", topic: "ds1_soyut",
      es: "apoyar", tr: "desteklemek", en: '',
      exEs: "Te apoyo en tu decisión.", exTr: '', exEn: '',
      keywords: ["apoyo", "apoya", "apoye", "apoyado"],
    },
    {
      id: "ds1_s8_077", level: "C1", topic: "ds1_soyut",
      es: "defender", tr: "savunmak", en: '',
      exEs: "Defiende tus derechos.", exTr: '', exEn: '',
      keywords: ["defiendo", "defiende", "defienda", "defendido"],
    },
    {
      id: "ds1_s8_078", level: "C1", topic: "ds1_soyut",
      es: "cuidar", tr: "bakmak, korumak", en: '',
      exEs: "Cuídate mucho, amigo.", exTr: '', exEn: '',
      keywords: ["cuido", "cuida", "cuide", "cuidado"],
    },
    {
      id: "ds1_s8_079", level: "C1", topic: "ds1_soyut",
      es: "disfrutar", tr: "keyif almak", en: '',
      exEs: "Disfruta del momento.", exTr: '', exEn: '',
      keywords: ["disfruto", "disfruta", "disfrute", "disfrutado"],
    },
    {
      id: "ds1_s8_080", level: "C1", topic: "ds1_soyut",
      es: "aprovechar", tr: "değerlendirmek", en: '',
      exEs: "Aprovecha el buen tiempo.", exTr: '', exEn: '',
      keywords: ["aprovecho", "aprovecha", "aproveche", "aprovechado"],
    },
    {
      id: "ds1_s8_081", level: "C1", topic: "ds1_soyut",
      es: "hipótesis", tr: "varsayım", en: '',
      exEs: "Planteamos una nueva hipótesis.", exTr: '', exEn: '',
      keywords: ["hipótesis (tekil", "çoğul)", "hipotético"],
    },
    {
      id: "ds1_s8_082", level: "C1", topic: "ds1_soyut",
      es: "evidencia", tr: "kanıt, bulgu", en: '',
      exEs: "Las evidencias son claras.", exTr: '', exEn: '',
      keywords: ["evidencias", "evidente"],
    },
    {
      id: "ds1_s8_083", level: "C1", topic: "ds1_soyut",
      es: "enfoque", tr: "yaklaşım", en: '',
      exEs: "Cambiamos el enfoque del tema.", exTr: '', exEn: '',
      keywords: ["enfoques", "enfocar"],
    },
    {
      id: "ds1_s8_084", level: "C1", topic: "ds1_soyut",
      es: "criterio", tr: "ölçüt", en: '',
      exEs: "Sigue un criterio lógico.", exTr: '', exEn: '',
      keywords: ["criterios"],
    },
    {
      id: "ds1_s8_085", level: "C1", topic: "ds1_soyut",
      es: "fenómeno", tr: "olgu", en: '',
      exEs: "Es un fenómeno social nuevo.", exTr: '', exEn: '',
      keywords: ["fenómenos"],
    },
    {
      id: "ds1_s8_086", level: "C1", topic: "ds1_soyut",
      es: "perspectiva", tr: "bakış açısı", en: '',
      exEs: "Desde otra perspectiva es fácil.", exTr: '', exEn: '',
      keywords: ["perspectivas"],
    },
    {
      id: "ds1_s8_087", level: "C1", topic: "ds1_soyut",
      es: "matiz", tr: "nüans, ince fark", en: '',
      exEs: "Hay un pequeño matiz ahí.", exTr: '', exEn: '',
      keywords: ["matices", "matizar"],
    },
    {
      id: "ds1_s8_088", level: "C1", topic: "ds1_soyut",
      es: "coherencia", tr: "tutarlılık", en: '',
      exEs: "Habla con total coherencia.", exTr: '', exEn: '',
      keywords: ["coherencias", "coherente"],
    },
    {
      id: "ds1_s8_089", level: "C1", topic: "ds1_soyut",
      es: "sesgo", tr: "yanlılık", en: '',
      exEs: "Evita cualquier sesgo personal.", exTr: '', exEn: '',
      keywords: ["sesgos", "sesgado"],
    },
    {
      id: "ds1_s8_090", level: "C1", topic: "ds1_soyut",
      es: "consenso", tr: "uzlaşı", en: '',
      exEs: "Llegamos a un consenso general.", exTr: '', exEn: '',
      keywords: ["consensos", "consensuar"],
    },
    {
      id: "ds1_s8_091", level: "C1", topic: "ds1_soyut",
      es: "coyuntura", tr: "konjonktür, durum", en: '',
      exEs: "En la coyuntura actual es difícil.", exTr: '', exEn: '',
      keywords: ["coyunturas", "coyuntural"],
    },
    {
      id: "ds1_s8_092", level: "C1", topic: "ds1_soyut",
      es: "auge", tr: "yükseliş, zirve", en: '',
      exEs: "El turismo está en pleno auge.", exTr: '', exEn: '',
      keywords: ["auges"],
    },
    {
      id: "ds1_s8_093", level: "C1", topic: "ds1_soyut",
      es: "incertidumbre", tr: "belirsizlik", en: '',
      exEs: "Vivimos tiempos de incertidumbre.", exTr: '', exEn: '',
      keywords: ["incertidumbres", "incierto"],
    },
    {
      id: "ds1_s8_094", level: "C1", topic: "ds1_soyut",
      es: "abordar", tr: "ele almak", en: '',
      exEs: "Abordamos el problema hoy.", exTr: '', exEn: '',
      keywords: ["abordo", "aborda", "aborde", "abordado"],
    },
    {
      id: "ds1_s8_095", level: "C1", topic: "ds1_soyut",
      es: "fomentar", tr: "teşvik etmek", en: '',
      exEs: "Fomentamos el deporte.", exTr: '', exEn: '',
      keywords: ["fomento", "fomenta", "fomente", "fomentado"],
    },
    {
      id: "ds1_s8_096", level: "C1", topic: "ds1_soyut",
      es: "impulsar", tr: "ivme kazandırmak", en: '',
      exEs: "Impulsamos nuevas ideas.", exTr: '', exEn: '',
      keywords: ["impulso", "impulsa", "impulse", "impulsado"],
    },
    {
      id: "ds1_s8_097", level: "C1", topic: "ds1_soyut",
      es: "eludir", tr: "kaçınmak, sıyrılmak", en: '',
      exEs: "No eludas tu responsabilidad.", exTr: '', exEn: '',
      keywords: ["eludo", "elude", "eluda", "eludido"],
    },
    {
      id: "ds1_s8_098", level: "C1", topic: "ds1_soyut",
      es: "afrontar", tr: "yüzleşmek, göğüs germek", en: '',
      exEs: "Afrontamos el reto con valor.", exTr: '', exEn: '',
      keywords: ["afronto", "afronta", "afronte", "afrontado"],
    },
    {
      id: "ds1_s8_099", level: "C1", topic: "ds1_soyut",
      es: "discernir", tr: "ayırt etmek", en: '',
      exEs: "Hay que discernir lo importante.", exTr: '', exEn: '',
      keywords: ["discierno", "discierne", "discierna"],
    },
    {
      id: "ds1_s8_100", level: "C1", topic: "ds1_soyut",
      es: "imprescindible", tr: "vazgeçilmez", en: '',
      exEs: "El agua es imprescindible.", exTr: '', exEn: '',
      keywords: ["imprescindibles", "prescindir"],
    },
    {
      id: "ds1_s8_101", level: "C1", topic: "ds1_soyut",
      es: "inherente", tr: "doğasında olan", en: '',
      exEs: "Es un riesgo inherente.", exTr: '', exEn: '',
      keywords: ["inherentes"],
    },
    {
      id: "ds1_s8_102", level: "C1", topic: "ds1_soyut",
      es: "exhaustivo", tr: "kapsamlı", en: '',
      exEs: "Hicimos un estudio exhaustivo.", exTr: '', exEn: '',
      keywords: ["exhaustiva", "exhaustivos", "exhaustivamente"],
    },
    {
      id: "ds1_s8_103", level: "C1", topic: "ds1_soyut",
      es: "efímero", tr: "geçici", en: '',
      exEs: "La fama es efímera.", exTr: '', exEn: '',
      keywords: ["efímera", "efímeros"],
    },
    {
      id: "ds1_s8_104", level: "C1", topic: "ds1_soyut",
      es: "sin embargo", tr: "bununla birlikte", en: '',
      exEs: "Es difícil; sin embargo, lo haré.", exTr: '', exEn: '',
      keywords: ["no obstante", "pero"],
    },
    {
      id: "ds1_s8_105", level: "C1", topic: "ds1_soyut",
      es: "por lo tanto", tr: "bu nedenle", en: '',
      exEs: "Llueve; por lo tanto, me quedo.", exTr: '', exEn: '',
      keywords: ["por ende", "así que"],
    },
    {
      id: "ds1_s8_106", level: "C1", topic: "ds1_soyut",
      es: "a pesar de", tr: "-e rağmen", en: '',
      exEs: "Salimos a pesar de la lluvia.", exTr: '', exEn: '',
      keywords: ["aunque"],
    },
    {
      id: "ds1_s8_107", level: "C1", topic: "ds1_soyut",
      es: "hoy por hoy", tr: "bugün itibarıyla", en: '',
      exEs: "Hoy por hoy es la mejor opción.", exTr: '', exEn: '',
      keywords: ["actualmente"],
    },
    {
      id: "ds2_s1_001", level: "A0", topic: "ds2_selam",
      es: "¿Qué pasa, tío?", tr: "Naber dostum / kanka?", en: '',
      exEs: "¡Eh, qué pasa tío! ¿Cómo va todo?", exTr: '', exEn: '',
      keywords: ["tío (e)", "tía (d)", "tíos", "tías"],
    },
    {
      id: "ds2_s1_002", level: "A0", topic: "ds2_selam",
      es: "¿Qué tal andas?", tr: "Nasıl gidiyor?", en: '',
      exEs: "¿Qué tal andas últimamente, tía?", exTr: '', exEn: '',
      keywords: ["andar (ando", "andas", "anda)"],
    },
    {
      id: "ds2_s1_003", level: "A0", topic: "ds2_selam",
      es: "¿Qué hay de nuevo?", tr: "Ne var ne yok?", en: '',
      exEs: "Cuéntame, ¿qué hay de nuevo por tu vida?", exTr: '', exEn: '',
      keywords: ["haber (hay)"],
    },
    {
      id: "ds2_s1_004", level: "A0", topic: "ds2_selam",
      es: "¡Hombre! ¿Tú por aquí?", tr: "Vay! Sen buralarda mıydın?", en: '',
      exEs: "¡Hombre, cuánto tiempo! ¿Tú por aquí?", exTr: '', exEn: '',
      keywords: ["hombre (ünlem)"],
    },
    {
      id: "ds2_s1_005", level: "A0", topic: "ds2_selam",
      es: "¡Qué pasa, máquina!", tr: "Naber kral / efsane!", en: '',
      exEs: "¡Qué pasa, máquina! ¿Listo para hoy?", exTr: '', exEn: '',
      keywords: ["máquina", "crack", "fiera"],
    },
    {
      id: "ds2_s1_006", level: "A0", topic: "ds2_selam",
      es: "¿Qué onda? / ¿Qué hubo?", tr: "Naber? (Latin Amerika)", en: '',
      exEs: "¿Qué onda, güey? ¿Todo chido?", exTr: '', exEn: '',
      keywords: ["onda", "haber"],
    },
    {
      id: "ds2_s1_007", level: "A0", topic: "ds2_selam",
      es: "¡Vaya tela!", tr: "Hadi ya! / Ne iş ama!", en: '',
      exEs: "¿Que perdiste el vuelo? ¡Vaya tela!", exTr: '', exEn: '',
      keywords: ["tela"],
    },
    {
      id: "ds2_s1_008", level: "A0", topic: "ds2_selam",
      es: "¡No me digas!", tr: "Yok artık! / Deme ya!", en: '',
      exEs: "¿En serio te dijo eso? ¡No me digas!", exTr: '', exEn: '',
      keywords: ["decir (digo", "dices", "digas)"],
    },
    {
      id: "ds2_s1_009", level: "A0", topic: "ds2_selam",
      es: "¡De puta madre!", tr: "Süper! / Efsane! (Argo)", en: '',
      exEs: "El concierto estuvo de puta madre.", exTr: '', exEn: '',
      keywords: ["madre"],
    },
    {
      id: "ds2_s1_010", level: "A0", topic: "ds2_selam",
      es: "¡Qué guay!", tr: "Ne harika! / Çok iyi!", en: '',
      exEs: "¡Qué guay tu chaqueta nueva!", exTr: '', exEn: '',
      keywords: ["guay (değişmez)"],
    },
    {
      id: "ds2_s1_011", level: "A0", topic: "ds2_selam",
      es: "¡Qué fuerte!", tr: "İnanılmaz! / Şok edici!", en: '',
      exEs: "¿Se casaron ayer? ¡Qué fuerte!", exTr: '', exEn: '',
      keywords: ["fuerte", "fuertes"],
    },
    {
      id: "ds2_s1_012", level: "A0", topic: "ds2_selam",
      es: "¡Flipante! / ¡Alucinante!", tr: "Akıl almaz! / Uçurucu!", en: '',
      exEs: "Lo que vi anoche fue flipante.", exTr: '', exEn: '',
      keywords: ["flipar (flipo", "flipas", "flipa)"],
    },
    {
      id: "ds2_s1_013", level: "A0", topic: "ds2_selam",
      es: "¡Venga, vamos!", tr: "Hadi gidelim!", en: '',
      exEs: "¡Venga, vamos que llegamos tarde!", exTr: '', exEn: '',
      keywords: ["venir (venga)", "ir (vamos)"],
    },
    {
      id: "ds2_s1_014", level: "A0", topic: "ds2_selam",
      es: "¡Dale! / ¡A tope!", tr: "Yapıştır! / Tam gaz!", en: '',
      exEs: "¡Dale duro! Hoy estamos a tope.", exTr: '', exEn: '',
      keywords: ["dar (da + le)", "tope"],
    },
    {
      id: "ds2_s1_015", level: "A0", topic: "ds2_selam",
      es: "Me mola mucho.", tr: "Çok hoşuma gitti / Bayıldım.", en: '',
      exEs: "Esa chica me mola un montón.", exTr: '', exEn: '',
      keywords: ["molar (mola", "molan", "moló)"],
    },
    {
      id: "ds2_s1_016", level: "A0", topic: "ds2_selam",
      es: "Estoy de bajón.", tr: "Modum düşük / Moralim bozuk.", en: '',
      exEs: "Hoy estoy de bajón, no salgo.", exTr: '', exEn: '',
      keywords: ["bajón", "subidón (yüksek mod)"],
    },
    {
      id: "ds2_s1_017", level: "A0", topic: "ds2_selam",
      es: "Me da igual.", tr: "Umurumda değil / Fark etmez.", en: '',
      exEs: "Haz lo que quieras, me da igual.", exTr: '', exEn: '',
      keywords: ["dar (da", "dio)"],
    },
    {
      id: "ds2_s1_018", level: "A0", topic: "ds2_selam",
      es: "Paso de todo.", tr: "Her şeyi boş verdim / Takmıyorum.", en: '',
      exEs: "Hoy paso de trabajar, me quedo en casa.", exTr: '', exEn: '',
      keywords: ["pasar (paso", "pasas", "pasa)"],
    },
    {
      id: "ds2_s1_019", level: "A0", topic: "ds2_selam",
      es: "¡Qué palo! / ¡Qué pereza!", tr: "Ne üşengeçlik / Off hiç çekilmez!", en: '',
      exEs: "¿Ir hasta allá andando? ¡Qué pereza!", exTr: '', exEn: '',
      keywords: ["palo", "pereza"],
    },
    {
      id: "ds2_s1_020", level: "A0", topic: "ds2_selam",
      es: "Es la hostia / Es la caña.", tr: "Müthiş bir şey / Çok iyi.", en: '',
      exEs: "Este bar es la caña, siempre hay ambiente.", exTr: '', exEn: '',
      keywords: ["hostia", "caña"],
    },
    {
      id: "ds2_s1_021", level: "A0", topic: "ds2_selam",
      es: "¡Ni de coña!", tr: "Asla! / Şakası bile olamaz!", en: '',
      exEs: "¿Prestarte mi coche? ¡Ni de coña!", exTr: '', exEn: '',
      keywords: ["coña (şaka)"],
    },
    {
      id: "ds2_s1_022", level: "A0", topic: "ds2_selam",
      es: "Estoy flipando.", tr: "Şoktayım / Aklım almıyor.", en: '',
      exEs: "Estoy flipando con lo que me cuentas.", exTr: '', exEn: '',
      keywords: ["flipar (estoy flipando)"],
    },
    {
      id: "ds2_s1_023", level: "A0", topic: "ds2_selam",
      es: "¡Qué morro tienes!", tr: "Ne yüzsüzsün / Ne uyanıksın!", en: '',
      exEs: "Te comes mi comida sin pedir, ¡qué morro tienes!", exTr: '', exEn: '',
      keywords: ["morro"],
    },
    {
      id: "ds2_s1_024", level: "A0", topic: "ds2_selam",
      es: "¡Cállate ya!", tr: "Kes sesini artık! (Şakacı/Ciddi)", en: '',
      exEs: "¡Cállate ya, no digas tonterías!", exTr: '', exEn: '',
      keywords: ["callar (cállate", "callaos)"],
    },
    {
      id: "ds2_s1_025", level: "A0", topic: "ds2_selam",
      es: "No te rayes.", tr: "Kafana takma / Kuruntu yapma.", en: '',
      exEs: "Tranquilo, no te rayes por eso.", exTr: '', exEn: '',
      keywords: ["rayarse (me rayo", "te rayas)"],
    },
    {
      id: "ds2_s1_026", level: "A0", topic: "ds2_selam",
      es: "Qué pesado eres.", tr: "Ne yapışkansın / Ne kafa ütüledin.", en: '',
      exEs: "Deja de insistir, qué pesado eres.", exTr: '', exEn: '',
      keywords: ["pesado (e)", "pesada (d)"],
    },
    {
      id: "ds2_s1_027", level: "A0", topic: "ds2_selam",
      es: "Me piro / Me largo.", tr: "Ben kaçar / Uzuyorum.", en: '',
      exEs: "Es muy tarde, me piro a casa.", exTr: '', exEn: '',
      keywords: ["pirarse (me piro)", "largarse"],
    },
    {
      id: "ds2_s1_028", level: "A0", topic: "ds2_selam",
      es: "Currar mucho.", tr: "Çok çalışmak (Argo iş).", en: '',
      exEs: "Hoy me toca currar hasta las diez.", exTr: '', exEn: '',
      keywords: ["currar (curro", "curras)", "curro (iş)"],
    },
    {
      id: "ds2_s1_029", level: "A0", topic: "ds2_selam",
      es: "No tener ni un duro / estar sin blanca.", tr: "Meteliksiz kalmak / Beş parasız olmak.", en: '',
      exEs: "No puedo salir, estoy sin blanca.", exTr: '', exEn: '',
      keywords: ["blanca", "pasta (para)"],
    },
    {
      id: "ds2_s1_030", level: "A0", topic: "ds2_selam",
      es: "Tener mucha pasta.", tr: "Çok parası olmak.", en: '',
      exEs: "Ese tío tiene mucha pasta.", exTr: '', exEn: '',
      keywords: ["pasta (argo para)"],
    },
    {
      id: "ds2_s1_031", level: "A0", topic: "ds2_selam",
      es: "Ir de marcha / salir de fiesta.", tr: "Gece eğlencesine / partiye çıkmak.", en: '',
      exEs: "Este viernes salimos de marcha.", exTr: '', exEn: '',
      keywords: ["marcha", "fiesta"],
    },
    {
      id: "ds2_s1_032", level: "A0", topic: "ds2_selam",
      es: "Pillar una borrachera / ir pedo.", tr: "Zil zurna sarhoş olmak.", en: '',
      exEs: "Anoche pillamos una buena borrachera.", exTr: '', exEn: '',
      keywords: ["pillar", "pedo"],
    },
    {
      id: "ds2_s1_033", level: "A0", topic: "ds2_selam",
      es: "Tener resaca.", tr: "Akşamdan kalma olmak.", en: '',
      exEs: "Hoy no puedo ni moverme, tengo resaca.", exTr: '', exEn: '',
      keywords: ["resaca"],
    },
    {
      id: "ds2_s1_034", level: "A0", topic: "ds2_selam",
      es: "¡Qué vergüenza!", tr: "Ne utanç verici! / Ayıp ya!", en: '',
      exEs: "Me caí delante de todos, ¡qué vergüenza!", exTr: '', exEn: '',
      keywords: ["vergüenza"],
    },
    {
      id: "ds2_s1_035", level: "A0", topic: "ds2_selam",
      es: "¡Ostras! / ¡Joder! / ¡Coño!", tr: "Hay aksi! / Vay anasını! (Ünlemler)", en: '',
      exEs: "¡Joder, se me olvidó el móvil en el bar!", exTr: '', exEn: '',
      keywords: ["ostras (yumuşak)", "joder (sert)"],
    },
    {
      id: "ds2_s2_001", level: "A2", topic: "ds2_rompehielos",
      es: "Perdona, ¿tienes fuego?", tr: "Pardon, ateşin var mı?", en: '',
      exEs: "Perdona, ¿tienes fuego? Se me acabó el mechero.", exTr: '', exEn: '',
      keywords: ["perdonar (perdona", "perdonad)", "tener"],
    },
    {
      id: "ds2_s2_002", level: "A2", topic: "ds2_rompehielos",
      es: "Disculpa, ¿me vigilas un segundo las cosas?", tr: "Affedersin, bir saniye eşyalarıma bakar mısın?", en: '',
      exEs: "Disculpa, voy al baño, ¿me vigilas un segundo las cosas?", exTr: '', exEn: '',
      keywords: ["disculpar", "vigilar (vigilas)"],
    },
    {
      id: "ds2_s2_003", level: "A2", topic: "ds2_rompehielos",
      es: "Oye, ¿qué es eso que estáis tomando? Tiene buena pinta.", tr: "Hey, o içtiğiniz şey ne? Çok güzel görünüyor.", en: '',
      exEs: "Oye, ¿qué es eso que estáis tomando? Tiene muy buena pinta.", exTr: '', exEn: '',
      keywords: ["oír (oye", "oíd)", "tomar", "pintar"],
    },
    {
      id: "ds2_s2_004", level: "A2", topic: "ds2_rompehielos",
      es: "Perdonad que os moleste, ¿sois de por aquí?", tr: "Rahatsız ettiğim için kusura bakmayın, buralı mısınız?", en: '',
      exEs: "Perdonad que os moleste, acabamos de llegar, ¿sois de por aquí?", exTr: '', exEn: '',
      keywords: ["molestar (moleste)", "ser (sois)"],
    },
    {
      id: "ds2_s2_005", level: "A2", topic: "ds2_rompehielos",
      es: "¿Me dais vuestra opinión sobre algo?", tr: "Bir konuda fikrinizi alabilir miyim?", en: '',
      exEs: "Chicas, ¿me dais vuestra opinión sobre algo rápido?", exTr: '', exEn: '',
      keywords: ["dar (dais)", "opinión"],
    },
    {
      id: "ds2_s2_006", level: "A2", topic: "ds2_rompehielos",
      es: "Necesito el punto de vista de una chica.", tr: "Bir kızın bakış açısına ihtiyacım var.", en: '',
      exEs: "Necesito el punto de vista de una chica para ganar una apuesta.", exTr: '', exEn: '',
      keywords: ["necesitar (necesito)"],
    },
    {
      id: "ds2_s2_007", level: "A2", topic: "ds2_rompehielos",
      es: "Oye, os veo muy serias, ¿todo bien por esa mesa?", tr: "Hey, sizi çok ciddi görüyorum, o masada her şey yolunda mı?", en: '',
      exEs: "Oye, os veo muy serias, ¿todo bien por esa mesa o os aburrís?", exTr: '', exEn: '',
      keywords: ["ver (veo)", "serio (serias)"],
    },
    {
      id: "ds2_s2_008", level: "A2", topic: "ds2_rompehielos",
      es: "¿A qué brindamos?", tr: "Neye kadeh kaldırıyoruz?", en: '',
      exEs: "¡Eh! ¿A qué brindamos? Que no se diga que no celebramos nada.", exTr: '', exEn: '',
      keywords: ["brindar (brindamos)"],
    },
    {
      id: "ds2_s2_009", level: "A2", topic: "ds2_rompehielos",
      es: "Hola, me llamo [X], no podía irme sin saludarte.", tr: "Selam, adım [X], sana selam vermeden gidemezdim.", en: '',
      exEs: "Hola, me llamo Ali, te vi antes y no podía irme sin saludarte.", exTr: '', exEn: '',
      keywords: ["llamarse", "poder (podía)", "saludar"],
    },
    {
      id: "ds2_s2_010", level: "A2", topic: "ds2_rompehielos",
      es: "¿Puedo sentarme un rato con vosotras?", tr: "Biraz yanınıza oturabilir miyim?", en: '',
      exEs: "¿Puedo sentarme un rato con vosotras? Prometo no dar la lata.", exTr: '', exEn: '',
      keywords: ["poder (puedo)", "sentarse (sentarme)"],
    },
    {
      id: "ds2_s2_011", level: "A2", topic: "ds2_rompehielos",
      es: "Oye, ¿nos conocemos de algo? Me suena tu cara.", tr: "Hey, bir yerden tanışıyor muyuz? Yüzün tanıdık geliyor.", en: '',
      exEs: "Oye, ¿nos conocemos de algo? Me suena muchísimo tu cara.", exTr: '', exEn: '',
      keywords: ["conocerse (conocemos)", "sonar (suena)"],
    },
    {
      id: "ds2_s2_012", level: "A2", topic: "ds2_rompehielos",
      es: "¿Os importa si nos unimos a vuestra mesa?", tr: "Masanıza katılırsak sorun olur mu?", en: '',
      exEs: "Este bar está lleno, ¿os importa si nos unimos a vuestra mesa?", exTr: '', exEn: '',
      keywords: ["importar (importa)", "unirse (unimos)"],
    },
    {
      id: "ds2_s2_013", level: "A2", topic: "ds2_rompehielos",
      es: "¿Qué recomendáis pedir en este sitio?", tr: "Burada ne sipariş etmeyi önerirsiniz?", en: '',
      exEs: "Es mi primera vez aquí, ¿qué recomendáis pedir en este sitio?", exTr: '', exEn: '',
      keywords: ["recomendar (recomendáis)", "pedir"],
    },
    {
      id: "ds2_s2_014", level: "A2", topic: "ds2_rompehielos",
      es: "Os invito a una ronda si nos contáis un secreto.", tr: "Bize bir sır verirseniz size bir tur içki ısmarlarım.", en: '',
      exEs: "Os invito a una ronda si nos contáis qué hacéis por aquí.", exTr: '', exEn: '',
      keywords: ["invitar (invito)", "contar (contáis)"],
    },
    {
      id: "ds2_s2_015", level: "A2", topic: "ds2_rompehielos",
      es: "Perdona, ¿sabes a qué hora cierra este bar?", tr: "Pardon, bu barın saat kaçta kapandığını biliyor musun?", en: '',
      exEs: "Perdona, ¿sabes a qué hora cierra este bar? Es que llegamos tarde.", exTr: '', exEn: '',
      keywords: ["saber (sabes)", "cerrar (cierra)"],
    },
    {
      id: "ds2_s2_016", level: "A2", topic: "ds2_rompehielos",
      es: "Tenía que venir a decirte que tienes una energía brutal.", tr: "Gelip sana müthiş bir enerjin olduğunu söylemem gerekiyordu.", en: '',
      exEs: "Perdona que te corte, tenía que venir a decirte que tienes una energía brutal.", exTr: '', exEn: '',
      keywords: ["tener (tenía)", "venir", "decir"],
    },
    {
      id: "ds2_s2_017", level: "A2", topic: "ds2_rompehielos",
      es: "¿Eres de Madrid o estás de paso?", tr: "Madridli misin yoksa geçerken mi uğradın?", en: '',
      exEs: "Dime la verdad, ¿eres de Madrid o estás de paso como yo?", exTr: '', exEn: '',
      keywords: ["ser (eres)", "estar (estás)"],
    },
    {
      id: "ds2_s2_018", level: "A2", topic: "ds2_rompehielos",
      es: "¿Qué hace una chica tan maja sola en esta barra?", tr: "Bu kadar tatlı bir kız bu barda tek başına ne yapıyor?", en: '',
      exEs: "Oye, ¿qué hace una chica tan maja sola en esta barra?", exTr: '', exEn: '',
      keywords: ["hacer (hace)", "majo (maja)"],
    },
    {
      id: "ds2_s2_019", level: "A2", topic: "ds2_rompehielos",
      es: "Mi amigo dice que no me atrevo a venir a saludarte.", tr: "Arkadaşım gelip sana selam vermeye cesaret edemeyeceğimi söyledi.", en: '',
      exEs: "Mi amigo dice que no me atrevo a venir a saludarte, así que aquí estoy.", exTr: '', exEn: '',
      keywords: ["decir (dice)", "atreverse (atrevo)"],
    },
    {
      id: "ds2_s2_020", level: "A2", topic: "ds2_rompehielos",
      es: "¿Tienes un minuto? Prometo que no vendo nada.", tr: "Bir dakikan var mı? Söz veriyorum bir şey satmıyorum.", en: '',
      exEs: "Hola, ¿tienes un minuto? Prometo que no vendo nada, solo quería conocerte.", exTr: '', exEn: '',
      keywords: ["tener (tienes)", "prometer", "vender"],
    },
    {
      id: "ds2_s3_001", level: "B1", topic: "ds2_flort",
      es: "Tienes una sonrisa preciosa.", tr: "Çok güzel bir gülüşün var.", en: '',
      exEs: "Me encanta cuando te ríes, tienes una sonrisa preciosa.", exTr: '', exEn: '',
      keywords: ["tener (tienes)", "sonrisa"],
    },
    {
      id: "ds2_s3_002", level: "B1", topic: "ds2_flort",
      es: "Me encantan tus ojos.", tr: "Gözlerine bayıldım.", en: '',
      exEs: "No puedo dejar de mirarte, me encantan tus ojos.", exTr: '', exEn: '',
      keywords: ["encantar (me encanta", "me encantan)"],
    },
    {
      id: "ds2_s3_003", level: "B1", topic: "ds2_flort",
      es: "Qué guapa estás hoy.", tr: "Bugün ne kadar güzelsin.", en: '',
      exEs: "¡Madre mía, qué guapa estás hoy con ese vestido!", exTr: '', exEn: '',
      keywords: ["estar (estás)", "guapo (guapa)"],
    },
    {
      id: "ds2_s3_004", level: "B1", topic: "ds2_flort",
      es: "Me caes súper bien, tienes muy buen rollo.", tr: "Sana kanım çok ısındı, harika bir enerjin var.", en: '',
      exEs: "Hablar contigo es fácil, me caes súper bien y tienes muy buen rollo.", exTr: '', exEn: '',
      keywords: ["caer bien (me caes)", "rollo"],
    },
    {
      id: "ds2_s3_005", level: "B1", topic: "ds2_flort",
      es: "¿Sabes que tienes un estilo increíble?", tr: "İnanılmaz bir tarzın olduğunu biliyor musun?", en: '',
      exEs: "Me fijé en ti nada más entrar, ¿sabes que tienes un estilo increíble?", exTr: '', exEn: '',
      keywords: ["saber (sabes)", "tener (tienes)"],
    },
    {
      id: "ds2_s3_006", level: "B1", topic: "ds2_flort",
      es: "Me has dejado sin palabras.", tr: "Beni nutkum tutulmuş halde bıraktın.", en: '',
      exEs: "Eres tan guapa que me has dejado sin palabras.", exTr: '', exEn: '',
      keywords: ["dejar (has dejado)"],
    },
    {
      id: "ds2_s3_007", level: "B1", topic: "ds2_flort",
      es: "Contigo se pasa el tiempo volando.", tr: "Seninle zaman su gibi geçiyor.", en: '',
      exEs: "Ya son las tres, contigo se pasa el tiempo volando.", exTr: '', exEn: '',
      keywords: ["pasar (pasa)", "volar (volando)"],
    },
    {
      id: "ds2_s3_008", level: "B1", topic: "ds2_flort",
      es: "Eres un encanto.", tr: "Çok tatlısın / Büyüleyicisin.", en: '',
      exEs: "Gracias por ayudarme, de verdad que eres un encanto.", exTr: '', exEn: '',
      keywords: ["ser (eres)", "encanto"],
    },
    {
      id: "ds2_s3_009", level: "B1", topic: "ds2_flort",
      es: "¿Siempre eres así de simpática o hoy tengo suerte?", tr: "Her zaman böyle sıcakkanlı mısın yoksa bugün benim şansım mı?", en: '',
      exEs: "Dime, ¿siempre eres así de simpática o hoy tengo suerte?", exTr: '', exEn: '',
      keywords: ["ser (eres)", "tener (tengo)"],
    },
    {
      id: "ds2_s3_010", level: "B1", topic: "ds2_flort",
      es: "Me gustas mucho, ¿lo sabías?", tr: "Senden çok hoşlanıyorum, biliyor muydun?", en: '',
      exEs: "No quiero dar más rodeos, me gustas mucho, ¿lo sabías?", exTr: '', exEn: '',
      keywords: ["gustar (me gustas)", "saber (sabías)"],
    },
    {
      id: "ds2_s3_011", level: "B1", topic: "ds2_flort",
      es: "Eres peligrosamente atractiva.", tr: "Tehlikeli derecede çekicisin.", en: '',
      exEs: "Ten cuidado, porque eres peligrosamente atractiva.", exTr: '', exEn: '',
      keywords: ["ser (eres)", "atractivo (atractiva)"],
    },
    {
      id: "ds2_s3_012", level: "B1", topic: "ds2_flort",
      es: "Me vuelve loco tu forma de hablar.", tr: "Konuşma tarzın beni deli ediyor.", en: '',
      exEs: "No sé qué tienes, pero me vuelve loco tu forma de hablar.", exTr: '', exEn: '',
      keywords: ["volver loco (me vuelve)"],
    },
    {
      id: "ds2_s3_013", level: "B1", topic: "ds2_flort",
      es: "Tienes una mirada que mata.", tr: "Öldürücü bir bakışın var.", en: '',
      exEs: "Cuando me miras así, tienes una mirada que mata.", exTr: '', exEn: '',
      keywords: ["tener (tienes)", "mirada", "matar"],
    },
    {
      id: "ds2_s3_014", level: "B1", topic: "ds2_flort",
      es: "Eres lo mejor que me ha pasado hoy.", tr: "Bugün başıma gelen en güzel şeysin.", en: '',
      exEs: "Tenía un día horrible, pero eres lo mejor que me ha pasado hoy.", exTr: '', exEn: '',
      keywords: ["ser (eres)", "pasar (ha pasado)"],
    },
    {
      id: "ds2_s3_015", level: "B1", topic: "ds2_flort",
      es: "¿Crees en el amor a primera vista o vuelvo a pasar?", tr: "İlk görüşte aşka inanır mısın yoksa tekrar önünden geçeyim mi?", en: '',
      exEs: "Perdona, ¿crees en el amor a primera vista o vuelvo a pasar?", exTr: '', exEn: '',
      keywords: ["creer (crees)", "volver (vuelvo)"],
    },
    {
      id: "ds2_s3_016", level: "B1", topic: "ds2_flort",
      es: "Me encanta tu sentido del humor.", tr: "Mizah anlayışına bayıldım.", en: '',
      exEs: "Me haces reír mucho, me encanta tu sentido del humor.", exTr: '', exEn: '',
      keywords: ["encantar (me encanta)"],
    },
    {
      id: "ds2_s3_017", level: "B1", topic: "ds2_flort",
      es: "Qué bien hueles.", tr: "Ne kadar güzel kokuyorsun.", en: '',
      exEs: "Acércate un poco, qué bien hueles.", exTr: '', exEn: '',
      keywords: ["oler (huelo", "hueles", "huele)"],
    },
    {
      id: "ds2_s3_018", level: "B1", topic: "ds2_flort",
      es: "Eres única / Eres diferente a todas.", tr: "Eşsizsin / Diğerlerinden farklısın.", en: '',
      exEs: "No conozco a nadie como tú, eres diferente a todas.", exTr: '', exEn: '',
      keywords: ["ser (eres)", "único (única)"],
    },
    {
      id: "ds2_s3_019", level: "B1", topic: "ds2_flort",
      es: "Me gustaría conocerte mucho más.", tr: "Seni çok daha yakından tanımak isterim.", en: '',
      exEs: "Se me hace corto este rato, me gustaría conocerte mucho más.", exTr: '', exEn: '',
      keywords: ["gustar (gustaría)", "conocer"],
    },
    {
      id: "ds2_s3_020", level: "B1", topic: "ds2_flort",
      es: "No puedo quitarme tu sonrisa de la cabeza.", tr: "Gülüşünü aklımdan çıkaramıyorum.", en: '',
      exEs: "Desde que te vi no puedo quitarme tu sonrisa de la cabeza.", exTr: '', exEn: '',
      keywords: ["poder (puedo)", "quitar"],
    },
    {
      id: "ds2_s4_001", level: "A2", topic: "ds2_quedar",
      es: "Oye, ¿tienes Instagram? Pásamelo y seguimos hablando.", tr: "Hey, Instagram'ın var mı? Ver de konuşmaya devam edelim.", en: '',
      exEs: "Me tengo que ir ya, pero oye, ¿tienes Instagram? Pásamelo y seguimos hablando.", exTr: '', exEn: '',
      keywords: ["tener (tienes)", "pasar (pásamelo)", "seguir"],
    },
    {
      id: "ds2_s4_002", level: "A2", topic: "ds2_quedar",
      es: "Dame tu número y te escribo luego.", tr: "Numaranı ver, sana daha sonra yazarım.", en: '',
      exEs: "Apunta mi móvil o dame tu número y te escribo luego.", exTr: '', exEn: '',
      keywords: ["dar (dame)", "escribir (escribo)"],
    },
    {
      id: "ds2_s4_003", level: "A2", topic: "ds2_quedar",
      es: "¿Te apetece tomar algo otro día?", tr: "Başka bir gün bir şeyler içmek ister misin?", en: '',
      exEs: "Me ha encantado charlar contigo, ¿te apetece tomar algo otro día?", exTr: '', exEn: '',
      keywords: ["apetecer (te apetece)", "tomar"],
    },
    {
      id: "ds2_s4_004", level: "A2", topic: "ds2_quedar",
      es: "¿Qué planes tienes para este finde?", tr: "Bu hafta sonu için ne planların var?", en: '',
      exEs: "Oye, ¿qué planes tienes para este finde? Podríamos hacer algo.", exTr: '', exEn: '',
      keywords: ["tener (tienes)", "finde (hafta sonu)"],
    },
    {
      id: "ds2_s4_005", level: "A2", topic: "ds2_quedar",
      es: "Te invito a una copa / un café.", tr: "Sana bir kadeh içki / bir kahve ısmarlayayım.", en: '',
      exEs: "Déjame que te invite a una copa antes de irnos.", exTr: '', exEn: '',
      keywords: ["invitar (invito)"],
    },
    {
      id: "ds2_s4_006", level: "A2", topic: "ds2_quedar",
      es: "¿Quedamos mañana por la tarde?", tr: "Yarın öğleden sonra buluşalım mı?", en: '',
      exEs: "¿Estás libre mañana? ¿Quedamos mañana por la tarde por el centro?", exTr: '', exEn: '',
      keywords: ["quedar (quedamos)"],
    },
    {
      id: "ds2_s4_007", level: "A2", topic: "ds2_quedar",
      es: "Escríbeme cuando llegues a casa, ¿vale?", tr: "Eve vardığında bana yaz, tamam mı?", en: '',
      exEs: "Ten cuidado al volver y escríbeme cuando llegues a casa, ¿vale?", exTr: '', exEn: '',
      keywords: ["escribir (escríbeme)", "llegar (llegues)"],
    },
    {
      id: "ds2_s4_008", level: "A2", topic: "ds2_quedar",
      es: "Ha sido un placer conocerte, nos vemos pronto.", tr: "Seni tanımak çok keyifliydi, yakında görüşürüz.", en: '',
      exEs: "Ha sido un placer conocerte, nos vemos pronto seguro.", exTr: '', exEn: '',
      keywords: ["ser (ha sido)", "verse (nos vemos)"],
    },
    {
      id: "ds2_s4_009", level: "A2", topic: "ds2_quedar",
      es: "¿Cuándo nos volvemos a ver?", tr: "Tekrar ne zaman görüşüyoruz?", en: '',
      exEs: "No quiero esperar mucho, ¿cuándo nos volvemos a ver?", exTr: '', exEn: '',
      keywords: ["volver (volvemos)", "ver"],
    },
    {
      id: "ds2_s4_010", level: "A2", topic: "ds2_quedar",
      es: "Pásame tu WhatsApp y quedamos esta semana.", tr: "WhatsApp'ını ver de bu hafta buluşalım.", en: '',
      exEs: "Pásame tu WhatsApp y quedamos esta semana sin falta.", exTr: '', exEn: '',
      keywords: ["pasar (pásame)", "quedar (quedamos)"],
    },
    {
      id: "ds2_s4_011", level: "A2", topic: "ds2_quedar",
      es: "¿Te llevo a casa en coche?", tr: "Seni arabayla eve bırakayım mı?", en: '',
      exEs: "Es tarde y hace frío, ¿te llevo a casa en coche?", exTr: '', exEn: '',
      keywords: ["llevar (llevo)"],
    },
    {
      id: "ds2_s4_012", level: "A2", topic: "ds2_quedar",
      es: "Avísame si te apetece salir hoy.", tr: "Bugün dışarı çıkmak istersen bana haber ver.", en: '',
      exEs: "No tengo planes hoy, avísame si te apetece salir.", exTr: '', exEn: '',
      keywords: ["avisar (avísame)", "apetecer"],
    },
    {
      id: "ds2_s5_001", level: "B2", topic: "ds2_argo",
      es: "ligar", tr: "flört etmek, tavlamak", en: '',
      exEs: "Salimos a ligar esta noche; ella es mi nuevo ligue.", exTr: '', exEn: '',
      keywords: ["ligo", "ligas", "liga", "ligamos", "ligan", "ligue (flört edilen kişi)"],
    },
    {
      id: "ds2_s5_002", level: "B2", topic: "ds2_argo",
      es: "tío / tía", tr: "adam, herif / kız, hatun / kanka", en: '',
      exEs: "Esa tía es muy guapa; dime la verdad, tío.", exTr: '', exEn: '',
      keywords: ["tío", "tía", "tíos", "tías"],
    },
    {
      id: "ds2_s5_003", level: "B2", topic: "ds2_argo",
      es: "majo / maja", tr: "tatlı, cana yakın, hoş", en: '',
      exEs: "Tus amigas son súper majas.", exTr: '', exEn: '',
      keywords: ["majo", "maja", "majos", "majas"],
    },
    {
      id: "ds2_s5_004", level: "B2", topic: "ds2_argo",
      es: "buenorro / buenorra", tr: "çok çekici, taş gibi (argo)", en: '',
      exEs: "Mira ese chico, está buenorro.", exTr: '', exEn: '',
      keywords: ["buenorro", "buenorra", "buenorros", "buenorras"],
    },
    {
      id: "ds2_s5_005", level: "B2", topic: "ds2_argo",
      es: "rollo", tr: "enerji, hava, durum, ilişki", en: '',
      exEs: "Hay muy buen rollo entre nosotros; se enrollaron en la fiesta.", exTr: '', exEn: '',
      keywords: ["buen rollo", "mal rollo", "enrollarse (takılmak)"],
    },
    {
      id: "ds2_s5_006", level: "B2", topic: "ds2_argo",
      es: "dar calabazas", tr: "reddetmek, yüz vermemek", en: '',
      exEs: "Le pedí salir pero me dio calabazas.", exTr: '', exEn: '',
      keywords: ["doy", "das", "da", "dio calabazas"],
    },
    {
      id: "ds2_s5_007", level: "B2", topic: "ds2_argo",
      es: "tirar los tejos", tr: "yürümek, kur yapmak", en: '',
      exEs: "Lleva toda la noche tirándole los tejos a tu amiga.", exTr: '', exEn: '',
      keywords: ["tiro", "tiras", "tira los tejos"],
    },
    {
      id: "ds2_s5_008", level: "B2", topic: "ds2_argo",
      es: "entrar (a alguien)", tr: "açılmak, yürümek", en: '',
      exEs: "Me gustó mucho y decidí entrarle en la barra.", exTr: '', exEn: '',
      keywords: ["entro", "entras", "entra", "entró"],
    },
    {
      id: "ds2_s5_009", level: "B2", topic: "ds2_argo",
      es: "hacerse el duro / la dura", tr: "zor oynamak, naz yapmak", en: '',
      exEs: "No te hagas la dura, sé que quieres venir.", exTr: '', exEn: '',
      keywords: ["me hago", "te haces", "se hace"],
    },
    {
      id: "ds2_s5_010", level: "B2", topic: "ds2_argo",
      es: "quedar", tr: "buluşmak, sözleşmek", en: '',
      exEs: "Hemos quedado a las nueve en la plaza.", exTr: '', exEn: '',
      keywords: ["quedo", "quedas", "queda", "quedamos", "quedado"],
    },
    {
      id: "ds2_s5_011", level: "B2", topic: "ds2_argo",
      es: "caña / copa", tr: "küçük fıçı bira / kadeh içki", en: '',
      exEs: "Vamos a tomar unas cañas después del trabajo.", exTr: '', exEn: '',
      keywords: ["cañas", "copas", "ir de cañas"],
    },
    {
      id: "ds2_s5_012", level: "B2", topic: "ds2_argo",
      es: "garito / antro", tr: "bar, gece kulübü, mekan (argo)", en: '',
      exEs: "Conozco un garito muy bueno por aquí.", exTr: '', exEn: '',
      keywords: ["garitos", "antros"],
    },
    {
      id: "ds2_s5_013", level: "B2", topic: "ds2_argo",
      es: "estar pillado / pillada", tr: "fena tutulmak, aşık olmak", en: '',
      exEs: "Está súper pillado por ella desde el verano.", exTr: '', exEn: '',
      keywords: ["estoy pillado", "está pillada"],
    },
    {
      id: "ds2_s5_014", level: "B2", topic: "ds2_argo",
      es: "poner los cuernos", tr: "aldatmak (ilişkide)", en: '',
      exEs: "Se enteró de que le ponía los cuernos.", exTr: '', exEn: '',
      keywords: ["pongo", "pones", "pone", "puso los cuernos"],
    },
    {
      id: "ds2_s5_015", level: "B2", topic: "ds2_argo",
      es: "cortar (con alguien)", tr: "ayrılmak (sevgiliden)", en: '',
      exEs: "Cortaron hace dos semanas después de discutir.", exTr: '', exEn: '',
      keywords: ["corto", "cortas", "corta", "cortaron"],
    },
    {
      id: "ds2_s5_016", level: "B2", topic: "ds2_argo",
      es: "ser un crack / máquina", tr: "çok başarılı, harika biri olmak", en: '',
      exEs: "Eres un crack hablando español.", exTr: '', exEn: '',
      keywords: ["crack", "máquina"],
    },
    {
      id: "ds2_s5_017", level: "B2", topic: "ds2_argo",
      es: "flipar", tr: "şaşırmak, bayılmak, uçmak", en: '',
      exEs: "Vas a flipar cuando veas el sitio.", exTr: '', exEn: '',
      keywords: ["flipo", "flipas", "flipa", "flipando"],
    },
    {
      id: "ds2_s5_018", level: "B2", topic: "ds2_argo",
      es: "molar", tr: "hoşuna gitmek, havalı olmak", en: '',
      exEs: "¡Cómo mola tu coche!", exTr: '', exEn: '',
      keywords: ["molo", "molas", "mola", "molan"],
    },
    {
      id: "ds2_s5_019", level: "B2", topic: "ds2_argo",
      es: "currar", tr: "çalışmak", en: '',
      exEs: "Mañana me toca currar todo el día.", exTr: '', exEn: '',
      keywords: ["curro", "curras", "curra", "currando"],
    },
    {
      id: "ds2_s5_020", level: "B2", topic: "ds2_argo",
      es: "pasta", tr: "para (argo)", en: '',
      exEs: "Ese reloj cuesta un pastón.", exTr: '', exEn: '',
      keywords: ["pasta", "pastón (çok büyük para)"],
    },
    {
      id: "ds2_s5_021", level: "B2", topic: "ds2_argo",
      es: "chaval / chavala", tr: "genç, delikanlı / genç kız", en: '',
      exEs: "¡Venga chavales, vamos a pedir!", exTr: '', exEn: '',
      keywords: ["chaval", "chavala", "chavales", "chavalas"],
    },
    {
      id: "ds2_s5_022", level: "B2", topic: "ds2_argo",
      es: "guiri", tr: "yabancı turist (özellikle Kuzey Avrupalı)", en: '',
      exEs: "Ese bar está siempre lleno de guiris.", exTr: '', exEn: '',
      keywords: ["guiri", "guiris"],
    },
    {
      id: "ds2_s5_023", level: "B2", topic: "ds2_argo",
      es: "botellón", tr: "sokakta/parkta toplanıp içki içme", en: '',
      exEs: "Los jóvenes hacen botellón los viernes.", exTr: '', exEn: '',
      keywords: ["botellón", "hacer botellón"],
    },
    {
      id: "ds2_s5_024", level: "B2", topic: "ds2_argo",
      es: "resaca", tr: "akşamdan kalmalık", en: '',
      exEs: "Tengo una resaca terrible hoy.", exTr: '', exEn: '',
      keywords: ["resaca", "resacoso"],
    },
    {
      id: "ds2_s5_025", level: "B2", topic: "ds2_argo",
      es: "estar sin blanca", tr: "parasız kalmak", en: '',
      exEs: "No puedo ir al cine, estoy sin blanca.", exTr: '', exEn: '',
      keywords: ["estar sin blanca"],
    },
    {
      id: "ds2_s5_026", level: "B2", topic: "ds2_argo",
      es: "tener morro", tr: "yüzsüz / uyanık olmak", en: '',
      exEs: "¡Qué morro tienes, siempre llegas tarde!", exTr: '', exEn: '',
      keywords: ["tener morro", "morro"],
    },
    {
      id: "ds2_s5_027", level: "B2", topic: "ds2_argo",
      es: "dar la lata / ser un coñazo", tr: "kafa ütülemek, sıkıcı olmak", en: '',
      exEs: "No des más la lata y vámonos.", exTr: '', exEn: '',
      keywords: ["dar la lata", "coñazo"],
    },
    {
      id: "ds2_s5_028", level: "B2", topic: "ds2_argo",
      es: "¡Qué fuerte!", tr: "İnanılmaz! / Vay canına!", en: '',
      exEs: "¡Qué fuerte lo que pasó ayer!", exTr: '', exEn: '',
      keywords: ["fuerte"],
    },
    {
      id: "ds2_s5_029", level: "B2", topic: "ds2_argo",
      es: "ni idea", tr: "hiç fikrim yok", en: '',
      exEs: "¿Dónde está Juan? Ni idea, tío.", exTr: '', exEn: '',
      keywords: ["idea"],
    },
    {
      id: "ds2_s5_030", level: "B2", topic: "ds2_argo",
      es: "por si acaso", tr: "ne olur ne olmaz diye", en: '',
      exEs: "Lleva chaqueta por si acaso refresca.", exTr: '', exEn: '',
      keywords: ["acaso"],
    },
    {
      id: 'c1_1', level: 'C1', topic: 'ds1_soyut',
      es: 'sostenibilidad', tr: 'sürdürülebilirlik', en: 'sustainability',
      exEs: 'La sostenibilidad urbana es un desafío clave del siglo XXI.', exTr: 'Kentsel sürdürülebilirlik 21. yüzyılın temel zorluklarından biridir.', exEn: 'Urban sustainability is a key challenge of the 21st century.',
      keywords: ['sostenibilidad', 'urbana', 'desafío'],
      tipTr: 'C1 seviyesinde akademik kelimeleri cümle içinde öğren.',
      tipEn: 'At C1 level, learn academic words within sentences.'
    },
    {
      id: 'c1_2', level: 'C1', topic: 'ds1_soyut',
      es: 'No cabe duda de que', tr: 'Şüphesiz ki', en: 'There is no doubt that',
      exEs: 'No cabe duda de que el cambio climático afecta a todos.', exTr: 'Şüphesiz ki iklim değişikliği herkesi etkiler.', exEn: 'There is no doubt that climate change affects everyone.',
      keywords: ['cabe', 'duda', 'cambio', 'climático']
    },
    {
      id: 'c1_3', level: 'C1', topic: 'ds1_soyut',
      es: 'A pesar de', tr: 'Rağmen / karşın', en: 'Despite / In spite of',
      exEs: 'A pesar de las dificultades, terminamos el proyecto.', exTr: 'Zorluklara karşın projeyi bitirdik.', exEn: 'Despite the difficulties, we finished the project.',
      keywords: ['pesar', 'dificultades', 'terminamos']
    },
    {
      id: 'c1_4', level: 'C1', topic: 'work',
      es: 'asesoramiento legal', tr: 'hukuki danışmanlık', en: 'legal advice',
      exEs: 'Necesito asesoramiento legal antes de firmar el contrato.', exTr: 'Sözleşmeyi imzalamadan önce hukuki danışmanlık almalıyım.', exEn: 'I need legal advice before signing the contract.',
      keywords: ['asesoramiento', 'legal', 'contrato', 'firmar']
    },
    {
      id: 'c1_5', level: 'C1', topic: 'opinions',
      es: 'Desde mi punto de vista', tr: 'Benim açımdan / bence', en: 'From my point of view',
      exEs: 'Desde mi punto de vista, deberíamos invertir en energías renovables.', exTr: 'Bence yenilenebilir enerjiye yatırım yapmalıyız.', exEn: 'From my point of view, we should invest in renewable energy.',
      keywords: ['punto', 'vista', 'invertir', 'energías']
    },
    {
      id: 'c1_6', level: 'C1', topic: 'fluency',
      es: 'Sin embargo', tr: 'Buna rağmen / ancak', en: 'Nevertheless / However',
      exEs: 'El presupuesto es bajo; sin embargo, la calidad es excelente.', exTr: 'Bütçe düşük; ancak kalite mükemmel.', exEn: 'The budget is low; however, the quality is excellent.',
      keywords: ['presupuesto', 'calidad', 'excelente']
    },
    {
      id: 'c1_7', level: 'C1', topic: 'idioms',
      es: 'Vale la pena', tr: 'Değerlidir', en: 'It is worth it',
      exEs: 'Vale la pena estudiar español todos los días.', exTr: 'Her gün İspanyolca çalışmaya değer.', exEn: 'It is worth studying Spanish every day.',
      keywords: ['vale', 'pena', 'estudiar', 'días']
    },
    {
      id: 'c1_8', level: 'C1', topic: 'ds1_soyut',
      es: 'desempeño', tr: 'performans', en: 'performance',
      exEs: 'El desempeño del equipo mejoró este trimestre.', exTr: 'Ekip performansı bu çeyrekte iyileşti.', exEn: "The team's performance improved this quarter.",
      keywords: ['desempeño', 'equipo', 'mejoró']
    },
    {
      id: 'c1_9', level: 'C1', topic: 'work',
      es: 'plantear una propuesta', tr: 'bir teklif sunmak', en: 'to propose a proposal',
      exEs: 'Voy a plantear una propuesta en la reunión de mañana.', exTr: 'Yarınki toplantıda bir teklif sunacağım.', exEn: 'I am going to present a proposal at the meeting tomorrow.',
      keywords: ['plantear', 'propuesta', 'reunión']
    },
    {
      id: 'c1_10', level: 'C1', topic: 'opinions',
      es: 'Estoy totalmente de acuerdo', tr: 'Tamamen katılıyorum', en: 'I totally agree',
      exEs: 'Estoy totalmente de acuerdo con tu análisis de la situación.', exTr: 'Durum hakkında analizinle tamamen katılıyorum.', exEn: 'I totally agree with your analysis of the situation.',
      keywords: ['totalmente', 'acuerdo', 'análisis']
    },
    {
      id: 'c1_11', level: 'C1', topic: 'fluency',
      es: 'A medida que', tr: '... edükçe / ne kadar çok...', en: 'As / The more... the more',
      exEs: 'A medida que practicas, hablas con más fluidez.', exTr: 'Pratik yaptıkça daha akıcı konuşursun.', exEn: 'As you practice, you speak more fluently.',
      keywords: ['medida', 'practicas', 'fluidez']
    },
    {
      id: 'c1_12', level: 'C1', topic: 'ds1_soyut',
      es: 'análisis más profundo', tr: 'daha derin analiz', en: 'deeper analysis',
      exEs: 'Este problema requiere un análisis más profundo antes de decidir.', exTr: 'Bu sorun karar vermeden önce daha derin bir analiz gerektiriyor.', exEn: 'This problem requires a deeper analysis before deciding.',
      keywords: ['análisis', 'problema', 'requiere', 'decidir']
    },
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
    { level: 'B2', titleTr: 'B2: Otel Şikayeti', titleEn: 'B2: Hotel Complaint', directiveTr: '"Odam temizlenmemiş ve duştan su sızıyor. Yöneticiyle konuşmak istiyorum." de.', directiveEn: 'Say: "My room has not been cleaned and the shower is leaking. I want to speak to the manager."', target: 'Mi habitación no se ha limpiado y la ducha gotea. Quiero hablar con el gerente.', keywords: ['habitación', 'limpiado', 'ducha', 'gerente'] },
    { level: 'A0', titleTr: 'A0: Taksi Çağırma', titleEn: 'A0: Calling a Taxi', directiveTr: '"Bir taksi çağırabilir misin lütfen?" de.', directiveEn: 'Say: "Can you call me a taxi, please?"', target: '¿Puede llamarme un taxi, por favor?', keywords: ['puede', 'llamar', 'taxi', 'favor'] },
    { level: 'A0', titleTr: 'A0: Eczanede Ağrı İsteği', titleEn: 'A0: At the Pharmacy', directiveTr: '"Başım ağrıyor, bunun için bir şey alabilir miyim?" de.', directiveEn: 'Say: "My head hurts, can I get something for this?"', target: 'Necesito algo para el dolor de cabeza.', keywords: ['necesito', 'algo', 'dolor', 'cabeza'] },
    { level: 'A1', titleTr: 'A1: Otel Girişi', titleEn: 'A1: Hotel Check-in', directiveTr: '"Benim adım üzerinden bir rezervasyonum var." de.', directiveEn: 'Say: "I have a reservation under my name."', target: 'Tengo una reserva a nombre de...', keywords: ['reserva', 'nombre'] },
    { level: 'A1', titleTr: 'A1: Pazarda Fiyat', titleEn: 'A1: Market Price', directiveTr: '"Bu elmalar kaça?" de.', directiveEn: 'Say: "How much are the apples?"', target: '¿Cuánto cuestan las manzanas?', keywords: ['cuánto', 'cuestan', 'manzanas'] },
    { level: 'A2', titleTr: 'A2: Restoran Şikayeti', titleEn: 'A2: Restaurant Complaint', directiveTr: '"Bu yemek soğuk, değiştirebilir misiniz?" de.', directiveEn: 'Say: "This dish is cold, can you change it?"', target: 'Este plato está frío, ¿puede cambiarlo?', keywords: ['plato', 'frío', 'cambiar'] },
    { level: 'A2', titleTr: 'A2: Tren Saati', titleEn: 'A2: Train Time', directiveTr: '"Sonraki tren kaçta kalkıyor?" de.', directiveEn: 'Say: "What time does the next train leave?"', target: '¿A qué hora sale el próximo tren?', keywords: ['qué', 'hora', 'sale', 'tren'] },
    { level: 'B1', titleTr: 'B1: İş Deneyimi', titleEn: 'B1: Work Experience', directiveTr: '"Müşteri ilişkileri alanında üç yıl deneyimim var." de.', directiveEn: 'Say: "I have three years of experience in customer relations."', target: 'Tengo tres años de experiencia en atención al cliente.', keywords: ['años', 'experiencia', 'atención', 'cliente'] },
    { level: 'B1', titleTr: 'B1: Evcil Hayvan İzni', titleEn: 'B1: Pet Permission', directiveTr: '"Bu evde kediyi tutabilir miyim?" de.', directiveEn: 'Say: "Can I keep my cat in this flat?"', target: '¿Se admiten mascotas en este piso?', keywords: ['admiten', 'mascotas', 'piso'] },
    { level: 'B2', titleTr: 'B2: Bütçe Görüşmesi', titleEn: 'B2: Budget Discussion', directiveTr: '"Cuma gününden önce bütçeyi gözden geçirelim." de.', directiveEn: 'Say: "Let us review the budget before Friday."', target: 'Propongo que revisemos el presupuesto antes del viernes.', keywords: ['propongo', 'revisemos', 'presupuesto', 'viernes'] },
    { level: 'B2', titleTr: 'B2: Uçak Gecikmesi', titleEn: 'B2: Flight Delay', directiveTr: '"Uçağım gecikti, biletimi değiştirebilir miyim?" de.', directiveEn: 'Say: "My flight has been delayed, can I change my ticket?"', target: 'Mi vuelo se ha retrasado, ¿puedo cambiar mi billete?', keywords: ['vuelo', 'retrasado', 'cambiar', 'billete'] },
    { level: 'C1', titleTr: 'C1: Akademik Sunum', titleEn: 'C1: Academic Presentation', directiveTr: '"Kentsel sürdürülebilirlik konulu sunumumu yapmak istiyorum." de.', directiveEn: 'Say: "I would like to present my paper on urban sustainability."', target: 'Me gustaría presentar mi ponencia sobre sostenibilidad urbana.', keywords: ['presentar', 'ponencia', 'sostenibilidad', 'urbana'] },
    { level: 'C1', titleTr: 'C1: Hukuki Danışmanlık', titleEn: 'C1: Legal Consultation', directiveTr: '"Bu sözleşme hakkında hukuki danışmanlık almak istiyorum." de.', directiveEn: 'Say: "I need legal advice on this contract."', target: 'Necesito asesoramiento legal sobre este contrato.', keywords: ['asesoramiento', 'legal', 'contrato'] }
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
    },
    {
      id: 'rp_a1_market', level: 'A1',
      titleTr: 'Pazarda Fiyat Sorgulama', titleEn: 'Market Price Inquiry',
      contextTr: 'Yerli bir pazarda satıcıyla ürün fiyatlarını soruyorsun.',
      contextEn: 'You are asking a vendor about prices at a local market.',
      partnerName: 'Satıcı',
      turns: [
        {
          partnerEs: '¡Hola! ¿Qué le gustaría llevar?',
          partnerTr: 'Merhaba! Ne almak istersin?',
          partnerEn: 'Hello! What would you like to take?',
          promptTr: 'Elmaların kilogram fiyatını sor.',
          promptEn: "Ask the price per kilo of apples.",
          targetEs: '¿Cuánto cuestan las manzanas el kilo?',
          keywords: ['cuánto', 'cuestan', 'manzanas', 'kilo']
        },
        {
          partnerEs: 'Son dos euros el kilo. ¿Cuántos quiere?',
          partnerTr: 'Kilogram iki euro. Kaç kilo istiyorsun?',
          partnerEn: 'They are two euros per kilo. How many do you want?',
          promptTr: 'Bir kilo istediğini ve hesabı istediğini söyle.',
          promptEn: 'Say you want one kilo and ask for the bill.',
          targetEs: 'Quiero un kilo, por favor. La cuenta, por favor.',
          keywords: ['quiero', 'kilo', 'favor', 'cuenta']
        },
        {
          partnerEs: 'Son dos euros en total. ¿Efectivo o tarjeta?',
          partnerTr: 'Toplam iki euro. Nakit mi kart mı?',
          partnerEn: 'Two euros in total. Cash or card?',
          promptTr: '"Kartla ödeyeyim" de.',
          promptEn: 'Say "I will pay by card."',
          targetEs: 'Pago con tarjeta, por favor.',
          keywords: ['pago', 'tarjeta', 'favor']
        }
      ]
    },
    {
      id: 'rp_a2_hotel', level: 'A2',
      titleTr: 'Otel Rezervasyonu', titleEn: 'Hotel Reservation',
      contextTr: 'Otel resepsiyonunda bir oda rezerve ediyorsun.',
      contextEn: 'You are reserving a room at the hotel reception.',
      partnerName: 'Recepcionista',
      turns: [
        {
          partnerEs: 'Buenas tardes. ¿En qué le puedo ayudar?',
          partnerTr: 'İyi günler. Size nasıl yardımcı olabilirim?',
          partnerEn: 'Good afternoon. How can I help you?',
          promptTr: 'İki gece için iki kişilik bir oda istediğini söyle.',
          promptEn: 'Say you want a double room for two nights.',
          targetEs: 'Quiero una habitación doble para dos noches, por favor.',
          keywords: ['quiero', 'habitación', 'doble', 'noches', 'favor']
        },
        {
          partnerEs: '¿Llega hoy o mañana? ¿Con desayuno o sin desayuno?',
          partnerTr: 'Bugün mü yoksa yarın mı geliyorsun? Kahvaltıyla mı değil mi?',
          partnerEn: 'Are you arriving today or tomorrow? With or without breakfast?',
          promptTr: 'Yarın gelceğini ve kahvaltı istediğini söyle.',
          promptEn: 'Say you are arriving tomorrow and want breakfast.',
          targetEs: 'Llego mañana, con desayuno, por favor.',
          keywords: ['llego', 'mañana', 'desayuno', 'favor']
        },
        {
          partnerEs: 'Son setenta euros la noche. ¿Le parece bien?',
          partnerTr: 'Gece yedi yüz euro. Size uygun mu?',
          partnerEn: 'Seventy euros per night. Is that all right for you?',
          promptTr: '"Peki, kabul ediyorum" de.',
          promptEn: 'Say "Okay, I accept."',
          targetEs: 'Está bien, lo acepto. ¿Puedo pagar con tarjeta?',
          keywords: ['está', 'bien', 'acepto', 'pagar', 'tarjeta']
        }
      ]
    },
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
    { level: 'B2', es: '¿Podría decirme dónde está la estación de tren más cercana?', tr: 'En yakın tren istasyonu nerede bana söyler misiniz?', en: 'Could you tell me where the nearest train station is?' },
    { level: 'A0', es: '¿Dónde está el baño, por favor?', tr: 'Tuvalet nerede, lütfen?', en: 'Where is the bathroom, please?' },
    { level: 'A0', es: 'No entiendo, ¿puede repetir?', tr: 'Anlamıyorum, tekrar edebilir misin?', en: 'I do not understand, can you repeat?' },
    { level: 'A1', es: 'Me gustaría una habitación doble.', tr: 'İki kişilik bir oda istedim.', en: 'I would like a double room.' },
    { level: 'A1', es: '¿Cuánto cuesta esto en total?', tr: 'Bu toplamda ne kadar?', en: 'How much is this in total?' },
    { level: 'A2', es: 'Ayer salí con mis amigos al cine.', tr: 'Dün arkadaşlarımla sinemaya gittim.', en: 'Yesterday I went to the cinema with my friends.' },
    { level: 'A2', es: 'Mañana voy a viajar a Madrid en tren.', tr: 'Yarın trene binen Madrid\'e gidiyorum.', en: 'Tomorrow I am going to travel to Madrid by train.' },
    { level: 'B1', es: 'Llevo dos meses aprendiendo español.', tr: 'İki aydır İspanyolca öğreniyorum.', en: 'I have been learning Spanish for two months.' },
    { level: 'B1', es: 'Si tuviera más tiempo, visitaría más museos.', tr: 'Daha fazla zamanım olsaydı daha fazla müze ziyaret ederim.', en: 'If I had more time, I would visit more museums.' },
    { level: 'B2', es: 'Aunque el tráfico era denso, llegamos a tiempo.', tr: 'Trafik yoğun olmasına rağmen zamanında ulaştık.', en: 'Although the traffic was heavy, we arrived on time.' },
    { level: 'B2', es: 'Es fundamental que revisemos todas las cláusulas antes de firmar.', tr: 'İmzalamadan önce tüm maddeleri gözden geçirmek zorunludur.', en: 'It is essential that we review all clauses before signing.' },
    { level: 'C1', es: 'No cabe duda de que la situación requiere un análisis más profundo.', tr: 'Durumun daha derin bir analiz gerektiği şüphesiz.', en: 'There is no doubt that the situation requires a deeper analysis.' },
    { level: 'C1', es: 'Dada la complejidad del asunto, es recomendable consultar a un experto.', tr: 'Konunun karmaşıklığı göz önüne alındığında bir uzmanla danışmak tavsiye edilir.', en: 'Given the complexity of the matter, it is advisable to consult an expert.' },
    { level: 'C1', es: 'A pesar de las dificultades, el equipo mantuvo la motivación hasta el final.', tr: 'Zorluklara karşın ekipe sonuna kadar motivasyonunu korudu.', en: 'Despite the difficulties, the team kept motivation until the end.' }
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
    },
    C1: {
      written: [
        { tr: 'Sürdürülebilirlik konulu sunumumu yapmak istiyorum.', en: 'I would like to present my paper on urban sustainability.', es: 'Me gustaría presentar mi ponencia sobre sostenibilidad urbana.', accept: ['me gustaria presentar mi ponencia sobre sostenibilidad urbana', 'quiero presentar mi ponencia sobre sostenibilidad urbana'] },
        { tr: 'Bu sözleşme hakkında hukuki danışmanlık almak istiyorum.', en: 'I need legal advice on this contract.', es: 'Necesito asesoramiento legal sobre este contrato.', accept: ['necesito asesoramiento legal sobre este contrato', 'necesito consejo legal sobre este contrato'] },
        { tr: 'Şüphesiz ki durumun daha derin bir analiz gerekiyor.', en: 'There is no doubt that the situation requires a deeper analysis.', es: 'No cabe duda de que la situación requiere un análisis más profundo.', accept: ['no cabe duda de que la situacion requiere un analisis mas profundo'] },
        { tr: 'Konunun karmaşıklığı göz önüne alındığında bir uzmanla danışmak tavsiye edilir.', en: 'Given the complexity of the matter, it is advisable to consult an expert.', es: 'Dada la complejidad del asunto, es recomendable consultar a un experto.', accept: ['dada la complejidad del asunto es recomendable consultar a un experto'] },
        { tr: 'Zorluklara karşın ekipe sonuna kadar motivasyonunu korudu.', en: 'Despite the difficulties, the team kept motivation until the end.', es: 'A pesar de las dificultades, el equipo mantuvo la motivación hasta el final.', accept: ['a pesar de las dificultades el equipo mantuvo la motivacion hasta el final'] },
        { tr: 'Akıcılık kazanmak için hata yapmaya değer.', en: 'It is worth making mistakes to gain fluency.', es: 'Vale la pena cometer errores para ganar soltura.', accept: ['vale la pena cometer errores para ganar soltura'] }
      ],
      voice: [
        { tr: '"Me gustaría presentar mi ponencia sobre sostenibilidad urbana" de', en: 'Say "I would like to present my paper on urban sustainability"', es: 'Me gustaría presentar mi ponencia sobre sostenibilidad urbana.', kw: ['gustaría', 'presentar', 'ponencia', 'sostenibilidad'] },
        { tr: '"Necesito asesoramiento legal sobre este contrato" de', en: 'Say "I need legal advice on this contract"', es: 'Necesito asesoramiento legal sobre este contrato.', kw: ['necesito', 'asesoramiento', 'legal', 'contrato'] },
        { tr: '"No cabe duda de que la situación requiere un análisis más profundo" de', en: 'Say "There is no doubt that the situation requires a deeper analysis"', es: 'No cabe duda de que la situación requiere un análisis más profundo.', kw: ['cabe', 'duda', 'situación', 'análisis'] },
        { tr: '"A pesar de las dificultades, el equipo mantuvo la motivación hasta el final" de', en: 'Say "Despite the difficulties, the team kept motivation until the end"', es: 'A pesar de las dificultades, el equipo mantuvo la motivación hasta el final.', kw: ['pesar', 'dificultades', 'equipo', 'motivación'] }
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
