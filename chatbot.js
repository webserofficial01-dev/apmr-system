/* =====================================================
   APMR SYSTEM - AI CHATBOT
   Smart Assistant for Tech Services
   ===================================================== */

(function() {
  'use strict';

  // ============ KNOWLEDGE BASE ============
  const KNOWLEDGE_BASE = [
    // ===== APMR SYSTEM SERVICES =====
    {
      keywords: ['service', 'services', 'what do you', 'offer', 'provide', 'work', 'do you do'],
      response: `🛠️ <strong>APMR SYSTEM offers these services:</strong>

<strong>💻 Computer Services:</strong>
• Hardware repair & upgrades
• Software installation & troubleshooting
• OS installation (Windows/Linux)
• Virus removal & data recovery

<strong>📱 Mobile Services:</strong>
• Screen replacement
• Battery & software issues
• All smartphone brands

<strong>📹 CCTV Services:</strong>
• HD camera sales & installation
• DVR/NVR setup
• Remote viewing on mobile

<strong>🌐 Networking:</strong>
• LAN/Wi-Fi setup
• Office IT infrastructure

💬 <em>Ask me about any specific service!</em>`
    },
    {
      keywords: ['contact', 'phone', 'number', 'call', 'reach', 'mobile number', 'whatsapp'],
      response: `📞 <strong>Contact APMR SYSTEM:</strong>

• <strong>Phone:</strong> +91 9944268842
• <strong>Email:</strong> apmrsystem@gmail.com
• <strong>WhatsApp:</strong> +91 9944268842
• <strong>Address:</strong> Ponnai Main Road, Agravaram, Ranipet - 632405

<strong>Working Hours:</strong> Mon - Sat, 9:00 AM - 6:00 PM

💬 You can also use the contact form on our website!`
    },
    {
      keywords: ['address', 'location', 'shop', 'where', 'find you', 'located', 'place'],
      response: `📍 <strong>Our Shop Address:</strong>

APMR SYSTEM
Ponnai Main Road, Agravaram
Ranipet - 632405
Tamil Nadu, India

🕐 <strong>Working Hours:</strong>
Monday - Saturday: 9:00 AM - 6:00 PM
Sunday: Closed

🚗 Visit us for any tech service or product inquiry!`
    },
    {
      keywords: ['hour', 'timing', 'time', 'open', 'close', 'when', 'schedule', 'working hours'],
      response: `🕐 <strong>APMR SYSTEM Working Hours:</strong>

• <strong>Monday - Saturday:</strong> 9:00 AM - 6:00 PM
• <strong>Sunday:</strong> Closed

For urgent issues, you can WhatsApp us at <strong>+91 9944268842</strong> anytime!`
    },
    {
      keywords: ['owner', 'founder', 'mohanraj', 'who', 'managed', 'about company', 'about you'],
      response: `👨‍💼 <strong>About APMR SYSTEM:</strong>

Founded and owned by <strong>A.P. Mohanraj</strong>, APMR SYSTEM has been serving customers with reliable, affordable, and professional tech services since <strong>2016</strong>.

We specialize in:
• Computer hardware & software
• Mobile repair
• CCTV installation
• Computer products & networking

<strong>📊 Our Track Record:</strong>
• 500+ Happy Customers
• 8+ Years Experience
• 750+ Projects Completed`
    },
    {
      keywords: ['price', 'cost', 'rate', 'charge', 'fee', 'how much', 'expensive', 'cheap'],
      response: `💰 <strong>Pricing at APMR SYSTEM:</strong>

We offer <strong>affordable and competitive prices</strong> for all services. The exact cost depends on:
• Type of service/product
• Brand & specifications
• Complexity of the work

<strong>📋 Free Quote:</strong>
Contact us at <strong>+91 9944268842</strong> or visit our shop for a free estimate. We'll give you the best price! 💯`
    },
    {
      keywords: ['warranty', 'guarantee', 'assurance'],
      response: `✅ <strong>Warranty Information:</strong>

We provide warranty on:
• New products (as per manufacturer)
• Repair services (service warranty)
• CCTV installation

📞 Contact <strong>+91 9944268842</strong> for specific warranty details on your purchase.`
    },
    {
      keywords: ['review', 'feedback', 'testimonial', 'rating', 'customer'],
      response: `⭐ <strong>Customer Reviews:</strong>

We have <strong>500+ happy customers</strong> with an excellent average rating! 

You can:
• Read reviews in the <strong>Reviews section</strong> of our website
• Submit your own review using the form
• Check our Facebook: facebook.com/mohan.apmr

💬 Your feedback helps us serve you better!`
    },

    // ===== COMPUTER BASICS =====
    {
      keywords: ['ram', 'memory', 'random access memory'],
      response: `💾 <strong>RAM (Random Access Memory):</strong>

RAM is your computer's <strong>short-term memory</strong> used to store data that the CPU is actively using.

<strong>Key Points:</strong>
• <strong>More RAM = Better multitasking</strong>
• 4GB - Basic use (web, office)
• 8GB - Standard use
• 16GB - Gaming & heavy work
• 32GB+ - Professional work, video editing

<strong>Types:</strong> DDR3, DDR4 (most common), DDR5 (newest)

<strong>💡 Tip:</strong> Upgrade to DDR4 3200MHz for best value!`
    },
    {
      keywords: ['cpu', 'processor', 'intel', 'amd', 'ryzen', 'core i'],
      response: `🧠 <strong>CPU (Central Processing Unit):</strong>

The CPU is the <strong>brain of your computer</strong> that processes instructions.

<strong>Popular Brands:</strong>
• <strong>Intel:</strong> Core i3, i5, i7, i9
• <strong>AMD:</strong> Ryzen 3, 5, 7, 9

<strong>💡 Recommendations:</strong>
• <strong>Office work:</strong> i3 / Ryzen 3
• <strong>Gaming:</strong> i5 / Ryzen 5
• <strong>Content creation:</strong> i7 / Ryzen 7
• <strong>Professional:</strong> i9 / Ryzen 9

Want help choosing? Visit our shop! 🛠️`
    },
    {
      keywords: ['gpu', 'graphics card', 'nvidia', 'rtx', 'gtx', 'radeon', 'video card'],
      response: `🎮 <strong>GPU (Graphics Processing Unit):</strong>

The GPU handles <strong>graphics, video, and gaming performance</strong>.

<strong>Popular Options:</strong>
• <strong>NVIDIA:</strong> GTX 1650, RTX 3050, 3060, 4060, 4070
• <strong>AMD:</strong> RX 6600, 6700, 7800

<strong>💡 Use Cases:</strong>
• 🎮 Gaming: RTX 3060 / RX 6600+
• 🎬 Video editing: RTX 4060+
• 💼 Office work: Integrated graphics is fine

We build custom gaming PCs at APMR SYSTEM! 🎯`
    },
    {
      keywords: ['motherboard', 'mainboard', 'mobo'],
      response: `🔌 <strong>Motherboard:</strong>

The motherboard is the <strong>main circuit board</strong> that connects all components.

<strong>Key Points:</strong>
• Choose based on CPU socket (LGA for Intel, AM5 for AMD)
• Must match your RAM type (DDR4/DDR5)
• Consider expansion slots (PCIe, M.2)
• Brands: ASUS, MSI, Gigabyte, ASRock

<strong>💡 Tip:</strong> Don't cheap out on motherboard — it affects system stability!`
    },
    {
      keywords: ['storage', 'ssd', 'hdd', 'hard disk', 'nvme', 'm.2'],
      response: `💽 <strong>Storage Devices:</strong>

<strong>HDD (Hard Disk Drive):</strong>
• Cheap, large capacity (1TB+)
• Slower (mechanical)

<strong>SSD (Solid State Drive):</strong>
• 5-10x faster than HDD
• Recommended for OS installation

<strong>NVMe M.2:</strong>
• Fastest storage (up to 7000 MB/s)
• Direct motherboard connection

<strong>💡 Recommendation:</strong>
• 256GB NVMe for OS
• 1TB SSD for files/games

🚀 SSD makes your PC 5x faster!`
    },
    {
      keywords: ['psu', 'power supply', 'smps', 'watt'],
      response: `⚡ <strong>PSU (Power Supply Unit):</strong>

The PSU converts AC power to DC for your components.

<strong>Choose by wattage:</strong>
• Office PC: 400-450W
• Gaming PC: 550-650W
• High-end: 750W+

<strong>💡 Tips:</strong>
• Get 80+ Bronze certified
• Never cheap out on PSU!
• Brands: Corsair, Cooler Master, Antec

⚠️ <em>Need a PSU upgrade? Visit APMR SYSTEM!</em>`
    },
    {
      keywords: ['computer slow', 'pc slow', 'laptop slow', 'speed up', 'faster', 'lag', 'hanging'],
      response: `🐢 <strong>Why is your computer slow?</strong>

<strong>Common reasons:</strong>
1. 💾 <strong>Full RAM</strong> - Upgrade to 8GB+
2. 🦠 <strong>Virus/Malware</strong> - Need antivirus scan
3. 💽 <strong>Old HDD</strong> - Upgrade to SSD!
4. 🔥 <strong>Overheating</strong> - Clean dust, replace thermal paste
5. 🗑️ <strong>Too many startup programs</strong>
6. 📅 <strong>Windows needs update</strong>

<strong>💡 Best fix:</strong> Upgrade to SSD — it makes ANY computer faster!

🛠️ Bring your PC to APMR SYSTEM for a free check-up!`
    },
    {
      keywords: ['windows', 'install', 'installation', 'os', 'operating system', 'reinstall'],
      response: `🪟 <strong>Windows Installation:</strong>

We install all Windows versions:
• Windows 10
• Windows 11

<strong>Our service includes:</strong>
• OS installation
• Driver setup
• Essential software
• Activation support

<strong>💡 Recommendation:</strong> Windows 11 for new PCs, Windows 10 for older systems.

💰 <strong>Affordable installation charges!</strong>
📞 Call: +91 9944268842`
    },
    {
      keywords: ['virus', 'malware', 'antivirus', 'trojan', 'popup', 'adware', 'infected'],
      response: `🦠 <strong>Virus & Malware Removal:</strong>

<strong>Signs your PC is infected:</strong>
• Random popups & ads
• Browser redirects
• Slow performance
• Unknown programs
• Files locked (ransomware)

<strong>What we do:</strong>
1. Full system scan
2. Remove all threats
3. Install antivirus
4. Clean up registry
5. Browser cleanup

<strong>💡 Prevention:</strong> Install good antivirus (Quick Heal, Kaspersky, Windows Defender) and avoid suspicious websites.

🛠️ Visit APMR for complete virus removal!`
    },
    {
      keywords: ['data recovery', 'recover', 'lost data', 'deleted files', 'formatted'],
      response: `💾 <strong>Data Recovery:</strong>

<strong>We can recover data from:</strong>
• Formatted hard drives
• Corrupted partitions
• Failed HDDs/SSDs
• Pen drives & SD cards
• Accidentally deleted files

<strong>⚠️ Important Tips:</strong>
• Don't write new data to the drive
• Don't try DIY recovery software
• Bring it to professionals ASAP

<strong>💰 Cost:</strong> Depends on drive condition. Free diagnosis!

📞 Call us: +91 9944268842`
    },
    {
      keywords: ['backup', 'back up', 'cloud storage'],
      response: `☁️ <strong>Data Backup Tips:</strong>

<strong>3-2-1 Backup Rule:</strong>
• <strong>3</strong> copies of your data
• <strong>2</strong> different storage types
• <strong>1</strong> offsite (cloud)

<strong>Options:</strong>
• External HDD
• USB Pen drive
• Google Drive (15GB free)
• OneDrive (5GB free)

<strong>💡 Automate!</strong> Use Windows Backup or third-party software for automatic backups.

⚠️ <em>Don't wait for data loss — backup today!</em>`
    },

    // ===== CCTV BASICS =====
    {
      keywords: ['cctv', 'camera', 'security camera', 'surveillance', 'security system'],
      response: `📹 <strong>CCTV Camera Basics:</strong>

<strong>Types of CCTV:</strong>
• <strong>Dome Camera</strong> - Indoor, ceiling mount
• <strong>Bullet Camera</strong> - Outdoor, long-range
• <strong>PTZ Camera</strong> - Pan, tilt, zoom
• <strong>IP Camera</strong> - Network-based, HD

<strong>Key Features:</strong>
• HD/4K resolution
• Night vision (IR)
• Weatherproof (IP66+)
• Motion detection
• Mobile viewing

<strong>💡 Recommendation:</strong> Hikvision, CP Plus, Dahua for best quality.

🛠️ APMR offers complete installation!`
    },
    {
      keywords: ['dvr', 'nvr', 'recorder', 'recording', 'storage'],
      response: `📼 <strong>DVR vs NVR:</strong>

<strong>DVR (Digital Video Recorder):</strong>
• Works with analog/HD cameras
• Uses coaxial cable
• Cheaper

<strong>NVR (Network Video Recorder):</strong>
• Works with IP cameras
• Uses Ethernet cable
• Better quality, scalable

<strong>💡 Storage calculation:</strong>
• 1 camera @ 1080p = ~30GB/day
• 4 cameras @ 1 week = ~1TB
• Always add 30% extra capacity

We help you choose the right system! 📞`
    },
    {
      keywords: ['cctv install', 'installation', 'install camera', 'setup camera'],
      response: `🛠️ <strong>CCTV Installation Process:</strong>

<strong>Step 1:</strong> Site survey & consultation
<strong>Step 2:</strong> Choose cameras & DVR/NVR
<strong>Step 3:</strong> Cable laying (coaxial/Ethernet)
<strong>Step 4:</strong> Camera mounting
<strong>Step 5:</strong> DVR/NVR configuration
<strong>Step 6:</strong> Mobile app setup for remote view
<strong>Step 7:</strong> Training & handover

<strong>💡 We install for:</strong>
• Homes (4-8 cameras)
• Shops & offices
• Warehouses & factories
• Schools & hospitals

📞 Free site survey: +91 9944268842`
    },
    {
      keywords: ['cctv cost', 'cctv price', 'camera price', 'cctv charge'],
      response: `💰 <strong>CCTV Pricing Guide:</strong>

<strong>Basic Home Setup (2-4 cameras):</strong>
• HD cameras (2MP): ₹1,500-2,500 each
• DVR 4-channel: ₹3,000-5,000
• Installation: ₹500-1,000 per camera

<strong>Office Setup (8-16 cameras):</strong>
• HD/4K cameras: ₹2,500-8,000 each
• DVR/NVR: ₹8,000-25,000
• Installation: Variable

<strong>💡 Best Brands:</strong> Hikvision, CP Plus, Dahua

📞 <strong>Get FREE quotation:</strong> +91 9944268842`
    },
    {
      keywords: ['remote view', 'mobile view', 'watch cctv on mobile', 'live view'],
      response: `📱 <strong>Remote CCTV Viewing:</strong>

Yes! You can watch your CCTV cameras <strong>live from anywhere</strong> on your phone!

<strong>How we set it up:</strong>
1. Connect DVR/NVR to internet
2. Install app (iVMS, gDMSS, etc.)
3. Scan QR code or add device
4. View live & recorded footage

<strong>Apps:</strong>
• Hik-Connect (Hikvision)
• gDMSS (Dahua)
• CP Plus EzyKam

<strong>💡 Requires:</strong> Internet at both shop and phone location.

🛠️ We set this up for FREE with installation!`
    },
    {
      keywords: ['night vision', 'dark', 'low light', 'infrared'],
      response: `🌙 <strong>Night Vision Cameras:</strong>

<strong>Types:</strong>
• <strong>IR (Infrared)</strong> - Black & white in dark
• <strong>Color Night Vision</strong> - With white light LED
• <strong>Starlight</strong> - Low-light color

<strong>Range:</strong>
• Indoor: 20-30 meters
• Outdoor: 30-50+ meters
• Long-range: 100m+

<strong>💡 Tips:</strong>
• Look for cameras with 0 Lux rating
• Check IR LED count (more = better)
• Avoid pointing IR cameras at glass (reflections)

We recommend <strong>Hikvision ColorVu</strong> for 24/7 color!`
    },

    // ===== MOBILE BASICS =====
    {
      keywords: ['phone', 'mobile', 'smartphone', 'cell phone'],
      response: `📱 <strong>Mobile Phone Services:</strong>

<strong>Repairs we do:</strong>
• Screen replacement
• Battery replacement
• Charging port repair
• Speaker/mic issues
• Camera repair
• Software flashing
• Water damage recovery
• Unlocking

<strong>Brands we service:</strong>
• Apple iPhone
• Samsung
• OnePlus, Xiaomi, Realme
• Vivo, Oppo
• All other brands

<strong>💡 Quick fixes often take 1-2 hours!</strong>

📞 Book: +91 9944268842`
    },
    {
      keywords: ['screen', 'display', 'broken screen', 'cracked', 'glass'],
      response: `📱 <strong>Screen Replacement:</strong>

<strong>Types of screen damage:</strong>
• Cracked glass only
• Touch not working
• Display lines/black
• Dead pixels

<strong>Brands & price range:</strong>
• iPhone: ₹3,000 - 25,000 (model dependent)
• Samsung: ₹2,000 - 15,000
• OnePlus/Xiaomi: ₹1,500 - 8,000

<strong>⏱️ Time:</strong> Usually 1-3 hours

<strong>💡 We use original/original-quality parts!</strong>

🛠️ Walk-in or call: +91 9944268842`
    },
    {
      keywords: ['battery', 'phone battery', 'drain', 'battery backup'],
      response: `🔋 <strong>Mobile Battery Issues:</strong>

<strong>Signs you need battery replacement:</strong>
• Drains fast (less than 1 day)
• Phone heats up
• Sudden shutdown at 20-30%
• Battery swollen
• Charging very slow

<strong>Tips to extend battery life:</strong>
1. Lower screen brightness
2. Close background apps
3. Turn off Bluetooth/GPS when not needed
4. Don't charge to 100% every time
5. Use original charger

<strong>💡 Replace battery every 2-3 years!</strong>

We stock genuine batteries for all brands! 🔋`
    },
    {
      keywords: ['phone slow', 'mobile slow', 'hang', 'lagging phone'],
      response: `🐌 <strong>Why is your phone slow?</strong>

<strong>Common reasons:</strong>
1. 💾 <strong>Storage full</strong> - Keep 20% free
2. 🦠 <strong>Malware/Virus</strong> - Avoid unknown apps
3. 🔄 <strong>Outdated software</strong> - Update regularly
4. 📱 <strong>Old hardware</strong> - RAM/Processor limit
5. 🔋 <strong>Battery degraded</strong>
6. 🌡️ <strong>Overheating</strong>

<strong>Quick fixes:</strong>
• Restart your phone
• Clear cache (Settings → Storage)
• Remove unused apps
• Factory reset (backup first!)

<strong>💡 We offer phone optimization at APMR!</strong>`
    },
    {
      keywords: ['android', 'ios', 'iphone', 'operating system'],
      response: `📱 <strong>Android vs iOS:</strong>

<strong>Android:</strong>
• Made by Google
• Used by Samsung, Xiaomi, OnePlus, etc.
• More customization
• Wider price range
• Google Play Store

<strong>iOS (Apple):</strong>
• Used only on iPhone
• More secure
• Smoother updates
• Premium pricing
• Apple App Store

<strong>💡 Which to choose?</strong>
• <strong>Budget:</strong> Android
• <strong>Privacy/Ecosystem:</strong> iOS
• <strong>Customization:</strong> Android

We service BOTH at APMR! 🛠️`
    },
    {
      keywords: ['app', 'application', 'install app', 'download'],
      response: `📲 <strong>Mobile Apps Guide:</strong>

<strong>Official Stores:</strong>
• <strong>Android:</strong> Google Play Store
• <strong>iPhone:</strong> Apple App Store

<strong>⚠️ Never install apps from:</strong>
• Unknown websites
• Random APK files
• "Free" paid app offers

<strong>💡 Tips for safe apps:</strong>
• Check reviews & ratings
• Look at developer name
• Check permissions requested
• Read privacy policy
• Keep apps updated

<strong>Need help with apps?</strong> Visit APMR SYSTEM! 🛠️`
    },

    // ===== NETWORKING =====
    {
      keywords: ['wifi', 'wi-fi', 'wireless', 'internet', 'router'],
      response: `📶 <strong>WiFi & Router Basics:</strong>

<strong>Router Types:</strong>
• Single-band (2.4GHz) - Slower, longer range
• Dual-band (2.4 + 5GHz) - Best choice
• Tri-band - For heavy usage

<strong>Tips for better WiFi:</strong>
1. 📍 Place router in central location
2. 📏 Keep away from microwaves
3. 🔒 Use WPA2/WPA3 password
4. 🔄 Update firmware regularly
5. 📡 Use 5GHz for speed, 2.4GHz for range

<strong>💡 Common brands:</strong> TP-Link, D-Link, Jio Fiber, Airtel Xstream

🛠️ We set up home & office WiFi networks!`
    },
    {
      keywords: ['lan', 'network', 'ethernet', 'cable'],
      response: `🌐 <strong>LAN & Networking:</strong>

<strong>LAN (Local Area Network):</strong>
• Connects devices in a small area
• Faster & more stable than WiFi
• Uses Ethernet cables (Cat5e, Cat6, Cat7)

<strong>Network Components:</strong>
• Router (connects to internet)
• Switch (connects multiple devices)
• Access Point (extends WiFi)
• Patch panels & cable management

<strong>💡 Best practices:</strong>
• Use Cat6 cables for future-proofing
• Label all cables
• Keep cables away from power lines
• Use proper cable management

APMR offers complete office network setup! 💼`
    },

    // ===== GENERAL / MISC =====
    {
      keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon', 'hola'],
      response: `👋 <strong>Hello! Welcome to APMR SYSTEM Assistant!</strong>

I'm here to help you with information about:
• 💻 <strong>Computer services</strong>
• 📱 <strong>Mobile repair</strong>
• 📹 <strong>CCTV installation</strong>
• 🌐 <strong>Networking</strong>
• 🛒 <strong>Computer products</strong>

How can I help you today?`
    },
    {
      keywords: ['thank', 'thanks', 'thank you', 'thx', 'ty'],
      response: `😊 <strong>You're welcome!</strong>

Glad I could help! If you have more questions, feel free to ask. 

For <strong>orders or services</strong>, contact:
📞 +91 9944268842
✉️ apmrsystem@gmail.com

Have a great day! 🌟`
    },
    {
      keywords: ['bye', 'goodbye', 'see you', 'cya'],
      response: `👋 <strong>Goodbye!</strong>

Thanks for chatting with APMR Assistant! 

We hope to serve you soon. Visit us at:
📍 Ponnai Main Road, Agravaram, Ranipet - 632405

🕐 Mon-Sat: 9:00 AM - 6:00 PM
📞 +91 9944268842`
    },
    {
      keywords: ['help', 'support', 'assist', 'what can you do'],
      response: `🤖 <strong>I can help you with:</strong>

<strong>🏢 APMR SYSTEM Info:</strong>
• Services & pricing
• Contact details & location
• Working hours
• Warranty info

<strong>💻 Computer Topics:</strong>
• Hardware (RAM, CPU, GPU, etc.)
• Software (Windows, antivirus)
• Speed & performance issues
• Data recovery & backup

<strong>📱 Mobile Topics:</strong>
• Phone repairs (screen, battery)
• Android vs iOS
• App & software issues
• Tips & tricks

<strong>📹 CCTV Topics:</strong>
• Camera types
• Installation process
• DVR vs NVR
• Remote viewing

<strong>🌐 Networking:</strong>
• WiFi & router setup
• LAN configuration

Just type your question! 💬`
    }
  ];

  // ============ GREETING MESSAGE ============
  const WELCOME_MESSAGE = `👋 <strong>Hi! I'm APMR Assistant</strong> 🤖

Welcome to <strong>APMR SYSTEM</strong>! I can help you with:

• 💻 Computer services & hardware
• 📱 Mobile phone repairs
• 📹 CCTV installation & sales
• 🌐 Networking solutions
• 🛒 Computer products

<strong>How can I help you today?</strong>

You can click a suggestion below or type your question! 💬`;

  // ============ OFF-TOPIC RESPONSE ============
  const OFF_TOPIC_RESPONSES = [
    `🤔 Hmm, that's outside my expertise! I'm specialized in <strong>computer services, mobile repair, CCTV, and networking</strong> topics.

Please ask me something related to these! 💻📱📹`,
    `😊 I appreciate your question, but I can only help with <strong>tech and APMR SYSTEM</strong> related queries.

Try asking about:
• Computer repair/services
• Mobile phone issues
• CCTV installation
• Hardware components`,
    `🎯 That's not my area! My expertise is in <strong>technology services</strong> — computers, phones, CCTV, and networking.

Feel free to ask me about any of these topics! 💬`
  ];

  // ============ FALLBACK RESPONSE ============
  const FALLBACK_RESPONSES = [
    `🤔 I'm not sure I understand exactly. Could you rephrase your question?

I can help with:
• 💻 Computer services
• 📱 Mobile repair
• 📹 CCTV installation
• 🛒 Computer products
• 🌐 Networking

Or contact us directly: 📞 +91 9944268842`,
    `❓ I didn't quite catch that. Try asking me about:

<strong>Examples:</strong>
• "What is RAM?"
• "CCTV installation cost?"
• "Phone screen repair?"
• "What services do you offer?"

Or type <strong>"help"</strong> to see all topics! 💡`
  ];

  // ============ INITIALIZE CHATBOT ============
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatClear = document.getElementById('chat-clear');
  const chatMinimize = document.getElementById('chat-minimize');
  const chatSuggestions = document.getElementById('chat-suggestions');
  const chatBadge = document.getElementById('chat-badge');
  const chatIcon = document.getElementById('chat-icon');
  const closeIcon = document.getElementById('close-icon');

  let isOpen = false;
  let chatHistory = [];

  // ============ HELPER FUNCTIONS ============
  function getTime() {
    const d = new Date();
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function scrollToBottom() {
    setTimeout(() => {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 50);
  }

  function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'bot' ? '🤖' : '👤';

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    if (sender === 'bot') {
      bubble.innerHTML = `<div class="bot-message-content">${text}</div><span class="message-time">${getTime()}</span>`;
    } else {
      bubble.innerHTML = `${text}<span class="message-time">${getTime()}</span>`;
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);
    scrollToBottom();

    // Save to history
    chatHistory.push({ text, sender, time: getTime() });
  }

  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot typing-message';
    typingDiv.innerHTML = `
      <div class="message-avatar">🤖</div>
      <div class="message-bubble">
        <div class="typing-indicator">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return typingDiv;
  }

  function removeTypingIndicator(typingDiv) {
    if (typingDiv && typingDiv.parentNode) {
      typingDiv.remove();
    }
  }

  // ============ CORE BOT LOGIC ============
  function getResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();

    // Greeting detection
    const greetingWords = ['hi', 'hello', 'hey', 'hola', 'good morning', 'good evening', 'good afternoon', 'namaste'];
    if (greetingWords.some(word => message === word || message.startsWith(word + ' ') || message.startsWith(word + ','))) {
      return WELCOME_MESSAGE;
    }

    // Search knowledge base
    let bestMatch = null;
    let highestScore = 0;

    KNOWLEDGE_BASE.forEach(item => {
      let score = 0;
      item.keywords.forEach(keyword => {
        if (message.includes(keyword.toLowerCase())) {
          score += keyword.split(' ').length; // Multi-word keywords score higher
        }
      });

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    });

    if (bestMatch && highestScore > 0) {
      return bestMatch.response;
    }

    // Off-topic check
    const techWords = ['computer', 'pc', 'laptop', 'mobile', 'phone', 'cctv', 'camera', 'wifi', 'network', 'ram', 'cpu', 'gpu', 'ssd', 'hdd', 'windows', 'android', 'ios', 'battery', 'screen', 'service', 'repair', 'install', 'software', 'hardware', 'data', 'virus', 'internet', 'router'];
    const hasTechWord = techWords.some(word => message.includes(word));

    if (!hasTechWord) {
      return OFF_TOPIC_RESPONSES[Math.floor(Math.random() * OFF_TOPIC_RESPONSES.length)];
    }

    // Fallback
    return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
  }

  function processUserMessage(message) {
    if (!message.trim()) return;

    // Hide suggestions after first message
    if (chatHistory.length === 0) {
      chatSuggestions.style.display = 'none';
    }

    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';

    // Disable send button while typing
    chatSend.disabled = true;

    // Show typing indicator
    const typingDiv = showTypingIndicator();

    // Simulate AI thinking time
    const thinkingTime = 800 + Math.random() * 800;
    setTimeout(() => {
      removeTypingIndicator(typingDiv);
      const response = getResponse(message);
      addMessage(response, 'bot');
      chatSend.disabled = false;
      chatInput.focus();
    }, thinkingTime);
  }

  // ============ EVENT LISTENERS ============
  // Toggle chat window
  chatbotToggle.addEventListener('click', () => {
    isOpen = !isOpen;
    if (isOpen) {
      chatbotWindow.classList.add('active');
      chatIcon.style.display = 'none';
      closeIcon.style.display = 'block';
      chatBadge.style.display = 'none';

      // Show welcome message on first open
      if (chatHistory.length === 0) {
        setTimeout(() => {
          addMessage(WELCOME_MESSAGE, 'bot');
        }, 300);
      }
    } else {
      chatbotWindow.classList.remove('active');
      chatIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    }
  });

  // Minimize button
  chatMinimize.addEventListener('click', () => {
    isOpen = false;
    chatbotWindow.classList.remove('active');
    chatIcon.style.display = 'block';
    closeIcon.style.display = 'none';
  });

  // Clear chat
  chatClear.addEventListener('click', () => {
    if (confirm('Clear all chat messages?')) {
      chatMessages.innerHTML = '';
      chatHistory = [];
      chatSuggestions.style.display = 'flex';
      setTimeout(() => {
        addMessage(WELCOME_MESSAGE, 'bot');
      }, 300);
    }
  });

  // Send button
  chatSend.addEventListener('click', () => {
    processUserMessage(chatInput.value);
  });

  // Enter key
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      processUserMessage(chatInput.value);
    }
  });

  // Suggestion buttons
  document.querySelectorAll('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const question = btn.getAttribute('data-question');
      processUserMessage(question);
    });
  });

  // Hide badge after 5 seconds
  setTimeout(() => {
    chatBadge.style.display = 'none';
  }, 5000);

  console.log('%c🤖 APMR AI Chatbot Initialized', 'color: #1e88e5; font-size: 14px; font-weight: bold;');
})();
