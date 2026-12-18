import type { ProjectDetail } from "virtual:project-data";

interface ProjectDetailPageProps {
  projectDetail: ProjectDetail;
  nextSlug: string;
  nextLeftTopic?: string;
  nextRightTopic?: string;
}

export function ProjectDetailPage({
  projectDetail,
  nextSlug,
  nextLeftTopic,
  nextRightTopic,
}: ProjectDetailPageProps) {
  return (
    <div class="w-full pr-7 pl-7 pt-9">
      <div class="w-full md:flex">
        {/* left topic */}
        <div class="md:w-2/5 w-full flex md:justify-start justify-center">
          <div class="md:text-start text-center">
            <div class="md:text-3xl text-base">{projectDetail.leftTopic}</div>
            <div class="md:text-sm text-xs mt-9 text-gray-300">
              {projectDetail.leftSubTopic}
            </div>
          </div>
        </div>
        <div class="md:w-1/5" />
        {/* right description */}
        <div class="md:w-2/5 w-full flex md:justify-end justify-center md:mt-0 mt-9">
          <div class="text-start">
            <div class="md:text-sm text-xs">{projectDetail.rightTopic}</div>
          </div>
        </div>
      </div>

      {/* project detail description */}
      <div class="w-full md:flex mt-16 md:text-sm text-xs">
        <div class="md:w-2/5 w-full flex md:justify-end justify-start">
          <div class="md:w-full md:text-end w-1/2">项目详情</div>
        </div>
        <div class="md:w-1/5" />
        <div class="md:w-2/5 w-full flex md:justify-end justify-start md:mt-0 mt-4">
          <div class="md:w-full w-1/2">
            <div class="border-b w-full flex justify-start">
              <div class="w-1/4">品牌</div>
              <div class="w-3/4">{projectDetail.brand}</div>
            </div>
            <div class="border-b w-full flex justify-start mt-2">
              <div class="w-1/4">年份</div>
              <div class="w-3/4">{projectDetail.date}</div>
            </div>
            <div class="border-b w-full flex justify-start mt-2">
              <div class="w-1/4">服务</div>
              <div class="w-3/4">{projectDetail.service}</div>
            </div>
          </div>
        </div>
      </div>

      {/* project images */}
      <div class="grid grid-cols-1 gap-4 mt-32">
        {projectDetail.images?.map((media) => {
          const isVideo = media.endsWith(".mp4");
          return (
            <div class="w-full">
              {isVideo ? (
                <video
                  class="w-full"
                  src={media}
                  autoplay
                  loop
                  muted
                  playsinline
                />
              ) : (
                <img src={media} class="w-full" loading="lazy" />
              )}
            </div>
          );
        })}
      </div>

      {/* next page component */}
      <div class="w-full mt-36">
        <div class="w-full flex md:justify-start justify-center">
          <a
            class="hover:cursor-pointer"
            href={`/project/detail/${nextSlug}`}
          >
            <div class="md:block w-full flex justify-center">
              <img
                src="/icons/down-arrow.png"
                class="md:w-10 w-6 h-auto"
                alt="Next project"
              />
            </div>
            <div class="text-3xl mt-4 text-extra-red">Next</div>
          </a>
        </div>
        <div class="w-full md:flex mt-16">
          {/* next page left topic */}
          <div class="md:w-2/5 w-full flex md:justify-start justify-center">
            <div class="md:text-start text-center">
              <div class="md:text-2xl text-base">{nextLeftTopic}</div>
            </div>
          </div>
          <div class="md:w-1/5" />
          {/* next page right description */}
          <div class="md:w-2/5 w-full flex md:justify-end justify-center md:mt-0 mt-9">
            <div class="text-start">
              <div class="md:text-sm text-xs">{nextRightTopic}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
