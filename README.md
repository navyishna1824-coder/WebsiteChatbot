# 🤖 AI Website Customer Support Chatbot

## 1. Project Overview

The AI Website Customer Support Chatbot is a web-based chatbot designed to provide instant responses to customer queries. It helps users obtain information about services, pricing, contact details, business hours, and technical support through an interactive chat interface.

The chatbot uses a retrieval-based approach with predefined questions and responses. It applies text normalization and similarity matching to identify user queries and return appropriate answers.

## 2. Objectives

- Provide instant customer support.
- Reduce repetitive manual customer-service work.
- Improve website user engagement.
- Answer frequently asked questions.
- Provide a simple and interactive interface.
- Demonstrate chatbot integration into a website.

## 3. Features

- Interactive customer support chat interface.
- Greeting and general conversation responses.
- Service information.
- Pricing-related responses.
- Contact information responses.
- Business-hours responses.
- Technical support assistance.
- Thank-you and goodbye responses.
- Text similarity-based matching.
- Unknown-question fallback handling.
- Clear Chat functionality.
- Enter-key message submission.
- Typing indicator.
- Responsive interface styling.

## 4. Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript
- JSON
- SequenceMatcher
- Visual Studio Code

## 5. Project Structure

WebsiteChatbot/
- app.py
- chatbot.py
- intents.json
- requirements.txt
- README.md
- templates/
  - index.html
- static/
  - style.css
  - script.js

## 6. Working Process

1. The user opens the chatbot website.
2. The user enters a question.
3. JavaScript sends the message to the Flask backend.
4. Flask forwards the question to the chatbot processing module.
5. The chatbot normalizes and compares the question with predefined patterns.
6. A suitable response is selected from the corresponding intent.
7. Flask returns the response in JSON format.
8. JavaScript displays the response in the chat interface.
9. If no suitable match is found, a fallback message is displayed.

## 7. Installation

Install Python and open the project folder in Visual Studio Code.

Install the required dependency:

    python -m pip install -r requirements.txt

## 8. Running the Project

Run the following command in the terminal:

    python app.py

Open the following address in your browser:

    http://127.0.0.1:5000

## 9. Testing

The chatbot was tested with:

- Greeting questions.
- Service-related queries.
- Pricing questions.
- Contact queries.
- Technical support requests.
- Business-hours questions.
- Thank-you messages.
- Goodbye messages.
- Unknown questions.
- Clear Chat functionality.

## 10. Advantages

- Simple and user-friendly.
- Fast responses for supported queries.
- Lightweight local implementation.
- Easy to modify predefined responses.
- Can be integrated into a website.
- No paid AI API required for the current prototype.

## 11. Limitations

- Responses depend on predefined patterns.
- It does not understand every question semantically.
- It does not generate original answers like a large language model.
- The current version runs locally and is not publicly deployed.

## 12. Future Enhancements

- Integrate a generative AI model.
- Add multilingual support.
- Add voice-based interaction.
- Connect to a company knowledge base.
- Store conversation history.
- Deploy the chatbot to a public cloud platform.
- Add administrator tools for managing responses.

## 13. Conclusion

The AI Website Customer Support Chatbot demonstrates how a lightweight retrieval-based chatbot can be developed and integrated into a website using Python, Flask, HTML, CSS, and JavaScript. It provides quick responses to common customer questions and establishes a foundation for more advanced AI-powered customer support systems.