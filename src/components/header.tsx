export function SiteHeader() {
  return (
    <header class="sticky top-0 left-0 right-0 z-10 bg-white pl-9 pr-9">
      <div class="w-full flex justify-center bg-white border-b">
        <div class="md:w-1/3 w-1/2 flex justify-start items-center mt-9 mb-9">
          <a
            href="/"
            class="md:text-xl text-base hover:underline hover:text-extra-red"
          >
            work
          </a>
          <a
            href="/info"
            class="md:text-xl text-base hover:underline hover:text-extra-red pl-4 md:pl-7"
          >
            info
          </a>
          <a
            href="/contact"
            class="md:text-xl text-base hover:underline hover:text-extra-red pl-4 md:pl-7"
          >
            contact
          </a>
        </div>
        <div class="w-1/3 justify-center items-center mt-9 mb-9 md:flex hidden">
          <img
            class="w-64"
            src="/icons/title-with-logo.jpg"
            alt="EXTRA NARRATIVE"
          />
        </div>
        <div class="md:w-1/3 w-1/2 flex justify-end items-center mt-9 mb-9">
          <a
            href="mailto:extranarrative@foxmail.com"
            class="md:text-xl text-base hover:underline hover:text-extra-red"
          >
            email
          </a>
        </div>
      </div>
    </header>
  );
}
