import os
from langchain_community.vectorstores import Chroma
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.document_loaders import DirectoryLoader, PyPDFLoader

# --- 1. Setup Paths and Model ---
data_folder = "data"
persist_directory = "chroma_db"
model_name = "sentence-transformers/all-MiniLM-L6-v2"

# --- 2. Initialize All Tools ---
print("Initializing tools...")
embedding_function = HuggingFaceEmbeddings(model_name=model_name)

vector_store = Chroma(
    persist_directory=persist_directory,
    embedding_function=embedding_function
)

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,  # The size of each chunk
    chunk_overlap=150   # How much chunks overlap to maintain context
)

# --- 3. Setup the Directory Loader ---
print(f"Setting up loader to read all .pdf files from '{data_folder}'...")
loader = DirectoryLoader(
    data_folder,
    glob="**/*.pdf",  # Match all PDF files
    loader_cls=PyPDFLoader, # Use PyPDFLoader for PDFs
    show_progress=True,
    use_multithreading=True  # Speeds up loading
)

# --- 4. Load, Split, and Batch ---
print("Loading documents...")
docs_generator = loader.lazy_load()

batch_size = 50  # Number of *chunks* to process at a time
batch = []
files_processed = 0
files_skipped = 0

try:
    for doc in docs_generator:
        
        # --- START OF NEW FIX ---
        # Check if the document (or page) is empty and skip it
        if not doc or not doc.page_content:
            source_name = "Unknown"
            if doc and doc.metadata:
                source_name = doc.metadata.get('source', 'Unknown')
            print(f"  -> WARNING: Skipping document/page with no content. Source: {source_name}")
            files_skipped += 1
            continue
        # --- END OF NEW FIX ---

        # The 'doc' here is one page from a PDF
        files_processed += 1
        
        # Split the current page into smaller chunks
        chunks = text_splitter.split_documents([doc])
        batch.extend(chunks)

        # When the batch is full, embed and store it
        if len(batch) >= batch_size:
            print(f"  -> Processed {files_processed} pages. Embedding batch of {len(batch)} chunks...")
            vector_store.add_documents(batch)
            batch = [] # Clear the batch

    # Process any leftover chunks in the final batch
    if batch:
        print(f"  -> Processing final batch of {len(batch)} chunks...")
        vector_store.add_documents(batch)
    
    print("\n✅ All files processed and stored in 'chroma_db'.")
    if files_skipped > 0:
        print(f"  -> Skipped {files_skipped} bad pages/files.")

except Exception as e:
    print(f"\nAn error occurred: {e}")
    print("Please check your file types and installed libraries.")