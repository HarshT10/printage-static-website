import PageTransition from "../components/PageTransition";
import Eyebrow from "../components/ui/Eyebrow";
import Button from "../components/ui/Button";

const NotFound = () => (
  <PageTransition>
    <section className="min-h-screen flex items-center justify-center px-8 bg-surface">
      <div className="text-center max-w-lg">
        <span className="font-headline font-black text-[10rem] leading-none text-on-surface/[0.04] select-none block">
          404
        </span>
        <Eyebrow className="-mt-6">Page Not Found</Eyebrow>
        <h1 className="font-headline text-4xl font-black tracking-tighter uppercase mb-6">
          Off the Press
        </h1>
        <p className="text-on-surface-variant leading-relaxed mb-10">
          This page has been trimmed from the final print run. Let's get you
          back to something that exists.
        </p>
        <Button to="/" arrow>Back to Home</Button>
      </div>
    </section>
  </PageTransition>
);

export default NotFound;
