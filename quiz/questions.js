window.QUESTION_BANK = {
  "a": [
    {
      "id": "a-phishing",
      "category": "Phishing",
      "stimulus": {
        "type": "email",
        "from": "Nordbank Security <alerts@nordbank.account-check.example>",
        "subject": { "en": "Your card will be blocked today", "tr": "Kartınız bugün bloke edilecek" },
        "body": { "en": "We noticed unusual activity. Confirm your details within 2 hours to keep your card active.", "tr": "Olağan dışı bir işlem fark ettik. Kartınızın açık kalması için bilgilerinizi 2 saat içinde onaylayın." },
        "link": "https://nordbank.account-check.example/verify"
      },
      "prompt": { "en": "Your bank's real website is nordbank.example. What should you do with this email?", "tr": "Bankanızın gerçek sitesi nordbank.example. Bu e-postayla ne yapmalısınız?" },
      "options": {
        "en": ["Open the link, because the bank's name is in the address", "Reply and ask whether the email is real", "Ignore the link and open nordbank.example yourself", "Open the link, but enter only your card number"],
        "tr": ["Adreste bankanın adı geçtiği için bağlantıyı açmak", "E-postayı yanıtlayıp gerçek olup olmadığını sormak", "Bağlantıyı açmadan nordbank.example adresine kendim girmek", "Bağlantıyı açıp yalnızca kart numaramı yazmak"]
      },
      "correctIndex": 2,
      "feedback": { "en": "The real domain is the last part of the address: account-check.example, not nordbank.example. Open the bank's site yourself instead of using the link.", "tr": "Gerçek alan adı adresin son kısmıdır: burada nordbank.example değil, account-check.example. Bağlantıyı kullanmak yerine bankanın sitesini kendiniz açın." }
    },
    {
      "id": "a-passwords",
      "category": "Passwords",
      "prompt": { "en": "A shopping site you use was hacked. You use the same password for your email. What should you do first?", "tr": "Kullandığınız bir alışveriş sitesi hacklendi. E-postanızda da aynı parolayı kullanıyorsunuz. Önce ne yapmalısınız?" },
      "options": {
        "en": ["Change only the shopping site password", "Give both accounts new, different passwords", "Wait until you see a suspicious login", "Keep the password but add a \"1\" to the end of it"],
        "tr": ["Yalnızca alışveriş sitesinin parolasını değiştirmek", "İki hesaba da yeni ve birbirinden farklı parolalar vermek", "Şüpheli bir giriş görene kadar beklemek", "Parolayı aynı bırakıp yalnızca sonuna \"1\" eklemek"]
      },
      "correctIndex": 1,
      "feedback": { "en": "Attackers try leaked passwords on other sites. Every account that shared the password needs a new and unique one.", "tr": "Saldırganlar sızan parolaları başka sitelerde de dener. Aynı parolayı kullanan her hesabın yeni ve farklı bir parolası olmalı." }
    },
    {
      "id": "a-mfa",
      "category": "MFA",
      "stimulus": { "type": "prompt", "title": { "en": "Sign-in request", "tr": "Giriş isteği" }, "body": { "en": "Someone is trying to sign in to your email account. Approve?", "tr": "Birisi e-posta hesabınıza giriş yapmaya çalışıyor. Onaylıyor musunuz?" } },
      "prompt": { "en": "You are watching TV and not signing in anywhere. What should you do?", "tr": "Televizyon izliyorsunuz ve hiçbir yere giriş yapmıyorsunuz. Ne yapmalısınız?" },
      "options": {
        "en": ["Reject it and change your password", "Approve it so that it stops asking", "Ignore it, because the request will expire", "Approve it and check the account later"],
        "tr": ["Reddedip parolamı değiştirmek", "Tekrar sormasın diye onaylamak", "Süresi dolacağı için yok saymak", "Onaylayıp hesabı sonra kontrol etmek"]
      },
      "correctIndex": 0,
      "feedback": { "en": "A request you did not start means that someone probably knows your password. Reject it and change the password.", "tr": "Sizin başlatmadığınız bir istek, birinin parolanızı bildiğini gösterebilir. Reddedin ve parolanızı değiştirin." }
    },
    {
      "id": "a-wifi",
      "category": "Public Wi-Fi",
      "prompt": { "en": "In a cafe you see two open networks: \"Cafe_Guest\" and \"Cafe_Guest_Free\". What is the safest choice?", "tr": "Bir kafede iki açık ağ görüyorsunuz: \"Cafe_Guest\" ve \"Cafe_Guest_Free\". En güvenli seçenek hangisi?" },
      "options": {
        "en": ["Join the one with the stronger signal", "Join the one that needs no password", "Join either one, since both of them carry the cafe's name", "Ask the staff which one is theirs"],
        "tr": ["Sinyali güçlü olana bağlanmak", "Parola istemeyene bağlanmak", "İkisinde de kafenin adı olduğu için herhangi birine bağlanmak", "Hangisinin kendilerine ait olduğunu çalışanlara sormak"]
      },
      "correctIndex": 3,
      "feedback": { "en": "Anyone can create a network with the cafe's name. Confirm the name with staff, or use your mobile data.", "tr": "Kafenin adıyla herkes ağ açabilir. Ağ adını çalışanlara doğrulatın veya mobil verinizi kullanın." }
    },
    {
      "id": "a-browser",
      "category": "Browser warnings",
      "stimulus": { "type": "browser", "url": "https://shop.example", "title": { "en": "Your connection is not private", "tr": "Bağlantınız gizli değil" }, "body": { "en": "Attackers might be trying to steal your information from shop.example.", "tr": "Saldırganlar shop.example sitesindeki bilgilerinizi çalmaya çalışıyor olabilir." } },
      "prompt": { "en": "You see this while you are about to pay. What should you do?", "tr": "Ödeme yapmak üzereyken bunu görüyorsunuz. Ne yapmalısınız?" },
      "options": {
        "en": ["Continue, because you know this shop", "Go back and do not enter any payment details", "Continue in a private (incognito) window", "Reload the page a few times until the warning disappears"],
        "tr": ["Mağazayı tanıdığım için devam etmek", "Geri dönmek ve ödeme bilgisi girmemek", "Gizli sekmede devam etmek", "Uyarı kaybolana kadar sayfayı birkaç kez yenilemek"]
      },
      "correctIndex": 1,
      "feedback": { "en": "The browser could not confirm who is on the other side. A private window does not fix that. Do not enter payment data.", "tr": "Tarayıcı karşıdaki sitenin kimliğini doğrulayamadı. Gizli sekme bunu çözmez. Ödeme bilgisi girmeyin." }
    },
    {
      "id": "a-social",
      "category": "Social engineering",
      "prompt": { "en": "Which of these four contacts is the most trustworthy?", "tr": "Bu dört iletişimden hangisi en güvenilir?" },
      "options": {
        "en": ["A caller from \"your bank\" asks for the code you just received by SMS", "A friend writes from a new number and urgently needs money", "You call the number printed on your bank card and staff answer", "\"Technical support\" calls and asks you to install a program"],
        "tr": ["\"Bankanızdan\" arayan biri az önce SMS ile gelen kodu istiyor", "Bir arkadaşınız yeni bir numaradan yazıp acil para istiyor", "Banka kartınızın arkasındaki numarayı arıyorsunuz ve görevli açıyor", "\"Teknik destek\" arayıp bir program kurmanızı istiyor"]
      },
      "correctIndex": 2,
      "feedback": { "en": "You started this contact through a number you can trust. In the other three, a stranger contacts you and asks for something.", "tr": "Bu görüşmeyi güvenilir bir numaradan siz başlattınız. Diğer üçünde yabancı biri size ulaşıp bir şey istiyor." }
    }
  ],
  "training": [
    {
      "id": "t-phishing",
      "category": "Phishing",
      "stimulus": {
        "type": "email",
        "from": "City Library <info@library.example>",
        "subject": { "en": "Your book is due on Friday", "tr": "Kitabınızın iade tarihi cuma" },
        "body": { "en": "Hello, the book you borrowed is due on Friday. You can renew it at the desk or in your account on our website.", "tr": "Merhaba, ödünç aldığınız kitabın iade tarihi cuma. Süreyi bankodan veya sitemizdeki hesabınızdan uzatabilirsiniz." }
      },
      "prompt": { "en": "You did borrow a book, and the library's website is library.example. How do you judge this email?", "tr": "Gerçekten kitap ödünç aldınız ve kütüphanenin sitesi library.example. Bu e-postayı nasıl değerlendirirsiniz?" },
      "options": {
        "en": ["It is phishing, because real libraries never mention a deadline", "It is phishing, because it arrived by email", "It cannot be judged without replying to it", "It looks legitimate: the domain matches and it asks for no data"],
        "tr": ["Oltalamadır, çünkü gerçek kütüphaneler son tarih yazmaz", "E-postayla geldiği için oltalamadır", "Yanıt yazmadan değerlendirilemez", "Gerçek görünüyor: alan adı doğru ve bilgi istemiyor"]
      },
      "correctIndex": 3,
      "feedback": { "en": "Not every email is an attack. The sender's domain matches, you expected the message, and it does not ask for data or push a link.", "tr": "Her e-posta saldırı değildir. Gönderenin alan adı doğru, mesaj beklediğiniz bir konuda ve sizden bilgi istemiyor." }
    },
    {
      "id": "t-passwords",
      "category": "Passwords",
      "prompt": { "en": "You have more than 30 online accounts. What is the most practical safe way to handle the passwords?", "tr": "30'dan fazla çevrimiçi hesabınız var. Parolalar için en pratik güvenli yol hangisi?" },
      "options": {
        "en": ["A password manager with a different password each", "One very strong password for all accounts", "One good password with the site's name added at the end", "A list of passwords in your phone's notes app"],
        "tr": ["Farklı parolalar üreten bir parola yöneticisi", "Bütün hesaplar için çok güçlü tek bir parola", "Sonuna her seferinde sitenin adı eklenen tek bir parola", "Telefonun not uygulamasında bir parola listesi"]
      },
      "correctIndex": 0,
      "feedback": { "en": "Even a strong password is unsafe when it is reused, because one leak opens every account. A manager remembers unique passwords for you.", "tr": "Güçlü bir parola bile tekrar kullanılınca güvensizdir, çünkü tek bir sızıntı bütün hesapları açar. Parola yöneticisi farklı parolaları sizin yerinize hatırlar." }
    },
    {
      "id": "t-mfa",
      "category": "MFA",
      "prompt": { "en": "Someone who says they work for your email provider asks you to read out your 6-digit login code. What should you do?", "tr": "E-posta sağlayıcınızda çalıştığını söyleyen biri 6 haneli giriş kodunuzu okumanızı istiyor. Ne yapmalısınız?" },
      "options": {
        "en": ["Read it out, because the code expires quickly", "Read out only the first three digits", "Do not share it, and end the call", "Ask for their name first, then read it out"],
        "tr": ["Kodun süresi hemen dolduğu için okumak", "Yalnızca ilk üç haneyi okumak", "Kodu paylaşmamak ve görüşmeyi bitirmek", "Önce adını sorup sonra kodu okumak"]
      },
      "correctIndex": 2,
      "feedback": { "en": "The code proves that you are the one signing in. Anyone who asks for it is trying to sign in as you.", "tr": "Kod, giriş yapanın siz olduğunu kanıtlar. Kodu isteyen kişi sizin yerinize giriş yapmaya çalışıyordur." }
    },
    {
      "id": "t-wifi",
      "category": "Public Wi-Fi",
      "prompt": { "en": "You often use Wi-Fi in hotels and airports. Which phone setting reduces your risk?", "tr": "Otellerde ve havaalanlarında sık sık Wi-Fi kullanıyorsunuz. Hangi telefon ayarı riski azaltır?" },
      "options": {
        "en": ["Raising the screen brightness", "Turning off automatic connection to known open networks", "Keeping Bluetooth on all the time for a stronger connection", "Giving the phone a new name every week"],
        "tr": ["Ekran parlaklığını artırmak", "Bilinen açık ağlara otomatik bağlanmayı kapatmak", "Daha güçlü bağlantı için Bluetooth'u sürekli açık tutmak", "Telefona her hafta yeni bir ad vermek"]
      },
      "correctIndex": 1,
      "feedback": { "en": "A phone that connects automatically can also join a fake network with the same name. Connect by hand, and only when you need to.", "tr": "Otomatik bağlanan telefon, aynı ada sahip sahte bir ağa da bağlanabilir. Yalnızca gerektiğinde ve elle bağlanın." }
    },
    {
      "id": "t-browser",
      "category": "Browser warnings",
      "stimulus": { "type": "browser", "url": "https://free-movies.example", "title": { "en": "Your computer has 5 viruses!", "tr": "Bilgisayarınızda 5 virüs var!" }, "body": { "en": "Download the cleaner now to save your files.", "tr": "Dosyalarınızı kurtarmak için temizleyiciyi hemen indirin." } },
      "prompt": { "en": "A web page shows this message. What should you do?", "tr": "Bir web sayfası bu mesajı gösteriyor. Ne yapmalısınız?" },
      "options": {
        "en": ["Download the cleaner and run it", "Call the phone number on the page", "Enter your email to receive a report", "Close the tab and download nothing"],
        "tr": ["Temizleyiciyi indirip çalıştırmak", "Sayfadaki telefon numarasını aramak", "Rapor almak için e-posta adresimi yazmak", "Sekmeyi kapatmak ve hiçbir şey indirmemek"]
      },
      "correctIndex": 3,
      "feedback": { "en": "A web page cannot scan your computer. This is an advert made to look like a warning, and the download is the danger.", "tr": "Bir web sayfası bilgisayarınızı tarayamaz. Bu, uyarı gibi görünen bir reklamdır ve asıl tehlike indirilen dosyadır." }
    },
    {
      "id": "t-social",
      "category": "Social engineering",
      "prompt": { "en": "Your cousin writes from a new number: \"I lost my phone, please send money now, I will explain later.\" What should you do?", "tr": "Kuzeniniz yeni bir numaradan yazıyor: \"Telefonumu kaybettim, hemen para gönder, sonra anlatırım.\" Ne yapmalısınız?" },
      "options": {
        "en": ["Call your cousin on the old number or ask a relative", "Send a small amount first and see how your cousin replies", "Ask for the bank details and then decide", "Send it, because the message sounds urgent"],
        "tr": ["Kuzenimi eski numarasından aramak veya bir akrabaya sormak", "Önce az miktarda gönderip kuzenimin nasıl yanıt verdiğine bakmak", "Hesap bilgilerini isteyip sonra karar vermek", "Mesaj acil olduğu için göndermek"]
      },
      "correctIndex": 0,
      "feedback": { "en": "Urgency is used to stop you from checking. Confirm through a contact you already had before you do anything.", "tr": "Acele ettirmek, kontrol etmenizi engellemek içindir. Bir şey yapmadan önce zaten bildiğiniz bir yoldan doğrulayın." }
    }
  ],
  "b": [
    {
      "id": "b-phishing",
      "category": "Phishing",
      "stimulus": {
        "type": "email",
        "from": "ParcelGo <delivery@parcelgo.track-fee.example>",
        "subject": { "en": "Your parcel is on hold", "tr": "Kargonuz bekletiliyor" },
        "body": { "en": "Pay a small fee today or your parcel will be returned to the sender.", "tr": "Bugün küçük bir ücret ödeyin, yoksa kargonuz göndericiye iade edilecek." },
        "link": "https://parcelgo.track-fee.example/pay"
      },
      "prompt": { "en": "The courier's real website is parcelgo.example. What should you do with this email?", "tr": "Kargo şirketinin gerçek sitesi parcelgo.example. Bu e-postayla ne yapmalısınız?" },
      "options": {
        "en": ["Pay, because the fee is small", "Open parcelgo.example yourself and check your parcel there", "Open the link, because the courier's name is in the address", "Reply with your address so that they can check it"],
        "tr": ["Ücret küçük olduğu için ödemek", "parcelgo.example adresine kendim girip kargomu oradan kontrol etmek", "Adreste şirketin adı geçtiği için bağlantıyı açmak", "Kontrol etmeleri için adresimi yanıt olarak yazmak"]
      },
      "correctIndex": 1,
      "feedback": { "en": "The real domain here is track-fee.example. Small fees are a common way to collect card details.", "tr": "Buradaki gerçek alan adı track-fee.example. Küçük ücretler, kart bilgisi toplamak için sık kullanılır." }
    },
    {
      "id": "b-passwords",
      "category": "Passwords",
      "prompt": { "en": "A game site you joined years ago has leaked its passwords. You still use that password for social media. What should you do first?", "tr": "Yıllar önce üye olduğunuz bir oyun sitesinin parolaları sızdı. Aynı parolayı sosyal medyada hâlâ kullanıyorsunuz. Önce ne yapmalısınız?" },
      "options": {
        "en": ["Delete the old game account and leave everything else as it is", "Swap the two passwords with each other", "Do nothing, because the game account is old", "Set a new, different password on both sites"],
        "tr": ["Eski oyun hesabını silip geri kalan her şeyi olduğu gibi bırakmak", "İki parolayı birbiriyle değiştirmek", "Oyun hesabı eski olduğu için bir şey yapmamak", "İki site için de yeni ve farklı parolalar belirlemek"]
      },
      "correctIndex": 3,
      "feedback": { "en": "The age of the account does not matter. The leaked password still opens every account that uses it.", "tr": "Hesabın eski olması önemli değildir. Sızan parola, kullanıldığı her hesabı hâlâ açar." }
    },
    {
      "id": "b-mfa",
      "category": "MFA",
      "stimulus": { "type": "prompt", "title": { "en": "Login approval", "tr": "Giriş onayı" }, "body": { "en": "New sign-in to your social media account. Is this you?", "tr": "Sosyal medya hesabınıza yeni giriş. Bu siz misiniz?" } },
      "prompt": { "en": "It is 3 a.m. and this is the fifth request in a row. You did not start any of them. What should you do?", "tr": "Saat gece 3 ve bu art arda gelen beşinci istek. Hiçbirini siz başlatmadınız. Ne yapmalısınız?" },
      "options": {
        "en": ["Approve one of them so that you can sleep", "Turn off the phone and forget about it", "Reject them and change your password", "Approve it, because the app is official"],
        "tr": ["Uyuyabilmek için birini onaylamak", "Telefonu kapatıp konuyu unutmak", "Hepsini reddedip parolamı değiştirmek", "Uygulama resmî olduğu için onaylamak"]
      },
      "correctIndex": 2,
      "feedback": { "en": "Repeated requests are meant to tire you into approving. Reject them and change the password that the attacker already has.", "tr": "Art arda gelen istekler sizi bıktırıp onaylatmak içindir. Reddedin ve saldırganın bildiği parolayı değiştirin." }
    },
    {
      "id": "b-wifi",
      "category": "Public Wi-Fi",
      "prompt": { "en": "At an airport your phone shows \"Airport_WiFi\" and \"Airport_WiFi_Fast\", both open. What is the safest choice?", "tr": "Havaalanında telefonunuz ikisi de açık olan \"Airport_WiFi\" ve \"Airport_WiFi_Fast\" ağlarını gösteriyor. En güvenli seçenek hangisi?" },
      "options": {
        "en": ["Check the official name on airport signs", "Choose the fast one to finish sooner", "Choose the one that most people seem to use", "Connect to both and keep the better one"],
        "tr": ["Resmî ağ adını tabelalardan kontrol etmek", "İşim çabuk bitsin diye hızlı olanı seçmek", "Çoğu kişinin kullandığını düşündüğümü seçmek", "İkisine de bağlanıp iyi olanda kalmak"]
      },
      "correctIndex": 0,
      "feedback": { "en": "A network name proves nothing. Check the official name on a sign or with staff, or use mobile data.", "tr": "Ağ adı tek başına hiçbir şeyi kanıtlamaz. Resmî adı tabeladan veya görevliden öğrenin ya da mobil veri kullanın." }
    },
    {
      "id": "b-browser",
      "category": "Browser warnings",
      "stimulus": { "type": "browser", "url": "https://mail.example", "title": { "en": "Your connection is not private", "tr": "Bağlantınız gizli değil" }, "body": { "en": "The security certificate of mail.example is not trusted.", "tr": "mail.example sitesinin güvenlik sertifikasına güvenilmiyor." } },
      "prompt": { "en": "You see this on hotel Wi-Fi while opening your email. What should you do?", "tr": "Otel Wi-Fi'ında e-postanızı açarken bunu görüyorsunuz. Ne yapmalısınız?" },
      "options": {
        "en": ["Continue, because you use this site every day", "Continue, but sign out quickly afterwards", "Turn off the security warnings in the browser's settings", "Stop, and try again later on a network you trust"],
        "tr": ["Siteyi her gün kullandığım için devam etmek", "Devam edip hemen sonra çıkış yapmak", "Tarayıcı ayarlarından güvenlik uyarılarını tamamen kapatmak", "Durmak ve sonra güvendiğim bir ağdan tekrar denemek"]
      },
      "correctIndex": 3,
      "feedback": { "en": "A sudden certificate warning on public Wi-Fi can mean that someone is between you and the site. Do not sign in there.", "tr": "Halka açık Wi-Fi'da aniden çıkan sertifika uyarısı, siteyle aranıza birinin girdiğini gösterebilir. Orada giriş yapmayın." }
    },
    {
      "id": "b-social",
      "category": "Social engineering",
      "prompt": { "en": "Which of these four situations is the most trustworthy?", "tr": "Bu dört durumdan hangisi en güvenilir?" },
      "options": {
        "en": ["A \"police officer\" calls and tells you to move your savings", "You open your operator's official app and write to its support", "A stranger offers a prize if you pay the shipping cost", "Your \"manager\" asks for gift card codes from a private address"],
        "tr": ["Bir \"polis memuru\" arayıp birikiminizi başka hesaba taşımanızı söylüyor", "Operatörünüzün resmî uygulamasını açıp desteğe yazıyorsunuz", "Bir yabancı, kargo ücretini öderseniz ödül vereceğini söylüyor", "\"Müdürünüz\" kişisel bir adresten hediye kartı kodu istiyor"]
      },
      "correctIndex": 1,
      "feedback": { "en": "You started this contact inside the official app. The others use authority, a reward or a false identity to make you act.", "tr": "Bu görüşmeyi resmî uygulamadan siz başlattınız. Diğerleri sizi harekete geçirmek için otorite, ödül veya sahte kimlik kullanıyor." }
    }
  ]
};
