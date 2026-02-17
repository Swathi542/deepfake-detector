
export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO'
}

export interface AnalysisResult {
  isFake: boolean;
  confidence: number;
  reasoning: string;
  detectedArtifacts: string[];
  metadata: {
    fileName: string;
    fileSize: string;
    mediaType: MediaType;
    processingTime: string;
  };
}

export interface HardwareStats {
  cpuUsage: number;
  gpuUsage: number;
  vramUsage: number;
  temperature: number;
}
