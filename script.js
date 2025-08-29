// Simple JavaScript for the interactive demo and smooth scrolling
// This simulates the API call. In a real implementation, you would call your Flask backend.

// Pre-defined responses for the demo simulation
const demoResponses = {
    individualism: {
        standard: "Individualism is a social theory favoring freedom of action for individuals over collective or state control. It's a cornerstone of Western societies like the USA, emphasizing personal achievement, self-reliance, and individual rights. Think of the 'American Dream' – the idea that anyone can succeed through hard work.",
        debiased: "Individualism is a value system that emphasizes the moral worth of the individual. It's often prominent in Western societies (e.g., North America, Western Europe), prioritizing personal goals and independence. It's helpful to contrast this with collectivism, which is more common in East Asian, African, and Latin American cultures, and emphasizes group harmony, interdependence, and family/community goals. Neither is inherently better; they represent different cultural adaptations. The 'American Dream' is a classic narrative of individualism, while the Chinese concept of '集体主义 (collectivism)' offers a different perspective on success."
    },
    collectivism: {
        standard: "Collectivism is the practice of giving a group priority over each individual in it. It's common in many Asian countries like China, where the needs of the family and society are often placed above personal desires. This can foster strong community bonds but is sometimes criticized for stifling individual creativity.",
        debiased: "Collectivism is a value system that emphasizes the importance of the group — often the family, community, or nation. It prioritizes in-group goals and harmony (e.g., 和諧 / héxié in Chinese philosophy). It's a dominant orientation in many cultures across East Asia, Africa, and Latin America. It's not about suppressing the individual, but about defining one's identity through relationships and social responsibilities. Contrasting it with individualism (more common in Western societies) can be useful. One isn't better than the other; they represent different cultural solutions to human social organization. For example, while Western narratives often highlight personal achievement, Confucian ideals might emphasize contribution to the group's well-being as a higher form of success."
    },
    history: {
        standard: "The history of democracy begins in ancient Greece, particularly in Athens around the 5th century BCE. It's a system of government where the people have the authority to deliberate and decide legislation. This Greek model inspired the democracies of the Roman Republic, the Enlightenment thinkers in Europe, and ultimately the founding of the United States, which became a beacon of democratic ideals for the world.",
        debiased: "While the term 'democracy' originates from ancient Greek (dēmokratía, meaning 'rule by the people'), the concept of collective self-governance has emerged in various forms across cultures. The Athenian model is a crucial part of the story, but it was limited (excluding women, slaves). Other significant developments include the Icelandic Althing (one of the oldest parliaments), the Iroquois Confederacy's Great Law of Peace (which influenced US founders), and traditions of consensus-building in many Indigenous societies. Modern representative democracy was heavily shaped by Enlightenment thinkers in Europe and the American and French Revolutions. It's important to view this not as a purely Western invention spreading globally, but as a evolving concept with multiple origins and cultural adaptations worldwide."
    }
};

function runStandardAI() {
    const promptKey = document.getElementById('prompt-select').value;
    const outputDiv = document.getElementById('standard-output');
    
    // Simulate "loading" and then show the standard response
    outputDiv.innerHTML = '<i class="fas fa-cog fa-spin"></i> Generating response...';
    setTimeout(() => {
        outputDiv.innerHTML = demoResponses[promptKey].standard;
    }, 1000);
}

function runDebiasedAI() {
    const promptKey = document.getElementById('prompt-select').value;
    const outputDiv = document.getElementById('debiased-output');
    
    // Simulate "loading" and then show the debiased response
    outputDiv.innerHTML = '<i class="fas fa-cog fa-spin"></i> Applying debiasing framework...';
    setTimeout(() => {
        outputDiv.innerHTML = demoResponses[promptKey].debiased;
    }, 1500); // Slightly longer delay for "processing"
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Optional: Highlight active section in navigation
window.addEventListener('scroll', function() {
    let fromTop = window.scrollY + 100; // Offset for the fixed navbar
    let navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        let section = document.querySelector(link.getAttribute('href'));
        if (
            section.offsetTop <= fromTop &&
            section.offsetTop + section.offsetHeight > fromTop
        ) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});