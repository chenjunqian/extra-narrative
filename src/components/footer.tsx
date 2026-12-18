export function SiteFooter() {
  return (
    <footer class="w-full pr-7 pl-7 mt-16">
      <div class="w-full pb-9 pt-9 md:text-3xl text-xl font-light">
        <div class="flex justify-center items-center text-center">
          We are a small multi-disciplinary design studio in Shanghai.
        </div>
        <div class="flex justify-center items-center">
          <span>Find us via&ensp;</span>
          <a
            href="mailto:extranarrative@foxmail.com"
            class="hover:underline hover:text-extra-red text-gray-500"
          >
            email
          </a>
        </div>
      </div>
      <div class="w-full md:flex hidden justify-center h-20 mt-16">
        <div class="w-1/3 flex justify-start items-center">
          <div class="flex md:text-xl text-gray-500 text-xs">
            @EXTRA NARRATIVE 2024.
          </div>
        </div>
        <div class="w-2/3 flex justify-end items-center md:mt-0 mt-4">
          <a
            href="https://www.behance.net/extranarrative"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xl hover:underline hover:text-extra-red pr-16"
          >
            Behance
          </a>
          <a
            href="https://www.instagram.com/extranarrative"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xl hover:underline hover:text-extra-red pr-16"
          >
            Instagram
          </a>
          <a
            href="https://www.gtn9.com/user_center.aspx?categories=0&subclass=0&id=CF9DC08D07FA9462"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xl hover:underline hover:text-extra-red pr-16"
          >
            gtn9
          </a>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xl hover:underline hover:text-extra-red"
          >
            {"Shop-->"}
          </a>
        </div>
      </div>
      {/* for mobile */}
      <div class="w-full flex md:hidden justify-center items-center h-20">
        <div class="text-sm text-gray-500 w-1/5 flex justify-start">
          @2024.
        </div>
        <div class="w-4/5 flex justify-end items-center">
          <a
            href="https://www.behance.net/extranarrative"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm hover:underline hover:text-extra-red pr-4"
          >
            Behance
          </a>
          <a
            href="https://www.instagram.com/extranarrative"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm hover:underline hover:text-extra-red pr-4"
          >
            Instagram
          </a>
          <a
            href="https://www.gtn9.com/user_center.aspx?categories=0&subclass=0&id=CF9DC08D07FA9462"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm hover:underline hover:text-extra-red pr-4"
          >
            gtn9
          </a>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm hover:underline hover:text-extra-red"
          >
            {"Shop-->"}
          </a>
        </div>
      </div>
    </footer>
  );
}
