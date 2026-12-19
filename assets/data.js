/* ============================================================
   आपका सारा डेटा इसी फ़ाइल में है। यहाँ बदलें, हर पेज पर बदल जाएगा।
   Edit your details here — every page updates automatically.
   ============================================================ */
const SITE = {
  name: "Bagotech",
  tagline: "Create. Promote. Grow.",
  email: "hello@example.com",          // अपना ईमेल
  phone: "+92 300 0000000",            // अपना फ़ोन
  whatsapp: "",                        // जैसे "923001234567" (सिर्फ़ अंक)
  address: "Your office address, City",
  socials: { Facebook: "#", YouTube: "#", Instagram: "#", TikTok: "#", LinkedIn: "#", X: "#" },

  // [संख्या, बाद का चिन्ह, लेबल, आइकन]
  stats: [[250,"+","Happy clients","smile"],[500,"+","Projects done","folder"],[5,"+","Years experience","trophy"],[4.9,"","Client rating","star"]],

  // ये नमूना (concept) काम है। अपने असली प्रोजेक्ट से बदलें: image: "assets/photo1.jpg"
  projects: [
    {title:"Social media calendar", cat:"Social",   art:"calendar", image:"", text:"Concept: a month of posts planned around offers and events."},
    {title:"TikTok ad concept",     cat:"Ads",      art:"tiktok",   image:"", text:"Concept: a short vertical video ad with a clear hook."},
    {title:"Facebook ad set",       cat:"Ads",      art:"fbads",    image:"", text:"Concept: ad creatives made to compare two messages."},
    {title:"Google search ads",     cat:"Ads",      art:"gads",     image:"", text:"Concept: keyword-focused search ads for a local business."},
    {title:"Reel production",       cat:"Content",  art:"reel",     image:"", text:"Concept: shooting and editing plan for product reels."},
    {title:"Blog and captions",     cat:"Content",  art:"writing",  image:"", text:"Concept: website copy, articles and captions in one voice."},
    {title:"Brand identity",        cat:"Branding", art:"brand",    image:"", text:"Concept: logo, colours and stationery for a new business."},
    {title:"Performance report",    cat:"Social",   art:"report",   image:"", text:"Concept: a simple monthly view of reach, clicks and messages."},
    {title:"Business website",      cat:"Web",      art:"web",      image:"", text:"Concept: a fast, responsive website with a clear call to action."},
    {title:"Shopify store",         cat:"Web",      art:"shopify",  image:"", text:"Concept: online store layout with product pages and checkout."}
  ],

  services: [
    {icon:"share",  name:"Social media management", short:"Plan, post and reply.", text:"We look after your pages: planning, posting and replying to your audience.", points:["Content calendar","Post design and scheduling","Comment and inbox replies","Monthly report"], time:"Monthly"},
    {icon:"video",  name:"TikTok ads", short:"Short videos that sell.", text:"Vertical video ads built to stop the scroll and bring enquiries.", points:["Video ad concepts","Audience targeting","Testing and optimising","Performance report"], time:"Per campaign"},
    {icon:"thumb",  name:"Facebook ads", short:"Reach the right people.", text:"Campaigns on Facebook aimed at messages, leads or sales.", points:["Campaign setup","Ad creatives and copy","Audience testing","Budget monitoring"], time:"Per campaign"},
    {icon:"search", name:"Google ads", short:"Be found when they search.", text:"Search and display campaigns that reach people already looking for you.", points:["Keyword research","Ad writing","Conversion tracking","Bid and budget tuning"], time:"Per campaign"},
    {icon:"camera", name:"Content creation", short:"Photos, reels and graphics.", text:"Visual content made for your brand and each platform.", points:["Reels and short videos","Photo editing","Social graphics","Motion posts"], time:"Weekly or monthly"},
    {icon:"pen",    name:"Content writing", short:"Words that sound like you.", text:"Clear writing for websites, blogs, ads and captions.", points:["Website copy","Blog articles","Captions and scripts","Ad copy"], time:"Per piece or monthly"},
    {icon:"gem",    name:"Brand identity", short:"A look people remember.", text:"A logo and a consistent style that customers recognise everywhere.", points:["Logo design","Colour and type guide","Brand voice","Social media kit"], time:"1 to 3 weeks"},
    {icon:"code",   name:"Web development", short:"Fast, responsive websites.", text:"Business websites and landing pages that load quickly and work on every screen.", points:["Custom design","Mobile friendly","Basic SEO setup","Contact and WhatsApp buttons"], time:"2 to 4 weeks"},
    {icon:"bag",    name:"Shopify stores", short:"Sell online with confidence.", text:"Online stores built on Shopify, from setup to your first order.", points:["Store design and setup","Products and collections","Payments and shipping","Training to manage it yourself"], time:"2 to 4 weeks"}
  ],

  // टीम: नाम, रोल और फ़ोटो यहाँ बदलें। फ़ोटो के लिए फ़ाइल assets/ में रखें और लिखें: image: "assets/team1.jpg"
  team: [
    {name:"Tabarruk Hussain", role:"Web development",        image:"assets/team1.png"},
    {name:"Name Surname", role:"Shopify",                image:""},
    {name:"Name Surname", role:"Social media management", image:""},
    {name:"Name Surname", role:"TikTok, Facebook and Google ads", image:""},
    {name:"Name Surname", role:"Content creation and writing",    image:""},
    {name:"Name Surname", role:"Brand identity",         image:""}
  ],

  posts: [
    {title:"How to plan a month of social posts", cat:"Social media", mins:4, art:"calendar", body:["Start with the dates that matter to your customers: offers, launches and holidays.","Mix helpful posts, proof of your work and a clear offer.","Review what people saved, shared or messaged about, then plan the next month."]},
    {title:"TikTok ads: the first three seconds", cat:"Ads", mins:3, art:"tiktok", body:["Open with the problem or the result, not your logo.","Film vertically and add captions, since some people watch without sound.","Test a few openings with a small budget before spending more."]},
    {title:"Facebook ads or Google ads?", cat:"Ads", mins:3, art:"gads", body:["Google search ads reach people who are already looking for something.","Facebook ads introduce your offer to people who may not be searching yet.","Many businesses start with one, measure results, then add the other."]},
    {title:"Writing captions people read", cat:"Content", mins:2, art:"writing", body:["Put the main point in the first line.","Write the way your customer speaks.","End with one action: message, call or visit."]}
  ]
};
