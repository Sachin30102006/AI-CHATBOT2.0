from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_ollama import OllamaLLM
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
import os

# Initialize FastAPI app
app = FastAPI(title="Medical RAG Chatbot API")

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    answer: str
    sources: list = []

# Initialize RAG components (load once at startup)
print("🔄 Loading RAG system...")

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = Chroma(
    persist_directory="./chroma_db",
    embedding_function=embeddings
)

retriever = db.as_retriever(search_kwargs={"k": 3})

llm = OllamaLLM(model="llama3.2", temperature=0.7)

template = """You are a helpful medical assistant specializing in infectious diseases. 
Answer the question based ONLY on the following context from medical documents.

Context:
{context}

Question: {question}

Provide a detailed and accurate answer. If the answer is not in the context, say "I don't have enough information in the provided documents to answer this question."

Answer:
"""

prompt = ChatPromptTemplate.from_template(template)

def format_docs(docs):
    return "\n\n".join([d.page_content for d in docs])

# Create RAG chain
rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

print("✅ RAG system loaded successfully!")

# API Routes
@app.get("/")
async def root():
    return {
        "message": "Medical RAG Chatbot API",
        "status": "running",
        "endpoints": {
            "chat": "/api/chat (POST)",
            "health": "/api/health (GET)"
        }
    }

@app.get("/api/health")
async def health_check():
    """Check if the API is running"""
    return {
        "status": "healthy",
        "model": "llama3.2",
        "database": "chroma_db"
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Handle chat requests"""
    try:
        print(f"📥 Received message: {request.message}")
        
        if not request.message or not request.message.strip():
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        # Get answer from RAG system
        print("🔍 Querying RAG system...")
        answer = rag_chain.invoke(request.message)
        print(f"✅ Got answer: {answer[:100]}...")
        
        # Get source documents for transparency
        source_docs = retriever.invoke(request.message)
        sources = [
            {
                "filename": doc.metadata.get("filename", "Unknown"),
                "page": doc.metadata.get("page", "N/A")
            }
            for doc in source_docs
        ]
        
        return ChatResponse(
            answer=answer,
            sources=sources
        )
    
    except Exception as e:
        import traceback
        error_trace = traceback.format_exc()
        print("=" * 50)
        print("❌ ERROR OCCURRED:")
        print("=" * 50)
        print(str(e))
        print("=" * 50)
        print("FULL TRACEBACK:")
        print("=" * 50)
        print(error_trace)
        print("=" * 50)
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")