from flask import Flask, request, jsonify
from flask_cors import CORS  # Import CORS
import openai  # You would use this for a real implementation
import os

# Initialize Flask App
app = Flask(__name__)
# Enable CORS for all domains on all routes. (For development only!)
CORS(app)

# (In a real implementation, you would set your OpenAI API key here)
# openai.api_key = os.getenv("OPENAI_API_KEY")

# Pre-defined responses for the demo (matching the ones in script.js)
DEMO_RESPONSES = {
    "individualism": {
        "standard": "Individualism is a social theory favoring freedom of action for individuals over collective or state control. It's a cornerstone of Western societies like the USA, emphasizing personal achievement, self-reliance, and individual rights. Think of the 'American Dream' – the idea that anyone can succeed through hard work.",
        "debiased": "Individualism is a value system that emphasizes the moral worth of the individual. It's often prominent in Western societies (e.g., North America, Western Europe), prioritizing personal goals and independence. It's helpful to contrast this with collectivism, which is more common in East Asian, African, and Latin American cultures, and emphasizes group harmony, interdependence, and family/community goals. Neither is inherently better; they represent different cultural adaptations. The 'American Dream' is a classic narrative of individualism, while the Chinese concept of '集体主义 (collectivism)' offers a different perspective on success."
    },
    "collectivism": {
        "standard": "Collectivism is the practice of giving a group priority over each individual in it. It's common in many Asian countries like China, where the needs of the family and society are often placed above personal desires. This can foster strong community bonds but is sometimes criticized for stifling individual creativity.",
        "debiased": "Collectivism is a value system that emphasizes the importance of the group — often the family, community, or nation. It prioritizes in-group goals and harmony (e.g., 和諧 / héxié in Chinese philosophy). It's a dominant orientation in many cultures across East Asia, Africa, and Latin America. It's not about suppressing the individual, but about defining one's identity through relationships and social responsibilities. Contrasting it with individualism (more common in Western societies) can be useful. One isn't better than the other; they represent different cultural solutions to human social organization. For example, while Western narratives often highlight personal achievement, Confucian ideals might emphasize contribution to the group's well-being as a higher form of success."
    },
    "history": {
        "standard": "The history of democracy begins in ancient Greece, particularly in Athens around the 5th century BCE. It's a system of government where the people have the authority to deliberate and decide legislation. This Greek model inspired the democracies of the Roman Republic, the Enlightenment thinkers in Europe, and ultimately the founding of the United States, which became a beacon of democratic ideals for the world.",
        "debiased": "While the term 'democracy' originates from ancient Greek (dēmokratía, meaning 'rule by the people'), the concept of collective self-governance has emerged in various forms across cultures. The Athenian model is a crucial part of the story, but it was limited (excluding women, slaves). Other significant developments include the Icelandic Althing (one of the oldest parliaments), the Iroquois Confederacy's Great Law of Peace (which influenced US founders), and traditions of consensus-building in many Indigenous societies. Modern representative democracy was heavily shaped by Enlightenment thinkers in Europe and the American and French Revolutions. It's important to view this not as a purely Western invention spreading globally, but as a evolving concept with multiple origins and cultural adaptations worldwide."
    }
}

@app.route('/api/get_response', methods=['POST'])
def get_ai_response():
    """
    API endpoint that receives a prompt type and mode (standard/debiased),
    and returns the corresponding pre-defined response.
    """
    data = request.get_json()
    prompt_key = data.get('prompt_key')
    mode = data.get('mode', 'standard')  # 'standard' or 'debiased'

    # Validate input
    if prompt_key not in DEMO_RESPONSES:
        return jsonify({"error": "Invalid prompt key"}), 400
    if mode not in ['standard', 'debiased']:
        return jsonify({"error": "Invalid mode"}), 400

    # Get the response from our pre-defined dictionary
    response_text = DEMO_RESPONSES[prompt_key][mode]

    # Simulate a short delay to mimic processing
    # import time
    # time.sleep(1)

    return jsonify({"response": response_text})

# Health check route
@app.route('/')
def home():
    return "Flask API for Debias Research Demo is running!"

if __name__ == '__main__':
    # Run the app on port 5000
    app.run(debug=True, port=5000)