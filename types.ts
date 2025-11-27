export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface ReadingResult {
  text: string;
}

export interface ImageFile {
  file: File;
  previewUrl: string;
}
