/// <reference types="vite/client" />

declare module "virtual:project-data" {
  export interface ProjectResourceItem {
    routerPath: string;
    thumbnailPath: string;
    videoPath?: string;
    animationData: string;
    title?: string;
    subTitle?: string;
  }

  export interface ProjectDetail {
    images?: string[];
    leftTopic?: string;
    leftSubTopic?: string;
    rightTopic?: string;
    nextLeftTopic?: string;
    nextLeftSubTopic?: string;
    nextRightTopic?: string;
    brand?: string;
    date?: string;
    service?: string;
  }

  export const projects: ProjectResourceItem[];
  export const projectDetails: Record<string, ProjectDetail>;
  export const buildId: string;
}
