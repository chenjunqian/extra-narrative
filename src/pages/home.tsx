import type { ProjectResourceItem } from "virtual:project-data";

interface HomePageProps {
  projects: ProjectResourceItem[];
}

export function HomePage({ projects }: HomePageProps) {
  const reversedProjects = projects.slice().reverse();

  return (
    <div class="w-full flex justify-center">
      <div class="w-full pl-6 pr-6">
        <div class="text-center mt-28 md:text-3xl text-xl font-light mb-14">
          <div>We build connections</div>
          <div>among brand, people and planet.</div>
        </div>
        <div class="grid md:grid-cols-3 gap-4 gap-y-8 mb-14">
          {reversedProjects.map((item) => {
            const href = `/${item.routerPath.replace(/^\/+/, "")}`;
            return (
              <a href={href} class="block w-full hover:cursor-pointer">
                <div class="w-full">
                  <div class="w-full relative overflow-hidden bg-gray-300">
                    <div class="aspect-[7/4] transition ease-in-out duration-700 hover:scale-125 w-full">
                      <div
                        data-lottie-src={item.animationData}
                        class="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
                <div class="md:text-base text-sm mt-3">{item.title}</div>
                <div class="md:text-sm text-xs text-gray-500">
                  {item.subTitle}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
