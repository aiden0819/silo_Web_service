from ..src.report.rag_report import embed_pdf, load_retriever, get_rag_chain, invoke

def generate_ai_feedback(diagnosis_data: dict, evaluation_scores_data: dict, is_embed:bool) -> str:
    # Define the folder containing PDF files and the path for the vectorstore
    folder_path = "backend/server-py/app/src/report/data/"
    vectorstore_path = "backend/server-py/app/src/report/vectorstore"

    # Embed the PDF documents and load the retriever
    if is_embed:
        embed_pdf(folder_path, vectorstore_path)
    retriever = load_retriever(vectorstore_path)

    # Get the RAG chain
    rag_chain = get_rag_chain(retriever)

    # Invoke the RAG chain with the formatted question
    ai_report = invoke(diagnosis_score=evaluation_scores_data, aphasi_info=diagnosis_data, rag_chain=rag_chain)

    return ai_report


def run_embedding():
    folder_path = "backend/server-py/app/src/report/data/"
    vectorstore_path = "backend/server-py/app/src/report/vectorstore"
    embed_pdf(folder_path, vectorstore_path)


if __name__ == "__main__":
    run_embedding()
