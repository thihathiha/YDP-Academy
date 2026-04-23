import { Link } from "react-router-dom";

const Testimonials = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="ged-testimonials-page">
      {/* 1. Success Stories Hero (image_ca32ec.png) */}
      <section className="ged-contact-hero">
        <div className="ged-contact-container">
          <div className="ged-contact-badge">Success Stories</div>
          <h1 className="ged-contact-title">
            Real Stories from <br />
            <span className="gold-text">Real Graduates</span>
          </h1>
          <p className="ged-contact-subtitle">
            Hear from the thousands of adults who transformed their lives
            through education at Horizon GED Academy.
          </p>
        </div>
      </section>

      {/* 2. Impact Statistics (image_ca32ec.png) */}
      <section className="stats-container">
        <div className="stat-box">
          <h2>300+</h2>
          <h3>Graduates</h3>
          <p>Students who earned their GED</p>
        </div>

        <div className="stat-box">
          <h2>85%</h2>
          <h3>Pass Rate</h3>
          <p>First-attempt success rate</p>
        </div>

        <div className="stat-box">
          <h2>10+</h2>
          <h3>Years</h3>
          <p>Of educational excellence</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <h3>Instructors</h3>
          <p>Certified professionals</p>
        </div>
      </section>

      <section className="ged-detailed-testimonials">
        <div className="stories-grid-container">
          {/* Story 1 - Featured (Inspired by Sarah Mitchell) */}
          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <p>
                "AI က ဆရာ/မ တွေ အတွက်တင် မဟုတ်ပဲ လူတိုင်းအတွက် လိုအပ်တဲ့
                Technology ပါရှင့် AI နဲ့ ပတ်သက်တဲ့ Technology တွေကို အသေးစိတ်
                စိတ်ရှည်ရှည်နဲ့ သင်ကြားပေးသော တီချယ် Hnin နဲ့ တီချယ် Hsu ကိုလည်း
                အထူး ကျေးဇူးတင်ပါတယ် နောက်တခု အနေနဲ့က YDP မှာ သင်တန်းတွေ Join တာ
                ဒီ AI ရောဆို ၃ ခု ရှိပါပြီရှင့် သင်ကြားရေး ပုံစံ ဆရာက သင်ကြား
                ပြောနေတဲ့ One Way ပုံစံ မဟုတ်ပဲ ညီအမတွေလို သူငယ်ချင်းတွေနဲ့
                စာကြောင်း ထိုင်ဆွေးနွေး နေရသလိုပဲ ထင်မိသွားပါတယ် ကိုယ်အမြင်
                ကိုယ့်အထင်တွေကို ပွင့်လင်းစွာ ဆွေးနွေးတိုင်ပင်လိုပြီး
                ရင်ဘတ်ချင်း နီးနေတယ်လိုလည်း ခံစားလာမိပါတယ် အထူးပြောချင်တာကတော့
                YDP က ဖွင့်လှစ်သင်ကြားပေးတဲ့ သင်တန်းတွေမှ ဆရာ/မတွေအတွက်ပဲ
                ဖြစ်ဖြစ် ကလေးတွေ အတွက်ပဲ ဖြစ်ဖြစ် Fully Recommend ပါရှင့်"
              </p>
              <div className="author-details">
                <h3>May Waine</h3>
                <p>Yangon</p>
              </div>
            </div>
            <div className="story-image-box image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <p>
                "YDPကဖွင့်တဲ့သင်တန်းတွေမှာAIကပထမဆုံးတက်ဖြစ်တဲ့သင်တန်းပါ။ပထမဆုံးဆိုပေသင်ကြားပေးတဲ့
                Tr Hsu Tr Hnin
                နွေးထွေးမှုတွေကသင်ကြားနေတယ်လိုမခံစားရပဲစိတ်ကိုပေါ့ပါးလွတ်လပ်စေတယ်AIကသင်ကြားရေးဆရာ/မတွေကိုသာမကလူကြီးလူငယ်အတွက်လေ့လာသင့်တဲ့
                Technology
                ပါ။ကျွန်မအတွက်ကအကျိုးများစွာရှိတဲ့သင်တန်းတစ်ခုပါ။နောက်ဖွင့်မဲသင်တန်းတွေကိုလဲတက်ချင်ပါတယ်။"
              </p>
              <div className="author-details">
                <h3>Mi Mi</h3>
                <p>Yangon</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <p>
                "မင်္ဂလာပါ တီချယ်တိုရှင့်၊ ဒီနေ့ အောင်မြင်စွာ ပြီးမြောက်သည့် AI
                Power for Smart Teacher training သင်တန်းအတွက် YDP Academy
                မှသင်ကြားပေးခဲ့သည့် ဆရာမ(Tr)များအားလုံးကို
                အထူးကျေးဇူးတင်ရှိပါတယ်ရှင့်။🤍 သင်တန်းတစ်လျှောက်လုံးတွင်
                learnerများသည် AI နည်းပညာအကြောင်း အသုံးချနိုင်မည့် ဗဟုသုတများကို
                လေ့လာသင်ယူရုံသာမက၊ လက်တွေ့အသုံးချနိုင်မည့် နည်းလမ်းများ၊
                အတွေ့အကြုံများကိုလည်း ရရှိခဲ့ပါတယ်ရှင့်။ ဒီသင်တန်းမှ သင်ယူခဲ့သော
                ပညာများသည် ကျမတိုအနာဂတ်အလုပ်အကိုင်၊ ပညာရေးနှင့်
                နည်းပညာနယ်ပယ်များတွင် အထောက်အကူပြုမည်ဟု ယုံကြည်ပါတယ်ရှင့်။🤍
                ထိုကြောင့် သင်တန်းကို စီစဉ်ပေးသည့် YDP Academyမှ
                အားထုတ်ပေးခဲ့သည့် ဆရာမ(Tr)များအားလုံးကို ထပ်မံ၍ ကျမ
                အထူးကျေးဇူးတင်ပါတယ်ရှင့်။ အနာဂတ်မှာလည်း ဤသင်တန်းမှ စတင်၍
                ပိုမိုတိုးတက်ပြီး ဖွံဖြိုးဆဲ နည်းပညာများကို ဆက်လက်လေ့လာ
                နိုင်ကြမည်ဟု ယုံကြည်ပါတယ်ရှင့်။🤍 နောက်ဆုံးအနေဖြင့်
                သင်တန်းတက်ရောက်သူ learner(Tr)များ အားလုံး၏
                အနာဂတ်အောင်မြင်ခြင်းများကို
                ဆုမွန်ကောင်းမွန်ဆုတောင်းအပ်ပါရစေရှင့်💛💛💛"
              </p>
              <div className="author-details">
                <h3>Nwe Soe</h3>
                <p>Yangon</p>
              </div>
            </div>
            <div className="story-image-box image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <p>
                "YDP Academy မှ စီစဉ်ပေးထားသော Ai- Power for Smart teacher class
                ကို join ခဲ့ရလိုအရမ်းဂုဏ်ယူရပါတယ် Tr. တိုတတ်ကျွမ်းထားတဲ့ Ai
                နည်းပညာကို တခုမှမချန်ဘဲနဲ့ စိတ်ရှည်ရှည်သင်ပြပေးခဲ့လို လည်း
                ကျေးဇူးအထူးတင်ပါတယ်ရှင့် Ai က လူတိုင်းအတွက်အရေးကြီး ပြီးဘယ်
                နယ်ပယ်တိုင်းမဆို အတွက် အသုံးဝင်တဲ့ လက်နက်ဖြစ်ပါတယ် YDP
                မှာဖွင့်လစ်တဲ့ AI power သင်တန်းကို Join ပြီး update ai တွေကို
                သင်ယူဖို သင်တန်း သူဟောင်းအနေနဲ့ပြောချင်ပါတယ်။ YDP ဆရာ၊မ
                များအားလုံး ဒီထက်မကအောင်မြင်ပြီး ထူးချွန်တဲ့
                ကျောင်းသူ၊သားများမွေးထုတ်နိုင်ပါစေလို
                ဆု‌မွန်ကောင်းတောင်းပေးပါတယ်ရှင့်။💐🎀❤️နောက်ဖွင့်လစ်မဲ့
                သင်တန်းတွေကိုလည်း မျော်နေမယ်နော် Tr .တို 😍"
              </p>
              <div className="author-details">
                <h3>H🫶🏻</h3>
                <p>Yangon</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "YDPမှာ2023ကတည်းကGEDဘာသာရပ်တွေလည်းတက်ခဲ့သလိုAI
                သင်တန်းလည်းတက်ရောက်ခဲ့ပါတယ်AIကိုသုံးခြင်းအားဖြင့်ဆရာဆရာမတွေအတွက်သင်ခန်းစာပြင်ဆင်ရာမှာအချိန်ကုန်လူပင်ပန်းသက်သာသလို
                Gameတွေထည့်သုံးသင်တဲ့အတွက်ကျောင်းသားတွေလည်းပျော်မှာသေချာပါတယ်
                YDPကtrတွေကစာသင်လည်းကောင်းတဲ့အပြင်
                မိသားစုလိုသဘောထားသင်ရတဲ့အတွက်နွေးထွေးမှုကိုလည်းခံစားရပါတယ်"
              </p>
              <div className="author-details">
                <h3>Aye Thida Kyaw</h3>
                <p>Yangon</p>
              </div>
            </div>
            <div className="story-image-box image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "YDP စရောက်တဲ့နေ့ကတော့ကြောက်နေခဲ့တာ အရင်တုန်းက GED
                အတန်းတွေတက်ခဲ့ပေမဲ့သိပ်နားမလည်တော့စာမလိုက်နိုင်မှာဆိုးတာ ဒါပေမဲ့
                YDP ကဆရာမတွေကသဘောလဲကောင်းတယ် စာလဲနားလည်အောင်ရှင်းပြတယ်
                ပျော်ဖို့လဲကောင်းတယ်
                နောက်ပိုင်းဆရာမနဲ့ရင်းနှီးသွားတော့စလို့နောက်လို့လဲကောင်းတယ်
                ဆရာမတွေပုံ‌ရိုက်ပီး background တွေထားပီးစကြတာ
                နောက်အတန်းတွေမှာလဲဝင်မွှေဖို့စောင့်နေပါတယ်"
              </p>
              <div className="author-details">
                <h3>Mg Lucky</h3>
                <p>Yangon</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "ညီမလည်း 8တန်းအောင်နဲ့ GEDဖြေခဲ့တာပါ Engနဲ့ Math ရရင်
                pre-Gedမလိုလောက်ဘူးထင်ပါ တယ်။ ညီမက YDP Academy Online
                International School မှာ GED(online) foundation Intensive
                program join ပြီး GED ဖြေခဲ့တာပါ Foundation ໑ full or partial
                scholarshipတွေရှိပါတယ် durationက ၄လပါ ညီမကတော့ 50%
                scholarshipနဲ့တက်ခဲ့တာပါ Program joinနေတုန်းမှာ
                presentationတစ်ခုလုပ်ရပါ တယ် Presentation winnerကို ကျောင်းဘက်က
                Ready test 1 subjectဆုပေးပါတယ် Intensive programm က၂လကြာပါတယ်
                ကုန်ကျစရိတ်ကတော့ Tuition fees approximately 2.3lakhs (Foundation
                50% and Intensive 25% scholarship) Exam fees - approximately
                17lakhsul (2024 မှာဖြေခဲ့တာပါ) တီချယ်တွေက
                သေချာဂရုတစိုက်သင်ပေးပါတယ်။ textbookတွေဆိုလည်း ကျောင်းရဲ့ tele
                channelမှာတင် ပေးထားတာမို့ ရှာကြည့်လို့ရပါတယ်"
              </p>
              <div className="author-details">
                <h3>Nady Nyla</h3>
                <p>UnKnown</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "ကျွန်တော့်အတွက်‌ကတော့
                တတ်ရောက်နေရတဲ့အတန်းမှာတော်ဝောာ်အဆင်ပြေတယ်ပြောရပါမယ်
                ဆရာမတွေနဲ့ရော သူငယ်ချင်းတွေနဲ့ရော အကုန်ဆင်ပြေပါတယ်
                စာတွေကလဲလွယ်ပါတယ် Tr တွေရဲ့ guidance
                အောက်မှာဆိုတော့စာတွေကတော်တော်လွယ်ပါတယ် အကြုံပြုချက်အနေနဲ့ကတော့
                ကျွန်တော့်မှာထွေထွေထူးထူးမရှိပါဘူးခင်ဗျာ"
              </p>
              <div className="author-details">
                <h3>UnKnown</h3>
                <p>UnKnown</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "စိတ်ကျေနပ်မှုရှိပါတယ် အခုကျွန်တော်တတ်‌ေနတုန်း သဘောကျမိတာကတော့
                family type စာသင်တာဖြစ်တာကြောင့်မလို့ပါနောက်ပြီးတော့
                ကျွန်တော့်အတွက်သဘောကျမိတာဆိုရင် လူအနည်းစုနဲ့ သေချာစာသင်ရတာပါ
                လူနည်းနည်းနဲ့မလို့ တီချယ်တွေနဲ့စာသင်‌ေတာ့
                ချီးခိုးပေါက်တောင်မိလောက်တယ်ဆိုပေမဲ့လဲ
                ပိုပြီးတော့တီချယ်တွေရဲ့မျက်စိအောက်မှာသင်ရတာမလို့
                တော်တော်အဆင်ပြေပါတယ် အကြံပေးချက်ကဝောာ့ ဒီတိုင်းလေးပဲနောက် batch
                တွေဖွင့်ပေးစေချင်ပါတယ်"
              </p>
              <div className="author-details">
                <h3>UnKnown</h3>
                <p>UnKnown</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "တီချယ်တွေအကုန်လုံးက ငယ်ငယ်လေးတွေဆိုဝောာ့ ချောလဲချော
                စာမေးရင်လဲသေချာပြောပြတာကြောင့်ရော နောက်ကျောင်းသားတွေအပေါ်လဲ
                သေချာဂရုစိုက်ပေးတာမလို့ စိတ်ကျေနပ်မှုရှိပါတယ် အကြံပေးချက်ကတော့
                စာမေးပွဲစစ်ရင် ခက်တဲ့မေးခွန်းအများကြီးမထည့်ရင်ပိုကောင်းမှာပါ
                ဟဲဟဲ(စတာပါ)"
              </p>
              <div className="author-details">
                <h3>UnKnown</h3>
                <p>UnKnown</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "သားသားနဲ့အရမ်းအဆင်ပြေလွန်းပါတယ်ရှင်၊ Cambridge
                primary(5)တက်ရောက်တာ အခုဆိုပီးဆုံးပီဖြစ်ပေမယ့် သင်တန်းပီးတဲ့ထိ
                သင်တန်းစကတည်းက သားသားတို့ကို
                သင်ကြားရေးကိုစိတ်ဝင်စားအောင်၊တိုးတက်မှုရှိအောင်
                သေချာသင်ကြားပေးပါတယ်၊ကျောင်းတဖက်နဲ့ သင်တန်းအချိန်ပိုယူသင်ရပေမယ့်
                YDPသင်ချိန်ဆို သားသားတက်ကြွနေဆဲပါ။ကလေးက
                စိတ်ဝင်စားမုုရှိပါတယ်။ကျောင်းစာတဖက်နဲ့ပေမယ့်
                ဝန်မပိအောင်သင်ကြားပေးလို့ကျေးဇူးတင်ပါတယ်။"
              </p>
              <div className="author-details">
                <h3>UnKnown</h3>
                <p>UnKnown</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          <div className="story-card featured">
            <div className="story-text-content">
              <span className="quote-mark">“</span>
              <div className="rating-stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half"></i>
              </div>
              <p>
                "စေတနာ ဝါသနာ အရင်းခံပီးသင်ပေးသော ဆရာမများကို
                ကျေးဇူးအထူးတင်ပါတယ်ရှင်၊သေချာနားလည်အောင်
                တခါတည်သင်ခန်းစာတွေကိုကျေညက်အောင်သင်ပေးတာကြောင့်
                ကလေးကစာပြန်ကြည့်စရာမလိုအောင်မှတ်မိပါတယ်ရှင်၊
                ၁၀နှစ်ကျော်အရွယ်ကလေးတွေကို လိုအပ်သလို
                လမ်းပြဆုံးမပေးတဲ့ဆရာမများကြောင့်လည်း
                မိဘတွေအတွက်အများကြီးအထောက်အကူရစေပါတယ်။နောက်ထပ်သင်တန်းများတွင်လည်း
                သင်ကြားချင်ပါတယ် တီချယ်တို့။"
              </p>
              <div className="author-details">
                <h3>UnKnown</h3>
                <p>UnKnown</p>
              </div>
            </div>
            <div className="story-image-box"></div>
          </div>

          
        </div>
      </section>

      {/* --- Ready to Write Your Success Story Section (image_ca980c.png) --- */}
      <section className="ged-final-cta-dark">
        <div className="cta-dark-container">
          <h1 className="cta-dark-title">Ready to Write Your Success Story?</h1>
          <p className="cta-dark-subtitle">
            Join thousands of graduates who transformed their lives. Your story
            could be next.
          </p>
          <Link to="/contact" className="cta-gold-btn" onClick={scrollToTop}>
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
