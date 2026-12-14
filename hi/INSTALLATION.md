# Marinara Engine इंस्टॉलेशन

Marinara आपके अपने डिवाइस पर चलता है। नीचे अपने डिवाइस के लिए गाइड चुनें।

## अपना प्लैटफ़ॉर्म चुनें

| आपका डिवाइस | गाइड |
| --- | --- |
| Windows | [Windows इंस्टॉलेशन](installation/windows.md) |
| macOS या Linux | [macOS / Linux इंस्टॉलेशन गाइड](installation/macos-linux.md) |
| Docker या Podman | [कंटेनर से चलाना (Docker / Podman)](installation/containers.md) |
| Android फ़ोन या टैबलेट | [Android इंस्टॉलेशन गाइड](installation/android-termux.md) |
| iPhone या iPad | [iOS / iPadOS PWA गाइड](installation/ios-pwa.md) |

## कौन सा तरीका चुनें?

- **Windows:** Windows इंस्टॉलर इस्तेमाल करें। यह सब कुछ सेट कर देता है और डेस्कटॉप पर शॉर्टकट भी बना देता है।
- **Android:** [APK डाउनलोड करें](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk)। डाउनलोड की गई फ़ाइल खोलें, फिर ऐप में **Install / Start Marinara** पर टैप करें।
- **macOS, Linux या होम सर्वर:** इनमें से एक तरीका चुनें। नेटिव गाइड में Marinara एक लॉन्चर स्क्रिप्ट के ज़रिए सीधे आपके कंप्यूटर पर चलता है। Docker में Node.js की ज़रूरत नहीं पड़ती और कुछ भी बिल्ड नहीं करना पड़ता, लेकिन पहले Docker इंस्टॉल करना होता है।
- **iPhone या iPad:** इन डिवाइस पर Marinara सर्वर नहीं चला सकता। इसे किसी कंप्यूटर, होम सर्वर या Android डिवाइस पर चलाएँ, फिर Safari में खोलें। iOS गाइड में इसका तरीका बताया गया है।
- **कोड में बदलाव करना चाहते हैं:** सोर्स से चलाएँ। इसका मतलब है कि आप कोड डाउनलोड करके ऐप को अपने डिवाइस पर बिल्ड करते हैं। Windows, macOS और Linux, और Android, तीनों गाइड में यह तरीका बताया गया है।

Android पर Marinara **Termux** के अंदर चलता है। Termux एक मुफ़्त Android ऐप है, जो आपके फ़ोन में एक छोटा Linux सिस्टम जोड़ देता है। APK आपके लिए Termux सेट कर देता है।

## आपको क्या चाहिए

- जवाब लिखने के लिए एक AI सेवा, जिसे इंस्टॉल करने के बाद जोड़ना होगा। Marinara मुफ़्त है, लेकिन ज़्यादातर AI सेवाएँ इस्तेमाल के हिसाब से पैसे लेती हैं। AI Horde और OpenRouter के मुफ़्त मॉडल से आप बिना पैसे दिए शुरुआत कर सकते हैं। [किसी AI प्रोवाइडर से कनेक्ट करना](connections/connecting-to-a-provider.md) देखें।
- सोर्स से चलाने के लिए: **Node.js** 24, 25 या 26, और **Git**। Node.js ऐप को चलाता है। Git कोड डाउनलोड करता है और उसे अपडेट करता है। प्लैटफ़ॉर्म की गाइड में दोनों के डाउनलोड लिंक दिए गए हैं।
- Docker या Podman के लिए: Node.js की ज़रूरत नहीं। सुझाया गया Compose सेटअप प्रोजेक्ट फ़ाइलें डाउनलोड करने के लिए एक बार Git इस्तेमाल करता है।

## Marinara खोलना

Marinara चलने लगे तो उसी डिवाइस के ब्राउज़र में यह पता खोलें। इसे किसी दूसरे डिवाइस से इस्तेमाल न करें।

```text
http://127.0.0.1:7860
```

`127.0.0.1` का मतलब है यही डिवाइस। `7860` डिफ़ॉल्ट पोर्ट है, यानी वह नंबर जिस पर ऐप सुनता है। लॉन्चर (वे स्क्रिप्ट जो Marinara चालू करती हैं) आपके नेटवर्क के दूसरे डिवाइस को भी इस तक पहुँचने देते हैं, लेकिन जब तक आप लॉगिन सेट नहीं करते, वे डिवाइस ब्लॉक रहते हैं। Docker या Podman वाला इंस्टॉल तब तक सिर्फ़ इसी डिवाइस पर जवाब देता है, जब तक आप उसकी पोर्ट वाली लाइन नहीं बदलते। [कंटेनर](installation/containers.md#open-marinara-from-another-device) देखें।

## अपने फ़ोन पर Marinara खोलना (एक ही Wi-Fi पर)

आम तौर पर ऐसा होता है: Marinara घर के कंप्यूटर पर चलता है, और आप उसे उसी Wi-Fi से जुड़े फ़ोन या टैबलेट पर खोलना चाहते हैं।

1. कंप्यूटर पर Marinara उसके लॉन्चर से शुरू करें: `start.bat`, `start.sh`, `start-termux.sh` या Windows इंस्टॉलर। लॉन्चर दूसरे डिवाइस को कनेक्ट करने देते हैं। अगर आप इसके बजाय `pnpm start` चलाते हैं, तो पहले `.env` फ़ाइल में `HOST=0.0.0.0` जोड़ें। Docker या Podman के लिए पहले [Marinara को दूसरे डिवाइस से खोलना](installation/containers.md#open-marinara-from-another-device) के स्टेप पूरे करें।
2. लॉगिन सेट करें। कंप्यूटर पर `http://localhost:7860` खोलें, **सेटिंग्स → एडवांस्ड → एक्सेस** में जाएँ और **रिमोट लॉगिन** में यूज़रनेम और पासवर्ड सेट करें। (या फ़ोन पर Marinara खोलें: उसे रोकने वाला पेज सर्वर लॉग में दिया एक बार इस्तेमाल होने वाला सेटअप कोड लेता है।)
3. कंप्यूटर का लोकल IP पता ढूँढें। Windows पर `ipconfig` चलाएँ और **IPv4 Address** पढ़ें। macOS या Linux पर `hostname -I` चलाएँ। यह `192.168.1.50` जैसा दिखता है।
4. उसी Wi-Fi से जुड़े फ़ोन के ब्राउज़र में `http://192.168.1.50:7860` खोलें। अपना पता इस्तेमाल करें, और अगर आपने `PORT` बदला है तो वह भी।
5. अपने यूज़रनेम और पासवर्ड से साइन इन करें। ब्राउज़र साइन इन रहता है।

घर से बाहर हैं या किसी दूसरे नेटवर्क पर हैं? Tailscale इस्तेमाल करें: [Tailscale से कहीं से भी कनेक्ट करना](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale) देखें। iPhone के लिए [iOS / iPadOS PWA गाइड](installation/ios-pwa.md) देखें। पेज लोड न हो तो [समस्या-समाधान](TROUBLESHOOTING.md) देखें।

## इंस्टॉल के बाद

कनेक्शन जोड़ने, कैरेक्टर बनाने या इंपोर्ट करने और चैट शुरू करने के लिए [Marinara Engine की शुरुआत](home/welcome.md) पढ़ें। बाद में अपडेट करने के लिए [Marinara Engine को अपडेट करना](UPGRADING.md) देखें।

## मिलती-जुलती गाइड

- [Windows इंस्टॉलेशन](installation/windows.md)
- [macOS / Linux इंस्टॉलेशन गाइड](installation/macos-linux.md)
- [कंटेनर से चलाना (Docker / Podman)](installation/containers.md)
- [Android (Termux) इंस्टॉलेशन](installation/android-termux.md)
- [iOS / iPadOS PWA गाइड](installation/ios-pwa.md)
- [Marinara Engine को अपडेट करना](UPGRADING.md)
- [Marinara Engine की शुरुआत](home/welcome.md)
