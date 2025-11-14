import os, json
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import  RunnableLambda, RunnableParallel

from src.report.report_prompt import Prompt
from src.report.prompt_format import build_diagnosis_score_text


def embed_pdf(folder_path: str, vectorstore_path: str):
    """
    폴더 내 모든 PDF 파일을 로드 후 임베딩하여 FAISS vectorstore를 .vectorstore 파일로 저장합니다.
    """
    all_docs = []
    for filename in os.listdir(folder_path):
        if filename.lower().endswith(".pdf"):
            file_path = os.path.join(folder_path, filename)
            loader = PyPDFLoader(file_path)
            docs = loader.load()
            all_docs.extend(docs)

    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=50)
    splits = text_splitter.split_documents(all_docs)

    vectorstore = FAISS.from_documents(documents=splits, embedding=OpenAIEmbeddings())
    vectorstore.save_local(vectorstore_path)
    return vectorstore_path


def load_retriever(vectorstore_path: str):
    """
    로컬에 저장된 FAISS vectorstore(.vectorstore)를 로드 후 retriever 객체로 반환합니다.
    """
    vectorstore = FAISS.load_local(vectorstore_path, OpenAIEmbeddings(), allow_dangerous_deserialization=True)
    retriever = vectorstore.as_retriever()
    return retriever


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


def get_rag_chain(retriever):
    prompt = Prompt.report_prompt
    llm = ChatOpenAI(model_name="gpt-5-nano", temperature=0)

    rag_chain = (
        RunnableParallel(
            aphasi_info=(RunnableLambda(lambda x: x["aphasi_info"]) | retriever | format_docs),
            diagnosis_score=RunnableLambda(lambda x: x["diagnosis_score"]),
        )
        | prompt
        | llm
        | StrOutputParser()
    )
    return rag_chain


def invoke(diagnosis_score: dict, aphasi_info: dict, rag_chain):
    # Convert aphasi_info dictionary to a JSON string for the retriever
    diagnosis_score_text = build_diagnosis_score_text(evaluation_scores=diagnosis_score,diagnosis=aphasi_info)
    aphasi_info_str = json.dumps(aphasi_info, ensure_ascii=False) # Use ensure_ascii=False for Korean characters
    response = rag_chain.invoke({"diagnosis_score": diagnosis_score_text, "aphasi_info": aphasi_info_str})
    return response


