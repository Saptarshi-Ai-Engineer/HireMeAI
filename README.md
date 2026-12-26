
# HireMeAI — AI-Powered Interactive Resume Chatbot

An AI-powered interactive resume chatbot that allows recruiters to explore my technical skills, education, projects, and professional background through natural language conversations.

HireMeAI transforms a traditional static resume into an interactive AI portfolio using Large Language Models (LLMs), FastAPI, and a responsive web interface.

## Live Demo

**Try HireMeAI:** https://hiremeai-mhbx.onrender.com

> Note: The backend is hosted on Render's free tier. The first response after inactivity may take 50 seconds or more.


## Application Screenshot

![HireMeAI Chatbot Interface](screenshots/hiremeai-demo.png)


## Key Features

- AI-powered resume question answering
- PDF text extraction and structured resume parsing
- LLM integration using Groq API (GPT-OSS-120B)
- Structured data validation using Pydantic
- REST API development using FastAPI
- Responsive and interactive chatbot interface
- Quick-access buttons for skills, projects, and education
- Markdown-formatted AI responses
- HTML sanitization using DOMPurify
- Frontend and backend integration using CORS
- Cloud deployment using Render
- API key management using environment variables

## Technology Stack

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Backend | FastAPI, Uvicorn |
| Generative AI | Groq API, GPT-OSS-120B |
| Data Validation | Pydantic |
| Document Processing | pypdf |
| Frontend | HTML, CSS, JavaScript |
| Response Formatting | Marked.js, DOMPurify |
| Environment Management | uv, python-dotenv |
| Version Control | Git, GitHub |
| Cloud Deployment | Render |
| Development Tools | VS Code, Swagger UI |

## System Architecture

```mermaid
flowchart TD
    A[Recruiter / User] --> B[Frontend Chat Interface]
    B -->|HTTP POST Request| C[FastAPI Backend]
    D[Resume PDF] --> E[PDF Text Extraction]
    E --> F[Structured Resume Parsing]
    F --> C
    C --> G[Groq LLM API]
    G --> C
    C -->|JSON Response| B
    B --> H[Markdown Rendering]
    H --> A
```

## How It Works

1. Extracts resume information from a PDF document.
2. Processes resume information into structured data.
3. Accepts recruiter questions through the chatbot interface.
4. Sends questions to the FastAPI backend.
5. Uses the Groq LLM API to generate resume-based responses.
6. Returns the generated response to the frontend.
7. Displays formatted answers in the chatbot interface.

## Project Structure

```text
HireMeAI/
├── backend/
│   ├── main.py
│   └── Resume PDF
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .gitignore
├── .python-version
├── pyproject.toml
├── requirements.txt
├── uv.lock
└── README.md
```

## Installation and Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/Saptarshi-Ai-Engineer/HireMeAI.git
cd HireMeAI
```

### 2. Install dependencies

```bash
uv sync
uv pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file in the project root directory.

```env
GROQ_API_KEY=your_groq_api_key
```

Never commit your API key or `.env` file to GitHub.

### 4. Run the backend

```bash
cd backend
uv run uvicorn main:app --reload
```

### 5. Open API documentation

```text
http://127.0.0.1:8000/docs
```

### 6. Run the frontend

Update the API_URL in frontend/script.js to:

```javascript
const API_URL = "http://127.0.0.1:8000/chat";
```

Open frontend/index.html using the VS Code Live Server extension on port 5500.

## API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | /chat | Generates an AI-powered response to a resume-related question |

Example request:

```json
{
  "question": "What are Saptarshi's technical skills?"
}
```

## Deployment

The application is deployed on Render using two separate services:

- Frontend: Render Static Site
- Backend: Render Python Web Service

GitHub integration enables automatic deployment when changes are pushed to the main branch, subject to service configuration.

## Future Enhancements

- Conversation memory and contextual follow-up questions
- Resume upload functionality
- Streaming AI responses
- Retrieval-Augmented Generation (RAG)
- Multilingual support
- Improved API rate limiting and security

## Learning Outcomes

Through this project, I gained hands-on experience in:

- Building full-stack Generative AI applications
- LLM API integration and prompt engineering
- Structured resume parsing and data validation
- REST API development
- Frontend and backend communication
- Cloud deployment and version control
- Debugging real-world integration issues

## Author

**Saptarshi Ghosh**

Computer Science Graduate | Aspiring AI Engineer

- LinkedIn: https://www.linkedin.com/in/saptarshi-ghosh-677a87204
- GitHub: https://github.com/Saptarshi-Ai-Engineer
- AI Portfolio: https://hiremeai-mhbx.onrender.com

---

If you find this project interesting, consider giving it a star on GitHub.
