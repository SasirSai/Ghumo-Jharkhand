        const products = {
          handicrafts: [
            { name: "Handmade Bamboo Basket", name_hi: "हस्तनिर्मित बाँस की टोकरी", price: "₹350", img: "https://images.jdmagicbox.com/quickquotes/images_main/-cep4009j.jpg", eco: true },
            { name: "Dhokra Metal Figurine", name_hi: "ढोकरा धातु की मूर्ति", price: "₹1200", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkQvNodyOwywNXryKTE1bxrDVsjdDz8uOJ_zIr2ZyAdI0kUoRyCKeoAA2gEZzBXlVroOo&usqp=CAU", eco: true },
            { name: "Terracotta Pot", name_hi: "टेराकोटा का घड़ा", price: "₹450", img: "https://cpimg.tistatic.com/08876505/b/4/Handcrafted-miniature-bud.jpg", eco: false }
          ],
          homestays: [
            { name: "Eco Homestay at Netarhat", name_hi: "नेटारहाट में इको होमस्टे", price: "₹1500/रात", img: "https://source.unsplash.com/400x300/?homestay,nature", eco: true },
            { name: "Tribal Village Stay", name_hi: "आदिवासी गाँव में ठहराव", price: "₹1000/रात", img: "https://source.unsplash.com/400x300/?village,house", eco: true }
          ],
          experiences: [
            { name: "Tribal Dance Experience", name_hi: "आदिवासी नृत्य का अनुभव", price: "₹600", img: "https://source.unsplash.com/400x300/?tribal,dance", eco: true },
            { name: "Jharkhand Food Workshop", name_hi: "झारखंड भोजन कार्यशाला", price: "₹800", img: "https://source.unsplash.com/400x300/?indian,food", eco: false }
          ],
          eco: [
            { name: "Organic Honey Jar", name_hi: "जैविक शहद का जार", price: "₹250", img: "https://source.unsplash.com/400x300/?honey,organic", eco: true },
            { name: "Natural Herbal Soap", name_hi: "प्राकृतिक हर्बल साबुन", price: "₹150", img: "https://source.unsplash.com/400x300/?herbal,soap", eco: true }
          ]
        };


        const translations = {
          en: {
            heroTitle: "Support Local · Buy Authentic · Travel Green",
            heroSubtitle: "Discover handicrafts, eco-homestays, and cultural experiences from Jharkhand.",
            ecoTitle: "🌍 Why Marketplace?",
            ecoMessage: "Every purchase supports tribal artisans, eco-homestays, and community-led cultural experiences. By shopping here, you directly promote sustainable livelihoods and eco-tourism in Jharkhand.",
            carbonTitle: "📊 Carbon Footprint Tracker",
            carbonMessage: "Estimate your trip's carbon impact and learn how to offset it.",
            ecoTipsTitle: "💡 Eco-Tips for Travelers",
            ecoTips: [
              { icon: '💧', text: "Carry a reusable water bottle and avoid plastic waste." },
              { icon: '🏡', text: "Support eco-homestays and community guides over big hotels." },
              { icon: '🤝', text: "Respect tribal traditions and always ask before taking photos." },
              { icon: '🗑️', text: "Don’t litter in forests or waterfalls, keep Jharkhand clean." },
              { icon: '🎨', text: "Buy authentic local handicrafts instead of imported souvenirs." },
              { icon: '🍽️', text: "Eat local, seasonal food to support local farmers and reduce food miles." },
              { icon: '🐾', text: "Observe wildlife from a distance and avoid feeding or disturbing animals." }
            ],
            footer: "© 2025 Smart Jharkhand Tourism | Promoting Eco & Cultural Tourism",
            explore: "Explore",
            ecoBadge: "Eco Verified"
          },
          hi: {
            heroTitle: "स्थानीय को समर्थन करें · असली खरीदें · हरित यात्रा करें",
            heroSubtitle: "झारखंड की हस्तशिल्प, इको-होमस्टे और सांस्कृतिक अनुभवों को खोजें।",
            ecoTitle: "🌍 क्यों मार्केटप्लेस?",
            ecoMessage: "प्रत्येक खरीद आदिवासी कारीगरों, इको-होमस्टे और समुदाय-नेतृत्व वाले सांस्कृतिक अनुभवों का समर्थन करती है। यहां खरीदारी करके आप सीधे सतत आजीविका और इको-टूरिज्म को बढ़ावा देते हैं।",
            carbonTitle: "📊 कार्बन पदचिह्न ट्रैकर",
            carbonMessage: "अपनी यात्रा के कार्बन प्रभाव का अनुमान लगाएँ और इसे संतुलित करने का तरीका जानें।",
            ecoTipsTitle: "💡 यात्रियों के लिए इको-टिप्स",
            ecoTips: [
              { icon: '💧', text: "पुन: प्रयोग योग्य पानी की बोतल साथ रखें और प्लास्टिक से बचें।" },
              { icon: '🏡', text: "बड़े होटलों की बजाय इको-होमस्टे और सामुदायिक गाइड का समर्थन करें।" },
              { icon: '🤝', text: "आदिवासी परंपराओं का सम्मान करें और फोटो लेने से पहले अनुमति लें।" },
              { icon: '🗑️', text: "जंगलों या झरनों में कचरा न फैलाएं, झारखंड को स्वच्छ रखें।" },
              { icon: '🎨', text: "आयातित वस्तुओं की बजाय असली स्थानीय हस्तशिल्प खरीदें।" },
              { icon: '🍽️', text: "स्थानीय, मौसमी भोजन खाएं।" },
              { icon: '🐾', text: "वन्यजीवों को दूर से देखें और उन्हें खिलाने से बचें।" }
            ],
            footer: "© 2025 स्मार्ट झारखंड पर्यटन | इको और सांस्कृतिक पर्यटन को बढ़ावा",
            explore: "देखें",
            ecoBadge: "इको प्रमाणित"
          }
        };

        // ================== Category Renderer ==================
        function showCategory(category, lang = "en") {
          const container = document.getElementById("products");
          container.innerHTML = "";

          products[category].forEach(item => {
            const card = document.createElement("div");
            card.className = "product-card";
            const itemName = lang === "hi" ? item.name_hi : item.name;
            const badgeText = translations[lang].ecoBadge;
            const exploreText = translations[lang].explore;

            card.innerHTML = `
              <img src="${item.img}" alt="${itemName}">
              <h3>${itemName}</h3>
              <p class="price">${item.price}</p>
              ${item.eco ? '<span class="eco-badge" onclick="showEcoInfo()">Eco Verified</span>' : ''}
              <br>
              <button>${exploreText}</button>
            `;
            container.appendChild(card);
          });
        }

        function showEcoInfo() {
          if (!document.getElementById("eco-popup")) {
            const popup = document.createElement("div");
            popup.id = "eco-popup";
            popup.innerHTML = `
              <div class="eco-popup-content">
                <h2>🌱 Eco Verified</h2>
                <p>
                  These products and experiences are recognized for supporting 
                  sustainable practices, reducing environmental impact, and 
                  empowering local communities in Jharkhand. 
                  By choosing Eco Verified, you promote eco-tourism and help preserve 
                  Jharkhand’s natural and cultural heritage. 
                </p>
                <button onclick="closeEcoInfo()">Close</button>
              </div>
            `;
            document.body.appendChild(popup);
          }
        }

        function closeEcoInfo() {
          const popup = document.getElementById("eco-popup");
          if (popup) popup.remove();
        }

        // ================== Language Switcher ==================
        function switchLanguage(lang) {
          document.querySelector(".hero h1").innerText = translations[lang].heroTitle;
          document.querySelector(".hero p").innerText = translations[lang].heroSubtitle;
          document.querySelector(".eco-message h2").innerText = translations[lang].ecoTitle;
          document.querySelector(".eco-message p").innerText = translations[lang].ecoMessage;
          document.querySelector(".carbon-tracker h2").innerText = translations[lang].carbonTitle;
          document.querySelector(".carbon-tracker p").innerText = translations[lang].carbonMessage;
          document.querySelector(".eco-tips h2").innerText = translations[lang].ecoTipsTitle;
          
          const tipsContainer = document.getElementById("eco-tips-container");
          tipsContainer.innerHTML = "";
          translations[lang].ecoTips.forEach(tip => {
            const tipCard = document.createElement("div");
            tipCard.className = "tip-card";
            tipCard.innerHTML = `
              <span class="tip-icon">${tip.icon}</span>
              <p class="tip-text">${tip.text}</p>
            `;
            tipsContainer.appendChild(tipCard);
          });

          document.querySelector(".footer p").innerText = translations[lang].footer;

          const activeCategory = document.querySelector(".categories button.active")?.dataset.category || "handicrafts";
          showCategory(activeCategory, lang);
        }

        // ================== Carbon Footprint Calculator ==================
        document.getElementById("carbon-form").addEventListener("submit", function(e) {
          e.preventDefault();
          const distance = document.getElementById("distance").value;
          const transport = document.getElementById("transport").value;

          let emissionFactor = 0.12;
          if (transport === "bus") emissionFactor = 0.05;
          if (transport === "train") emissionFactor = 0.04;
          if (transport === "flight") emissionFactor = 0.18;

          const footprint = (distance * emissionFactor).toFixed(2);
          document.getElementById("carbon-result").innerText =
            `Estimated Carbon Emission: ${footprint} kg CO₂. Consider offsetting this by planting trees or supporting eco-projects in Jharkhand 🌱`;
        });
        
        // ================== Navbar Scroll Effect ==================
        window.addEventListener('scroll', function() {
            const header = document.getElementById('main-header');
            const scrollPosition = window.scrollY;
            const scrollThreshold = 100;
            if (scrollPosition > scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // ================== Event Listeners & Initial Load ==================
        window.onload = function() {
            // Category buttons
            document.querySelectorAll(".categories button").forEach(button => {
                button.addEventListener("click", function() {
                    document.querySelector(".categories button.active")?.classList.remove("active");
                    this.classList.add("active");
                    showCategory(this.dataset.category, document.getElementById("language-switch").value);
                });
            });

            // Language switch
            document.getElementById("language-switch").addEventListener("change", function() {
                const selectedLang = this.value;
                switchLanguage(selectedLang);
            });
            
            showCategory("handicrafts", "en");
            switchLanguage("en");
        };