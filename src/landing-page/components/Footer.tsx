import Floating from './Floating'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-brand-blue/20 px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div id="about" className="flex items-center gap-3 text-center md:text-left">
          <Floating preset="drop" distance={10} duration={5}>
            <img
              src="/logo.png"
              alt=""
              aria-hidden="true"
              className="h-12 w-12 rounded-full object-cover"
            />
          </Floating>
          <div>
            <p className="text-lg font-semibold text-brand-white">CrystalSpring</p>
            <p className="mt-1 text-sm text-brand-silver">
              Water and Yoghurt Manufacturing Industries
            </p>
          </div>
        </div>
        <div className="flex gap-6 text-sm text-brand-silver">
          <a href="#" className="transition hover:text-brand-sky">
            Privacy
          </a>
          <a href="#" className="transition hover:text-brand-sky">
            Terms
          </a>
          <a
            href="mailto:hello@crystalspring.com"
            className="transition hover:text-brand-sky"
          >
            hello@crystalspring.com
          </a>
        </div>
        <p className="text-sm text-brand-silver/70">
          &copy; {new Date().getFullYear()} CrystalSpring Limited. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
