 
    const cards = document.querySelectorAll(".card-5");
    const title = document.getElementById("title");
    const desc = document.getElementById("desc");
    const logos = document.getElementById("logos");
    const content = document.getElementById("content");

    const data = {
      web: { title: "Websiteontwikkeling", desc: "Bouw krachtige, moderne websites met responsieve designs en snelle prestaties.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      app: { title: "App-ontwikkeling", desc: "Ontwikkel mobiele apps met hoge prestaties en intuïtieve gebruikerservaringen.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      uiux: { title: "UI/UX Ontwerp", desc: "Creëer verbluffende ontwerpen die gebruiksvriendelijkheid en esthetiek combineren.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      ecommerce: { title: "E-commerce Ontwikkeling", desc: "Ontwerp krachtige e-commerce platforms die verkoop stimuleren en klanten binden.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      marketing: { title: "Digitale Marketing", desc: "Bereik uw doelgroep via SEO, social media en advertenties die resultaten opleveren.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      software: { title: "Softwareontwikkeling", desc: "Maatwerksoftwareoplossingen die uw bedrijfsprocessen automatiseren en verbeteren.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      ai: { title: "AI & Chatbot Oplossingen", desc: "Implementeer intelligente systemen en chatbots om klantervaringen te verbeteren.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      support: { title: "Onderhoud & Ondersteuning", desc: "We bieden voortdurende technische ondersteuning en prestatie-optimalisatie.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
      seo: { title: "SEO Optimalisatie", desc: "Verbeter uw online zichtbaarheid met strategische zoekmachine-optimalisatie.Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, aperiam maxime quod, repellendus eos odit soluta necessitatibus tenetur illo eligendi nesciunt porro, vero labore ex quia atque voluptas hic aspernatur.", logos: [{ src: "images/React.png", name: "React" }, { src: "images/bootstrap.png", name: "Bootstrap" }, { src: "images/WordPress.png", name: "WordPress" }, { src: "images/leaf.png", name: "MonoDP" }, { src: "images/python.png", name: "Python" }, { src: "images/shopify.png", name: "Shopify" }, { src: "images/T.Script.png", name: "T.Script" }, { src: "images/tailwind css.jpg", name: "Tailwind" }, { src: "images/My SQL.png", name: "My SQL" }] },
    };

    function updateContent(service) {
      const item = data[service];
      if (!item) return;
      content.classList.add("opacity-0", "translate-x-5");
      setTimeout(() => {
        title.textContent = item.title;
        desc.textContent = item.desc;
        logos.innerHTML = item.logos
          .map(l => `<div class="flex flex-col items-center w-20"><img src="${l.src}" class="w-8 h-8"><h6 class="mt-2">${l.name}</h6></div>`)
          .join("");
        content.classList.remove("opacity-0", "translate-x-5");
        content.classList.add("opacity-100", "translate-x-0");
      }, 300);
    }

    cards.forEach(card => {
      card.addEventListener("click", () => {
        cards.forEach(c => c.classList.remove("bg-[#ff4500]", "scale-105"));
        card.classList.add("bg-[#ff4500]", "scale-105");
        const key = card.getAttribute("data-service");
        updateContent(key);
      });
    });

    // Initialize default logos
    updateContent("web");

  
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');
    menuBtn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
  


  
    const buttons = document.querySelectorAll('.category-btn');
    const portfolioCards = document.getElementById('portfolioCards');

    const portfolioItems = {
      website: [
        { img: 'https://picsum.photos/id/1005/600/400', title: 'Kidz Calendar Website', text: 'Empowering young minds.' },
        { img: 'https://picsum.photos/id/1015/600/400', title: 'Corporate Landing Page', text: 'Modern website for business.' },
        { img: 'https://picsum.photos/id/1025/600/400', title: 'Restaurant Showcase', text: 'Creative menu & booking.' },
        { img: 'https://picsum.photos/id/1035/600/400', title: 'Real Estate Website', text: 'Responsive property listing.' }
      ],
      app: [
        { img: 'https://picsum.photos/id/1040/600/400', title: 'Fitness Tracking App', text: 'Redefining mobile health.' },
        { img: 'https://picsum.photos/id/1041/600/400', title: 'Music Player App', text: 'Offline streaming.' },
        { img: 'https://picsum.photos/id/1042/600/400', title: 'Banking App', text: 'Secure finance management.' },
        { img: 'https://picsum.photos/id/1043/600/400', title: 'Taxi Booking App', text: 'On-demand transport solution.' }
      ],
      wordpress: [
        { img: 'https://picsum.photos/id/1050/600/400', title: 'Blog Template', text: 'Stylish WordPress blog.' },
        { img: 'https://picsum.photos/id/1051/600/400', title: 'WooCommerce Store', text: 'Fast e-commerce store.' },
        { img: 'https://picsum.photos/id/1052/600/400', title: 'Portfolio Theme', text: 'Personal showcase site.' },
        { img: 'https://picsum.photos/id/1053/600/400', title: 'Corporate Theme', text: 'Modern business WordPress.' }
      ],
      uiux: [
        { img: 'https://picsum.photos/id/1060/600/400', title: 'Dashboard UI Kit', text: 'Complete admin interface kit.' },
        { img: 'https://picsum.photos/id/1061/600/400', title: 'E-learning UX Flow', text: 'Optimized student journey.' },
        { img: 'https://picsum.photos/id/1062/600/400', title: 'AI Chatbot Interface', text: 'Conversational UI design.' },
        { img: 'https://picsum.photos/id/1063/600/400', title: 'Banking Dashboard', text: 'Clean UX for finance.' }
      ]
    };

    function renderCategory(cat) {
      portfolioCards.innerHTML = '';
      portfolioItems[cat].forEach(item => {
        const card = document.createElement('div');
        card.className = 'relative bg-black rounded-xl overflow-hidden h-64 flex flex-col hover:-translate-y-1 transition-all';
        card.innerHTML = `
      <img src="${item.img}" class="absolute w-full h-full object-cover brightness-75">
      <div class="absolute bottom-0 left-0 w-full text-white p-4">
        <h3 class="text-lg font-semibold">${item.title}</h3>
        <p class="text-sm opacity-90">${item.text}</p>
        <div class="arrow absolute right-4 bottom-4 w-10 h-10 flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-400 rounded-full cursor-pointer text-white text-lg">
          <i class="fa-solid fa-arrow-right"></i>
        </div>
      </div>
    `;
        portfolioCards.appendChild(card);

        const arrow = card.querySelector('.arrow');
        arrow.addEventListener('click', () => {
          arrow.classList.toggle('rotate-90');
          const icon = arrow.querySelector('i');
          icon.classList.toggle('fa-arrow-right');
          icon.classList.toggle('fa-arrow-up');
        });
      });
    }

    // Add click event to all buttons
    buttons.forEach(btn => {
      btn.addEventListener('click', e => {
        // Remove blue background from all buttons
        buttons.forEach(b => {
          b.classList.remove('bg-blue-800', 'text-white');
          b.classList.add('bg-white', 'text-black');
        });

        // Add blue background to clicked button
        e.target.classList.add('bg-blue-800', 'text-white');
        e.target.classList.remove('bg-white', 'text-black');

        // Render selected category
        renderCategory(e.target.dataset.category);
      });
    });

    // Initial load
    renderCategory('website');
  

  
    const avatars = document.querySelectorAll('.flex img');
    const testimonialText = document.getElementById('testimonial-text');
    const authorName = document.getElementById('author-name');
    const authorImg = document.getElementById('author-img');
    const mainImage = document.getElementById('main-image');
    const card = document.getElementById('testimonial-card');

    avatars.forEach(avatar => {
      avatar.addEventListener('click', () => {
        avatars.forEach(a => a.classList.remove('active', 'border-yellow-400', 'scale-110'));
        avatar.classList.add('active', 'border-yellow-400', 'scale-110');

        card.style.opacity = 0;
        mainImage.style.opacity = 0;

        setTimeout(() => {
          testimonialText.textContent = avatar.dataset.text;
          authorName.textContent = avatar.dataset.name;
          authorImg.src = avatar.src;
          mainImage.src = avatar.dataset.image;

          card.style.opacity = 1;
          mainImage.style.opacity = 1;
        }, 400);
      });
    });
  



    const faqs = document.querySelectorAll(".faq");

    faqs.forEach(faq => {
      faq.querySelector(".faq-header").addEventListener("click", () => {
        const isActive = faq.classList.contains("active");

        // Close all FAQs
        faqs.forEach(f => {
          f.classList.remove("active");
          f.querySelector(".faq-body").classList.add("hidden");
          f.querySelector(".icon").textContent = "+";
        });

        // Open clicked FAQ
        if (!isActive) {
          faq.classList.add("active");
          faq.querySelector(".faq-body").classList.remove("hidden");
          faq.querySelector(".icon").textContent = "−";
        }
      });
    });
  