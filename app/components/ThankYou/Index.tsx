import CustomButton from "@/app/components/common/CustomButton";

// Thank-you page shown after a form submission redirects to /thank-you
export default function ThankYou() {
  return (
    <section
      className="grid min-h-[clamp(460px,42vw,780px)] place-items-center rounded-2xl bg-white bg-cover bg-center px-4 py-82"
      style={{ backgroundImage: "url(/assets/images/banner-thankyou.jpeg)" }}
    >
      <div className="grid max-w-[70ch] justify-items-center text-center">
        <h1 className="bg-linear-[90deg,#114a9f_0%,#1f5ab8_45%,#6f9ff0_100%] bg-clip-text pb-3 text-[clamp(64px,7vw,120px)] font-normal leading-none tracking-[-0.05em] text-transparent">
          Thank you
        </h1>
        <p className="mt-3 text-18 text-primary">Your submission is in. A GS IT representative will contact you by phone or email shortly.</p>
        <CustomButton text="Back to home" icon="ArrowRight" bgButton="bg-primary" dark href="/" className="mt-10 md:min-w-[356px]" />
      </div>
    </section>
  );
}
