document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const navButtons = document.querySelectorAll('.nav-btn');
    const branchTitle = document.getElementById('branch-title');

    // Armed Forces Knowledge Base
    const KNOWLEDGE_BASE = {
        army: {
            keywords: ['army', 'mountain', 'soldier', 'agniveer', 'rank'],
            responses: [
                "The Indian Army is the land-based branch and the largest component of the Indian Armed Forces. Our motto is **'Service Before Self'**.",
                "To join the Army as an Officer, you can apply through NDA (National Defence Academy), CDS (Combined Defence Services), or TGC (Technical Graduate Course).",
                "The **Agnipath Scheme** is the latest recruitment model where youth serve for 4 years as Agniveers. Exceptional performers may be retained."
            ]
        },
        navy: {
            keywords: ['navy', 'ship', 'submarine', 'ocean', 'marcos'],
            responses: [
                "The Indian Navy protects our maritime interests. Its motto is **'Sham No Varunah'** (May the Lord of Water be auspicious unto us).",
                "Key naval assets include our aircraft carriers like **INS Vikrant** and our fleet of stealth frigates and nuclear submarines.",
                "Interested in the deep? You can join the **MARCOS** (Marine Commandos), one of the world's most elite special forces."
            ]
        },
        airforce: {
            keywords: ['air force', 'iaf', 'jet', 'rafale', 'pilot'],
            responses: [
                "The Indian Air Force ensures our air superiority. Its motto is **'Touch the Sky with Glory'**.",
                "The IAF fleet includes advanced multi-role fighters like the **Rafale**, Su-30MKI, and the indigenous **Tejas** LCA.",
                "Aspiring pilots can join the IAF through the AFCAT (Air Force Common Admission Test) or NDA."
            ]
        },
        general: {
            keywords: ['join', 'recruitment', 'exam', 'nda', 'cds', 'officer'],
            responses: [
                "The primary entry points for officers are the **NDA** (Pune) for 12th pass students and **IMA** (Dehradun) or **OTA** (Chennai) for graduates.",
                "Prepare for the **SSB (Services Selection Board)** interview, which tests your personality and leadership potential over 5 days.",
                "Physical fitness is paramount. Start a consistent regime focusing on endurance, strength, and mental agility."
            ]
        },
        fallback: [
            "I'm analyzing your tactical query. Could you please specify if you're interested in the Army, Navy, or Air Force?",
            "Sentinel is at your service. For recruitment details, please visit joinindianarmy.nic.in, joinindiannavy.gov.in, or careerindianairforce.cdac.in.",
            "That's an interesting question. I'm trained to help with Defence related queries. How else can I assist with your career path?"
        ]
    };

    // Gallantry Wall Data
    const GALLANTRY_HEROES = [
        {
            name: "Captain Vikram Batra",
            rank: "PARAM VIR CHAKRA",
            desc: "The Lion of Kargil. His bravery in recapturing Point 5140 and Point 4875 transformed the Kargil War. Famous for the catchphrase 'Yeh Dil Maange More!'",
            img: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Capt_Vikram_Batra_PVC.jpg/220px-Capt_Vikram_Batra_PVC.jpg"
        },
        {
            name: "Major Sandeep Unnikrishnan",
            rank: "ASHOKA CHAKRA",
            desc: "Led the 1st Battalion National Security Guards during the 26/11 Mumbai terror attacks. His final words: 'Don't come up, I will handle them.'",
            img: "https://upload.wikimedia.org/wikipedia/en/0/07/Major_Sandeep_Unnikrishnan.jpg"
        },
        {
            name: "Subedar Major Yogendra Singh Yadav",
            rank: "PARAM VIR CHAKRA",
            desc: "Youngest recipient of the PVC. Despite being hit by 15 bullets, he climbed the snow-covered Tiger Hill to neutralize bunks.",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Subedar_Major_Yogendra_Singh_Yadav.jpg/220px-Subedar_Major_Yogendra_Singh_Yadav.jpg"
        }
    ];

    // --- Core Functions ---

    /**
     * Gallantry Modal Elements
     */
    const gallantryBtn = document.getElementById('gallantry-btn');
    const modal = document.getElementById('gallantry-modal');
    const closeModal = document.querySelector('.close-modal');
    const gallantryGrid = document.getElementById('gallantry-grid');

    function populateGallantryWall() {
        gallantryGrid.innerHTML = GALLANTRY_HEROES.map(hero => `
            <div class="hero-card">
                <img src="${hero.img}" alt="${hero.name}" class="hero-img">
                <div class="hero-info">
                    <p class="hero-rank">${hero.rank}</p>
                    <p class="hero-name">${hero.name}</p>
                    <p class="hero-desc">${hero.desc}</p>
                </div>
            </div>
        `).join('');
    }

    gallantryBtn.addEventListener('click', () => {
        populateGallantryWall();
        modal.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    /**
     * Add a message to the chat UI
     * @param {string} text 
     * @param {string} sender 'bot' or 'user'
     */
    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        msgDiv.innerHTML = `
            <div class="message-content">
                <p>${text}</p>
            </div>
            <span class="message-time">${time}</span>
        `;

        chatContainer.appendChild(msgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    /**
     * Simulate a bot thinking and responding
     * @param {string} query 
     */
    function processQuery(query) {
        const lowerQuery = query.toLowerCase();
        let response = "";

        // Simple Keyword Matching
        if (lowerQuery.includes('army') || lowerQuery.includes('soldier')) {
            response = KNOWLEDGE_BASE.army.responses[Math.floor(Math.random() * KNOWLEDGE_BASE.army.responses.length)];
        } else if (lowerQuery.includes('navy') || lowerQuery.includes('ship') || lowerQuery.includes('sea')) {
            response = KNOWLEDGE_BASE.navy.responses[Math.floor(Math.random() * KNOWLEDGE_BASE.navy.responses.length)];
        } else if (lowerQuery.includes('air force') || lowerQuery.includes('iaf') || lowerQuery.includes('plane') || lowerQuery.includes('pilot')) {
            response = KNOWLEDGE_BASE.airforce.responses[Math.floor(Math.random() * KNOWLEDGE_BASE.airforce.responses.length)];
        } else if (lowerQuery.includes('join') || lowerQuery.includes('how to') || lowerQuery.includes('recruitment')) {
            response = KNOWLEDGE_BASE.general.responses[Math.floor(Math.random() * KNOWLEDGE_BASE.general.responses.length)];
        } else {
            response = KNOWLEDGE_BASE.fallback[Math.floor(Math.random() * KNOWLEDGE_BASE.fallback.length)];
        }

        // Show typing indicator
        const typingId = showTypingIndicator();

        setTimeout(() => {
            removeTypingIndicator(typingId);
            appendMessage(response, 'bot');
        }, 1200);
    }

    /**
     * Handle Send Action
     */
    function handleSend() {
        const text = userInput.value.trim();
        if (text) {
            appendMessage(text, 'user');
            userInput.value = '';
            processQuery(text);
        }
    }

    /**
     * External trigger for sending messages (e.g. from buttons)
     */
    window.sendMessage = (text) => {
        appendMessage(text, 'user');
        processQuery(text);
    };

    /**
     * UI State Management for Branch Switching
     */
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            navButtons.forEach(b => b.classList.remove('active'));
            // Add active to current
            btn.classList.add('active');
            
            const branch = btn.dataset.branch;
            updateUITheme(branch);
        });
    });

    function updateUITheme(branch) {
        const body = document.body;
        body.classList.remove('army-theme', 'navy-theme', 'airforce-theme');
        
        switch(branch) {
            case 'army':
                branchTitle.innerText = "INDIAN ARMY COMMAND";
                body.classList.add('army-theme');
                break;
            case 'navy':
                branchTitle.innerText = "INDIAN NAVY COMMAND";
                body.classList.add('navy-theme');
                break;
            case 'airforce':
                branchTitle.innerText = "INDIAN AIR FORCE COMMAND";
                body.classList.add('airforce-theme');
                break;
            default:
                branchTitle.innerText = "MODERN DEFENCE ASSISTANT";
        }
    }

    // Helper functions for typing indicator
    function showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const div = document.createElement('div');
        div.id = id;
        div.className = 'message bot-message typing-indicator';
        div.innerHTML = `
            <div class="message-content">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        chatContainer.appendChild(div);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        return id;
    }

    function removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    // Event Listeners
    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
});
