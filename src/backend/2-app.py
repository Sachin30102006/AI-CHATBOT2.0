from langchain_community.llms import Ollama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings

print("Loading embeddings model...")
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

print("Loading vector database...")
db = Chroma(
    persist_directory="./chroma_db",
    embedding_function=embeddings
)

print("Creating retriever...")
retriever = db.as_retriever(search_kwargs={"k": 3})

print("Loading local LLM with Ollama...")
llm = Ollama(model="llama3.2", temperature=0.7)

print("Setting up RAG chain...")
template = """You are a helpful assistant specializing in infectious diseases. 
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

# Create RAG chain using LCEL (LangChain Expression Language)
rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

# Start the chatbot
print("\n" + "="*60)
print("🤖 RAG Chatbot with Local LLM - Ready!")
print("="*60)
print("Ask questions about infectious diseases from your PDF dataset.")
print("Type 'exit' or 'quit' to stop.\n")

while True:
    question = input("You: ")
    
    if question.lower() in ['exit', 'quit', 'bye']:
        print("Goodbye! 👋")
        break
    
    if not question.strip():
        continue
    
    print("\n🔍 Searching documents and generating answer...\n")
    
    try:
        response = rag_chain.invoke(question)
        print(f"Bot: {response}")
        print("\n" + "-"*60 + "\n")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        print("Please try again with a different question.\n")