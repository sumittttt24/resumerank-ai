declare module 'pdf-parse' {
  interface PDFData {
    numpages: number;
    numrender: number;
    info: Record<string, unknown>;
    metadata: Record<string, unknown>;
    text: string;
    version: string;
  }
  function pdf(dataBuffer: Buffer): Promise<PDFData>;
  export default pdf;
}

declare module 'natural' {
  export class TfIdf {
    addDocument(document: string): void;
    listTerms(docIndex: number): Array<{ term: string; tfidf: number }>;
    tfidfs(term: string, callback: (docIndex: number, measure: number) => void): void;
  }
}
