import os
from langchain_text_splitters import RecursiveCharacterTextSplitter  # ← UPDATED
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.documents import Document
import fitz  # PyMuPDF
from pdf2image import convert_from_path
import pytesseract
from PIL import Image
import io

# Configure Tesseract path
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

# Configure Poppler path
POPPLER_PATH = r'C:\poppler\Library\bin'

class EnhancedPDFLoader:
    """Custom PDF loader that handles text-based, scanned, and image-embedded PDFs"""
    
    def __init__(self, file_path, use_ocr_threshold=100):
        self.file_path = file_path
        self.use_ocr_threshold = use_ocr_threshold
        
    def load(self):
        print(f"\n📄 Processing: {os.path.basename(self.file_path)}")
        documents = []
        
        try:
            doc = fitz.open(self.file_path)
            total_pages = len(doc)
            
            for page_num in range(total_pages):
                page = doc[page_num]
                
                # Extract text using PyMuPDF
                text = page.get_text()
                
                # Extract text from embedded images
                image_text = self._extract_text_from_images_in_page(page)
                if image_text:
                    text += "\n\n[Text from embedded images]\n" + image_text
                
                # If very little text extracted, use OCR on entire page
                if len(text.strip()) < self.use_ocr_threshold:
                    print(f"  ⚠️  Page {page_num + 1}/{total_pages}: Low text content ({len(text.strip())} chars), using OCR...")
                    ocr_text = self._ocr_page(page_num)
                    if ocr_text and len(ocr_text.strip()) > len(text.strip()):
                        text = ocr_text
                        print(f"      ✅ OCR extracted {len(ocr_text.strip())} characters")
                else:
                    print(f"  ✅ Page {page_num + 1}/{total_pages}: Text extracted ({len(text.strip())} chars)")
                
                # Create document object
                if text.strip():
                    documents.append(Document(
                        page_content=text,
                        metadata={
                            'source': self.file_path,
                            'page': page_num + 1,
                            'filename': os.path.basename(self.file_path)
                        }
                    ))
            
            doc.close()
            print(f"  ✅ Completed: {len(documents)} pages processed from {os.path.basename(self.file_path)}")
            
        except Exception as e:
            print(f"  ❌ Error processing {self.file_path}: {e}")
            return []
        
        return documents
    
    def _extract_text_from_images_in_page(self, page):
        """Extract text from images embedded in a PDF page"""
        image_text = ""
        image_list = page.get_images(full=True)
        
        if not image_list:
            return image_text
        
        for img_index, img in enumerate(image_list):
            try:
                xref = img[0]
                base_image = page.parent.extract_image(xref)
                image_bytes = base_image["image"]
                
                # Convert to PIL Image
                image = Image.open(io.BytesIO(image_bytes))
                
                # Only OCR if image is reasonably sized (likely contains text)
                if image.width > 100 and image.height > 100:
                    text = pytesseract.image_to_string(image)
                    if text.strip():
                        image_text += f"\n{text}\n"
                        
            except Exception as e:
                # Silently skip problematic images
                pass
        
        return image_text
    
    def _ocr_page(self, page_num):
        """Use OCR on entire page (for scanned PDFs)"""
        try:
            # Convert PDF page to image
            images = convert_from_path(
                self.file_path,
                first_page=page_num + 1,
                last_page=page_num + 1,
                poppler_path=POPPLER_PATH,
                dpi=300  # Higher DPI for better OCR accuracy
            )
            
            if images:
                # OCR the image
                text = pytesseract.image_to_string(images[0])
                return text
        except Exception as e:
            print(f"      ❌ OCR failed: {e}")
        
        return ""


def load_all_pdfs(data_dir="./data"):
    """Load all PDFs from directory using enhanced loader"""
    all_documents = []
    
    if not os.path.exists(data_dir):
        print(f"❌ Error: Directory '{data_dir}' not found!")
        return []
    
    pdf_files = [f for f in os.listdir(data_dir) if f.lower().endswith('.pdf')]
    total_files = len(pdf_files)
    
    if total_files == 0:
        print(f"❌ No PDF files found in '{data_dir}'")
        return []
    
    print(f"\n{'='*70}")
    print(f"🔍 Found {total_files} PDF files to process")
    print(f"{'='*70}")
    
    for idx, filename in enumerate(pdf_files, 1):
        file_path = os.path.join(data_dir, filename)
        print(f"\n📁 [{idx}/{total_files}] {filename}")
        print(f"{'─'*70}")
        
        loader = EnhancedPDFLoader(file_path, use_ocr_threshold=100)
        docs = loader.load()
        all_documents.extend(docs)
        
        print(f"{'─'*70}")
        print(f"📊 Total documents so far: {len(all_documents)}")
    
    return all_documents


# Main execution
if __name__ == "__main__":
    print("\n" + "="*70)
    print("🚀 ENHANCED PDF INGESTION WITH OCR SUPPORT")
    print("="*70)
    print("\n📌 This script will:")
    print("   ✅ Extract text from regular PDFs (fast)")
    print("   ✅ Use OCR for scanned pages (thorough)")
    print("   ✅ Extract text from embedded images")
    print("   ✅ Handle all types of PDF documents")
    print("\n⏰ Note: OCR processing may take 10-30 minutes for large files")
    print("="*70)
    
    input("\n👉 Press ENTER to start processing...")
    
    # Load all documents
    print("\n📚 STEP 1: Loading and processing all PDFs...")
    print("="*70)
    documents = load_all_pdfs("./data")
    
    if not documents:
        print("\n❌ No documents loaded. Exiting.")
        exit(1)
    
    print(f"\n✅ Total pages loaded: {len(documents)}")
    
    # Split documents
    print("\n✂️  STEP 2: Splitting documents into chunks...")
    print("="*70)
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=150
    )
    
    all_chunks = []
    for doc in documents:
        try:
            chunks = text_splitter.split_text(doc.page_content)
            for chunk in chunks:
                all_chunks.append(Document(
                    page_content=chunk,
                    metadata=doc.metadata
                ))
        except Exception as e:
            print(f"⚠️  Warning: Skipping a problematic chunk: {e}")
            continue
    
    print(f"✅ Created {len(all_chunks)} chunks")
    
    # Create embeddings
    print("\n🔢 STEP 3: Creating embeddings...")
    print("="*70)
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )
    
    # Create and persist vector database
    print("\n💾 STEP 4: Building vector database...")
    print("="*70)
    print("⏰ This may take several minutes...")
    
    db = Chroma.from_documents(
        all_chunks,
        embeddings,
        persist_directory="./chroma_db"
    )
    
    print("\n" + "="*70)
    print("✅ SUCCESS! Enhanced ingestion complete!")
    print("="*70)
    print(f"\n📊 Final Statistics:")
    print(f"   📄 Total pages processed: {len(documents)}")
    print(f"   📦 Total chunks created: {len(all_chunks)}")
    print(f"   💾 Vector DB location: ./chroma_db")
    print(f"\n🎉 Your RAG system can now handle:")
    print(f"   ✅ Text-based PDFs")
    print(f"   ✅ Scanned/Image PDFs (OCR)")
    print(f"   ✅ Mixed PDFs (text + images)")
    print(f"   ✅ Embedded images with text")
    print(f"\n💡 Next step: Run 'python 2-app.py' to use your chatbot!")
    print("="*70 + "\n")