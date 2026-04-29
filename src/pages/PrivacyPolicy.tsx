export default function PrivacyPolicy() {
  return (
    <div className="pt-10 pb-24 sm:pt-16 sm:pb-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">Privacy Policy</h1>
        <div className="prose prose-lg dark:prose-invert mx-auto">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            At Mitticool, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website.
          </p>
          <h2>Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, shipping address, and payment details when you make a purchase or sign up for our newsletter.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            Your information is used to process orders, communicate with you, and improve our services. We do not sell your personal data to third parties.
          </p>
          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your information against unauthorized access, alteration, or disclosure.
          </p>
        </div>
      </div>
    </div>
  );
}
