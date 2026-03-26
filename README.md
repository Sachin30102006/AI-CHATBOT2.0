
# Dr. RAGnarock 🏥🤖

A powerful Retrieval-Augmented Generation (RAG) chatbot specialized in infectious diseases, built with React, FastAPI, and Ollama. This application processes medical PDFs (including scanned documents) using OCR and provides accurate answers based on your private medical knowledge base.

## Features

- **Local LLM Processing** - Runs entirely on your machine using Ollama (no API costs!)
- **OCR Support** - Extracts text from scanned PDFs and images using Tesseract
- **Advanced RAG Pipeline** - Combines vector search with LLM generation
-  **Source Citations** - Shows which documents and pages information comes from
-  **Modern UI** - Built with React, TypeScript, and Tailwind CSS
- **Real-time Responses** - Streaming answers with WebSocket support
-  **Privacy First** - All data stays on your machine


## architecture
```
┌─────────────────────────────────────────┐
│  Frontend (React + TypeScript)          │
│  - Modern chat interface                │
│  - Source citation display              │
└───────────────┬─────────────────────────┘
                │ REST API
                ↓
┌─────────────────────────────────────────┐
│  Backend API (FastAPI)                  │
│  - /api/chat endpoint                   │
│  - Document retrieval                   │
└───────────────┬─────────────────────────┘
                │
                ↓
┌─────────────────────────────────────────┐
│  RAG System                             │
│  - Ollama (Llama 3.2 LLM)               │
│  - ChromaDB (Vector Store)              │
│  - HuggingFace Embeddings               │
│  - Tesseract OCR                        │
└─────────────────────────────────────────┘
```

---
## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/medical-rag-chatbot.git
cd medical-rag-chatbot
```

### 2. Install Ollama

1. Download from: https://ollama.com/download
2. Install and start the service
3. Download the LLM model:
```bash
   ollama pull llama3.2
```

### 3. Install Tesseract OCR

**Windows:**
1. Download from: https://github.com/UB-Mannheim/tesseract/wiki
2. Install to: `C:\Program Files\Tesseract-OCR`
3. Add to PATH: `C:\Program Files\Tesseract-OCR`

**macOS:**
```bash
brew install tesseract
```

**Linux:**
```bash
sudo apt-get install tesseract-ocr
```

### 4. Install Poppler

**Windows:**
1. Download from: https://github.com/oschwartz10612/poppler-windows/releases
2. Extract to: `C:\poppler`
3. Add to PATH: `C:\poppler\Library\bin`

**macOS:**
```bash
brew install poppler
```

**Linux:**
```bash
sudo apt-get install poppler-utils
```

### 5. Backend Setup
```bash
# Navigate to backend folder
cd src/backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 6. Frontend Setup
```bash
# Navigate to project root
cd ../..

# Install dependencies
npm install
```

---
    
## Data Ingestion

### Add Your PDF Documents

1. Place your PDF files in `src/backend/data/` folder
2. Run the ingestion script with OCR support:
```bash
cd src/backend
.venv\Scripts\activate
python 1-ingest-with-ocr.py
```

**Features:**
- Extracts text from regular PDFs (fast)
- Uses OCR for scanned pages (thorough)
- Extracts text from embedded images
- Processes 100+ pages per minute

**Expected Output:**
```
🚀 ENHANCED PDF INGESTION WITH OCR SUPPORT
Found 8 PDF files to process
✅ Page 1/630: Text extracted (1172 chars)
⚠️  Page 2/630: Low text content, using OCR...
...
✅ SUCCESS! Enhanced ingestion complete!
📊 Statistics:
   📄 Total pages processed: 3500
   📦 Total chunks created: 12000
```

---

## Run Locally

Clone the project

### Terminal 1: Start Backend API
```bash
cd src/backend
.venv\Scripts\activate
uvicorn api:app --reload --port 8000
```

**Expected Output:**
```
🔄 Loading RAG system...
✅ RAG system loaded successfully!
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### Terminal 2: Start Frontend
```bash
npm run dev
```

**Expected Output:**
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:5173/
```

### Terminal 3: Verify Ollama is Running
```bash
ollama list
```

**Expected Output:**
```
NAME            ID              SIZE    MODIFIED
llama3.2:latest abc123def456    2.0 GB  2 hours ago
```

---



## Tech Stack

### Backend
- **Python 3.11+**
- **FastAPI** - Modern web framework
- **LangChain** - RAG orchestration
- **Ollama** - Local LLM inference
- **ChromaDB** - Vector database
- **Tesseract OCR** - Image text extraction
- **PyMuPDF** - PDF processing
- **HuggingFace Transformers** - Embeddings

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Fetch API** - HTTP requests

---

