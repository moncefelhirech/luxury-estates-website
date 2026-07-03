// --- Wait for the DOM to fully load ---
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Dynamic Navbar Background Change on Scroll
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(11, 15, 25, 0.95)";
            navbar.style.borderBottom = "1px solid #D4AF37"; // Golden touch on scroll
        } else {
            navbar.style.background = "rgba(11, 15, 25, 0.9)";
            navbar.style.borderBottom = "1px solid #232D42";
        }
    });

    // 2. Advanced Search Filter (Price is Optional)
    const searchBtn = document.querySelector(".btn-search");
    if (searchBtn) {
        searchBtn.addEventListener("click", (e) => {
            e.preventDefault();
            
            // 1. نجيبو القيم لي اختارهم الكليان
            const selectedLocation = document.querySelectorAll(".filter-group select")[0].value.toLowerCase();
            const selectedType = document.querySelectorAll(".filter-group select")[1].value.toLowerCase();
            const selectedPriceRange = document.querySelectorAll(".filter-group select")[2].value; // هادي تقدر تكون خاوية ""

            // 2. دابا غير المدينة والنوع هما لي إجباريين ف البحث
            if (!selectedLocation || !selectedType) {
                alert("Please select both Location and Property Type!");
                return;
            }

            const propertyCards = document.querySelectorAll(".property-card");
            let visibleCount = 0;

            propertyCards.forEach(card => {
                const cardLocation = card.querySelector(".location").textContent.toLowerCase();
                const cardTitle = card.querySelector("h3").textContent.toLowerCase();
                const cardPriceText = card.querySelector(".price").textContent.replace(/[^0-9]/g, '');
                const cardPrice = parseInt(cardPriceText);

                // 3. منطق الفلترة حسب الثمن (يرجع True تلقائياً إيلا الكليان ما حددش الثمن)
                let matchesPrice = false;
                
                if (selectedPriceRange === "") {
                    matchesPrice = true; // إيلا خلاها "Select Price"، كيتلغى الفلتر د الثمن ويخرجوا كاع الديور
                } else if (selectedPriceRange === "range1" && cardPrice >= 500000 && cardPrice <= 1000000) {
                    matchesPrice = true;
                } else if (selectedPriceRange === "range2" && cardPrice > 1000000 && cardPrice <= 3000000) {
                    matchesPrice = true;
                } else if (selectedPriceRange === "range3" && cardPrice > 3000000) {
                    matchesPrice = true;
                }

                // 4. مقارنة المدينة والنوع
                const matchesLocation = cardLocation.includes(selectedLocation);
                const matchesType = cardTitle.includes(selectedType);

                // 5. النتيجة النهائية لـ هاد الكارت
                if (matchesLocation && matchesType && matchesPrice) {
                    card.style.display = "block";
                    card.style.animation = "fadeIn 0.5s ease";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            // إظهار أو إخفاء ميسج "No Results"
            const noResultsMsg = document.getElementById("noResultsMessage");
            if (visibleCount === 0) {
                noResultsMsg.style.display = "block";
            } else {
                noResultsMsg.style.display = "none";
            }

            //  ⬇️
            const featuredSection = document.querySelector(".featured-section");
            if (featuredSection) {
                featuredSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    // 3. Tour Booking Form Submission (Details Page)
    const tourForm = document.querySelector(".tour-form");
    if (tourForm) {
        tourForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const fullName = tourForm.querySelectorAll("input")[0].value;
            const email = tourForm.querySelectorAll("input")[1].value;
            const date = tourForm.querySelectorAll("input")[2].value;

            // Show Custom Professional Receipt / Confirmation
            alert(`✨ Private Tour Requested! ✨\n\nThank you, ${fullName}.\nOur luxury real estate agent will contact you at ${email} to confirm your exclusive viewing on ${date}.`);
            
            tourForm.reset();
        });
    }

    // 4. Contact Message Form Submission (Contact Page)
    const messageForm = document.querySelector(".message-form");
    if (messageForm) {
        messageForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const firstName = messageForm.querySelectorAll("input")[0].value;
            
            alert(`✉️ Message Sent Successfully!\n\nThank you, ${firstName}. Our team will review your request and get back to you within 24 hours.`);
            messageForm.reset();
        });
    }
});