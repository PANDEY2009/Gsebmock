(function () {
  "use strict";

  const STORAGE_KEY = "gseb_c12_stat_mcq_pro_v2";
  const ACTIVE_SESSION_KEY = "gseb_c12_stat_active_session_v1";
  const OPT_LETTERS = ["a", "b", "c", "d"];
  const BLUEPRINT_WEIGHTS = {
    stat: {
      P1_Ch1: 2, P1_Ch2: 2, P1_Ch3: 2, P1_Ch4: 2,
      P2_Ch1: 2, P2_Ch2: 3, P2_Ch3: 3, P2_Ch4: 2, P2_Ch5: 2,
    },
    acc: {
      ACC_P1_Ch1: 2, ACC_P1_Ch2: 2, ACC_P1_Ch3: 1, ACC_P1_Ch4: 2,
      ACC_P1_Ch5: 2, ACC_P1_Ch6: 2, ACC_P1_Ch7: 1,
      ACC_P2_Ch1: 2, ACC_P2_Ch2: 2, ACC_P2_Ch3: 1, ACC_P2_Ch4: 1,
      ACC_P2_Ch5: 1, ACC_P2_Ch6: 1,
    },
    eco: {
      ECO_Ch1: 1, ECO_Ch2: 2, ECO_Ch3: 2, ECO_Ch4: 2,
      ECO_Ch5: 2, ECO_Ch6: 2, ECO_Ch7: 2, ECO_Ch8: 2,
      ECO_Ch9: 1, ECO_Ch10: 1, ECO_Ch11: 2, ECO_Ch12: 1,
    },
    ba: {
      BA_Ch1: 2, BA_Ch2: 2, BA_Ch3: 2, BA_Ch4: 2,
      BA_Ch5: 2, BA_Ch6: 2, BA_Ch7: 2, BA_Ch8: 2,
      BA_Ch9: 1, BA_Ch10: 1, BA_Ch11: 1, BA_Ch12: 1,
    },
  };

  const SUBJECT_COPY = {
    stat: {
      eyebrow: "GSEB कक्षा 12 · पूर्ण हल, स्पष्टीकरण एवं 2020–2026 बोर्ड पेपर सहित",
      heroDesc:
        "GSEB बोर्ड ब्लूप्रिंट टेस्ट, पिछले 7 वर्षों के बोर्ड प्रश्नपत्र (2020–2026), अध्यायवार अभ्यास, इन-बिल्ट कैलकुलेटर, विकल्प एलिमिनेटर, तुरंत स्पष्टीकरण और सूत्र संग्रह के साथ स्मार्ट तैयारी करें।",
      mini20Title: "GSEB बोर्ड ब्लूप्रिंट",
      part1Sub: "अध्याय 1 से 4 (सूचकांक – सामयिक श्रेणी)",
      part2Sub: "अध्याय 1 से 5 (संभावना – विकलन)",
      part2DurationMin: 50,
      formulaSub: "परीक्षा से पहले त्वरित दोहराव के लिए कक्षा 12 सांख्यिकी के सभी आवश्यक सूत्र",
    },
    acc: {
      eyebrow: "GSEB कक्षा 12 वाणिज्य · 13 अध्याय · विकल्प व स्पष्टीकरण सहित",
      heroDesc:
        "अकाउंट्स भाग 1 (साझेदारी, ख्याति, पुनर्गठन, प्रवेश, निवृत्ति, विसर्जन) व भाग 2 (शेयर, डिबेन्चर, कंपनी हिसाब, गुणोत्तर, रोकड़ प्रवाह) के अध्यायवार टेस्ट एवं 1-वाक्य रिवीजन करें।",
      mini20Title: "बोर्ड पैटर्न मिनी टेस्ट",
      part1Sub: "अध्याय 1 से 7 (साझेदारी व विसर्जन)",
      part2Sub: "अध्याय 1 से 6 (शेयर, गुणोत्तर व रोकड़ प्रवाह)",
      part2DurationMin: 45,
      formulaSub: "साझेदारी कानून, ख्याति, शेयर, डिबेन्चर, गुणोत्तर व रोकड़ प्रवाह के महत्वपूर्ण नियम व सूत्र",
    },
    eco: {
      eyebrow: "GSEB कक्षा 12 वाणिज्य · नवीनतम पाठ्यपुस्तक (अध्याय 1–12)",
      heroDesc:
        "अर्थशास्त्र के सभी 12 अध्यायों (आलेख, विकास निर्देशक, मुद्रा, बैंकिंग, गरीबी, बेरोजगारी, जनसंख्या, कृषि, विदेश व्यापार, उद्योग, नयी समस्याएँ व खाद्यवन) के MCQ टेस्ट और 1-शब्द रिवीजन करें।",
      mini20Title: "बोर्ड पैटर्न मिनी टेस्ट",
      part1Sub: "अध्याय 1 से 6 (आलेख – बेरोजगारी)",
      part2Sub: "अध्याय 7 से 12 (जनसंख्या – प्राकृतिक खाद्यवन)",
      part2DurationMin: 45,
      formulaSub: "PQLI, HDI, RBI, गरीबी-बेरोजगारी, जनसंख्या, कृषि, SEZ, LPG व खाद्यवन के त्वरित परीक्षा बिंदु",
    },
    ba: {
      eyebrow: "GSEB कक्षा 12 वाणिज्य · नवीनतम पाठ्यपुस्तक (अध्याय 1–12)",
      heroDesc:
        "वाणिज्य व्यवस्था एवं संचालन (B.A.) के सभी 12 अध्यायों (संचालन, सिद्धान्त, आयोजन, व्यवस्थातंत्र, कर्मचारी, मार्गदर्शन, नियंत्रण, वित्तीय संचालन, वित्तीय बाजार, बाजार प्रक्रिया, ग्राहक सुरक्षा व पर्यावरण) के MCQ टेस्ट और 1-वाक्य रिवीजन करें।",
      mini20Title: "बोर्ड पैटर्न मिनी टेस्ट",
      part1Sub: "अध्याय 1 से 6 (संचालन का स्वरूप – मार्गदर्शन)",
      part2Sub: "अध्याय 7 से 12 (नियंत्रण – व्यवसायिक पर्यावरण)",
      part2DurationMin: 45,
      formulaSub: "संचालन स्तर, टेलर-फेयोल सिद्धान्त, IIM/IIT/HRM, मस्लो, SEBI, BSE, ग्राहक सुरक्षा व पर्यावरण बिंदु",
    },
  };

  const FORMULAS_BY_SUBJECT = {
    stat: [
    {
      part: 1,
      title: "भाग 1 · अध्याय 1 : सूचकांक (Index Number)",
      items: [
        'मूल्य सापेक्ष = <span class="math"><span class="frac"><span>p<sub>1</sub></span><span>p<sub>0</sub></span></span></span> · अचल आधार सूचकांक = <span class="math"><span class="frac"><span>p<sub>1</sub></span><span>p<sub>0</sub></span></span> × 100</span>',
        'परम्परित से अचल आधार = <span class="math"><span class="frac"><span>चालू परम्परित × गत अचल</span><span>100</span></span></span>',
        'लास्पेयर (<span class="math">I<sub>L</sub></span>) = <span class="math"><span class="frac"><span>Σ p<sub>1</sub> q<sub>0</sub></span><span>Σ p<sub>0</sub> q<sub>0</sub></span></span> × 100</span> · पाशे (<span class="math">I<sub>P</sub></span>) = <span class="math"><span class="frac"><span>Σ p<sub>1</sub> q<sub>1</sub></span><span>Σ p<sub>0</sub> q<sub>1</sub></span></span> × 100</span>',
        'फिशर (<span class="math">I<sub>F</sub></span>) = <span class="math"><span class="sqrt">I<sub>L</sub> × I<sub>P</sub></span></span> · पारिवारिक बजट <span class="math">I = <span class="frac"><span>Σ IW</span><span>Σ W</span></span></span> (जहाँ <span class="math">W = p<sub>0</sub>q<sub>0</sub></span>)',
        'मुद्रा की क्रयशक्ति = <span class="math"><span class="frac"><span>1</span><span>जीवन-निर्वाह सूचकांक</span></span> × 100</span> · वास्तविक वेतन = <span class="math"><span class="frac"><span>वेतन</span><span>सूचकांक</span></span> × 100</span>',
      ],
    },
    {
      part: 1,
      title: "भाग 1 · अध्याय 2 : रैखिक सहसंबंध (Linear Correlation)",
      items: [
        'कार्ल पियर्सन : <span class="math">r = <span class="frac"><span>Cov(X, Y)</span><span>s<sub>x</sub> · s<sub>y</sub></span></span> = <span class="frac"><span>Σ(x − <span class="obar">x</span>)(y − <span class="obar">y</span>)</span><span><span class="sqrt">Σ(x − <span class="obar">x</span>)<sup>2</sup></span> · <span class="sqrt">Σ(y − <span class="obar">y</span>)<sup>2</sup></span></span></span></span>',
        'लघु सूत्र : <span class="math">r = <span class="frac"><span>nΣxy − (Σx)(Σy)</span><span><span class="sqrt">nΣx<sup>2</sup> − (Σx)<sup>2</sup></span> · <span class="sqrt">nΣy<sup>2</sup> − (Σy)<sup>2</sup></span></span></span></span>',
        'स्पीयरमैन क्रमांक सहसंबंध : <span class="math">r = 1 − <span class="frac"><span>6Σd<sup>2</sup></span><span>n(n<sup>2</sup> − 1)</span></span></span> (गाँठ पर <span class="math">CF = Σ<span class="frac"><span>m<sup>3</sup> − m</span><span>12</span></span></span>)',
        'विस्तार : <span class="math">−1 ≤ r ≤ 1</span> · उद्गम व माप (समान चिह्न) परिवर्तन से स्वतंत्र',
      ],
    },
    {
      part: 1,
      title: "भाग 1 · अध्याय 3 : रैखिक नियतसंबंध (Linear Regression)",
      items: [
        '<span class="math">Y</span> का <span class="math">X</span> के प्रति नियतसंबंध रेखा : <span class="math">y&#770; = a + bx</span> (सदैव <span class="math">(<span class="obar">x</span>, <span class="obar">y</span>)</span> से गुजरती है)',
        '<span class="math">b<sub>yx</sub> = r · <span class="frac"><span>s<sub>y</sub></span><span>s<sub>x</sub></span></span> = <span class="frac"><span>Cov(x, y)</span><span>s<sub>x</sub><sup>2</sup></span></span></span> · अंतःखंड <span class="math">a = <span class="obar">y</span> − b<sub>yx</sub><span class="obar">x</span></span>',
        'अनुमान की त्रुटि : <span class="math">e = y − y&#770;</span> · निश्चायकतांक : <span class="math">R<sup>2</sup> = r<sup>2</sup></span>',
        'माप परिवर्तन : <span class="math">b<sub>yx</sub> = b<sub>vu</sub> · <span class="frac"><span>c<sub>y</sub></span><span>c<sub>x</sub></span></span></span>',
      ],
    },
    {
      part: 1,
      title: "भाग 1 · अध्याय 4 : सामयिक श्रेणी (Time Series)",
      items: [
        'योगनीय मॉडल : <span class="math">y<sub>t</sub> = T<sub>t</sub> + S<sub>t</sub> + C<sub>t</sub> + R<sub>t</sub></span> (निरपेक्ष चल = समय <span class="math">t</span>)',
        'रैखिक झुकाव : <span class="math">y&#770;<sub>t</sub> = a + bt</span>, जहाँ <span class="math">b = <span class="frac"><span>nΣty − (Σt)(Σy)</span><span>nΣt<sup>2</sup> − (Σt)<sup>2</sup></span></span></span> तथा <span class="math">a = <span class="obar">y</span> − b<span class="obar">t</span></span>',
        'घटक : <span class="math">T<sub>t</sub></span> (दीर्घकालीन), <span class="math">S<sub>t</sub></span> (मौसमी &lt; 1 वर्ष), <span class="math">C<sub>t</sub></span> (चक्रीय 2–10 वर्ष), <span class="math">R<sub>t</sub></span> (यादृच्छिक)',
      ],
    },
    {
      part: 2,
      title: "भाग 2 · अध्याय 1 : संभावना (Probability)",
      items: [
        '<span class="math">P(A) = <span class="frac"><span>m</span><span>n</span></span></span>, <span class="math">0 ≤ P(A) ≤ 1</span>, <span class="math">P(ϕ) = 0</span>, <span class="math">P(U) = 1</span>, <span class="math">P(A′) = 1 − P(A)</span>',
        'योग नियम : <span class="math">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</span> (निवारक पर <span class="math">P(A ∩ B) = 0</span>)',
        'अंतर घटना : <span class="math">P(A − B) = P(A ∩ B′) = P(A) − P(A ∩ B)</span>',
        'शर्ती संभावना : <span class="math">P(B/A) = <span class="frac"><span>P(A ∩ B)</span><span>P(A)</span></span></span> · निरपेक्ष घटना : <span class="math">P(A ∩ B) = P(A) × P(B)</span>',
      ],
    },
    {
      part: 2,
      title: "भाग 2 · अध्याय 2 : यादृच्छिक चल एवं द्विपद वितरण",
      items: [
        'असतत माध्य <span class="math">μ = E(X) = Σx · p(x)</span> · विचरण <span class="math">V(X) = E(X<sup>2</sup>) − [E(X)]<sup>2</sup></span>',
        'द्विपद संभावना : <span class="math">p(x) = <sup>n</sup>C<sub>x</sub> p<sup>x</sup> q<sup>n−x</sup></span> (<span class="math">p + q = 1</span>)',
        'द्विपद माध्य = <span class="math">np</span> · विचरण = <span class="math">npq</span> (सदैव माध्य &gt; विचरण)',
        '<span class="math">p &lt; <span class="frac"><span>1</span><span>2</span></span></span> धन विषम, <span class="math">p &gt; <span class="frac"><span>1</span><span>2</span></span></span> ऋण विषम, <span class="math">p = <span class="frac"><span>1</span><span>2</span></span></span> सममित वितरण',
      ],
    },
    {
      part: 2,
      title: "भाग 2 · अध्याय 3 : प्रामाण्य-वितरण (Normal Distribution)",
      items: [
        'घटत्व फलन : <span class="math">f(x) = <span class="frac"><span>1</span><span>σ<span class="sqrt">2π</span></span></span> e<sup>−<span class="frac"><span>1</span><span>2</span></span>(<span class="frac"><span>x−μ</span><span>σ</span></span>)<sup>2</sup></sup></span> · प्रमाणित प्राप्तांक <span class="math">Z = <span class="frac"><span>x − μ</span><span>σ</span></span></span>',
        'चतुर्थक : <span class="math">Q<sub>1</sub> ≈ μ − 0.675σ</span>, <span class="math">Q<sub>3</sub> ≈ μ + 0.675σ</span>, <span class="math">μ = <span class="frac"><span>Q<sub>1</sub> + Q<sub>3</sub></span><span>2</span></span></span>',
        'चतुर्थक विचलन <span class="math">≈ <span class="frac"><span>2</span><span>3</span></span>σ</span> · औसत विचलन <span class="math">≈ <span class="frac"><span>4</span><span>5</span></span>σ</span>',
        'क्षेत्रफल : <span class="math">μ ± σ → 68.26%</span>, <span class="math">μ ± 2σ → 95.45%</span>, <span class="math">μ ± 3σ → 99.73%</span>, <span class="math">μ ± 2.575σ → 99%</span>',
      ],
    },
    {
      part: 2,
      title: "भाग 2 · अध्याय 4 : लक्ष (Limit)",
      items: [
        'सामीप्य <span class="math">N(a, δ)</span> = मानांक <span class="math">|x − a| &lt; δ</span> = अंतराल <span class="math">(a − δ, a + δ)</span>',
        'प्रमाणित सूत्र : <span class="math"><span class="lim"><span>lim</span><span>x → a</span></span> <span class="frac"><span>x<sup>n</sup> − a<sup>n</sup></span><span>x − a</span></span> = n a<sup>n−1</sup></span>',
        'अचर फलन का लक्ष स्वयं वही अचलांक होता है : <span class="math"><span class="lim"><span>lim</span><span>x → a</span></span> k = k</span>',
      ],
    },
    {
      part: 2,
      title: "भाग 2 · अध्याय 5 : विकलन (Differentiation)",
      items: [
        'प्रथम सिद्धांत : <span class="math">f′(x) = <span class="lim"><span>lim</span><span>h → 0</span></span> <span class="frac"><span>f(x + h) − f(x)</span><span>h</span></span></span> · <span class="math"><span class="frac"><span>d</span><span>dx</span></span>(x<sup>n</sup>) = n x<sup>n−1</sup></span>, <span class="math"><span class="frac"><span>d</span><span>dx</span></span>(c) = 0</span>',
        'गुणाकार नियम : <span class="math"><span class="frac"><span>d</span><span>dx</span></span>(u·v) = u<span class="frac"><span>dv</span><span>dx</span></span> + v<span class="frac"><span>du</span><span>dx</span></span></span> · भागाकार : <span class="math"><span class="frac"><span>d</span><span>dx</span></span>(<span class="frac"><span>v</span><span>u</span></span>) = <span class="frac"><span>u<span class="frac"><span>dv</span><span>dx</span></span> − v<span class="frac"><span>du</span><span>dx</span></span></span><span>u<sup>2</sup></span></span></span>',
        'महत्तम : <span class="math">f′(a)=0, f″(a)&lt;0</span> · न्यूनतम : <span class="math">f′(a)=0, f″(a)&gt;0</span>',
        'सीमांत आमदनी <span class="math">MR = <span class="frac"><span>dR</span><span>dx</span></span></span> · सीमांत खर्च <span class="math">MC = <span class="frac"><span>dC</span><span>dx</span></span></span> · माँग सापेक्षता <span class="math">= −<span class="frac"><span>p</span><span>x</span></span> · <span class="frac"><span>dx</span><span>dp</span></span></span>',
      ],
    },
    ],
    acc: [
      {
        part: 1,
        title: "भाग 1 · अध्याय 1 एवं 2 : साझेदारी प्रवेश व वार्षिक हिसाब",
        items: [
          '<strong>साझेदारी अधिनियम 1932 (करार न हो तब) :</strong> लाभ-हानि <strong>समान प्रमाण</strong> में, पूँजी पर व आहरण पर ब्याज <strong>नहीं</strong>, साझेदार के लोन पर ब्याज <strong>6% वार्षिक</strong>।',
          '<strong>साझेदार संख्या (कंपनी नियम 2014) :</strong> न्यूनतम <strong>2</strong> तथा अधिकतम <strong>50</strong> साझेदार।',
          '<strong>स्थिर पूँजी पद्धति :</strong> लाभ, आहरण व ब्याज की प्रविष्टियाँ <strong>चालु खाते</strong> में (अतिरिक्त स्थायी पूँजी ही पूँजी खाते में)।',
          '<strong>आहरण पर ब्याज :</strong> हर माह के प्रारंभ में <span class="math">n = <span class="frac"><span>78</span><span>12</span></span></span>, मध्य में <span class="math">n = <span class="frac"><span>72</span><span>12</span></span></span>, अंत में <span class="math">n = <span class="frac"><span>66</span><span>12</span></span></span>।',
        ],
      },
      {
        part: 1,
        title: "भाग 1 · अध्याय 3 एवं 4 : ख्याति व पुनर्गठन",
        items: [
          '<strong>सरल औसत ख्याति :</strong> ख्याति = औसत लाभ × खरीद के वर्ष।',
          '<strong>भारित औसत :</strong> <span class="math">भारित औसत लाभ = <span class="frac"><span>कुल भारित लाभ</span><span>कुल भार</span></span></span> (बढ़ते लाभ में श्रेष्ठ)।',
          '<strong>अधिक लाभ :</strong> अपेक्षित लाभ = लगाई पूँजी × अपेक्षित दर% · अधिक लाभ = औसत लाभ − अपेक्षित लाभ · ख्याति = अधिक लाभ × खरीद वर्ष।',
          '<strong>पूँजीकृत लाभ :</strong> <span class="math">पूँजीकृत लाभ = <span class="frac"><span>औसत लाभ</span><span>अपेक्षित दर</span></span> × 100</span> · ख्याति = पूँजीकृत लाभ − लगाई पूँजी।',
          '<strong>त्याग व लाभ :</strong> त्याग = पुराना भाग − नया भाग · लाभ = नया भाग − पुराना भाग।',
        ],
      },
      {
        part: 1,
        title: "भाग 1 · अध्याय 5, 6 एवं 7 : प्रवेश, निवृत्ति व विसर्जन",
        items: [
          '<strong>AS-26 :</strong> स्व-मूल्यांकित ख्याति बही में नहीं दर्शायी जाती; पुरानी ख्याति पुराने साझेदारों में पुराने प्रमाण में अपलिखित होती है।',
          '<strong>निवृत्त साझेदार को ख्याति :</strong> चालु साझेदारों के पूँजी खा. उधार (लाभ के प्रमाण में) → निवृत्त साझेदार के पूँजी खा. का (कलम 37 : बकाया लोन पर <strong>6%</strong> ब्याज)।',
          '<strong>कर्मचारी लाभ भाग फंड :</strong> पेढ़ी का दायित्व है, साझेदारों में <strong>बाँटा नहीं जाता</strong> (नये आर्थिक चिट्ठे में दायित्व पक्ष में)।',
          '<strong>विसर्जन भुगतान क्रम :</strong> (1) विसर्जन खर्च → (2) तृतीय पक्ष के दायित्व → (3) साझेदार की लोन → (4) साझेदारों की पूँजी।',
        ],
      },
      {
        part: 2,
        title: "भाग 2 · अध्याय 1 एवं 2 : शेयर पूँजी व डिबेन्चर",
        items: [
          '<strong>SEBI व कंपनी कानून 2013 :</strong> न्यूनतम अंकित मूल्य ₹ 1 · आवेदन राशि इश्यू कीमत का कम से कम <strong>25%</strong> · न्यूनतम अभिदान <strong>90%</strong>।',
          '<strong>टेबल F ब्याज :</strong> बाकी माँग पर अधिकतम <strong>10% वार्षिक</strong> (अग्रिम माँग पर 12% वार्षिक)।',
          '<strong>शेयर जप्ती व पुनः प्रकाशन :</strong> जप्ती खाते का बचा शेष → <strong>पूँजी अनामत खाते</strong> · जप्ती बट्टा ≤ जप्त राशि।',
          '<strong>डिबेन्चर शोधन नियम :</strong> पूँजी में से वापसी पर <strong>25%</strong> व लाभ में से वापसी पर <strong>100% DRR</strong> · 30 अप्रैल तक <strong>15%</strong> विनियोग।',
        ],
      },
      {
        part: 2,
        title: "भाग 2 · अध्याय 3, 4 एवं 5 : वार्षिक हिसाब व हिसाबी गुणोत्तर",
        items: [
          '<strong>परिशिष्ट-III (कंपनी अधिनियम 2013) :</strong> पक्की तलपट व लाभ-हानि पत्रक अनिवार्यतः <strong>उर्ध्व (Vertical)</strong> स्वरूप में (बीमा, बिजली, बैंकिंग सिवाय)।',
          '<strong>तरलता :</strong> <span class="math">चालु गुणोत्तर = <span class="frac"><span>चालु संपत्तियाँ</span><span>चालु दायित्व</span></span></span> (आदर्श 2:1) · <span class="math">प्रवाही गुणोत्तर = <span class="frac"><span>प्रवाही संपत्तियाँ</span><span>चालु दायित्व</span></span></span> (आदर्श 1:1) · कार्यशील पूँजी = चालु संपत्ति − चालु दायित्व।',
          '<strong>नफाकारकता :</strong> <span class="math">सकल लाभ गुणोत्तर = <span class="frac"><span>सकल लाभ</span><span>शुद्ध बिक्री</span></span> × 100</span> · <span class="math">संचालन लाभ गुणोत्तर = <span class="frac"><span>संचालन लाभ</span><span>शुद्ध बिक्री</span></span> × 100</span>।',
          '<strong>सद्दरता व कार्यक्षमता :</strong> ऋण-इक्विटी = दीर्घकालीन ऋण ÷ अंशधारक फंड · स्टॉक चलनदर = बेचे माल की लागत ÷ औसत स्टॉक।',
        ],
      },
      {
        part: 2,
        title: "भाग 2 · अध्याय 6 : रोकड़ प्रवाह पत्रक (AS-3)",
        items: [
          '<strong>तीन प्रवृत्तियाँ :</strong> (1) परिचालन (वेतन, माल, कर, चालु संपत्ति-दायित्व परिवर्तन), (2) विनियोग (स्थायी संपत्ति व विनियोग क्रय-विक्रय, प्राप्त ब्याज/डिविडेंड), (3) वित्तीय (शेयर, डिबेन्चर, बैंक ओवरड्राफ्ट, चुकाया ब्याज/डिविडेंड)।',
          '<strong>कार्यशील पूँजी नियम :</strong> चालु संपत्ति घटे / चालु दायित्व बढ़े = <strong>आवक (+)</strong> · चालु संपत्ति बढ़े / चालु दायित्व घटे = <strong>जावक (−)</strong>।',
          '<strong>रोकड़ प्रवाह नहीं :</strong> रोकड़ बैंक में भरना या बैंक से निकालना (रोकड़ व रोकड़ समकक्ष में आंतरिक परिवर्तन)।',
        ],
      },
    ],
    eco: [
      {
        part: 1,
        title: "खंड 1 · अध्याय 1 एवं 2 : आलेख व विकास के निर्देशक",
        items: [
          '<strong>आकृति बनाम आलेख :</strong> आकृति <strong>असतत</strong> व स्वयं-स्पष्ट आंकड़ों हेतु · आलेख <strong>सतत</strong> आवृत्ति वितरण हेतु।',
          '<strong>PQLI (मौरिस डेविस मौरिस) :</strong> मूल्य <strong>0 से 100</strong> के बीच (घटक : साक्षरता, अपेक्षित आयु, बालमृत्यु दर)।',
          '<strong>HDI (मानव विकास सूचकांक) :</strong> मूल्य <strong>0 से 1</strong> · 2014 (188 देशों) में भारत <strong>130वें</strong> स्थान पर (PPP प्रतिव्यक्ति आय <strong>$5,497</strong>)।',
        ],
      },
      {
        part: 1,
        title: "खंड 1 · अध्याय 3 एवं 4 : मुद्रा, मुद्रास्फीति व बैंकिंग",
        items: [
          '<strong>मुद्रास्फीति एवं केईन्स :</strong> मुद्रा की क्रयशक्ति <strong>घटती</strong> है · केईन्स के अनुसार <strong>पूर्ण रोजगार</strong> के बाद की भाववृद्धि ही वास्तविक मुद्रास्फीति।',
          '<strong>बैंक व RBI नीति :</strong> बैंक में मुख्य <strong>3</strong> जमाएँ (चालु, बचत, मियादी) · अल्पकालीन ऋण <strong>1 वर्ष तक</strong> · RBI द्वारा बैंकों से लिए जाने वाले ऋण की दर = <strong>रिवर्स रेपोरेट</strong>।',
          '<strong>मौद्रिक नीति के साधन :</strong> परिमाणात्मक (बैंक दर, रेपो, CRR, SLR, OMO) · गुणात्मक (मार्जिन, साख की राशनिंग)।',
        ],
      },
      {
        part: 1,
        title: "खंड 1 · अध्याय 5 एवं 6 : गरीबी एवं बेरोजगारी",
        items: [
          '<strong>गरीबी मापदंड :</strong> ICMR न्यूनतम कैलोरी <strong>2400</strong> (ग्रामीण) व <strong>2100</strong> (शहरी) · तेंदुलकर समिति (2011-12) शहरी खर्च <strong>₹ 1,000</strong> व ग्रामीण <strong>₹ 816</strong>।',
          '<strong>गरीबी आँकड़े :</strong> 2013 में न्यूनतम गरीबी <strong>गोवा (5.09%)</strong> · FAO (2014-16) कुपोषण <strong>15.2%</strong> · सापेक्ष गरीबी हेतु लोरेन्ज वक्र व गीनी अनुपात।',
          '<strong>बेरोजगारी मापदंड :</strong> <strong>राजकृष्ण समिति (1973)</strong> के 4 मापदंड (समय, आय, संमति, उत्पादकता) · सक्रिय श्रम आयु <strong>15–64 वर्ष</strong> · विश्व महामंदी <strong>1929-30</strong> · श्रमेव जयते योजना <strong>16 अक्टूबर 2014</strong>।',
        ],
      },
      {
        part: 2,
        title: "खंड 2 · अध्याय 7 एवं 8 : जनसंख्या एवं कृषि क्षेत्र",
        items: [
          '<strong>भारत की जनगणना (2011) :</strong> कुल जनसंख्या <strong>121.02 करोड़</strong> (1901 में 23.8 करोड़ · 2025 अनुमान 139.98 करोड़) · वृद्धि दर <strong>1.64%</strong> · हर <strong>10 वर्ष</strong> में जनगणना।',
          '<strong>जनसांख्यिकीय अनुपात (2011) :</strong> लिंग अनुपात भारत <strong>940</strong> (केरल सर्वाधिक <strong>1084</strong>, गुजरात <strong>918</strong>) · जन्मदर <strong>21.8</strong> व मृत्युदर <strong>7.1</strong> · ग्रामीण <strong>68%</strong> व शहरी <strong>32%</strong>।',
          '<strong>कृषि आंकड़े :</strong> 2011-12 GDP योगदान <strong>13.9%</strong> (रोजगारी <strong>49%</strong>) · <strong>NABARD (1982)</strong> · हरित क्रांति <strong>1966</strong> · कृषि शोध संस्था <strong>ICAR</strong>।',
        ],
      },
      {
        part: 2,
        title: "खंड 2 · अध्याय 9 एवं 10 : विदेश व्यापार एवं उद्योग",
        items: [
          '<strong>विदेश व्यापार व BOP :</strong> 2005 के बाद भारत के व्यापार का कद तेजी से बढ़ा · लेन-देन की तुला (BOP) के <strong>2 खाते</strong> (चालु व पूँजी खाता) · व्यापार तुला में केवल दृश्य भौतिक वस्तुएँ।',
          '<strong>औद्योगिक क्षेत्र :</strong> GDP योगदान ~<strong>27%</strong> (2013-14) व रोजगारी ~<strong>24.3%</strong> · बड़े पैमाने के उद्योग (> ₹ 10 करोड़ पूँजी) · मध्यम उद्योग (₹ 5 से 10 करोड़)।',
          '<strong>विशिष्ट आर्थिक विस्तार (SEZ) :</strong> भारत में <strong>1 अप्रैल 2000</strong> से अमल · देश में कुल <strong>8 SEZ</strong> स्थित हैं।',
        ],
      },
      {
        part: 2,
        title: "खंड 2 · अध्याय 11 एवं 12 : नयी समस्याएँ व प्राकृतिक खाद्यवन",
        items: [
          '<strong>नयी समस्याएँ व शिक्षा :</strong> आर्थिक सुधार (LPG) <strong>1991</strong> · शहरी जनसंख्या (2011) ~<strong>32%</strong> (साक्षरता <strong>74%</strong>) · <strong>RTE (6–14 वर्ष)</strong> · रेलवे <strong>1853</strong> · <strong>ONGC (1959)</strong>।',
          '<strong>खाद्यवन (डॉ. सुभाष पालेकर) :</strong> नारियल वृक्ष दूरी <strong>32\' × 32\'</strong> · मिलेट्स के साथ दलहन <strong>चवली (बोड़ा)</strong> · एक एकड़ = <strong>40 गुंठा</strong>।',
          '<strong>प्राकृतिक फसलसंरक्षण :</strong> <strong>ब्रह्मास्त्र</strong> में <strong>20 लीटर</strong> देशी गाय का गोमूत्र · <strong>सप्तधान्यांकुर अर्क</strong> फली-दानों की चमक हेतु · दशपर्णी अर्क में यांत्रिक उपकरण वर्जित।',
        ],
      },
    ],
    ba: [
      {
        part: 1,
        title: "खंड 1 · अध्याय 1 व 2 : संचालन का स्वरूप एवं सिद्धान्त",
        items: [
          '<strong>संचालन :</strong> अन्य व्यक्तियों से कार्य लेने की कला · संचालन के <strong>तीन स्तर</strong>: उच्च स्तर (सर्वोच्च अधिकार), मध्य स्तर (विभागीय अधिकारी) और निम्न/निरीक्षकीय स्तर।',
          '<strong>वैज्ञानिक संचालन :</strong> समय निरीक्षण में निश्चित सामान्य समय = <strong>प्रमाणित समय</strong> · <strong>आदेश की एकरूपता</strong>: कर्मचारी को केवल एक ही उच्च अधिकारी से आदेश मिलना चाहिए।',
          '<strong>मानवीय व्यवहार व नियम :</strong> व्यावसायिक इकाई में लक्ष्य प्राप्ति सरल बनाने हेतु नियम व सिद्धान्त — समय, गति व कार्य-अध्ययन पर जोर।',
        ],
      },
      {
        part: 1,
        title: "खंड 1 · अध्याय 3 व 4 : आयोजन एवं व्यवस्थातंत्र",
        items: [
          '<strong>आयोजन (Planning) :</strong> संचालन का <strong>प्रथम</strong> कार्य · <strong>O.R. = Operations Research</strong> (संचालन अनुसंधान)।',
          '<strong>व्यवस्थातंत्र (Organising) :</strong> समान लक्ष्यों की प्राप्ति हेतु अधिकार और दायित्व के विभाजन का ढाँचा (चेस्टर आई. बर्नार्ड) · सामान्य व प्रोजेक्ट ढाँचे का समन्वय = <strong>श्रेणिक व्यवस्थातंत्र</strong>।',
          '<strong>अधिकार सौंपना :</strong> लुईस ऐलन के अनुसार अन्य व्यक्तियों को अधिकार व दायित्व सौंपकर उत्तरदायित्व की स्थापना · मानवीय संबंधों से बना ढाँचा = <strong>अनौपचारिक व्यवस्थातंत्र</strong>।',
        ],
      },
      {
        part: 1,
        title: "खंड 1 · अध्याय 5 व 6 : कर्मचारी व्यवस्था एवं मार्गदर्शन",
        items: [
          '<strong>संक्षिप्त रूप :</strong> <strong>IIM</strong> (Indian Institute of Management), <strong>IIT</strong> (Indian Institute of Technology), <strong>HRM</strong> (Human Resource Management)।',
          '<strong>चुनाव परीक्षाएँ :</strong> बुद्धि (IQ), अभिरुचि (Aptitude), व्यवसायिक (Trade) और मनोवैज्ञानिक (Psychological) परीक्षा · कर्मचारियों बिना व्यवस्थातंत्र = <strong>आत्मा बिना अस्थि कंकाल</strong>।',
          '<strong>मार्गदर्शन (Directing) :</strong> अधीनस्थों को निर्देश, देखरेख, अभिप्रेरण व नेतृत्व — देखरेखकर्ता कर्मचारियों का <strong>मित्र, दार्शनिक और मार्गदर्शक</strong> · शारीरिक आवश्यकताएँ: भोजन, पानी, कपड़े, आवास।',
        ],
      },
      {
        part: 2,
        title: "खंड 2 · अध्याय 7 व 8 : नियंत्रण एवं वित्तीय संचालन",
        items: [
          '<strong>नियंत्रण (Controlling) :</strong> <strong>आयोजन</strong> के साथ गाढ़ा संबंध · संचालन के प्रत्येक स्तर (उच्च, मध्य, निम्न) पर लागू · सभी कार्य नियंत्रण से पूर्व आवश्यक।',
          '<strong>वित्तीय संचालन :</strong> 3 मुख्य निर्णय — (i) <strong>विनियोग</strong>, (ii) <strong>वित्त</strong>, (iii) <strong>डिविडेंड</strong> · मुख्य दृष्टिकोण: मालिक के कल्याण हेतु <strong>अधिकतम संपत्ति का दृष्टिकोण</strong> (Wealth Maximization)।',
          '<strong>पूँजी ढाँचा :</strong> इक्विटी अंश, प्रेफरन्स अंश, डिबेन्चर, सुरक्षित कोष और ऋण कोष का मिश्रण।',
        ],
      },
      {
        part: 2,
        title: "खंड 2 · अध्याय 9 व 10 : वित्तीय बाजार एवं बाजार प्रक्रिया",
        items: [
          '<strong>द्रव्य बाजार :</strong> परिपक्वता अवधि <strong>1 वर्ष या उससे कम</strong> · मुख्य साधन: ट्रेजरी बिल (<strong>बट्टा मूल्य</strong> पर), कोमर्शियल पेपर, कॉल मनी, कोमर्शियल बिल व जमा प्रमाणपत्र।',
          '<strong>मुंबई अंश बाजार (BSE) :</strong> स्थापना <strong>9 जुलाई, 1875</strong>।',
          '<strong>बाजार प्रक्रिया :</strong> उत्पादक से अंतिम ग्राहक तक माल/सेवा पहुँचाने की संपूर्ण प्रक्रिया · <strong>व्यक्तिगत विक्रय</strong>: ग्राहक के प्रत्यक्ष संपर्क से उत्पाद निदर्शन व प्रेरणा।',
        ],
      },
      {
        part: 2,
        title: "खंड 2 · अध्याय 11 व 12 : ग्राहक सुरक्षा एवं व्यवसायिक पर्यावरण",
        items: [
          '<strong>ग्राहक सुरक्षा :</strong> मुक्त अर्थतंत्र में बाजार का राजा = <strong>ग्राहक</strong> (ट्रस्टीशिप सिद्धान्त अनुसार व्यवसाय की जगह पर सबसे महत्त्वपूर्ण व्यक्ति) · शोषण के 3 विभाग: शारीरिक-मानसिक, आर्थिक व सार्वजनिक हित हानि।',
          '<strong>व्यवसायिक पर्यावरण :</strong> दो भाग — <strong>आंतरिक</strong> व <strong>बाह्य तत्त्व</strong> · तत्त्व: आर्थिक, सामाजिक, सांस्कृतिक, टेक्नोलॉजिकल, राजकीय व कानूनी।',
          '<strong>संबद्ध समूह :</strong> ग्राहक, कर्मचारी, प्रतिस्पर्धी और माल की पूर्ति करनेवाले।',
        ],
      },
    ],
  };

  const DATA = window.QUIZ_DATA;
  if (!DATA || !Array.isArray(DATA.mcqs)) {
    document.body.innerHTML =
      '<div style="padding:32px;font-family:sans-serif">डेटा लोड नहीं हो सका। कृपया <code>data/questions.js</code> की जाँच करें।</div>';
    return;
  }

  const mcqById = new Map(DATA.mcqs.map((q) => [q.id, q]));
  const chapById = new Map(DATA.meta.chapters.map((c) => [c.id, c]));
  const subjectById = new Map((DATA.meta.subjects || []).map((s) => [s.id, s]));

  // ---------- Persistent State ----------
  function defaultState() {
    return {
      theme: "light",
      fontScale: 1,
      soundOn: true,
      activeSubject: "stat",
      profile: { name: "", targetPct: 90, favSubject: "stat", bio: "" },
      streak: { current: 0, best: 0, lastDate: "", totalLoginDays: 0, activeDates: [] },
      profileStats: { totalQuizCount: 0, practiceCount: 0, examCount: 0, totalTimeSec: 0 },
      xp: 0,
      weeklyXp: 0,
      weekKey: getIstWeekInfo().weekKey,
      bookmarks: [],
      wrongIds: [],
      masteredMcqIds: [],
      secBMastered: [],
      chapterStats: {},
      history: [],
      scratchpad: "",
    };
  }

  let currentUid = null;
  let adminUsersCache = [];
  let allAnnouncements = [];
  let activeAnnouncements = [];
  let currentPopupAnnId = null;
  let noticeBarDismissedFor = null;
  let adminSubTab = "broadcast";
  let adminInboxCache = [];
  let studentChatsCache = [];
  let studentChatChannelFilter = "all";
  let studentChatSearch = "";
  let studentChatReplyTo = null;
  let studentChatQuestionRef = "";
  let studentChatLastSeenMs = Date.now();
  let studentChatUnread = 0;
  let leaderboardCache = [];
  let scoreboardConfigCache = null;
  let scoreboardSearch = "";
  let scoreboardTimer = null;

  const IST_OFFSET_MS = 330 * 60 * 1000;

  function getIstWeekInfo(nowMs = Date.now()) {
    const ist = new Date(nowMs + IST_OFFSET_MS);
    const daysSinceMon = (ist.getUTCDay() + 6) % 7;
    const mon = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() - daysSinceMon));
    const y = mon.getUTCFullYear();
    const m = String(mon.getUTCMonth() + 1).padStart(2, "0");
    const d = String(mon.getUTCDate()).padStart(2, "0");
    const weekKey = `${y}-${m}-${d}`;
    const startUtcMs = mon.getTime() - IST_OFFSET_MS;
    const nextResetUtcMs = startUtcMs + 7 * 86400000;
    const sun = new Date(mon.getTime() + 6 * 86400000);
    const rangeLabel = `${mon.toLocaleDateString("hi-IN", { day: "numeric", month: "short", timeZone: "UTC" })} – ${sun.toLocaleDateString("hi-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`;
    return {
      weekKey,
      rangeLabel,
      nextResetUtcMs,
      remainingMs: Math.max(0, nextResetUtcMs - nowMs),
    };
  }

  function ensureCurrentWeekState() {
    if (!appState || typeof appState !== "object") return false;
    const info = getIstWeekInfo();
    if (appState.weekKey !== info.weekKey) {
      appState.weekKey = info.weekKey;
      appState.weeklyXp = 0;
      return true;
    }
    appState.weeklyXp = Math.max(0, Math.trunc(Number(appState.weeklyXp) || 0));
    return false;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getUserStorageKey(uid = currentUid) {
    return uid ? `${STORAGE_KEY}_${uid}` : STORAGE_KEY;
  }

  function getUserSessionKey(uid = currentUid) {
    return uid ? `${ACTIVE_SESSION_KEY}_${uid}` : ACTIVE_SESSION_KEY;
  }

  function deriveStatsFromHistory(hist) {
    const arr = Array.isArray(hist) ? hist : [];
    let practiceCount = 0;
    let examCount = 0;
    let totalTimeSec = 0;
    arr.forEach((h) => {
      if (h && h.mode === "practice") practiceCount += 1;
      else examCount += 1;
      totalTimeSec += Math.max(0, Math.round(Number(h && h.elapsedSec) || 0));
    });
    return {
      totalQuizCount: arr.length,
      practiceCount,
      examCount,
      totalTimeSec,
    };
  }

  function normalizeStateObject(parsed) {
    if (!parsed || typeof parsed !== "object") return defaultState();
    const base = defaultState();
    const hist = Array.isArray(parsed.history) ? parsed.history : [];
    const derived = deriveStatsFromHistory(hist);
    const rawPs = parsed.profileStats && typeof parsed.profileStats === "object" ? parsed.profileStats : null;
    const rawStreak = parsed.streak && typeof parsed.streak === "object" ? parsed.streak : null;
    const curWeek = getIstWeekInfo().weekKey;
    const weeklyXpNorm = !parsed.weekKey
      ? Math.max(0, Math.trunc(Number(parsed.xp) || 0))
      : parsed.weekKey === curWeek
      ? Math.max(0, Math.trunc(Number(parsed.weeklyXp) || 0))
      : 0;
    return {
      ...base,
      ...parsed,
      weeklyXp: weeklyXpNorm,
      weekKey: curWeek,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      streak: {
        ...base.streak,
        ...(rawStreak || {}),
        activeDates: Array.isArray(rawStreak && rawStreak.activeDates)
          ? rawStreak.activeDates.filter((d) => typeof d === "string").slice(-14)
          : [],
      },
      profileStats: rawPs
        ? {
            totalQuizCount: Math.max(derived.totalQuizCount, Number(rawPs.totalQuizCount) || 0),
            practiceCount: Math.max(derived.practiceCount, Number(rawPs.practiceCount) || 0),
            examCount: Math.max(derived.examCount, Number(rawPs.examCount) || 0),
            totalTimeSec: Math.max(derived.totalTimeSec, Number(rawPs.totalTimeSec) || 0),
          }
        : derived,
    };
  }

  function loadState(uid = currentUid) {
    const migKey = `${STORAGE_KEY}_migrated_uid`;
    try {
      const scopedRaw = uid ? localStorage.getItem(getUserStorageKey(uid)) : null;
      if (scopedRaw) return normalizeStateObject(JSON.parse(scopedRaw));
      if (uid) {
        const migratedBy = localStorage.getItem(migKey);
        if (!migratedBy) {
          const legacyRaw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("gseb_c12_stat_mcq_v1");
          if (legacyRaw) {
            localStorage.setItem(migKey, uid);
            return normalizeStateObject(JSON.parse(legacyRaw));
          }
        }
        return defaultState();
      }
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("gseb_c12_stat_mcq_v1");
      return raw ? normalizeStateObject(JSON.parse(raw)) : defaultState();
    } catch {
      return defaultState();
    }
  }

  let appState = loadState(null);

  function saveState(immediateCloud = false) {
    try {
      localStorage.setItem(getUserStorageKey(), JSON.stringify(appState));
    } catch {}
    if (currentUid && window.CLOUD_AUTH) {
      const user = window.CLOUD_AUTH.getCurrentUser();
      if (immediateCloud && user) {
        window.CLOUD_AUTH.saveCloudUserState(user, appState, getRankTitle(appState.xp), false);
      } else {
        window.CLOUD_AUTH.scheduleCloudSync(() => appState, getRankTitle);
      }
    }
  }

  function saveActiveSession() {
    try {
      if (!activeSession) {
        localStorage.removeItem(getUserSessionKey());
        return;
      }
      const serializable = {
        title: activeSession.title,
        mode: activeSession.mode,
        negativeMark: activeSession.negativeMark,
        durationSec: activeSession.durationSec,
        remainingSec: activeSession.remainingSec,
        elapsedSec: activeSession.elapsedSec,
        currentIndex: activeSession.currentIndex,
        entries: activeSession.entries.map((e) => ({
          id: e.item.id,
          optsOrder: e.optsOrder,
          displayCorrectIndex: e.displayCorrectIndex,
          selectedDisplayIndex: e.selectedDisplayIndex,
          eliminated: e.eliminated || [],
          markedForReview: e.markedForReview,
          visited: e.visited,
          revealed: e.revealed,
          timeSpentSec: e.timeSpentSec || 0,
        })),
      };
      localStorage.setItem(getUserSessionKey(), JSON.stringify(serializable));
    } catch {}
  }

  function loadSavedSession() {
    try {
      const raw = localStorage.getItem(getUserSessionKey());
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !Array.isArray(s.entries) || s.entries.length === 0) return null;
      const entries = s.entries
        .map((e) => {
          const item = mcqById.get(e.id);
          if (!item) return null;
          return { ...e, item };
        })
        .filter(Boolean);
      if (entries.length === 0) return null;
      return { ...s, entries, isPaused: false, timerId: null };
    } catch {
      return null;
    }
  }

  // ---------- Sound Engine (Web Audio API) ----------
  let audioCtx = null;
  function playTone(type) {
    if (!appState.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === "correct") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === "wrong") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === "finish") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    } catch {}
  }

  // ---------- Confetti ----------
  function launchConfetti() {
    const canvas = $("confetti-canvas");
    if (!canvas || !canvas.getContext) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove("hidden");
    const ctx = canvas.getContext("2d");
    const colors = ["#2563eb", "#0d9488", "#f59e0b", "#10b981", "#7c3aed"];
    const parts = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 3.5,
      size: 6 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
    }));
    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += 0.08;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      if (frames < 110) requestAnimationFrame(tick);
      else canvas.classList.add("hidden");
    }
    requestAnimationFrame(tick);
  }

  // ---------- Session & UI State ----------
  let currentView = "home";
  let activeSession = null;
  let lastResult = null;
  let reviewFilter = "all";
  let bankTab = "wrong";
  let formulaPartFilter = "all";
  let secBRevealed = new Set();
  let secBRevealAllFlag = false;
  let secBFlashMode = false;
  let secBFlashIdx = 0;
  let secBFlashShown = false;
  let secBShuffledIds = null;
  let pendingModalConfirm = null;
  let toastTimer = null;

  // Calculator state
  let calcExpr = "";

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);

  function getRankTitle(xp) {
    if (xp >= 1200) return "बोर्ड टॉपर PRO";
    if (xp >= 600) return "कॉमर्स विशेषज्ञ";
    if (xp >= 200) return "नियमित अभ्यासी";
    return "नया विद्यार्थी";
  }

  function normalizeSubjectId(sub) {
    return subjectById.has(sub) ? sub : "stat";
  }

  function getActiveSubjectId() {
    return normalizeSubjectId(appState.activeSubject);
  }

  function getActiveSubjectMeta() {
    return subjectById.get(getActiveSubjectId());
  }

  function getSubjectChapters(subjId = getActiveSubjectId()) {
    return DATA.meta.chapters.filter((c) => c.subject === subjId);
  }

  function getSubjectMcqs(subjId = getActiveSubjectId()) {
    return DATA.mcqs.filter((q) => q.subject === subjId);
  }

  function getSubjectOneLiners(subjId = getActiveSubjectId()) {
    return DATA.oneLiners.filter((q) => q.subject === subjId);
  }

  function getPartLabel(item) {
    return chapById.get(item.chapterId)?.partLabel || `भाग ${item.part}`;
  }

  function renderSubjectBar() {
    const subId = getActiveSubjectId();
    const showBar = !["quiz", "results", "bank", "admin", "profile"].includes(currentView);
    $("subject-bar").classList.toggle("hidden", !showBar);
    document.querySelectorAll(".subject-tab").forEach((btn) => {
      const id = btn.dataset.subject;
      btn.classList.toggle("active", id === subId);
      const m = subjectById.get(id);
      const cntEl = btn.querySelector(".sub-count");
      if (m && cntEl) {
        cntEl.textContent = `${m.totalMcqs} MCQ · ${m.totalSecB} (B)`;
      }
    });
    const totEl = $("subject-total-badge");
    if (totEl && DATA.meta) {
      const chapCount = (DATA.meta.chapters || []).length;
      totEl.textContent = `कुल : ${chapCount} सेट · ${DATA.meta.totalMcqs} MCQ · ${DATA.meta.totalSecB} एक-वाक्य`;
    }
    const footEl = $("footer-stats-text");
    if (footEl && DATA.meta) {
      const chapCount = (DATA.meta.chapters || []).length;
      footEl.textContent = `${chapCount} अध्याय/सेट · ${DATA.meta.totalMcqs} MCQ · ${DATA.meta.totalSecB} एक-वाक्य · ऑफ़लाइन व मोबाइल तैयार`;
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
  }

  function formatReadableTime(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (hrs > 0) return mins > 0 ? `${hrs} घं ${mins} मि` : `${hrs} घंटे`;
    if (mins === 0) return `${rem} सेकंड`;
    return rem > 0 ? `${mins} मि ${rem} से` : `${mins} मि`;
  }

  function getLocalDateKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function recordDailyLoginStreak() {
    if (!appState.streak || typeof appState.streak !== "object") {
      appState.streak = defaultState().streak;
    }
    const st = appState.streak;
    const today = getLocalDateKey(0);
    const yesterday = getLocalDateKey(-1);
    const activeSet = new Set(Array.isArray(st.activeDates) ? st.activeDates : []);
    activeSet.add(today);
    st.activeDates = Array.from(activeSet).sort().slice(-14);

    if (st.lastDate === today) {
      st.current = Math.max(1, Number(st.current) || 1);
      st.best = Math.max(Number(st.best) || 0, st.current);
      st.totalLoginDays = Math.max(Number(st.totalLoginDays) || 0, 1);
      return { advanced: false, current: st.current };
    }

    st.current = st.lastDate === yesterday ? Math.max(1, (Number(st.current) || 0) + 1) : 1;
    st.best = Math.max(Number(st.best) || 0, st.current);
    st.totalLoginDays = Math.max(0, Number(st.totalLoginDays) || 0) + 1;
    st.lastDate = today;

    let bonusXp = 0;
    if (st.current >= 2) {
      bonusXp = 15;
      ensureCurrentWeekState();
      appState.xp = (appState.xp || 0) + bonusXp;
      appState.weeklyXp = (appState.weeklyXp || 0) + bonusXp;
    }
    return { advanced: true, current: st.current, bonusXp };
  }

  function getComputedStudySummary() {
    const hist = Array.isArray(appState.history) ? appState.history : [];
    const derived = deriveStatsFromHistory(hist);
    const ps = appState.profileStats || derived;
    const totalQuizCount = Math.max(derived.totalQuizCount, Number(ps.totalQuizCount) || 0);
    const practiceCount = Math.max(derived.practiceCount, Number(ps.practiceCount) || 0);
    const examCount = Math.max(derived.examCount, Number(ps.examCount) || 0);
    const totalTimeSec = Math.max(derived.totalTimeSec, Number(ps.totalTimeSec) || 0);
    const avgTimeSec = totalQuizCount > 0 ? Math.round(totalTimeSec / totalQuizCount) : 0;
    const avgPct = hist.length > 0 ? Math.round(hist.reduce((acc, h) => acc + (Number(h.pct) || 0), 0) / hist.length) : 0;
    const bestPct = hist.length > 0 ? Math.round(Math.max(...hist.map((h) => Number(h.pct) || 0))) : 0;
    const st = appState.streak || {};
    const streak = Math.max(0, Number(st.current) || 0);
    const bestStreak = Math.max(streak, Number(st.best) || 0);
    const totalLoginDays = Math.max(streak > 0 ? 1 : 0, Number(st.totalLoginDays) || 0);
    const activeDates = Array.isArray(st.activeDates) ? st.activeDates : [];
    return {
      streak,
      bestStreak,
      totalLoginDays,
      activeDates,
      totalQuizCount,
      practiceCount,
      examCount,
      totalTimeSec,
      avgTimeSec,
      avgPct,
      bestPct,
    };
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function openModal(title, bodyHtml, confirmLabel, onConfirm) {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-confirm-btn").textContent = confirmLabel;
    pendingModalConfirm = onConfirm;
    $("confirm-modal").classList.remove("hidden");
  }

  function closeModal() {
    $("confirm-modal").classList.add("hidden");
    pendingModalConfirm = null;
  }

  function applyPreferences() {
    document.documentElement.setAttribute("data-theme", appState.theme);
    document.documentElement.style.setProperty("--font-scale", String(appState.fontScale));
    $("theme-toggle-btn").textContent = appState.theme === "dark" ? "☀️" : "🌙";
    if ($("auth-theme-btn")) $("auth-theme-btn").textContent = appState.theme === "dark" ? "☀️" : "🌙";
    $("sound-toggle-btn").textContent = appState.soundOn ? "🔊" : "🔇";
    $("scratchpad-text").value = appState.scratchpad || "";
    const metaTheme = $("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", appState.theme === "dark" ? "#0f172a" : "#2563eb");
    }
  }

  function updateNavCounts() {
    ensureCurrentWeekState();
    const uniqueBank = new Set([...appState.wrongIds, ...appState.bookmarks]);
    $("nav-bank-count").textContent = String(uniqueBank.size);
    $("topbar-rank-text").textContent = `${appState.xp} XP · साप्ताहिक ${appState.weeklyXp || 0}`;
    const sum = getComputedStudySummary();
    if ($("topbar-streak-text")) {
      $("topbar-streak-text").textContent = `${sum.streak} दिन`;
    }
    if ($("topbar-streak-pill")) {
      $("topbar-streak-pill").title = `डेली लॉगिन स्ट्रीक: ${sum.streak} दिन (सर्वश्रेष्ठ ${sum.bestStreak} दिन) · साप्ताहिक XP: ${appState.weeklyXp || 0}`;
    }
    const leader = getFirstPlaceLeader();
    const topBadge = $("nav-topper-badge");
    if (topBadge) {
      topBadge.classList.toggle("hidden", !leader);
      if (leader) topBadge.title = `इस सप्ताह #1 : ⭐ ${leader.displayName} (${leader.weeklyXp} XP)`;
    }
    if (currentUid && window.CLOUD_AUTH && window.CLOUD_AUTH.getCurrentUser()) {
      renderTopbarUser(window.CLOUD_AUTH.getCurrentUser());
    }
    updateMoreMenuDot();
  }

  function switchView(viewName, skipGuard = false) {
    if (!skipGuard && currentView === "quiz" && activeSession && viewName !== "quiz") {
      openModal(
        "चालू टेस्ट से बाहर निकलें?",
        "आपका चालू टेस्ट सुरक्षित (Auto-save) रहेगा — आप होम से कभी भी इसे जारी रख सकते हैं।",
        "हाँ, बाहर जाएँ",
        () => {
          stopQuizTimer();
          saveActiveSession();
          activeSession = null;
          $("calc-drawer").classList.add("hidden");
          $("pause-overlay").classList.add("hidden");
          switchView(viewName, true);
        }
      );
      return;
    }

    currentView = viewName;
    closeMoreMenu();
    document.body.classList.toggle("in-quiz-mode", viewName === "quiz");
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(`view-${viewName}`).classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    renderSubjectBar();
    if (viewName !== "admin" && window.CLOUD_AUTH && typeof window.CLOUD_AUTH.unsubscribeUsersForAdmin === "function") {
      window.CLOUD_AUTH.unsubscribeUsersForAdmin();
    }
    if (viewName === "home") renderHome();
    if (viewName === "secb") renderSecB();
    if (viewName === "formulas") renderFormulas();
    if (viewName === "bank") renderBank();
    if (viewName === "analytics") renderAnalytics();
    if (viewName === "profile") renderProfileView();
    if (viewName === "scoreboard") {
      renderScoreboardView();
      if (window.CLOUD_AUTH && typeof window.CLOUD_AUTH.fetchLeaderboard === "function") {
        Promise.all([
          window.CLOUD_AUTH.fetchLeaderboard(500),
          typeof window.CLOUD_AUTH.fetchScoreboardConfig === "function"
            ? window.CLOUD_AUTH.fetchScoreboardConfig()
            : Promise.resolve(scoreboardConfigCache),
        ])
          .then(([rows, cfg]) => {
            if (cfg !== undefined) scoreboardConfigCache = cfg || null;
            handleLeaderboardSnapshot(rows);
          })
          .catch(() => {});
      }
    }
    if (viewName === "chat") {
      studentChatUnread = 0;
      studentChatLastSeenMs = Date.now();
      updateChatUnreadBadge();
      renderStudentChatView();
      if (studentChatsCache.length === 0 && window.CLOUD_AUTH && typeof window.CLOUD_AUTH.fetchStudentChats === "function") {
        window.CLOUD_AUTH.fetchStudentChats(80).then((list) => {
          studentChatsCache = list || [];
          renderStudentChatView();
        }).catch(() => {});
      }
    }
    if (viewName === "admin") renderAdminView();
    renderNoticeBar();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Home / Test Center ----------
  function getSelectedBuilderChapters() {
    return Array.from(document.querySelectorAll(".builder-ch-cb:checked")).map((el) => el.value);
  }

  function getFilteredCustomPool() {
    const selectedIds = new Set(getSelectedBuilderChapters());
    const onlyUnmastered = $("cfg-only-unmastered").checked;
    const masteredSet = new Set(appState.masteredMcqIds);
    return DATA.mcqs.filter(
      (q) => selectedIds.has(q.chapterId) && (!onlyUnmastered || !masteredSet.has(q.id))
    );
  }

  function updateBuilderAvailability() {
    const pool = getFilteredCustomPool();
    $("builder-avail-badge").textContent = `उपलब्ध : ${pool.length} प्रश्न`;
  }

  function renderResumeBanner() {
    const saved = loadSavedSession();
    const banner = $("resume-banner");
    if (!saved) {
      banner.classList.add("hidden");
      return;
    }
    const answered = saved.entries.filter((e) => e.selectedDisplayIndex !== null).length;
    $("resume-title").textContent = `अधूरा टेस्ट : ${saved.title}`;
    $("resume-meta").textContent = `उत्तर दिए : ${answered} / ${saved.entries.length} · ${
      saved.durationSec > 0 ? "शेष समय " + formatDuration(saved.remainingSec) : "अभ्यास मोड"
    }`;
    banner.classList.remove("hidden");
  }

  function renderHome() {
    renderSubjectBar();
    renderResumeBanner();
    renderHomeLeaderStrip();
    const subMeta = getActiveSubjectMeta();
    const subId = subMeta.id;
    const subMcqs = getSubjectMcqs(subId);
    const subSecB = getSubjectOneLiners(subId);
    const subChaps = getSubjectChapters(subId);

    const pName = appState.profile.name ? appState.profile.name.trim() : "";
    const sum = getComputedStudySummary();
    $("profile-chip-label").textContent = pName
      ? `👤 ${pName} · 🔥 ${sum.streak} दिन · लक्ष्य ${appState.profile.targetPct}%`
      : `👤 छात्र प्रोफ़ाइल सेट करें · 🔥 ${sum.streak} दिन`;

    const subCopy = SUBJECT_COPY[subId] || SUBJECT_COPY.stat;
    $("hero-eyebrow").textContent = subCopy.eyebrow;
    $("hero-title").innerHTML = `${subMeta.fullTitle} — <span class="grad-text">PRO</span> MCQ टेस्ट`;
    $("hero-desc").textContent = subCopy.heroDesc;

    const masteredSet = new Set(appState.masteredMcqIds);
    const subMastered = subMcqs.filter((q) => masteredSet.has(q.id)).length;
    const subWrongCount = appState.wrongIds.filter((id) => mcqById.get(id)?.subject === subId).length;

    $("hero-stats").innerHTML = `
      <div class="stat-chip">
        <strong>${subMeta.totalMcqs}</strong>
        <span>${subMeta.name} MCQ (A)</span>
      </div>
      <div class="stat-chip">
        <strong>${subMeta.totalSecB}</strong>
        <span>1-वाक्य / संक्षिप्त (B)</span>
      </div>
      <div class="stat-chip">
        <strong>${subMastered} / ${subMeta.totalMcqs}</strong>
        <span>सही हल किए MCQ</span>
      </div>
      <div class="stat-chip">
        <strong>${sum.totalQuizCount} · ${formatReadableTime(sum.totalTimeSec)}</strong>
        <span>टेस्ट / समय · 🔥 ${sum.streak} दिन (${subWrongCount} सुधार)</span>
      </div>
    `;

    const pdfRow = $("hero-pdf-row");
    if (pdfRow) {
      if (subMeta.pdf) {
        pdfRow.innerHTML = `<a class="hero-pdf-link" href="${escapeHtml(subMeta.pdf)}" target="_blank" rel="noopener">📄 ${escapeHtml(subMeta.name)} स्वाध्याय पूर्ण PDF खोलें / डाउनलोड करें ↗</a>`;
        pdfRow.classList.remove("hidden");
      } else {
        pdfRow.innerHTML = "";
        pdfRow.classList.add("hidden");
      }
    }

    // Render Presets dynamically for active subject
    const p1 = subMeta.parts[0];
    const p2 = subMeta.parts[1];
    const p3 = subMeta.parts[2];
    $("sel-p1-ch").textContent = `केवल ${p1.name}`;
    $("sel-p2-ch").textContent = `केवल ${p2.name}`;
    const p3Btn = $("sel-p3-ch");
    if (p3Btn) {
      p3Btn.classList.toggle("hidden", !p3);
      if (p3) p3Btn.textContent = `केवल ${p3.name}`;
    }
    const presets = [
      {
        key: "mini20",
        cls: "accent-indigo",
        badge: "20 MCQ · 20 मिनट",
        title: subCopy.mini20Title,
        sub: p3 ? "भाग 1 व 2 के मुख्य अध्यायों से संतुलित प्रश्न" : `सभी ${subMeta.chapterCount} अध्यायों से संतुलित प्रश्न`,
      },
      {
        key: "part1",
        cls: "accent-blue",
        badge: `${p1.mcqCount} MCQ · 45 मिनट`,
        title: `${p1.name} पूर्ण मॉक टेस्ट`,
        sub: subCopy.part1Sub,
      },
      {
        key: "part2",
        cls: "accent-teal",
        badge: `${p2.mcqCount} MCQ · ${subCopy.part2DurationMin} मिनट`,
        title: `${p2.name} पूर्ण मॉक टेस्ट`,
        sub: subCopy.part2Sub,
      },
      {
        key: "blitz",
        cls: "accent-amber",
        badge: "15 MCQ · 7.5 मिनट",
        title: "रैपिड फ़ायर चैलेंज",
        sub: "तेज़ गति अभ्यास · प्रति प्रश्न 30 सेकंड",
      },
      ...(p3
        ? [
            {
              key: "pyqAll",
              cls: "accent-purple",
              badge: `${p3.mcqCount} MCQ · 90 मिनट`,
              title: "पिछले बोर्ड पेपर (2020–2026)",
              sub: "GSEB 135(H) के सभी 7 बोर्ड पेपर एक साथ",
            },
          ]
        : []),
      {
        key: "full",
        cls: p3 ? "accent-indigo" : "accent-purple preset-span2",
        badge: `${subMeta.totalMcqs} MCQ · 90 मिनट`,
        title: `मेगा सिलेबस मैराथन (${subMeta.name} — संपूर्ण)`,
        sub: `${subMeta.name} के सभी ${subMeta.chapterCount} सेट के ${subMeta.totalMcqs} प्रश्नों की संपूर्ण परीक्षा`,
      },
    ];

    const presetGrid = $("preset-grid");
    presetGrid.innerHTML = presets
      .map(
        (pr) => `
      <button class="preset-btn ${pr.cls}" data-preset="${pr.key}" type="button">
        <span class="preset-badge">${pr.badge}</span>
        <strong>${pr.title}</strong>
        <small>${pr.sub}</small>
      </button>
    `
      )
      .join("");

    presetGrid.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => startPreset(btn.dataset.preset));
    });

    const builderWrap = $("builder-chapters");
    if (builderWrap.dataset.subject !== subId) {
      builderWrap.innerHTML = subChaps
        .map(
          (ch) => `
          <label class="ch-check-card checked" data-part="${ch.part}">
            <input type="checkbox" class="builder-ch-cb" value="${ch.id}" checked />
            <span class="ch-check-info">
              <strong>${ch.partLabel} · ${ch.title}</strong>
              <small>${ch.mcqCount} MCQ · ${ch.secBCount} एक-वाक्य</small>
            </span>
          </label>
        `
        )
        .join("");
      builderWrap.dataset.subject = subId;

      builderWrap.querySelectorAll(".builder-ch-cb").forEach((cb) => {
        cb.addEventListener("change", () => {
          cb.closest(".ch-check-card").classList.toggle("checked", cb.checked);
          updateBuilderAvailability();
        });
      });
    }
    updateBuilderAvailability();

    const groupsContainer = $("chapter-groups-container");
    groupsContainer.innerHTML = subMeta.parts
      .map((part) => {
        const partChaps = subChaps.filter((c) => c.part === part.part);
        const cardsHtml = partChaps
          .map((ch) => {
            const st = appState.chapterStats[ch.id];
            const chMcqs = subMcqs.filter((q) => q.chapterId === ch.id);
            const chMastered = chMcqs.filter((q) => masteredSet.has(q.id)).length;
            const masteryPct = chMcqs.length > 0 ? Math.round((chMastered / chMcqs.length) * 100) : 0;
            const bestPill = st
              ? `<span class="score-pill ${st.bestPct >= 75 ? "good" : ""}">सर्वश्रेष्ठ : ${st.bestPct}%</span>`
              : `<span class="score-pill">नया अध्याय</span>`;
            return `
              <article class="chapter-card">
                <div class="chapter-card-top">
                  <div>
                    <h3>${ch.title}</h3>
                    <div class="chapter-meta-row">
                      <span>📘 ${ch.mcqCount} MCQ</span>
                      <span>✅ ${chMastered}/${ch.mcqCount} तैयार</span>
                      <span>✍️ ${ch.secBCount} एक-वाक्य</span>
                    </div>
                  </div>
                  ${bestPill}
                </div>
                <div class="chapter-mastery-bar" title="अध्याय महारत : ${masteryPct}%">
                  <div class="chapter-mastery-fill" style="width:${masteryPct}%"></div>
                </div>
                <div class="chapter-card-actions">
                  <button class="btn btn-primary btn-sm start-ch-btn" data-ch="${ch.id}" data-mode="exam" type="button">
                    परीक्षा मोड
                  </button>
                  <button class="btn btn-outline btn-sm start-ch-btn" data-ch="${ch.id}" data-mode="practice" type="button">
                    अभ्यास मोड
                  </button>
                  ${
                    ch.pdf
                      ? `<a class="btn btn-ghost btn-sm paper-pdf-link" href="${escapeHtml(ch.pdf)}" target="_blank" rel="noopener" title="विभाग A से F सहित पूरा बोर्ड पेपर PDF खोलें">📄 पूरा बोर्ड पेपर (विभाग A–F PDF)</a>`
                      : ""
                  }
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <div class="part-block">
            <div class="part-heading">
              <span>${part.title}</span>
              <small>${part.mcqCount} MCQ · ${part.secBCount} एक-वाक्य</small>
            </div>
            <div class="chapter-cards-grid">${cardsHtml}</div>
          </div>
        `;
      })
      .join("");

    groupsContainer.querySelectorAll(".start-ch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = chapById.get(btn.dataset.ch);
        const qs = DATA.mcqs.filter((q) => q.chapterId === ch.id);
        startQuiz({
          title: `${subMeta.name} · ${ch.partLabel} · ${ch.title}`,
          mode: btn.dataset.mode,
          questions: qs,
          durationSec: btn.dataset.mode === "exam" ? qs.length * 60 : 0,
          negativeMark: 0,
          shuffleOptions: subMeta.id !== "stat",
        });
      });
    });
  }

  function startPreset(presetKey) {
    const subMeta = getActiveSubjectMeta();
    const subId = subMeta.id;
    const subCopy = SUBJECT_COPY[subId] || SUBJECT_COPY.stat;
    const p1 = subMeta.parts[0];
    const p2 = subMeta.parts[1];
    const subMcqs = getSubjectMcqs(subId);
    const subChaps = getSubjectChapters(subId);
    const shuffleOpts = subId !== "stat";

    if (presetKey === "mini20") {
      let chosen = [];
      const hasWeights = Object.prototype.hasOwnProperty.call(BLUEPRINT_WEIGHTS, subId);
      const weights = BLUEPRINT_WEIGHTS[subId] || {};
      subChaps.forEach((ch) => {
        const w = hasWeights ? weights[ch.id] || 0 : 2;
        if (w <= 0) return;
        const pool = shuffleArray(subMcqs.filter((q) => q.chapterId === ch.id));
        chosen.push(...pool.slice(0, w));
      });
      startQuiz({
        title: `${subMeta.name} · बोर्ड ब्लूप्रिंट टेस्ट (${chosen.length} MCQ)`,
        mode: "exam",
        questions: chosen,
        durationSec: chosen.length * 60,
        negativeMark: 0,
        shuffleOptions: shuffleOpts,
      });
    } else if (presetKey === "part1") {
      const qs = shuffleArray(subMcqs.filter((q) => q.part === 1));
      startQuiz({
        title: `${subMeta.name} · ${p1.name} पूर्ण मॉक टेस्ट (${qs.length} MCQ)`,
        mode: "exam",
        questions: qs,
        durationSec: 45 * 60,
        negativeMark: 0,
        shuffleOptions: shuffleOpts,
      });
    } else if (presetKey === "part2") {
      const qs = shuffleArray(subMcqs.filter((q) => q.part === 2));
      startQuiz({
        title: `${subMeta.name} · ${p2.name} पूर्ण मॉक टेस्ट (${qs.length} MCQ)`,
        mode: "exam",
        questions: qs,
        durationSec: subCopy.part2DurationMin * 60,
        negativeMark: 0,
        shuffleOptions: shuffleOpts,
      });
    } else if (presetKey === "pyqAll") {
      const qs = shuffleArray(subMcqs.filter((q) => q.part === 3));
      startQuiz({
        title: `${subMeta.name} · पिछले बोर्ड पेपर PYQ (${qs.length} MCQ)`,
        mode: "exam",
        questions: qs,
        durationSec: 90 * 60,
        negativeMark: 0,
        shuffleOptions: shuffleOpts,
      });
    } else if (presetKey === "blitz") {
      const qs = shuffleArray(subMcqs).slice(0, 15);
      startQuiz({
        title: `${subMeta.name} · रैपिड फ़ायर चैलेंज (15 MCQ)`,
        mode: "exam",
        questions: qs,
        durationSec: 15 * 30,
        negativeMark: 0,
        shuffleOptions: true,
      });
    } else if (presetKey === "full") {
      const qs = shuffleArray(subMcqs);
      startQuiz({
        title: `${subMeta.name} · मेगा सिलेबस मैराथन (${qs.length} MCQ)`,
        mode: "exam",
        questions: qs,
        durationSec: 90 * 60,
        negativeMark: 0,
        shuffleOptions: shuffleOpts,
      });
    }
  }

  function startCustomQuiz() {
    const chIds = getSelectedBuilderChapters();
    if (chIds.length === 0) {
      showToast("कृपया कम से कम 1 अध्याय चुनें!");
      return;
    }

    let pool = getFilteredCustomPool();
    if (pool.length === 0) {
      showToast("चयनित विकल्पों में कोई प्रश्न उपलब्ध नहीं है!");
      return;
    }

    const shuffleQ = $("cfg-shuffle-q").checked;
    const shuffleOpt = $("cfg-shuffle-opt").checked;
    const mode = $("cfg-mode").value;
    const countVal = $("cfg-count").value;
    const timerVal = $("cfg-timer").value;
    const negMark = parseFloat($("cfg-neg").value) || 0;

    if (shuffleQ) pool = shuffleArray(pool);
    if (countVal !== "all") {
      pool = pool.slice(0, Math.min(pool.length, parseInt(countVal, 10)));
    }

    const durationSec =
      timerVal === "auto"
        ? mode === "exam"
          ? pool.length * 60
          : 0
        : parseInt(timerVal, 10) * 60;

    const subMeta = getActiveSubjectMeta();
    const subChaps = getSubjectChapters(subMeta.id);
    const title =
      chIds.length === subChaps.length
        ? `${subMeta.name} · कस्टम टेस्ट (संपूर्ण · ${pool.length} प्रश्न)`
        : chIds.length === 1
        ? `${subMeta.name} · ${chapById.get(chIds[0]).title}`
        : `${subMeta.name} · कस्टम टेस्ट (${chIds.length} अध्याय · ${pool.length} प्रश्न)`;

    startQuiz({
      title,
      mode,
      questions: pool,
      durationSec,
      negativeMark: negMark,
      shuffleOptions: shuffleOpt,
    });
  }

  // ---------- Quiz Engine ----------
  function stopQuizTimer() {
    if (activeSession && activeSession.timerId) {
      clearInterval(activeSession.timerId);
      activeSession.timerId = null;
    }
  }

  function runQuizTimerLoop() {
    stopQuizTimer();
    activeSession.timerId = setInterval(() => {
      if (!activeSession || activeSession.isPaused) return;
      activeSession.elapsedSec += 1;
      const curEntry = activeSession.entries[activeSession.currentIndex];
      if (curEntry) curEntry.timeSpentSec = (curEntry.timeSpentSec || 0) + 1;
      $("q-time-badge").textContent = `⏳ ${curEntry.timeSpentSec}s`;

      if (activeSession.durationSec > 0) {
        activeSession.remainingSec -= 1;
        updateTimerUI();
        if (activeSession.remainingSec <= 0) {
          stopQuizTimer();
          showToast("समय समाप्त! आपका टेस्ट स्वतः सबमिट हो रहा है।");
          finalizeQuiz();
          return;
        }
      } else {
        updateTimerUI();
      }
      if (activeSession.elapsedSec % 5 === 0) saveActiveSession();
    }, 1000);
  }

  function startQuiz(config, restoredSession = null) {
    stopQuizTimer();

    if (restoredSession) {
      activeSession = restoredSession;
    } else {
      if (!config.questions || config.questions.length === 0) {
        showToast("कोई प्रश्न उपलब्ध नहीं है।");
        return;
      }
      const entries = config.questions.map((item) => {
        const baseOrder = [0, 1, 2, 3];
        const optsOrder = config.shuffleOptions ? shuffleArray(baseOrder) : baseOrder;
        return {
          item,
          optsOrder,
          displayCorrectIndex: optsOrder.indexOf(item.correctIndex),
          selectedDisplayIndex: null,
          eliminated: [],
          markedForReview: false,
          visited: false,
          revealed: false,
          timeSpentSec: 0,
        };
      });
      entries[0].visited = true;

      activeSession = {
        title: config.title,
        mode: config.mode,
        negativeMark: config.negativeMark || 0,
        durationSec: config.durationSec || 0,
        remainingSec: config.durationSec || 0,
        elapsedSec: 0,
        currentIndex: 0,
        entries,
        isPaused: false,
        timerId: null,
      };
      saveActiveSession();
    }

    switchView("quiz", true);
    renderQuizState();
    runQuizTimerLoop();
  }

  function updateTimerUI() {
    if (!activeSession) return;
    const pill = $("quiz-timer-pill");
    const disp = $("quiz-timer-display");
    if (activeSession.durationSec > 0) {
      disp.textContent = formatDuration(activeSession.remainingSec);
      pill.classList.toggle("urgent", activeSession.remainingSec <= 120);
      pill.title = "शेष समय";
    } else {
      disp.textContent = formatDuration(activeSession.elapsedSec);
      pill.classList.remove("urgent");
      pill.title = "बीता हुआ समय";
    }
  }

  function renderQuizState() {
    if (!activeSession) return;
    const { entries, currentIndex, mode } = activeSession;
    const entry = entries[currentIndex];
    const item = entry.item;
    entry.visited = true;

    $("quiz-title").textContent = activeSession.title;
    const badge = $("quiz-mode-badge");
    badge.textContent = mode === "practice" ? "अभ्यास मोड" : "परीक्षा मोड";
    badge.classList.toggle("practice", mode === "practice");
    $("quiz-progress-text").textContent = `प्रश्न ${currentIndex + 1} / ${entries.length}`;

    const answeredCount = entries.filter((e) => e.selectedDisplayIndex !== null).length;
    $("quiz-progress-fill").style.width = `${Math.round((answeredCount / entries.length) * 100)}%`;

    updateTimerUI();

    $("q-index-badge").textContent = `प्रश्न ${currentIndex + 1}`;
    $("q-chap-badge").textContent = `${item.chapterTitle} · मूल प्रश्न ${item.no}`;
    $("q-time-badge").textContent = `⏳ ${entry.timeSpentSec || 0}s`;

    const markBtn = $("q-mark-btn");
    markBtn.classList.toggle("active-mark", entry.markedForReview);
    markBtn.textContent = entry.markedForReview ? "⚑ समीक्षा में चिह्नित" : "⚑ समीक्षा हेतु चिह्नित";

    const isBm = appState.bookmarks.includes(item.id);
    const bmBtn = $("q-bookmark-btn");
    bmBtn.classList.toggle("active-bm", isBm);
    bmBtn.textContent = isBm ? "★ बुकमार्क किया गया" : "☆ बुकमार्क";

    $("q-stem").innerHTML = item.qHtml;
    $("q-svg").innerHTML = item.svg || "";

    const optContainer = $("options-list");
    optContainer.classList.toggle("two-col", item.cols >= 2);
    const eliminatedSet = new Set(entry.eliminated || []);
    const showFeedback = mode === "practice" && entry.revealed;

    optContainer.innerHTML = entry.optsOrder
      .map((origIdx, dispIdx) => {
        const letter = OPT_LETTERS[dispIdx];
        const classes = ["opt-btn"];
        const isElim = eliminatedSet.has(dispIdx);
        if (isElim && !showFeedback) classes.push("eliminated");
        if (entry.selectedDisplayIndex === dispIdx) classes.push("selected");
        if (showFeedback) {
          if (dispIdx === entry.displayCorrectIndex) classes.push("correct");
          else if (entry.selectedDisplayIndex === dispIdx) classes.push("wrong");
        }
        return `
          <div class="opt-row">
            <button class="${classes.join(" ")}" data-disp="${dispIdx}" type="button" ${showFeedback ? "disabled" : ""}>
              <span class="opt-key">${letter}</span>
              <span class="opt-text">${item.optsHtml[origIdx]}</span>
            </button>
            ${
              showFeedback
                ? ""
                : `<button class="elim-btn ${isElim ? "active" : ""}" data-elim="${dispIdx}" type="button" title="विकल्प काटें / बहाल करें">✕</button>`
            }
          </div>
        `;
      })
      .join("");

    optContainer.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(parseInt(btn.dataset.disp, 10)));
    });
    optContainer.querySelectorAll(".elim-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleEliminate(parseInt(btn.dataset.elim, 10)));
    });

    const solBox = $("instant-sol");
    if (showFeedback) {
      const isRight = entry.selectedDisplayIndex === entry.displayCorrectIndex;
      const correctLetter = OPT_LETTERS[entry.displayCorrectIndex];
      const correctOptHtml = item.optsHtml[item.correctIndex];
      solBox.classList.remove("hidden", "wrong-state");
      if (!isRight) solBox.classList.add("wrong-state");
      $("instant-sol-status").textContent = isRight
        ? "✅ बहुत बढ़िया! आपका उत्तर बिल्कुल सही है।"
        : "❌ आपका उत्तर गलत है। सही उत्तर नीचे देखें :";
      $("instant-sol-ans").innerHTML = `सही उत्तर : (${correctLetter}) ${correctOptHtml}`;
      $("instant-sol-exp").innerHTML = `<strong>स्पष्टीकरण :</strong> ${item.solHtml}`;
    } else {
      solBox.classList.add("hidden");
    }

    $("prev-q-btn").disabled = currentIndex === 0;
    const nextBtn = $("next-q-btn");
    nextBtn.textContent = currentIndex === entries.length - 1 ? "सबमिट करें ✓" : "अगला →";
    $("clear-resp-btn").disabled = entry.selectedDisplayIndex === null || showFeedback;

    renderPalette();
  }

  function toggleEliminate(dispIdx) {
    if (!activeSession) return;
    const entry = activeSession.entries[activeSession.currentIndex];
    if (!entry.eliminated) entry.eliminated = [];
    if (entry.eliminated.includes(dispIdx)) {
      entry.eliminated = entry.eliminated.filter((x) => x !== dispIdx);
    } else {
      entry.eliminated.push(dispIdx);
      if (entry.selectedDisplayIndex === dispIdx) entry.selectedDisplayIndex = null;
    }
    saveActiveSession();
    renderQuizState();
  }

  function selectOption(dispIdx) {
    if (!activeSession) return;
    const entry = activeSession.entries[activeSession.currentIndex];
    if (activeSession.mode === "practice" && entry.revealed) return;
    entry.selectedDisplayIndex = dispIdx;
    if (entry.eliminated) entry.eliminated = entry.eliminated.filter((x) => x !== dispIdx);
    if (activeSession.mode === "practice") {
      entry.revealed = true;
      playTone(dispIdx === entry.displayCorrectIndex ? "correct" : "wrong");
    }
    saveActiveSession();
    renderQuizState();
  }

  function renderPalette() {
    if (!activeSession) return;
    const entries = activeSession.entries;
    let ans = 0;
    let mark = 0;
    let ansMark = 0;
    let unans = 0;

    entries.forEach((e) => {
      const hasAns = e.selectedDisplayIndex !== null;
      if (hasAns && e.markedForReview) ansMark++;
      else if (hasAns) ans++;
      else if (e.markedForReview) mark++;
      else unans++;
    });

    $("palette-legend").innerHTML = `
      <div class="legend-item"><span class="legend-dot ans"></span><span>उत्तरित (${ans})</span></div>
      <div class="legend-item"><span class="legend-dot mark"></span><span>समीक्षा (${mark})</span></div>
      <div class="legend-item"><span class="legend-dot ans-mark"></span><span>दोनों (${ansMark})</span></div>
      <div class="legend-item"><span class="legend-dot skip"></span><span>बाकी (${unans})</span></div>
    `;

    $("palette-grid").innerHTML = entries
      .map((e, idx) => {
        const cls = ["pal-btn"];
        const hasAns = e.selectedDisplayIndex !== null;
        if (activeSession.mode === "practice" && e.revealed && hasAns && e.selectedDisplayIndex !== e.displayCorrectIndex) {
          cls.push("wrong-practice");
        } else if (hasAns && e.markedForReview) {
          cls.push("answered-marked");
        } else if (hasAns) {
          cls.push("answered");
        } else if (e.markedForReview) {
          cls.push("marked");
        }
        if (idx === activeSession.currentIndex) cls.push("current");
        return `<button class="${cls.join(" ")}" data-idx="${idx}" type="button">${idx + 1}</button>`;
      })
      .join("");

    $("palette-grid").querySelectorAll(".pal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSession.currentIndex = parseInt(btn.dataset.idx, 10);
        $("quiz-sidebar").classList.remove("open");
        saveActiveSession();
        renderQuizState();
      });
    });
  }

  function promptFinishQuiz() {
    if (!activeSession) return;
    const entries = activeSession.entries;
    const answered = entries.filter((e) => e.selectedDisplayIndex !== null).length;
    const marked = entries.filter((e) => e.markedForReview).length;
    const skipped = entries.length - answered;

    openModal(
      "क्या आप टेस्ट सबमिट करना चाहते हैं?",
      `
        <div><strong>कुल प्रश्न :</strong> ${entries.length}</div>
        <div><strong>उत्तर दिए गए :</strong> ${answered}</div>
        <div><strong>छोड़े गए :</strong> ${skipped}</div>
        <div><strong>समीक्षा के लिए चिह्नित :</strong> ${marked}</div>
      `,
      "हाँ, परिणाम देखें",
      () => finalizeQuiz()
    );
  }

  function finalizeQuiz() {
    if (!activeSession) return;
    stopQuizTimer();
    $("calc-drawer").classList.add("hidden");
    $("pause-overlay").classList.add("hidden");

    const session = activeSession;
    activeSession = null;
    localStorage.removeItem(getUserSessionKey());

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const chapMap = new Map();

    const details = session.entries.map((entry, idx) => {
      const q = entry.item;
      const isAnswered = entry.selectedDisplayIndex !== null;
      const isCorrect = isAnswered && entry.selectedDisplayIndex === entry.displayCorrectIndex;
      const status = !isAnswered ? "skipped" : isCorrect ? "correct" : "wrong";

      if (status === "correct") correct++;
      else if (status === "wrong") wrong++;
      else skipped++;

      if (!chapMap.has(q.chapterId)) {
        chapMap.set(q.chapterId, {
          chapterId: q.chapterId,
          chapterTitle: q.chapterTitle,
          total: 0,
          correct: 0,
          wrong: 0,
          skipped: 0,
        });
      }
      const cStat = chapMap.get(q.chapterId);
      cStat.total += 1;
      cStat[status] += 1;

      if (status === "correct") {
        if (!appState.masteredMcqIds.includes(q.id)) appState.masteredMcqIds.push(q.id);
        appState.wrongIds = appState.wrongIds.filter((id) => id !== q.id);
      } else if (status === "wrong") {
        if (!appState.wrongIds.includes(q.id)) appState.wrongIds.push(q.id);
      }

      return {
        index: idx + 1,
        item: q,
        optsOrder: entry.optsOrder,
        displayCorrectIndex: entry.displayCorrectIndex,
        selectedDisplayIndex: entry.selectedDisplayIndex,
        timeSpentSec: entry.timeSpentSec || 0,
        status,
      };
    });

    const total = session.entries.length;
    const rawScore = correct - wrong * session.negativeMark;
    const score = Math.round(rawScore * 100) / 100;
    const pct = total > 0 ? Math.max(0, Math.round((correct / total) * 100)) : 0;
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const avgTimePerQ = total > 0 ? Math.round(session.elapsedSec / total) : 0;

    // XP reward
    ensureCurrentWeekState();
    const earnedXp = correct * 10 + (total >= 5 ? 20 : 5);
    appState.xp = (appState.xp || 0) + earnedXp;
    appState.weeklyXp = (appState.weeklyXp || 0) + earnedXp;

    chapMap.forEach((cStat, chId) => {
      const prev = appState.chapterStats[chId] || { attempts: 0, correct: 0, answered: 0, bestPct: 0 };
      const chPct = Math.round((cStat.correct / cStat.total) * 100);
      prev.attempts += 1;
      prev.correct += cStat.correct;
      prev.answered += cStat.correct + cStat.wrong;
      prev.bestPct = Math.max(prev.bestPct, chPct);
      appState.chapterStats[chId] = prev;
    });

    const ps = appState.profileStats || (appState.profileStats = defaultState().profileStats);
    ps.totalQuizCount = (Number(ps.totalQuizCount) || 0) + 1;
    if (session.mode === "practice") ps.practiceCount = (Number(ps.practiceCount) || 0) + 1;
    else ps.examCount = (Number(ps.examCount) || 0) + 1;
    ps.totalTimeSec = (Number(ps.totalTimeSec) || 0) + Math.max(0, Math.round(Number(session.elapsedSec) || 0));
    recordDailyLoginStreak();

    appState.history.unshift({
      id: Date.now(),
      date: new Date().toLocaleString("hi-IN", { dateStyle: "medium", timeStyle: "short" }),
      title: session.title,
      mode: session.mode,
      total,
      correct,
      wrong,
      skipped,
      score,
      pct,
      elapsedSec: session.elapsedSec,
    });
    appState.history = appState.history.slice(0, 30);

    saveState(true);
    syncMyLeaderboardToCloud();
    updateNavCounts();

    lastResult = {
      title: session.title,
      mode: session.mode,
      negativeMark: session.negativeMark,
      total,
      correct,
      wrong,
      skipped,
      score,
      pct,
      accuracy,
      avgTimePerQ,
      earnedXp,
      elapsedSec: session.elapsedSec,
      chapterBreakdown: Array.from(chapMap.values()),
      details,
      rawQuestions: session.entries.map((e) => e.item),
    };

    reviewFilter = "all";
    switchView("results", true);
    renderResults();
    playTone("finish");
    if (pct >= 80 && total >= 5) launchConfetti();
  }

  // ---------- Results View ----------
  function renderResults() {
    if (!lastResult) return;
    const r = lastResult;

    let remark = "अच्छा प्रयास! गलत प्रश्नों पर ध्यान देकर स्कोर बढ़ाएँ।";
    if (r.pct >= 90) remark = "अद्भुत प्रदर्शन! आपकी बोर्ड तैयारी टॉपर स्तर की है।";
    else if (r.pct >= 75) remark = "बहुत बढ़िया! सटीकता और गति दोनों शानदार हैं।";
    else if (r.pct >= 50) remark = "ठीक प्रदर्शन! रिवीजन व सुधार री-टेस्ट से 85%+ पार करें।";

    const radius = 56;
    const circum = 2 * Math.PI * radius;
    const offset = circum - (r.pct / 100) * circum;
    const ringColor = r.pct >= 75 ? "var(--success)" : r.pct >= 50 ? "var(--primary)" : "var(--warning)";

    $("result-hero").innerHTML = `
      <div class="ring-wrap">
        <svg viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="${radius}" fill="none" stroke="var(--border)" stroke-width="11"/>
          <circle cx="70" cy="70" r="${radius}" fill="none" stroke="${ringColor}" stroke-width="11"
            stroke-linecap="round" stroke-dasharray="${circum}" stroke-dashoffset="${offset}"/>
        </svg>
        <div class="ring-center">
          <strong>${r.pct}%</strong>
          <span>${r.score} / ${r.total}</span>
        </div>
      </div>
      <div>
        <div class="hero-eyebrow">${r.title} · +${r.earnedXp} XP प्राप्त</div>
        <h2 style="margin:4px 0;">${remark}</h2>
        <p class="muted-text">सटीकता : ${r.accuracy}% · कुल समय : ${formatReadableTime(r.elapsedSec)}</p>
        <div class="result-kpis">
          <div class="kpi-box"><strong style="color:var(--success)">${r.correct}</strong><span>सही उत्तर</span></div>
          <div class="kpi-box"><strong style="color:var(--danger)">${r.wrong}</strong><span>गलत उत्तर</span></div>
          <div class="kpi-box"><strong style="color:var(--warning)">${r.skipped}</strong><span>छोड़े गए</span></div>
          <div class="kpi-box"><strong>${r.avgTimePerQ}s</strong><span>औसत समय/प्रश्न</span></div>
          <div class="kpi-box"><strong>+${r.earnedXp}</strong><span>XP अर्जित</span></div>
        </div>
      </div>
    `;

    $("result-chapter-breakdown").innerHTML = r.chapterBreakdown
      .map((c) => {
        const chPct = Math.round((c.correct / c.total) * 100);
        return `
          <div class="bd-row">
            <div class="bd-row-head">
              <span>${c.chapterTitle}</span>
              <span>${c.correct} / ${c.total} (${chPct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${chPct}%"></div></div>
          </div>
        `;
      })
      .join("");

    const retryBtn = $("retry-wrong-btn");
    const needRetry = r.details.filter((d) => d.status !== "correct");
    retryBtn.disabled = needRetry.length === 0;
    retryBtn.textContent =
      needRetry.length > 0
        ? `गलत / छोड़े (${needRetry.length}) प्रश्नों का री-टेस्ट लें`
        : "सभी प्रश्न सही रहे! 🎉";

    renderReviewList();
  }

  function renderReviewList() {
    if (!lastResult) return;
    document.querySelectorAll("#review-filters .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === reviewFilter);
    });

    const filtered = lastResult.details.filter((d) => {
      if (reviewFilter === "all") return true;
      if (reviewFilter === "bookmarked") return appState.bookmarks.includes(d.item.id);
      return d.status === reviewFilter;
    });

    const container = $("review-list");
    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">इस श्रेणी में कोई प्रश्न नहीं है।</div>';
      return;
    }

    container.innerHTML = filtered
      .map((d) => {
        const q = d.item;
        const statusText = d.status === "correct" ? "सही" : d.status === "wrong" ? "गलत" : "छोड़ा गया";
        const isBm = appState.bookmarks.includes(q.id);
        const correctLetter = OPT_LETTERS[d.displayCorrectIndex];

        const optsHtml = d.optsOrder
          .map((origIdx, dispIdx) => {
            const cls = ["rev-opt"];
            if (dispIdx === d.displayCorrectIndex) cls.push("is-correct");
            else if (dispIdx === d.selectedDisplayIndex && d.status === "wrong") cls.push("is-user-wrong");
            return `<div class="${cls.join(" ")}"><strong>(${OPT_LETTERS[dispIdx]})</strong> ${q.optsHtml[origIdx]}</div>`;
          })
          .join("");

        return `
          <article class="review-card status-${d.status}">
            <div class="review-card-top">
              <div>
                <strong>प्रश्न ${d.index}</strong> · <span class="muted-text">${q.chapterTitle}</span> · <span class="q-time-badge">⏳ ${d.timeSpentSec}s</span>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button class="chip-action review-discuss-btn" data-qid="${q.id}" type="button">
                  💬 चर्चा करें
                </button>
                <button class="chip-action toggle-rev-bm ${isBm ? "active-bm" : ""}" data-qid="${q.id}" type="button">
                  ${isBm ? "★ बुकमार्क" : "☆ बुकमार्क"}
                </button>
                <span class="status-tag ${d.status}">${statusText}</span>
              </div>
            </div>
            <div>${q.qHtml}</div>
            ${q.svg || ""}
            <div class="review-opts">${optsHtml}</div>
            <div class="rev-sol-box">
              <div><strong>सही उत्तर :</strong> (${correctLetter}) ${q.optsHtml[q.correctIndex]}</div>
              <div style="margin-top:4px;"><strong>स्पष्टीकरण :</strong> ${q.solHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".toggle-rev-bm").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleBookmark(btn.dataset.qid);
        renderReviewList();
      });
    });
    container.querySelectorAll(".review-discuss-btn").forEach((btn) => {
      btn.addEventListener("click", () => openQuestionInStudentChat(mcqById.get(btn.dataset.qid)));
    });
  }

  function toggleBookmark(qid) {
    if (appState.bookmarks.includes(qid)) {
      appState.bookmarks = appState.bookmarks.filter((id) => id !== qid);
      showToast("बुकमार्क हटाया गया");
    } else {
      appState.bookmarks.push(qid);
      showToast("प्रश्न बुकमार्क किया गया");
    }
    saveState();
    updateNavCounts();
  }

  // ---------- Section B (List + Flashcard Mode) ----------
  function syncSecBPartOptions() {
    const subMeta = getActiveSubjectMeta();
    const sel = $("secb-part-filter");
    const prev = sel.value;
    const unitLabel = ["eco", "ba"].includes(subMeta.id) ? "सभी खंड" : "सभी भाग";
    const validVals = ["all", ...subMeta.parts.map((p) => String(p.part))];
    sel.innerHTML =
      `<option value="all">${unitLabel} (${subMeta.totalSecB} प्रश्न)</option>` +
      subMeta.parts
        .map((p) => `<option value="${p.part}">${p.name} (${p.secBCount} प्रश्न)</option>`)
        .join("");
    sel.value = validVals.includes(prev) ? prev : "all";
  }

  function populateSecBChapters() {
    const subId = getActiveSubjectId();
    const partVal = $("secb-part-filter").value;
    const chapSel = $("secb-chap-filter");
    const prev = chapSel.value;
    const chaps = getSubjectChapters(subId).filter((c) => partVal === "all" || String(c.part) === partVal);
    chapSel.innerHTML =
      `<option value="all">सभी अध्याय (${chaps.length})</option>` +
      chaps.map((c) => `<option value="${c.id}">${c.partLabel} · ${c.title} (${c.secBCount})</option>`).join("");
    if (chaps.some((c) => c.id === prev)) chapSel.value = prev;
  }

  function getFilteredSecB() {
    const subId = getActiveSubjectId();
    const partVal = $("secb-part-filter").value;
    const chapVal = $("secb-chap-filter").value;
    const statusVal = $("secb-status-filter").value;
    const query = $("secb-search").value.trim().toLowerCase();

    return getSubjectOneLiners(subId).filter((item) => {
      if (partVal !== "all" && String(item.part) !== partVal) return false;
      if (chapVal !== "all" && item.chapterId !== chapVal) return false;
      const isMastered = appState.secBMastered.includes(item.id);
      if (statusVal === "mastered" && !isMastered) return false;
      if (statusVal === "unmastered" && isMastered) return false;
      if (query) {
        const hay = `${item.qPlain} ${item.ansPlain} ${item.chapterTitle}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }

  function renderSecB() {
    renderSubjectBar();
    const subMeta = getActiveSubjectMeta();
    const subSecB = getSubjectOneLiners(subMeta.id);
    const subMasteredCount = subSecB.filter((x) => appState.secBMastered.includes(x.id)).length;
    $("secb-heading-title").textContent = `विभाग B : ${subMeta.name} — 1-वाक्य / संक्षिप्त उत्तर (${subMeta.totalSecB} प्रश्न)`;
    syncSecBPartOptions();
    populateSecBChapters();
    $("secb-mastery-chip").textContent = `तैयार : ${subMasteredCount} / ${subMeta.totalSecB}`;
    $("secb-mode-toggle").textContent = secBFlashMode ? "📋 सूची मोड" : "🎴 फ़्लैशकार्ड मोड";
    $("secb-bulk-actions").classList.toggle("hidden", secBFlashMode);

    let items = getFilteredSecB();
    if (secBShuffledIds && secBFlashMode) {
      const itemMap = new Map(items.map((x) => [x.id, x]));
      items = secBShuffledIds.map((id) => itemMap.get(id)).filter(Boolean);
    }

    const stage = $("secb-flashcard-stage");
    const listEl = $("secb-list");

    if (secBFlashMode) {
      listEl.classList.add("hidden");
      stage.classList.remove("hidden");
      if (items.length === 0) {
        stage.innerHTML = '<div class="panel empty-state">इस फ़िल्टर में कोई प्रश्न नहीं है।</div>';
        return;
      }
      if (secBFlashIdx >= items.length) secBFlashIdx = 0;
      const item = items[secBFlashIdx];
      const isMastered = appState.secBMastered.includes(item.id);

      stage.innerHTML = `
        <div class="flashcard-box">
          <div class="fc-top">
            <span class="q-chap-badge">${getPartLabel(item)} · ${item.chapterTitle} · प्रश्न ${item.no}</span>
            <span class="q-index-badge">कार्ड ${secBFlashIdx + 1} / ${items.length}</span>
          </div>
          <div class="fc-question">${item.qHtml}</div>
          ${item.svg || ""}
          <div class="secb-ans-box ${secBFlashShown ? "" : "hidden"}">
            <strong>उत्तर :</strong> ${item.ansHtml}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
            <button class="btn btn-primary" id="fc-reveal-btn" type="button">
              ${secBFlashShown ? "उत्तर छिपाएँ" : "उत्तर देखें"}
            </button>
            <button class="btn ${isMastered ? "btn-teal" : "btn-outline"}" id="fc-master-btn" type="button">
              ${isMastered ? "✓ तैयार है" : "तैयार चिह्नित करें"}
            </button>
            <button class="btn btn-ghost" id="fc-shuffle-btn" type="button">🔀 क्रम बदलें</button>
          </div>
          <div class="fc-controls">
            <button class="btn btn-outline" id="fc-prev-btn" type="button" ${secBFlashIdx === 0 ? "disabled" : ""}>← पिछला कार्ड</button>
            <button class="btn btn-outline" id="fc-next-btn" type="button" ${secBFlashIdx >= items.length - 1 ? "disabled" : ""}>अगला कार्ड →</button>
          </div>
        </div>
      `;

      $("fc-reveal-btn").addEventListener("click", () => {
        secBFlashShown = !secBFlashShown;
        renderSecB();
      });
      $("fc-master-btn").addEventListener("click", () => {
        toggleSecBMastered(item.id);
        renderSecB();
      });
      $("fc-shuffle-btn").addEventListener("click", () => {
        secBShuffledIds = shuffleArray(getFilteredSecB().map((x) => x.id));
        secBFlashIdx = 0;
        secBFlashShown = false;
        renderSecB();
      });
      $("fc-prev-btn").addEventListener("click", () => {
        if (secBFlashIdx > 0) {
          secBFlashIdx--;
          secBFlashShown = false;
          renderSecB();
        }
      });
      $("fc-next-btn").addEventListener("click", () => {
        if (secBFlashIdx < items.length - 1) {
          secBFlashIdx++;
          secBFlashShown = false;
          renderSecB();
        }
      });
      return;
    }

    stage.classList.add("hidden");
    listEl.classList.remove("hidden");
    if (items.length === 0) {
      listEl.innerHTML = '<div class="panel empty-state">खोज के अनुसार कोई 1-वाक्य प्रश्न नहीं मिला।</div>';
      return;
    }

    listEl.innerHTML = items
      .map((item) => {
        const isMastered = appState.secBMastered.includes(item.id);
        const isShown = secBRevealAllFlag || secBRevealed.has(item.id);
        return `
          <article class="secb-card ${isMastered ? "mastered" : ""}">
            <div class="secb-card-head">
              <span class="q-chap-badge">${getPartLabel(item)} · ${item.chapterTitle} · प्रश्न ${item.no}</span>
              ${isMastered ? '<span class="status-tag correct">तैयार ✓</span>' : ""}
            </div>
            <div class="q-stem" style="margin-bottom:6px;">${item.qHtml}</div>
            ${item.svg || ""}
            <div class="secb-ans-box ${isShown ? "" : "hidden"}">
              <strong>उत्तर :</strong> ${item.ansHtml}
            </div>
            <div class="secb-card-actions">
              <button class="btn btn-outline btn-sm secb-toggle-ans" data-id="${item.id}" type="button">
                ${isShown ? "उत्तर छिपाएँ" : "उत्तर देखें"}
              </button>
              <button class="btn ${isMastered ? "btn-teal" : "btn-ghost"} btn-sm secb-toggle-master" data-id="${item.id}" type="button">
                ${isMastered ? "✓ तैयार है" : "तैयार चिह्नित करें"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll(".secb-toggle-ans").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (secBRevealed.has(id)) secBRevealed.delete(id);
        else secBRevealed.add(id);
        secBRevealAllFlag = false;
        renderSecB();
      });
    });

    listEl.querySelectorAll(".secb-toggle-master").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleSecBMastered(btn.dataset.id);
        renderSecB();
      });
    });
  }

  function toggleSecBMastered(id) {
    if (appState.secBMastered.includes(id)) {
      appState.secBMastered = appState.secBMastered.filter((x) => x !== id);
    } else {
      appState.secBMastered.push(id);
      appState.xp = (appState.xp || 0) + 5;
    }
    saveState();
    updateNavCounts();
  }

  // ---------- Formula Cheat Sheet ----------
  function renderFormulas() {
    renderSubjectBar();
    const subMeta = getActiveSubjectMeta();
    const subCopy = SUBJECT_COPY[subMeta.id] || SUBJECT_COPY.stat;
    const p1 = subMeta.parts[0];
    const p2 = subMeta.parts[1];
    $("formula-heading-title").textContent = `${subMeta.name} · मुख्य सूत्र एवं नियम संग्रह`;
    $("formula-heading-sub").textContent = subCopy.formulaSub;

    document.querySelectorAll("#formula-part-tabs .pill").forEach((p) => {
      if (p.dataset.fpart === "1") p.textContent = p1.name;
      if (p.dataset.fpart === "2") p.textContent = p2.name;
      p.classList.toggle("active", p.dataset.fpart === formulaPartFilter);
    });
    const list = (FORMULAS_BY_SUBJECT[subMeta.id] || []).filter(
      (f) => formulaPartFilter === "all" || String(f.part) === formulaPartFilter
    );
    $("formula-grid").innerHTML = list
      .map(
        (block) => `
      <article class="formula-card">
        <h3>${block.title}</h3>
        <ul class="formula-list">
          ${block.items.map((li) => `<li>${li}</li>`).join("")}
        </ul>
      </article>
    `
      )
      .join("");
  }

  // ---------- Saved Bank ----------
  function renderBank() {
    $("bank-wrong-count").textContent = String(appState.wrongIds.length);
    $("bank-bm-count").textContent = String(appState.bookmarks.length);

    document.querySelectorAll("[data-bank-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bankTab === bankTab);
    });

    const ids = bankTab === "wrong" ? appState.wrongIds : appState.bookmarks;
    const questions = ids.map((id) => mcqById.get(id)).filter(Boolean);

    $("bank-start-quiz-btn").disabled = questions.length === 0;

    const container = $("bank-list");
    if (questions.length === 0) {
      container.innerHTML =
        bankTab === "wrong"
          ? '<div class="empty-state">अभी तक कोई गलत प्रश्न दर्ज नहीं है। बहुत बढ़िया!</div>'
          : '<div class="empty-state">अभी कोई प्रश्न बुकमार्क नहीं किया गया है। टेस्ट के दौरान ☆ बुकमार्क दबाएँ।</div>';
      return;
    }

    container.innerHTML = questions
      .map(
        (q) => `
        <article class="review-card">
          <div class="review-card-top">
            <span class="q-chap-badge">${subjectById.get(q.subject)?.name || ""} · ${getPartLabel(q)} · ${q.chapterTitle} · प्रश्न ${q.no}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm bank-discuss-btn" data-id="${q.id}" type="button">
                💬 चर्चा करें
              </button>
              <button class="btn btn-ghost btn-sm bank-remove-btn" data-id="${q.id}" type="button">
                सूची से हटाएँ
              </button>
            </div>
          </div>
          <div>${q.qHtml}</div>
          ${q.svg || ""}
          <div class="rev-sol-box" style="margin-top:10px;">
            <div><strong>सही उत्तर :</strong> ${q.ansHtml}</div>
            <div style="margin-top:4px;"><strong>स्पष्टीकरण :</strong> ${q.solHtml}</div>
          </div>
        </article>
      `
      )
      .join("");

    container.querySelectorAll(".bank-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (bankTab === "wrong") appState.wrongIds = appState.wrongIds.filter((x) => x !== id);
        else appState.bookmarks = appState.bookmarks.filter((x) => x !== id);
        saveState();
        updateNavCounts();
        renderBank();
      });
    });
    container.querySelectorAll(".bank-discuss-btn").forEach((btn) => {
      btn.addEventListener("click", () => openQuestionInStudentChat(mcqById.get(btn.dataset.id)));
    });
  }

  // ---------- Analytics & Trend SVG ----------
  function renderTrendChart() {
    const wrap = $("analytics-trend-chart");
    const recent = appState.history.slice(0, 12).reverse();
    if (recent.length < 2) {
      wrap.innerHTML =
        '<div class="empty-state" style="padding:20px;">ग्राफ़ देखने के लिए कम से कम 2 टेस्ट पूरे करें।</div>';
      return;
    }
    const W = 680;
    const H = 190;
    const padL = 40;
    const padR = 20;
    const padT = 18;
    const padB = 30;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const pts = recent.map((h, i) => {
      const x = padL + (i / (recent.length - 1)) * innerW;
      const y = padT + innerH - (h.pct / 100) * innerH;
      return { x, y, pct: h.pct, label: `#${i + 1}` };
    });

    const polyPoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPoints = `${padL},${padT + innerH} ${polyPoints} ${pts[pts.length - 1].x.toFixed(1)},${padT + innerH}`;

    const gridLines = [0, 25, 50, 75, 100]
      .map((val) => {
        const y = padT + innerH - (val / 100) * innerH;
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3"/>
                <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${val}%</text>`;
      })
      .join("");

    const dots = pts
      .map(
        (p) => `
      <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2"/>
      <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">${p.pct}%</text>
      <text x="${p.x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${p.label}</text>
    `
      )
      .join("");

    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:740px;height:auto;display:block;" role="img" aria-label="स्कोर रुझान चार्ट">
        ${gridLines}
        <polygon points="${areaPoints}" fill="var(--primary-soft)" opacity="0.65"/>
        <polyline points="${polyPoints}" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linejoin="round"/>
        ${dots}
      </svg>
    `;
  }

  function renderAnalytics() {
    renderSubjectBar();
    const sum = getComputedStudySummary();

    $("analytics-summary").innerHTML = `
      <div class="analytics-card">
        <strong>🔥 ${sum.streak} दिन</strong>
        <span>डेली लॉगिन स्ट्रीक (सर्वश्रेष्ठ ${sum.bestStreak} · कुल ${sum.totalLoginDays} दिन)</span>
      </div>
      <div class="analytics-card">
        <strong>${sum.totalQuizCount}</strong>
        <span>दिए गए क्विज़ / टेस्ट (अभ्यास ${sum.practiceCount} · परीक्षा ${sum.examCount})</span>
      </div>
      <div class="analytics-card">
        <strong>⏱️ ${formatReadableTime(sum.totalTimeSec)}</strong>
        <span>कुल क्विज़ व टेस्ट समय (औसत ${formatReadableTime(sum.avgTimeSec)}/टेस्ट)</span>
      </div>
      <div class="analytics-card">
        <strong>${sum.avgPct}%</strong>
        <span>औसत स्कोर (लक्ष्य ${appState.profile.targetPct}% · सर्वश्रेष्ठ ${sum.bestPct}%)</span>
      </div>
      <div class="analytics-card">
        <strong>${appState.xp} XP</strong>
        <span>${getRankTitle(appState.xp)} · ${appState.masteredMcqIds.length}/${DATA.meta.totalMcqs} MCQ</span>
      </div>
    `;

    const subGrid = $("analytics-subjects-grid");
    if (subGrid) {
      const masteredSet = new Set(appState.masteredMcqIds);
      const activeSubId = getActiveSubjectId();
      subGrid.innerHTML = (DATA.meta.subjects || [])
        .map((s) => {
          const sMcqs = getSubjectMcqs(s.id);
          const sDone = sMcqs.filter((q) => masteredSet.has(q.id)).length;
          const pct = s.totalMcqs > 0 ? Math.round((sDone / s.totalMcqs) * 100) : 0;
          const lbl = SUBJECT_LABELS[s.id] || s.name;
          return `
            <button class="subject-ready-card ${s.id === activeSubId ? "active" : ""}" data-switch-sub="${escapeHtml(s.id)}" type="button">
              <div class="subject-ready-head">
                <span>${escapeHtml(lbl)}</span>
                <span class="subject-ready-pct">${pct}%</span>
              </div>
              <div class="subject-ready-meta">${sDone}/${s.totalMcqs} MCQ · ${s.totalSecB} (B) · ${s.chapterCount} सेट</div>
              <div class="subject-ready-bar"><div class="subject-ready-fill" style="width:${pct}%"></div></div>
            </button>
          `;
        })
        .join("");
      subGrid.querySelectorAll("[data-switch-sub]").forEach((cardBtn) => {
        cardBtn.addEventListener("click", () => {
          const next = normalizeSubjectId(cardBtn.dataset.switchSub);
          if (appState.activeSubject !== next) {
            appState.activeSubject = next;
            saveState();
          }
          renderAnalytics();
        });
      });
    }

    renderTrendChart();

    const subMeta = getActiveSubjectMeta();
    $("analytics-chap-title").textContent = `${subMeta.name} — अध्यायवार दक्षता (${subMeta.chapterCount} अध्याय)`;
    $("analytics-chapters").innerHTML = getSubjectChapters(subMeta.id)
      .map((ch) => {
        const st = appState.chapterStats[ch.id];
        const acc = st && st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
        const best = st ? st.bestPct : 0;
        return `
          <div class="an-ch-card">
            <div style="font-weight:700;font-size:0.9rem;">${ch.partLabel} · ${ch.title}</div>
            <div class="muted-text" style="font-size:0.78rem;">
              प्रयास : ${st ? st.attempts : 0} · सर्वश्रेष्ठ : ${best}% · सटीकता : ${acc}%
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${best}%"></div></div>
            <button class="btn btn-outline btn-sm an-practice-btn" data-ch="${ch.id}" type="button">
              अभ्यास शुरू करें
            </button>
          </div>
        `;
      })
      .join("");

    $("analytics-chapters").querySelectorAll(".an-practice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = chapById.get(btn.dataset.ch);
        const qs = DATA.mcqs.filter((q) => q.chapterId === ch.id);
        startQuiz({
          title: `${ch.partLabel} · ${ch.title}`,
          mode: "practice",
          questions: qs,
          durationSec: 0,
          negativeMark: 0,
          shuffleOptions: false,
        });
      });
    });

    const histEl = $("analytics-history");
    if (appState.history.length === 0) {
      histEl.innerHTML = '<div class="empty-state">अभी कोई टेस्ट इतिहास नहीं है। पहला टेस्ट शुरू करें!</div>';
      return;
    }

    histEl.innerHTML = `
      <div class="history-table-wrap">
        <table class="history-table">
          <thead>
            <tr>
              <th>दिनांक / समय</th>
              <th>टेस्ट का नाम</th>
              <th>मोड</th>
              <th>स्कोर</th>
              <th>प्रतिशत</th>
              <th>समय</th>
            </tr>
          </thead>
          <tbody>
            ${appState.history
              .map(
                (h) => `
              <tr>
                <td>${h.date}</td>
                <td><strong>${h.title}</strong></td>
                <td>${h.mode === "practice" ? "अभ्यास" : "परीक्षा"}</td>
                <td>${h.score} / ${h.total}</td>
                <td><strong>${h.pct}%</strong></td>
                <td>${formatReadableTime(h.elapsedSec)}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // ---------- Safe Calculator Evaluator (No eval) ----------
  function evaluateArithmetic(expr) {
    const tokens = expr.match(/\d+(?:\.\d+)?|[+\-*/]/g);
    if (!tokens || tokens.join("") !== expr) throw new Error("Invalid");
    const vals = [];
    const ops = [];
    const prec = { "+": 1, "-": 1, "*": 2, "/": 2 };
    const applyOp = () => {
      const op = ops.pop();
      const b = vals.pop();
      const a = vals.pop();
      if (a === undefined || b === undefined) throw new Error("Syntax");
      if (op === "+") vals.push(a + b);
      else if (op === "-") vals.push(a - b);
      else if (op === "*") vals.push(a * b);
      else if (op === "/") {
        if (b === 0) throw new Error("DivZero");
        vals.push(a / b);
      }
    };
    tokens.forEach((tok) => {
      if (/^\d/.test(tok)) {
        vals.push(parseFloat(tok));
      } else {
        while (ops.length && prec[ops[ops.length - 1]] >= prec[tok]) applyOp();
        ops.push(tok);
      }
    });
    while (ops.length) applyOp();
    if (vals.length !== 1 || !Number.isFinite(vals[0])) throw new Error("Bad");
    return Math.round(vals[0] * 1e8) / 1e8;
  }

  function handleCalcKey(k) {
    const disp = $("calc-display");
    if (k === "C") {
      calcExpr = "";
      disp.value = "0";
      return;
    }
    if (k === "BACK") {
      calcExpr = calcExpr.slice(0, -1);
      disp.value = calcExpr || "0";
      return;
    }
    if (k === "SQRT") {
      try {
        const val = calcExpr ? evaluateArithmetic(calcExpr) : 0;
        if (val < 0) throw new Error("Neg");
        const r = Math.round(Math.sqrt(val) * 1e6) / 1e6;
        calcExpr = String(r);
        disp.value = calcExpr;
      } catch {
        calcExpr = "";
        disp.value = "त्रुटि";
      }
      return;
    }
    if (k === "SQ") {
      try {
        const val = calcExpr ? evaluateArithmetic(calcExpr) : 0;
        const r = Math.round(val * val * 1e6) / 1e6;
        calcExpr = String(r);
        disp.value = calcExpr;
      } catch {
        calcExpr = "";
        disp.value = "त्रुटि";
      }
      return;
    }
    if (k === "=") {
      if (!calcExpr) return;
      try {
        const r = evaluateArithmetic(calcExpr);
        calcExpr = String(r);
        disp.value = calcExpr;
      } catch {
        calcExpr = "";
        disp.value = "त्रुटि";
      }
      return;
    }
    if ("+-*/".includes(k) && (!calcExpr || "+-*/".includes(calcExpr.slice(-1)))) {
      if (calcExpr) calcExpr = calcExpr.slice(0, -1) + k;
    } else {
      calcExpr += k;
    }
    disp.value = calcExpr || "0";
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    $("brand-home-btn").addEventListener("click", () => switchView("home"));
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("theme-toggle-btn").addEventListener("click", () => {
      appState.theme = appState.theme === "dark" ? "light" : "dark";
      applyPreferences();
      saveState();
    });

    $("sound-toggle-btn").addEventListener("click", () => {
      appState.soundOn = !appState.soundOn;
      applyPreferences();
      saveState();
      showToast(appState.soundOn ? "ध्वनि प्रभाव चालू" : "ध्वनि प्रभाव बंद");
    });

    $("font-inc-btn").addEventListener("click", () => {
      appState.fontScale = Math.min(1.25, Math.round((appState.fontScale + 0.05) * 100) / 100);
      applyPreferences();
      saveState();
    });

    $("font-dec-btn").addEventListener("click", () => {
      appState.fontScale = Math.max(0.85, Math.round((appState.fontScale - 0.05) * 100) / 100);
      applyPreferences();
      saveState();
    });

    // Resume Banner
    $("continue-resume-btn").addEventListener("click", () => {
      const saved = loadSavedSession();
      if (saved) startQuiz({}, saved);
    });
    $("discard-resume-btn").addEventListener("click", () => {
      localStorage.removeItem(getUserSessionKey());
      renderResumeBanner();
      showToast("अधूरा टेस्ट हटाया गया");
    });

    // Profile Modal (Upgraded Stats + Settings) & Topbar Chip -> Profile Section
    const openProfileBtnHandler = () => openProfileModal();
    $("edit-profile-btn").addEventListener("click", openProfileBtnHandler);
    if ($("topbar-streak-pill")) {
      $("topbar-streak-pill").addEventListener("click", () => {
        closeMoreMenu();
        openProfileBtnHandler();
      });
    }
    if ($("topbar-user-chip")) {
      const goIgProfile = () => {
        closeMoreMenu();
        switchView("profile");
      };
      $("topbar-user-chip").addEventListener("click", goIgProfile);
      $("topbar-user-chip").addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goIgProfile();
        }
      });
    }
    if ($("profile-close-x-btn")) $("profile-close-x-btn").addEventListener("click", () => $("profile-modal").classList.add("hidden"));
    $("profile-cancel-btn").addEventListener("click", () => $("profile-modal").classList.add("hidden"));
    $("profile-modal").addEventListener("click", (e) => {
      if (e.target === $("profile-modal")) $("profile-modal").classList.add("hidden");
    });
    $("profile-save-btn").addEventListener("click", () => {
      appState.profile.name = $("inp-student-name").value.trim().slice(0, 80);
      const t = parseInt($("inp-target-pct").value, 10);
      appState.profile.targetPct = Number.isFinite(t) ? Math.min(100, Math.max(40, t)) : 90;
      if ($("inp-fav-subject")) appState.profile.favSubject = $("inp-fav-subject").value || "stat";
      if ($("inp-student-bio")) appState.profile.bio = $("inp-student-bio").value.trim().slice(0, 120);
      saveState(true);
      syncMyLeaderboardToCloud();
      $("profile-modal").classList.add("hidden");
      renderTopbarUser(window.CLOUD_AUTH ? window.CLOUD_AUTH.getCurrentUser() : null);
      updateNavCounts();
      if (currentView === "analytics") renderAnalytics();
      else if (currentView === "scoreboard") renderScoreboardView();
      else if (currentView === "profile") renderProfileView();
      else renderHome();
      showToast("छात्र प्रोफ़ाइल अपडेट हो गई!");
    });

    // Subject switcher
    document.querySelectorAll(".subject-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSub = btn.dataset.subject;
        if (!subjectById.has(nextSub) || appState.activeSubject === nextSub) return;
        appState.activeSubject = nextSub;
        saveState();
        renderSubjectBar();
        secBFlashIdx = 0;
        secBFlashShown = false;
        secBShuffledIds = null;
        secBRevealed.clear();
        secBRevealAllFlag = false;
        formulaPartFilter = "all";
        if (currentView === "home") renderHome();
        else if (currentView === "secb") renderSecB();
        else if (currentView === "formulas") renderFormulas();
        else if (currentView === "analytics") renderAnalytics();
        else if (currentView === "profile") renderProfileView();
        else renderSubjectBar();
      });
    });

    // Custom Builder
    const setChapters = (predicate) => {
      document.querySelectorAll(".builder-ch-cb").forEach((cb) => {
        const part = parseInt(cb.closest(".ch-check-card").dataset.part, 10);
        cb.checked = predicate(part);
        cb.closest(".ch-check-card").classList.toggle("checked", cb.checked);
      });
      updateBuilderAvailability();
    };
    $("sel-all-ch").addEventListener("click", () => {
      $("cfg-only-unmastered").checked = false;
      setChapters(() => true);
    });
    $("sel-p1-ch").addEventListener("click", () => setChapters((p) => p === 1));
    $("sel-p2-ch").addEventListener("click", () => setChapters((p) => p === 2));
    if ($("sel-p3-ch")) $("sel-p3-ch").addEventListener("click", () => setChapters((p) => p === 3));
    $("sel-unmastered-ch").addEventListener("click", () => {
      $("cfg-only-unmastered").checked = true;
      setChapters(() => true);
    });
    $("sel-none-ch").addEventListener("click", () => setChapters(() => false));
    $("cfg-only-unmastered").addEventListener("change", updateBuilderAvailability);
    $("start-custom-btn").addEventListener("click", startCustomQuiz);

    // Active Quiz Controls
    $("prev-q-btn").addEventListener("click", () => {
      if (activeSession && activeSession.currentIndex > 0) {
        activeSession.currentIndex -= 1;
        saveActiveSession();
        renderQuizState();
      }
    });

    $("next-q-btn").addEventListener("click", () => {
      if (!activeSession) return;
      if (activeSession.currentIndex < activeSession.entries.length - 1) {
        activeSession.currentIndex += 1;
        saveActiveSession();
        renderQuizState();
      } else {
        promptFinishQuiz();
      }
    });

    $("clear-resp-btn").addEventListener("click", () => {
      if (!activeSession) return;
      const entry = activeSession.entries[activeSession.currentIndex];
      if (activeSession.mode === "practice" && entry.revealed) return;
      entry.selectedDisplayIndex = null;
      saveActiveSession();
      renderQuizState();
    });

    $("q-mark-btn").addEventListener("click", () => {
      if (!activeSession) return;
      const entry = activeSession.entries[activeSession.currentIndex];
      entry.markedForReview = !entry.markedForReview;
      saveActiveSession();
      renderQuizState();
    });

    $("q-bookmark-btn").addEventListener("click", () => {
      if (!activeSession) return;
      toggleBookmark(activeSession.entries[activeSession.currentIndex].item.id);
      renderQuizState();
    });

    $("pause-quiz-btn").addEventListener("click", () => {
      if (!activeSession) return;
      activeSession.isPaused = true;
      $("pause-overlay").classList.remove("hidden");
    });

    $("resume-pause-btn").addEventListener("click", () => {
      if (!activeSession) return;
      activeSession.isPaused = false;
      $("pause-overlay").classList.add("hidden");
    });

    $("toggle-calc-btn").addEventListener("click", () => {
      $("calc-drawer").classList.toggle("hidden");
    });
    $("close-calc-btn").addEventListener("click", () => {
      $("calc-drawer").classList.add("hidden");
    });

    document.querySelectorAll(".calc-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".calc-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const isCalc = tab.dataset.ctab === "calc";
        $("calc-panel").classList.toggle("hidden", !isCalc);
        $("notes-panel").classList.toggle("hidden", isCalc);
      });
    });

    $("calc-keys").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => handleCalcKey(btn.dataset.k));
    });

    $("scratchpad-text").addEventListener("input", () => {
      appState.scratchpad = $("scratchpad-text").value;
      saveState();
    });

    $("clear-scratchpad-btn").addEventListener("click", () => {
      $("scratchpad-text").value = "";
      appState.scratchpad = "";
      saveState();
    });

    $("quiz-finish-btn").addEventListener("click", promptFinishQuiz);
    $("sidebar-submit-btn").addEventListener("click", promptFinishQuiz);
    if ($("instant-sol-discuss-btn")) {
      $("instant-sol-discuss-btn").addEventListener("click", () => {
        if (!activeSession) return;
        const entry = activeSession.entries[activeSession.currentIndex];
        if (entry && entry.item) openQuestionInStudentChat(entry.item);
      });
    }

    $("toggle-palette-btn").addEventListener("click", () => $("quiz-sidebar").classList.add("open"));
    $("close-palette-btn").addEventListener("click", () => $("quiz-sidebar").classList.remove("open"));

    // Results actions
    $("retry-wrong-btn").addEventListener("click", () => {
      if (!lastResult) return;
      const retryItems = lastResult.details
        .filter((d) => d.status !== "correct")
        .map((d) => d.item);
      if (retryItems.length === 0) return;
      startQuiz({
        title: `सुधार री-टेस्ट (${retryItems.length} प्रश्न)`,
        mode: "practice",
        questions: shuffleArray(retryItems),
        durationSec: 0,
        negativeMark: 0,
        shuffleOptions: false,
      });
    });

    $("retake-same-btn").addEventListener("click", () => {
      if (!lastResult) return;
      startQuiz({
        title: lastResult.title,
        mode: lastResult.mode,
        questions: shuffleArray(lastResult.rawQuestions),
        durationSec: lastResult.mode === "exam" ? lastResult.rawQuestions.length * 60 : 0,
        negativeMark: lastResult.negativeMark,
        shuffleOptions: false,
      });
    });

    $("result-print-btn").addEventListener("click", () => window.print());
    $("result-home-btn").addEventListener("click", () => switchView("home", true));

    document.querySelectorAll("#review-filters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        reviewFilter = pill.dataset.filter;
        renderReviewList();
      });
    });

    // Section B Filters & Flashcard toggle
    $("secb-mode-toggle").addEventListener("click", () => {
      secBFlashMode = !secBFlashMode;
      secBFlashIdx = 0;
      secBFlashShown = false;
      secBShuffledIds = null;
      renderSecB();
    });
    $("secb-part-filter").addEventListener("change", () => {
      secBFlashIdx = 0;
      secBFlashShown = false;
      secBShuffledIds = null;
      populateSecBChapters();
      renderSecB();
    });
    $("secb-chap-filter").addEventListener("change", () => {
      secBFlashIdx = 0;
      secBFlashShown = false;
      secBShuffledIds = null;
      renderSecB();
    });
    $("secb-status-filter").addEventListener("change", () => {
      secBFlashIdx = 0;
      secBFlashShown = false;
      renderSecB();
    });
    $("secb-search").addEventListener("input", () => {
      secBFlashIdx = 0;
      secBFlashShown = false;
      renderSecB();
    });
    $("secb-reveal-all").addEventListener("click", () => {
      secBRevealAllFlag = true;
      renderSecB();
    });
    $("secb-hide-all").addEventListener("click", () => {
      secBRevealAllFlag = false;
      secBRevealed.clear();
      renderSecB();
    });

    // Formula Tabs
    document.querySelectorAll("#formula-part-tabs .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        formulaPartFilter = pill.dataset.fpart;
        renderFormulas();
      });
    });

    // Bank Tabs
    document.querySelectorAll("[data-bank-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bankTab = btn.dataset.bankTab;
        renderBank();
      });
    });

    $("bank-start-quiz-btn").addEventListener("click", () => {
      const ids = bankTab === "wrong" ? appState.wrongIds : appState.bookmarks;
      const qs = ids.map((id) => mcqById.get(id)).filter(Boolean);
      if (qs.length === 0) return;
      startQuiz({
        title: bankTab === "wrong" ? `गलत प्रश्नों का अभ्यास (${qs.length})` : `बुकमार्क अभ्यास (${qs.length})`,
        mode: "practice",
        questions: shuffleArray(qs),
        durationSec: 0,
        negativeMark: 0,
        shuffleOptions: false,
      });
    });

    // Analytics Export / Import / Reset
    $("export-data-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "class12_stat_progress_backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("बैकअप फ़ाइल डाउनलोड हो गई!");
    });

    $("import-data-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.history)) {
            throw new Error("Invalid");
          }
          appState = normalizeStateObject(parsed);
          recordDailyLoginStreak();
          saveState(true);
          syncMyLeaderboardToCloud();
          applyPreferences();
          updateNavCounts();
          renderAnalytics();
          showToast("प्रगति बैकअप सफलतापूर्वक लोड हो गया!");
        } catch {
          showToast("अमान्य बैकअप फ़ाइल!");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    $("reset-all-data-btn").addEventListener("click", () => {
      openModal(
        "सारा प्रगति डेटा हटाएँ?",
        "इससे आपके सभी टेस्ट इतिहास, XP, बुकमार्क और तैयार किए गए प्रश्नों की सूची मिट जाएगी।",
        "हाँ, रीसेट करें",
        () => {
          const keepTheme = appState.theme;
          const keepScale = appState.fontScale;
          appState = { ...defaultState(), theme: keepTheme, fontScale: keepScale };
          recordDailyLoginStreak();
          localStorage.removeItem(getUserSessionKey());
          saveState(true);
          syncMyLeaderboardToCloud();
          applyPreferences();
          updateNavCounts();
          renderAnalytics();
          showToast("सारा डेटा रीसेट कर दिया गया।");
        }
      );
    });

    // Modal wiring
    $("modal-cancel-btn").addEventListener("click", closeModal);
    $("modal-confirm-btn").addEventListener("click", () => {
      const fn = pendingModalConfirm;
      closeModal();
      if (typeof fn === "function") fn();
    });
    $("confirm-modal").addEventListener("click", (e) => {
      if (e.target === $("confirm-modal")) closeModal();
    });

    // Keyboard shortcuts in active quiz
    document.addEventListener("keydown", (e) => {
      if (currentView !== "quiz" || !activeSession || activeSession.isPaused) return;
      if (!$("confirm-modal").classList.contains("hidden")) return;
      const tag = (e.target && e.target.tagName) || "";
      if (["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;

      const key = e.key.toLowerCase();
      if (["1", "2", "3", "4"].includes(key)) {
        selectOption(parseInt(key, 10) - 1);
      } else if (["a", "b", "c", "d"].includes(key)) {
        selectOption(OPT_LETTERS.indexOf(key));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        $("next-q-btn").click();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        $("prev-q-btn").click();
      } else if (key === "m") {
        $("q-mark-btn").click();
      } else if (key === "b") {
        $("q-bookmark-btn").click();
      }
    });

    const scrollBtn = $("scroll-top-btn");
    if (scrollBtn) {
      const syncScrollBtn = () => {
        scrollBtn.classList.toggle("hidden", window.scrollY < 320);
      };
      window.addEventListener("scroll", syncScrollBtn, { passive: true });
      scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      syncScrollBtn();
    }

    initMoreMenu();
    initPwaSupport();
  }

  // ---------- Three-Dot App Menu Controller ----------
  function closeMoreMenu() {
    const drop = $("more-menu-dropdown");
    const btn = $("more-menu-btn");
    if (drop) drop.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function updateMoreMenuDot() {
    const dot = $("more-menu-dot");
    if (!dot) return;
    const bellDot = $("notice-bell-dot");
    const hasNotice = Boolean(bellDot && !bellDot.classList.contains("hidden"));
    dot.classList.toggle("hidden", !hasNotice && !deferredInstallPrompt);
  }

  function initMoreMenu() {
    const btn = $("more-menu-btn");
    const drop = $("more-menu-dropdown");
    const wrap = $("more-menu-wrap");
    if (!btn || !drop || !wrap) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = drop.classList.contains("hidden");
      drop.classList.toggle("hidden", !willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!drop.classList.contains("hidden") && !wrap.contains(e.target)) {
        closeMoreMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drop.classList.contains("hidden")) {
        closeMoreMenu();
      }
    });

    drop.querySelectorAll(".more-item").forEach((item) => {
      item.addEventListener("click", () => closeMoreMenu());
    });
  }

  // ---------- Progressive Web App (PWA) Support ----------
  const PWA_DISMISS_KEY = "c12_pwa_banner_dismissed_v1";
  let deferredInstallPrompt = null;
  let pwaInstalledSession = false;
  let consumedStartView = false;

  function isRunningStandalonePwa() {
    try {
      return (
        (typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true ||
        document.referrer.startsWith("android-app://")
      );
    } catch {
      return false;
    }
  }

  function getRequestedStartView() {
    try {
      const v = new URLSearchParams(window.location.search).get("view");
      const allowed = ["home", "secb", "formulas", "bank", "analytics", "chat", "scoreboard", "profile"];
      return allowed.includes(v) ? v : "home";
    } catch {
      return "home";
    }
  }

  function isPwaBannerDismissed() {
    try {
      const ts = Number(localStorage.getItem(PWA_DISMISS_KEY) || "0");
      return ts > 0 && Date.now() - ts < 7 * 86400000;
    } catch {
      return false;
    }
  }

  function syncPwaInstallUi() {
    const isFile = window.location.protocol === "file:";
    const installed = isRunningStandalonePwa() || pwaInstalledSession;
    const topBtn = $("pwa-install-btn");
    const banner = $("pwa-install-banner");
    const hideAll = installed || isFile;

    if (topBtn) {
      topBtn.classList.toggle("hidden", hideAll);
      topBtn.classList.toggle("ready", Boolean(deferredInstallPrompt));
    }
    if (banner) {
      const hideBanner = hideAll || (!deferredInstallPrompt && isPwaBannerDismissed());
      banner.classList.toggle("hidden", hideBanner);
    }
    updateMoreMenuDot();
  }

  function openPwaInstallModal() {
    const modal = $("pwa-install-modal");
    if (!modal) return;
    const ua = String(navigator.userAgent || "").toLowerCase();
    const plat = /iphone|ipad|ipod/.test(ua)
      ? "ios"
      : /android/.test(ua)
      ? "android"
      : "desktop";
    modal.querySelectorAll(".pwa-guide-card").forEach((c) => {
      c.classList.toggle("highlighted", c.dataset.platform === plat);
    });
    modal.classList.remove("hidden");
  }

  function closePwaInstallModal() {
    if ($("pwa-install-modal")) $("pwa-install-modal").classList.add("hidden");
  }

  async function triggerPwaInstall() {
    if (deferredInstallPrompt) {
      try {
        await deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        syncPwaInstallUi();
        if (choice && choice.outcome === "accepted") {
          showToast("🎉 ऐप इंस्टॉल हो रहा है!");
        }
        return;
      } catch {
        deferredInstallPrompt = null;
        syncPwaInstallUi();
      }
    }
    openPwaInstallModal();
  }

  function syncOnlineStatusBadge() {
    const pill = $("net-status-pill");
    if (!pill) return;
    const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
    pill.classList.toggle("hidden", !isOffline);
  }

  function registerAppServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const host = window.location.hostname;
    const canRegister =
      window.location.protocol === "https:" || host === "localhost" || host === "127.0.0.1";
    if (!canRegister) return;
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  function initPwaSupport() {
    registerAppServiceWorker();
    syncPwaInstallUi();
    syncOnlineStatusBadge();

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      syncPwaInstallUi();
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      pwaInstalledSession = true;
      try {
        localStorage.setItem(PWA_DISMISS_KEY, String(Date.now()));
      } catch {}
      syncPwaInstallUi();
      showToast("🎉 GSEB Commerce वेब ऐप इंस्टॉल हो गया!");
    });

    window.addEventListener("online", () => {
      syncOnlineStatusBadge();
      showToast("🌐 इंटरनेट पुनः जुड़ गया!");
    });
    window.addEventListener("offline", () => {
      syncOnlineStatusBadge();
      showToast("📡 ऑफ़लाइन मोड — सेव किए गए MCQ व सूत्र चलते रहेंगे");
    });

    if ($("pwa-install-btn")) {
      $("pwa-install-btn").addEventListener("click", triggerPwaInstall);
    }
    if ($("pwa-banner-install-btn")) {
      $("pwa-banner-install-btn").addEventListener("click", triggerPwaInstall);
    }
    if ($("pwa-banner-dismiss-btn")) {
      $("pwa-banner-dismiss-btn").addEventListener("click", () => {
        try {
          localStorage.setItem(PWA_DISMISS_KEY, String(Date.now()));
        } catch {}
        syncPwaInstallUi();
      });
    }
    if ($("pwa-modal-close-btn")) $("pwa-modal-close-btn").addEventListener("click", closePwaInstallModal);
    if ($("pwa-modal-ok-btn")) $("pwa-modal-ok-btn").addEventListener("click", closePwaInstallModal);
    if ($("pwa-install-modal")) {
      $("pwa-install-modal").addEventListener("click", (e) => {
        if (e.target === $("pwa-install-modal")) closePwaInstallModal();
      });
    }
  }

  // ---------- Auth Gate & Cloud Sync UI ----------
  let authMode = "login";

  function setAuthError(msg) {
    const box = $("auth-error");
    if (!msg) {
      box.textContent = "";
      box.classList.add("hidden");
    } else {
      box.textContent = msg;
      box.classList.remove("hidden");
    }
  }

  function setAuthMode(nextMode) {
    authMode = nextMode === "signup" ? "signup" : "login";
    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.authTab === authMode);
    });
    const isSignup = authMode === "signup";
    $("auth-name-group").classList.toggle("hidden", !isSignup);
    $("auth-extra-row").classList.toggle("hidden", isSignup);
    $("auth-password").setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
    $("auth-submit-btn").textContent = isSignup ? "नया खाता बनाएँ" : "लॉगिन करें";
    setAuthError("");
  }

  function setAuthBusy(busy) {
    $("auth-google-btn").disabled = busy;
    $("auth-submit-btn").disabled = busy;
    $("auth-submit-btn").textContent = busy
      ? "कृपया प्रतीक्षा करें..."
      : authMode === "signup"
      ? "नया खाता बनाएँ"
      : "लॉगिन करें";
  }

  function updateSyncUi(status, detail) {
    const badge = $("cloud-sync-badge");
    if (!badge) return;
    badge.classList.remove("sync-saved", "sync-err");
    if (status === "saved") {
      badge.textContent = "☁️ क्लाउड सेव";
      badge.classList.add("sync-saved");
    } else if (status === "saving") {
      badge.textContent = "🔄 सेव हो रहा...";
    } else if (status === "error") {
      badge.textContent = "⚠ सिंक त्रुटि";
      badge.classList.add("sync-err");
      if (detail) badge.title = detail;
    } else {
      badge.textContent = "☁️ सिंक";
    }
  }

  function renderTopbarUser(user) {
    const chip = $("topbar-user-chip");
    const logoutBtn = $("logout-btn");
    const adminBtn = $("nav-admin-btn");
    const bnavAvatar = $("bnav-profile-avatar");
    if (!user) {
      chip.classList.add("hidden");
      logoutBtn.classList.add("hidden");
      adminBtn.classList.add("hidden");
      if (bnavAvatar) bnavAvatar.textContent = "U";
      return;
    }
    const label = (appState.profile && appState.profile.name) || user.displayName || (user.email ? user.email.split("@")[0] : "छात्र");
    const isLeader = Boolean(currentUid && getFirstPlaceUid() === currentUid);
    $("topbar-user-name").textContent = isLeader ? `⭐ ${label}` : label;
    chip.title = user.email ? `${label} (${user.email})${isLeader ? " · ⭐ साप्ताहिक #1" : ""}` : label;
    const avatarEl = $("topbar-user-avatar");
    if (user.photoURL && /^https?:\/\//i.test(user.photoURL)) {
      const imgHtml = `<img src="${escapeHtml(user.photoURL)}" alt="" referrerpolicy="no-referrer" />`;
      avatarEl.innerHTML = imgHtml;
      if (bnavAvatar) bnavAvatar.innerHTML = imgHtml;
    } else {
      const initial = label.trim().charAt(0).toUpperCase() || "U";
      avatarEl.textContent = initial;
      if (bnavAvatar) bnavAvatar.textContent = initial;
    }
    chip.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
    adminBtn.classList.toggle("hidden", !(window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser(user)));
    if (currentView === "profile") renderProfileView();
  }

  function stateScoreWeight(st) {
    if (!st || typeof st !== "object") return 0;
    const h = Array.isArray(st.history) ? st.history.length : 0;
    const xp = Number(st.xp) || 0;
    const m = Array.isArray(st.masteredMcqIds) ? st.masteredMcqIds.length : 0;
    const sb = Array.isArray(st.secBMastered) ? st.secBMastered.length : 0;
    return h * 1000 + xp + m * 10 + sb * 5;
  }

  function pickPreferredUserState(localSt, cloudSt) {
    if (!cloudSt) return localSt;
    const chosen = stateScoreWeight(cloudSt) >= stateScoreWeight(localSt) ? cloudSt : localSt;
    const ls = (localSt && localSt.streak) || {};
    const cs = (cloudSt && cloudSt.streak) || {};
    const mergedDates = Array.from(new Set([...(ls.activeDates || []), ...(cs.activeDates || [])])).sort().slice(-14);
    const lDate = String(ls.lastDate || "");
    const cDate = String(cs.lastDate || "");
    const useLocalStreak = lDate > cDate;
    const lp = (localSt && localSt.profileStats) || {};
    const cp = (cloudSt && cloudSt.profileStats) || {};
    const curWeek = getIstWeekInfo().weekKey;
    const lWxp = localSt && localSt.weekKey === curWeek ? Math.max(0, Number(localSt.weeklyXp) || 0) : 0;
    const cWxp = cloudSt && cloudSt.weekKey === curWeek ? Math.max(0, Number(cloudSt.weeklyXp) || 0) : 0;

    return {
      ...chosen,
      weeklyXp: Math.max(lWxp, cWxp),
      weekKey: curWeek,
      theme: localSt.theme || chosen.theme || "light",
      fontScale: localSt.fontScale || chosen.fontScale || 1,
      soundOn: typeof localSt.soundOn === "boolean" ? localSt.soundOn : Boolean(chosen.soundOn),
      streak: {
        current: useLocalStreak ? (Number(ls.current) || 0) : Math.max(Number(cs.current) || 0, Number(ls.current) || 0),
        best: Math.max(Number(ls.best) || 0, Number(cs.best) || 0),
        lastDate: lDate >= cDate ? lDate : cDate,
        totalLoginDays: Math.max(Number(ls.totalLoginDays) || 0, Number(cs.totalLoginDays) || 0, mergedDates.length),
        activeDates: mergedDates,
      },
      profileStats: {
        totalQuizCount: Math.max(Number(lp.totalQuizCount) || 0, Number(cp.totalQuizCount) || 0),
        practiceCount: Math.max(Number(lp.practiceCount) || 0, Number(cp.practiceCount) || 0),
        examCount: Math.max(Number(lp.examCount) || 0, Number(cp.examCount) || 0),
        totalTimeSec: Math.max(Number(lp.totalTimeSec) || 0, Number(cp.totalTimeSec) || 0),
      },
    };
  }

  function showAuthGateScreen(mode, errMsg) {
    stopQuizTimer();
    activeSession = null;
    currentUid = null;
    $("app-shell").classList.add("hidden");
    $("calc-drawer").classList.add("hidden");
    $("pause-overlay").classList.add("hidden");
    $("profile-modal").classList.add("hidden");
    $("confirm-modal").classList.add("hidden");
    $("admin-detail-modal").classList.add("hidden");
    $("broadcast-popup-modal").classList.add("hidden");
    $("help-msg-modal").classList.add("hidden");
    $("notice-bar").classList.add("hidden");
    $("auth-gate").classList.remove("hidden");
    $("auth-loading-box").classList.add("hidden");
    allAnnouncements = [];
    activeAnnouncements = [];
    adminUsersCache = [];
    adminInboxCache = [];
    studentChatsCache = [];
    studentChatReplyTo = null;
    studentChatQuestionRef = "";
    studentChatUnread = 0;
    leaderboardCache = [];
    scoreboardConfigCache = null;
    stopScoreboardTicker();
    updateChatUnreadBadge();
    noticeBarDismissedFor = null;
    if (window.CLOUD_AUTH && typeof window.CLOUD_AUTH.stopPresenceHeartbeat === "function") {
      window.CLOUD_AUTH.stopPresenceHeartbeat();
    }
    if (window.CLOUD_AUTH && typeof window.CLOUD_AUTH.unsubscribeStudentChats === "function") {
      window.CLOUD_AUTH.unsubscribeStudentChats();
    }
    if (window.CLOUD_AUTH && typeof window.CLOUD_AUTH.unsubscribeLeaderboard === "function") {
      window.CLOUD_AUTH.unsubscribeLeaderboard();
    }
    if (window.CLOUD_AUTH && typeof window.CLOUD_AUTH.unsubscribeScoreboardConfig === "function") {
      window.CLOUD_AUTH.unsubscribeScoreboardConfig();
    }
    renderTopbarUser(null);

    const alertBox = $("auth-setup-alert");
    const formArea = $("auth-form-area");

    if (mode === "unconfigured") {
      formArea.classList.add("hidden");
      alertBox.innerHTML =
        '<strong>⚙️ Firebase सेटअप बाकी है:</strong> Google/Email लॉगिन व सेंट्रल डेटा सेव चालू करने के लिए <code>firebase-config.js</code> में अपना Firebase प्रोजेक्ट का <code>firebaseConfig</code> जोड़ें (या इसे चैट में पेस्ट करें)।';
      alertBox.classList.remove("hidden");
    } else if (mode === "file_origin") {
      formArea.classList.add("hidden");
      alertBox.innerHTML =
        '<strong>🌐 वेबसाइट लिंक से खोलें:</strong> सुरक्षा नियमों के कारण Google और Email लॉगिन सीधे <code>file://</code> फ़ाइल से नहीं चल सकते। कृपया अपनी Netlify वेबसाइट (या लोकल सर्वर <code>http://localhost</code>) से खोलें।';
      alertBox.classList.remove("hidden");
    } else {
      alertBox.classList.add("hidden");
      formArea.classList.remove("hidden");
      setAuthError(errMsg || "");
    }
  }

  async function handleAuthenticatedUser(user) {
    const uid = user.uid;
    currentUid = uid;
    activeSession = null;
    lastResult = null;
    secBRevealed.clear();
    secBFlashIdx = 0;
    secBFlashShown = false;
    secBShuffledIds = null;
    adminUsersCache = [];
    noticeBarDismissedFor = null;

    const localScoped = loadState(uid);
    if (!localScoped.profile.name) {
      localScoped.profile.name = user.displayName || (user.email ? user.email.split("@")[0] : "");
    }
    appState = localScoped;

    $("auth-gate").classList.add("hidden");
    $("app-shell").classList.remove("hidden");
    renderTopbarUser(user);
    applyPreferences();
    updateNavCounts();
    syncPwaInstallUi();
    const initialView = !consumedStartView ? getRequestedStartView() : "home";
    consumedStartView = true;
    switchView(initialView, true);

    if (window.CLOUD_AUTH) {
      const cloudRaw = await window.CLOUD_AUTH.loadCloudUserState(user);
      if (currentUid !== uid) return;
      if (cloudRaw) {
        const normalizedCloud = normalizeStateObject(cloudRaw);
        appState = pickPreferredUserState(localScoped, normalizedCloud);
        if (!appState.profile.name) {
          appState.profile.name = user.displayName || (user.email ? user.email.split("@")[0] : "");
        }
      }
      const streakRes = recordDailyLoginStreak();
      ensureCurrentWeekState();
      try {
        localStorage.setItem(getUserStorageKey(uid), JSON.stringify(appState));
      } catch {}
      renderTopbarUser(user);
      applyPreferences();
      updateNavCounts();
      if (currentView === "home") renderHome();
      else if (currentView === "analytics") renderAnalytics();
      else if (currentView === "bank") renderBank();
      else if (currentView === "secb") renderSecB();
      else if (currentView === "chat") renderStudentChatView();
      else if (currentView === "scoreboard") renderScoreboardView();

      if (streakRes.advanced && streakRes.current >= 2) {
        showToast(`🔥 ${streakRes.current} दिन की लगातार लॉगिन स्ट्रीक! (+${streakRes.bonusXp} XP)`);
      }

      await window.CLOUD_AUTH.saveCloudUserState(user, appState, getRankTitle(appState.xp), true);
      if (currentUid !== uid) return;
      syncMyLeaderboardToCloud();
      startScoreboardTicker();
      if (typeof window.CLOUD_AUTH.startPresenceHeartbeat === "function") {
        window.CLOUD_AUTH.startPresenceHeartbeat();
      }
      if (typeof window.CLOUD_AUTH.subscribeAnnouncements === "function") {
        window.CLOUD_AUTH.subscribeAnnouncements(handleAnnouncementsSnapshot);
      }
      if (typeof window.CLOUD_AUTH.fetchAnnouncements === "function") {
        window.CLOUD_AUTH.fetchAnnouncements().then(handleAnnouncementsSnapshot).catch(() => {});
      }
      if (typeof window.CLOUD_AUTH.subscribeStudentChats === "function") {
        window.CLOUD_AUTH.subscribeStudentChats(handleStudentChatsSnapshot);
      } else if (typeof window.CLOUD_AUTH.fetchStudentChats === "function") {
        window.CLOUD_AUTH.fetchStudentChats(80).then(handleStudentChatsSnapshot).catch(() => {});
      }
      if (typeof window.CLOUD_AUTH.subscribeLeaderboard === "function") {
        window.CLOUD_AUTH.subscribeLeaderboard(handleLeaderboardSnapshot);
      } else if (typeof window.CLOUD_AUTH.fetchLeaderboard === "function") {
        window.CLOUD_AUTH.fetchLeaderboard(500).then(handleLeaderboardSnapshot).catch(() => {});
      }
      if (typeof window.CLOUD_AUTH.subscribeScoreboardConfig === "function") {
        window.CLOUD_AUTH.subscribeScoreboardConfig(handleScoreboardConfigSnapshot);
      } else if (typeof window.CLOUD_AUTH.fetchScoreboardConfig === "function") {
        window.CLOUD_AUTH.fetchScoreboardConfig().then(handleScoreboardConfigSnapshot).catch(() => {});
      }
      if (window.CLOUD_AUTH.isVerifiedAdmin(user) && typeof window.CLOUD_AUTH.fetchAllUsersForAdmin === "function") {
        Promise.all([
          window.CLOUD_AUTH.fetchAllUsersForAdmin(),
          typeof window.CLOUD_AUTH.fetchLeaderboard === "function" ? window.CLOUD_AUTH.fetchLeaderboard(500) : Promise.resolve([]),
        ])
          .then(([uList, lbRows]) => {
            if (currentUid !== uid) return;
            if (Array.isArray(uList)) adminUsersCache = uList;
            if (Array.isArray(lbRows) && lbRows.length > 0) leaderboardCache = lbRows;
            return syncAllAdminUsersToLeaderboard(adminUsersCache, false);
          })
          .catch(() => {});
      }
    } else {
      recordDailyLoginStreak();
      ensureCurrentWeekState();
      updateNavCounts();
      renderHome();
    }
  }

  // ---------- Admin Students Dashboard ----------
  function formatAdminDate(ts) {
    if (!ts) return "—";
    try {
      const d = typeof ts.toDate === "function" ? ts.toDate() : new Date(ts);
      if (Number.isNaN(d.getTime())) return "—";
      return d.toLocaleString("hi-IN", { dateStyle: "short", timeStyle: "short" });
    } catch {
      return "—";
    }
  }

  function tsToMillisLocal(ts) {
    if (!ts) return 0;
    if (typeof ts.toMillis === "function") return ts.toMillis();
    if (typeof ts.toDate === "function") return ts.toDate().getTime();
    const n = new Date(ts).getTime();
    return Number.isFinite(n) ? n : 0;
  }

  function isUserOnlineNow(u) {
    if (!u || u.isOnline === false) return false;
    const lastMs = tsToMillisLocal(u.lastActiveAt || u.updatedAt || u.lastLoginAt);
    if (!lastMs) return false;
    return Date.now() - lastMs <= 2 * 60 * 1000;
  }

  function renderAdminSummaryCards() {
    const summaryEl = $("admin-summary");
    if (!summaryEl) return;
    const totalUsers = adminUsersCache.length;
    const onlineUsers = adminUsersCache.filter(isUserOnlineNow).length;
    const totalTestsSum = adminUsersCache.reduce((s, u) => s + (Number(u.totalTests) || 0), 0);
    const activeExamUsers = adminUsersCache.filter((u) => (Number(u.totalTests) || 0) > 0).length;
    const avgAll =
      activeExamUsers > 0
        ? Math.round(
            adminUsersCache.filter((u) => (Number(u.totalTests) || 0) > 0).reduce((s, u) => s + (Number(u.avgPct) || 0), 0) /
              activeExamUsers
          )
        : 0;

    summaryEl.innerHTML = `
      <div class="analytics-card"><strong>${onlineUsers} / ${totalUsers}</strong><span>🟢 अभी ऑनलाइन · कुल छात्र</span></div>
      <div class="analytics-card"><strong>${activeExamUsers}</strong><span>सक्रिय परीक्षार्थी (${totalTestsSum} टेस्ट)</span></div>
      <div class="analytics-card"><strong>${activeAnnouncements.length}</strong><span>सक्रिय सूचना / पोल</span></div>
      <div class="analytics-card"><strong>${adminInboxCache.length}</strong><span>सक्रिय 24h संदेश (${avgAll}% औसत)</span></div>
    `;
  }

  function renderAdminTable() {
    const q = ($("admin-search").value || "").trim().toLowerCase();
    const prov = $("admin-provider-filter").value;
    const statusFilter = $("admin-status-filter") ? $("admin-status-filter").value : "all";
    const filtered = adminUsersCache.filter((u) => {
      const online = isUserOnlineNow(u);
      if (statusFilter === "online" && !online) return false;
      if (statusFilter === "offline" && online) return false;
      if (prov !== "all" && u.provider !== prov) return false;
      if (q) {
        const hay = `${u.displayName || ""} ${u.email || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const wrap = $("admin-table-wrap");
    if (filtered.length === 0) {
      wrap.innerHTML = '<div class="empty-state">इस फ़िल्टर में कोई पंजीकृत छात्र नहीं मिला।</div>';
      return;
    }

    const isVerifiedAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isVerifiedAdmin());
    const lbRows = getNormalizedLeaderboardRows();
    const lbByUid = new Map(lbRows.map((r) => [r.uid, r]));
    renderAdminStarBanner();

    wrap.innerHTML = `
      <div class="history-table-wrap">
        <table class="history-table">
          <thead>
            <tr>
              <th>छात्र (स्थिति)</th>
              <th>ईमेल / माध्यम</th>
              <th>XP व रैंक</th>
              <th>पूर्ण टेस्ट</th>
              <th>औसत / सर्वश्रेष्ठ</th>
              <th>तैयार (MCQ / B)</th>
              <th>अंतिम गतिविधि</th>
              <th>विवरण व शीर्ष #1-#3</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map((u) => {
                const rowUid = u.uid || u.id;
                const online = isUserOnlineNow(u);
                const provLabel = u.provider === "google.com" ? "Google" : u.provider === "password" ? "Email" : "अन्य";
                const provCls = u.provider === "google.com" ? "" : "email";
                const nameText = u.displayName || "अनाम छात्र";
                const emailText = u.email || "—";
                const streakVal = Number(u.streakCount) || 0;
                const timeVal = Number(u.totalTimeSec) || 0;
                const lbInfo = lbByUid.get(rowUid);
                const isStarred = Boolean(lbInfo && lbInfo.isFirstPlace);
                const pinnedRank = lbInfo ? lbInfo.adminPinnedRank : 0;
                const parsedSt = parseStateJsonSafe(u.stateJson);
                const favSub = normalizeSubjectId(parsedSt && parsedSt.profile ? parsedSt.profile.favSubject : "stat");
                const rowBadge = isStarred
                  ? '<span class="first-place-star">⭐ #1</span>'
                  : pinnedRank === 2
                  ? '<span class="admin-rank-pill-2">🥈 #2</span>'
                  : pinnedRank === 3
                  ? '<span class="admin-rank-pill-3">🥉 #3</span>'
                  : "";
                return `
                  <tr class="${isStarred ? "lb-row-first" : pinnedRank === 2 ? "lb-row-top2" : pinnedRank === 3 ? "lb-row-top3" : ""}">
                    <td>
                      <div class="student-name-cell">
                        <span class="presence-dot ${online ? "online" : "offline"}" title="${online ? "वेब पर सक्रिय (ऑनलाइन)" : "ऑफ़लाइन / सक्रिय नहीं"}"></span>
                        <div>
                          <strong>${isStarred ? '<span class="star-prefix">⭐</span>' : ""}${escapeHtml(nameText)}</strong>
                          ${rowBadge}
                          <div><span class="presence-pill ${online ? "online" : "offline"}">${online ? "ऑनलाइन" : "ऑफ़लाइन"}</span></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>${escapeHtml(emailText)}</div>
                      <span class="provider-badge ${provCls}">${provLabel}</span>
                    </td>
                    <td><strong>${Number(u.xp) || 0}</strong> <small class="muted-text">${escapeHtml(u.rankTitle || "")}</small><div><small class="muted-text">🔥 ${streakVal} दिन स्ट्रीक</small></div></td>
                    <td><strong>${Number(u.totalTests) || 0}</strong><div><small class="muted-text">⏱️ ${escapeHtml(formatReadableTime(timeVal))}</small></div></td>
                    <td><strong>${Number(u.avgPct) || 0}%</strong> / ${Number(u.bestPct) || 0}%</td>
                    <td>${Number(u.masteredCount) || 0} · ${Number(u.secBMasteredCount) || 0}</td>
                    <td>
                      <div>${escapeHtml(formatAdminDate(u.lastActiveAt || u.updatedAt || u.lastLoginAt))}</div>
                      ${u.lastTestTitle ? `<small class="muted-text">${escapeHtml(u.lastTestTitle)}</small>` : ""}
                    </td>
                    <td>
                      <div class="admin-row-actions">
                        <button class="btn btn-outline btn-sm admin-view-btn" data-uid="${escapeHtml(rowUid)}" type="button">
                          विवरण देखें
                        </button>
                        ${isVerifiedAdmin ? buildRankPickButtonsHtml(rowUid, nameText, favSub, pinnedRank, false) : ""}
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    wrap.querySelectorAll(".admin-view-btn").forEach((btn) => {
      btn.addEventListener("click", () => openAdminStudentDetail(btn.dataset.uid));
    });
    if (isVerifiedAdmin) {
      bindRankPickButtons(wrap);
    }
  }

  function openAdminStudentDetail(uid) {
    const rec = adminUsersCache.find((u) => (u.uid || u.id) === uid);
    if (!rec) return;
    const online = isUserOnlineNow(rec);
    let parsedState = null;
    if (typeof rec.stateJson === "string") {
      try {
        parsedState = JSON.parse(rec.stateJson);
      } catch {}
    }
    const hist = parsedState && Array.isArray(parsedState.history) ? parsedState.history : [];
    const streakVal = Number(rec.streakCount ?? parsedState?.streak?.current) || 0;
    const bestStreakVal = Number(rec.bestStreak ?? parsedState?.streak?.best) || streakVal;
    const loginDaysVal = Number(rec.totalLoginDays ?? parsedState?.streak?.totalLoginDays) || (streakVal > 0 ? 1 : 0);
    const quizTimeVal = Number(rec.totalTimeSec ?? parsedState?.profileStats?.totalTimeSec) || hist.reduce((s, h) => s + (Number(h.elapsedSec) || 0), 0);
    const lbRows = getNormalizedLeaderboardRows();
    const lbEntry = lbRows.find((r) => r.uid === uid);
    const isStarred = Boolean(lbEntry && lbEntry.isFirstPlace);
    const pinnedRank = lbEntry ? lbEntry.adminPinnedRank : 0;
    const favSub = normalizeSubjectId(parsedState && parsedState.profile ? parsedState.profile.favSubject : "stat");
    const canManageStar = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isVerifiedAdmin());
    $("admin-detail-title").textContent = `${isStarred ? "⭐ " : ""}${rec.displayName || "छात्र"} — विस्तृत रिपोर्ट`;
    $("admin-detail-body").innerHTML = `
      ${
        canManageStar
          ? `<div class="scoreboard-admin-bar" style="margin-bottom:12px;">
               <span>${
                 pinnedRank > 0
                   ? `🌟 यह छात्र अभी लीडरबोर्ड के <strong>#${pinnedRank}${pinnedRank === 1 ? " ⭐" : ""}</strong> स्थान पर पिन है:`
                   : "इस छात्र के लिए लीडरबोर्ड शीर्ष रैंक चुनें:"
               }</span>
               ${buildRankPickButtonsHtml(uid, rec.displayName || "छात्र", favSub, pinnedRank, false)}
             </div>`
          : ""
      }
      <p><span class="presence-dot ${online ? "online" : "offline"}" style="margin-right:6px;"></span><strong>स्थिति :</strong> ${online ? "अभी वेब पर सक्रिय (ऑनलाइन)" : "ऑफ़लाइन"} · <strong>अंतिम सक्रिय :</strong> ${escapeHtml(formatAdminDate(rec.lastActiveAt || rec.updatedAt))}</p>
      <p><strong>ईमेल :</strong> ${escapeHtml(rec.email || "—")} · <strong>लॉगिन माध्यम :</strong> ${escapeHtml(rec.provider || "—")}</p>
      <p><strong>🔥 डेली स्ट्रीक :</strong> ${streakVal} दिन (सर्वश्रेष्ठ ${bestStreakVal} दिन · कुल ${loginDaysVal} दिन लॉगिन) · <strong>⏱️ कुल क्विज़ समय :</strong> ${escapeHtml(formatReadableTime(quizTimeVal))}</p>
      <p><strong>XP :</strong> ${Number(rec.xp) || 0} (${escapeHtml(rec.rankTitle || "")}) · <strong>पूर्ण टेस्ट :</strong> ${Number(rec.totalTests) || 0} · <strong>औसत :</strong> ${Number(rec.avgPct) || 0}%</p>
      <p><strong>सही हल किए MCQ :</strong> ${Number(rec.masteredCount) || 0} · <strong>1-वाक्य तैयार :</strong> ${Number(rec.secBMasteredCount) || 0}</p>
      <h4 style="margin:14px 0 8px;">हालिया टेस्ट इतिहास (${hist.length})</h4>
      ${
        hist.length === 0
          ? '<div class="empty-state">इस छात्र ने अभी कोई टेस्ट पूरा नहीं किया है।</div>'
          : `<div class="history-table-wrap"><table class="history-table"><thead><tr><th>दिनांक</th><th>टेस्ट</th><th>स्कोर</th><th>प्रतिशत</th></tr></thead><tbody>${hist
              .slice(0, 30)
              .map(
                (h) =>
                  `<tr><td>${escapeHtml(h.date || "")}</td><td>${escapeHtml(h.title || "")}</td><td>${escapeHtml(String(h.correct || 0))}/${escapeHtml(String(h.total || 0))}</td><td><strong>${escapeHtml(String(h.pct || 0))}%</strong></td></tr>`
              )
              .join("")}</tbody></table></div>`
      }
    `;
    $("admin-detail-modal").classList.remove("hidden");
    if (canManageStar) {
      bindRankPickButtons($("admin-detail-body"), () => openAdminStudentDetail(uid));
    }
  }

  function exportAdminUsersCsv() {
    if (adminUsersCache.length === 0) {
      showToast("डाउनलोड के लिए कोई छात्र डेटा उपलब्ध नहीं है।");
      return;
    }
    const csvEsc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const headers = ["Status", "Name", "Email", "Provider", "XP", "Rank", "Daily Streak", "Best Streak", "Login Days", "Quiz Time", "Total Tests", "Avg %", "Best %", "Mastered MCQs", "Sec-B Prepared", "Last Test", "Last Active"];
    const rows = adminUsersCache.map((u) => [
      isUserOnlineNow(u) ? "Online" : "Offline",
      u.displayName || "",
      u.email || "",
      u.provider || "",
      u.xp || 0,
      u.rankTitle || "",
      u.streakCount || 0,
      u.bestStreak || 0,
      u.totalLoginDays || 0,
      formatReadableTime(u.totalTimeSec || 0),
      u.totalTests || 0,
      u.avgPct || 0,
      u.bestPct || 0,
      u.masteredCount || 0,
      u.secBMasteredCount || 0,
      u.lastTestTitle || "",
      formatAdminDate(u.lastActiveAt || u.updatedAt || u.lastLoginAt),
    ]);
    const csv = "\uFEFF" + [headers, ...rows].map((r) => r.map(csvEsc).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "class12_students_cloud_report.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("सभी छात्रों की CSV रिपोर्ट डाउनलोड हुई!");
  }

  async function renderAdminView() {
    renderSubjectBar();
    const alertBox = $("admin-verify-alert");
    const summaryEl = $("admin-summary");
    const tableWrap = $("admin-table-wrap");

    if (!window.CLOUD_AUTH || !window.CLOUD_AUTH.isAdminUser()) {
      switchView("home", true);
      return;
    }

    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === adminSubTab);
    });
    $("admin-pane-broadcast").classList.toggle("hidden", adminSubTab !== "broadcast");
    $("admin-pane-inbox").classList.toggle("hidden", adminSubTab !== "inbox");
    $("admin-pane-students").classList.toggle("hidden", adminSubTab !== "students");

    if (!window.CLOUD_AUTH.isVerifiedAdmin()) {
      summaryEl.innerHTML = "";
      tableWrap.innerHTML = "";
      $("admin-ann-list").innerHTML = "";
      $("admin-inbox-list").innerHTML = "";
      alertBox.innerHTML =
        '<strong>🔒 ईमेल वेरिफिकेशन आवश्यक :</strong> सूचना/पोल पोस्ट करने व छात्रों का डेटा देखने के लिए कृपया अपने एडमिन ईमेल से <strong>Google साइन-इन</strong> करें।';
      alertBox.classList.remove("hidden");
      return;
    }

    alertBox.classList.add("hidden");
    tableWrap.innerHTML = '<div class="auth-loading"><span class="auth-spinner"></span><span>डेटा लोड हो रहा है...</span></div>';

    try {
      const [users, anns, msgs, lbRows, sbCfg] = await Promise.all([
        window.CLOUD_AUTH.fetchAllUsersForAdmin(),
        window.CLOUD_AUTH.fetchAnnouncements ? window.CLOUD_AUTH.fetchAnnouncements() : Promise.resolve([]),
        window.CLOUD_AUTH.fetchAllSupportMessagesForAdmin ? window.CLOUD_AUTH.fetchAllSupportMessagesForAdmin() : Promise.resolve([]),
        window.CLOUD_AUTH.fetchLeaderboard ? window.CLOUD_AUTH.fetchLeaderboard(500) : Promise.resolve([]),
        window.CLOUD_AUTH.fetchScoreboardConfig ? window.CLOUD_AUTH.fetchScoreboardConfig() : Promise.resolve(null),
      ]);
      adminUsersCache = users || [];
      allAnnouncements = anns || [];
      activeAnnouncements = allAnnouncements.filter((a) => a.active);
      adminInboxCache = msgs || [];
      if (Array.isArray(lbRows) && lbRows.length > 0) leaderboardCache = lbRows;
      if (sbCfg !== undefined) scoreboardConfigCache = sbCfg;
      await syncAllAdminUsersToLeaderboard(adminUsersCache, false);

      $("admin-stu-count").textContent = String(adminUsersCache.length);
      $("admin-ann-count").textContent = String(allAnnouncements.length);
      $("admin-inbox-count").textContent = String(adminInboxCache.length);

      renderAdminSummaryCards();
      renderAdminTable();
      await renderAdminAnnouncementsList();
      renderAdminInboxList();
      renderNoticeBar();

      if (typeof window.CLOUD_AUTH.subscribeUsersForAdmin === "function") {
        window.CLOUD_AUTH.subscribeUsersForAdmin((liveUsers) => {
          if (currentView !== "admin") return;
          adminUsersCache = liveUsers || [];
          $("admin-stu-count").textContent = String(adminUsersCache.length);
          renderAdminSummaryCards();
          renderAdminTable();
        });
      }
    } catch (err) {
      tableWrap.innerHTML = `<div class="auth-alert err">डेटा लोड करने में त्रुटि: ${escapeHtml(
        window.CLOUD_AUTH.translateAuthError(err)
      )}</div>`;
    }
  }

  // ---------- Notification Bar, Popup / Polls & 24h Support Messaging ----------
  function getDismissedAnnKey(ann) {
    return `gseb_c12_seen_ann_${currentUid || "guest"}_${ann.id}_v${ann.version || 1}`;
  }

  function hasSeenPopup(ann) {
    try {
      return localStorage.getItem(getDismissedAnnKey(ann)) === "1";
    } catch {
      return false;
    }
  }

  function markPopupSeen(ann) {
    if (!ann) return;
    try {
      localStorage.setItem(getDismissedAnnKey(ann), "1");
    } catch {}
  }

  function getAnnBadgeInfo(ann) {
    const custom = ann.badge ? String(ann.badge).trim() : "";
    if (ann.type === "poll") return { label: custom || "📊 लाइव पोल", cls: "poll", barCls: "is-poll" };
    if (ann.type === "update") return { label: custom || "✨ नया अपडेट", cls: "update", barCls: "is-update" };
    return { label: custom || "📢 घोषणा", cls: "", barCls: "" };
  }

  function formatRemainingTtl(expiresAt) {
    if (!expiresAt) return "24 घंटे में स्वतः हटेगा";
    const expMs = typeof expiresAt.toMillis === "function" ? expiresAt.toMillis() : new Date(expiresAt).getTime();
    const diff = expMs - Date.now();
    if (diff <= 0) return "समाप्त (हट रहा है)";
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `⏳ ${hrs} घंटे ${mins} मि शेष`;
  }

  function renderNoticeBar() {
    const bar = $("notice-bar");
    const dot = $("notice-bell-dot");
    const adminBtn = $("notice-bar-admin-btn");
    if (!bar) return;

    const isAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser());
    if (adminBtn) adminBtn.classList.toggle("hidden", !isAdmin);

    const unseenCount = activeAnnouncements.filter((a) => !hasSeenPopup(a)).length;
    if (dot) {
      dot.textContent = String(unseenCount);
      dot.classList.toggle("hidden", unseenCount === 0);
    }
    updateMoreMenuDot();

    if (currentView === "quiz" || !currentUid) {
      bar.classList.add("hidden");
      return;
    }

    const latest = activeAnnouncements[0];
    bar.classList.remove("is-poll", "is-update");

    if (!latest) {
      if (!isAdmin) {
        bar.classList.add("hidden");
        return;
      }
      if (noticeBarDismissedFor === "admin_empty") {
        bar.classList.add("hidden");
        return;
      }
      $("notice-bar-badge").textContent = "📢 एडमिन बार";
      $("notice-bar-badge").className = "notice-badge";
      $("notice-bar-title").textContent = "अभी कोई सक्रिय सूचना या पोल नहीं है";
      $("notice-bar-snippet").textContent = "— सभी छात्रों को पॉपअप भेजने के लिए क्लिक करें";
      $("notice-bar-open-btn").textContent = "+ सूचना / पोल भेजें";
      bar.classList.remove("hidden");
      return;
    }

    const latestVerKey = `${latest.id}_v${latest.version || 1}`;
    if (noticeBarDismissedFor === latestVerKey) {
      bar.classList.add("hidden");
      return;
    }

    const b = getAnnBadgeInfo(latest);
    if (b.barCls) bar.classList.add(b.barCls);
    $("notice-bar-badge").textContent = b.label;
    $("notice-bar-badge").className = `notice-badge ${b.cls}`;
    $("notice-bar-title").textContent = latest.title || "सूचना";
    $("notice-bar-snippet").textContent = latest.body ? `· ${latest.body}` : "";
    $("notice-bar-open-btn").textContent = latest.type === "poll" ? "📊 वोट करें" : "देखें";
    bar.classList.remove("hidden");
  }

  async function renderPopupPollOptions(ann) {
    const area = $("popup-poll-area");
    const opts = Array.isArray(ann.options) ? ann.options : [];
    if (ann.type !== "poll" || opts.length === 0) {
      area.classList.add("hidden");
      area.innerHTML = "";
      return;
    }

    area.classList.remove("hidden");
    area.innerHTML = '<div class="muted-text">पोल परिणाम लोड हो रहे हैं...</div>';

    let stats = { counts: [0, 0, 0, 0], total: 0, myVote: null };
    try {
      if (window.CLOUD_AUTH && window.CLOUD_AUTH.fetchPollVotes) {
        stats = await window.CLOUD_AUTH.fetchPollVotes(ann.id);
      }
    } catch {}

    const showBars = stats.myVote !== null || (window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser());
    area.innerHTML =
      opts
        .map((label, idx) => {
          const count = stats.counts[idx] || 0;
          const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
          const isMine = stats.myVote === idx;
          return `
            <button class="poll-opt-btn ${isMine ? "voted" : ""}" data-poll-opt="${idx}" type="button">
              <span class="poll-opt-fill" style="width:${showBars ? pct : 0}%"></span>
              <span class="poll-opt-content">
                <span>${isMine ? "✅ " : ""}${escapeHtml(label)}</span>
                <span>${showBars ? `${pct}% (${count})` : "वोट दें"}</span>
              </span>
            </button>
          `;
        })
        .join("") +
      `<div class="poll-meta-note">कुल वोट : ${stats.total} · ${
        stats.myVote !== null ? "आपका वोट दर्ज हो चुका है (बदलने के लिए दूसरे विकल्प पर क्लिक करें)" : "अपना वोट देने के लिए किसी एक विकल्प पर क्लिक करें"
      }</div>`;

    area.querySelectorAll("[data-poll-opt]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = parseInt(btn.dataset.pollOpt, 10);
        try {
          await window.CLOUD_AUTH.castPollVote(ann.id, idx);
          showToast("आपका वोट सफलतापूर्वक दर्ज हो गया!");
          await renderPopupPollOptions(ann);
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    });
  }

  async function openBroadcastPopup(preferredId = null) {
    if (activeAnnouncements.length === 0) {
      if (window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser()) {
        adminSubTab = "broadcast";
        switchView("admin");
      } else {
        showToast("अभी कोई नई सूचना या पोल सक्रिय नहीं है।");
      }
      return;
    }

    const ann =
      activeAnnouncements.find((a) => a.id === preferredId) ||
      activeAnnouncements.find((a) => !hasSeenPopup(a)) ||
      activeAnnouncements[0];
    currentPopupAnnId = ann.id;

    const switcher = $("popup-ann-switcher");
    if (activeAnnouncements.length > 1) {
      switcher.innerHTML = activeAnnouncements
        .map(
          (a, idx) =>
            `<button type="button" class="pill ${a.id === ann.id ? "active" : ""}" data-switch-ann="${escapeHtml(a.id)}">${
              a.type === "poll" ? "📊" : a.type === "update" ? "✨" : "📢"
            } सूचना ${idx + 1}</button>`
        )
        .join("");
      switcher.classList.remove("hidden");
      switcher.querySelectorAll("[data-switch-ann]").forEach((btn) => {
        btn.addEventListener("click", () => openBroadcastPopup(btn.dataset.switchAnn));
      });
    } else {
      switcher.classList.add("hidden");
      switcher.innerHTML = "";
    }

    const b = getAnnBadgeInfo(ann);
    $("popup-ann-badge").textContent = b.label;
    $("popup-ann-badge").className = `notice-badge ${b.cls}`;
    $("popup-ann-time").textContent = formatAdminDate(ann.updatedAt || ann.createdAt);
    $("popup-ann-title").textContent = ann.title || "सूचना";

    const bodyEl = $("popup-ann-body");
    if (ann.body && ann.body.trim()) {
      bodyEl.textContent = ann.body;
      bodyEl.classList.remove("hidden");
    } else {
      bodyEl.classList.add("hidden");
    }

    $("broadcast-popup-modal").classList.remove("hidden");
    await renderPopupPollOptions(ann);
  }

  function closeBroadcastPopup(markSeen = true) {
    if (markSeen && currentPopupAnnId) {
      const ann = activeAnnouncements.find((a) => a.id === currentPopupAnnId);
      markPopupSeen(ann);
    }
    $("broadcast-popup-modal").classList.add("hidden");
    renderNoticeBar();
  }

  function handleAnnouncementsSnapshot(items) {
    allAnnouncements = Array.isArray(items) ? items : [];
    activeAnnouncements = allAnnouncements.filter((a) => a.active);
    renderNoticeBar();

    if (currentView === "admin") {
      $("admin-ann-count").textContent = String(allAnnouncements.length);
      renderAdminAnnouncementsList();
    }

    const firstUnseen = activeAnnouncements.find((a) => !hasSeenPopup(a));
    if (
      firstUnseen &&
      currentUid &&
      currentView !== "quiz" &&
      currentView !== "admin" &&
      $("broadcast-popup-modal").classList.contains("hidden")
    ) {
      openBroadcastPopup(firstUnseen.id);
    }
  }

  async function renderAdminAnnouncementsList() {
    const wrap = $("admin-ann-list");
    if (!wrap) return;
    if (allAnnouncements.length === 0) {
      wrap.innerHTML = '<div class="empty-state">अभी कोई सूचना या पोल प्रकाशित नहीं हुआ है।</div>';
      return;
    }

    const voteStats = await Promise.all(
      allAnnouncements.map(async (ann) => {
        if (ann.type !== "poll" || !window.CLOUD_AUTH || !window.CLOUD_AUTH.fetchPollVotes) return null;
        try {
          return await window.CLOUD_AUTH.fetchPollVotes(ann.id);
        } catch {
          return null;
        }
      })
    );

    wrap.innerHTML = allAnnouncements
      .map((ann, i) => {
        const b = getAnnBadgeInfo(ann);
        const vs = voteStats[i];
        const optsHtml =
          ann.type === "poll" && Array.isArray(ann.options)
            ? `<div style="margin-top:8px;display:flex;flex-direction:column;gap:4px;">${ann.options
                .map((opt, idx) => {
                  const cnt = vs ? vs.counts[idx] || 0 : 0;
                  const pct = vs && vs.total > 0 ? Math.round((cnt / vs.total) * 100) : 0;
                  return `<div class="muted-text" style="font-size:0.84rem;">• ${escapeHtml(opt)} — <strong>${cnt} वोट (${pct}%)</strong></div>`;
                })
                .join("")}<div class="muted-text" style="font-size:0.8rem;">कुल वोट : ${vs ? vs.total : 0}</div></div>`
            : "";

        return `
          <article class="ann-item-card">
            <div class="ann-item-head">
              <div>
                <span class="notice-badge ${b.cls}">${escapeHtml(b.label)}</span>
                <span class="score-pill ${ann.active ? "good" : ""}" style="margin-left:6px;">${ann.active ? "सक्रिय (Live)" : "रुका हुआ"}</span>
                <div style="font-weight:700;margin-top:6px;">${escapeHtml(ann.title)}</div>
              </div>
              <small class="muted-text">संस्करण v${ann.version || 1} · ${escapeHtml(formatAdminDate(ann.updatedAt || ann.createdAt))}</small>
            </div>
            ${ann.body ? `<div class="muted-text" style="font-size:0.88rem;white-space:pre-wrap;">${escapeHtml(ann.body)}</div>` : ""}
            ${optsHtml}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button class="btn btn-outline btn-sm ann-edit-btn" data-id="${escapeHtml(ann.id)}" type="button">✏️ एडिट / फिर पॉपअप भेजें</button>
              <button class="btn btn-outline btn-sm ann-toggle-btn" data-id="${escapeHtml(ann.id)}" type="button">${ann.active ? "⏸ रोकें" : "▶ चालू करें"}</button>
              <button class="btn btn-danger btn-sm ann-del-btn" data-id="${escapeHtml(ann.id)}" type="button">🗑️ हटाएँ</button>
            </div>
          </article>
        `;
      })
      .join("");

    wrap.querySelectorAll(".ann-edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ann = allAnnouncements.find((a) => a.id === btn.dataset.id);
        if (!ann) return;
        $("ann-edit-id").value = ann.id;
        $("ann-type").value = ann.type;
        $("ann-badge").value = ann.badge || "";
        $("ann-title").value = ann.title || "";
        $("ann-body").value = ann.body || "";
        $("ann-active-cb").checked = Boolean(ann.active);
        $("ann-poll-opts-wrap").classList.toggle("hidden", ann.type !== "poll");
        const opts = Array.isArray(ann.options) ? ann.options : [];
        for (let k = 0; k < 4; k++) $(`ann-opt-${k}`).value = opts[k] || "";
        $("ann-publish-btn").textContent = "📢 अपडेट व पॉपअप भेजें";
        $("ann-title").focus();
      });
    });

    wrap.querySelectorAll(".ann-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const ann = allAnnouncements.find((a) => a.id === btn.dataset.id);
        if (!ann) return;
        try {
          await window.CLOUD_AUTH.publishAnnouncement({
            ...ann,
            active: !ann.active,
            version: ann.active ? ann.version || 1 : (ann.version || 1) + 1,
          });
          showToast(!ann.active ? "सूचना सक्रिय की गई!" : "सूचना रोकी गई।");
          await renderAdminView();
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    });

    wrap.querySelectorAll(".ann-del-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await window.CLOUD_AUTH.deleteAnnouncement(btn.dataset.id);
          showToast("सूचना स्थायी रूप से हटाई गई।");
          await renderAdminView();
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    });
  }

  function renderAdminInboxList() {
    const wrap = $("admin-inbox-list");
    if (!wrap) return;
    if (adminInboxCache.length === 0) {
      wrap.innerHTML = '<div class="empty-state">पिछले 24 घंटों में कोई सक्रिय छात्र संदेश नहीं है।</div>';
      return;
    }

    wrap.innerHTML = adminInboxCache
      .map((m) => {
        const replyHtml = m.adminReply
          ? `<div class="reply-box"><strong>आपका उत्तर (${escapeHtml(formatAdminDate(m.repliedAt))}) :</strong> ${escapeHtml(m.adminReply)}</div>`
          : "";
        return `
          <article class="support-msg-card">
            <div class="support-msg-head">
              <div>
                <strong>${escapeHtml(m.senderName || "छात्र")}</strong>
                <small class="muted-text"> (${escapeHtml(m.senderEmail || "")})</small>
                <span class="provider-badge" style="margin-left:6px;">${escapeHtml(m.category || "समस्या")}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="ttl-pill">${escapeHtml(formatRemainingTtl(m.expiresAt))}</span>
                <button class="btn btn-danger btn-sm inbox-del-btn" data-id="${escapeHtml(m.id)}" type="button">🗑️</button>
              </div>
            </div>
            <div style="white-space:pre-wrap;line-height:1.5;">${escapeHtml(m.message)}</div>
            ${replyHtml}
            <form class="reply-inline-form" data-reply-form="${escapeHtml(m.id)}">
              <input type="text" placeholder="${m.adminReply ? "उत्तर बदलें..." : "छात्र को उत्तर लिखें (24h में स्वतः हटेगा)..."}" value="" maxlength="1000" />
              <button class="btn btn-primary btn-sm" type="submit">जवाब भेजें</button>
            </form>
          </article>
        `;
      })
      .join("");

    wrap.querySelectorAll(".inbox-del-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await window.CLOUD_AUTH.deleteSupportMessage(btn.dataset.id);
          showToast("संदेश हटा दिया गया।");
          await renderAdminView();
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    });

    wrap.querySelectorAll("[data-reply-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const inp = form.querySelector("input");
        const txt = (inp.value || "").trim();
        if (!txt) return;
        try {
          await window.CLOUD_AUTH.replySupportMessage(form.dataset.replyForm, txt);
          showToast("छात्र को उत्तर भेजा गया!");
          await renderAdminView();
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    });
  }

  async function renderMySupportList() {
    const wrap = $("my-support-list");
    if (!wrap) return;
    wrap.innerHTML = '<div class="muted-text">संदेश लोड हो रहे हैं...</div>';
    try {
      const list = window.CLOUD_AUTH && window.CLOUD_AUTH.fetchMySupportMessages ? await window.CLOUD_AUTH.fetchMySupportMessages() : [];
      if (list.length === 0) {
        wrap.innerHTML = '<div class="empty-state">पिछले 24 घंटों में आपने कोई संदेश नहीं भेजा है।</div>';
        return;
      }
      wrap.innerHTML = list
        .map(
          (m) => `
          <article class="support-msg-card">
            <div class="support-msg-head">
              <span class="provider-badge">${escapeHtml(m.category)}</span>
              <span class="ttl-pill">${escapeHtml(formatRemainingTtl(m.expiresAt))}</span>
            </div>
            <div style="white-space:pre-wrap;line-height:1.5;">${escapeHtml(m.message)}</div>
            ${
              m.adminReply
                ? `<div class="reply-box"><strong>एडमिन का उत्तर :</strong> ${escapeHtml(m.adminReply)}</div>`
                : '<div class="muted-text" style="font-size:0.8rem;margin-top:6px;">अभी एडमिन का उत्तर प्रतीक्षित है।</div>'
            }
          </article>
        `
        )
        .join("");
    } catch (err) {
      wrap.innerHTML = `<div class="auth-alert err">${escapeHtml(window.CLOUD_AUTH.translateAuthError(err))}</div>`;
    }
  }

  function openHelpModal() {
    $("help-msg-modal").classList.remove("hidden");
    renderMySupportList();
  }

  function bindAuthAndAdminEvents() {
    $("auth-theme-btn").addEventListener("click", () => {
      appState.theme = appState.theme === "dark" ? "light" : "dark";
      applyPreferences();
      saveState();
    });

    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setAuthMode(btn.dataset.authTab));
    });

    $("auth-eye-btn").addEventListener("click", () => {
      const inp = $("auth-password");
      inp.type = inp.type === "password" ? "text" : "password";
    });

    $("auth-google-btn").addEventListener("click", async () => {
      setAuthError("");
      setAuthBusy(true);
      try {
        await window.CLOUD_AUTH.loginWithGoogle();
      } catch (err) {
        setAuthError(window.CLOUD_AUTH.translateAuthError(err));
      } finally {
        setAuthBusy(false);
      }
    });

    $("auth-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = ($("auth-email").value || "").trim();
      const pass = $("auth-password").value || "";
      const name = ($("auth-name").value || "").trim();

      if (!email || !email.includes("@")) {
        setAuthError("कृपया अपना सही ईमेल पता लिखें।");
        return;
      }
      if (authMode === "signup" && name.length < 2) {
        setAuthError("कृपया कम से कम 2 अक्षरों का अपना पूरा नाम लिखें।");
        return;
      }
      if (pass.length < 6) {
        setAuthError("पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।");
        return;
      }

      setAuthError("");
      setAuthBusy(true);
      try {
        if (authMode === "signup") {
          await window.CLOUD_AUTH.signupWithEmail(name, email, pass);
        } else {
          await window.CLOUD_AUTH.loginWithEmail(email, pass);
        }
      } catch (err) {
        setAuthError(window.CLOUD_AUTH.translateAuthError(err));
      } finally {
        setAuthBusy(false);
      }
    });

    $("auth-forgot-btn").addEventListener("click", async () => {
      const email = ($("auth-email").value || "").trim();
      if (!email || !email.includes("@")) {
        setAuthError("पासवर्ड रीसेट लिंक पाने के लिए पहले ऊपर अपना ईमेल लिखें।");
        return;
      }
      setAuthError("");
      try {
        await window.CLOUD_AUTH.resetPassword(email);
        showToast("पासवर्ड रीसेट लिंक आपके ईमेल पर भेजा गया!");
      } catch (err) {
        setAuthError(window.CLOUD_AUTH.translateAuthError(err));
      }
    });

    $("logout-btn").addEventListener("click", () => {
      openModal(
        "खाते से लॉगआउट करें?",
        "आपका सारा अभ्यास डेटा और स्कोर क्लाउड खाते में सुरक्षित रहेगा। क्या आप लॉगआउट करना चाहते हैं?",
        "हाँ, लॉगआउट करें",
        async () => {
          const user = window.CLOUD_AUTH ? window.CLOUD_AUTH.getCurrentUser() : null;
          if (user && window.CLOUD_AUTH) {
            await window.CLOUD_AUTH.saveCloudUserState(user, appState, getRankTitle(appState.xp), false);
            await window.CLOUD_AUTH.logout();
          }
          showToast("सफलतापूर्वक लॉगआउट हो गए।");
        }
      );
    });

    $("admin-refresh-btn").addEventListener("click", renderAdminView);
    $("admin-inbox-refresh-btn").addEventListener("click", renderAdminView);
    $("admin-csv-btn").addEventListener("click", exportAdminUsersCsv);
    $("admin-search").addEventListener("input", renderAdminTable);
    if ($("admin-status-filter")) $("admin-status-filter").addEventListener("change", renderAdminTable);
    $("admin-provider-filter").addEventListener("change", renderAdminTable);
    $("admin-detail-close-btn").addEventListener("click", () => $("admin-detail-modal").classList.add("hidden"));
    $("admin-detail-modal").addEventListener("click", (e) => {
      if (e.target === $("admin-detail-modal")) $("admin-detail-modal").classList.add("hidden");
    });

    // Admin Subtabs
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adminSubTab = btn.dataset.adminTab;
        renderAdminView();
      });
    });

    // Broadcast / Poll composer
    $("ann-type").addEventListener("change", () => {
      $("ann-poll-opts-wrap").classList.toggle("hidden", $("ann-type").value !== "poll");
    });
    $("admin-new-ann-btn").addEventListener("click", () => {
      $("ann-edit-id").value = "";
      $("admin-ann-form").reset();
      $("ann-active-cb").checked = true;
      $("ann-poll-opts-wrap").classList.add("hidden");
      $("ann-publish-btn").textContent = "📢 प्रसारित करें (Publish)";
    });
    
$("admin-ann-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const editId = ($("ann-edit-id").value || "").trim();
  const type = $("ann-type").value;
  const title = ($("ann-title").value || "").trim();
  const body = ($("ann-body").value || "").trim();
  const badge = ($("ann-badge").value || "").trim();
  const active = $("ann-active-cb").checked;

  const options = [0, 1, 2, 3]
    .map((i) => ($(`ann-opt-${i}`).value || "").trim())
    .filter(Boolean);

  if (title.length < 2) {
    showToast("कृपया सूचना या पोल का शीर्षक लिखें!");
    return;
  }

  if (type === "poll" && options.length < 2) {
    showToast("पोल के लिए कम से कम 2 विकल्प भरें!");
    return;
  }

  const prevAnn = editId
    ? allAnnouncements.find((a) => a.id === editId)
    : null;

  const nextVersion = prevAnn
    ? (Number(prevAnn.version) || 1) + 1
    : 1;

  const btn = $("ann-publish-btn");
  btn.disabled = true;

  try {
    // Firebase पर सूचना Publish
    await window.CLOUD_AUTH.publishAnnouncement({
      id: editId || `ann_${Date.now()}`,
      type,
      badge,
      title,
      body,
      options,
      active,
      version: nextVersion,
    });

    $("ann-edit-id").value = "";
    $("admin-ann-form").reset();
    $("ann-active-cb").checked = true;
    $("ann-poll-opts-wrap").classList.add("hidden");
    btn.textContent = "📢 प्रसारित करें (Publish)";

    showToast("सूचना सफलतापूर्वक प्रकाशित हुई!");

    // Push Notification भेजें
    if (active) {
      try {
        const user = window.CLOUD_AUTH.getCurrentUser();

        if (!user) {
          throw new Error("Admin Login नहीं मिला");
        }

        const idToken = await user.getIdToken();

        const response = await fetch("/api/send-notification", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + idToken
          },
          body: JSON.stringify({
            action: "send",
            title: title,
            body: body || "GSEB Commerce पर नया अपडेट उपलब्ध है।"
          })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.error || "Push Notification नहीं भेजा गया"
          );
        }

        showToast(
          `📱 भेजे गए: ${result.sent}, असफल: ${result.failed}`
        );

      } catch (pushError) {
        console.error("Push Error:", pushError);
        showToast(
          "सूचना प्रकाशित हुई, लेकिन Push Notification में समस्या आई।"
        );
      }
    }

    await renderAdminView();

  } catch (err) {
    showToast(window.CLOUD_AUTH.translateAuthError(err));
  } finally {
    btn.disabled = false;
  }
});


    // Notification Bar & Popup Modal Events
    $("notice-bell-btn").addEventListener("click", () => openBroadcastPopup(null));
    $("notice-bar-open-btn").addEventListener("click", () => openBroadcastPopup(null));
    $("notice-bar-open-area").addEventListener("click", () => openBroadcastPopup(null));
    $("notice-bar-admin-btn").addEventListener("click", () => {
      adminSubTab = "broadcast";
      switchView("admin");
    });
    $("notice-bar-close-btn").addEventListener("click", () => {
      const latest = activeAnnouncements[0];
      noticeBarDismissedFor = latest ? `${latest.id}_v${latest.version || 1}` : "admin_empty";
      renderNoticeBar();
    });
    $("popup-ann-close-btn").addEventListener("click", () => closeBroadcastPopup(true));
    $("popup-ok-btn").addEventListener("click", () => closeBroadcastPopup(true));
    $("broadcast-popup-modal").addEventListener("click", (e) => {
      if (e.target === $("broadcast-popup-modal")) closeBroadcastPopup(true);
    });
    $("popup-help-btn").addEventListener("click", () => {
      closeBroadcastPopup(true);
      openHelpModal();
    });

    // Student 24h Help Messaging Events
    $("help-msg-btn").addEventListener("click", openHelpModal);
    $("help-msg-close-btn").addEventListener("click", () => $("help-msg-modal").classList.add("hidden"));
    $("help-msg-modal").addEventListener("click", (e) => {
      if (e.target === $("help-msg-modal")) $("help-msg-modal").classList.add("hidden");
    });
    $("help-msg-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const cat = $("help-msg-cat").value;
      const txt = ($("help-msg-text").value || "").trim();
      if (!txt) {
        showToast("कृपया अपना संदेश लिखें।");
        return;
      }
      const btn = $("help-msg-submit-btn");
      btn.disabled = true;
      try {
        const senderName = (appState.profile && appState.profile.name) || "";
        await window.CLOUD_AUTH.sendSupportMessage(cat, txt, senderName);
        $("help-msg-text").value = "";
        showToast("संदेश एडमिन को भेजा गया (24 घंटे बाद स्वतः हट जाएगा)!");
        await renderMySupportList();
      } catch (err) {
        showToast(window.CLOUD_AUTH.translateAuthError(err));
      } finally {
        btn.disabled = false;
      }
    });

    bindStudentChatEvents();
    bindScoreboardEvents();
  }

  // ---------- Upgraded Student Profile Modal ----------
  const WEEKDAYS_HI = ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"];
  const SUBJECT_LABELS = {
    stat: "📊 सांख्यिकी",
    acc: "📒 अकाउंट्स",
    eco: "📈 अर्थशास्त्र",
    ba: "🏢 B.A.",
  };

  let igProfileTab = "tools";

  function buildWeekStreakChipsHtml(activeDates) {
    const activeSet = new Set(activeDates || []);
    const weekChips = [];
    for (let offset = -6; offset <= 0; offset += 1) {
      const key = getLocalDateKey(offset);
      const dObj = new Date();
      dObj.setDate(dObj.getDate() + offset);
      const wd = offset === 0 ? "आज" : WEEKDAYS_HI[dObj.getDay()];
      const hit = activeSet.has(key);
      weekChips.push(`
        <div class="streak-day-chip ${hit ? "hit" : ""}" title="${escapeHtml(key)}">
          <div>${escapeHtml(wd)}</div>
          <span class="day-mark">${hit ? "🔥" : "·"}</span>
        </div>
      `);
    }
    return weekChips.join("");
  }

  function renderProfileView() {
    const root = $("profile-page-root");
    if (!root) return;
    const user = window.CLOUD_AUTH ? window.CLOUD_AUTH.getCurrentUser() : null;
    const sum = getComputedStudySummary();
    const displayName = (appState.profile && appState.profile.name) || (user && user.displayName) || "विद्यार्थी";
    const email = (user && user.email) || "";
    const favLabel = SUBJECT_LABELS[appState.profile.favSubject] || SUBJECT_LABELS.stat;
    const bio = (appState.profile.bio || "").trim();
    const isLeader = Boolean(currentUid && getFirstPlaceUid() === currentUid);
    const isAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser(user));
    const avatarHtml =
      user && user.photoURL && /^https?:\/\//i.test(user.photoURL)
        ? `<img src="${escapeHtml(user.photoURL)}" alt="" referrerpolicy="no-referrer" />`
        : escapeHtml(displayName.trim().charAt(0).toUpperCase() || "S");

    const masteredSet = new Set(appState.masteredMcqIds);
    const highlightsHtml = (DATA.meta.subjects || [])
      .map((s) => {
        const sMcqs = getSubjectMcqs(s.id);
        const sDone = sMcqs.filter((q) => masteredSet.has(q.id)).length;
        const pct = s.totalMcqs > 0 ? Math.round((sDone / s.totalMcqs) * 100) : 0;
        const emoji = (SUBJECT_LABELS[s.id] || "📘").split(" ")[0];
        return `
          <button class="ig-highlight-item" data-ig-sub="${escapeHtml(s.id)}" type="button" title="${escapeHtml(s.name)} खोलें">
            <span class="ig-hl-ring">
              <span class="ig-hl-inner">
                <span>${emoji}</span>
                <small>${pct}%</small>
              </span>
            </span>
            <span>${escapeHtml(s.name)}</span>
          </button>
        `;
      })
      .join("");

    const uniqueBank = new Set([...appState.wrongIds, ...appState.bookmarks]).size;
    let tabBodyHtml = "";
    if (igProfileTab === "streak") {
      tabBodyHtml = `
        <div class="profile-stat-grid" style="margin-bottom:12px;">
          <div class="profile-stat-box streak-box">
            <strong>🔥 ${sum.streak} दिन</strong>
            <span>डेली लॉगिन स्ट्रीक</span>
            <small>सर्वश्रेष्ठ ${sum.bestStreak} दिन · कुल ${sum.totalLoginDays} दिन लॉगिन</small>
          </div>
          <div class="profile-stat-box">
            <strong>⏱️ ${escapeHtml(formatReadableTime(sum.totalTimeSec))}</strong>
            <span>कुल अध्ययन समय</span>
            <small>औसत ${escapeHtml(formatReadableTime(sum.avgTimeSec))} / टेस्ट</small>
          </div>
          <div class="profile-stat-box">
            <strong>📝 ${sum.totalQuizCount} बार</strong>
            <span>दिए गए टेस्ट / क्विज़</span>
            <small>अभ्यास : ${sum.practiceCount} · परीक्षा : ${sum.examCount}</small>
          </div>
          <div class="profile-stat-box">
            <strong>🎯 ${sum.avgPct}%</strong>
            <span>औसत स्कोर (लक्ष्य ${appState.profile.targetPct}%)</span>
            <small>सर्वश्रेष्ठ ${sum.bestPct}% · ${appState.masteredMcqIds.length}/${DATA.meta.totalMcqs} MCQ</small>
          </div>
        </div>
        <div class="streak-week-wrap">
          <div class="streak-week-title">
            <span>📅 पिछले 7 दिनों की डेली लॉगिन स्ट्रीक</span>
            <span class="muted-text">${sum.streak >= 2 ? "शानदार निरंतरता!" : "रोज़ लॉगिन कर स्ट्रीक बढ़ाएँ!"}</span>
          </div>
          <div class="streak-week-row">${buildWeekStreakChipsHtml(sum.activeDates)}</div>
        </div>
      `;
    } else if (igProfileTab === "history") {
      const recent = (appState.history || []).slice(0, 8);
      tabBodyHtml =
        recent.length === 0
          ? '<div class="empty-state">अभी कोई टेस्ट इतिहास नहीं है। पहला टेस्ट शुरू करें!</div>'
          : `<div class="support-msg-list">
              ${recent
                .map(
                  (h) => `
                <div class="support-msg-card">
                  <div class="support-msg-head">
                    <strong>${escapeHtml(h.title || "MCQ टेस्ट")}</strong>
                    <span class="chat-mini-badge">${h.pct}% (${h.score}/${h.total})</span>
                  </div>
                  <div class="muted-text" style="font-size:0.78rem;">
                    ${escapeHtml(h.date || "")} · ${h.mode === "practice" ? "अभ्यास" : "परीक्षा"} · ⏱️ ${escapeHtml(formatReadableTime(h.elapsedSec))}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>`;
    } else {
      const installTile =
        !isRunningStandalonePwa() && window.location.protocol !== "file:"
          ? `<button class="ig-grid-tile" data-ig-act="install" type="button">
               <span class="ig-grid-ico">📲</span>
               <strong>वेब ऐप इंस्टॉल</strong>
               <small>होम स्क्रीन पर जोड़ें</small>
             </button>`
          : "";
      const adminTile = isAdmin
        ? `<button class="ig-grid-tile" data-ig-view="admin" type="button">
             <span class="ig-grid-ico">👨‍🎓</span>
             <strong>छात्र डेटा (Admin)</strong>
             <small>ऑनलाइन · पिन · संदेश</small>
           </button>`
        : "";
      tabBodyHtml = `
        <div class="ig-grid-tiles">
          <button class="ig-grid-tile" data-ig-view="formulas" type="button">
            <span class="ig-grid-ico">📖</span>
            <strong>सूत्र संग्रह</strong>
            <small>त्वरित परीक्षा बिंदु</small>
          </button>
          <button class="ig-grid-tile" data-ig-view="bank" type="button">
            <span class="ig-grid-ico">🔖</span>
            <strong>सुधार बैंक (${uniqueBank})</strong>
            <small>गलतियाँ व बुकमार्क</small>
          </button>
          <button class="ig-grid-tile" data-ig-view="analytics" type="button">
            <span class="ig-grid-ico">📊</span>
            <strong>पूरा प्रदर्शन</strong>
            <small>अध्यायवार दक्षता</small>
          </button>
          <button class="ig-grid-tile" data-ig-view="chat" type="button">
            <span class="ig-grid-ico">💬</span>
            <strong>छात्र चर्चा कक्ष</strong>
            <small>सभी विषयों के सवाल</small>
          </button>
          <button class="ig-grid-tile" data-ig-view="scoreboard" type="button">
            <span class="ig-grid-ico">🏆</span>
            <strong>स्कोरबोर्ड</strong>
            <small>साप्ताहिक ${appState.weeklyXp || 0} XP</small>
          </button>
          <button class="ig-grid-tile" data-ig-act="notice" type="button">
            <span class="ig-grid-ico">🔔</span>
            <strong>सूचना व पोल</strong>
            <small>ताज़ा अपडेट देखें</small>
          </button>
          <button class="ig-grid-tile" data-ig-act="help" type="button">
            <span class="ig-grid-ico">✉️</span>
            <strong>एडमिन सहायता</strong>
            <small>24 घंटे में उत्तर</small>
          </button>
          ${installTile}
          ${adminTile}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="ig-profile-wrap">
        <div class="ig-profile-card">
          <div class="ig-top-row">
            <div class="ig-avatar-ring ${isLeader ? "gold" : ""}">
              <div class="ig-avatar-inner">
                <div class="ig-avatar-circle">${avatarHtml}</div>
              </div>
              <span class="ig-online-dot" title="ऑनलाइन"></span>
            </div>
            <div class="ig-stats-row">
              <button class="ig-stat-btn" data-ig-view="analytics" type="button">
                <strong>${sum.totalQuizCount}</strong>
                <span>दिए गए टेस्ट</span>
              </button>
              <button class="ig-stat-btn" data-ig-view="scoreboard" type="button">
                <strong>${appState.xp}</strong>
                <span>कुल XP</span>
              </button>
              <button class="ig-stat-btn" data-ig-act="edit" type="button">
                <strong>🔥 ${sum.streak}</strong>
                <span>दिन स्ट्रीक</span>
              </button>
            </div>
          </div>

          <div class="ig-bio-block">
            <div class="ig-name-line">
              <span>${isLeader ? '<span class="star-prefix">⭐</span>' : ""}${escapeHtml(displayName)}</span>
              ${isLeader ? '<span class="first-place-star">⭐ प्रथम स्थान (#1)</span>' : ""}
              <span class="chat-mini-badge">${escapeHtml(getRankTitle(appState.xp))}</span>
            </div>
            ${email ? `<div class="ig-bio-meta">${escapeHtml(email)}</div>` : ""}
            ${bio ? `<div class="ig-bio-meta">📝 ${escapeHtml(bio)}</div>` : ""}
            <div class="ig-chips-row">
              <span class="chat-mini-badge">${favLabel}</span>
              <span class="chat-mini-badge">🏆 साप्ताहिक ${appState.weeklyXp || 0} XP</span>
              <span class="chat-mini-badge">⏱️ ${escapeHtml(formatReadableTime(sum.totalTimeSec))}</span>
              <span class="chat-mini-badge">🎯 लक्ष्य ${appState.profile.targetPct}%</span>
            </div>
          </div>

          <div class="ig-actions-row">
            <button class="ig-action-btn primary" data-ig-act="edit" type="button">✏️ एडिट</button>
            <button class="ig-action-btn" data-ig-view="analytics" type="button">📊 प्रदर्शन</button>
            <button class="ig-action-btn" data-ig-act="logout" type="button">🚪 लॉगआउट</button>
          </div>

          <div class="ig-highlights-wrap" aria-label="विषयवार प्रगति">${highlightsHtml}</div>

          <div class="ig-tabs-bar" role="tablist">
            <button class="ig-tab-btn ${igProfileTab === "tools" ? "active" : ""}" data-ig-tab="tools" type="button">▦ स्टडी हब</button>
            <button class="ig-tab-btn ${igProfileTab === "streak" ? "active" : ""}" data-ig-tab="streak" type="button">📅 7-दिन स्ट्रीक</button>
            <button class="ig-tab-btn ${igProfileTab === "history" ? "active" : ""}" data-ig-tab="history" type="button">📜 टेस्ट इतिहास</button>
          </div>

          <div class="ig-tab-panel">${tabBodyHtml}</div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-ig-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        igProfileTab = btn.dataset.igTab || "tools";
        renderProfileView();
      });
    });
    root.querySelectorAll("[data-ig-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.igView));
    });
    root.querySelectorAll("[data-ig-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.activeSubject = normalizeSubjectId(btn.dataset.igSub);
        saveState();
        switchView("home");
      });
    });
    root.querySelectorAll("[data-ig-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.igAct;
        if (act === "edit") openProfileModal();
        else if (act === "install") triggerPwaInstall();
        else if (act === "notice") openBroadcastPopup(null);
        else if (act === "help") openHelpModal();
        else if (act === "logout" && $("logout-btn")) $("logout-btn").click();
      });
    });
  }

  function renderProfileSummaryCard() {
    const card = $("profile-summary-card");
    if (!card) return;
    const user = window.CLOUD_AUTH ? window.CLOUD_AUTH.getCurrentUser() : null;
    const sum = getComputedStudySummary();
    const displayName = (appState.profile && appState.profile.name) || (user && user.displayName) || "विद्यार्थी";
    const email = (user && user.email) || "";
    const favLabel = SUBJECT_LABELS[appState.profile.favSubject] || SUBJECT_LABELS.stat;
    const bio = (appState.profile.bio || "").trim();
    const avatarHtml =
      user && user.photoURL && /^https?:\/\//i.test(user.photoURL)
        ? `<img src="${escapeHtml(user.photoURL)}" alt="" referrerpolicy="no-referrer" />`
        : escapeHtml(displayName.trim().charAt(0).toUpperCase() || "S");
    const weekChipsHtml = buildWeekStreakChipsHtml(sum.activeDates);

    card.innerHTML = `
      <div class="profile-banner">
        <div class="profile-identity">
          <div class="profile-avatar-lg">${avatarHtml}</div>
          <div>
            <strong style="font-size:1.05rem;">${currentUid && getFirstPlaceUid() === currentUid ? '<span class="star-prefix">⭐</span>' : ""}${escapeHtml(displayName)}</strong>
            ${currentUid && getFirstPlaceUid() === currentUid ? '<span class="first-place-star">⭐ प्रथम स्थान (#1)</span>' : ""}
            ${email ? `<div class="muted-text" style="font-size:0.8rem;">${escapeHtml(email)}</div>` : ""}
            <div class="profile-badges-row">
              <span class="presence-pill online">🟢 ऑनलाइन</span>
              <span class="chat-mini-badge">🏆 साप्ताहिक ${appState.weeklyXp || 0} XP</span>
              <span class="chat-mini-badge">${appState.xp} कुल XP · ${escapeHtml(getRankTitle(appState.xp))}</span>
              <span class="chat-mini-badge">${favLabel}</span>
            </div>
            ${bio ? `<div class="muted-text" style="font-size:0.8rem;margin-top:4px;">📝 ${escapeHtml(bio)}</div>` : ""}
          </div>
        </div>
      </div>

      <div class="profile-stat-grid">
        <div class="profile-stat-box streak-box">
          <strong>🔥 ${sum.streak} दिन</strong>
          <span>डेली लॉगिन स्ट्रीक</span>
          <small>सर्वश्रेष्ठ ${sum.bestStreak} दिन · कुल ${sum.totalLoginDays} दिन लॉगिन</small>
        </div>
        <div class="profile-stat-box">
          <strong>⏱️ ${escapeHtml(formatReadableTime(sum.totalTimeSec))}</strong>
          <span>कुल क्विज़ व टेस्ट समय</span>
          <small>औसत ${escapeHtml(formatReadableTime(sum.avgTimeSec))} / टेस्ट</small>
        </div>
        <div class="profile-stat-box">
          <strong>📝 ${sum.totalQuizCount} बार</strong>
          <span>दिए गए क्विज़ व टेस्ट</span>
          <small>अभ्यास : ${sum.practiceCount} · परीक्षा : ${sum.examCount}</small>
        </div>
        <div class="profile-stat-box">
          <strong>🎯 ${sum.avgPct}%</strong>
          <span>औसत स्कोर (लक्ष्य ${appState.profile.targetPct}%)</span>
          <small>सर्वश्रेष्ठ ${sum.bestPct}% · ${appState.masteredMcqIds.length} MCQ हल</small>
        </div>
      </div>

      <div class="streak-week-wrap">
        <div class="streak-week-title">
          <span>📅 पिछले 7 दिनों की डेली लॉगिन स्ट्रीक</span>
          <span class="muted-text">${sum.streak >= 2 ? "शानदार निरंतरता!" : "रोज़ लॉगिन कर स्ट्रीक बढ़ाएँ!"}</span>
        </div>
        <div class="streak-week-row">${weekChipsHtml}</div>
      </div>
    `;
  }

  function openProfileModal() {
    $("inp-student-name").value = appState.profile.name || "";
    $("inp-target-pct").value = appState.profile.targetPct || 90;
    if ($("inp-fav-subject")) $("inp-fav-subject").value = appState.profile.favSubject || "stat";
    if ($("inp-student-bio")) $("inp-student-bio").value = appState.profile.bio || "";
    renderProfileSummaryCard();
    $("profile-modal").classList.remove("hidden");
  }

  // ---------- Student-to-Student Discussion Chat Room ----------
  const CHAT_CHANNEL_META = {
    general: { label: "💬 सामान्य", cls: "" },
    stat: { label: "📊 सांख्यिकी", cls: "ch-stat" },
    acc: { label: "📒 अकाउंट्स", cls: "ch-acc" },
    eco: { label: "📈 अर्थशास्त्र", cls: "ch-eco" },
    ba: { label: "🏢 B.A.", cls: "ch-ba" },
  };

  function stripHtmlToPlain(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = String(html || "");
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  function updateChatUnreadBadge() {
    const badge = $("nav-chat-unread");
    if (!badge) return;
    if (studentChatUnread > 0) {
      badge.textContent = studentChatUnread > 9 ? "9+" : String(studentChatUnread);
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  function handleStudentChatsSnapshot(msgs) {
    const prevIds = new Set(studentChatsCache.map((m) => m.id));
    studentChatsCache = Array.isArray(msgs) ? msgs : [];
    if (currentView === "chat") {
      studentChatUnread = 0;
      studentChatLastSeenMs = Date.now();
    } else {
      const newlyArrived = studentChatsCache.filter((m) => {
        if (prevIds.has(m.id)) return false;
        if (m.uid === currentUid) return false;
        const ms = tsToMillisLocal(m.createdAt);
        return ms === 0 || ms > studentChatLastSeenMs;
      }).length;
      if (newlyArrived > 0) {
        studentChatUnread += newlyArrived;
      }
    }
    updateChatUnreadBadge();
    if (currentView === "chat") renderStudentChatView();
  }

  function renderChatComposerBanners() {
    const repBanner = $("chat-reply-banner");
    const repText = $("chat-reply-text");
    if (repBanner && repText) {
      if (studentChatReplyTo) {
        repText.textContent = `↩ जवाब दे रहे हैं — ${studentChatReplyTo.senderName}: "${studentChatReplyTo.snippet}"`;
        repBanner.classList.remove("hidden");
      } else {
        repBanner.classList.add("hidden");
      }
    }
    const qBanner = $("chat-qref-banner");
    const qText = $("chat-qref-text");
    if (qBanner && qText) {
      if (studentChatQuestionRef) {
        qText.textContent = `📌 प्रश्न संदर्भ जुड़ा : ${studentChatQuestionRef}`;
        qBanner.classList.remove("hidden");
      } else {
        qBanner.classList.add("hidden");
      }
    }
  }

  function renderStudentChatView() {
    const listEl = $("student-chat-list");
    if (!listEl) return;

    renderChatComposerBanners();
    if ($("chat-cnt-all")) $("chat-cnt-all").textContent = String(studentChatsCache.length);

    document.querySelectorAll("[data-chat-channel]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.chatChannel === studentChatChannelFilter);
    });

    const q = (studentChatSearch || "").trim().toLowerCase();
    const filtered = studentChatsCache.filter((m) => {
      if (studentChatChannelFilter !== "all" && m.channel !== studentChatChannelFilter) return false;
      if (q) {
        const hay = `${m.senderName || ""} ${m.text || ""} ${m.questionRef || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">इस कक्ष में अभी कोई चर्चा नहीं है। पहला प्रश्न या संदेश नीचे से लिखकर बातचीत शुरू करें! 💬</div>';
      return;
    }

    const isAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isVerifiedAdmin());
    const topLeaderUid = getFirstPlaceUid();
    listEl.innerHTML = filtered
      .map((m) => {
        const isMine = Boolean(currentUid && m.uid === currentUid);
        const isTopLeader = Boolean(topLeaderUid && m.uid === topLeaderUid);
        const chMeta = CHAT_CHANNEL_META[m.channel] || CHAT_CHANNEL_META.general;
        const canDelete = isMine || isAdmin;
        const timeStr = m.createdAt ? formatAdminDate(m.createdAt) : "अभी";
        const snippet = String(m.text || "").replace(/\s+/g, " ").trim().slice(0, 75);
        return `
          <div class="chat-msg-row ${isMine ? "is-mine" : ""}">
            <article class="chat-bubble ${m.isAdminSender ? "is-admin" : ""}">
              <div class="chat-bubble-head">
                <div class="chat-author-group">
                  <span class="chat-author-name">${isTopLeader ? '<span class="star-prefix">⭐</span>' : ""}${escapeHtml(m.senderName || "छात्र")}</span>
                  ${isTopLeader ? '<span class="first-place-star">⭐ #1</span>' : ""}
                  ${m.isAdminSender ? '<span class="chat-mini-badge admin">👑 एडमिन</span>' : ""}
                  ${Number(m.senderStreak) > 0 ? `<span class="chat-mini-badge streak">🔥 ${Number(m.senderStreak)}</span>` : ""}
                  ${m.senderRank ? `<span class="chat-mini-badge">${escapeHtml(m.senderRank)}</span>` : ""}
                </div>
                <span class="chat-mini-badge ${chMeta.cls}">${chMeta.label}</span>
              </div>
              ${m.questionRef ? `<div class="chat-qref-tag">📌 ${escapeHtml(m.questionRef)}</div>` : ""}
              ${m.replyPreview ? `<div class="chat-reply-quote">↩ ${escapeHtml(m.replyPreview)}</div>` : ""}
              <div class="chat-msg-text">${escapeHtml(m.text)}</div>
              <div class="chat-bubble-foot">
                <span>${escapeHtml(timeStr)}</span>
                <div class="chat-bubble-actions">
                  <button class="chat-link-action chat-reply-btn" data-msg-id="${escapeHtml(m.id)}" data-sender="${escapeHtml(m.senderName || "छात्र")}" data-snippet="${escapeHtml(snippet)}" type="button">
                    ↩ जवाब दें
                  </button>
                  ${
                    canDelete
                      ? `<button class="chat-link-action danger chat-del-btn" data-msg-id="${escapeHtml(m.id)}" type="button">🗑️ हटाएँ</button>`
                      : ""
                  }
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll(".chat-reply-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        studentChatReplyTo = {
          id: btn.dataset.msgId,
          senderName: btn.dataset.sender || "छात्र",
          snippet: btn.dataset.snippet || "",
        };
        renderChatComposerBanners();
        if ($("chat-msg-input")) $("chat-msg-input").focus();
      });
    });

    listEl.querySelectorAll(".chat-del-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!window.CLOUD_AUTH || typeof window.CLOUD_AUTH.deleteStudentChatMessage !== "function") return;
        try {
          await window.CLOUD_AUTH.deleteStudentChatMessage(btn.dataset.msgId);
          showToast("संदेश हटाया गया।");
          if (typeof window.CLOUD_AUTH.fetchStudentChats === "function") {
            const list = await window.CLOUD_AUTH.fetchStudentChats(80);
            handleStudentChatsSnapshot(list);
          }
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    });

    listEl.scrollTop = listEl.scrollHeight;
  }

  function openQuestionInStudentChat(q) {
    if (!q) return;
    const subName = subjectById.get(q.subject)?.name || "कक्षा 12";
    studentChatQuestionRef = `${subName} · ${q.chapterTitle} · प्र. ${q.no}`;
    const sendCh = $("chat-send-channel");
    if (sendCh && subjectById.has(q.subject)) {
      sendCh.value = q.subject;
    }
    studentChatChannelFilter = "all";
    const inp = $("chat-msg-input");
    if (inp && !inp.value.trim()) {
      const plainQ = stripHtmlToPlain(q.qHtml).slice(0, 120);
      inp.value = `❓ इस प्रश्न में मदद चाहिए: "${plainQ}" — कृपया सही विधि समझाएँ?`;
    }
    switchView("chat");
    setTimeout(() => {
      if ($("chat-msg-input")) $("chat-msg-input").focus();
    }, 60);
  }

  function bindStudentChatEvents() {
    document.querySelectorAll("[data-chat-channel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        studentChatChannelFilter = btn.dataset.chatChannel || "all";
        if (studentChatChannelFilter !== "all" && $("chat-send-channel")) {
          $("chat-send-channel").value = studentChatChannelFilter;
        }
        renderStudentChatView();
      });
    });

    if ($("chat-search-input")) {
      $("chat-search-input").addEventListener("input", () => {
        studentChatSearch = $("chat-search-input").value || "";
        renderStudentChatView();
      });
    }

    if ($("chat-refresh-btn")) {
      $("chat-refresh-btn").addEventListener("click", async () => {
        if (!window.CLOUD_AUTH || typeof window.CLOUD_AUTH.fetchStudentChats !== "function") return;
        try {
          const list = await window.CLOUD_AUTH.fetchStudentChats(80);
          handleStudentChatsSnapshot(list);
          showToast("चर्चा कक्ष ताज़ा हुआ!");
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        }
      });
    }

    if ($("chat-cancel-reply-btn")) {
      $("chat-cancel-reply-btn").addEventListener("click", () => {
        studentChatReplyTo = null;
        renderChatComposerBanners();
      });
    }
    if ($("chat-cancel-qref-btn")) {
      $("chat-cancel-qref-btn").addEventListener("click", () => {
        studentChatQuestionRef = "";
        renderChatComposerBanners();
      });
    }

    document.querySelectorAll(".chat-tpl-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inp = $("chat-msg-input");
        if (!inp) return;
        const prefix = btn.dataset.tpl || "";
        inp.value = inp.value ? `${prefix}${inp.value}` : prefix;
        inp.focus();
      });
    });

    if ($("student-chat-form")) {
      $("student-chat-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const inp = $("chat-msg-input");
        const txt = (inp && inp.value ? inp.value : "").trim();
        if (!txt) {
          showToast("कृपया चर्चा संदेश लिखें।");
          return;
        }
        const btn = $("chat-send-btn");
        if (btn) btn.disabled = true;
        try {
          const user = window.CLOUD_AUTH ? window.CLOUD_AUTH.getCurrentUser() : null;
          const senderName =
            (appState.profile && appState.profile.name) ||
            (user && user.displayName) ||
            (user && user.email ? user.email.split("@")[0] : "छात्र");
          const sum = getComputedStudySummary();
          const channel = $("chat-send-channel") ? $("chat-send-channel").value : "general";
          const replyToId = studentChatReplyTo ? studentChatReplyTo.id : "";
          const replyPreview = studentChatReplyTo
            ? `${studentChatReplyTo.senderName}: ${studentChatReplyTo.snippet}`.slice(0, 220)
            : "";

          await window.CLOUD_AUTH.sendStudentChatMessage({
            senderName,
            senderRank: getRankTitle(appState.xp),
            senderStreak: sum.streak,
            channel,
            questionRef: studentChatQuestionRef,
            replyToId,
            replyPreview,
            text: txt,
          });
          if (inp) inp.value = "";
          studentChatReplyTo = null;
          studentChatQuestionRef = "";
          renderChatComposerBanners();
          if (typeof window.CLOUD_AUTH.fetchStudentChats === "function") {
            const list = await window.CLOUD_AUTH.fetchStudentChats(80);
            handleStudentChatsSnapshot(list);
          }
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }
  }

  // ---------- Weekly XP Scoreboard & Sunday 12 AM IST Auto-Reset ----------
  function formatResetCountdown(remMs) {
    const secTotal = Math.max(0, Math.floor(remMs / 1000));
    const days = Math.floor(secTotal / 86400);
    const hrs = Math.floor((secTotal % 86400) / 3600);
    const mins = Math.floor((secTotal % 3600) / 60);
    const secs = secTotal % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return days > 0
      ? `⏳ रीसेट: ${days} दिन ${pad(hrs)} घं ${pad(mins)} मि ${pad(secs)} से`
      : `⏳ रीसेट: ${pad(hrs)} घं ${pad(mins)} मि ${pad(secs)} से`;
  }

  function buildLeaderboardSyncPayload() {
    ensureCurrentWeekState();
    const user = window.CLOUD_AUTH ? window.CLOUD_AUTH.getCurrentUser() : null;
    if (!user) return null;
    const sum = getComputedStudySummary();
    const displayName =
      (appState.profile && appState.profile.name) ||
      user.displayName ||
      (user.email ? user.email.split("@")[0] : "छात्र");
    const fav = normalizeSubjectId(appState.profile && appState.profile.favSubject);
    return {
      displayName,
      rankTitle: getRankTitle(appState.xp),
      favSubject: fav,
      streakCount: sum.streak,
      totalXp: Math.max(0, Math.trunc(Number(appState.xp) || 0)),
      weeklyXp: Math.max(0, Math.trunc(Number(appState.weeklyXp) || 0)),
      weekKey: appState.weekKey,
      totalTests: sum.totalQuizCount,
    };
  }

  function syncMyLeaderboardToCloud() {
    if (!window.CLOUD_AUTH || typeof window.CLOUD_AUTH.syncLeaderboardEntry !== "function") return;
    const payload = buildLeaderboardSyncPayload();
    if (!payload) return;
    window.CLOUD_AUTH.syncLeaderboardEntry(payload).catch(() => {});
  }

  function parseStateJsonSafe(raw) {
    if (typeof raw !== "string" || raw.length < 2) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function buildLeaderboardEntryFromUserDoc(u) {
    const uid = String((u && (u.uid || u.id)) || "").trim().slice(0, 128);
    if (!uid) return null;
    const curWeek = getIstWeekInfo().weekKey;
    const st = parseStateJsonSafe(u.stateJson);
    const totalXp = Math.max(0, Math.trunc(Number(u.xp) || 0));
    const weeklyXp =
      st && st.weekKey === curWeek
        ? Math.max(0, Math.trunc(Number(st.weeklyXp) || 0))
        : !st || !st.weekKey
        ? totalXp
        : 0;
    const fav = normalizeSubjectId(st && st.profile ? st.profile.favSubject : "stat");
    const streakCount = Math.max(0, Math.trunc(Number(u.streakCount ?? st?.streak?.current) || 0));
    const totalTests = Math.max(0, Math.trunc(Number(u.totalTests) || 0));
    const displayName = String(u.displayName || "अनाम छात्र").trim().slice(0, 80) || "अनाम छात्र";
    return {
      uid,
      displayName,
      rankTitle: String(u.rankTitle || getRankTitle(totalXp)).trim().slice(0, 80),
      favSubject: fav,
      streakCount,
      totalXp,
      weeklyXp,
      weekKey: curWeek,
      totalTests,
    };
  }

  async function syncAllAdminUsersToLeaderboard(usersList, forceAll = false) {
    if (!window.CLOUD_AUTH || !window.CLOUD_AUTH.isVerifiedAdmin()) return 0;
    const users = Array.isArray(usersList) ? usersList : [];
    if (users.length === 0) return 0;
    const existingByUid = new Map((leaderboardCache || []).map((r) => [String(r.uid || r.id || ""), r]));
    const curWeek = getIstWeekInfo().weekKey;
    const toWrite = [];

    users.forEach((u) => {
      const entry = buildLeaderboardEntryFromUserDoc(u);
      if (!entry) return;
      const prev = existingByUid.get(entry.uid);
      const prevSameWeek = prev && prev.weekKey === curWeek;
      if (prevSameWeek) {
        entry.weeklyXp = Math.max(Number(prev.weeklyXp) || 0, entry.weeklyXp);
      }
      if (forceAll || !prev || prev.displayName !== entry.displayName) {
        toWrite.push(entry);
        existingByUid.set(entry.uid, { ...entry, updatedAt: Date.now() });
      }
    });

    if (toWrite.length > 0) {
      leaderboardCache = Array.from(existingByUid.values());
      if (typeof window.CLOUD_AUTH.backfillLeaderboardEntries === "function") {
        await window.CLOUD_AUTH.backfillLeaderboardEntries(toWrite);
      }
      refreshAllStarViews();
    }
    return toWrite.length;
  }

  function getEffectiveTopConfig() {
    const info = getIstWeekInfo();
    const cfg = scoreboardConfigCache;
    const emptySlots = () => ({
      1: { uid: "", name: "", sub: "stat" },
      2: { uid: "", name: "", sub: "stat" },
      3: { uid: "", name: "", sub: "stat" },
    });
    if (!cfg || cfg.weekKey !== info.weekKey) {
      return { mode: "auto", slots: emptySlots() };
    }
    if (cfg.mode === "none") {
      return { mode: "none", slots: emptySlots() };
    }
    if (cfg.mode === "manual") {
      const norm = (uid, name, sub) => ({
        uid: String(uid || "").trim(),
        name: String(name || "छात्र").trim() || "छात्र",
        sub: normalizeSubjectId(sub),
      });
      const slots = {
        1: norm(cfg.top1Uid || cfg.starUid, cfg.top1Name || cfg.starName, cfg.top1Sub || cfg.starFavSubject),
        2: norm(cfg.top2Uid, cfg.top2Name, cfg.top2Sub),
        3: norm(cfg.top3Uid, cfg.top3Name, cfg.top3Sub),
      };
      if (!slots[1].uid && !slots[2].uid && !slots[3].uid) {
        return { mode: "auto", slots: emptySlots() };
      }
      return { mode: "manual", slots };
    }
    return { mode: "auto", slots: emptySlots() };
  }

  async function applyAdminStarAction(cfgInput, toastMsg) {
    if (!window.CLOUD_AUTH || !window.CLOUD_AUTH.isVerifiedAdmin()) {
      showToast("⭐ रैंक व स्टार बदलने के लिए एडमिन Google साइन-इन आवश्यक है।");
      return;
    }
    const payload = {
      mode: cfgInput.mode || "auto",
      top1Uid: cfgInput.top1Uid || "",
      top1Name: cfgInput.top1Name || "",
      top1Sub: cfgInput.top1Sub || "stat",
      top2Uid: cfgInput.top2Uid || "",
      top2Name: cfgInput.top2Name || "",
      top2Sub: cfgInput.top2Sub || "stat",
      top3Uid: cfgInput.top3Uid || "",
      top3Name: cfgInput.top3Name || "",
      top3Sub: cfgInput.top3Sub || "stat",
      weekKey: getIstWeekInfo().weekKey,
    };
    try {
      await window.CLOUD_AUTH.setScoreboardStarConfig(payload);
      scoreboardConfigCache = payload;
      refreshAllStarViews();
      showToast(toastMsg);
    } catch (err) {
      showToast(window.CLOUD_AUTH.translateAuthError(err));
    }
  }

  function setAdminTopRankSlot(rankPos, uid, name, favSubject) {
    const pos = Number(rankPos);
    if (![1, 2, 3].includes(pos) || !uid) return Promise.resolve();
    const eff = getEffectiveTopConfig();
    const slots = {
      1: eff.mode === "manual" ? { ...eff.slots[1] } : { uid: "", name: "", sub: "stat" },
      2: eff.mode === "manual" ? { ...eff.slots[2] } : { uid: "", name: "", sub: "stat" },
      3: eff.mode === "manual" ? { ...eff.slots[3] } : { uid: "", name: "", sub: "stat" },
    };
    const cleanName = String(name || "छात्र").trim() || "छात्र";
    const sub = normalizeSubjectId(favSubject);
    const togglingOff = slots[pos].uid === uid;

    [1, 2, 3].forEach((p) => {
      if (slots[p].uid === uid) slots[p] = { uid: "", name: "", sub: "stat" };
    });
    if (!togglingOff) {
      slots[pos] = { uid, name: cleanName, sub };
    }
    const hasAny = Boolean(slots[1].uid || slots[2].uid || slots[3].uid);
    const nextMode = hasAny ? "manual" : "auto";
    const toastMsg = togglingOff
      ? `✖ ${cleanName} से #${pos} पिन हटाया गया।`
      : pos === 1
      ? `⭐ ${cleanName} को #1 (प्रथम स्थान) पर पिन किया गया!`
      : `🏅 ${cleanName} को #${pos} स्थान पर सेट किया गया!`;

    return applyAdminStarAction(
      {
        mode: nextMode,
        top1Uid: slots[1].uid,
        top1Name: slots[1].name,
        top1Sub: slots[1].sub,
        top2Uid: slots[2].uid,
        top2Name: slots[2].name,
        top2Sub: slots[2].sub,
        top3Uid: slots[3].uid,
        top3Name: slots[3].name,
        top3Sub: slots[3].sub,
      },
      toastMsg
    );
  }

  function giveAdminStarToStudent(uid, name, favSubject) {
    return setAdminTopRankSlot(1, uid, name, favSubject);
  }

  function removeAdminStar() {
    return applyAdminStarAction(
      { mode: "none" },
      "✖ लीडरबोर्ड से ⭐ स्टार व टॉप #1-#3 पिन हटाए गए।"
    );
  }

  function enableAutoStarMode() {
    return applyAdminStarAction(
      { mode: "auto" },
      "🤖 साप्ताहिक XP के अनुसार ऑटो #1-#3 रैंकिंग चालू की गई!"
    );
  }

  function buildRankPickButtonsHtml(uid, name, favSub, pinnedRank, disabled) {
    const disAttr = disabled ? "disabled" : "";
    const mkBtn = (pos, label, activeCls) =>
      `<button class="rank-pick-btn ${pinnedRank === pos ? activeCls : ""}" data-rank-pos="${pos}" data-uid="${escapeHtml(uid)}" data-name="${escapeHtml(name)}" data-sub="${escapeHtml(favSub)}" type="button" ${disAttr} title="${pinnedRank === pos ? `#${pos} पिन हटाएँ` : `लीडरबोर्ड पर #${pos} बनाएँ`}">${label}</button>`;
    return `<div class="rank-pick-group">${mkBtn(1, "⭐ #1", "active-r1")}${mkBtn(2, "#2", "active-r2")}${mkBtn(3, "#3", "active-r3")}</div>`;
  }

  function bindRankPickButtons(container, onAfterAction) {
    if (!container) return;
    container.querySelectorAll(".rank-pick-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await setAdminTopRankSlot(Number(btn.dataset.rankPos), btn.dataset.uid, btn.dataset.name, btn.dataset.sub);
        if (typeof onAfterAction === "function") onAfterAction();
      });
    });
  }

  function refreshAllStarViews() {
    updateNavCounts();
    renderHomeLeaderStrip();
    if (currentView === "scoreboard") renderScoreboardView();
    if (currentView === "chat") renderStudentChatView();
    if (currentView === "admin") {
      renderAdminStarBanner();
      renderAdminTable();
    }
  }

  function renderAdminStarControlBox(container) {
    if (!container) return;
    const isAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser());
    if (!isAdmin) {
      container.classList.add("hidden");
      container.innerHTML = "";
      return;
    }
    container.classList.remove("hidden");
    const eff = getEffectiveTopConfig();
    const rows = getNormalizedLeaderboardRows();
    const top1 = rows[0];
    const isVerified = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isVerifiedAdmin());
    let statusHtml = "";

    if (eff.mode === "manual") {
      const picks = [1, 2, 3]
        .filter((p) => eff.slots[p].uid)
        .map((p) => `<span class="first-place-star" style="margin-left:4px;">${p === 1 ? "🥇 ⭐" : p === 2 ? "🥈" : "🥉"} #${p} ${escapeHtml(eff.slots[p].name)}</span>`)
        .join("");
      statusHtml = `👑 <strong>एडमिन रैंक नियंत्रण :</strong> ${picks}`;
    } else if (eff.mode === "none") {
      statusHtml = `🚫 <strong>स्टार हटा हुआ है :</strong> अभी किसी छात्र पर ⭐ या #1-#3 पिन नहीं है।`;
    } else if (top1 && top1.isFirstPlace) {
      statusHtml = `🤖 <strong>ऑटो #1 स्टार :</strong> सर्वाधिक साप्ताहिक XP पर <span class="first-place-star" style="margin-left:4px;">⭐ ${escapeHtml(top1.displayName)}</span>`;
    } else {
      statusHtml = `🤖 <strong>ऑटो मोड :</strong> नीचे किसी भी छात्र के सामने <strong>⭐ #1 / #2 / #3</strong> दबाकर टॉप 3 तय करें!`;
    }

    container.innerHTML = `
      <div>${statusHtml}</div>
      <div class="admin-star-actions">
        ${
          isVerified
            ? `<button class="btn btn-outline btn-sm sb-admin-sync-all-btn" type="button">📥 सभी छात्र सिंक करें</button>`
            : ""
        }
        ${
          (top1 && top1.isFirstPlace) || eff.mode === "manual"
            ? `<button class="btn btn-danger btn-sm sb-admin-clear-btn" type="button">✖ स्टार / पिन हटाएँ</button>`
            : ""
        }
        ${
          eff.mode !== "auto"
            ? `<button class="btn btn-outline btn-sm sb-admin-auto-btn" type="button">🤖 ऑटो XP #1 चालू करें</button>`
            : ""
        }
      </div>
    `;
    const syncAllBtn = container.querySelector(".sb-admin-sync-all-btn");
    if (syncAllBtn) {
      syncAllBtn.addEventListener("click", async () => {
        syncAllBtn.disabled = true;
        try {
          const users = await window.CLOUD_AUTH.fetchAllUsersForAdmin();
          adminUsersCache = users || [];
          const count = await syncAllAdminUsersToLeaderboard(adminUsersCache, true);
          showToast(`✅ ${count} छात्रों (ऑफ़लाइन सहित) का स्कोरबोर्ड सिंक हुआ!`);
        } catch (err) {
          showToast(window.CLOUD_AUTH.translateAuthError(err));
        } finally {
          syncAllBtn.disabled = false;
        }
      });
    }
    const clearBtn = container.querySelector(".sb-admin-clear-btn");
    if (clearBtn) clearBtn.addEventListener("click", () => removeAdminStar());
    const autoBtn = container.querySelector(".sb-admin-auto-btn");
    if (autoBtn) autoBtn.addEventListener("click", () => enableAutoStarMode());
  }

  function renderAdminStarBanner() {
    renderAdminStarControlBox($("admin-star-banner"));
  }

  function getNormalizedLeaderboardRows() {
    const info = getIstWeekInfo();
    const byUid = new Map();

    (leaderboardCache || []).forEach((raw) => {
      const uid = String((raw && (raw.uid || raw.id)) || "").trim();
      if (!uid) return;
      const isCurWeek = raw.weekKey === info.weekKey;
      byUid.set(uid, {
        uid,
        displayName: String(raw.displayName || "अनाम छात्र"),
        rankTitle: String(raw.rankTitle || "नया विद्यार्थी"),
        favSubject: raw.favSubject || "stat",
        streakCount: Math.max(0, Number(raw.streakCount) || 0),
        totalXp: Math.max(0, Math.trunc(Number(raw.totalXp) || 0)),
        weeklyXp: isCurWeek ? Math.max(0, Math.trunc(Number(raw.weeklyXp) || 0)) : 0,
        totalTests: Math.max(0, Number(raw.totalTests) || 0),
        updatedMs: tsToMillisLocal(raw.updatedAt),
      });
    });

    (adminUsersCache || []).forEach((u) => {
      const entry = buildLeaderboardEntryFromUserDoc(u);
      if (!entry || byUid.has(entry.uid)) return;
      byUid.set(entry.uid, {
        ...entry,
        updatedMs: tsToMillisLocal(u.updatedAt),
      });
    });

    if (currentUid) {
      const mine = buildLeaderboardSyncPayload();
      if (mine) {
        const existing = byUid.get(currentUid);
        byUid.set(currentUid, {
          uid: currentUid,
          displayName: mine.displayName,
          rankTitle: mine.rankTitle,
          favSubject: mine.favSubject,
          streakCount: mine.streakCount,
          totalXp: mine.totalXp,
          weeklyXp: mine.weeklyXp,
          totalTests: mine.totalTests,
          updatedMs: existing ? existing.updatedMs : Date.now(),
        });
      }
    }

    const eff = getEffectiveTopConfig();
    const pinnedMap = new Map();
    const pinnedUids = new Set();

    if (eff.mode === "manual") {
      [1, 2, 3].forEach((pos) => {
        const slot = eff.slots[pos];
        if (!slot || !slot.uid || pinnedUids.has(slot.uid)) return;
        if (!byUid.has(slot.uid)) {
          byUid.set(slot.uid, {
            uid: slot.uid,
            displayName: slot.name || "स्टार छात्र",
            rankTitle: pos === 1 ? "एडमिन चयनित ⭐" : `एडमिन #${pos}`,
            favSubject: slot.sub || "stat",
            streakCount: 0,
            totalXp: 0,
            weeklyXp: 0,
            totalTests: 0,
            updatedMs: 0,
          });
        }
        pinnedUids.add(slot.uid);
        pinnedMap.set(pos, { ...byUid.get(slot.uid), pinnedRank: pos });
      });
    }

    const unpinned = Array.from(byUid.values())
      .filter((r) => !pinnedUids.has(r.uid))
      .sort((a, b) => {
        if (b.weeklyXp !== a.weeklyXp) return b.weeklyXp - a.weeklyXp;
        if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp;
        if (b.streakCount !== a.streakCount) return b.streakCount - a.streakCount;
        return a.displayName.localeCompare(b.displayName, "hi");
      });

    const totalLen = byUid.size;
    const ordered = [];
    for (let idx = 0; idx < totalLen; idx += 1) {
      const pos = idx + 1;
      if (pos <= 3 && pinnedMap.has(pos)) {
        ordered.push(pinnedMap.get(pos));
      } else if (unpinned.length > 0) {
        ordered.push({ ...unpinned.shift(), pinnedRank: 0 });
      }
    }

    return ordered.map((row, idx) => {
      const pos = idx + 1;
      const isStar =
        eff.mode === "none"
          ? false
          : eff.mode === "manual" && eff.slots[1].uid
          ? row.uid === eff.slots[1].uid
          : pos === 1 && row.weeklyXp > 0;
      return {
        ...row,
        rank: pos,
        isFirstPlace: isStar,
        adminPinnedRank: eff.mode === "manual" ? Number(row.pinnedRank) || 0 : 0,
        starSource: isStar ? (eff.mode === "manual" && eff.slots[1].uid === row.uid ? "admin" : "auto") : "",
      };
    });
  }

  function getFirstPlaceLeader() {
    const rows = getNormalizedLeaderboardRows();
    return rows.length > 0 && rows[0].isFirstPlace ? rows[0] : null;
  }

  function getFirstPlaceUid() {
    const leader = getFirstPlaceLeader();
    return leader ? leader.uid : null;
  }

  function renderHomeLeaderStrip() {
    const strip = $("home-leader-strip");
    if (!strip) return;
    if (!currentUid) {
      strip.classList.add("hidden");
      return;
    }
    const leader = getFirstPlaceLeader();
    const rows = getNormalizedLeaderboardRows();
    const myRow = rows.find((r) => r.uid === currentUid);
    strip.classList.remove("hidden");

    if (leader) {
      const isMe = leader.uid === currentUid;
      strip.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span>🏆</span>
          <strong>साप्ताहिक #1 लीडर :</strong>
          <span class="first-place-star" style="margin-left:0;">⭐ ${escapeHtml(leader.displayName)}</span>
          <span class="chat-mini-badge">${leader.weeklyXp} साप्ताहिक XP</span>
          ${isMe ? '<span class="presence-pill online">👑 आप अभी #1 पर हैं!</span>' : myRow ? `<span class="muted-text" style="font-size:0.84rem;">आपका स्थान #${myRow.rank} (${myRow.weeklyXp} XP)</span>` : ""}
        </div>
        <span class="text-link-btn" style="text-decoration:none;">पूरा स्कोरबोर्ड देखें →</span>
      `;
    } else {
      strip.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span>🏆</span>
          <strong>साप्ताहिक स्कोरबोर्ड (नया सप्ताह शुरू · 0 XP)</strong>
          <span class="muted-text" style="font-size:0.84rem;">अभी टेस्ट पूरा करें और अपने नाम के आगे ⭐ पाएँ!</span>
        </div>
        <span class="text-link-btn" style="text-decoration:none;">स्कोरबोर्ड खोलें →</span>
      `;
    }
  }

  function renderScoreboardView() {
    ensureCurrentWeekState();
    const info = getIstWeekInfo();
    const countdownEl = $("scoreboard-reset-countdown");
    if (countdownEl) countdownEl.textContent = formatResetCountdown(info.remainingMs);
    const weekLbl = $("scoreboard-week-label");
    if (weekLbl) weekLbl.textContent = `सप्ताह : ${info.rangeLabel} (हर रविवार रात 12:00 बजे रीसेट)`;

    renderAdminStarControlBox($("scoreboard-admin-controls"));

    const rows = getNormalizedLeaderboardRows();
    const eff = getEffectiveTopConfig();
    const leader = rows.length > 0 && rows[0].isFirstPlace ? rows[0] : null;
    const isAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isAdminUser());
    const isVerifiedAdmin = Boolean(window.CLOUD_AUTH && window.CLOUD_AUTH.isVerifiedAdmin());

    const spotEl = $("scoreboard-spotlight");
    if (spotEl) {
      if (leader) {
        const subLabel = SUBJECT_LABELS[leader.favSubject] || SUBJECT_LABELS.stat;
        const starTag = leader.starSource === "admin" ? "⭐ एडमिन चयनित (#1)" : "⭐ प्रथम स्थान (#1)";
        spotEl.classList.remove("is-empty");
        spotEl.innerHTML = `
          <div class="spotlight-main">
            <div class="spotlight-crown" aria-hidden="true">👑</div>
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong style="font-size:1.15rem;"><span class="star-prefix">⭐</span>${escapeHtml(leader.displayName)}</strong>
                <span class="first-place-star">${starTag}</span>
              </div>
              <div class="profile-badges-row" style="margin-top:5px;">
                <span class="chat-mini-badge">${escapeHtml(leader.rankTitle || "विद्यार्थी")}</span>
                <span class="chat-mini-badge">${subLabel}</span>
                ${leader.streakCount > 0 ? `<span class="chat-mini-badge streak">🔥 ${leader.streakCount} दिन</span>` : ""}
              </div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="spotlight-xp-badge">
              <strong>⭐ ${leader.weeklyXp} XP</strong>
              <span>साप्ताहिक स्कोर (${leader.totalXp} कुल XP)</span>
            </div>
            ${
              isVerifiedAdmin
                ? `<button class="btn btn-danger btn-sm" id="sb-spotlight-remove-star-btn" type="button">✖ स्टार हटाएँ</button>`
                : ""
            }
          </div>
        `;
        if ($("sb-spotlight-remove-star-btn")) {
          $("sb-spotlight-remove-star-btn").addEventListener("click", () => removeAdminStar());
        }
      } else {
        spotEl.classList.add("is-empty");
        spotEl.innerHTML = `
          <div class="spotlight-main">
            <div class="spotlight-crown" aria-hidden="true">${eff.mode === "none" ? "🚫" : "🕛"}</div>
            <div>
              <strong style="font-size:1.02rem;">${
                eff.mode === "none"
                  ? "लीडरबोर्ड पर अभी ⭐ स्टार हटा हुआ है"
                  : "नया सप्ताह शुरू — साप्ताहिक XP व ⭐ रीसेट हो चुका है!"
              }</strong>
              <div class="muted-text" style="font-size:0.86rem;margin-top:2px;">
                ${
                  eff.mode === "none"
                    ? "एडमिन नीचे किसी भी सर्वश्रेष्ठ छात्र को <strong>⭐ स्टार दें</strong> बटन से टॉप पर दिखा सकते हैं।"
                    : "रविवार रात 12:00 बजे सभी स्कोर 0 हो जाते हैं। इस सप्ताह टेस्ट देकर या एडमिन स्टार से <strong>⭐</strong> प्राप्त करें!"
                }
              </div>
            </div>
          </div>
        `;
      }
    }

    const myRow = rows.find((r) => r.uid === currentUid);
    const myRankEl = $("scoreboard-my-rank");
    if (myRankEl) {
      if (myRow) {
        myRankEl.innerHTML = `
          <div>
            <strong>आपकी स्थिति : #${myRow.rank}</strong>
            ${myRow.isFirstPlace ? '<span class="first-place-star">⭐ आप #1 पर हैं!</span>' : ""}
            <span class="muted-text" style="margin-left:8px;">कुल XP: ${myRow.totalXp} · टेस्ट: ${myRow.totalTests}</span>
          </div>
          <div>
            <strong>साप्ताहिक XP : ${myRow.weeklyXp}</strong>
          </div>
        `;
      } else {
        myRankEl.innerHTML = "<span>अपना पहला टेस्ट पूरा कर स्कोरबोर्ड पर स्थान बनाएँ!</span>";
      }
    }

    const q = (scoreboardSearch || "").trim().toLowerCase();
    const filtered = q ? rows.filter((r) => r.displayName.toLowerCase().includes(q)) : rows;
    if ($("scoreboard-total-count")) $("scoreboard-total-count").textContent = String(rows.length);

    const wrap = $("scoreboard-table-wrap");
    if (!wrap) return;
    if (filtered.length === 0) {
      wrap.innerHTML = '<div class="empty-state">इस खोज में कोई छात्र नहीं मिला।</div>';
      return;
    }

    wrap.innerHTML = `
      <div class="history-table-wrap">
        <table class="history-table">
          <thead>
            <tr>
              <th>रैंक</th>
              <th>छात्र का नाम</th>
              <th>साप्ताहिक XP</th>
              <th>कुल XP व स्तर</th>
              <th>डेली स्ट्रीक</th>
              <th>पूर्ण टेस्ट</th>
              ${isAdmin ? "<th>एडमिन #1 · #2 · #3</th>" : ""}
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map((r) => {
                const isMe = Boolean(currentUid && r.uid === currentUid);
                const rowCls = r.isFirstPlace
                  ? "lb-row-first"
                  : r.adminPinnedRank === 2
                  ? "lb-row-top2"
                  : r.adminPinnedRank === 3
                  ? "lb-row-top3"
                  : isMe
                  ? "lb-row-me"
                  : "";
                const rankCls = r.rank <= 3 && (r.weeklyXp > 0 || r.isFirstPlace || r.adminPinnedRank > 0) ? `rank-${r.rank}` : "";
                const medal = r.rank === 1 && (r.isFirstPlace || r.weeklyXp > 0)
                  ? "🥇 "
                  : r.rank === 2 && (r.weeklyXp > 0 || r.adminPinnedRank === 2)
                  ? "🥈 "
                  : r.rank === 3 && (r.weeklyXp > 0 || r.adminPinnedRank === 3)
                  ? "🥉 "
                  : "";
                const subMetaLbl = SUBJECT_LABELS[r.favSubject] || SUBJECT_LABELS.stat;
                const badgeText = r.starSource === "admin" ? "⭐ एडमिन #1" : "⭐ प्रथम स्थान";
                const rankTag = r.isFirstPlace
                  ? `<span class="first-place-star">${badgeText}</span>`
                  : r.adminPinnedRank === 2
                  ? '<span class="admin-rank-pill-2">एडमिन #2</span>'
                  : r.adminPinnedRank === 3
                  ? '<span class="admin-rank-pill-3">एडमिन #3</span>'
                  : "";
                return `
                  <tr class="${rowCls}">
                    <td><span class="lb-rank-badge ${rankCls}">${medal}#${r.rank}</span></td>
                    <td>
                      <strong>${r.isFirstPlace ? '<span class="star-prefix" title="प्रथम स्थान स्टार">⭐</span>' : ""}${escapeHtml(r.displayName)}</strong>
                      ${rankTag}
                      ${isMe ? '<span class="chat-mini-badge" style="margin-left:5px;">आप</span>' : ""}
                      <div><small class="muted-text">${subMetaLbl}</small></div>
                    </td>
                    <td><strong style="font-size:1.05rem;color:var(--primary);">${r.weeklyXp} XP</strong></td>
                    <td>${r.totalXp} XP<div><small class="muted-text">${escapeHtml(r.rankTitle || "")}</small></div></td>
                    <td>🔥 ${r.streakCount} दिन</td>
                    <td>${r.totalTests}</td>
                    ${isAdmin ? `<td>${buildRankPickButtonsHtml(r.uid, r.displayName, r.favSubject, r.adminPinnedRank, !isVerifiedAdmin)}</td>` : ""}
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    if (isVerifiedAdmin) {
      bindRankPickButtons(wrap);
    }
  }

  function handleLeaderboardSnapshot(entries) {
    leaderboardCache = Array.isArray(entries) ? entries : [];
    refreshAllStarViews();
  }

  function handleScoreboardConfigSnapshot(cfg) {
    scoreboardConfigCache = cfg || null;
    refreshAllStarViews();
  }

  function startScoreboardTicker() {
    stopScoreboardTicker();
    scoreboardTimer = setInterval(() => {
      const didReset = ensureCurrentWeekState();
      if (didReset) {
        try {
          localStorage.setItem(getUserStorageKey(), JSON.stringify(appState));
        } catch {}
        saveState(true);
        syncMyLeaderboardToCloud();
        refreshAllStarViews();
        showToast("🕛 रविवार रात 12:00 बजे — साप्ताहिक XP और ⭐ रीसेट हो गया!");
      } else if (currentView === "scoreboard") {
        const el = $("scoreboard-reset-countdown");
        if (el) el.textContent = formatResetCountdown(getIstWeekInfo().remainingMs);
      }
    }, 1000);
  }

  function stopScoreboardTicker() {
    if (scoreboardTimer) {
      clearInterval(scoreboardTimer);
      scoreboardTimer = null;
    }
  }

  function bindScoreboardEvents() {
    if ($("home-leader-strip")) {
      const goScoreboard = () => switchView("scoreboard");
      $("home-leader-strip").addEventListener("click", goScoreboard);
      $("home-leader-strip").addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goScoreboard();
        }
      });
    }
    if ($("scoreboard-search")) {
      $("scoreboard-search").addEventListener("input", () => {
        scoreboardSearch = $("scoreboard-search").value || "";
        renderScoreboardView();
      });
    }
    if ($("scoreboard-refresh-btn")) {
      $("scoreboard-refresh-btn").addEventListener("click", async () => {
        syncMyLeaderboardToCloud();
        if (window.CLOUD_AUTH && typeof window.CLOUD_AUTH.fetchLeaderboard === "function") {
          try {
            const [rows, cfg] = await Promise.all([
              window.CLOUD_AUTH.fetchLeaderboard(500),
              typeof window.CLOUD_AUTH.fetchScoreboardConfig === "function"
                ? window.CLOUD_AUTH.fetchScoreboardConfig()
                : Promise.resolve(scoreboardConfigCache),
            ]);
            scoreboardConfigCache = cfg || null;
            handleLeaderboardSnapshot(rows);
            showToast("स्कोरबोर्ड ताज़ा हुआ!");
          } catch (err) {
            showToast(window.CLOUD_AUTH.translateAuthError(err));
          }
        } else {
          renderScoreboardView();
        }
      });
    }
  }

  // ---------- Init ----------
  applyPreferences();
  updateNavCounts();
  bindEvents();
  bindAuthAndAdminEvents();
  setAuthMode("login");

  if (window.CLOUD_AUTH) {
    window.CLOUD_AUTH.init(
      (evt) => {
        if (evt.status === "authenticated" && evt.user) {
          handleAuthenticatedUser(evt.user);
        } else {
          showAuthGateScreen(evt.status, evt.error || "");
        }
      },
      updateSyncUi
    );
  } else {
    showAuthGateScreen("error", "प्रमाणीकरण मॉड्यूल लोड नहीं हो सका।");
  }
})();
